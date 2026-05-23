export default function ServiceCard({title, desc, bullets=[]}){
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
      {bullets.length > 0 && (
        <ul className="mt-3 list-disc list-inside text-sm text-slate-700 space-y-1">
          {bullets.map((b,i)=>(<li key={i}>{b}</li>))}
        </ul>
      )}
    </div>
  )
}
