import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import SendMoney from './components/SendMoney'
import Success from './components/Success'
import Kendra from './components/Kendra'
import VoiceCall from './components/VoiceCall'
import ErrorRecovery from './components/ErrorRecovery'

const PayMerchant = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-white">
      <div className="absolute top-8 left-6">
        <button onClick={() => navigate(-1)} className="text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
      </div>
      <div className="w-64 h-64 border-2 border-white rounded-3xl flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10"></div>
        <div className="w-48 h-1 bg-primary animate-pulse absolute top-1/2 -translate-y-1/2"></div>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      </div>
      <h2 className="font-display text-xl font-bold mt-8">Scan QR to Pay</h2>
      <p className="font-body text-white/50 text-center mt-2 px-12">Point your camera at any merchant QR code to start payment</p>
      
      <div className="mt-12 space-y-4 w-full flex flex-col items-center">
        <button 
          onClick={() => navigate('/send')}
          className="hearth-button-secondary bg-white text-black w-full max-w-xs"
        >
          Enter VPA Manually
        </button>
        <button 
          onClick={() => navigate('/error')}
          className="text-white/40 text-sm font-body"
        >
          Simulate Error
        </button>
      </div>
    </div>
  )
}

function App() {
  const [isListening, setIsListening] = useState(false)

  return (
    <Router>
      <div className="max-w-md mx-auto bg-background min-h-screen relative shadow-2xl overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Dashboard setIsListening={setIsListening} />} />
          <Route path="/send" element={<SendMoney />} />
          <Route path="/pay" element={<PayMerchant />} />
          <Route path="/success" element={<Success />} />
          <Route path="/kendra" element={<Kendra />} />
          <Route path="/call" element={<VoiceCall />} />
          <Route path="/error" element={<ErrorRecovery />} />
        </Routes>

        {/* Global Voice Overlay Component */}
        {isListening && (
          <div className="fixed inset-0 bg-primary/95 z-[100] flex flex-col items-center justify-center p-8 text-center text-white transition-opacity duration-300">
             <div className="mb-12">
               <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
               </div>
               <h2 className="font-display text-3xl font-bold mb-4">Listening...</h2>
               <p className="font-body text-white/60 text-lg italic">"Pay five hundred rupees to Ramesh"</p>
             </div>
             
             <div className="flex gap-4">
               <div className="w-2 h-8 bg-secondary-container rounded-full animate-bounce delay-75"></div>
               <div className="w-2 h-12 bg-secondary-container rounded-full animate-bounce delay-150"></div>
               <div className="w-2 h-16 bg-secondary-container rounded-full animate-bounce delay-300"></div>
               <div className="w-2 h-12 bg-secondary-container rounded-full animate-bounce delay-150"></div>
               <div className="w-2 h-8 bg-secondary-container rounded-full animate-bounce delay-75"></div>
             </div>

             <button 
               onClick={() => setIsListening(false)}
               className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/10"
             >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               </svg>
             </button>
          </div>
        )}

        {/* Global Floating Voice Button (Only on Dashboard) */}
        <Routes>
          <Route path="/" element={
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-4">
              <button 
                onClick={() => setIsListening(true)}
                className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${isListening ? 'bg-secondary-container ring-8 ring-secondary-container/20' : 'bg-primary'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 text-white ${isListening ? 'text-on-surface animate-bounce' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </button>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App
