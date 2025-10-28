'use client'

import { Code2, Cpu, Layout, Server, Wrench } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Automações',
      icon: <Cpu size={24} />,
      skills: ['Python', 'UiPath', 'Selenium', 'PyAutoGUI', 'Web Scraping', 'ETL'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Frontend',
      icon: <Layout size={24} />,
      skills: ['React', 'Next.js', 'TypeScript', 'TailwindCSS'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Backend',
      icon: <Server size={24} />,
      skills: ['Java', 'Python APIs', 'Node Básico'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Ferramentas',
      icon: <Wrench size={24} />,
      skills: ['Git', 'GitHub', 'Docker', 'VS Code'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Boas Práticas',
      icon: <Code2 size={24} />,
      skills: ['Clean Code', 'CI/CD', 'S.O.L.I.D'],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <section id="skills" className="py-20 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      
      {/* Efeito de fundo */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
          Minha Stack
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          O conjunto de tecnologias que utilizo para entregar soluções eficientes e escaláveis.
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="group bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 rounded-xl`}></div>
              
              <div className="flex items-center gap-3 mb-4 relative">
                <div className={`p-3 bg-gradient-to-br ${category.color} rounded-lg text-white shadow-lg group-hover:scale-110 transition-all duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2 relative">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 rounded-md text-sm border border-gray-300 dark:border-slate-700 hover:border-cyan-400/50 hover:text-cyan-500 hover:scale-110 transition-all duration-300 cursor-default"
                  >
                    {skill}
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
