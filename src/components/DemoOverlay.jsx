import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const DemoOverlay = ({ onClose }) => {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [activeKey, setActiveKey] = useState(null)
  
  const demoSteps = [
    { text: "Welcome to AadhaarPay. Press 2 to send money.", key: 2, delay: 2000 },
    { text: "Please enter recipient's 4-digit Aadhaar number.", key: null, delay: 1500 },
    { text: "Entering: 4", key: 4, delay: 500 },
    { text: "Entering: 44", key: 4, delay: 500 },
    { text: "Entering: 444", key: 4, delay: 500 },
    { text: "Entering: 4444", key: 4, delay: 1000 },
    { text: "Now enter the amount to pay.", key: null, delay: 1500 },
    { text: "Entering amount: ₹1", key: 1, delay: 400 },
    { text: "Entering amount: ₹10", key: 0, delay: 400 },
    { text: "Entering amount: ₹100", key: 0, delay: 400 },
    { text: "Submitting amount...", key: '#', delay: 1000 },
    { text: "Paying ₹100 to 4444. Press 8 to confirm.", key: 8, delay: 2000 },
    { text: "Processing your payment...", key: null, delay: 1500 },
    { text: "Payment Successful! Generating receipt...", key: null, delay: 1000 },
  ]

  useEffect(() => {
    if (step < demoSteps.length) {
      const current = demoSteps[step]
      setActiveKey(current.key)
      
      const timer = setTimeout(() => {
        setStep(step + 1)
      }, current.delay)
      
      return () => clearTimeout(timer)
    } else {
      navigate('/success', { state: { amount: '100', receiver: 'Aadhaar User (Demo)' } })
      onClose()
    }
  }, [step])

  return (
    <div className="fixed inset-0 bg-[#154628]/95 z-[200] flex flex-col items-center justify-between py-20 px-8 backdrop-blur-xl">
      <div className="absolute top-8 right-8">
        <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="text-center">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="inline-block px-4 py-1 bg-secondary-container text-on-surface rounded-full text-xs font-bold uppercase tracking-widest mb-2">
          Demo Mode
        </div>
        <h2 className="text-white font-display text-2xl font-bold">IVR Payment Demo</h2>
      </div>

      <div className="w-full flex-1 flex flex-col items-center justify-center space-y-12">
        {/* Animated Microphone / Voice Wave */}
        <div className="relative">
          <div className="absolute inset-0 bg-secondary-container/20 rounded-full animate-ping scale-150"></div>
          <div className="absolute inset-0 bg-secondary-container/10 rounded-full animate-ping scale-125 delay-75"></div>
          <div className="w-24 h-24 bg-primary-container rounded-full flex items-center justify-center relative z-10 border-4 border-white/10 shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          
          {/* Animated "Speaking" Waves */}
          <div className="absolute top-1/2 left-full ml-4 flex gap-1 -translate-y-1/2">
            {[1, 2, 3, 2, 1].map((h, i) => (
              <div key={i} className={`w-1 bg-secondary-container rounded-full animate-bounce`} style={{ height: `${h * 12}px`, animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>
          <div className="absolute top-1/2 right-full mr-4 flex gap-1 -translate-y-1/2">
            {[1, 2, 3, 2, 1].map((h, i) => (
              <div key={i} className={`w-1 bg-secondary-container rounded-full animate-bounce`} style={{ height: `${h * 12}px`, animationDelay: `${(4-i) * 0.1}s` }}></div>
            ))}
          </div>
        </div>

        {/* Captions Box */}
        <div className="bg-white/10 rounded-[2.5rem] p-10 backdrop-blur-md min-h-[160px] w-full flex items-center justify-center text-center shadow-2xl border border-white/20 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary-container to-transparent opacity-50"></div>
          <p className="font-body text-3xl italic leading-relaxed text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            "{demoSteps[step]?.text}"
          </p>
        </div>
        
        {/* Animated Keypad (Miniaturized) */}
        <div className="grid grid-cols-3 gap-4 opacity-40 scale-90">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((num) => (
            <div 
              key={num} 
              className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-xl font-bold transition-all duration-300 ${activeKey === num ? 'bg-secondary-container text-on-surface scale-125 shadow-[0_0_30px_rgba(253,178,80,0.8)] z-10 opacity-100' : 'bg-white/10 text-white/40'}`}
            >
              {num}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-xs bg-white/5 rounded-full h-1 overflow-hidden">
        <div 
          className="bg-secondary-container h-full transition-all duration-500 ease-linear" 
          style={{ width: `${(step / demoSteps.length) * 100}%` }}
        ></div>
      </div>
    </div>
  )
}

export default DemoOverlay
