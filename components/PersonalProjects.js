'use client'

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Hammer, Construction } from "lucide-react"

export default function ProjectsUnderConstruction() {
  const messages = [
    "Criando interfaces incríveis...",
    "Programando novas ideias...",
    "Polindo cada detalhe...",
    "Quase prontinhos..."
  ]

  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [reverse, setReverse] = useState(false)

  // Efeito de digitação
  useEffect(() => {
    if (index === messages.length) return
    if (subIndex === messages[index].length + 1 && index !== messages.length - 1 && !reverse) {
      setTimeout(() => setReverse(true), 900)
      return
    }
    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex(prev => prev + 1)
      return
    }

    const speed = reverse ? 50 : 120
    const timeout = setTimeout(() => setSubIndex(prev => prev + (reverse ? -1 : 1)), speed)
    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse])

  useEffect(() => {
    setText(messages[index]?.substring(0, subIndex))
    const blinkTimeout = setTimeout(() => setBlink(prev => !prev), 500)
    return () => clearTimeout(blinkTimeout)
  }, [subIndex, index, blink])

  return (
    <section id="personal-projects" className="py-32 bg-white dark:bg-black/80 transition-colors duration-300 relative overflow-hidden">
      
      {/* Efeito de fundo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
          Projetos Pessoais
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Em constante evolução para entregar cada vez mais valor e inovação
        </p>

        {/* Ícone animado */}
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{ duration: .7, repeat: Infinity, repeatType: "reverse" }}
          className="mx-auto mt-10 w-14 h-14 flex items-center justify-center"
        >
          <Construction className="text-gray-700 dark:text-gray-300" size={48} />
        </motion.div>

        {/* Texto digitando */}
        <h3 className="text-xl mt-4 text-gray-700 dark:text-gray-300 h-10 font-medium tracking-wide">
          {text}
          <span className={`${blink ? "opacity-100" : "opacity-0"}`}>|</span>
        </h3>

        {/* Card de construção */}
        <div className="flex justify-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 transition-all duration-500 max-w-xs w-full"
          >
            <div className="flex items-center gap-2">
              <Hammer className="text-cyan-500" size={22} />
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">Construindo...</span>
            </div>

            <div className="w-full bg-gray-200 dark:bg-gray-800 h-3 rounded-full mt-4 overflow-hidden">
              <motion.div
                className="bg-cyan-500 h-full"
                initial={{ width: "0%" }}
                animate={{ width: ["0%", "65%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
