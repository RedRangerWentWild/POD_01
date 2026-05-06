import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SendMoney = () => {
  const navigate = useNavigate()
  const [amount, setAmount] = useState('')
  const [receiver, setReceiver] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    if (amount && receiver) {
      navigate('/success', { state: { amount, receiver } })
    }
  }

  return (
    <div className="min-h-screen bg-background px-6 pt-8">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="text-primary">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="font-display text-2xl font-bold text-primary">Send Money</h1>
      </header>

      <form onSubmit={handleSend} className="space-y-6">
        <div className="hearth-card p-6">
          <label className="block font-body font-semibold text-on-surface/60 text-sm mb-2">Recipient</label>
          <input 
            type="text" 
            placeholder="Name, Phone or VPA" 
            className="w-full bg-surface-container-high p-4 rounded-xl font-body text-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            required
          />
        </div>

        <div className="hearth-card p-6">
          <label className="block font-body font-semibold text-on-surface/60 text-sm mb-2">Amount</label>
          <div className="flex items-center gap-2">
            <span className="font-display text-3xl font-bold text-primary">₹</span>
            <input 
              type="number" 
              placeholder="0.00" 
              className="w-full bg-transparent p-2 font-display text-4xl font-bold text-on-surface focus:outline-none"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="pt-4">
          <button type="submit" className="hearth-button-primary w-full py-4 text-lg">
            Confirm Payment
          </button>
        </div>
      </form>

      <div className="mt-8">
        <h3 className="font-body font-bold text-on-surface mb-4">Recent Recipients</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {['Ramesh K.', 'Suresh M.', 'Priya S.', 'Anjali R.'].map((name, i) => (
            <button 
              key={i} 
              onClick={() => setReceiver(name)}
              className="flex-shrink-0 flex flex-col items-center gap-2"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container-high border-2 border-white flex items-center justify-center font-display font-bold text-primary">
                {name[0]}
              </div>
              <span className="font-body text-xs text-on-surface/70">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SendMoney
