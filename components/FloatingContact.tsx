'use client'

import { MessageCircle } from 'lucide-react'
import { socialLinks } from '@/lib/constants'

export function FloatingContact() {
  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-3 sm:flex-row sm:gap-2">
      {/* WhatsApp Button */}
      <a
        href={socialLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-accent-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 font-medium text-sm"
        aria-label="Contact via WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">Chat</span>
      </a>

      {/* Telegram Button */}
      <a
        href={socialLinks.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-400 text-gray-100 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 font-medium text-sm"
        aria-label="Contact via Telegram"
        title="Chat with us on Telegram"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline">Telegram</span>
      </a>
    </div>
  )
}
