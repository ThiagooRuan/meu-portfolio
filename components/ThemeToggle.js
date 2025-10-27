'use client'

import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark')
  const [mounted, setMounted] = useState(false)

  // Carrega tema ao montar
  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') || 'dark'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  // Alterna tema
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  // Loading state (evita flash)
  if (!mounted) {
    return (
      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-900 rounded-lg animate-pulse" />
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 hover:scale-110 transition-all duration-300"
      aria-label="Alternar tema"
    >
      {/* Ícone de Sol (Light Mode) */}
      <Sun
        className={`w-5 h-5 text-yellow-500 transition-all duration-300 ${
          theme === 'dark' 
            ? 'rotate-0 scale-100 opacity-100' 
            : 'rotate-90 scale-0 opacity-0'
        } absolute inset-0 m-auto`}
      />
      
      {/* Ícone de Lua (Dark Mode) */}
      <Moon
        className={`w-5 h-5 text-blue-500 transition-all duration-300 ${
          theme === 'light' 
            ? 'rotate-0 scale-100 opacity-100' 
            : '-rotate-90 scale-0 opacity-0'
        } absolute inset-0 m-auto`}
      />
      
      {/* Espaço reservado para manter o tamanho */}
      <div className="w-5 h-5 opacity-0" />
    </button>
  )
}