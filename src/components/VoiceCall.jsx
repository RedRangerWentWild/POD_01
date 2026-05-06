import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const VoiceCall = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState('MENU') // MENU, BALANCE, ENTER_AADHAAR, ENTER_AMOUNT, CONFIRM
  const [input, setInput] = useState('')
  const [amount, setAmount] = useState('')
  
  const balance = "₹42,580.40"
  const targetAadhaar = "4444"

  const handleKeyPress = (val) => {
    if (step === 'MENU') {
      if (val === 1 || val === '1') setStep('BALANCE')
      if (val === 2 || val === '2') setStep('ENTER_AADHAAR')
    } else if (step === 'ENTER_AADHAAR') {
      if (val === '*' || val === 'Clear') {
          setInput('')
          return
      }
      if (val === '#' || val === 'Enter') {
        if (input === targetAadhaar) {
          setStep('ENTER_AMOUNT')
          setInput('')
        } else {
          alert('Invalid Aadhaar. Try 4444')
          setInput('')
        }
        return
      }
      const numVal = parseInt(val)
      if (!isNaN(numVal)) {
        const newInput = input + numVal
        setInput(newInput)
        if (newInput === targetAadhaar) {
           setTimeout(() => {
             setStep('ENTER_AMOUNT')
             setInput('')
           }, 500)
        }
      }
    } else if (step === 'ENTER_AMOUNT') {
       if (val === '#' || val === 'Enter') {
         setAmount(input)
         setStep('CONFIRM')
         setInput('')
         return
       }
       const numVal = parseInt(val)
       if (!isNaN(numVal)) {
         setInput(input + numVal)
       }
    } else if (step === 'CONFIRM') {
      if (val === 8 || val === '8') {
        setStep('COMPLETED')
        setTimeout(() => {
          navigate('/success', { state: { amount: amount || '100', receiver: 'Aadhaar User' } })
        }, 1500)
      }
    }
  }

  React.useEffect(() => {
    const handleKeydown = (e) => {
      const key = e.key
      if (key >= '0' && key <= '9') handleKeyPress(parseInt(key))
      if (key === 'Enter') handleKeyPress('#')
      if (key === 'Backspace') setInput(prev => prev.slice(0, -1))
      if (key === '*') handleKeyPress('*')
      if (key === '#') handleKeyPress('#')
    }
    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [step, input, amount])

  const renderPrompt = () => {
    switch (step) {
      case 'MENU':
        return "Press 1 to check balance, 2 to send money..."
      case 'BALANCE':
        return `Your current balance is ${balance}. Press # to return.`
      case 'ENTER_AADHAAR':
        return `Enter recipient's 4-digit Aadhaar number: ${input.padEnd(4, '_')}`
      case 'ENTER_AMOUNT':
        return `Enter amount to pay: ₹${input || '0'} (Press # to continue)`
      case 'CONFIRM':
        return `Paying ₹${amount} to ${targetAadhaar}. Press 8 to confirm payment.`
      case 'COMPLETED':
        return "Payment completed! Redirecting to receipt..."
      default:
        return "Automated Voice Service"
    }
  }

  return (
    <div className="min-h-screen bg-[#154628] text-white flex flex-col items-center justify-between py-20 px-8">
      <div className="text-center w-full">
        <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto relative">
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-12 w-12 ${step === 'COMPLETED' ? 'text-green-400' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {step !== 'MENU' && step !== 'COMPLETED' && (
            <div className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping"></div>
          )}
        </div>
        <h1 className="font-display text-3xl font-bold mb-2">AadhaarPay IVR</h1>
        <p className="font-body text-white/60">Automated Voice Service</p>
      </div>

      <div className="w-full space-y-8">
        <div className="bg-white/10 rounded-3xl p-8 backdrop-blur-md min-h-[120px] flex items-center justify-center text-center shadow-inner">
          <p className="font-body text-xl italic leading-relaxed animate-in fade-in duration-500">
            "{renderPrompt()}"
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-6 max-w-xs mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((num) => (
            <button 
              key={num} 
              onClick={() => {
                if (num === '#' && step === 'BALANCE') setStep('MENU')
                else handleKeyPress(num)
              }}
              className="w-16 h-16 rounded-full bg-white/10 flex flex-col items-center justify-center hover:bg-white/20 active:scale-90 transition-all border border-white/5 shadow-lg"
            >
              <span className="font-display text-2xl font-bold">{num}</span>
              <span className="text-[10px] text-white/40 font-body">
                {num === 2 ? 'ABC' : num === 3 ? 'DEF' : num === 4 ? 'GHI' : num === 5 ? 'JKL' : num === 6 ? 'MNO' : num === 7 ? 'PQRS' : num === 8 ? 'TUV' : num === 9 ? 'WXYZ' : ''}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-2xl active:scale-95 transition-transform ring-4 ring-red-500/20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M5 3a2 2 0 00-2 2v1c0 8.284 6.716 15 15 15h1a2 2 0 002-2v-3.28a1 1 0 00-.684-.948l-4.493-1.498a1 1 0 00-1.21.502l-1.13 2.257a11.042 11.042 0 01-5.516-5.516l2.257-1.13a1 1 0 00.502-1.21L9.184 3.684A1 1 0 008.236 3H5z" />
        </svg>
      </button>
    </div>
  )
}

export default VoiceCall
