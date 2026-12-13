import Image from "next/image";
import WorkspaceScene from "./components/WorkspaceScene";
import CareerScene from "./components/CareerScene";
import TechKeyboard from "./components/TechKeyboard";
import { ArrowRight, BookOpen, ChartNoAxesColumnIncreasing, Code2, Download, ExternalLink, GraduationCap, Heart, Mail, MapPin, Phone, Target, Trophy, Puzzle, Users, Zap } from "lucide-react";
import { siteConfig } from "./site-config";
import PortfolioNavigation from "./components/PortfolioNavigation";
import GitHubActivity from "./components/GitHubActivity";
import ProjectArcade from "./components/ProjectArcade";
import { projects } from "./projects";

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;
const profilePageId = `${siteConfig.url}/#profile`;
const profileImageUrl = `${siteConfig.url}/profile.png`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Mark Angel Concina",
      jobTitle: "Full Stack Developer",
      url: siteConfig.url,
      description: siteConfig.description,
      image: profileImageUrl,
      email: siteConfig.email,
      telephone: siteConfig.telephone,
      alumniOf: { "@type": "CollegeOrUniversity", name: "Partido State University" },
      sameAs: Object.values(siteConfig.socialLinks),
      knowsAbout: [
        "Full stack development",
        "Accessible web applications",
        "JavaScript",
        "TypeScript",
        "Java",
        "Rust",
        "Spring Boot",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "Azure",
        "Claude",
        "Google Antigravity",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: "en-PH",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: siteConfig.url,
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: "en-PH",
      dateModified: siteConfig.lastModified,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}/#primary-image`,
        url: profileImageUrl,
        width: 1086,
        height: 1448,
        caption: "Portrait of Mark Angel Concina",
      },
    },
  ],
};



const qualities = [
  { icon: Puzzle, title: "Problem Solver", text: "I enjoy breaking down problems and finding simple, effective solutions." },
  { icon: BookOpen, title: "Continuous Learner", text: "Always exploring new technologies and improving my skills." },
  { icon: Target, title: "Goal Oriented", text: "Focused on building a successful career in software development." },
  { icon: Users, title: "Team Player", text: "I work with teammates through clear communication, shared goals, and constructive feedback." },
];
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Mark Angel Concina, home">
      <Image className="monogram" src="/monogram.svg" alt="" width={44} height={44} />
      <span><strong>Mark Angel Concina</strong><small>Full Stack Developer</small></span>
    </a>
  );
}

