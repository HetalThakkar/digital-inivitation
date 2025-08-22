"use client"
import * as Dialog from '@radix-ui/react-dialog'
import { X, Mail, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'

interface ForgotPasswordModalProps {
  isOpen: boolean
  onClose: () => void
  onBackToLogin: () => void
  onResetPassword?: () => void
}

export default function ForgotPasswordModal({ isOpen, onClose, onBackToLogin, onResetPassword }: ForgotPasswordModalProps) {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const { forgotPassword } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const success = await forgotPassword(email)
    
    if (success) {
      setIsEmailSent(true)
    }
    
    setIsSubmitting(false)
  }

  const handleBackToLogin = () => {
    setEmail('')
    setIsEmailSent(false)
    onBackToLogin()
  }

  const handleClose = () => {
    setEmail('')
    setIsEmailSent(false)
    onClose()
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl w-[91%] sm:w-full max-w-md max-h-[91vh] z-50">
          
          {/* Close button */}
          <Dialog.Close className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 z-10">
            <X className="w-5 h-5" />
          </Dialog.Close>

          {/* Modal Content */}
          <div className="p-6 sm:p-8">
            {!isEmailSent ? (
              <>
                {/* Back to login button */}
                <button
                  onClick={handleBackToLogin}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="text-sm">Back to login</span>
                </button>

                <Dialog.Title className="text-xl sm:text-2xl font-semibold text-center mb-2">
                  Forgot password?
                </Dialog.Title>
                
                <p className="text-sm text-gray-600 text-center mb-6">
                  No worries, we'll send you reset instructions.
                </p>

                {/* Email Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 pl-9 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition text-sm sm:text-base"
                        required
                        disabled={isSubmitting}
                      />
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-500 text-white py-2.5 rounded-lg hover:bg-teal-600 transition font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </form>
              </>
            ) : (
              <>
                {/* Success State */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-teal-600" />
                  </div>
                  
                  <Dialog.Title className="text-xl sm:text-2xl font-semibold mb-2">
                    Check your email
                  </Dialog.Title>
                  
                  <p className="text-sm text-gray-600 mb-6">
                    We sent a password reset link to<br />
                    <span className="font-medium text-gray-800">{email}</span>
                  </p>

                  <button
                    onClick={handleBackToLogin}
                    className="w-full bg-teal-500 text-white py-2.5 rounded-lg hover:bg-teal-600 transition font-medium text-sm sm:text-base"
                  >
                    Back to login
                  </button>

                  <p className="text-xs text-gray-500 mt-4">
                    Didn't receive the email? Check your spam folder or{' '}
                    <button
                      onClick={() => {
                        setIsEmailSent(false)
                        setEmail('')
                      }}
                      className="text-teal-600 hover:underline font-medium"
                    >
                      try another email address
                    </button>
                  </p>

                  {/* Demo link to reset password modal */}
                  {onResetPassword && (
                    <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <p className="text-xs text-purple-800 mb-1 font-semibold">For Testing Only:</p>
                      <button
                        onClick={onResetPassword}
                        className="text-sm text-purple-600 hover:text-purple-700 underline font-medium"
                      >
                        Click here to test Reset Password modal
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}