import ContactForm from '../components/ContactForm.jsx'

export default function Contact(){
  return (
    <section className="container-max py-12 grid md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="mt-2 text-slate-700">Tell us about your challenges and goals. We’ll respond within one business day.</p>
        <ul className="mt-4 text-sm text-slate-700 space-y-1">
          <li>Email: contact@bsqb.com</li>
          <li>Phone: +243 82 955 7952</li>
        </ul>
      </div>
      <ContactForm />
    </section>
  )
}