export default function Home() {
 return <>
 <a className="skip-link" href="#main-content">Skip to main content</a>
 <header className="site-header"><div className="header-inner">
 <Brand/>
 <PortfolioNavigation/><a className="button resume-button" href={siteConfig.resumeUrl} target="_blank" rel="noreferrer"><Download aria-hidden="true"/>Resume</a>
 </div></header>
 <main id="main-content">
 <section className="hero" id="home" aria-labelledby="hero-title"><div className="hero-inner">
 <div className="hero-copy"><p className="availability"><span/>Open to Opportunities</p><h1 id="hero-title"><span>Mark Angel Concina</span></h1><p className="hero-description">A passionate full stack developer who builds real web applications<br className="desktop-break"/> and is eager to contribute, learn, and grow in a dynamic team.</p>
 <div className="hero-actions"><a className="button button-primary" href="#projects"><Code2 aria-hidden="true"/>View Projects<ArrowRight aria-hidden="true"/></a><a className="button button-outline" href={"mailto:"+siteConfig.email}><Mail aria-hidden="true"/>Contact Me</a></div>
 <div className="hero-facts">{[{icon:GraduationCap,title:"BSIT Graduate",text:"Information Technology"},{icon:ChartNoAxesColumnIncreasing,title:"Always Learning",text:"Better Every Day"},{icon:Zap,title:"Ready to Contribute",text:"Let’s Build Together"}].map(({icon:Icon,title,text})=><div className="hero-fact" key={title}><span className="icon-circle"><Icon aria-hidden="true"/></span><span><strong>{title}</strong><small>{text}</small></span></div>)}</div></div>
 <div className="hero-art">
 <Image className="portrait" src="/new_profile.png" alt="Mark Angel Concina" width={1254} height={1254} priority />
 <p className="handwriting" aria-hidden="true"><span className="handwriting-word">Good</span><span className="handwriting-word">Code</span><span className="handwriting-word">Brighter</span><span className="handwriting-word">Tomorrow<i className="handwriting-underline"/></span></p>
 <div className="developer-card"><div className="code-title"><span className="window-dots"><i/><i/><i/></span><span>developer.ts</span></div><pre><code><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}<br/>{'  '}<span className="code-purple">name</span>: <span className="code-green">&quot;Mark Angel Concina&quot;</span>,<br/>{'  '}<span className="code-purple">role</span>: <span className="code-green">&quot;Full Stack Developer&quot;</span>,<br/>{'  '}<span className="code-purple">mindset</span>: <span className="code-green">&quot;Always Learning&quot;</span>,<br/>{'  '}<span className="code-purple">goal</span>: <span className="code-green">&quot;Build. Contribute. Grow.&quot;</span><br/>{'}'};</code></pre></div>
 <div className="stats-card"><div><Users aria-hidden="true"/><strong>100%</strong><small>Dedication</small></div><div><Heart aria-hidden="true"/><strong>∞</strong><small>Growth</small></div></div>
 </div></div></section>
 <section className="section about about-skills" id="about" aria-labelledby="about-title">
 <div className="container about-skills-inner">
   <div className="about-grid">
     <div className="about-copy">
       <p className="eyebrow">About Me &amp; Skills</p>
       <h2 id="about-title">Build. Learn. <span>Grow.</span></h2>
       <p>I’m a BSIT graduate and an aspiring full stack developer who is passionate about creating meaningful web applications. I enjoy both frontend and backend development, and I’m always excited to learn new technologies, take on challenges, and collaborate with others to build solutions that make an impact.</p>
       <blockquote>“A curious mind, a stronger tomorrow.”</blockquote>
     </div>
     <WorkspaceScene />
     <ul className="quality-grid" aria-label="How I work">
       {qualities.map(({ icon: Icon, title, text }) => (
         <li className="quality-card" key={title}>
           <Icon aria-hidden="true" />
           <h3>{title}</h3>
           <p>{text}</p>
         </li>
       ))}
     </ul>
   </div>
<div className="about-toolkit" id="skills" role="region" aria-labelledby="skills-title">
 <TechKeyboard projects={projects.map(({name, variant, stack}) => ({name, variant, stack}))} />
</div>
</div></section>

<ProjectArcade />
<GitHubActivity/>
<section className="section experience" id="experience" aria-labelledby="experience-title">
 <div className="container">
  <div className="section-heading">
    <h2 id="experience-title">Experience</h2>
    <a className="career-resume" href={siteConfig.resumeUrl} target="_blank" rel="noreferrer">
      View resume <ExternalLink aria-hidden="true"/>
    </a>
  </div>
  <div className="career-layout">
    <article className="career-role career-current">
      <CareerScene law />
      <p className="career-date"><time dateTime="2026-12">December 2026</time> – Present</p>
      <div className="career-identity">
        <h3>Rust Programmer/<wbr/>Developer</h3>
        <p className="career-employer">Salenga Law Firm</p>
      </div>
    </article>
    <article className="career-role">
      <CareerScene />
      <p className="career-date"><time dateTime="2026-02">February</time> – <time dateTime="2026-05">May 2026</time></p>
      <div className="career-identity">
        <h3>Full Stack Developer Intern</h3>
        <p className="career-employer">Local Government Unit of San Jose</p>
      </div>
    </article>
  </div>
 </div>
