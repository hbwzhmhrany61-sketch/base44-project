import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-driven video scrub for the homepage hero.
 *
 * The hero lives in a tall section; the stage stays pinned while the user
 * scrolls through it. Scroll progress (0 → 1) maps linearly onto the video
 * timeline (0 → duration). The video is never played — only `currentTime` is
 * written, from inside requestAnimationFrame.
 *
 * Smoothing: the scroll handler only records a target progress. Each rAF tick
 * eases `current` towards it, then writes the frame. The factor is high enough
 * that the scene still feels bolted to the scroll, while absorbing wheel and
 * trackpad jitter (raw scroll deltas are what produce visible frame jumps).
 *
 * Seeking cost: `currentTime` is only written when the requested time differs
 * from the last written time by at least SEEK_STEP (half a 60fps frame), and
 * never while the element is already seeking — a flood of currentTime writes
 * is what makes browsers drop frames. Every seek resolves immediately because
 * `public/videos/hero-scrub.mp4` is encoded all-intra: a keyframe on every
 * frame (H.264, yuv420p, CRF 21, 624x1024, 24fps, no audio, faststart).
 * Frequent keyframes are the single biggest factor in smooth scrubbing; a
 * normal long-GOP file has to decode from the previous keyframe on every seek
 * and stutters. Keep that encoding when replacing the file.
 */
const SMOOTHING = 0.18 // per-frame easing towards the scroll target
const SEEK_STEP = 1 / 120 // smallest time change worth a seek (~half a frame)
const SETTLE = 0.0005 // progress delta considered at rest
const END_PAD = 0.04 // stay on the last frame instead of seeking past it

export function useHeroScrub() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const textRef = useRef(null)
  const cueRef = useRef(null)

  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduced || failed) return undefined

    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    if (!section || !stage || !video) return undefined

    let frame = 0
    let top = 0
    let range = 1
    let target = 0
    let current = 0
    let lastSeek = -1
    let blocked = 0
    let mediaReady = false
    let paintedFade = -1
    let cueOpacity = -1

    const measure = () => {
      const rect = section.getBoundingClientRect()
      top = rect.top + window.scrollY
      // The pinned stage covers one viewport, so the usable scrub distance is
      // the section height minus the stage height.
      range = Math.max(1, section.offsetHeight - stage.offsetHeight)
    }

    const readScroll = () => {
      const progress = (window.scrollY - top) / range
      target = progress < 0 ? 0 : progress > 1 ? 1 : progress
    }

    const paint = (progress) => {
      const fade = Math.min(1, Math.max(0, (progress - 0.01) / 0.2))
      const eased = fade * fade * (3 - 2 * fade)

      const text = textRef.current
      if (text && Math.abs(eased - paintedFade) > 0.004) {
        paintedFade = eased
        text.style.opacity = (1 - eased).toFixed(3)
        text.style.transform = `translate3d(0, ${(-eased * 56).toFixed(1)}px, 0)`
        // Take the faded copy out of the tab order, not just out of sight.
        text.style.visibility = eased > 0.995 ? 'hidden' : ''
      }

      const cue = cueRef.current
      const nextCue = mediaReady ? Math.round((1 - eased) * 100) / 100 : 0
      if (cue && nextCue !== cueOpacity) {
        cueOpacity = nextCue
        cue.style.opacity = String(nextCue)
      }
    }

    const seekTo = (time) => {
      if (Math.abs(time - lastSeek) < SEEK_STEP) return false
      if (video.seeking) {
        // Let the in-flight seek land; retry on the next frame.
        if (++blocked > 90) {
          blocked = 0
          lastSeek = time
        }
        return true
      }
      blocked = 0
      lastSeek = time
      try {
        video.currentTime = time
      } catch {
        // Metadata not ready yet — the next frame retries.
      }
      return true
    }

    const tick = () => {
      frame = 0
      const duration = video.duration
      const delta = target - current
      if (Math.abs(delta) > SETTLE) current += delta * SMOOTHING
      else current = target

      let seeking = false
      if (Number.isFinite(duration) && duration > 0) {
        const time = Math.min(current * duration, Math.max(0, duration - END_PAD))
        seeking = seekTo(time)
      }

      paint(current)

      if (Math.abs(target - current) > SETTLE || seeking) {
        frame = requestAnimationFrame(tick)
      }
    }

    const requestTick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      readScroll()
      requestTick()
    }

    const onResize = () => {
      measure()
      readScroll()
      requestTick()
    }

    const onLoaded = () => {
      if (mediaReady) return
      if (!Number.isFinite(video.duration) || video.duration <= 0) return
      mediaReady = true
      setReady(true)
      measure()
      readScroll()
      // Jump straight to the frame that matches the current scroll offset so a
      // mid-page refresh does not animate the scene into place.
      current = target
      lastSeek = -1
      requestTick()
    }

    const onError = () => setFailed(true)

    measure()
    readScroll()
    current = target
    paint(target)

    video.addEventListener('loadedmetadata', onLoaded)
    video.addEventListener('loadeddata', onLoaded)
    video.addEventListener('canplay', onLoaded)
    video.addEventListener('error', onError)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)

    if (video.readyState >= 2) onLoaded()

    return () => {
      if (frame) cancelAnimationFrame(frame)
      video.removeEventListener('loadedmetadata', onLoaded)
      video.removeEventListener('loadeddata', onLoaded)
      video.removeEventListener('canplay', onLoaded)
      video.removeEventListener('error', onError)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)

      const text = textRef.current
      if (text) {
        text.style.opacity = ''
        text.style.transform = ''
        text.style.visibility = ''
      }
      const cue = cueRef.current
      if (cue) cue.style.opacity = ''
    }
  }, [reduced, failed])

  return { sectionRef, stageRef, videoRef, textRef, cueRef, ready, failed, reduced }
}
