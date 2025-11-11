import React, { useEffect, useMemo, useState } from 'react'
import FeesModal from '../shared/FeesModal'
import CourseList from '../shared/CourseList'
import LeadForm from '../shared/LeadForm'
import { PIPE_URL } from '../api/config'

export default function UniversityPage({ uniKey, title }){
  const [modalOpen, setModalOpen] = useState(false)
  const [courses, setCourses] = useState([])
  const [heroImg, setHeroImg] = useState('')

  const heroMap = useMemo(() => ({
    amity: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b',
    manipal: '/images/mp.jpg'
  }), [])

  useEffect(()=>{
    setHeroImg(heroMap[uniKey])
  }, [uniKey, heroMap])

  useEffect(()=>{
    async function loadCourses(){
      try{
        const res = await fetch(`/.netlify/functions/courses?university=${encodeURIComponent(uniKey)}`)
        const json = await res.json()
        setCourses(json.courses || [])
      }catch(e){
        setCourses([])
      }
    }
    loadCourses()
  }, [uniKey])

  return (
    <main className="container-std">
      {/* Hero */}
      <section className="py-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">{title}</h1>
          <p className="mt-3 text-gray-600">Explore programs, fees, placements, and facilities. Responsive landing built with React + Tailwind.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={()=>setModalOpen(true)} className="btn-primary">Check Course-wise Fees</button>
            <a href="#lead" className="btn-outline">Download Brochure</a>
            <a href="#lead" className="btn-outline">Apply Now</a>
          </div>
        </div>
        <img src={heroImg} alt="Campus" className="rounded-2xl w-full h-64 object-cover" />
      </section>

      {/* Overview */}
      <section className="py-8 border-t">
        <h3 className="text-2xl font-semibold">Overview</h3>
        <p className="mt-2 text-gray-600">This is demo content. Replace with real overview, accreditation, rankings and quick facts.</p>
      </section>

      {/* Courses */}
      <section id="courses" className="py-8 border-t">
        <h3 className="text-2xl font-semibold">Popular Courses</h3>
        <CourseList courses={courses} />
      </section>

      {/* Placements */}
      <section id="placements" className="py-8 border-t">
        <h3 className="text-2xl font-semibold">Placements</h3>
        <p className="mt-2 text-gray-600">Add median CTC, top recruiters, internship support and success stories here.</p>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-8 border-t">
        <h3 className="text-2xl font-semibold">Facilities</h3>
        <ul className="mt-2 list-disc pl-6 text-gray-700">
          <li>Hostels</li><li>Libraries</li><li>Labs</li><li>Sports Complex</li>
        </ul>
      </section>

      {/* Lead Form */}
      <section id="lead" className="py-10 border-t">
        <h3 className="text-2xl font-semibold">Get Course-wise Fees & Brochure</h3>
        <LeadForm uniKey={uniKey} pipeUrl={PIPE_URL} />
      </section>

      <FeesModal open={modalOpen} onClose={()=>setModalOpen(false)} uniKey={uniKey} />
    </main>
  )
}