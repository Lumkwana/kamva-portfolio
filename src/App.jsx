import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download, CheckCircle, Award, Briefcase, Code2, Layers } from "lucide-react";

// Single-file React portfolio. Tailwind CSS recommended.
// How to use:
// 1) Create a Vite + React project or Next.js app.
// 2) Paste this file into src/ (e.g., src/Portfolio.jsx) and set it as your default route/component.
// 3) Ensure Tailwind is configured. All libraries are optional; you can remove icons if needed.
// 4) Replace placeholder links with your real GitHub/portfolio URLs.

const skills = {
  frontend: ["JavaScript", "React", "React Router", "HTML", "CSS", "TailwindCSS", "UI/UX"],
  backend: ["Node.js", "Express", "REST APIs"],
  db: ["MySQL", "Firebase"],
  it: ["Active Directory", "Windows Server", "Troubleshooting", "Backup & Recovery", "Records Management"],
  tools: ["Git", "GitHub", "Vercel", "Netlify", "WordPress"],
};

const projects = [
  {
    title: "Supply Chain Web System (Tshwane District Hospital)",
    period: "2025",
    stack: ["React", "Node.js", "Express", "MySQL", "JWT", "RBAC"],
    summary:
      "End-to-end internal VA2 request & stock management system. Features role-based authentication, admin dashboard, order tracking, and reports.",
    impact: [
      "99% system uptime achieved",
      "Improved staff engagement by ~40% via internal tools",
      "Optimized UI for faster task completion",
    ],
    links: {
      demo: "#", // add live link when hosted
      repo: "#", // add GitHub repo link
    },
  },
  {
    title: "Home Affairs Digitization Project",
    period: "2024",
    stack: ["Scanning", "Indexing", "Metadata", "QA", "Compliance"],
    summary:
      "Led a team of 15 to digitize 10,000+ physical records. Established QC workflows, metadata tagging standards, and secure handover.",
    impact: [
      "10,000+ records digitized in 10 months",
      "Improved retrieval speed & compliance",
    ],
    links: {},
  },
  {
    title: "Internal Tools (Department of Health)",
    period: "2025",
    stack: ["React", "Node.js", "MySQL"],
    summary:
      "Developed 3 internal applications for workflows and communication.",
    impact: ["~40% increase in engagement", "Faster internal task turnaround"],
    links: {},
  },
  {
    title: "Zoe Project & Consulting – Web Apps",
    period: "2023",
    stack: ["React", "Node.js", "MySQL", "WordPress"],
    summary:
      "Built responsive web apps and managed WordPress sites; handled email configuration and UI improvements.",
    impact: ["Responsive UI", "Improved lighthouse scores"],
    links: {},
  },
  {
    title: "Bitcube – Mobile Apps",
    period: "2023",
    stack: ["React Native", "Kotlin", "API Integration", "UAT"],
    summary:
      "Assisted with mobile app features, API integration, and performance testing.",
    impact: ["Stabler builds", "Test coverage via UAT"],
    links: {},
  },
];

const experience = [
  {
    role: "React Developer Intern / IT Support Technician",
    org: "Department of Health, Pretoria",
    period: "Feb 2025 – Present",
    bullets: [
      "Built a secure supply chain web system (React, Node.js, MySQL)",
      "Implemented role-based login and optimized dashboard UX",
      "Provided IT support; reduced IT issues by ~30%",
      "Maintained backups and AD access control",
    ],
  },
  {
    role: "Team Leader – Digitization Project",
    org: "Department of Home Affairs, Pretoria",
    period: "Jan 2024 – Jan 2025",
    bullets: [
      "Led 15 interns; digitized 10,000+ records",
      "Set scanning, indexing, and QC workflows",
      "Ensured compliance with archival standards",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    org: "Zoe Project & Consulting (Remote)",
    period: "Jul 2023 – Jan 2024",
    bullets: [
      "React/Node/MySQL development",
      "WordPress maintenance & email config",
      "Responsive UI improvements",
    ],
  },
  {
    role: "Mobile Application Developer Intern",
    org: "Bitcube, Bloemfontein",
    period: "May 2023 – Jun 2023",
    bullets: ["React Native & Kotlin contributions", "API integration and UAT"],
  },
  {
    role: "Computer Lab Assistant",
    org: "Central University of Technology",
    period: "Feb 2020 – Jan 2021",
    bullets: ["Helped students with IDEs & tools", "Maintained lab systems"],
  },
];

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-gray-200 bg-white/70 backdrop-blur-sm shadow-sm">
    {children}
  </span>
);

