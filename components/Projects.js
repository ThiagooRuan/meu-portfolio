export default function Projects() {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Uma plataforma completa de e-commerce com sistema de pagamento integrado.',
      tags: ['React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'Dashboard Analytics',
      description: 'Dashboard interativo para visualização de dados em tempo real.',
      tags: ['Next.js', 'TypeScript', 'Chart.js'],
    },
    {
      title: 'Mobile App Design',
      description: 'Design system completo e protótipo interativo para aplicativo mobile.',
      tags: ['Figma', 'UI/UX', 'Design System'],
    },
  ]

  return (
    <section id="projects" className="py-32 border-t border-gray-200 dark:border-gray-900 bg-white dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6">
        <span className="text-sm uppercase tracking-widest text-gray-500">
          Projetos Selecionados
        </span>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group p-8 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-900 rounded-2xl hover:border-gray-400 dark:hover:border-gray-700 transition-all hover:-translate-y-2 cursor-pointer"
            >
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs bg-gray-200 dark:bg-gray-900 rounded-full text-gray-700 dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}