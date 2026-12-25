import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowUpRight, CheckCircle2, ChevronDown, ClipboardCheck,
  Compass, ExternalLink, Layers3, Mail, Menu, Network, ShieldCheck,
  Sparkles, Target, Users, Workflow, X, BriefcaseBusiness, Gauge, Facebook, Instagram, Linkedin,
} from 'lucide-react';
import heroPortrait from '../Gemini_Generated_Image.jpeg';
import './styles.css';

const PROFILE = {
  name: 'Ace Aboga',
  title: 'Project & Operations Leader',
  email: 'zcorched001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lord-ace-aboga-3a9479147/',
  location: 'Philippines · Open to remote opportunities',
};

const capabilities = [
  { icon: Users, title: 'People leadership', text: 'Lead project managers, create clarity around ownership, and build a culture of accountability.' },
  { icon: Layers3, title: 'Multi-client delivery', text: 'Coordinate work across a portfolio of business clients and the customer commitments behind them.' },
  { icon: ClipboardCheck, title: 'Project governance', text: 'Maintain visibility into priorities, deliverables, approvals, dependencies, and delivery risks.' },
  { icon: Workflow, title: 'Workflow improvement', text: 'Turn recurring friction into clearer processes, handoffs, and operating rhythms.' },
  { icon: ShieldCheck, title: 'Client experience', text: 'Manage expectations, surface concerns early, and keep communication moving across stakeholders.' },
  { icon: Sparkles, title: 'Technology & AI', text: 'Use project platforms, AI tools, and automation concepts to improve operational visibility and efficiency.' },
];

const operatingPrinciples = [
  ['Make ownership visible', 'Every deliverable needs a clear owner, next action, and due date.'],
  ['Find risk early', 'Look for stalled approvals, unanswered questions, blocked work, and capacity pressure before they escalate.'],
  ['Close the communication loop', 'Updates are not complete until the right person has the information and knows what happens next.'],
  ['Improve the system, not just the symptom', 'Recurring issues deserve a process fix, not another round of reminders.'],
];

