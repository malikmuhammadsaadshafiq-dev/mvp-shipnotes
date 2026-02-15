'use client'

import { useEffect } from 'react'
import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type?: 'success' | 'error'
  onClose: () => void
}

export function Toast({ message, type = 'success', onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-up',
      'bg-bg-raised border border-border-default',
      type === 'error' ? 'border-l-4 border-l-error' : 'border-l-4 border-l-accent'
    )}>
      {type === 'success' ? (
        <CheckCircle className="w-5 h-5 text-accent" />
      ) : (
        <AlertCircle className="w-5 h-5 text-error" />
      )}
      <span className="text-sm text-text-primary font-medium">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-1 hover:bg-bg-hover rounded interactive"
      >
        <X className="w-4 h-4 text-text-secondary" />
      </button>
    </div>
  )
}