import { Download, ArrowDown, MapPin } from 'lucide-react'
import { BrandIcons, Social } from '@/components/social'
import { Navigation } from '@/components/navigation'
import { Interactions } from '@/components/interactions'
import { Portrait, Clock, Choreography } from '@/components/effects'
import { Gallery } from '@/components/gallery'
import { Toolkit } from '@/components/toolkit'
import { Footer } from '@/components/contact'
import { profile, resume } from '@/lib/profile'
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
            <p className="eyebrow"><i className="slashes" aria-hidden />{profile.role}</p>
            <h1 id="name" aria-label={profile.name}>
              {['Jawwad','Kareem.'].map(word =>
                <span className="line" key={word} aria-hidden>
                  {Array.from(word, (letter,i) =>
                    <span key={i} className={letter==='.'?'period':word==='Jawwad' && i===2?'kern':undefined}
                      style={{animationDelay:(i*36 + (word==='Jawwad'?0:115))+'ms'}}>{letter}</span>
                  )}{word==='Jawwad' && ' '}
                </span>
              )}
            </h1>
            <p className="hero-headline">Full-stack software, real-time apps, and AI voice</p>
            <p className="summary">I build backend APIs, CRM and telecom platforms, and browser-based calling with TypeScript, Node.js, and Next.js.</p>
            <div className="actions">
              <a className="pill primary" href="#projects"><span className="roll">View selected work</span> <ArrowDown aria-hidden /></a>
              <a className="pill secondary" href={resume} download><span className="roll">Download résumé</span> <Download aria-hidden /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <Social />
            <div className="location"><MapPin aria-hidden />Karachi <Clock /></div>
          </div>
        </div>
      </section>
      <div className="wrap credentials" aria-label="Professional highlights">
        <p><strong>206+ API routes</strong><span>Express and NestJS</span></p>
        <p><strong>{profile.company}</strong><span>{profile.role} since <time dateTime="2025-04">April 2025</time></span></p>
        <p><strong>{profile.education.shortName}</strong><span>{profile.education.degree}</span></p>
      </div>
      <Gallery />
      <Toolkit />
      <section className="wrap section split" id="experience" aria-labelledby="jobs-heading">
        <div className="section-intro">
          <h2 id="jobs-heading">Work experience<span>.</span></h2>
          <a className="inline-link" href={resume} download>Download résumé <Download aria-hidden/></a>
        </div>
        <div className="jobs">
          <article>
            <p className="dates"><time dateTime="2025-04">Apr 2025</time> — Present</p>
            <h3>{profile.role}</h3>
            <p className="company">{profile.company}</p>
            <ul className="experience-points">
              <li>Built 206+ Express and NestJS API routes with Zod validation, role-based access, MongoDB transactions, and multi-database sync.</li>
              <li>Implemented Socket.IO chat, WebRTC calling with coTURN, and Web Push notifications in installable React and Next.js apps.</li>
              <li>Managed Linux VPS deployments and 15+ systemd jobs. Automated CRM data sync and dashboard refreshes.</li>
              <li>Integrated Octane SOAP APIs for SIM and eSIM self-service, Grok for AI support, and OpenAI Realtime for missed-call booking.</li>
            </ul>
          </article>
          <article>
            <p className="dates"><time dateTime="2024-03">Mar 2024</time> — <time dateTime="2024-07">Jul 2024</time></p>
            <h3>Trainee Software Engineer</h3>
            <p className="company">CloudJunction Advisors Inc.</p>
            <p>I contributed to database design and technical documentation for a Salesforce application, built features with Apex and Lightning Web Components, and configured roles, permissions, and org settings.</p>
          </article>
        </div>
      </section>

      <section className="wrap section split" id="about" aria-labelledby="about-heading">
        <div className="section-intro">
          <h2 id="about-heading">About me<span>.</span></h2>
        </div>
        <div className="bio">
          <p>I’m {profile.name}, a software engineer in {profile.location.city}, {profile.location.country}, with 1.5+ years building full-stack TypeScript applications. At {profile.company}, I build CRM and telecom products with Node.js, React, Next.js, and NestJS.</p>
          <p>I work on REST and SOAP integrations, real-time apps with Socket.IO and WebRTC, and AI voice workflows with OpenAI Realtime and Asterisk. I also use Python and FastAPI for APIs and data automation.</p>
          <section className="education" id="education" aria-labelledby="education-heading">
            <h3 id="education-heading">Education</h3>
            <p className="education-degree">{profile.education.degree}</p>
            <p>{profile.education.university}</p>
            <p className="dates"><time dateTime="2021">2021</time>–<time dateTime="2025">2025</time> · CGPA 3.942 / 4.0</p>
          </section>
        </div>
      </section>
    </main>
    <Footer mailEnabled={mailEnabled} />
    <Choreography />
  </Interactions>
}
