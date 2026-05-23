import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <section className="container-max py-20 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn-primary mt-4">Go home</Link>
    </section>
  )
}
