import React, { useEffect, useState } from 'react'

export default function FeesModal({ open, onClose, uniKey }){
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)

  useEffect(()=>{
    if(!open) return
    const load = async () => {
      setLoading(true)
      try{
        const res = await fetch(`/.netlify/functions/fees?university=${encodeURIComponent(uniKey)}`)
        const json = await res.json()
        setData(json)
      }catch(e){
        setData(null)
      }finally{ setLoading(false) }
    }
    load()
  }, [open, uniKey])

  if(!open) return null
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4" onClick={(e)=>{ if(e.target===e.currentTarget) onClose() }}>
      <div className="bg-white rounded-2xl max-w-lg w-full p-6">
        <div className="flex justify-between items-center">
          <h4 className="text-lg font-semibold">Course-wise Fees</h4>
          <button className="px-3 py-1 border rounded-lg" onClick={onClose}>Close</button>
        </div>
        <div className="mt-4 text-gray-700">
          {loading && <div>Loading...</div>}
          {!loading && data && (
            <div>
              <p className="text-sm text-gray-600 mb-2">Fee range (per year)</p>
              {data.courses?.map((c,i)=>(
                <div key={i} className="flex justify-between border-b py-2">
                  <span>{c.name}</span>
                  <span className="font-medium">₹{c.fee_min.toLocaleString()} – ₹{c.fee_max.toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
          {!loading && !data && <div>Failed to load fees.</div>}
        </div>
      </div>
    </div>
  )
}