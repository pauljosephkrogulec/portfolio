import { createContext, useContext, type ReactNode } from "react";
import { education, experiences, profile, projects, skills, socials } from "./data";

/** Lets output (help, banner…) render clickable commands that run in the terminal. */
export const ExecContext = createContext<(cmd: string) => void>(() => {});

export function Cmd({ name, label }: { name: string; label?: string }) {
  const exec = useContext(ExecContext);
  return (
    <button type="button" className="cmd" onClick={() => exec(name)}>
      {label ?? name}
    </button>
  );
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const BANNER = String.raw`
 ____       _ _  __
|  _ \     | | |/ /
| |_) | _  | | ' /
|  __/ | |_| | . \
|_|     \___/|_|\_\
`;

export function Banner() {
  return (
    <>
      <pre className="banner" aria-label={`${profile.firstName} ${profile.lastName}`}>
        {BANNER.slice(1)}
      </pre>
      <p>
        <span className="h">
          {profile.firstName} {profile.lastName}
        </span>{" "}
        — {profile.role}
      </p>
      <p className="muted">
        Bienvenue ! Tapez <Cmd name="help" /> pour voir les commandes disponibles, ou essayez{" "}
        <Cmd name="about" />.
      </p>
    </>
  );
}

type Result = { output?: ReactNode; clear?: boolean };
type Context = { args: string[]; history: string[] };

type Command = {
  description: string;
  hidden?: boolean;
  run: (ctx: Context) => Result | ReactNode;
};

/** Virtual files shown by `ls` and readable with `cat`. */
const FILES: Record<string, string> = {
  "about.txt": "about",
  "skills.txt": "skills",
  "experience.txt": "experience",
  "education.txt": "education",
  "projects.txt": "projects",
  "contact.txt": "contact",
  "cv.pdf": "cv",
};

const openUrl = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

export const commands: Record<string, Command> = {
  help: {
    description: "Liste des commandes",
    run: () => (
      <dl className="grid">
        {Object.entries(commands)
          .filter(([, c]) => !c.hidden)
          .map(([name, c]) => (
            <div className="row" key={name}>
              <dt>
                <Cmd name={name} />
              </dt>
              <dd>{c.description}</dd>
            </div>
          ))}
        <div className="row">
          <dt className="muted">astuces</dt>
          <dd className="muted">Tab pour compléter · ↑/↓ pour l'historique · Ctrl+L pour effacer</dd>
        </div>
      </dl>
    ),
  },

  about: {
    description: "Qui suis-je ?",
    run: () => (
      <>
        <p>
          <span className="h">
            {profile.firstName} {profile.lastName}
          </span>
        </p>
        <p>{profile.role}</p>
        <p className="muted">{profile.tagline}</p>
        <p>
          Je conçois des API et des back-ends robustes avec Symfony et API Platform, dont je suis{" "}
          <Link href={profile.contributorUrl}>contributeur</Link>. Basé à {profile.location}.
        </p>
        <p>
          <span className="muted">Langues :</span> {profile.languages.join(", ")}
        </p>
        <p className="muted">
          Voir aussi : <Cmd name="skills" /> · <Cmd name="experience" /> · <Cmd name="projects" /> ·{" "}
          <Cmd name="contact" />
        </p>
      </>
    ),
  },

  skills: {
    description: "Compétences techniques",
    run: () => (
      <dl className="grid">
        {skills.map((s) => (
          <div className="row" key={s.category}>
            <dt className="h">{s.category}</dt>
            <dd>{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    ),
  },

  experience: {
    description: "Parcours professionnel",
    run: () =>
      experiences.map((e) => (
        <div className="block" key={e.company}>
          <p>
            <span className="h">{e.position}</span> @ <span className="accent">{e.company}</span>{" "}
            <span className="muted">({e.period})</span>
          </p>
          <ul>
            {e.tasks.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      )),
  },

  education: {
    description: "Formation",
    run: () => (
      <dl className="grid">
        {education.map((e) => (
          <div className="row" key={e.degree}>
            <dt className="muted">{e.period}</dt>
            <dd>
              <span className="h">{e.degree}</span> — {e.institution}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },

  projects: {
    description: "Projets",
    run: () =>
      projects.map((p) => (
        <div className="block" key={p.title}>
          <p>
            <span className="h">{p.title}</span>
            {p.status && <span className="tag"> [{p.status}]</span>}
          </p>
          <p>{p.description}</p>
          <p className="muted">{p.tech.join(" · ")}</p>
          <p>
            {p.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
          </p>
        </div>
      )),
  },

  contact: {
    description: "Me contacter",
    run: () => (
      <dl className="grid">
        {socials.map((s) => (
          <div className="row" key={s.label}>
            <dt className="h">{s.label}</dt>
            <dd>
              <Link href={s.href}>{s.handle}</Link>
            </dd>
          </div>
        ))}
      </dl>
    ),
  },

  cv: {
    description: "Ouvrir mon CV (PDF)",
    run: () => {
      openUrl(profile.cvUrl);
      return (
        <p>
          Ouverture du CV… Si rien ne s'ouvre : <Link href={profile.cvUrl}>cv.pdf</Link>
        </p>
      );
    },
  },

  github: {
    description: "Ouvrir mon GitHub",
    run: () => {
      openUrl(profile.githubUrl);
      return (
        <p>
          Ouverture de <Link href={profile.githubUrl}>{profile.githubUrl}</Link>…
        </p>
      );
    },
  },

  ls: {
    description: "Lister les fichiers",
    run: () => (
      <p className="files">
        {Object.keys(FILES).map((f) => (
          <Cmd key={f} name={`cat ${f}`} label={f} />
        ))}
      </p>
    ),
  },

  cat: {
    description: "Lire un fichier (ex : cat about.txt)",
    run: ({ args, history }) => {
      const file = args[0];
      if (!file) return <p className="err">cat : nom de fichier manquant</p>;
      const target = FILES[file];
      if (!target) return <p className="err">cat : {file} : aucun fichier de ce type</p>;
      return commands[target].run({ args: [], history });
    },
  },

  whoami: { description: "", hidden: true, run: () => <p>visiteur</p> },

  history: {
    description: "Historique des commandes",
    run: ({ history }) => (
      <ol className="history">
        {history.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ol>
    ),
  },

  banner: { description: "Afficher la bannière", run: () => <Banner /> },

  clear: { description: "Effacer l'écran", run: () => ({ clear: true }) },

  echo: { description: "", hidden: true, run: ({ args }) => <p>{args.join(" ")}</p> },

  date: { description: "", hidden: true, run: () => <p>{new Date().toLocaleString("fr-FR")}</p> },

  pwd: { description: "", hidden: true, run: () => <p>/home/visiteur</p> },

  sudo: {
    description: "",
    hidden: true,
    run: () => (
      <p className="err">visiteur n'est pas dans le fichier sudoers. Cet incident sera signalé.</p>
    ),
  },

  exit: {
    description: "",
    hidden: true,
    run: () => (
      <p>
        Merci de votre visite ! Pour me contacter : <Cmd name="contact" />
      </p>
    ),
  },
};

export function run(line: string, history: string[]): Result {
  const [name, ...args] = line.trim().split(/\s+/);
  if (!name) return {};
  const cmd = commands[name.toLowerCase()];
  if (!cmd) {
    return {
      output: (
        <p className="err">
          commande introuvable : {name}. Tapez <Cmd name="help" /> pour la liste des commandes.
        </p>
      ),
    };
  }
  const out = cmd.run({ args, history });
  if (out && typeof out === "object" && "clear" in out) return out as Result;
  return { output: out as ReactNode };
}

/** Returns the possible completions for the current input. */
export function complete(input: string): string[] {
  const parts = input.trimStart().split(/\s+/);
  if (parts.length === 1) {
    return Object.keys(commands)
      .filter((c) => !commands[c].hidden && c.startsWith(parts[0].toLowerCase()))
      .map((c) => c);
  }
  if (parts.length === 2 && parts[0] === "cat") {
    return Object.keys(FILES)
      .filter((f) => f.startsWith(parts[1]))
      .map((f) => `cat ${f}`);
  }
  return [];
}
