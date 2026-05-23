import { Link } from 'react-router-dom'

export default function Hero(){
  return ( 
    <section className="bg-gradient-to-b from-white to-slate-50">
      <div className="container-max py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-ink">
            Ship faster with <span className="text-primary">quality</span> baked in.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            BSQB specializes in delivering end-to-end software quality engineering services. Our mission is to help businesses release reliable, scalable, and secure products. Our expert engineers bring decades of combined experience in agile QA, automation testing, performance testing, penetration testing, continuous integration, and quality coaching.
          </p>
          <p className="mt-4 text-lg text-slate-700">
            With a customer-first mindset and a relentless drive for improvement, we deliver solutions that scale with your business and empower your teams to focus on innovation.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/contact" className="btn-primary">Talk to an expert</Link>
            <Link to="/services" className="btn-secondary">See services</Link>
          </div>
        </div>
        <div className="card p-6">
          <ul className="grid grid-cols-2 gap-4 text-center">
            <li className="p-4 rounded-lg bg-slate-50">
              <div className="text-3xl font-bold text-primary">90%</div>
              <div className="text-xs text-slate-600 mt-1">Defect detection pre-release</div>
            </li>
            <li className="p-4 rounded-lg bg-slate-50">
              <div className="text-3xl font-bold text-primary">-60%</div>
              <div className="text-xs text-slate-600 mt-1">Regression cycle time</div>
            </li>
            <li className="p-4 rounded-lg bg-slate-50">
              <div className="text-3xl font-bold text-primary">+40%</div>
              <div className="text-xs text-slate-600 mt-1">Test coverage</div>
            </li>
            <li className="p-4 rounded-lg bg-slate-50">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-xs text-slate-600 mt-1">Pipeline observability</div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