const focusAreas = [
  'Project and operations management', 'Project manager leadership', 'Multi-client service delivery',
  'Client and stakeholder management', 'Team performance and accountability', 'Workflow design and process improvement',
  'Deliverable tracking and quality control', 'Creative and digital agency operations',
  'Funnel and technical project coordination', 'AI-assisted workflows and automation exploration',
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCase, setActiveCase] = useState(null);
  const [contactStatus, setContactStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setContactStatus('The contact form is not configured yet. Please email zcorched001@gmail.com directly.');
      return;
    }

    form.append('access_key', accessKey);
    form.append('subject', `Portfolio inquiry from ${String(form.get('name') || '').trim()}`);
    form.append('from_name', 'Ace Aboga Portfolio');

    setIsSubmitting(true);
    setContactStatus('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: form,
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message right now.');
      }
      formElement.reset();
      setContactStatus('Thanks for reaching out. Your message has been sent successfully.');
    } catch (error) {
      setContactStatus(error.message || 'Something went wrong. Please email zcorched001@gmail.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };
  const navItems = [['About', '#about'], ['Experience', '#experience'], ['Capabilities', '#capabilities'], ['Approach', '#approach'], ['Contact', '#contact']];

  const cases = [
    {
      tag: 'OPERATIONS LEADERSHIP', title: 'Leading project delivery across a multi-client environment',
      summary: 'Managing a team of 9 Project Managers in an operation supporting 100+ business clients, whose own customers also rely on their service delivery.',
      challenge: 'A multi-client environment creates several layers of expectations: internal teams, business clients, and the end customers those businesses serve.',
      approach: ['Coordinate project managers around priorities, ownership, and delivery expectations.', 'Maintain operational visibility across active work, client communication, and dependencies.', 'Focus on early risk identification and clear escalation paths.'],
      outcome: 'Leadership scope: 9 Project Managers and operations supporting 100+ business clients. No unverified performance or revenue claims are made here.'
    },
    {
      tag: 'PROJECT GOVERNANCE', title: 'Building a habit of proactive delivery control',
      summary: 'A practical operating approach for preventing small delivery gaps from becoming client-facing problems.',
      challenge: 'When deliverables, reviews, approvals, and client updates move across multiple people, missed handoffs can create avoidable delays.',
      approach: ['Track incoming deliverables and identify the next required action.', 'Keep pending reviews and approvals visible against their deadlines.', 'Monitor unanswered comments and client-facing updates that are waiting for approval.', 'Escalate blockers with context, an owner, and a proposed next step.'],
      outcome: 'A repeatable governance approach designed to improve visibility and accountability. This is a description of working methodology, not a claim of quantified results.'
    },
    {
      tag: 'CROSS-FUNCTIONAL DELIVERY', title: 'Coordinating creative, funnel, and technical fulfillment',
      summary: 'Bringing different specialists and workstreams together around a shared client commitment.',
      challenge: 'Digital service delivery often spans creative production, copy, design, funnels, media, account management, and technical implementation.',
      approach: ['Clarify scope, dependencies, and handoffs between disciplines.', 'Keep project status and client expectations aligned.', 'Make blockers and pending decisions visible to the people who can resolve them.'],
      outcome: 'Experience coordinating cross-functional fulfillment work in a digital agency environment.'
    },
  ];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Ace Aboga home"><span className="brand-mark">AA</span><span>ACE ABOGA<span className="brand-sub">PROJECT & OPERATIONS</span></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a></nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="hero-kicker"><span className="hero-kicker-dot" /> PROJECT &amp; OPERATIONS LEADERSHIP</p>
            <h1><span>LET'S BUILD</span><em>Something together.</em></h1>
            <p className="hero-lede">Ace Aboga <span className="hero-lede-divider">·</span> Project &amp; Operations Leader</p>
            <p className="hero-intro">Turning complex work into clear, accountable delivery.</p>
            <div className="hero-actions"><a className="button button-primary" href="#experience">Explore my experience <ArrowUpRight size={17} /></a><a className="text-link" href="#contact">Get in touch <ArrowDownRight size={16} /></a></div>
            <div className="hero-footnote"><span className="line" /> PHILIPPINES · OPEN TO REMOTE OPPORTUNITIES</div>
          </div>
          <div className="hero-visual" aria-label="Portrait of Ace Aboga">
            <div className="portrait-frame"><img src={heroPortrait} alt="Ace Aboga in a professional suit" /></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
        </section>

        <section className="proof-strip"><div className="proof-inner"><div className="proof-intro">EXPERIENCE<br/><span>AT A GLANCE</span></div><div className="proof-item"><strong>9</strong><span>Project Managers<br/>managed</span></div><div className="proof-item"><strong>100<span>+</span></strong><span>Business clients<br/>supported by the operation</span></div><div className="proof-item"><strong>14<span> yrs</span></strong><span>Combined leadership<br/>and operations experience</span></div><div className="proof-note">Business clients served their own customers — adding another layer of delivery responsibility.</div></div></section>

        <section className="section-wrap about-section" id="about">
          <div className="about-left"><SectionHeading eyebrow="01 / ABOUT" title={<>Leadership is more than<br/><em>keeping tasks moving.</em></>} /><div className="about-stamp"><Compass size={20}/><span>CLARITY<br/>OVER CHAOS</span></div></div>
          <div className="about-copy"><p className="lead-paragraph">I work at the intersection of people, process, and client delivery.</p><p>For almost seven years, I've been part of Level 9 Virtual, progressing into Lead Project Manager and POD Lead responsibilities, while also serving as an Asana Ambassador. My work has involved leading Project Managers and coordinating delivery across a broad client portfolio.</p><p>The environment is layered: the businesses we support have customers of their own. That means operational decisions, communication, and delivery standards can affect more than one relationship. I approach that responsibility with structure, visibility, and early intervention.</p><p>Before moving into virtual operations, I spent seven years as a Sales Team Lead at Dell. That experience shaped how I think about performance, customer experience, team accountability, and leadership under pressure.</p><div className="about-signoff"><span className="signature">Ace Aboga</span><span>People-first. Process-minded. Delivery-focused.</span></div></div>
        </section>

        <section className="experience-section" id="experience"><div className="section-wrap experience-layout"><div className="experience-heading"><SectionHeading eyebrow="02 / EXPERIENCE" title={<>A foundation in <em>leadership</em><br/>and service delivery.</>} text="A career built through team leadership, client-facing operations, and the discipline of getting work across the finish line."/></div><div className="timeline">
          <div className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date">NEARLY 7 YEARS <span>·</span> VIRTUAL OPERATIONS</div><div className="timeline-content"><div className="timeline-heading"><div><h3>Level 9 Virtual</h3><p>Lead Project Manager · POD Lead · Asana Ambassador</p></div><span className="timeline-index">01</span></div><p>Progressed into project and pod leadership in a multi-client digital services environment. Managed 9 Project Managers and supported operations serving more than 100 business clients, whose own customers depended on their delivery.</p><ul className="check-list"><li><CheckCircle2 /> Project manager leadership and operational oversight</li><li><CheckCircle2 /> Multi-client delivery and stakeholder coordination</li><li><CheckCircle2 /> Creative, funnel, media, account management, and technical fulfillment</li><li><CheckCircle2 /> Workflow visibility, accountability, and delivery follow-through</li></ul></div></div>
          <div className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date">7 YEARS <span>·</span> SALES LEADERSHIP</div><div className="timeline-content"><div className="timeline-heading"><div><h3>Dell</h3><p>Sales Team Lead</p></div><span className="timeline-index">02</span></div><p>Built a strong foundation in people leadership, customer experience, performance management, and sales operations in a structured business environment.</p><ul className="check-list"><li><CheckCircle2 /> Team performance and accountability</li><li><CheckCircle2 /> Customer experience and issue escalation</li><li><CheckCircle2 /> Coaching, communication, and operational discipline</li></ul></div></div>
        </div></div></section>

        <section className="section-wrap capabilities-section" id="capabilities"><SectionHeading eyebrow="03 / WHAT I BRING" title={<>The work behind <em>reliable operations.</em></>} text="I bring a practical leadership mindset to the systems and relationships that keep delivery healthy."/><div className="capability-grid">{capabilities.map(({icon: Icon,title,text},i)=><article className="capability-card" key={title}><div className="capability-top"><span className="capability-icon"><Icon size={20}/></span><span className="card-number">0{i+1}</span></div><h3>{title}</h3><p>{text}</p><span className="card-rule" /></article>)}</div></section>

        <section className="approach-section" id="approach"><div className="section-wrap approach-layout"><div className="approach-intro"><SectionHeading eyebrow="04 / HOW I LEAD" title={<>Proactive beats<br/><em>reactive.</em></>} text="My goal is not simply to report problems. It's to build enough visibility and ownership to prevent avoidable problems from growing."/><div className="approach-callout"><Target size={21}/><p>“Make the next action clear, make the owner visible, and don't let a risk sit unnoticed.”</p></div></div><div className="principles">{operatingPrinciples.map(([title,text],i)=><div className="principle" key={title}><span className="principle-number">0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="principle-arrow" size={17}/></div>)}</div></div></section>

        <section className="section-wrap focus-section"><div className="focus-head"><SectionHeading eyebrow="05 / AREAS OF FOCUS" title={<>Where I can make<br/><em>an impact.</em></>}/><p>Leadership, delivery, and operational improvement — grounded in hands-on experience.</p></div><div className="focus-tags">{focusAreas.map((item)=><span key={item}>{item}</span>)}</div></section>

        <section className="tools-section"><div className="section-wrap tools-layout"><div className="tools-intro"><SectionHeading eyebrow="06 / TOOLS & SYSTEMS" title={<>Technology should<br/><em>serve the process.</em></>} text="I use tools to create visibility, coordinate work, and support better operating habits — not as a substitute for sound management."/></div><div className="tool-cloud"><span className="tool-primary">Asana</span><span className="tool-primary">ClickUp</span><span>n8n</span><span>AI tools</span><span>Workflow automation</span><span>Digital production workflows</span><span>Cross-functional collaboration</span></div></div></section>

        <section className="section-wrap case-section" id="work"><SectionHeading eyebrow="07 / SELECTED WORK & METHODS" title={<>How I think through<br/><em>operational challenges.</em></>} text="These examples describe the environments and methods I've worked with. Client details are kept confidential, and no unsupported performance figures are presented."/><div className="case-grid">{cases.map((item,i)=><button className="case-card" key={item.title} onClick={()=>setActiveCase(item)}><div className="case-meta"><span>{item.tag}</span><span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.summary}</p><span className="case-open">VIEW APPROACH <ArrowUpRight size={16}/></span></button>)}</div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="contact-aside contact-photo-card"><img className="contact-photo" src="https://raw.githubusercontent.com/the12hourshift/ace-aboga-portfolio/main/side%20view.jpeg" alt="Ace Aboga — professional side-view portrait" loading="lazy"/><span>ACE ABOGA</span><small>PROJECT & OPERATIONS LEADER</small><div className="contact-divider"/><span className="contact-location">PHILIPPINES · REMOTE</span><div className="contact-socials" aria-label="Social media links"><a href="https://www.facebook.com/abogaace/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18}/></a><a href="https://www.instagram.com/the12hourshift/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a><a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a></div></div><div className="contact-form-panel"><span className="eyebrow">08 / LET'S CONNECT</span><h2>Looking for someone to help your operation <em>run better?</em></h2><p>I'm open to conversations about Senior Project Manager, Operations Manager, Head of Delivery, and related leadership opportunities.</p><form className="contact-form" onSubmit={handleContactSubmit}><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required/><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required/><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" placeholder="Tell me a little about what you'd like to discuss..." required/><button className="button button-primary" type="submit" disabled={isSubmitting}><Mail size={17}/> {isSubmitting ? 'Sending...' : 'Send message'} <ArrowUpRight size={16}/></button><p className={contactStatus.includes('successfully') ? 'contact-status contact-status-success' : 'contact-status'} role="status" aria-live="polite">{contactStatus}</p></form><a className="contact-linkedin" href={PROFILE.linkedin} target="_blank" rel="noreferrer">Or connect on LinkedIn <ExternalLink size={14}/></a></div></div></section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">AA</span><span>ACE ABOGA<span className="brand-sub">PROJECT & OPERATIONS</span></span></a><span>© {new Date().getFullYear()} Ace Aboga. All rights reserved.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>

      {activeCase && <div className="modal-backdrop" role="presentation" onClick={()=>setActiveCase(null)}><section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActiveCase(null)} aria-label="Close case study"><X/></button><span className="eyebrow">{activeCase.tag}</span><h2 id="modal-title">{activeCase.title}</h2><p className="modal-summary">{activeCase.summary}</p><h3>The operating challenge</h3><p>{activeCase.challenge}</p><h3>My approach</h3><ul>{activeCase.approach.map(point=><li key={point}><CheckCircle2 size={17}/>{point}</li>)}</ul><h3>Scope / context</h3><p>{activeCase.outcome}</p><button className="button button-primary modal-done" onClick={()=>setActiveCase(null)}>Close <X size={15}/></button></section></div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
