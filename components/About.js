export default function About() {
  const skills = [
    { title: 'Frontend', desc: 'React, Next.js, TypeScript' },
    { title: 'Backend', desc: 'Node.js, Python, APIs' },
    { title: 'Design', desc: 'Figma, UI/UX, Prototipagem' },
    { title: 'Ferramentas', desc: 'Git, Docker, CI/CD' },
  ]

  return (
    <section id="about" className="py-32 border-t border-gray-200 dark:border-gray-900 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6">
        <span className="text-sm uppercase tracking-widest text-gray-500">
          About Me
        </span>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Texto */}
          <div>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Olá, sou um Desenvolvedor/Designer que ama a ideia de criar e tem 
              feito isso profissionalmente por mais de 3 anos, baseado no Brasil.<br/><br/>
              Sou apaixonado por criar experiências digitais únicas e funcionais. 
              Com uma combinação de design e desenvolvimento, transformo ideias em 
              realidade através de código limpo e interfaces intuitivas.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.title}
                className="p-6 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-900 rounded-xl hover:border-gray-400 dark:hover:border-gray-700 transition-all hover:-translate-y-1"
              >
                <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">{skill.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-600">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}