import Hero from '../components/Hero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <>
      <section className="py-6 text-center bg-white">
        <div className="container-max">
          <h1 className="text-5xl font-extrabold">Best Software Quality Bringers</h1> 
          <p className="text-1xl font-bold">Delivering Excellence in Software Quality Engineering</p>
        </div>  
      </section>  
      <Hero />
      <section className="container-max py-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard title="QA Strategy" desc="Maturity assessments, org design, and roadmaps." bullets={['Shift-left enablement','Risk-based testing','Quality gates']} />
        <ServiceCard title="Test Automation" desc="Robust, scalable, maintainable frameworks for Web, Mobile, and API automated tests." bullets={['Selenium / Cypress / Playwright','Appium','Rest Assured / Pytest','CI/CD Integration','Reporting']} />
        <ServiceCard title="Performance & Reliability" desc="Load and stress testing incorporated into SDLC." bullets={['JMeter','SLOs & SLIs','Bottleneck analysis']} />
        <ServiceCard title="Security Quality" desc="Integrate security checks into SDLC." bullets={['DAST/SAST hooks','Dependency scanning','OWASP awareness']} />
        <ServiceCard title="Coaching & Enablement" desc="Upskill your team with training and pairing." bullets={['Automation clinics','Pipeline care','Test review guilds']} />
      </section>
      <section className="container-max py-12 text-center">
        <div className="card p-10">
          <h2 className="text-2xl font-bold">Ready to elevate your quality?</h2>
          <p className="mt-2 text-slate-600">Let’s map a pragmatic roadmap that fits your business.</p>
          <Link to="/contact" className="btn-primary mt-4">Start a conversation</Link>
        </div>
      </section>
    </>
  )
}
