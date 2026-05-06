import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const Success = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isShared, setIsShared] = React.useState(false)
  const { amount = '1,200', receiver = 'Ramesh K.' } = location.state || {}

  const handleShare = async () => {
    const text = `Payment Successful! Sent ₹${amount} to ${receiver} via AadhaarPay.`
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AadhaarPay Receipt',
          text: text,
          url: window.location.href,
        })
      } catch (err) {
        console.error('Share failed:', err)
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(text)
      setIsShared(true)
      setTimeout(() => setIsShared(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="font-display text-3xl font-bold text-primary mb-2">Payment Successful</h1>
      <p className="font-body text-on-surface/60 mb-8">Securely processed via AadhaarPay</p>

      <div className="hearth-card w-full p-8 mb-12 bg-white relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-background rounded-full"></div>
        <div className="space-y-4">
          <div className="flex justify-between text-sm font-body text-on-surface/50">
            <span>Amount Sent</span>
            <span>Ref TXN-982374921</span>
          </div>
          <div className="font-display text-4xl font-bold text-on-surface">₹{amount}</div>
          <div className="h-px bg-surface-container-low w-full"></div>
          <div className="font-body font-bold text-lg text-primary">To {receiver}</div>
          <p className="text-xs font-body text-on-surface/40 leading-relaxed italic">
            "Rs {amount} debited from a/c **1234 on {new Date().toLocaleDateString()}. Balance Rs 41,380.40"
          </p>
        </div>
      </div>

      <div className="w-full space-y-4">
        <button 
          onClick={() => navigate('/')}
          className="hearth-button-primary w-full py-4"
        >
          Back to Dashboard
        </button>
        <button 
          onClick={handleShare}
          className="w-full py-4 font-body font-semibold text-primary flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          {isShared ? 'Copied to Clipboard!' : 'Share Receipt'}
        </button>
      </div>
      
      <div className="mt-8 flex items-center gap-2 text-on-surface/40 font-body text-sm">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        SMS Confirmation Sent
      </div>
    </div>
  )
}

export default Success
