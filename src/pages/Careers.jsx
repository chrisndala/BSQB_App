export default function Careers(){
  const roles = [
    {title:'Senior QA Engineer (Web)', location:'Remote', tags:['Playwright','TypeScript','CI/CD']},
    {title:'QA Lead', location:'Hybrid — Montreal', tags:['Leadership','Risk-based testing','Metrics']},
  ]
  return (
    <section className="container-max py-12">
      <h1 className="text-3xl font-bold">Careers</h1>
      <p className="mt-2 text-slate-700">We hire curious engineers who love pragmatism and clean code.</p>
      <div className="grid gap-4 mt-6">
        {roles.map((r,i)=>(
          <div key={i} className="card p-6 flex items-center justify-between">
            <div>
              <div className="font-semibold">{r.title}</div>
              <div className="text-sm text-slate-600">{r.location}</div>
              <div className="mt-1 flex gap-2 flex-wrap">
                {r.tags.map((t,idx)=>(<span key={idx} className="text-xs rounded-full border px-2 py-1">{t}</span>))}
              </div>
            </div>
            <button className="btn-secondary">Apply</button>
          </div>
        ))}
      </div>
    </section>
  )
}
