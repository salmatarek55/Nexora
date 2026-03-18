import React from 'react'

export default function NavbarLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full bg-violet-400 opacity-30 blur-sm scale-110" />
        <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-violet-700 to-violet-400 flex items-center justify-center">
          <span className="text-white font-bold text-lg">N</span>
        </div>
      </div>
    </div>
  )
}
