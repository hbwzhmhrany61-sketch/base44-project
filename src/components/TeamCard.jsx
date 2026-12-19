import { Mail, Phone, Linkedin } from './icons.jsx'

export default function TeamCard({ member, index = 0 }) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')
  const telHref = `tel:${member.phone.replace(/[^\d+]/g, '')}`

  return (
    <article className="member fade-in" style={{ '--i': index }}>
      <div className="member__media">
        {member.image ? (
          <img
            src={member.image}
            alt={`${member.name}، ${member.role}`}
            width="480"
            height="600"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="member__monogram">
            <span aria-hidden="true">{initials}</span>
            <span className="sr-only">{`${member.name}، ${member.role}`}</span>
          </div>
        )}

        <div className="member__links">
          <a href={`mailto:${member.email}`} aria-label={`ایمیل ${member.name}`}>
            <Mail size={15} />
          </a>
          <a href={telHref} aria-label={`تماس با ${member.name}`}>
            <Phone size={15} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${member.name} در لینکدین`}
          >
            <Linkedin size={15} />
          </a>
        </div>
      </div>

      <div>
        <h3 className="member__name">{member.name}</h3>
        <p className="member__role">{member.role}</p>
      </div>
    </article>
  )
}
