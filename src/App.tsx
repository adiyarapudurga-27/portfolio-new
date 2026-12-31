import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { ArrowDown, ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, Binary, BookOpen, Braces, BriefcaseBusiness, Check, ChevronRight, Code2, Coffee, Command, Cpu, Database, ExternalLink, GitBranch, GraduationCap, HeartHandshake, Layers3, Mail, MapPin, Menu, Monitor, Moon, Phone, ScanFace, Send, Sparkles, Sun, Terminal, Trophy, Utensils, X, Zap } from "lucide-react"
import { symbol } from "framer-motion/client"

const documents = `${import.meta.env.BASE_URL}documents/`
const assets = { portrait: `${documents}durga-portrait.webp`, campus: `${documents}swarnandhra-campus.webp`, resume: `${documents}adiyarapu-durga-resume.pdf`, email: "adiyarapudurga@gmail.com" }
const socials = [
  { name: "GitHub", href: "https://github.com/adiyarapudurga-27", mark: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/adiyarapu-durga/", mark: "linkedin" },
  { name: "LeetCode", href: "https://leetcode.com/u/adiyarapudurga/", mark: "leetcode" },
]
const nav = [
  ["home", "Home"], ["about", "About"], ["education", "Education"], ["experience", "Experience"],
  ["skills", "Skills"], ["projects", "Projects"], ["achievements", "Achievements"], ["certifications", "Certifications"], ["contact", "Contact"],
]
const roles = ["Full Stack Developer", "Java Developer", "Software Developer", "AI Enthusiast"]
const projects = [
  { title: "Smart Meal – AI Corporate Cafeteria Management", date: "March 2026 – Present", stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS"], blurb: "An AI-powered platform that simplifies corporate cafeteria operations. I developed it independently, building the frontend, interface, and application features.", features: ["Digital menu management", "Online food ordering", "Order tracking", "AI food recommendations", "Voice-based food search", "Peak-hour analysis", "Responsive admin dashboard"], demo: "", repo: "", kind: "meal" },
  { title: "AI Smart Attendance System", date: "December 2025", stack: ["Python", "Flask", "OpenCV", "Scikit-learn", "KNN"], blurb: "A web-based attendance system that identifies students through a webcam and records attendance automatically.", features: ["Webcam-based face detection", "Face recognition using KNN", "Automated attendance marking", "CSV attendance storage and date-wise reports"], demo: "", repo: "", kind: "attendance" },
]
const additionalProjects = [
  { title: "AI Women Safety Surveillance System", category: "AI / Computer Vision", note: "National Finalist · SRKR", icon: ScanFace, description: "A team project designed to identify potentially unsafe situations and generate alerts using AI and computer vision. I contributed to development and implementation.", stack: ["YOLO", "Computer Vision", "Safety Monitoring"] },
  { title: "AI Waste Segregator", category: "AI / Computer Vision", note: "First Prize · VISION-X 2026", icon: Sparkles, description: "A computer vision system that classifies wet, dry, plastic, and metal waste to support automated segregation and better waste management.", stack: ["Computer Vision", "Waste Classification"] },
  { title: "Early Childhood Health Risk Prediction", category: "AI / Computer Vision", note: "BR Concepts project", icon: HeartHandshake, description: "Worked with a faculty guide on a data-driven project exploring machine learning approaches to predict potential early childhood health risks.", stack: ["Python", "TensorFlow", "Keras", "Random Forest"] },
  { title: "CodSoft UI/UX Design Projects", category: "UI/UX", note: "Internship design work", icon: Monitor, description: "Designed four types of interfaces in Figma: email templates, restaurant menus, e-commerce screens, and mobile app and login screens.", stack: ["Figma", "UI/UX Design"] },
]
const education = [
  { title: "B.Tech – Computer Science and Engineering", place: "Swarnandhra College of Engineering and Technology", location: "Narsapur, Andhra Pradesh", date: "August 2023 – Present", score: "CGPA: 8.08/10", icon: GraduationCap },
  { title: "Intermediate – MPC", place: "Sasi Junior College", location: "Tanuku, Andhra Pradesh", date: "June 2021 – April 2023", score: "Percentage: 88.7%", icon: BookOpen },
  { title: "Secondary School Certificate (SSC)", place: "Roots School", location: "Tanuku, Andhra Pradesh", date: "2021", score: "Score: 600/600", icon: Award },
]
const experience = [
  { company: "CodSoft", role: "UI/UX Design Intern", place: "Kolkata, India", date: "May 15 – June 15, 2026", status: "Completed", docs: [{ label: "Offer letter", file: "codsoft-offer-letter.pdf" }, { label: "Completion certificate", file: "codsoft-completion.pdf" }], stack: ["Figma", "HTML", "CSS", "JavaScript"], points: ["Designed responsive interfaces in Figma, including email templates, restaurant menus, e-commerce interfaces, and mobile app and login screens.", "Worked on frontend development with a focus on usability and consistent layouts."] },
  { company: "TechMaven", role: "Full Stack Development Intern", status: "Completed", stack: ["Frontend", "Backend", "REST APIs", "Database Integration"], points: ["Gained practical full-stack experience developing application features involving REST APIs and database integration."] },
  { company: "BR Concepts", role: "Project / Development Internship", stack: ["Python", "Machine Learning"], points: ["Worked with a faculty guide on Early Childhood Health Risk Prediction and explored machine learning approaches."] },
  { company: "EduSkills – AICTE", role: "Python Full Stack Virtual Intern", stack: ["Python", "Full Stack Development"], points: ["Practiced Python programming and full-stack development through technical training."] },
  { company: "EduSkills – AICTE", role: "Android Developer Virtual Intern", date: "July – September 2025", status: "Completed", docs: [{ label: "Completion certificate", file: "eduskills-android.pdf" }], stack: ["Android"], points: ["Completed a 10-week virtual internship supported by Google for Developers’ India Edu Program."] },
  { company: "EduSkills – APSCHE", role: "AWS Cloud Intern", status: "Completed", docs: [{ label: "Completion certificate", file: "eduskills-aws-cloud.pdf" }], stack: ["AWS Cloud"], points: ["Completed a 120-hour short-term internship organized by EduSkills and APSCHE. Certificate issued March 31, 2025."] },
]
const skillGroups = [
  { title: "Programming", icon: Code2, skills: ["Java", "Python", "C", "JavaScript", "TypeScript"] },
  { title: "Frontend", icon: Monitor, skills: ["HTML", "CSS", "React.js", "Tailwind CSS"] },
  { title: "Backend & Data", icon: Database, skills: ["Node.js", "REST APIs", "MySQL", "Firebase"] },
  { title: "AI / ML", icon: Cpu, skills: ["OpenCV", "KNN", "Face Recognition", "GenAI", "Scikit-learn", "TensorFlow", "Keras", "Random Forest"] },
  { title: "Developer Tools", icon: Terminal, skills: ["Git", "GitHub", "VS Code", "Eclipse", "Vite", "NPM", "Google Colab", "Jupyter Notebook"] },
  { title: "UI/UX", icon: Layers3, skills: ["Figma", "UI Design", "Responsive Design"] },
]
const achievements = [
  { title: "VISION-X 2026 – AI Waste Segregator", badge: "Winner / First Prize", place: "Swarnandhra College of Engineering and Technology · Narsapur, India", date: "2026", description: "Recognized for an AI-based waste management solution that classifies wet, dry, plastic, and metal waste." },
  { title: "AI Women Safety Surveillance", badge: "National finalist", place: "SRKR Engineering College · Bhimavaram, India", date: "January 2026", description: "Worked on a YOLO-based system to detect abnormal activities and generate safety alerts." },
  { title: "AURA Safety App Ideathon", badge: "Runner-up", description: "Earned runner-up recognition for the Safety App project." },
  { title: "Medha Project Expo 2026", badge: "Second Prize", place: "Godavari Global University", date: "2026", description: "Earned second prize at the Engineers’ Day project exhibition." },
  { title: "Kiosk Vision", badge: "Participant", place: "SRM Hackathon · Chennai, India", date: "January 2026", description: "Created a smart kiosk concept using NLP, computer vision, and voice interaction." },
]
const stats = [
  { label: "CGPA", value: 8.08, suffix: "/10", icon: GraduationCap },
  { label: "Internships", value: experience.length ,suffix:"+", icon: BriefcaseBusiness },
  { label: "Featured Projects", value: projects.length + additionalProjects.length,  suffix:"+",icon: Layers3 },
  { label: "Competition Entries", value: achievements.length,suffix:"+", icon: Trophy },
]
type Credential = { title: string; issuer: string; date: string; detail?: string; image?: string; pdf?: string; source?: string; verification?: string }
const certifications: Credential[] = [
  { title: "Certified Implementation Specialist: Data Foundations", issuer: "ServiceNow", date: "August 15, 2026", detail: "CMDB and CSDM", pdf: "servicenow-data-foundations.pdf" },
  { title: "Agentic AI Certified Foundations Associate", issuer: "Oracle", date: "August 11, 2026", pdf: "oracle-agentic-ai.pdf" },
  { title: "Programming in Java", issuer: "NPTEL", date: "Jul–Oct 2025", detail: "Elite certificate", image: "nptel-java.webp" },
  { title: "Deep Learning for Natural Language Processing", issuer: "NPTEL", date: "Jan–Apr 2026", image: "nptel-deep-learning-nlp.webp", pdf: "nptel-deep-learning-nlp.pdf" },
  { title: "The Joy of Computing Using Python", issuer: "NPTEL", date: "Jul–Oct 2024", image: "nptel-python.webp" },
  { title: "Introduction to Modern AI", issuer: "Cisco Networking Academy", date: "June 22, 2026", image: "cisco-modern-ai.webp" },
  { title: "Introduction to Data Science", issuer: "Cisco Networking Academy", date: "March 7, 2026", image: "cisco-data-science.webp", pdf: "cisco-data-science.pdf" },
  { title: "Kaggle Community Member", issuer: "Kaggle", date: "June 5, 2026", detail: "Community badge", image: "kaggle-community.webp" },
  { title: "Getting Started with Linux Fundamentals", issuer: "Red Hat Training", date: "December 16, 2025", detail: "Certificate of attendance · 16 credit hours", pdf: "red-hat-linux-fundamentals.pdf", verification: "https://www.credly.com/badges/3320d0ca-3957-4965-99f9-e6ca749da29b" },
]
const workshops = [
  { title: "Deep Learning Workshop", description: "Deep learning fundamentals", date: "July 14–18, 2025" },
  { title: "Generative AI Workshop", description: "Generative AI concepts and applications", date: "July 20–25, 2025" },
  { title: "Ideathon.AI Workshop", description: "Certificate of participation · Swarnandhra College", date: "December 18–20, 2025", document: "ideathon-ai-workshop.webp" },
]

const frame = "mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-12"
const panel = "rounded-2xl border border-line bg-panel/90 shadow-[0_12px_36px_-22px_var(--depth),inset_0_1px_0_var(--glint)]"
const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition hover:-translate-y-0.5 active:translate-y-0"
const outline = `${action} border border-line bg-panel text-ink hover:border-accent/65`
const primary = `${action} border border-[#cdbaff] bg-[#cdbaff] text-[#1a1030] shadow-[0_6px_26px_#aa83f653,inset_0_1px_0_#fff9] hover:bg-[#dfd1ff]`
const mono = "font-mono text-sm font-medium tracking-[0.12em]"
const iconBox = "grid size-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent"

function SocialIcon({ mark }: { mark: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
    {mark === "github" ? <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.08.67-3.73-1.3-3.73-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14.98 1.7 2.58 1.2 3.2.92.1-.72.39-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.14-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.06 1.14a10.65 10.65 0 0 1 5.56 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.53.23 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.26-2.6 5.2-5.07 5.47.4.35.75 1.01.75 2.05V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" /> :
      mark === "linkedin" ? <path d="M4.1 3a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM2.4 9h3.4v12H2.4zm6 0h3.3v1.63h.05A3.63 3.63 0 0 1 15 8.8c3.47 0 4.12 2.23 4.12 5.14V21h-3.45v-6.26c0-1.49-.03-3.42-2.08-3.42-2.08 0-2.4 1.62-2.4 3.3V21H8.4Z" /> :
        <path d="M14.3 3.3a1.25 1.25 0 0 1 0 1.76l-1.7 1.7 3.25 3.25a1.25 1.25 0 0 1-1.76 1.77l-3.26-3.26-4.46 4.46a2.9 2.9 0 0 0 0 4.1l1.83 1.83a2.9 2.9 0 0 0 4.1 0l2.03-2.02a1.25 1.25 0 0 1 1.76 1.77l-2.02 2.02a5.4 5.4 0 0 1-7.64 0L4.6 18.85a5.4 5.4 0 0 1 0-7.64l7.94-7.91a1.25 1.25 0 0 1 1.76 0Zm-4.53 10.8h10.1a1.2 1.2 0 0 1 0 2.4H9.77a1.2 1.2 0 0 1 0-2.4Z" />}
  </svg>
}

function Logo() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Adiyarapu Durga, home">
    <span className="grid size-9 place-items-center rounded-lg border border-accent/45 bg-accent/10 font-display text-base font-bold tracking-tight text-accent shadow-[inset_0_0_15px_#b28aff29]">AD.</span>
    <span className="hidden font-display text-sm font-bold tracking-tight xl:inline">Durga<span className="text-accent">.</span></span>
  </a>
}

function Socials() {
  return <div className="flex flex-wrap gap-2">{socials.map(({ name, href, mark }) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name} className="grid size-11 place-items-center rounded-lg border border-line bg-panel/75 text-muted transition hover:border-accent/60 hover:text-accent"><SocialIcon mark={mark} /></a>)}</div>
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ delay, duration: 0.45, ease: "easeOut" }}>{children}</motion.div>
}

