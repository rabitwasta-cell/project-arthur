import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Terminal, Shield, Cpu, Network, Code2, Github, Linkedin, Mail, Menu, X, ChevronRight, Monitor, Laptop, Crosshair, Radio, LockKeyhole, ArrowRight, Plus, BookOpen } from 'lucide-react'
import { skills, projects } from './data'
import { supabase } from './lib/supabase'

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .65 } } }
const nav = ['ABOUT', 'EXPERIENCE', 'ARSENAL', 'PROJECTS', 'BLOGS', 'WORKSTATION', 'CONTACT']
type Blog = { id?: number; title: string; date: string; excerpt: string; url: string }

function App() {
  const [introDone, setIntroDone] = useState(false)
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [blogFormOpen, setBlogFormOpen] = useState(false)
  const [activeSkill, setActiveSkill] = useState('Cybersecurity')
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => { const timer = window.setTimeout(() => setIntroDone(true), 3400); return () => window.clearTimeout(timer) }, [])

  useEffect(() => {
    const fetchBlogs = async () => {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
      if (!error && data) {
        setBlogs(data.map(b => ({ id: b.id, title: b.title, date: b.created_at, excerpt: b.description, url: b.slug })))
      }
    }
    fetchBlogs()
  }, [])

  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }
  const submitContact = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setSent(true) }
  const addBlog = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const newBlog = { title: String(form.get('title')), description: String(form.get('excerpt')), slug: String(form.get('url') || ''), published: true }
    const { error } = await supabase.from('blogs').insert(newBlog)
    if (!error) {
      e.currentTarget.reset()
      setBlogFormOpen(false)
      // Refresh blogs
      const { data } = await supabase.from('blogs').select('*').eq('published', true).order('created_at', { ascending: false })
      if (data) {
        setBlogs(data.map(b => ({ id: b.id, title: b.title, date: b.created_at, excerpt: b.description, url: b.slug })))
      }
    }
  }

  if (!introDone) return <CrashIntro />

  return <main className="portfolio">
    <div className="ambient-noise" />
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={e => {e.preventDefault(); go('top')}}><span className="mark">M<span>.</span></span><span>MOHAMMAD SAAD WASTA<small>CYBERSECURITY / IT</small></span></a>
      <nav className={menuOpen ? 'nav-open' : ''}>{nav.map(item => <button key={item} onClick={() => go(item.toLowerCase())}>{item}</button>)}</nav>
      <button className="header-contact" onClick={() => go('contact')}>LET'S TALK <ArrowUpRight size={14}/></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero section-shell" id="top">
      <div className="hero-left">
        <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR THE NEXT CHALLENGE <span className="eyebrow-line"/></div>
        <h1>THINK LIKE<br/>AN <span>ATTACKER.</span><br/>BUILD LIKE A<br/>DEFENDER<span className="period">.</span></h1>
        <p className="hero-name">I'M <strong>MOHAMMAD SAAD WASTA</strong> <span>— CYBERSECURITY ENTHUSIAST</span></p>
        <p className="hero-desc">Breaking systems to understand them.<br/>Securing systems to protect them.</p>
        <div className="hero-actions"><button className="primary-btn" onClick={() => go('projects')}>VIEW MY PROJECTS <ArrowUpRight size={15}/></button><button className="text-btn" onClick={() => go('contact')}>CONTACT ME <ArrowRight size={15}/></button></div>
        <div className="hero-meta"><span><b>01</b> / DIGITAL IDENTITY</span><span>INDIA <i>·</i> SECURITY & IT</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract futuristic cyber security artwork">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
        <div className="core"><div className="core-inner"><Shield size={74} strokeWidth={1}/><span>MSW</span></div></div>
        <div className="orbit-label label-a">THREAT / 001</div><div className="orbit-label label-b">DEFENSE / ACTIVE</div><div className="crosshair cross-a">+</div><div className="crosshair cross-b">+</div>
        <div className="art-bottom"><span>IDENTITY NODE</span><strong>ARTHUR_01</strong><small>ENCRYPTED CONNECTION</small></div>
      </div>
      <div className="hero-scroll"><span/> SCROLL TO EXPLORE</div>
    </section>

    <section className="ticker"><div>{['OFFENSIVE SECURITY','DEFENSIVE THINKING','CONTINUOUS LEARNING','BUILD · TEST · SECURE'].map((x,i)=><span key={x}>{x}<b>✳</b></span>)}</div></section>

    <section className="content-section section-shell" id="about">
      <SectionHead index="01" title="THE OPERATOR" subtitle="A little context. A lot of curiosity."/>
      <div className="about-grid">
        <div className="about-statement"><span className="micro-label">PROFILE / OVERVIEW</span><h2>Curiosity is my<br/><em>attack surface.</em></h2><div className="big-index">MSW<span> / 2026</span></div></div>
        <div className="about-copy"><p className="lead">I am an IT graduate with a Diploma in Information Technology and practical experience across hardware, networking, technical support and cybersecurity.</p><p>Currently working as a <strong>VAPT Intern at IIFL</strong>, gaining practical exposure to vulnerability assessment and penetration testing. My interests include web application security, network security, penetration testing, Linux environments, automation and AI-assisted cybersecurity.</p><p>I believe in learning by building, testing and experimenting in controlled environments. My objective is to grow into a skilled cybersecurity professional specializing in penetration testing and security assessment.</p><div className="about-tags"><span>LEARN BY DOING</span><span>SECURITY MINDED</span><span>ALWAYS EVOLVING</span></div></div>
      </div>
    </section>

    <section className="content-section section-shell" id="experience">
      <SectionHead index="02" title="FIELD EXPERIENCE" subtitle="Where the learning meets the real world."/>
      <div className="timeline">
        <Experience date="CURRENT" company="IIFL" role="VAPT Intern" number="01" items={['Practical vulnerability assessment and penetration testing exposure.','Web application security testing.','Network security and segmentation testing.','Working with security testing tools and methodologies.','Learning professional security assessment workflows.']} current/>
        <Experience date="PREVIOUS" company="Career Technology Cyber Security India" role="Hardware Engineer / IT Support / Trainer" number="02" items={['Hardware troubleshooting.','Computer maintenance and configuration.','Networking and technical support.','IT training and user assistance.']}/>
        <Experience date="ADDITIONAL" company="Tariq Budgujar & Co." role="Technical Support & Graphic Design" number="03" items={['Technical support and graphic design work.']}/>
      </div>
    </section>

    <section className="content-section section-shell" id="education">
      <SectionHead index="03" title="FOUNDATION" subtitle="Education is the starting point, not the finish line."/>
      <div className="education-grid">
        <Education year="2026" degree="B.Sc. Information Technology" school="Shailendra Education Society" number="01"/>
        <Education year="2024" degree="Diploma in Information Technology" school="Pravin Patil College of Engineering and Diploma" number="02"/>
        <Education year="2019" degree="Secondary School Certificate" school="G.R. Patil School" number="03"/>
      </div>
    </section>

    <section className="content-section arsenal-section" id="arsenal">
      <div className="section-shell"><SectionHead index="04" title="TECHNICAL ARSENAL" subtitle="Tools, concepts and systems I keep sharpening."/>
        <div className="arsenal-layout">
          <div className="skill-tabs">{Object.keys(skills).map((key,i)=><button key={key} className={activeSkill===key?'active':''} onClick={()=>setActiveSkill(key)}><span>0{i+1}</span>{key}<ChevronRight size={16}/></button>)}</div>
          <div className="skill-display"><div className="skill-display-head"><span>SKILL MATRIX / {activeSkill.toUpperCase()}</span><span>SELECT A DOMAIN <Crosshair size={13}/></span></div><div className="skill-grid">{skills[activeSkill as keyof typeof skills].map((skill,i)=><motion.div key={skill} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*.045}} className="skill-card"><span className="skill-number">0{i+1}</span><div className="skill-icon">{activeSkill==='Cybersecurity'?<Shield/>:activeSkill==='Tools'?<Terminal/>:activeSkill==='Programming & Automation'?<Code2/>:<Network/>}</div><strong>{skill}</strong><span className="skill-arrow">↗</span></motion.div>)}</div><p className="skill-note">A living toolkit — skills are represented as areas of practice, not self-assigned proficiency scores.</p></div>
        </div>
      </div>
    </section>

    <section className="content-section section-shell" id="projects">
      <SectionHead index="05" title="SELECTED OPERATIONS" subtitle="Personal labs, experiments and practical exploration."/>
      <div className="project-grid">{projects.map((p,i)=><motion.article key={p.id} className="project-card" variants={fade} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} transition={{delay:i*.08}}><div className="project-top"><span>PROJECT / {p.id}</span><span className="project-kind">{p.kind}</span></div><div className="project-visual"><div className={`project-glyph glyph-${i}`}><span>{['⌘','◉','▣','⌬'][i]}</span><i/><b/></div><div className="visual-code">SYS_0{p.id}<br/>NODE: LOCAL<br/>STATUS: EXPERIMENTAL</div></div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-bottom"><span>PERSONAL WORK / LEARNING</span><span className="no-link">LINK NOT PROVIDED</span></div></motion.article>)}</div>
      <p className="honesty-note"><LockKeyhole size={14}/> These projects describe personal labs and experiments unless explicitly identified as professional experience. Public repository links can be added when available.</p>
    </section>

    <section className="content-section section-shell blogs-section" id="blogs">
      <SectionHead index="06" title="BLOGS & FIELD NOTES" subtitle="Write-ups, research notes and things learned along the way."/>
      <div className="blogs-toolbar"><p>Publish your security notes, tutorials, lab write-ups and project breakdowns here. New entries are saved in this browser.</p><button className="primary-btn" onClick={() => setBlogFormOpen(v => !v)}><Plus size={15}/> ADD A BLOG</button></div>
      {blogFormOpen && <form className="blog-editor" onSubmit={addBlog}><label>POST TITLE<input name="title" required placeholder="e.g. Understanding IDOR vulnerabilities"/></label><div className="blog-editor-row"><label>DATE<input name="date" type="date" required/></label><label>ARTICLE URL (OPTIONAL)<input name="url" type="url" placeholder="https://..."/></label></div><label>SHORT DESCRIPTION<textarea name="excerpt" rows={3} required placeholder="What is this post about?"/></label><div className="blog-editor-actions"><button className="primary-btn" type="submit">PUBLISH ENTRY <ArrowUpRight size={14}/></button><button className="text-btn" type="button" onClick={() => setBlogFormOpen(false)}>CANCEL</button></div></form>}
      {blogs.length ? <div className="blog-grid">{blogs.map((blog,i)=><article className="blog-card" key={`${blog.title}-${i}`}><div className="blog-card-top"><BookOpen size={17}/><span>FIELD NOTE / {String(i+1).padStart(2,'0')}</span><time>{blog.date}</time></div><h3>{blog.title}</h3><p>{blog.excerpt}</p>{blog.url && <a href={blog.url} target="_blank" rel="noreferrer">READ ARTICLE <ArrowUpRight size={14}/></a>}</article>)}</div> : <div className="blogs-empty"><BookOpen size={25}/><strong>NO POSTS PUBLISHED YET</strong><span>Use “ADD A BLOG” to publish your first write-up.</span></div>}
      <p className="blog-storage-note">BLOG POSTS ARE STORED LOCALLY IN THIS BROWSER. BACK THEM UP BEFORE CLEARING SITE DATA.</p>
    </section>

    <section className="content-section workstation-section" id="workstation">
      <div className="section-shell"><SectionHead index="07" title="THE WORKSTATION" subtitle="The hardware behind the hands-on work."/>
        <div className="rig-grid">
          <div className="rig-card desktop-rig"><div className="rig-label"><Monitor size={16}/> PRIMARY SYSTEM <span>01 / DESKTOP</span></div><div className="desktop-visual"><div className="monitor"><div className="monitor-screen"><div className="screen-scan"/><Shield size={36}/><span>ARTHUR_OS</span><small>SECURE SESSION // ACTIVE</small></div><div className="monitor-neck"/><div className="monitor-base"/></div><div className="tower"><div className="tower-glass"><div className="fan fan-one"/><div className="fan fan-two"/><div className="fan fan-three"/></div><div className="tower-light"/></div></div><div className="spec-list"><Spec label="PROCESSOR" value="Intel Core i5-14400F"/><Spec label="GRAPHICS" value="AMD Radeon RX 9060 XT 8GB"/><Spec label="MOTHERBOARD" value="Gigabyte B760M H DDR4"/><Spec label="MEMORY" value="16GB RAM"/></div></div>
          <div className="rig-card laptop-rig"><div className="rig-label"><Laptop size={16}/> MOBILE SYSTEM <span>02 / LAPTOP</span></div><div className="laptop-visual"><div className="laptop-screen"><div className="terminal-lines"><b>root@arthur:~#</b><span>initializing lab environment...</span><span>[ OK ] network interfaces</span><span>[ OK ] security toolkit</span><i>_</i></div></div><div className="laptop-base"/></div><div className="spec-list"><Spec label="GRAPHICS" value="NVIDIA GTX 1650 Mobile"/><Spec label="ENVIRONMENT" value="Linux-based cybersecurity environment"/></div></div>
        </div>
      </div>
    </section>

    <section className="content-section learning-section section-shell" id="learning">
      <SectionHead index="08" title="CONTINUOUS LEARNING" subtitle="No finish line. Just the next thing to understand."/>
      <div className="learning-grid">{[{icon:<Shield/>,name:'OWASP TOP 10',desc:'Web application risk categories and secure design.'},{icon:<Radio/>,name:'PORTSWIGGER WEB SECURITY ACADEMY',desc:'Structured, hands-on web security learning.'},{icon:<Crosshair/>,name:'PRACTICAL PENETRATION TESTING',desc:'Methodology, testing discipline and reporting.'},{icon:<Terminal/>,name:'LINUX & NETWORKING',desc:'Systems, command line and network fundamentals.'},{icon:<Code2/>,name:'PYTHON AUTOMATION',desc:'Scripting repetitive tasks and workflows.'},{icon:<Cpu/>,name:'AI IN CYBERSECURITY',desc:'Exploring AI-assisted security workflows.'}].map((x,i)=><div className="learning-item" key={x.name}><span>0{i+1}</span><div className="learning-icon">{x.icon}</div><div><h3>{x.name}</h3><p>{x.desc}</p></div><ArrowUpRight size={16}/></div>)}</div>
      <p className="learning-disclaimer">Learning topics and platforms — not a claim of completed certifications.</p>
    </section>

    <section className="contact-section" id="contact"><div className="section-shell"><SectionHead index="09" title="LET'S CONNECT" subtitle="Good conversations can lead to great things."/><div className="contact-grid"><div className="contact-intro"><h2>HAVE A<br/><em>MISSION?</em></h2><p>Open to learning opportunities, collaboration and conversations around cybersecurity and IT.</p><div className="contact-links"><a href="mailto:saadwasta7860786@gmail.com"><Mail/> EMAIL <span>SAADWASTA7860786@GMAIL.COM</span></a><a href="https://in.linkedin.com/in/mohammad-saad-wasta-a0a6b4397" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <span>MOHAMMAD SAAD WASTA</span></a><a href="https://github.com/rabitwasta-cell" target="_blank" rel="noreferrer"><Github/> GITHUB <span>RABITWASTA-CELL</span></a></div></div><form className="terminal-form" onSubmit={submitContact}><div className="form-head"><Terminal size={16}/> <span>INCOMING_TRANSMISSION.sh</span><div><i/><i/><i/></div></div><div className="form-body"><p><span>root@arthur:~$</span> initiate_contact</p><label>YOUR NAME<input required name="name" placeholder="Enter your name"/></label><label>YOUR EMAIL<input required type="email" name="email" placeholder="you@example.com"/></label><label>MESSAGE<textarea required name="message" rows={4} placeholder="Write your message..."/></label><button className="primary-btn" type="submit">TRANSMIT MESSAGE <ArrowUpRight size={15}/></button>{sent&&<div className="form-response">FORM VALIDATED. Configure an email endpoint to enable delivery.</div>}<small>FRONT-END DEMO / NO MESSAGE IS SENT YET</small></div></form></div></div></section>
    <footer className="site-footer"><div className="footer-mark">M<span>.</span></div><p>THE JOURNEY ISN'T OVER.<br/><strong>SYSTEM STATUS: EVOLVING.</strong></p><span>© 2026 MOHAMMAD SAAD WASTA / PROJECT ARTHUR.exe</span><button onClick={()=>go('top')}>BACK TO TOP ↑</button></footer>
  </main>
}

