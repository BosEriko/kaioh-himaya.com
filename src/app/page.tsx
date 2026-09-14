import Image from "next/image";
import CatRunner from "./cat-runner";

const links = [
  {
    label: "Twitter",
    href: "https://x.com/KaiHimaya",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.963 6.817H1.684l7.73-8.835L1.258 2.25H8.084l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@kaioh_himaya",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.6 5.82a4.77 4.77 0 0 1-1.1-2.95h-3.05v12.1a2.78 2.78 0 1 1-1.91-2.64V9.22a5.84 5.84 0 1 0 4.96 5.76V8.84a7.8 7.8 0 0 0 4.55 1.46V7.25a4.78 4.78 0 0 1-3.45-1.43Z" />
      </svg>
    ),
  },
  {
    label: "Twitch",
    href: "https://www.twitch.tv/kaihimaya",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h16v11l-4 4h-4l-3 2v-2H4z" />
        <path d="M9 8v4M15 8v4" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@KaiohHimaya",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    label: "Discord",
    href: "https://discord.gg/Tf9Asa942s",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.3 5.3A16.7 16.7 0 0 0 15.1 4l-.2.4a15.5 15.5 0 0 0-5.8 0L8.9 4a16.7 16.7 0 0 0-4.2 1.3C2 9.2 1.3 13 1.6 16.8A16.9 16.9 0 0 0 6.8 19l.9-1.4a11 11 0 0 1-1.7-.8l.4-.3a11.8 11.8 0 0 0 10.2 0l.4.3a11 11 0 0 1-1.7.8l.9 1.4a16.9 16.9 0 0 0 5.2-2.2c.4-4.4-.6-8.2-3.3-11.5ZM8.6 14.6c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Zm6.8 0c-1 0-1.9-.9-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Z" />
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
      <CatRunner />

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
                <Arrow />
              </a>
            ))}
          </nav>

          <a className="iriam" href="https://web.iriam.app/s/user/e3LJqQuqnS?uuid=765ce53e" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="2.5" width="10" height="19" rx="2" />
              <path d="M10 5h4" />
              <circle cx="12" cy="18.5" r="1" />
            </svg>

            <span>Iriam</span>
          </a>

          <footer>© {new Date().getFullYear()}{" "} <a href="https://boseriko.com/" target="_blank">BosEriko</a></footer>
        </div>
      </section>
    </main>
  );
}
