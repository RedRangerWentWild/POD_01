import React from 'react'
import { useNavigate } from 'react-router-dom'

const ErrorRecovery = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col justify-center">
      <div className="hearth-card p-8 border-t-4 border-red-500">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        
        <h1 className="font-display text-2xl font-bold text-on-surface mb-2">Transaction Failed</h1>
        <p className="font-body text-on-surface/60 mb-8">
          We couldn't process your payment. This is usually due to a poor network connection or incorrect PIN.
        </p>

        <div className="space-y-4">
          <button 
            onClick={() => navigate('/send')}
            className="hearth-button-primary w-full"
          >
            Try Again
          </button>
          <button 
            onClick={() => navigate('/kendra')}
            className="hearth-button-secondary w-full"
          >
            Find Nearest Kendra
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 font-body font-semibold text-primary"
          >
            Go to Home
          </button>
        </div>
      </div>

      <div className="mt-8 p-6 bg-surface-container-low rounded-2xl">
        <h4 className="font-display font-bold text-primary mb-2 text-sm uppercase tracking-wider">Tip</h4>
        <p className="font-body text-sm text-on-surface/70 leading-relaxed">
          If you are in an area with no internet, try the IVR service by calling <span className="font-bold text-primary">*99#</span> from your registered mobile number.
        </p>
      </div>
    </div>
  )
}

export default ErrorRecovery
