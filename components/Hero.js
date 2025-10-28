'use client'

import { ArrowDown } from 'lucide-react'
import Image from "next/image"
import HeroTyping from '@/components/HeroTyping'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      
      {/* Efeitos de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradientes de fundo */}
        <div className="absolute top-0 -left-40 w-96 h-96 bg-cyan-500/20 dark:bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Grid de fundo */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.03]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Conteúdo */}
          <div className="space-y-6 animate-fadeInUp">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Disponível para novos projetos
            </div>

            <h1 className="text-6xl md:text-7xl font-bold">
              <HeroTyping/>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Olá, sou um <span className="font-semibold text-gray-900 dark:text-white">Desenvolvedor</span> com mais de 3 anos de experiência criando 
              soluções com foco em <span className="text-transparent bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text font-semibold">performance</span> e na qualidade do produto.
              Tenho paixão por transformar ideias em produtos funcionais com
              código limpo e propósito real.
            </p>
            
            {/* Tags de tecnologias */}
            <div className="flex flex-wrap gap-3">
              {['Python', 'UiPath', 'JavaScript'].map((tech, index) => (
                <span 
                  key={tech}
                  className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 hover:scale-105 cursor-default"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="flex gap-4 pt-2">
              <a
                href="#projects"
                className="group px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-500 hover:to-blue-500 transition-all font-medium shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/40 hover:scale-105 flex items-center gap-2"
              >
                Ver Projetos
                <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-xl hover:border-cyan-500 dark:hover:border-cyan-400 transition-all font-medium hover:bg-cyan-50 dark:hover:bg-cyan-900/10 hover:scale-105"
              >
                Contato
              </a>
            </div>
          </div>

          {/* Imagem de Perfil com efeitos */}
          <div className="relative animate-fadeInUp flex justify-center md:justify-end" style={{ animationDelay: '200ms' }}>
            {/* Glow effect atrás da imagem */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-3xl opacity-20 dark:opacity-30 animate-pulse max-w-[280px] mx-auto"></div>
            
            {/* Container da imagem */}
            <div className="relative group max-w-[280px]">
              <div className="relative overflow-hidden rounded-2xl border-4 border-gray-200 dark:border-gray-800 hover:border-transparent transition-all duration-500">
                <Image
                  src="/image/minha-foto-1.png"
                  alt="Thiago Ruan Pereira"
                  width={280}
                  height={280}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  priority
                />
                
                {/* Overlay com gradiente no hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Círculos decorativos */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-cyan-500/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos adicionais */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient-rotate {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-gradient-rotate {
          background-size: 200% 200%;
          animation: gradient-rotate 3s ease infinite;
        }

        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        :global(.dark) .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
      `}</style>
    </section>
  )
}