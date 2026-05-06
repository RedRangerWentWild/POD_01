import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DemoOverlay from './DemoOverlay'

const Dashboard = ({ setIsListening }) => {
  const navigate = useNavigate()
  const [showDemo, setShowDemo] = useState(false)
  const transactions = [
    { id: 1, name: 'Kirana Store', amount: '₹450', date: 'Today, 2:30 PM', type: 'debit' },
    { id: 2, name: 'Suresh Kumar', amount: '₹1,200', date: 'Yesterday', type: 'credit' },
    { id: 3, name: 'Electricity Bill', amount: '₹890', date: '2 days ago', type: 'debit' },
  ]

  return (
    <div className="pb-20">
      <nav className="glass-nav px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="font-display font-bold text-xl text-primary tracking-tight">AadhaarPay</span>
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/kendra')} className="text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-white">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
          </div>
        </div>
      </nav>

      <header className="px-6 pt-8 pb-12 bg-gradient-to-br from-primary to-primary-container text-white rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="relative z-10">
          <p className="font-body text-white/80 text-lg mb-1">Namaste, Aadit</p>
          <h1 className="font-display text-4xl font-bold mb-8">₹42,580.40</h1>
          <div className="flex gap-3">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium transition-colors">
              Add Money
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium transition-colors">
              Passbook
            </button>
          </div>
        </div>
      </header>

      <main className="px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => navigate('/send')} className="hearth-card p-6 flex flex-col items-center text-center active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-secondary-container rounded-2xl flex items-center justify-center mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-on-surface" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="font-body font-semibold text-on-surface">Send Money</span>
          </button>
          <button onClick={() => navigate('/pay')} className="hearth-card p-6 flex flex-col items-center text-center active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-primary-container/10 rounded-2xl flex items-center justify-center mb-3 text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <span className="font-body font-semibold text-on-surface">Pay Merchant</span>
          </button>
          <button onClick={() => navigate('/call')} className="hearth-card p-6 flex flex-col items-center text-center active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-3 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="font-body font-semibold text-on-surface">IVR Call</span>
          </button>
          <button onClick={() => navigate('/kendra')} className="hearth-card p-6 flex flex-col items-center text-center active:scale-95 transition-transform">
            <div className="w-12 h-12 bg-surface-container-high rounded-2xl flex items-center justify-center mb-3 text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <span className="font-body font-semibold text-on-surface">Find Kendra</span>
          </button>
        </div>

        <section className="mt-8 bg-surface-container-low rounded-3xl p-6 relative overflow-hidden group">
          <div className="relative z-10">
            <h2 className="font-display text-xl font-bold text-primary mb-2">Speak to Pay</h2>
            <p className="font-body text-on-surface/70 text-sm mb-4 leading-relaxed">
              Just say "Pay ₹500 to Ramesh" to send money instantly without typing.
            </p>
            <button 
              onClick={() => setIsListening(true)}
              className="hearth-button-primary flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              Try Voice Pay
            </button>
          </div>
        </section>

        {/* Demo Section */}
        <section className="mt-8">
          <button 
            onClick={() => setShowDemo(true)}
            className="w-full bg-surface-container-high p-6 rounded-3xl flex items-center justify-between group active:scale-95 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="font-display font-bold text-on-surface">Watch IVR Demo</h3>
                <p className="font-body text-xs text-on-surface/50">See how voice payments work</p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </section>

        <section className="mt-8">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-display text-xl font-bold text-on-surface">Recent Activity</h2>
            <button className="text-primary font-body font-semibold text-sm">See All</button>
          </div>
          <div className="space-y-3">
            {transactions.map(tx => (
              <div key={tx.id} className="hearth-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.type === 'credit' ? 'bg-green-100 text-green-700' : 'bg-surface-container-high text-on-surface'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tx.type === 'credit' ? "M19 14l-7 7m0 0l-7-7m7 7V3" : "M5 10l7-7m0 0l7 7m-7-7v18"} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body font-bold text-on-surface">{tx.name}</h3>
                    <p className="font-body text-xs text-on-surface/50">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-display font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-on-surface'}`}>
                    {tx.type === 'credit' ? '+' : '-'}{tx.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {showDemo && <DemoOverlay onClose={() => setShowDemo(false)} />}
    </div>
  )
}

export default Dashboard