const Section = ({ id, title, icon, children, className = "" }) => (
  <section id={id} className={`scroll-mt-24 ${className}`}>
    <div className="flex items-center gap-2 mb-4">
      {icon}
      <h2 className="text-xl sm:text-2xl font-semibold">{title}</h2>
    </div>
    {children}
  </section>
);

export default function PortfolioKamva() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gray-900 text-white grid place-items-center text-lg font-bold">K</div>
            <div>
              <div className="font-semibold leading-tight">Kamvalethu Lumkwana</div>
              <div className="text-sm text-gray-500">Full Stack Dev • IT Support</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:text-gray-600">About</a>
            <a href="#projects" className="hover:text-gray-600">Projects</a>
            <a href="#experience" className="hover:text-gray-600">Experience</a>
            <a href="#skills" className="hover:text-gray-600">Skills</a>
            <a href="#contact" className="hover:text-gray-600">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="mailto:kamvakamvalethu@gmail.com" className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-gray-50">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3">
            <h1 className="text-3xl sm:text-5xl font-semibold leading-tight">
              Building secure, scalable web apps & rock-solid IT systems.
            </h1>
            <p className="mt-4 text-gray-600 max-w-2xl">
              Junior Full Stack Developer and IT Support Technician based in Pretoria. I build React/Node/MySQL apps and keep enterprise systems healthy (AD, Windows Server, backups).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-gray-900 text-white px-4 py-2">
                <Code2 className="h-4 w-4" /> View Projects
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border px-4 py-2">
                <ExternalLink className="h-4 w-4" /> Hire Me
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4"/> Pretoria, South Africa</span>
              <span className="inline-flex items-center gap-1"><Phone className="h-4 w-4"/> +27 78 721 9480</span>
              <a href="https://www.linkedin.com/in/kamva-kamvalethu-115187217" className="inline-flex items-center gap-1 hover:underline"><Linkedin className="h-4 w-4"/> LinkedIn</a>
              <a href="https://github.com/" className="inline-flex items-center gap-1 hover:underline"><Github className="h-4 w-4"/> GitHub</a>
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border p-5 shadow-sm bg-white">
              <div className="flex items-center gap-2 text-gray-700"><Layers className="h-4 w-4"/> Featured Project</div>
              <div className="mt-2 font-semibold">Supply Chain Web System</div>
              <p className="text-sm text-gray-600 mt-1">Internal VA2 requests • Stock • Approvals • Reports</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 mt-0.5"/> Role-based access (Admin/User)</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 mt-0.5"/> React + Node.js + MySQL</li>
                <li className="flex gap-2"><CheckCircle className="h-4 w-4 mt-0.5"/> Dashboard with KPIs & tracking</li>
              </ul>
              <div className="mt-4 flex gap-3">
                <a href="#" className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">Live Demo <ExternalLink className="h-4 w-4"/></a>
                <a href="#" className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">Code <Github className="h-4 w-4"/></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="mx-auto max-w-6xl px-4 pb-16">
        <Section id="projects" title="Projects" icon={<Code2 className="h-5 w-5"/>}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div key={i} className="rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
                <div className="flex items-center gap-2 text-gray-700"><Layers className="h-4 w-4"/> {p.period}</div>
                <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                <ul className="mt-3 space-y-1 text-sm">
                  {p.impact.map((line, idx) => (
                    <li key={idx} className="flex gap-2"><CheckCircle className="h-4 w-4 mt-0.5"/> {line}</li>
                  ))}
                </ul>
                {(p.links.demo || p.links.repo) && (
                  <div className="mt-4 flex gap-3">
                    {p.links.demo && (
                      <a href={p.links.demo} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">Live <ExternalLink className="h-4 w-4"/></a>
                    )}
                    {p.links.repo && (
                      <a href={p.links.repo} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm">Code <Github className="h-4 w-4"/></a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience" icon={<Briefcase className="h-5 w-5"/>} className="mt-12">
          <div className="space-y-6">
            {experience.map((e, i) => (
              <div key={i} className="rounded-2xl border bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-lg font-semibold">{e.role}</div>
                    <div className="text-sm text-gray-600">{e.org}</div>
                  </div>
                  <div className="text-sm text-gray-500">{e.period}</div>
                </div>
                <ul className="mt-3 space-y-1 text-sm">
                  {e.bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-2"><CheckCircle className="h-4 w-4 mt-0.5"/> {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" icon={<Award className="h-5 w-5"/>} className="mt-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-700 mb-2">Frontend</div>
              <div className="flex flex-wrap gap-2">{skills.frontend.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-700 mb-2">Backend</div>
              <div className="flex flex-wrap gap-2">{skills.backend.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-700 mb-2">Databases</div>
              <div className="flex flex-wrap gap-2">{skills.db.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-gray-700 mb-2">IT & Systems</div>
              <div className="flex flex-wrap gap-2">{skills.it.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
            <div className="rounded-2xl border bg-white p-5 shadow-sm md:col-span-2">
              <div className="text-sm font-semibold text-gray-700 mb-2">Tools</div>
              <div className="flex flex-wrap gap-2">{skills.tools.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
          </div>
        </Section>

        <Section id="about" title="About" icon={<Code2 className="h-5 w-5"/>} className="mt-12">
          <div className="rounded-2xl border bg-white p-5 shadow-sm text-gray-700 leading-relaxed">
            I’m a hands-on developer who can also keep the lights on for IT. I enjoy building clean, responsive UIs in React, wiring up reliable Node/Express APIs, and tuning MySQL for performance. On the IT side, I’ve supported teams with Active Directory, Windows Server, and backups, and I’ve led a high-volume digitization project with tight quality controls.
          </div>
        </Section>

        <Section id="contact" title="Contact" icon={<Mail className="h-5 w-5"/>} className="mt-12">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="grid sm:grid-cols-2 gap-6">
              <a href="mailto:kamvakamvalethu@gmail.com" className="flex items-center gap-3">
                <div className="h-10 w-10 grid place-items-center rounded-xl border"><Mail className="h-5 w-5"/></div>
                <div>
                  <div className="text-sm text-gray-500">Email</div>
                  <div className="font-medium">kamvakamvalethu@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 grid place-items-center rounded-xl border"><Phone className="h-5 w-5"/></div>
                <div>
                  <div className="text-sm text-gray-500">Phone</div>
                  <div className="font-medium">+27 78 721 9480</div>
                </div>
              </div>
              <a href="https://www.linkedin.com/in/kamva-kamvalethu-115187217" className="flex items-center gap-3">
                <div className="h-10 w-10 grid place-items-center rounded-xl border"><Linkedin className="h-5 w-5"/></div>
                <div>
                  <div className="text-sm text-gray-500">LinkedIn</div>
                  <div className="font-medium">/in/kamva-kamvalethu-115187217</div>
                </div>
              </a>
              <a href="https://github.com/" className="flex items-center gap-3">
                <div className="h-10 w-10 grid place-items-center rounded-xl border"><Github className="h-5 w-5"/></div>
                <div>
                  <div className="text-sm text-gray-500">GitHub</div>
                  <div className="font-medium">Add your username</div>
                </div>
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-500 flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Kamvalethu Lumkwana</div>
          <div className="flex gap-4">
            <a className="hover:underline" href="#">Privacy</a>
            <a className="hover:underline" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
