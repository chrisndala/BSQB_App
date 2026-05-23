export default function CaseStudies(){
  const cases = [
    { client:'B2B marketplace', impact:'+40% coverage, -50% regression time', summary:'Built a framework from scratch integrated with TestRail that covers both web and API automated tests. Enabled trunk-based delivery with quality gates.'},
  ]
  return (
    <section className="container-max py-12">
      <h1 className="text-3xl font-bold">Case Studies</h1>
      <div className="grid gap-6 mt-6 md:grid-cols-2">
        {cases.map((c,i)=>(
          <article key={i} className="card p-6">
            <h3 className="font-semibold">{c.client}</h3>
            <p className="text-sm text-slate-600 mt-1">{c.summary}</p>
            <div className="mt-3 text-primary font-medium">{c.impact}</div>
          </article>
        ))}
      </div>
    </section>
  )
}
