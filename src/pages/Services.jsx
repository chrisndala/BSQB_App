export default function Services(){
  const tiers = [
    {title:'Starter Audit', includes:['2-week assessment','Automation gap analysis','Performance baseline','Actionable roadmap']},
    {title:'Accelerate', includes:['Framework setup','CI/CD integration','Test data strategy','Team coaching']},
    {title:'Scale', includes:['Multi-squad enablement','Perf & reliability lab','Observability for tests','On-call quality partner']},
  ]
  return (
    <section className="container-max py-12">
      <h1 className="text-3xl font-bold">Services</h1>
      <p className="mt-3 text-slate-700">Pick what you need, when you need it.</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {tiers.map((t,i)=>(
          <div key={i} className="card p-6">
            <h3 className="text-xl font-semibold">{t.title}</h3>
            <div className="text-3xl font-extrabold mt-2">{t.price}</div>
            <ul className="mt-4 space-y-1 list-disc list-inside text-sm text-slate-700">
              {t.includes.map((x,idx)=>(<li key={idx}>{x}</li>))}
            </ul>
            {/*<button className="btn-primary mt-6">Request proposal</button>*/}
            <a href="/contact" className="btn-primary mt-6">Request proposal</a>
          </div>
        ))}
      </div>
    </section>
  )
}
