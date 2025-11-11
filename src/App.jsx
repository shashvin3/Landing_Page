import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

export default function App(){
  const { pathname } = useLocation()
  return (
    <div className="text-gray-900">
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b">
        <div className="container-std py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold">UniExplorer</span>
            <nav className="hidden md:flex gap-2 text-sm">
              <Link className={`px-3 py-2 link ${pathname==='/amity'?'font-semibold':''}`} to="/amity">Amity</Link>
              <Link className={`px-3 py-2 link ${pathname==='/manipal'?'font-semibold':''}`} to="/manipal">Manipal</Link>
            </nav>
          </div>
          <div className="flex gap-2">
            <a className="btn-outline" href="#lead">Download Brochure</a>
            <a className="btn-outline" href="#lead">Apply Now</a>
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="mt-12 border-t">
        <div className="container-std py-8 text-sm text-gray-600">
          © {new Date().getFullYear()} UniExplorer — Demo for assessment (React + Netlify Functions)
        </div>
      </footer>
    </div>
  )
}