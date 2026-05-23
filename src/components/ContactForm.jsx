import { useState } from 'react'

export default function ContactForm(){
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [submitted, setSubmitted] = useState(false)

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    // In a real app, send to your backend/API
    setSubmitted(true)
  }

//   const handleCancel = () => {
//   setForm({ name: "", email: "", message: "" }); // Clear fields
//   setSubmitted(false); // Optionally reset thank you state
// };

  if (submitted) {
    return <div className="card p-6">
      <h3 className="text-lg font-semibold">Thanks!</h3>
      <p className="text-sm text-slate-600 mt-2">We received your message and will get back to you shortly.</p>
    </div>
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input required name="name" value={form.name} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input required type="email" name="email" value={form.email} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div>
        <label className="block text-sm font-medium">Message</label>
        <textarea required rows="5" name="message" value={form.message} onChange={onChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
      </div>
      <div className="mt-6 flex gap-3">
        <button className="btn-primary">Send</button>
        {/*<button onClick={handleCancel} className="btn-secondary">Cancel</button>*/}
      </div>  
    </form>
  )
}