function SectionHeading({ number, label, title, accent, description }: { number: string; label: string; title: string; accent: string; description?: string }) {
  return <div className="mb-8 sm:mb-10">
    <div className={`${mono} mb-3 flex items-center gap-3 text-accent`}><span className="h-px w-7 bg-accent"></span>{number} / {label}</div>
    <h2 className="font-display text-[clamp(2.3rem,5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.05em]">{title} <span className="text-accent">{accent}</span></h2>
    {description && <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{description}</p>}
  </div>
}

function Tags({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2">{items.map(item => <li key={item} className="rounded-md border border-line bg-soft px-2.5 py-1 font-mono text-xs text-muted">{item}</li>)}</ul>
}

function CredentialGallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Credential | null>(null)
  return <>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{certifications.map(item => <article key={item.title} className={`${panel} flex h-full flex-col overflow-hidden transition hover:border-accent/50`}>
      {item.image
        ? <button type="button" aria-label={`Preview ${item.title}`} onClick={() => { setSelected(item); dialog.current?.showModal() }} className="group relative grid h-44 w-full place-items-center border-b border-line bg-soft p-3 focus-visible:-outline-offset-4">
          <img src={documents + item.image} alt="" loading="lazy" decoding="async" className="h-full max-h-37 w-full object-contain transition group-hover:scale-[1.025]" />
          <span className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-md border border-line bg-panel text-accent"><ArrowUpRight className="size-4" /></span>
        </button>
        : <div className="grid h-44 place-items-center border-b border-line bg-[radial-gradient(ellipse_at_center,var(--hero-halo),transparent_70%)]"><span className={`${iconBox} size-15`}><Award className="size-7" /></span></div>}
      <div className="flex grow flex-col p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm"><p className="font-semibold text-cyan">{item.issuer}</p><p className="font-mono text-muted">{item.date}</p></div>
        <h3 className="font-display text-xl font-bold leading-snug">{item.title}</h3>
        {item.detail && <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>}
        <div className="mt-auto flex flex-wrap gap-x-4 pt-2 text-sm font-semibold text-accent">
          {item.image && <button type="button" className="inline-flex min-h-11 items-center gap-1.5 hover:underline" onClick={() => { setSelected(item); dialog.current?.showModal() }}>Preview <ArrowUpRight className="size-4" /></button>}
          {item.pdf && <a href={documents + item.pdf} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:underline">Open PDF <ArrowUpRight className="size-4" /></a>}
          {item.source && <a href={item.source} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:underline">View credential <ArrowUpRight className="size-4" /></a>}
          {item.verification && <a href={item.verification} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:underline">Verify on Credly <ArrowUpRight className="size-4" /></a>}
        </div>
      </div>
    </article>)}</div>
    <dialog ref={dialog} aria-labelledby="credential-preview-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100%_-_2rem),58rem)] overflow-auto rounded-2xl border border-line bg-panel p-4 text-ink shadow-2xl backdrop:bg-[#020611]/80 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-cyan">{selected?.issuer}</p><h2 id="credential-preview-title" className="font-display text-xl font-bold sm:text-2xl">{selected?.title}</h2></div><button type="button" onClick={() => dialog.current?.close()} aria-label="Close credential preview" className="grid size-11 shrink-0 place-items-center rounded-lg border border-line"><X className="size-5" /></button></div>
      {selected?.image && <img src={documents + selected.image} alt={`${selected.title} — ${selected.issuer}, ${selected.date}`} className="mx-auto max-h-[65dvh] w-full object-contain" />}
      {selected?.pdf && <a href={documents + selected.pdf} target="_blank" rel="noreferrer" className={`${outline} mt-4`}>Open original PDF <ArrowUpRight className="size-4" /></a>}
    </dialog>
  </>
}

function TypingRole() {
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(roles[0])
  useEffect(() => {
    if (reduce) return
    let index = 0, length = roles[0].length, erase = true
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      if (erase && length === 0) {
        index = (index + 1) % roles.length
        erase = false
      }
      length += erase ? -1 : 1
      setTyped(roles[index].slice(0, length))
      if (length === roles[index].length) {
        erase = true
        timer = setTimeout(tick, 2200)
      } else timer = setTimeout(tick, erase ? 37 : 64)
    }
    timer = setTimeout(tick, 2600)
    return () => clearTimeout(timer)
  }, [reduce])
  return <div className="mt-5 flex min-h-7 items-center gap-2.5 font-mono text-[clamp(.93rem,2vw,1.13rem)] font-medium text-cyan">
    <span className="sr-only">Full Stack Developer, Java Developer, Software Developer, AI Enthusiast</span>
    <ChevronRight aria-hidden="true" className="size-5" /><span aria-hidden="true">{reduce ? roles[0] : typed}<span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-0.5 bg-current motion-safe:animate-[blink_1.15s_step-end_infinite]"></span></span>
  </div>
}

const orbitChips = [
  { name: "Java", icon: Coffee, placement: "left-[2%] top-[22%] sm:left-[4%]", color: "text-[#f8bb87]" },
  { name: "React", icon: Command, placement: "right-[1%] top-[27%] sm:right-[2%]", color: "text-[#65e6ff]" },
  { name: "Python", icon: Terminal, placement: "bottom-[19%] left-[1%] sm:left-[3%]", color: "text-[#91b9ff]" },
  { name: "AI", icon: Sparkles, placement: "bottom-[13%] right-[6%] sm:right-[9%]", color: "text-[#d3b5ff]" },
]
const stars = Array.from({ length: 59 }, (_, i) => ({ x: (i * 137.83 + 19) % 560, y: (i * i * 7.819 + 21) % 450, bright: i % 11 === 0 }))

function Orbit() {
  const reduce = useReducedMotion()
  const [portraitFailed, setPortraitFailed] = useState(false)
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 650], [0, 22])
  const tiltX = useMotionValue(0), tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 125, damping: 20 })
  const rotateY = useSpring(tiltY, { stiffness: 125, damping: 20 })
  return <figure className="relative mx-auto aspect-[560/480] w-full max-w-[560px] [perspective:950px]" aria-label={assets.portrait && !portraitFailed ? "Portrait of Adiyarapu Durga" : "AD monogram portrait placeholder surrounded by technology icons"} onPointerMove={e => {
    if (reduce || e.pointerType !== "mouse") return
    const rect = e.currentTarget.getBoundingClientRect()
    tiltX.set((.5 - (e.clientY - rect.top) / rect.height) * 18)
    tiltY.set(((e.clientX - rect.left) / rect.width - .5) * 22)
  }} onPointerLeave={() => { tiltX.set(0); tiltY.set(0) }}>
    <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={reduce ? undefined : { y: parallax, rotateX, rotateY }} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 560 460" fill="none">
        <defs>
          <radialGradient id="orbit-halo"><stop stopColor="#a56dff" stopOpacity=".45"/><stop offset=".63" stopColor="#6836b7" stopOpacity=".24"/><stop offset="1" stopColor="#21173c" stopOpacity="0"/></radialGradient>
          <linearGradient id="orbit-line"><stop stopColor="#8965ca" stopOpacity=".24"/><stop offset=".47" stopColor="#c093ff" stopOpacity=".9"/><stop offset="1" stopColor="#80fbd0" stopOpacity=".56"/></linearGradient>
          <radialGradient id="orb-core" cx=".37" cy=".28" r=".84"><stop stopColor="#57388b"/><stop offset=".63" stopColor="#271c49"/><stop offset="1" stopColor="#120d25"/></radialGradient>
          <linearGradient id="sphere-line" x1="156" y1="75" x2="429" y2="355" gradientUnits="userSpaceOnUse"><stop stopColor="#e8d0ff"/><stop offset=".48" stopColor="#a574f7"/><stop offset="1" stopColor="#70f5c4"/></linearGradient>
          <linearGradient id="orb-type" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#eef5ff"/><stop offset="1" stopColor="#79b0ff"/></linearGradient>
          <clipPath id="orb-clip"><circle cx="280" cy="219" r="131"/></clipPath>
          <filter id="orb-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="11"/></filter>
        </defs>
        <ellipse cx="280" cy="222" rx="276" ry="218" fill="url(#orbit-halo)"/>
        {stars.map(({ x, y, bright }, i) => <circle key={i} cx={x} cy={y} r={bright ? 1.45 : .8} fill={bright ? "#78b9ff" : "#758ed5"} opacity={bright ? .83 : .44}/>)}
        <path d="M280 21v397M46 219h468" stroke="#6381d5" strokeOpacity=".22" strokeDasharray="3 7"/>
        <circle cx="280" cy="219" r="158" stroke="#6381d5" strokeOpacity=".37" strokeDasharray="2 7"/>
        <circle cx="280" cy="219" r="140" stroke="#6381d5" strokeOpacity=".27"/>
        <ellipse cx="280" cy="219" rx="217" ry="81" transform="rotate(-23 280 219)" stroke="url(#orbit-line)"/>
        <ellipse cx="280" cy="219" rx="213" ry="88" transform="rotate(25 280 219)" stroke="url(#orbit-line)" strokeOpacity=".68"/>
        <circle cx="280" cy="219" r="136" stroke="#b277ff" strokeWidth="13" opacity=".65" filter="url(#orb-glow)"/>
        <circle cx="280" cy="219" r="132" fill="url(#orb-core)" stroke="url(#sphere-line)" strokeWidth="3"/>
        <g clipPath="url(#orb-clip)" stroke="#7395ee" strokeOpacity=".17">
          {[35, 67, 94].map(r => <ellipse key={r} cx="280" cy="219" rx={r} ry="113" />)}
          {[37, 73, 101].map(r => <ellipse key={r} cx="280" cy="219" rx="113" ry={r} />)}
          <path d="M166 219h228M280 105v228"/>
        </g>
        {assets.portrait && !portraitFailed
          ? <image href={assets.portrait} x="149" y="88" width="262" height="262" preserveAspectRatio="xMidYMid slice" clipPath="url(#orb-clip)" onError={() => setPortraitFailed(true)} />
          : <><text x="280" y="242" textAnchor="middle" fill="url(#orb-type)" fontFamily="Space Grotesk, sans-serif" fontSize="77" fontWeight="700" letterSpacing="-6">AD<tspan fill="#51dbf9">.</tspan></text><path d="M264 264h32" stroke="#6cc6ff" strokeOpacity=".8" /></>}
        <path d="M80 285C96 307 134 310 183 304m192-58c71-35 114-69 108-94" stroke="url(#orbit-line)" strokeWidth="2"/>
        <path d="M125 119c17-6 52-4 91 8m161 99c72 43 120 74 109 84" stroke="url(#orbit-line)" strokeOpacity=".8" />
        {[[112,282],[433,139],[377,344],[160,123],[281,61]].map(([x,y], i) => <g key={x}><circle cx={x} cy={y} r="7" fill={i % 2 ? "#54c7ff" : "#557fff"} opacity=".18"/><circle cx={x} cy={y} r="2.6" fill={i % 2 ? "#86e9ff" : "#9bb5ff"}/></g>)}
        <path d="M51 82V64h18m422 0h18v18M51 368v18h18m422 0h18v-18" stroke="#778dcc" strokeOpacity=".5"/>
      </svg>
    {orbitChips.map(({ name, icon: Icon, placement, color }, i) => <motion.div key={name} aria-hidden="true" style={reduce ? undefined : { z: 42 + i * 7 }} animate={reduce ? undefined : { y: [0, -7, 0] }} transition={{ repeat: Infinity, duration: 4.8 + i * .45, delay: .3 * i, ease: "easeInOut" }} className={`absolute ${placement} flex items-center gap-2 rounded-xl border border-[#735698] bg-[#251a3b]/95 px-2.5 py-2 font-mono text-xs font-semibold text-[#f0e6ff] shadow-[0_9px_22px_#120820a8,inset_0_1px_0_#ffffff26] sm:px-3 sm:py-2.5`}>
      <Icon className={`size-4 sm:size-5 ${color}`} />{name}
    </motion.div>)}
    </motion.div>
  </figure>
}