</section>
<section className="section experience achievements" id="achievements" aria-labelledby="achievements-title">
 <div className="container">
  <div className="section-heading"><h2 id="achievements-title">Achievements</h2></div>
  <article className="hackathon-feature" id="hackathons" aria-labelledby="faithtech-title">
    <div className="hackathon-story">
      <p className="eyebrow">Hackathons</p>
      <h3 id="faithtech-title">FaithTech Metro Manila Hackathon</h3>
      <time dateTime="2026-11-30">November 30, 2026</time>
      <p>Our team won the <strong>Most Redemptive</strong> award for FaithConneX, our entry in the Church Connectivity &amp; Collaboration challenge. We built a prototype to help churches find nearby congregations on a map and share requests for volunteers or resources.</p>
      <a className="button button-outline" href="https://github.com/kingsmark16/FaithConneX">View FaithConneX on GitHub <ExternalLink aria-hidden="true"/></a>
    </div>
    <div className="hackathon-certificates">
      {[
        { file: "Mark Angel Concina - Most Redemptive.jpg", label: "Most Redemptive award" },
        { file: "Mark Angel Concina - Participation.jpg", label: "Certificate of participation" },
      ].map(({ file, label }) => (
        <a key={file} href={`/${file}`} aria-label={`View full-size ${label} for Mark Angel Concina`}>
          <Image src={`/${file}`} width={5000} height={3536} alt={`${label} presented to Mark Angel Concina at FaithTech Metro Manila`}/>
          <span>{label} <ExternalLink aria-hidden="true"/></span>
        </a>
      ))}
    </div>
  </article>
  <ul className="recognition-list">
    <li><Trophy aria-hidden="true"/><span><strong>Gamefest 2025</strong>First place</span></li>
    <li><GraduationCap aria-hidden="true"/><span><strong>Dean’s List</strong>Recognized twice</span></li>
  </ul>
 </div></section>

<section className="section contact" id="contact" aria-labelledby="contact-title">
 <div className="container contact-inner">
  <div className="contact-copy"><p className="eyebrow">Get in Touch</p><h2 id="contact-title">Let’s Build<br/>Something Great</h2><p>I’m open to job opportunities, collaborations, or just a friendly chat about technology!</p>
   <div className="contact-actions"><a className="button button-primary" href={"mailto:"+siteConfig.email}><Mail aria-hidden="true"/>Let’s Talk <ArrowRight aria-hidden="true"/></a></div>
  </div>
  <div className="contact-info">
   <a className="contact-tile" href={"mailto:"+siteConfig.email}><span className="icon-circle"><Mail aria-hidden="true"/></span><span>Email<small>{siteConfig.email}</small></span><ArrowRight aria-hidden="true"/></a>
   <div className="contact-tile"><span className="icon-circle"><MapPin aria-hidden="true"/></span><span>Location<small>Philippines</small></span></div>
   <a className="contact-tile" href={"tel:"+siteConfig.telephone}><span className="icon-circle"><Phone aria-hidden="true"/></span><span>Phone<small>+63 969 445 1271</small></span><ArrowRight aria-hidden="true"/></a>
   <div className="contact-social-block"><h3>Connect with me</h3><div className="socials">{[["github","GitHub"],["linkedin","LinkedIn"],["facebook","Facebook"]].map(([key,label])=><a key={key} href={siteConfig.socialLinks[key as "github"|"linkedin"|"facebook"]} target="_blank" rel="noreferrer" aria-label={label}><Image src={"/"+key+".png"} alt="" width={28} height={28}/></a>)}<a href={"mailto:"+siteConfig.email} aria-label="Send email"><Mail aria-hidden="true"/></a></div></div>
  </div>
 </div>
</section>
</main><footer className="container footer"><Brand/><p>Build today.<br/>A better tomorrow.</p><div className="footer-end"><a href="#home" className="footer-top">Back to top <ArrowRight aria-hidden="true"/></a><small>© {new Date().getFullYear()} Mark Angel Concina. All rights reserved.</small></div></footer>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,"\\u003c")}}/>
 </>;
}
