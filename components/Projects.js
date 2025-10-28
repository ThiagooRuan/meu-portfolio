'use client'

export default function Projects() {
  const projects = [
    {
      title: 'Minerador de Dados de IR',
      description:
        'Automação capaz de processar e extrair mais de 3.4k declarações de IR em menos de 8h, gerando base de dados estruturada para análise.',
      tags: ['Python', 'Regex', 'ETL', 'PostgreSQL'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Concessão de Crédito Automatizada',
      description:
        'Desenvolvimento e manutenção de RPAs para gerenciamento completo de propostas de crédito, reduzindo tempo operacional.',
      tags: ['Prefect', 'PyAutoGUI', 'Postgres'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Integração com API FluidNow',
      description:
        'Criação de automações para abertura e preenchimento de processos em workflows do FluidNow, garantindo eficiência e precisão.',
      tags: ['Python', 'UiPath'],
      color: 'from-purple-500 to-pink-500'
    },
  ]

  return (
    <section id="projects" className="py-20 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">

      {/* Efeito de fundo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
          Projetos Corporativos
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Soluções criadas para otimizar processos com alto impacto real nas operações.
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 rounded-xl`}></div>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-cyan-400 transition-colors relative">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-6 relative">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 relative justify-center md:justify-start">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 rounded-md text-xs border border-gray-300 dark:border-slate-700 hover:border-cyan-400/50 hover:text-cyan-500 hover:scale-110 transition-all duration-300 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
