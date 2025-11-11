import React, { useState } from 'react'

function validPhoneIN(v){ return /^[6-9]\d{9}$/.test(String(v||'').trim()) }

export default function LeadForm({ uniKey, pipeUrl }){
  const [status, setStatus] = useState({ type: '', msg: '' })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', msg: '' })
    const form = e.currentTarget
    const fd = new FormData(form)
    const data = Object.fromEntries(fd.entries())
    const consent = form.querySelector('#consent')?.checked

    if(!validPhoneIN(data.phone)){
      setStatus({ type: 'error', msg: 'Please enter a valid 10-digit Indian mobile number (starts 6-9).' })
      return
    }
    if(!consent){
      setStatus({ type: 'error', msg: 'Please provide consent to be contacted.' })
      return
    }

    const payload = {
      ...data,
      consent: true,
      university: uniKey,
      page: window.location.pathname,
      ts: new Date().toISOString()
    }
    try{
      const res = await fetch(pipeUrl, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
      if(!res.ok) throw new Error('Non-200')
      setStatus({ type:'ok', msg:'Thanks! We\'ll reach out shortly.' })
      form.reset()
    }catch(err){
      setStatus({ type:'error', msg:'Submission failed. Try again.' })
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 grid md:grid-cols-2 gap-4 card">
      <input name="fullName" required placeholder="Full Name" className="border rounded-lg p-3" />
      <input name="email" type="email" required placeholder="Email" className="border rounded-lg p-3" />
      <input name="phone" required placeholder="Phone (10-digit India)" className="border rounded-lg p-3" />
      <input name="state" required placeholder="State" className="border rounded-lg p-3" />
      <input name="course" required placeholder="Course Interested" className="border rounded-lg p-3" />
      <input name="intakeYear" required placeholder="Intake Year (e.g., 2026)" className="border rounded-lg p-3" />
      <label className="md:col-span-2 inline-flex items-center gap-2 text-sm">
        <input id="consent" type="checkbox" className="scale-110" /> I agree to be contacted.
      </label>
      <div className="md:col-span-2 flex items-center gap-3">
        <button className="btn-primary" type="submit">Submit</button>
        <span className={`text-sm ${status.type==='error'?'text-red-600': status.type==='ok'?'text-green-700':''}`}>{status.msg}</span>
      </div>
    </form>
  )
}