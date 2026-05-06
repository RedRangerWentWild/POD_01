import React from 'react'
import { useNavigate } from 'react-router-dom'

const Kendra = () => {
  const navigate = useNavigate()
  const centers = [
    { name: 'Jan Seva Kendra - Sector 4', distance: '0.4 km', status: 'Open' },
    { name: 'Aadhaar Center - Main Market', distance: '1.2 km', status: 'Open' },
    { name: 'Kiosk Bank - Railway Stn', distance: '2.5 km', status: 'Closing Soon' },
  ]

  return (
    <div className="min-h-screen bg-background px-6 pt-8 pb-20">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="font-display text-2xl font-bold text-primary">Kendra Finder</h1>
      </header>

      <div className="hearth-card p-4 flex items-center gap-3 mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-on-surface/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          type="text" 
          placeholder="Search for nearest Kendra" 
          className="bg-transparent w-full focus:outline-none font-body"
        />
      </div>

      <div className="space-y-4">
        {centers.map((center, i) => (
          <div key={i} className="hearth-card p-6 flex justify-between items-center group active:scale-95 transition-transform">
            <div>
              <h3 className="font-display font-bold text-lg text-primary group-hover:text-primary-container transition-colors">
                {center.name}
              </h3>
              <p className="font-body text-sm text-on-surface/60">{center.distance} away • {center.status}</p>
            </div>
            <button className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-primary-container/10 p-6 rounded-[2rem] border border-primary/5">
        <h4 className="font-display font-bold text-primary mb-2">Need Cash?</h4>
        <p className="font-body text-sm text-on-surface/70 leading-relaxed">
          Visit any Jan Seva Kendra to withdraw cash using your Aadhaar card and fingerprint.
        </p>
      </div>
    </div>
  )
}

export default Kendra
