'use client'

import { Mail, Linkedin, Github } from 'lucide-react'

export default function Contact() {
  const socials = [
    { icon: Mail, label: 'Email', href: 'mailto:thiagoruanpereira@hotmail.com', color: 'from-cyan-500 to-blue-600' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/thiago-ruan-pereira-aa31391a5/', color: 'from-blue-600 to-cyan-400' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/ThiagooRuan#', color: 'from-purple-500 to-pink-500' },
  ]

  return (
    <section id="contact" className="py-32 bg-white dark:bg-black/80 transition-colors duration-300 relative overflow-hidden">
      
      {/* Efeito de fundo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
          Entre em Contato
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-14">
          Aberto a oportunidades de colaboração, freelance e novos desafios
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          {socials.map((social, index) => {
            const Icon = social.icon
            return (
              <a
                key={index}
                href={social.href}
                target="_blank"
                className="group bg-gray-50 dark:bg-slate-800 p-4 rounded-xl border border-gray-200 dark:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 flex items-center gap-3"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`p-3 rounded-lg bg-gradient-to-br ${social.color} text-white shadow-lg group-hover:scale-110 transition-all duration-300`}>
                  <Icon size={22} />
                </div>
                <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-cyan-400 transition-colors">
                  {social.label}
                </span>
              </a>
            )
          })}
        </div>

        {/* CTA de ação direta */}
        <div className="mt-10">
          <a
            href="mailto:thiagoruanpereira@hotmail.com"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 shadow-lg hover:brightness-110 hover:shadow-cyan-500/30 transition-all"
          >
            Vamos conversar
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-24 pt-8 border-t border-gray-200 dark:border-slate-800 text-center text-gray-500 dark:text-gray-500 text-sm">
        <p>&copy; 2025 Thiago Ruan Pereira. Todos os direitos reservados.</p>
      </footer>

    </section>
  )
}
