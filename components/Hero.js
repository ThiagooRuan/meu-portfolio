import { ArrowDown } from 'lucide-react'
import Image from "next/image"; 
import HeroTyping from '@/components/HeroTyping'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Conteúdo */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold">
              <HeroTyping />
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Python | UiPath | Javascript
            </p>
            <div className="flex gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors font-medium"
              >
                Ver Projetos
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:border-gray-500 dark:hover:border-gray-500 transition-colors font-medium"
              >
                Contato
              </a>
            </div>
          </div>

          {/* Imagem de Perfil */}
          <div className="relative">
            <div className="flex items-center justify-center overflow-hidden">
                <Image
                src="/image/minha-foto-1.png"
                alt="Foto"
                width={350}
                height={150}
                className="object-cover rounded-2xl filter grayscale hover:grayscale-0 transition duration-500"
                />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-gray-400 dark:text-gray-600" />
        </div>
      </div>
    </section>
  )
}