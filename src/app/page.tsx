import Image from "next/image";

const links = [
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r="1" className="fill" />
      </svg>
    ),
  },
  {
    label: "Twitch",
    href: "https://twitch.tv/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h16v11l-4 4h-4l-3 2v-2H4z" />
        <path d="M9 8v4M15 8v4" />
      </svg>
    ),
  },
  {
    label: "Portfolio",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
        <path d="M3.5 9h17M8 5V3.5h8V5" />
      </svg>
    ),
  },
];

function Texture() {
  const rows = Array.from({ length: 40 });
  const columns = Array.from({ length: 40 });

  return (
    <div className="texture">
      {rows.map((_, row) => (
        <div
          key={row}
          className={`texture-row ${row % 2 === 1 ? "staggered" : ""}`}
        >
          {columns.map((_, column) => (
            <img
              key={column}
              src="/assets/cat.png"
              alt=""
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      {diagonal ? (
        <>
          <path d="M7 17L17 7" />
          <path d="M9 7h8v8" />
        </>
      ) : (
        <>
          <path d="M5 12h13" />
          <path d="M14 7l5 5-5 5" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site">
      <Texture />

      <section className="card">
        <div className="persona-wrap">
          <Image
            src="/assets/persona.png"
            alt="Kaioh Himaya"
            fill
            priority
            className="persona"
          />
        </div>

        <div className="content">
          <div className="mobile-avatar">
            <Image
              src="/assets/persona.png"
              alt=""
              fill
              priority
              sizes="132px"
              className="avatar-image"
            />
          </div>

          <header>
            <h1>
              KAIOH
              <br />
              HIMAYA
            </h1>

            <span className="rule" />

            <p className="desktop-description">
              Proprietor of a somewhat haunted feline related establishment
            </p>

            <p className="mobile-description">
              Proprietor of a somewhat haunted feline related establishment
            </p>
          </header>

          <nav className="links" aria-label="Social links">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target={
                  link.href.startsWith("http") ? "_blank" : undefined
                }
                rel="noreferrer"
              >
                <span className="link-icon">{link.icon}</span>
                <span>{link.label}</span>
                <Arrow diagonal={index === 2} />
              </a>
            ))}
          </nav>

          <a className="contact" href="mailto:hello@example.com">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="6" width="17" height="12" rx="1.5" />
              <path d="m4.5 7 7.5 6 7.5-6" />
            </svg>

            <span>Contact Me</span>
          </a>

          <footer>© 2024 <a href="https://boseriko.com/" target="_blank">BosEriko</a></footer>
        </div>
      </section>
    </main>
  );
}
