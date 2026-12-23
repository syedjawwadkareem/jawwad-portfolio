import { Download, ArrowUpRight, ArrowDown, MapPin } from 'lucide-react'
import { BrandIcons, Social } from '@/components/social'
import { Navigation } from '@/components/navigation'
import { Interactions } from '@/components/interactions'
import { Portrait, Clock, Choreography } from '@/components/effects'
import { Gallery } from '@/components/gallery'
import { Toolkit } from '@/components/toolkit'
import { Activity } from '@/components/activity'
import { Footer } from '@/components/contact'
import { github, resume } from '@/lib/profile'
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
            <p className="summary">I build backend systems, automate workflows, and develop AI agents for voice and chat.</p>
            <div className="actions">
              <a className="pill primary" href="#projects"><span className="roll">Explore work</span> <ArrowDown aria-hidden /></a>
              <a className="pill secondary" href={resume} download><span className="roll">Résumé</span> <Download aria-hidden /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <Social />
            <div className="location"><MapPin aria-hidden />Karachi, PK <Clock /></div>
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
            <p>I build APIs in Express and NestJS for web and mobile apps. My work also covers AI chat and phone systems, Laravel maintenance, and deployments on AWS and virtual private servers.</p>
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
          <p className="degree">BE Computer Systems Engineering<br/><span>NED University · 2021 – 2025</span></p>
        </div>
        <div className="bio">
          <p>I’m Jawwad Kareem, a software engineer based in Karachi, Pakistan. I build backend systems with Node.js and NestJS, from the APIs that store vehicle listings to the services that follow up after a phone call.</p>
          <p>At NED University of Engineering &amp; Technology, I worked on making Urdu language tools accessible in one web app. Today I build APIs for mobile and web products, and connect phone systems to language models.</p>
          <Toolkit />
        </div>
      </section>
      <section className="wrap section split" id="github-activity" aria-labelledby="github-heading">
        <div className="section-intro">
          <h2 id="github-heading">GitHub<span>.</span></h2>
          <a className="inline-link" href={github}><svg aria-hidden="true"><use href="#github"/></svg> @syedjawwadkareem <ArrowUpRight aria-hidden/></a>
        </div>
        <Activity />
      </section>
    </main>
    <Footer />
    <Choreography />
  </Interactions>
}
