import { Link } from 'react-router-dom'
import { ArrowRight } from './icons.jsx'
import { useHeroScrub } from '../hooks/useHeroScrub.js'

const VIDEO_SRC = '/videos/hero-scrub.mp4'
const POSTER_SRC = '/images/hero-video-poster.jpg'
const FALLBACK_SRC = '/images/hero.jpg'

export default function Hero() {
  const { sectionRef, stageRef, videoRef, textRef, cueRef, ready, failed, reduced } =
    useHeroScrub()

  // Reduced motion or a failed video: fall back to the original still hero.
  const still = reduced || failed

  return (
    <section
      className={`hero-scroll${still ? ' hero-scroll--static' : ''}`}
      ref={sectionRef}
      aria-labelledby="hero-title"
    >
      <div className="hero" ref={stageRef}>
        <div className="hero__bg">
          {/* The poster frame sits under the video so the reveal is seamless;
              if the video fails, the original still hero takes over. */}
          <img
            src={failed ? FALLBACK_SRC : POSTER_SRC}
            alt="فضای داخلی یک خانه لوکس مدرن در غروب"
            width="624"
            height="1024"
            fetchpriority="high"
          />
          {!still && (
            <video
              ref={videoRef}
              className={`hero__video${ready ? ' is-ready' : ''}`}
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              tabIndex={-1}
              aria-hidden="true"
            />
          )}
        </div>
        <div className="hero__veil" aria-hidden="true" />

        <div className="hero__inner">
          <div className="hero__text" ref={textRef}>
            <p className="eyebrow hero__eyebrow">املاک لوکس</p>
            <h1 className="hero__title" id="hero-title">
              خانه‌های استثنایی
              <br />
              و سرمایه‌گذاری هوشمند
            </h1>
            <p className="hero__lead">
              املاک ممتاز در بهترین موقعیت‌ها. خانه رؤیایی‌تان یا سرمایه‌گذاری مطمئن را با
              اطمینان پیدا کنید.
            </p>
            <div className="hero__actions">
              <Link to="/properties" className="btn btn--light">
                مشاهده املاک <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                مشاوره با کارشناس
              </Link>
            </div>
          </div>
        </div>

        {!still && (
          <div className="hero__foot">
            <p className={`hero__status${ready ? '' : ' is-visible'}`} role="status">
              در حال آماده‌سازی تور
              <span className="hero__status-line" aria-hidden="true" />
            </p>
            <p className="hero__cue" ref={cueRef} aria-hidden="true">
              <span>برای گشت‌وگذار اسکرول کنید</span>
              <span className="hero__cue-track">
                <span />
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
