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

export const metadata = pageMetadata()

export default function Home() {
  return <Interactions mailEnabled={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData()}} />
    <BrandIcons />
    <a className="skip" href="#projects">Skip to projects</a>
    <Navigation />
    <main>
      <section className="hero" aria-labelledby="name">
        <Portrait />
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="eyebrow"><i className="slashes" />Software Engineer</p>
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
            <p className="summary">I build <span>backend APIs</span>, full-stack products, and <span>real-time systems</span> for chat, calling and AI workflows.</p>
            <div className="actions">
              <a className="pill primary" href="#projects"><span className="roll">Explore work</span> <ArrowDown aria-hidden /></a>
              <a className="pill secondary" href={resume} download><span className="roll">Résumé</span> <Download aria-hidden /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <Social />
            <div className="location"><MapPin aria-hidden />Karachi, PK <Clock /></div>
            <MotionSwitch />
            <a className="scroll" href="#projects" aria-label="Scroll to selected work"><span>Scroll to explore</span><i><ArrowDown aria-hidden /></i></a>
          </div>
        </div>
      </section>
      <Gallery />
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
            <p>I’ve built 206+ Express and NestJS API routes with role-based access, validation and MongoDB transactions. I develop real-time Next.js apps with Socket.IO and WebRTC, and build data pipelines for reporting, browser automation and lead intake.</p>
            <p>I manage Linux deployments with Nginx, PM2, systemd and Docker, and integrate AWS S3 and AI telephony using Asterisk and SIP.</p>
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
          <p>I’m Jawwad Kareem, a software engineer based in Karachi, Pakistan. I work across TypeScript, Node.js and Next.js, from dealership reporting pipelines to enterprise apps with real-time chat and video calls.</p>
          <p>At NED University of Engineering &amp; Technology, I built a web app that brings Urdu translation, text recognition and speech tools together.</p>
          <Toolkit />
        </div>
      </section>
    </main>
    <Footer />
    <Choreography />
  </Interactions>
}
