"use client"
import * as Dialog from '@radix-ui/react-dialog'
import { X, Eye, EyeOff, Lock, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'

interface ResetPasswordModalProps {
  isOpen: boolean
  onClose: () => void
  onBackToLogin: () => void
  token?: string // In real app, this would come from email link
}

export default function ResetPasswordModal({ isOpen, onClose, onBackToLogin, token }: ResetPasswordModalProps) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPasswordReset, setIsPasswordReset] = useState(false)
  const [errors, setErrors] = useState<{ newPassword?: string; confirmPassword?: string }>({})
  const { resetPassword } = useAuth()

  const validateForm = () => {
    const newErrors: { newPassword?: string; confirmPassword?: string } = {}
    
    if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    }
    
    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    const success = await resetPassword(newPassword, token)
    
    if (success) {
      setIsPasswordReset(true)
    }
    
    setIsSubmitting(false)
  }

  const handleClose = () => {
    setNewPassword('')
    setConfirmPassword('')
    setShowNewPassword(false)
    setShowConfirmPassword(false)
    setIsPasswordReset(false)
    setErrors({})
    onClose()
  }

  const handleBackToLogin = () => {
    handleClose()
    onBackToLogin()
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
            {!isPasswordReset ? (
              <>
                <Dialog.Title className="text-xl sm:text-2xl font-semibold text-center mb-2">
                  Set new password
                </Dialog.Title>
                
                <p className="text-sm text-gray-600 text-center mb-6">
                  Your new password must be different from previous used passwords.
                </p>

                {/* Password Reset Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      New Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value)
                          setErrors({ ...errors, newPassword: undefined })
                        }}
                        placeholder="Enter new password"
                        className={`w-full px-3 py-2 pl-9 pr-10 border ${
                          errors.newPassword ? 'border-red-500' : 'border-gray-300'
                        } rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition text-sm sm:text-base`}
                        required
                        disabled={isSubmitting}
                      />
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        disabled={isSubmitting}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.newPassword && (
                      <p className="text-red-500 text-xs mt-1">{errors.newPassword}</p>
                    )}
                    <p className="text-gray-500 text-xs mt-1">Must be at least 8 characters</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value)
                          setErrors({ ...errors, confirmPassword: undefined })
                        }}
                        placeholder="Confirm new password"
                        className={`w-full px-3 py-2 pl-9 pr-10 border ${
                          errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                        } rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition text-sm sm:text-base`}
                        required
                        disabled={isSubmitting}
                      />
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isSubmitting}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-teal-500 text-white py-2.5 rounded-lg hover:bg-teal-600 transition font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Resetting...' : 'Reset password'}
                  </button>
                </form>

                <div className="mt-4 text-center">
                  <button
                    onClick={handleBackToLogin}
                    className="text-sm text-teal-600 hover:underline font-medium"
                  >
                    Back to login
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Success State */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  
                  <Dialog.Title className="text-xl sm:text-2xl font-semibold mb-2">
                    Password reset successful
                  </Dialog.Title>
                  
                  <p className="text-sm text-gray-600 mb-6">
                    Your password has been successfully reset.<br />
                    You can now log in with your new password.
                  </p>

                  <button
                    onClick={handleBackToLogin}
                    className="w-full bg-teal-500 text-white py-2.5 rounded-lg hover:bg-teal-600 transition font-medium text-sm sm:text-base"
                  >
                    Back to login
                  </button>
                </div>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}