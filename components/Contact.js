import { Mail, Linkedin, Github } from 'lucide-react'

export default function Contact() {
  const socials = [
    { icon: Mail, label: 'Email', href: 'mailto:thiagoruanpereira@hotmail.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/thiago-ruan-pereira-aa31391a5/' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/ThiagooRuan#' },
  ]

  return (
    <section id="contact" className="py-32 border-t border-gray-200 dark:border-gray-900 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6 text-center">
        <span className="text-sm uppercase tracking-widest text-gray-500">
          Vamos Trabalhar Juntos
        </span>

        <h2 className="text-5xl font-bold mt-6 mb-8 text-gradient">
          Entre em Contato
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
          Disponível para projetos freelance e oportunidades de colaboração
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                className="flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-900 rounded-xl hover:border-gray-400 dark:hover:border-gray-700 transition-all hover:-translate-y-1 text-gray-900 dark:text-gray-100"
              >
                <Icon size={20} />
                {social.label}
              </a>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-32 pt-8 border-t border-gray-200 dark:border-gray-900 text-center text-gray-600 dark:text-gray-600 text-sm">
        <p>&copy; 2025 Seu Nome. Todos os direitos reservados.</p>
      </footer>
    </section>
  )
}