function CampusCard() {
  const [failed, setFailed] = useState(false)
  return <figure className={`${panel} group relative mb-7 overflow-hidden`}>
    <div className="relative isolate grid min-h-65 items-end overflow-hidden bg-soft sm:min-h-84">
      {failed ? <GraduationCap aria-hidden="true" className="absolute left-1/2 top-1/3 size-16 -translate-x-1/2 text-accent" /> : <img src={assets.campus} alt="Aerial view of the Swarnandhra College campus in Narsapur" loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100a1c] via-[#100a1c20] to-transparent" />
      <figcaption className="relative flex flex-wrap items-end justify-between gap-3 p-5 text-white sm:p-7">
        <div><p className="font-mono text-sm font-semibold text-[#a7fbd8]">B.TECH CAMPUS · NARSAPUR</p><p className="mt-1 max-w-2xl font-display text-2xl font-semibold sm:text-3xl">Swarnandhra College of Engineering and Technology</p></div>
        <a href="https://www.swarnandhra.ac.in/" target="_blank" rel="noreferrer" className={`${action} border border-[#c6afd678] bg-[#1b1228] text-[#f2e9ff]`}>College website <ArrowUpRight className="size-4" /></a>
      </figcaption>
    </div>
  </figure>
}

function SkillsExplorer() {
  const [filter, setFilter] = useState("All skills")
  const groups = skillGroups.filter(group => filter === "All skills" || group.title === filter)
  return <div className={`${panel} relative overflow-hidden p-4 sm:p-7`}>
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
    <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter skills">
      {["All skills", ...skillGroups.map(g => g.title)].map(name => <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`${action} border ${filter === name ? "border-accent/60 bg-accent/15 text-accent" : "border-line bg-soft text-muted hover:text-ink"}`}>{name}</button>)}
    </div>
    <p className="mb-4 flex items-center gap-2 font-mono text-sm text-cyan" role="status"><span className="size-2 rounded-full bg-cyan" /> {groups.reduce((sum, group) => sum + group.skills.length, 0)} skills across {groups.length} {groups.length === 1 ? "category" : "categories"}</p>
    <div className={`grid gap-4 ${groups.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""}`}>{groups.map(({ title, icon: Icon, skills }) => <article key={title} className="rounded-xl border border-line bg-soft/80 p-4 shadow-[inset_0_1px_0_var(--glint)] sm:p-5">
      <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-bold"><span className={iconBox}><Icon className="size-5" /></span>{title}</h3>
      <ul className="flex flex-wrap gap-2">{skills.map(name => <li key={name} className="rounded-lg border border-line bg-panel px-3 py-2 text-sm font-medium shadow-[0_3px_0_var(--depth)] motion-safe:transition-transform motion-safe:hover:-translate-y-1 hover:border-accent/60 hover:text-accent">{name}</li>)}</ul>
    </article>)}</div>
  </div>
}