function CrashIntro() {
  return <div className="crash-intro" role="status" aria-label="Loading portfolio"><div className="intro-grid"/><div className="intro-top"><span>MSW // DIGITAL IDENTITY</span><span>BOOT SEQUENCE <b>01—03</b></span></div><div className="intro-center"><div className="intro-road"><div className="road-stripe"/><div className="intro-car"><span className="car-window"/><i/><b/></div><div className="impact-flash"/><div className="impact-particles">✳　·　✦　·　✳</div></div><p className="intro-kicker">MOHAMMAD SAAD WASTA / PORTFOLIO</p><h1>CRASH THE<br/><em>ORDINARY.</em></h1><div className="intro-loading"><span>INITIALIZING INTERFACE</span><i><b/></i><strong>LOADING...</strong></div></div><div className="intro-bottom"><span>CYBERSECURITY · IT · RESEARCH</span><span>WELCOME TO MY SYSTEM <b>↗</b></span></div></div>
}

function SectionHead({index,title,subtitle}:{index:string,title:string,subtitle:string}) { return <motion.div className="section-head" variants={fade} initial="hidden" whileInView="visible" viewport={{once:true}}><div className="section-index">{index} <span>— / —</span></div><div><h2>{title}<span>.</span></h2><p>{subtitle}</p></div><div className="head-decoration">ARTHUR<span>_</span>SYS</div></motion.div> }
function Experience({date,company,role,number,items,current=false}:{date:string,company:string,role:string,number:string,items:string[],current?:boolean}) { return <div className="timeline-item"><div className="timeline-marker">{number}<i/></div><div className="timeline-date">{date}{current&&<b> CURRENT</b>}</div><div className="timeline-content"><h3>{company}</h3><h4>{role}</h4><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></div><ArrowUpRight className="timeline-arrow" size={18}/></div> }
function Education({year,degree,school,number}:{year:string,degree:string,school:string,number:string}) { return <div className="education-card"><span>{number} / EDUCATION</span><strong>{year}</strong><h3>{degree}</h3><p>{school}</p><div className="edu-line"/></div> }
function Spec({label,value}:{label:string,value:string}) { return <div className="spec-row"><span>{label}</span><strong>{value}</strong></div> }

export default App
