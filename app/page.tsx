import { Download, ArrowDown, MapPin } from 'lucide-react'
import { BrandIcons, Social } from '@/components/social'
import { Navigation } from '@/components/navigation'
import { Interactions } from '@/components/interactions'
import { Portrait, Clock, Choreography, MotionSwitch } from '@/components/effects'
import { Gallery } from '@/components/gallery'
import { Toolkit } from '@/components/toolkit'
import { Footer } from '@/components/contact'
import { resume } from '@/lib/profile'
import { pageMetadata, structuredData } from '@/lib/seo'
import { projects } from '@/lib/projects'

export const metadata = pageMetadata()

export default function Home() {
  const mailEnabled = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)
  return <Interactions mailEnabled={mailEnabled} projectLinks={projects.map(({title,slug}) => ({title,slug}))}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData()}} />
    <BrandIcons />
    <a className="skip" href="#main-content">Skip to main content</a>
    <Navigation />
    <main id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="name">
        <Portrait />
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="eyebrow"><i className="slashes" aria-hidden />Software Engineer</p>
            <h1 id="name" aria-label="Jawwad Kareem">
              {['Jawwad','Kareem.'].map(word =>
                <span className="line" key={word} aria-hidden>
                  {Array.from(word, (letter,i) =>
                    <span key={i} className={letter==='.'?'period':word==='Jawwad' && i===2?'kern':undefined}
                      style={{animationDelay:(i*36 + (word==='Jawwad'?0:115))+'ms'}}>{letter}</span>
                  )}{word==='Jawwad' && ' '}
                </span>
              )}
            </h1>
            <p className="hero-headline">Backend APIs and real-time web apps</p>
            <p className="summary">I use TypeScript, Node.js, and Next.js to build dealership reporting, team communication tools, and AI voice agents.</p>
            <div className="actions">
              <a className="pill primary" href="#projects"><span className="roll">View case studies</span> <ArrowDown aria-hidden /></a>
              <a className="pill secondary" href={resume} download><span className="roll">Download résumé</span> <Download aria-hidden /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <Social />
            <div className="location"><MapPin aria-hidden />Karachi <Clock /></div>
            <MotionSwitch />
          </div>
        </div>
      </section>
      <div className="wrap credentials" aria-label="Professional highlights">
        <p><strong>206+ API routes</strong><span>Express and NestJS</span></p>
        <p><strong>MAC World Technology</strong><span>Software Engineer since April 2025</span></p>
        <p><strong>NED University</strong><span>BE Computer Systems Engineering</span></p>
      </div>
      <Gallery />
      <Toolkit />
      <section className="wrap section split" id="experience" aria-labelledby="jobs-heading">
        <div className="section-intro">
          <h2 id="jobs-heading">Experience<span>.</span></h2>
          <a className="inline-link" href={resume} download>Download résumé <Download aria-hidden/></a>
        </div>
        <div className="jobs">
          <article>
            <p className="dates">Apr 2025 — Present</p>
            <h3>Software Engineer</h3>
            <p className="company">MAC World Technology</p>
            <ul className="experience-points">
              <li>Built 206+ Express and NestJS API routes with validation, role-based access, and MongoDB transactions.</li>
              <li>Built Next.js apps with Socket.IO and WebRTC, plus data pipelines for reporting, browser automation, and lead intake.</li>
              <li>Managed Linux deployments with Nginx, PM2, systemd, and Docker. Integrated AWS S3 and AI telephony using Asterisk and SIP.</li>
            </ul>
          </article>
          <article>
            <p className="dates">Mar 2024 — Jul 2024</p>
            <h3>Trainee Software Engineer</h3>
            <p className="company">CloudJunction Advisors Inc.</p>
            <p>I helped design and document a Salesforce application, wrote Apex code, built Lightning Web Components, and managed user roles and permissions.</p>
          </article>
        </div>
      </section>

      <section className="wrap section split" id="about" aria-labelledby="about-heading">
        <div className="section-intro">
          <h2 id="about-heading">About me<span>.</span></h2>
          <p className="degree">BE Computer Systems Engineering<br/><span>NED University · 2021–2025</span><br/><span>CGPA 3.942 / 4.0</span></p>
        </div>
        <div className="bio">
          <p>I’m a software engineer in Karachi, Pakistan, working across backend and full-stack development at MAC World Technology.</p>
          <p>I’ve led development of a multi-site dealership CRM, built an operations portal with live chat and WebRTC calls, and connected phone systems to AI voice agents. My work spans the API, database, background jobs, and deployment.</p>
          <p>I earned a BE in Computer Systems Engineering at NED University of Engineering &amp; Technology, where I built a web app for Urdu translation, text recognition, and speech tools.</p>
        </div>
      </section>
    </main>
    <Footer mailEnabled={mailEnabled} />
    <Choreography />
  </Interactions>
}