function Stat({ stat }: { stat: typeof stats[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const onScreen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(stat.value)
  useEffect(() => {
    if (!onScreen || reduce) return
    let raf = 0
    const start = performance.now()
    const update = (time: number) => {
      const t = Math.min(1, (time - start) / 680)
      setValue(stat.value * (1 - (1 - t) ** 3))
      if (t < 1) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [onScreen, reduce, stat.value])
  return <div ref={ref} className="flex items-center gap-3 bg-panel px-3 py-4 sm:gap-4 sm:px-5 sm:py-5 lg:px-7">
    <span className={`${iconBox} max-sm:size-9`}><stat.icon className="size-5" aria-hidden="true" /></span>
    <div><div aria-hidden="true" className="font-display text-2xl font-bold leading-none tracking-tight tabular-nums sm:text-[30px]">{value.toFixed(stat.suffix ? 2 : 0)}{stat.suffix && <span className="ml-0.5 text-sm font-medium text-muted">{stat.suffix}</span>}</div><span className="sr-only">{stat.value}{stat.suffix}</span><p className="mt-1 text-sm leading-snug text-muted">{stat.label}</p></div>
  </div>
}

function ProjectArt({ kind }: { kind: string }) {
  const meal = kind === "meal"
  const tone = meal ? "#52ead3" : "#a9a7ff"
  return <div role="img" aria-label={meal ? "Illustration of a cafeteria management dashboard" : "Illustration of an attendance dashboard with facial detection guides"} className={`relative grid h-56 overflow-hidden border-b border-line px-4 pt-7 sm:h-66 sm:px-7 ${meal ? "bg-[#0a2024]" : "bg-[#161b39]"}`}>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(#819bdd18_1px,transparent_1px),linear-gradient(90deg,#819bdd18_1px,transparent_1px)] [background-size:26px_26px]" />
    <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at 65% 95%, ${tone}32, transparent 75%)` }} />
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[510px] overflow-hidden rounded-t-xl border border-[#6c88bf5c] bg-[#0b1223] text-[#e4ecff] shadow-[0_14px_40px_#0008]">
      <div className="flex items-center gap-1.5 border-b border-[#26334c] px-3 py-2.5">
        {["#e697a0","#e5c688","#75cdb3"].map(c => <span key={c} className="size-1.5 rounded-full" style={{ backgroundColor: c }}/>)}
        <span className="ml-auto font-mono text-xs text-[#b2c4e6]">{meal ? "CAFETERIA / DASHBOARD" : "ATTENDANCE / WORKSPACE"}</span>
      </div>
      <div className="flex h-full">
        <div className="hidden w-[27%] shrink-0 border-r border-[#26334c] p-3 min-[480px]:block">
          <div className="mb-4 flex items-center gap-2" style={{ color: tone }}>{meal ? <Utensils className="size-4" /> : <ScanFace className="size-4" />}<b className="text-xs">{meal ? "Smart Meal" : "Smart Attendance"}</b></div>
          {(meal ? ["Overview", "Menu", "Orders"] : ["Overview", "Recognition", "Reports"]).map((x, i) => <div className={`mb-1 rounded px-1 py-1 font-mono text-xs ${i === 0 ? "bg-[#1a2942] text-white" : "text-[#afbdd9]"}`} key={x}>{x}</div>)}
        </div>
        <div className="min-w-0 grow p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2"><b className="text-sm">{meal ? "Cafeteria overview" : "Recognition workspace"}</b><span className="hidden rounded bg-[#1a2942] px-1.5 py-1 font-mono text-xs min-[400px]:inline" style={{ color: tone }}>{meal ? "AI insights" : "Face detection"}</span></div>
          {meal ? <div className="grid h-28 grid-cols-3 gap-2">
            {["Menu","Orders","Peak hours"].map((label, i) => <div key={label} className="rounded-md border border-[#26334c] bg-[#111e31] p-2"><div className="font-mono text-xs text-[#b2c4e6]">{label}</div>
              {i === 0 ? <Utensils className="mx-auto mt-3 size-8" color={tone} /> : <div className="mt-4 flex h-12 items-end justify-between gap-1">{[35, 65, 50, 84, 73, 98].map((h,j) => <span key={j} className="w-full rounded-t" style={{ height: `${i === 1 ? h : 116-h}%`, background: `linear-gradient(${tone}, #223953)` }} />)}</div>}
            </div>)}
          </div> : <div className="grid h-28 grid-cols-[1.3fr_1fr] gap-2">
            <div className="relative grid place-items-center overflow-hidden rounded-md border border-[#394468] bg-[radial-gradient(ellipse_at_center,#2b3d71,#11192c)]"><svg viewBox="0 0 100 90" className="h-23 w-25" fill="none"><path d="M22 29V16h14m28 0h14v13m0 29v13H64m-28 0H22V58" stroke={tone} strokeWidth="2"/><path d="M31 56l-4 17 23 11 23-11-4-17-5-23-14-9-14 9-5 23Zm0 0 19 16 19-16M36 33l14 20 14-20M31 56l19-3 19 3" stroke="#7e98f4" strokeWidth="1.2"/><path d="M18 48h64" stroke="#83f3f1" strokeOpacity=".75"/></svg></div>
            <div className="rounded-md border border-[#394468] bg-[#11192c] p-2"><span className="font-mono text-xs text-[#b2c4e6]">Report queue</span>{[0, 1, 2].map(i => <div key={i} className="mt-2.5 flex items-center gap-2"><span className="size-1.5 rounded-full" style={{backgroundColor:tone}} /><span className="h-1 rounded bg-[#435479]" style={{width: `${85-i*16}%`}} /></div>)}</div>
          </div>}
        </div>
      </div>
    </div>
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#070e20]/50 to-transparent" />
  </div>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return <Reveal delay={index * .12} className="h-full"><article className={`${panel} flex h-full flex-col overflow-hidden transition hover:border-accent/50`}>
    <ProjectArt kind={project.kind} />
    <div className="flex grow flex-col p-5 sm:p-7">
      <p className="mb-2 font-mono text-sm text-cyan">{project.date}</p><h3 className="font-display text-2xl font-bold leading-tight tracking-tight">{project.title}</h3>
      <p className="mb-5 mt-3 leading-7 text-muted">{project.blurb}</p><Tags items={project.stack} />
      <details className="group mb-5 mt-4 border-b border-line">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden"><ChevronRight className="size-4 transition group-open:rotate-90" /> Key features</summary>
        <ul className="grid gap-2 pb-4 text-sm leading-6 text-muted sm:grid-cols-2">{project.features.map(f => <li className="flex gap-2" key={f}><Check className="mt-1 size-4 shrink-0 text-cyan" />{f}</li>)}</ul>
      </details>
      <div className="mt-auto flex flex-wrap gap-2">{[{ url: project.demo, label: "Live Demo", icon: ExternalLink }, { url: project.repo, label: "GitHub", icon: Code2 }].map(({ url, label, icon: Icon }) => url
        ? <a className={outline} key={label} href={url} target="_blank" rel="noreferrer"><Icon className="size-4" />{label}</a>
        : <button type="button" className={`${outline} cursor-not-allowed text-muted`} disabled key={label}><Icon className="size-4" />{label}</button>)}</div>
      {(!project.demo || !project.repo) && <p className="mt-3 text-sm text-muted">{!project.demo && !project.repo ? "Demo and GitHub links not yet available." : "One project link is not yet available."}</p>}
    </div>
  </article></Reveal>
}

const fields = [
  { name: "fullName", label: "Full Name", type: "text", hint: "Your name", autocomplete: "name" },
  { name: "email", label: "Email Address", type: "email", hint: "you@example.com", autocomplete: "email" },
  { name: "subject", label: "Subject", type: "text", hint: "What would you like to discuss?", autocomplete: "off" },
  { name: "message", label: "Message", type: "textarea", hint: "Tell me a little about your idea…", autocomplete: "off" },
] as const

function ContactForm() {
  const [draft, setDraft] = useState("")
  const [status, setStatus] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const draftRef = useRef<HTMLTextAreaElement>(null)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(fields.map(f => [f.name, String(data.get(f.name) ?? "").trim()]))
    const next: Record<string, string> = {}
    fields.forEach(f => { if (!values[f.name]) next[f.name] = `Enter ${f.name === "email" ? "your email address" : f.name === "fullName" ? "your full name" : `a ${f.label.toLowerCase()}`}.` })
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address."
    setErrors(next)
    if (Object.keys(next).length) {
      setDraft("")
      setStatus("Check the highlighted fields.")
      const invalid = form.elements.namedItem(Object.keys(next)[0])
      if (invalid instanceof HTMLElement) invalid.focus()
      return
    }
    setDraft(`Subject: ${values.subject}\nFrom: ${values.fullName} <${values.email}>\n\n${values.message}`)
    setStatus("Draft ready to copy. No message was sent.")
  }
  const copyDraft = async () => {
    try { await navigator.clipboard.writeText(draft); setStatus("Draft copied. No message was sent.") }
    catch { draftRef.current?.focus(); draftRef.current?.select(); setStatus("Copy the selected draft using your device’s copy shortcut.") }
  }
  return <form noValidate onSubmit={onSubmit} className={`${panel} grid gap-4 p-5 sm:grid-cols-2 sm:p-7`}>
    {fields.map(f => {
      const classes = "mt-2 w-full rounded-lg border border-line bg-soft px-3 py-3 text-sm text-ink placeholder:text-muted"
      const shared = { id: `field-${f.name}`, name: f.name, placeholder: f.hint, required: true, "aria-invalid": !!errors[f.name], "aria-describedby": errors[f.name] ? `error-${f.name}` : undefined }
      return <div key={f.name} className={f.name === "subject" || f.name === "message" ? "sm:col-span-2" : ""}>
        <label htmlFor={shared.id} className="text-sm font-semibold">{f.label}</label>
        {f.type === "textarea" ? <textarea {...shared} className={classes} rows={4} maxLength={3000} /> : <input {...shared} className={classes} autoComplete={f.autocomplete} maxLength={f.name === "email" ? 254 : 140} type={f.type} />}
        {errors[f.name] && <p id={`error-${f.name}`} className="mt-1 text-sm text-error">{errors[f.name]}</p>}
      </div>
    })}
    <div className="sm:col-span-2"><button type="submit" className={primary}><Send className="size-4" />Prepare Message</button>
      <p className="mt-3 text-sm leading-6 text-muted">This form prepares a local draft. It cannot send messages yet.</p>
      <p role="status" className="mt-1 text-sm font-medium text-cyan">{status}</p>
      {draft && <div className="mt-3 space-y-2"><textarea ref={draftRef} aria-label="Message draft" readOnly value={draft} className="w-full rounded-lg border border-line bg-soft p-3 text-sm text-ink" rows={4} /><button type="button" onClick={copyDraft} className={outline}>Copy draft</button></div>}
    </div>
  </form>
}

export default function App() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const [active, setActive] = useState("home")
  const [menu, setMenu] = useState(false)
  const [light, setLight] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const sections = [...document.querySelectorAll<HTMLElement>("main section[data-nav]")]
        let id = "home"
        sections.forEach(s => { if (s.getBoundingClientRect().top <= 156) id = s.id })
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) id = "contact"
        setActive(id)
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", update); window.removeEventListener("resize", update) }
  }, [])
  const resumeButton = (classes: string, label: string) => assets.resume
    ? <a className={classes} href={assets.resume} download><ArrowDownToLine className="size-4" />{label}</a>
    : <button className={classes} type="button" onClick={() => { setMenu(false); dialog.current?.showModal() }}><ArrowDownToLine className="size-4" />{label}</button>
  const navLink = (id: string, label: string, mobile = false) => <a key={id} href={`#${id}`} onClick={() => { setActive(id); if (mobile) { setMenu(false); requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true })) } }} aria-current={active === id ? "location" : undefined} className={`relative flex min-h-11 items-center rounded-md px-2 text-sm font-medium transition hover:text-ink ${active === id ? "text-ink" : "text-muted"} ${mobile ? "px-4" : ""}`}>
    {label}{active === id && !mobile && <motion.span layoutId={reduce ? undefined : "active-nav"} className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent" />}
  </a>
  return <div data-theme={light ? "light" : "dark"} className="min-h-screen bg-canvas text-ink">
    <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-70 focus:rounded focus:bg-panel focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className={`${frame} flex h-[70px] items-center justify-between gap-3`}>
        <Logo />
        <nav aria-label="Main navigation" className="hidden lg:flex lg:gap-0.5 xl:gap-1.5">{nav.map(([id, label]) => navLink(id, label))}</nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button type="button" title={light ? "Switch to dark mode" : "Switch to light mode"} aria-label="Light mode" aria-pressed={light} onClick={() => setLight(!light)} className="grid size-11 place-items-center rounded-lg border border-line bg-panel/60 text-muted transition hover:text-ink">{light ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}</button>
          {resumeButton(`${outline} max-[360px]:hidden`, "Résumé")}
          <button ref={menuToggle} type="button" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-lg border border-line lg:hidden">{menu ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menu} onKeyDown={e => { if (e.key === "Escape") { setMenu(false); menuToggle.current?.focus() } }} className="max-h-[calc(100dvh-70px)] overflow-auto border-t border-line px-5 py-2 lg:hidden">{nav.map(([id, label]) => navLink(id, label, true))}</nav>
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent to-cyan" style={{ scaleX: scrollYProgress }} />
    </header>
    <main>
      <section id="home" data-nav tabIndex={-1} className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_at_76%_33%,var(--hero-halo),transparent_56%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,#000,transparent_90%)]" />
        <div className={frame}>
          <div className="grid items-center gap-4 pb-8 pt-13 sm:pt-16 lg:min-h-[565px] lg:grid-cols-[1.12fr_1fr] lg:gap-5 lg:pb-12 lg:pt-13">
            <motion.div initial={reduce ? false : { opacity: .25, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent"><span className="size-1.5 rounded-full bg-cyan shadow-[0_0_9px_currentColor]"></span> Open to internship opportunities</div>
              <h1 className="mt-5 font-display text-[clamp(2.85rem,7.4vw,6.65rem)] font-bold uppercase leading-[.88] tracking-[-0.075em]">Adiyarapu<br/><span className="bg-gradient-to-r from-accent via-[var(--name-mid)] to-cyan bg-clip-text text-transparent">Durga</span><span className="text-cyan">.</span></h1>
              <p className="mt-5 text-sm font-semibold text-ink sm:text-base">Computer Science Engineering Student <span className="mx-1 text-accent">|</span> Full Stack Developer</p>
              <TypingRole />
              <p className="mt-4 text-base font-semibold text-ink">Building Smart Solutions Through Code &amp; Creativity.</p>
              <p className="mt-2 max-w-[545px] text-[15px] leading-[1.72] text-muted sm:text-base">I'm a passionate Computer Science Engineering student with hands-on experience in Java, Python, frontend development, REST APIs, and database integration. I enjoy building innovative, user-focused applications and solving real-world problems through technology.</p>
              <div className="mt-6 flex flex-wrap gap-2.5"><a href="#projects" className={primary}>Explore My Work <ArrowUpRight className="size-4" /></a>{resumeButton(outline, "Download Resume")}<a href="#contact" className={`${action} text-muted hover:text-ink`}>Contact Me <ArrowRight className="size-4" /></a></div>
              <div className="mt-6 flex items-center gap-3"><Socials /><div aria-hidden="true" className="h-px w-10 bg-line"></div><a href="#projects" className="grid size-11 place-items-center rounded-full text-muted transition hover:bg-panel hover:text-accent" aria-label="Scroll to featured projects"><ArrowDown className="size-[18px]" /></a></div>
            </motion.div>
            <Orbit />
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">{stats.map(stat => <Stat key={stat.label} stat={stat} />)}</div>
        </div>
      </section>

      <section id="projects" data-nav tabIndex={-1} className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="01" label="SELECTED WORK" title="Featured" accent="Projects." description="Full-stack applications, computer vision experiments, and interface design work." />
        <div className="grid gap-5 lg:grid-cols-2">{projects.map((project, i) => <ProjectCard key={project.title} project={project} index={i} />)}</div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">{additionalProjects.map(({ title, category, note, icon: Icon, description, stack }) => <article key={title} className={`${panel} p-5 transition hover:border-accent/55 sm:p-6`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><span className={iconBox}><Icon className="size-5" /></span><span className="font-mono text-sm text-cyan">{category}</span></div>
          <p className="mb-1 text-sm font-medium text-accent">{note}</p><h3 className="font-display text-2xl font-bold tracking-tight">{title}</h3><p className="mb-4 mt-2 leading-7 text-muted">{description}</p><Tags items={stack} />
        </article>)}</div>
      </section>

      <section id="about" data-nav tabIndex={-1} className="border-y border-line bg-soft/45">
        <div className={`${frame} grid gap-6 py-14 md:grid-cols-[.85fr_1.15fr] md:items-start sm:py-18`}>
          <SectionHeading number="02" label="INTRODUCTION" title="About" accent="Me." />
          <Reveal className={`${panel} p-6 sm:p-8`}><div className="mb-4 flex items-center gap-3 text-accent"><Terminal className="size-5" /><span className={mono}>A LITTLE ABOUT ME</span></div>
            <div className="space-y-4 leading-7 text-muted"><p>I'm Adiyarapu Durga, a Computer Science and Engineering student at Swarnandhra College of Engineering and Technology. I have practical experience in full-stack web development, UI/UX design, Java programming, Python, and AI-based applications.</p><p>Through internships, hackathons, and personal projects, I've developed an interest in building reliable, scalable, and user-friendly software solutions. I'm continuously improving my technical and problem-solving skills and looking for software development internship opportunities where I can contribute, learn, and grow as a developer.</p></div>
          </Reveal>
        </div>
      </section>

      <section id="education" data-nav tabIndex={-1} className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="03" label="ACADEMIC BACKGROUND" title="My" accent="Education." />
        <CampusCard />
        <ol className="relative ml-3 space-y-4 border-l border-accent/30 pl-5 sm:ml-4 sm:pl-8">{education.map(({ icon: Icon, ...entry }, i) => <li key={entry.title} className="relative"><div className="absolute -left-[25px] top-8 size-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)] sm:-left-[37px]" /><Reveal delay={i * .07}><article className={`${panel} flex flex-wrap items-start gap-4 p-5 sm:p-6`}>
          <div className={iconBox}><Icon className="size-5" /></div><div className="min-w-0 flex-1 basis-42"><h3 className="font-display text-xl font-bold">{entry.title}</h3><p className="mt-1 text-sm leading-6 text-muted">{entry.place}</p><p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><MapPin className="size-4 shrink-0" />{entry.location}</p></div>
          <div className="flex flex-wrap items-center gap-2 text-sm md:justify-end"><span className="font-mono text-muted">{entry.date}</span><span className="rounded-md bg-accent/10 px-2 py-1 font-semibold text-accent">{entry.score}</span></div>
        </article></Reveal></li>)}</ol>
      </section>

      <section id="experience" data-nav tabIndex={-1} className="border-y border-line bg-soft/45"><div className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="04" label="INTERNSHIPS" title="Professional" accent="Experience." />
        <div className="grid gap-5 md:grid-cols-2">{experience.map((item, i) => <Reveal key={item.role} delay={(i % 2) * .1}><article className={`${panel} h-full p-5 transition hover:border-accent/50 sm:p-7`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><span className={iconBox}><BriefcaseBusiness className="size-5" /></span>{item.status && <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-semibold text-cyan">{item.status}</span>}</div>
          <h3 className="font-display text-2xl font-bold">{item.company}</h3><p className="mt-1 font-semibold">{item.role}</p>
          {(item.date || item.place) && <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">{item.date && <span>{item.date}</span>}{item.place && <span className="inline-flex items-center gap-1"><MapPin className="size-4" />{item.place}</span>}</p>}
          <ul className="my-5 space-y-2 text-sm leading-6 text-muted">{item.points.map(point => <li key={point} className="flex gap-2"><ChevronRight className="mt-1 size-4 shrink-0 text-accent" />{point}</li>)}</ul><Tags items={item.stack} />
          {item.docs && <div className="mt-5 flex flex-wrap gap-2">{item.docs.map(doc => <a key={doc.file} href={documents + doc.file} target="_blank" rel="noreferrer" className={outline}><ExternalLink className="size-4" />{doc.label} (PDF)</a>)}</div>}
        </article></Reveal>)}</div>
      </div></section>

      <section id="skills" data-nav tabIndex={-1} className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="05" label="TOOLKIT" title="Technical" accent="Skills." description="Explore the languages, frameworks, and tools I use across software development, machine learning, and design." />
        <SkillsExplorer />
      </section>

      <section id="achievements" data-nav tabIndex={-1} className="border-y border-line bg-soft/45"><div className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="06" label="COMPETITIONS & RECOGNITION" title="Milestones &" accent="Achievements." />
        <div className="grid gap-5 lg:grid-cols-3">{achievements.map((a, i) => <Reveal key={a.title} delay={i * .09}><article className={`${panel} relative h-full overflow-hidden p-5 sm:p-6 ${i === 0 ? "border-winner/40 bg-[radial-gradient(ellipse_at_top_left,var(--winner-glow),transparent_75%)]" : ""}`}>
          <div className="mb-4 flex flex-wrap items-center gap-3"><span className={`${iconBox} ${i === 0 ? "border-winner/30 bg-winner/10 text-winner" : ""}`}>{i === 0 ? <Trophy className="size-5" /> : <Award className="size-5" />}</span><span className={`rounded-full border px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wide ${i === 0 ? "border-winner/35 text-winner" : "border-line text-accent"}`}>{a.badge}</span></div>
          <h3 className="font-display text-xl font-bold leading-tight">{a.title}</h3>{a.date && <p className="mt-2 text-sm font-medium text-cyan">{a.date}</p>}{a.place && <p className="mt-1 text-sm leading-6 text-muted">{a.place}</p>}<p className="mt-3 leading-7 text-muted">{a.description}</p>
          <div aria-hidden="true" className="mt-4 h-24 rounded-xl border border-dashed border-line bg-soft/40" />
        </article></Reveal>)}</div>
      </div></section>

      <section id="certifications" data-nav tabIndex={-1} className={`${frame} py-15 sm:py-19`}>
        <SectionHeading number="07" label="CREDENTIALS & LEARNING" title="Certifications" accent="& Workshops." />
        <CredentialGallery />
        <div className="mt-6 grid gap-5 lg:grid-cols-2"><article className={`${panel} p-5 sm:p-6`}>
          <h3 className="mb-3 flex items-center gap-3 font-display text-xl font-bold"><BookOpen className="size-5 text-accent" /> Workshops</h3>
          <ul className="divide-y divide-line">{workshops.map(w => <li key={w.title} className="py-3"><div className="flex flex-wrap justify-between gap-2"><div><p className="font-semibold">{w.title}</p><p className="mt-1 text-sm text-muted">{w.description}</p></div><p className="font-mono text-sm text-cyan">{w.date}</p></div>{w.document && <a href={documents + w.document} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">View participation certificate <ArrowUpRight className="size-4" /></a>}</li>)}</ul>
          <div aria-hidden="true" className="mt-3 h-24 rounded-xl border border-dashed border-line bg-soft/40" />
        </article><article className={`${panel} p-5 sm:p-6`}>
          <h3 className="mb-3 flex items-center gap-3 font-display text-xl font-bold"><HeartHandshake className="size-5 text-accent" /> Volunteer Experience</h3>
          <p className="font-semibold">National Service Scheme (NSS)</p><p className="mt-1 text-sm text-cyan">Active Volunteer · Swarnandhra College of Engineering &amp; Technology · 2023 – Present</p>
          <p className="mt-3 leading-7 text-muted">Contributed to community service, social awareness campaigns, social welfare programs, and college-level NSS initiatives. Volunteering helped me develop teamwork, communication, and leadership while supporting community engagement.</p>
          <blockquote className="my-4 border-l-2 border-accent/60 pl-3 text-sm font-semibold text-accent">“Not Me But You” <span className="font-normal text-muted">— NSS motto</span></blockquote>
          <Tags items={["Leadership", "Teamwork", "Communication", "Community Service", "Social Responsibility"]} />
        </article></div>
      </section>

      <section id="contact" data-nav tabIndex={-1} className="border-y border-line bg-[radial-gradient(ellipse_at_10%_20%,var(--hero-halo),transparent_65%)]"><div className={`${frame} grid gap-7 py-15 lg:grid-cols-[.95fr_1.05fr] lg:gap-13 sm:py-19`}>
        <div><SectionHeading number="08" label="GET IN TOUCH" title="Let's Build Something" accent="Amazing Together!" description="I'm actively looking for software development internship opportunities and collaborations. Feel free to connect with me." />
          <ul className="space-y-1 text-sm text-muted">
            <li className="flex min-h-11 items-center gap-3"><MapPin className="size-5 text-accent" />Tanuku, Andhra Pradesh, India</li>
            <li><a href="tel:+919391594262" className="inline-flex min-h-11 items-center gap-3 hover:text-ink"><Phone className="size-5 text-accent" />+91 939-159-4262</a></li>
            <li>{assets.email ? <a href={`mailto:${assets.email}`} className="inline-flex min-h-11 items-center gap-3 hover:text-ink"><Mail className="size-5 text-accent" />{assets.email}</a> : <span className="flex min-h-11 items-center gap-3"><Mail className="size-5 text-accent" />Verified email not yet listed</span>}</li>
            <li><a href="#home" className="inline-flex min-h-11 items-center gap-3 hover:text-ink"><ExternalLink className="size-5 text-accent" />Personal portfolio website</a></li>
          </ul><div className="mt-5"><Socials /></div>
        </div><ContactForm />
      </div></section>
    </main>
    <footer className={`${frame} flex flex-wrap items-center justify-between gap-5 py-7`}>
      <div className="flex items-center gap-3"><Logo /><div className="text-sm leading-6 text-muted"><p>Designed &amp; Developed by Adiyarapu Durga</p><p>© {new Date().getFullYear()} Adiyarapu Durga</p></div></div>
      <div className="flex flex-wrap items-center gap-3"><nav aria-label="Footer navigation" className="flex flex-wrap gap-2">{[["projects","Projects"],["about","About"],["contact","Contact"]].map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-2 text-sm text-muted hover:text-ink">{label}</a>)}</nav><Socials /><a href="#home" aria-label="Back to top" title="Back to top" className="grid size-11 place-items-center rounded-lg border border-line bg-panel text-accent"><ArrowUp className="size-5" /></a></div>
    </footer>
    <dialog ref={dialog} aria-labelledby="resume-title" className="fixed inset-0 m-auto w-[min(calc(100%-2rem),30rem)] rounded-2xl border border-line bg-panel p-6 text-ink shadow-2xl backdrop:bg-[#020611]/75">
      <div className="flex items-center justify-between gap-4"><h2 id="resume-title" className="font-display text-2xl font-bold">Résumé not yet available</h2><button className="grid size-11 shrink-0 place-items-center rounded-lg border border-line" type="button" onClick={() => dialog.current?.close()} aria-label="Close résumé dialog"><X className="size-5" /></button></div>
      <p className="mt-3 leading-7 text-muted">The résumé PDF hasn't been added yet. You can still browse Durga's experience and projects on this site.</p>
      <button className={`${outline} mt-5`} type="button" onClick={() => dialog.current?.close()}><ArrowLeft className="size-4" />Back to portfolio</button>
    </dialog>
  </div>
}
