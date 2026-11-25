import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowRight, ArrowLeft, Download, Github, Linkedin, Mail, MapPin, Menu, X, Sun, Moon, Braces, Database, Workflow, Code2, ImagePlus, Check, MessageCircle, Globe } from 'lucide-react';
import logo from '../assets/logo2.png';
import portrait from '../assets/vuyo_profile.jpeg';
import { useTheme } from '../Components/useTheme';
import { profile, projects, skills, experience, education, testimonials } from './content';
import type { Project } from './content';
function Reveal({ children, className = '', delay = 0 }: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const reduced = useReducedMotion();
    return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function External({ href, children, className = '' }: {
    href: string;
    children: ReactNode;
    className?: string;
}) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}
function SectionHeading({ number, label, title, children }: {
    number: string;
    label: string;
    title: string;
    children?: ReactNode;
}) {
    return <Reveal className="section-heading"><div><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title}</h2></div>{children}</Reveal>;
}
function Tags({ items }: {
    items: string[];
}) {
    return <ul className="tags" aria-label="Technologies and focus areas">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Navigation() {
    const [open, setOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const toggleRef = useRef<HTMLButtonElement>(null);
    const links = [['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/services', 'Expertise'], ['/contact', 'Contact']];
    useEffect(() => {
        const close = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) {
            setOpen(false);
            toggleRef.current?.focus();
        } };
        document.addEventListener('keydown', close);
        return () => document.removeEventListener('keydown', close);
    }, [open]);
    return <header className="site-header"><div className="nav-shell">
    <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Vuyolwethu Dlamini, home"><img src={logo} alt="V" width="42" height="42"/><span>Vuyo<span className="gold">.</span><small>SOFTWARE DEVELOPER</small></span></Link>
    <nav className={open ? 'main-nav is-open' : 'main-nav'} id="main-navigation" aria-label="Main navigation">{links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}<a className="mobile-cv" href={profile.cv} download>Download CV <Download size={14}/></a></nav>
    <div className="nav-actions"><button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button><a className="nav-cv" href={profile.cv} download>Download CV <Download size={15}/></a><button ref={toggleRef} className="icon-button menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </div></header>;
}
function ContactCTA() {
    return <Reveal className="contact-cta"><div><p className="eyebrow">THE NEXT CHAPTER</p><h2>Good work starts with<br />a conversation<span className="gold">.</span></h2><p>I’m available immediately for software development opportunities, with a focus on backend systems and integrations. Open to remote work worldwide and hybrid roles in South Africa.</p></div><Link className="button primary" to="/contact">Let’s connect <ArrowUpRight size={20}/></Link></Reveal>;
}
function Footer() {
    return <footer className="site-footer container"><div><Link className="footer-name" to="/">Vuyolwethu Dlamini<span className="gold">.</span></Link><p>Backend & integrations. Built with care in South Africa.</p></div><div className="footer-links"><External href={profile.github}>GitHub <ArrowUpRight size={14}/></External><External href={profile.linkedin}>LinkedIn <ArrowUpRight size={14}/></External><a href={'mailto:' + profile.email}>Email <ArrowUpRight size={14}/></a></div><small>© {new Date().getFullYear()} Vuyolwethu Dlamini</small></footer>;
}
export default function Portfolio() {
    const location = useLocation();
    const reduced = useReducedMotion();
    const mainRef = useRef<HTMLElement>(null);
    const previousPath = useRef(location.pathname);
    useEffect(() => {
        const titles: Record<string, string> = { '/': 'Software Developer · Backend & Integrations', '/about': 'About', '/projects': 'Projects', '/services': 'Expertise', '/contact': 'Contact' };
        const project = projects.find(p => location.pathname === '/projects/' + p.slug);
        document.title = (project?.name || titles[location.pathname] || 'Page not found') + ' | Vuyolwethu Dlamini';
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
        const description = project?.summary || 'Vuyolwethu Dlamini is a South African backend and integration developer working with PHP, Laravel, Node.js, Express, and database-driven business systems. Explore projects, experience, and code.';
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
        document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
        if (previousPath.current !== location.pathname) {
            window.scrollTo({ top: 0, behavior: 'instant' });
            mainRef.current?.focus({ preventScroll: true });
            previousPath.current = location.pathname;
        }
    }, [location.pathname]);
    return <><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><motion.main id="main-content" tabIndex={-1} ref={mainRef} key={location.pathname} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}><Outlet /></motion.main><Footer /></>;
}
function Flow({ project }: {
    project: Project;
}) {
    return <div className="project-flow" aria-label={'Workflow: ' + project.flow.join(' to ')}>{project.flow.map((step, i) => <div className="flow-step" key={step}><span className="flow-number">0{i + 1}</span><span>{step}</span>{i < 2 && <ArrowRight size={18} aria-hidden="true"/>}</div>)}</div>;
}
function ProjectCard({ project, index = 0 }: {
    project: Project;
    index?: number;
}) {
    return <Reveal delay={(index % 3) * 0.07} className="project-card"><Link className="project-art" to={'/projects/' + project.slug} aria-label={'Read ' + project.name + ' case study'}><div className="art-caption"><span>{project.category[0]}</span><ArrowUpRight size={22}/></div>{project.cover ? <img className="project-cover" src={project.cover} alt={project.name + " overview"} loading="lazy" /> : <><Flow project={project}/><span className="art-note"><Braces size={14}/> Workflow overview · screenshot coming soon</span></>}</Link><div className="project-card-body"><p className="project-type">{project.type}</p><h3><Link to={'/projects/' + project.slug}>{project.name}</Link></h3><p>{project.summary}</p><Tags items={project.stack.slice(0, 4)}/><Link className="text-link" to={'/projects/' + project.slug}>Explore case study <ArrowUpRight size={17}/></Link></div></Reveal>;
}
export function HomePage() {
    return <div className="container"><section className="hero"><Reveal className="hero-copy"><p className="eyebrow"><span className="status-dot"/> SOUTH AFRICA · AVAILABLE IMMEDIATELY</p><p className="hero-intro">Hi, I’m Vuyo <span aria-hidden="true">↗</span></p><h1>I build the logic<br />that makes<br /><span className="gold">things work.</span></h1><p className="hero-role">{profile.title} · {profile.focus}</p><p className="hero-description">From APIs and databases to the systems that connect them. I turn everyday business needs into practical software with Laravel, Node.js, and Express.</p><div className="button-row"><Link className="button primary" to="/projects">Explore my work <ArrowUpRight size={19}/></Link><a className="button secondary" href={profile.cv} download>Download CV <Download size={18}/></a></div><div className="hero-social"><External href={profile.github}><Github size={17}/> GitHub</External><External href={profile.linkedin}><Linkedin size={17}/> LinkedIn</External><span><MapPin size={15}/> South Africa</span></div></Reveal>
    <Reveal className="hero-visual" delay={0.15}><div className="portrait-frame"><span className="portrait-index">01 / THE DEVELOPER</span><img src={portrait} alt="Vuyolwethu Dlamini" fetchPriority="high" width="640" height="800"/><div className="portrait-label"><span>Vuyolwethu Dlamini</span><small>Curious mind. Practical solutions.</small></div><span className="portrait-cross" aria-hidden="true">+</span></div><div className="system-card"><div className="system-header"><span className="status-dot"/><span>CONNECTING THE PIECES</span><Braces size={16}/></div><div className="system-nodes"><span><Code2 size={22}/> API</span><i aria-hidden="true"/><span><Database size={22}/> DATA</span><i aria-hidden="true"/><span><Workflow size={22}/> INTEGRATION</span></div><p>Thoughtful logic. Connected systems.</p></div></Reveal>
  </section><div className="tech-strip" aria-label="Core technologies"><span className="eyebrow">MY CORE STACK</span>{['Laravel', 'PHP', 'Node.js', 'Express', 'MySQL', 'TypeScript','ASP.NET Core'].map(s => <span key={s}>{s}</span>)}</div>
  <section className="section"><SectionHeading number="01" label="SELECTED WORK" title="Real problems. Practical solutions."><Link className="text-link" to="/projects">All projects <ArrowUpRight size={18}/></Link></SectionHeading><p className="section-lead">A closer look at what I’ve built and contributed to, the decisions behind it, and where I fit into the team.</p><div className="project-grid">{projects.slice(0, 3).map((p, i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div><Reveal className="public-code"><div><p className="eyebrow">PUBLIC SOURCE / PERSONAL PROJECT</p><h3>Inspect the backend.</h3><p>Explore my Library Backend API: Express routes, HttpOnly refresh-token cookies, Redis token records, and transactional MySQL borrowing logic.</p></div><Link className="button secondary" to="/projects/library-backend-api">Explore the code sample <ArrowUpRight size={18} /></Link></Reveal></section>
  <section className="section expertise-section"><SectionHeading number="02" label="HOW I CONTRIBUTE" title="Behind the interface."><Link className="text-link" to="/services">Explore my expertise <ArrowUpRight size={18}/></Link></SectionHeading><div className="expertise-grid">{[{ icon: Braces, title: 'Backends with purpose', text: 'REST APIs, authentication, and business workflows built with PHP, Laravel, Node.js, and Express.', evidence: 'See NOC Roster System', to: '/projects/noc-roster' }, { icon: Database, title: 'Data that does the work', text: 'Database-driven applications, location searches, scheduled tasks, and automated notifications.', evidence: 'See SARentHub', to: '/projects/sarenthub' }, { icon: Workflow, title: 'Systems that connect', text: 'Email delivery, WhatsApp quotation workflows, and third-party services connected to useful applications.', evidence: 'See Mzansi Theology College', to: '/projects/mzansi-theology-college' }].map((s, i) => <Reveal key={s.title} delay={i * 0.08}><s.icon size={30} className="gold"/><h3>{s.title}</h3><p>{s.text}</p><Link className="text-link" to={s.to}>{s.evidence} <ArrowUpRight size={16}/></Link></Reveal>)}</div></section>
  <Reveal className="about-teaser"><div><p className="eyebrow">03 / A LITTLE ABOUT ME</p><h2>A developer who cares<br />about the whole picture.</h2></div><div><p>I’m Vuyolwethu Dlamini, a backend-focused software developer based in South Africa. My work spans operational tools, business applications, and independently delivered websites.</p><p>I enjoy understanding how a business works, then connecting the data, logic, and interfaces that help people get things done.</p><Link className="text-link" to="/about">More about my experience <ArrowUpRight size={17}/></Link></div></Reveal>
  <Testimonials /><ContactCTA /></div>;
}
function Testimonials() {
    return (
        <section className="section testimonials" aria-label="Testimonials awaiting real quotes">
            <SectionHeading number="04" label="TESTIMONIALS" title="Perspectives from working together." />
            <div className="collaboration-grid">
                {testimonials.map((testimonial, i) => (
                    <Reveal key={testimonial.id} className="collaboration-card testimonial-card" delay={i * 0.08}>
                        <span className="eyebrow">0{i + 1} / {testimonial.label}</span>
                        <span className="collaboration-label">PLACEHOLDER · REAL TESTIMONIAL TO FOLLOW</span>
                        <p className="testimonial-quote">{testimonial.quote}</p>
                        <h3>{testimonial.name}</h3>
                        <p>{testimonial.role}</p>
                        <p className="testimonial-project">{testimonial.project}</p>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
export function ProjectsPage() {
    const [filter, setFilter] = useState('All projects');
    const filtered = projects.filter(p => filter === 'All projects' || p.category.includes(filter));
    return <div className="container"><Reveal className="page-intro"><p className="eyebrow">THE WORK / PROJECTS</p><h1>Built to solve<br /><span className="gold">something real.</span></h1><p>Independent builds and team contributions. Each case study explains the problem, my role, and the implementation, with public links where available.</p></Reveal><div className="filter-bar" role="group" aria-label="Filter projects">{['All projects', 'Backend', 'Integrations', 'Full stack'].map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}{f === 'All projects' && <span>{projects.length.toString().padStart(2, '0')}</span>}</button>)}</div><p className="sr-only" role="status">{filtered.length} projects shown</p><div className="project-grid project-list">{filtered.map((p, i) => <ProjectCard key={p.slug} project={p} index={i}/>)}</div><ContactCTA /></div>;
}
function EngineeringNotes({ project }: { project: Project }) {
    if (!project.technicalDetails) return null;
    return (
        <section className="section engineering-notes" aria-label="Technical implementation details">
            <SectionHeading number="04" label="ENGINEERING NOTES" title="The decisions behind the workflow." />
            <div className="engineering-grid">
                {project.technicalDetails.map(detail => (
                    <Reveal key={detail.title} className="engineering-note">
                        <h3>{detail.title}</h3>
                        <p>{detail.body}</p>
                    </Reveal>
                ))}
            </div>
            {project.verification && <Reveal className="verification-note"><p className="eyebrow">VALIDATION & EVIDENCE</p><p>{project.verification}</p></Reveal>}
        </section>
    );
}

function HiringPreferences() {
    const preferences = [
        ['TARGET ROLE', profile.title],
        ['AVAILABILITY', profile.availability],
        ['WORK PREFERENCE', profile.workPreference],
        ['OPPORTUNITIES', profile.engagement],
    ];
    return <Reveal className="hiring-preferences"><dl>{preferences.map(([label, value]) => <div key={label}><dt className="eyebrow">{label}</dt><dd>{value}</dd></div>)}</dl></Reveal>;
}

export function ProjectPage() {
    const { slug } = useParams();
    const project = projects.find(p => p.slug === slug);
    if (!project)
        return <NotFoundPage />;
    return <div className="container case-study"><Link className="text-link back-link" to="/projects"><ArrowLeft size={17}/> Back to projects</Link><Reveal className="page-intro"><p className="eyebrow">CASE STUDY / {project.context}</p><h1>{project.name}<span className="gold">.</span></h1><p>{project.summary}</p><Tags items={project.stack}/><div className="button-row">{project.live && <External className="button primary" href={project.live}>Visit website <ArrowUpRight size={18}/></External>}{project.github && <External className="button secondary" href={project.github}><Github size={18}/> View source</External>}</div></Reveal><div className="case-meta"><div><span className="eyebrow">MY ROLE</span><p>{project.role}</p></div><div><span className="eyebrow">CONTEXT</span><p>{project.type}</p></div><div><span className="eyebrow">PROJECT FOCUS</span><p>{project.category.join(' · ')}</p></div></div><Reveal className="case-flow"><p className="eyebrow">THE WORKFLOW / CONCEPTUAL OVERVIEW</p><Flow project={project}/></Reveal><div className="case-narrative"><Reveal><p className="eyebrow">01 / THE PROBLEM</p><h2>What needed to work.</h2><p>{project.problem}</p></Reveal><Reveal><p className="eyebrow">02 / MY CONTRIBUTION</p><h2>How I helped build it.</h2><ul className="contribution-list">{project.approach.map(a => <li key={a}><Check size={18}/><span>{a}</span></li>)}</ul></Reveal><Reveal><p className="eyebrow">03 / THE RESULT</p><h2>What the work delivered.</h2><p>{project.outcome}</p></Reveal></div><EngineeringNotes project={project} /><section className="section"><SectionHeading number={project.technicalDetails ? "05" : "04"} label="PROJECT GALLERY" title="A closer look."/><p className="section-lead">{project.images?.some(Boolean) ? "Screens from the project and its main workflows." : "Three screenshots are planned for this project. These labelled spaces will be replaced with actual project images."}</p><div className="screenshot-grid">{project.screenshots.map((s, i) => <Reveal key={s} className={project.images?.[i] ? "screenshot-image" : "screenshot-placeholder"}>{project.images?.[i] ? <figure><img src={project.images[i]} alt={s + " — " + project.name} loading="lazy" /><figcaption>{s}</figcaption></figure> : <><ImagePlus size={30}/><span className="eyebrow">SCREENSHOT 0{i + 1}</span><h3>{s}</h3><small>Image coming soon</small></>}</Reveal>)}</div></section><Link className="button secondary" to="/projects">Explore more projects <ArrowRight size={18}/></Link><ContactCTA /></div>;
}
export function AboutPage() {
    return <div className="container"><Reveal className="page-intro"><p className="eyebrow">THE PERSON / ABOUT</p><h1>Curious about systems.<br /><span className="gold">Focused on people.</span></h1></Reveal><section className="about-bio"><Reveal className="about-portrait"><img src={portrait} alt="Vuyolwethu Dlamini" width="640" height="800"/><span><MapPin size={16}/> Based in South Africa</span></Reveal><Reveal><p className="eyebrow">HI, I’M VUYOLWETHU. VUYO FOR SHORT.</p><h2>I like making the<br />pieces fit together.</h2><p>I’m a backend-focused software developer with experience building and contributing to web applications, REST APIs, and database-driven business systems.</p><p>My core tools are PHP, Laravel, Node.js, and Express. I also work across React and Vue interfaces, which helps me understand how backend decisions shape the experience on screen.</p><p>From location-based rental searches to scheduling and automated email reminders, I enjoy turning requirements into software that people can actually use. I’m looking for a team where I can contribute to backend development and integrations while continuing to grow.</p><a className="button secondary" href={profile.cv} download>Download my CV <Download size={18}/></a></Reveal></section><section className="section"><SectionHeading number="01" label="EXPERIENCE" title="Where I’ve contributed."/><div className="experience-list">{experience.map((e, i) => <Reveal key={e.company} className="experience-row"><span className="experience-number">0{i + 1}</span><div><p className="eyebrow">{e.company}</p><h3>{e.role}</h3><p className="experience-dates">{e.period}</p></div><div><p>{e.detail}</p><Tags items={e.tags}/></div></Reveal>)}</div></section><section className="section"><SectionHeading number="02" label="TOOLS & TECHNOLOGIES" title="The tools behind the work."/><div className="skills-grid">{skills.map(s => <Reveal key={s.title}><h3>{s.title}</h3><Tags items={s.items}/></Reveal>)}</div></section><Reveal className="education"><p className="eyebrow">03 / EDUCATION</p><h2>Diploma in ICT<br />(Software Development)</h2><p>{education.institution}</p><p className="education-dates">Studies: {education.studyPeriod} · Graduated {education.graduation}</p></Reveal><ContactCTA /></div>;
}
export function ExpertisePage() {
    const areas = [
        { icon: Braces, title: 'Backend development', description: 'Application logic that supports real business workflows.', items: ['REST APIs and CRUD workflows', 'Authentication and JWT', 'Scheduling and reporting functionality', 'PHP / Laravel and Node.js / Express'], to: '/projects/noc-roster', project: 'NOC Roster System' },
        { icon: Workflow, title: 'Application integrations', description: 'Connecting applications to the services people use.', items: ['Email / SMTP and automated notifications', 'WhatsApp quotation workflows', 'Third-party API integrations', 'Guest-facing NightsBridge integration'], to: '/projects/weekly-reporting', project: 'Clock-In & Weekly Reporting' },
        { icon: Database, title: 'Data & automation', description: 'Making information useful and routine work repeatable.', items: ['MySQL, MongoDB, and PostgreSQL', 'Location-based discovery with Haversine', 'Scheduled Python tasks and cron jobs', 'Database-driven business applications'], to: '/projects/sarenthub', project: 'SARentHub' },
        { icon: Code2, title: 'Full-stack delivery', description: 'Understanding the journey from interface to backend.', items: ['React and Vue interfaces', 'JavaScript and TypeScript', 'Form processing and email delivery', 'Website hosting and basic SEO'], to: '/projects/mzansi-theology-college', project: 'Mzansi Theology College' },
    ];
    return <div className="container"><Reveal className="page-intro"><p className="eyebrow">HOW I CAN CONTRIBUTE / EXPERTISE</p><h1>Business needs.<br /><span className="gold">Working software.</span></h1><p>My focus is backend development and integrations, supported by hands-on full-stack experience. Here’s how that translates into the work.</p></Reveal><div className="services-grid">{areas.map((a, i) => <Reveal key={a.title} className="service-panel"><div className="service-top"><a.icon size={30}/><span className="eyebrow">0{i + 1}</span></div><h2>{a.title}</h2><p>{a.description}</p><ul>{a.items.map(s => <li key={s}><Check size={16}/>{s}</li>)}</ul><Link className="text-link" to={a.to}>See {a.project} <ArrowUpRight size={17}/></Link></Reveal>)}</div><ContactCTA /></div>;
}
export function ContactPage() {
    return <div className="container"><Reveal className="page-intro"><p className="eyebrow">SAY HELLO / CONTACT</p><h1>Let’s build<br /><span className="gold">what’s next.</span></h1><p>Hiring a Software Developer? I’m available immediately for permanent, contract, and freelance work, with a focus on backend systems and integrations. I’d love to hear about your team and the problems you’re solving.</p></Reveal><HiringPreferences /><div className="contact-grid"><Reveal className="contact-main"><p className="eyebrow">START A CONVERSATION</p><a className="email-heading" href={'mailto:' + profile.email}>{profile.email}<ArrowUpRight /></a><p>Email is a good place to share a role, project brief, or question.</p><div className="button-row"><a className="button primary" href={'mailto:' + profile.email}><Mail size={18}/> Send an email <ArrowUpRight size={18}/></a><External className="button secondary" href={profile.whatsapp}><MessageCircle size={18}/> WhatsApp</External></div></Reveal><Reveal className="contact-details"><div><MapPin size={21}/><span><small>BASED IN</small>South Africa</span></div><div><MessageCircle size={21}/><span><small>WHATSAPP</small><External href={profile.whatsapp}>{profile.phone}</External></span></div><div><Globe size={21}/><span><small>FIND ME ONLINE</small><External href={profile.github}>GitHub <ArrowUpRight size={14}/></External><External href={profile.linkedin}>LinkedIn <ArrowUpRight size={14}/></External></span></div></Reveal></div><Reveal className="cv-banner"><div><p className="eyebrow">THE FULL PICTURE</p><h2>Prefer a CV?</h2><p>Download my backend developer CV for experience, skills, and project summaries.</p></div><a className="button secondary" href={profile.cv} download>Download CV <Download size={18}/></a></Reveal></div>;
}
export function NotFoundPage() {
    return <div className="container"><div className="page-intro"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>A missing connection<span className="gold">.</span></h1><p>This page isn’t here. There’s still plenty of work to explore.</p><Link className="button primary" to="/">Back to home <ArrowRight size={18}/></Link></div></div>;
}
