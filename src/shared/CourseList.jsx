import React from 'react'

export default function CourseList({ courses = [] }){
  if(!courses.length) return <p className="mt-3 text-gray-600">No courses to show.</p>
  return (
    <ul className="mt-4 grid sm:grid-cols-2 gap-4">
      {courses.map((c,i)=>(
        <li key={i} className="card">
          <div className="font-semibold">{c.name}</div>
          <div className="text-sm text-gray-600">Duration: {c.duration}</div>
        </li>
      ))}
    </ul>
  )
}