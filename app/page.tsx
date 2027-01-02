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
            <p className="eyebrow"><i className="slashes" aria-hidden />{profile.headline}</p>
            <h1 id="name">
              <span className="line"><span>{profile.givenName}</span></span>{' '}
              <span className="line"><span>{profile.familyName}</span><span className="period" aria-hidden>.</span></span>
            </h1>
            <p className="hero-headline">Backend APIs, WebRTC dialers and AI voice agents</p>
            <p className="summary">At {profile.company}, I build CRM and telecom applications with TypeScript, Node.js, React and Next.js.</p>
            <div className="actions">
              <a className="pill primary" href="#projects"><span className="roll">View selected work</span> <ArrowDown aria-hidden /></a>
              <a className="pill secondary" href={resume} download><span className="roll">Download résumé</span> <Download aria-hidden /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <Social />
            <div className="location"><MapPin aria-hidden />{profile.location.city} <Clock /></div>
          </div>
        </div>
      </section>
      <div className="wrap credentials" aria-label="Professional highlights">
        <p><strong>206+ API routes</strong><span>Express.js and NestJS</span></p>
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
              <li>Built 206+ API routes with Express.js and NestJS. Used Zod to validate requests, enforced role-based access and handled multi-record updates with MongoDB transactions.</li>
              <li>Implemented Socket.IO chat, WebRTC calling with coTURN, and Web Push notifications in installable React and Next.js apps.</li>
              <li>Managed Linux VPS deployments and 15+ systemd jobs. Automated CRM data sync and dashboard refreshes.</li>
              <li>Integrated Octane SOAP APIs so customers could buy SIMs and eSIMs, transfer phone numbers and change plans online.</li>
              <li>Connected Asterisk and SIP to OpenAI Realtime so an AI voice agent could take booking requests on missed calls.</li>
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
          <p>I’m {profile.name}, a full-stack software engineer based in {profile.location.city}, {profile.location.country}. I’ve spent over a year and a half building TypeScript applications, from NestJS services that connect telecom systems to React interfaces that teams use every day.</p>
          <p>My work at {profile.company} spans backend development and real-time communication. Outside work, I’m building a contact center where agents can call leads from a browser and supervisors can coach them during the call.</p>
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
