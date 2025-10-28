'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X, Mail, MapPin, Linkedin, ExternalLink, Phone } from 'lucide-react'

export default function CVModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Dados do CV - Thiago Ruan Pereira
  const cvData = {
    nome: "Thiago Ruan Pereira",
    cargo: "Especialista em Automação de Processos | RPA | Python",
    email: "thiagoruanpereira@hotmail.com",
    telefone: "+55 (45) 9 9985-5532",
    localizacao: "Toledo, PR",
    linkedin: "linkedin.com/in/thiago-ruan-pereira-aa31391a5",
    
    resumo: "Profissional especializado em automação de processos utilizando UiPath, Python e SQL, buscando atuar em times de tecnologia para entregar soluções que reduzam esforço operacional, aumentem eficiência e gerem impacto direto no cliente. Foco em melhoria contínua, análise de dados e evolução de sistemas já existentes.",
    
    experiencia: [
      {
        cargo: "Analista de Automação",
        empresa: "Sicredi Progresso PR/SP",
        periodo: "Out 2023 - Até o momento",
        descricao: [
          "Automação de sistemas e rotinas diárias (RPA) utilizando UiPath e Python",
          "Desenvolvimento de Libs Python Internas com integração com API e framework",
          "Suporte técnico para DocuSign, incluindo configurações de acessos",
          "Suporte técnico para Fluid Now, resolução de problemas e otimização de processos",
          "Criação e manutenção de documentação técnica e Process Design Documents (PDD)",
          "Aplicação de metodologias ágeis em projetos de automação e suporte"
        ]
      },
      {
        cargo: "Analista de Sistemas",
        empresa: "Maxicon Sistemas",
        periodo: "Ago 2022 - Out 2023",
        descricao: [
          "Administração e suporte ao ERP Maxys, garantindo integridade e eficiência",
          "Desenvolvimento e manutenção de rotinas utilizando PLSQL e Oracle Forms",
          "Gestão e otimização do banco de dados Oracle",
          "Análise de processos internos para identificar oportunidades de automação",
          "Colaboração com equipes multidisciplinares para implementação de soluções estratégicas"
        ]
      }
    ],
    
    educacao: [
      {
        curso: "Tecnologia em Sistemas para Internet",
        instituicao: "UTFPR - Universidade Tecnológica Federal do Paraná",
        periodo: "2020 - 2025 (em andamento)"
      }
    ],
    
    habilidades: {
      linguagens: ["Python", "JavaScript", "PL/SQL"],
      databases: ["Oracle", "PostgreSQL", "SQL"],
      automacao: ["UiPath (RPA)", "Python (PyAutoGui, Selenium)"],
      metodologias: ["SCRUM", "Kanban"],
      ferramentas: ["Git/Versionamento", "Docker"]
    },
    
    idiomas: [
      { idioma: "Português", nivel: "Nativo" },
      { idioma: "Inglês Técnico", nivel: "Avançado" }
    ],

    projetos: [
      {
        titulo: "Minerador de Informações de Declarações de Imposto de Renda",
        descricao: "Desenvolvimento de minerador de informações usando regex para extração de dados sem custo com licenças externas. Implementação de fluxo completo de ETL, estruturando dados desde cabeçalho até bens, direitos e rendimentos, armazenando em banco de dados para consumo pela equipe de BI. A automação processou 4.340 IRs em aproximadamente 6 horas, gerando ganho significativo de produtividade e precisão na análise."
      }
    ]
  }

  // Garantir que está no cliente
  useEffect(() => {
    setMounted(true)
  }, [])

  // Fechar modal com tecla ESC
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    
    if (isOpen) {
      window.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const modalContent = isOpen ? (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm p-4 animate-fadeIn overflow-y-auto flex items-center justify-center"
      style={{ zIndex: 999999 }}
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="bg-gray-50 dark:bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp custom-scrollbar my-auto border border-gray-200 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header do Modal */}
        <div className="sticky top-0 bg-gray-50/95 dark:bg-slate-800/95 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent">
            Currículo Profissional
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors group"
            title="Fechar (ESC)"
          >
            <X size={20} className="text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" />
          </button>
        </div>

        {/* Conteúdo do CV */}
        <div className="p-8 space-y-8">
          
          {/* Cabeçalho */}
          <div className="text-center space-y-3 pb-6 border-b border-gray-200 dark:border-slate-700">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{cvData.nome}</h1>
            <p className="text-xl bg-gradient-to-r from-gray-900 via-cyan-600 to-blue-600 dark:from-white dark:via-cyan-200 dark:to-cyan-400 bg-clip-text text-transparent font-bold">
              {cvData.cargo}
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400 pt-2">
              <span className="flex items-center gap-1 hover:text-cyan-500 transition-colors">
                <MapPin size={16} />
                {cvData.localizacao}
              </span>
              <a href={`https://${cvData.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a href={`mailto:${cvData.email}`} className="flex items-center gap-1 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors">
                <Mail size={16} />
                {cvData.email}
              </a>
              <span className="flex items-center gap-1 hover:text-cyan-500 transition-colors">
                <Phone size={16} />
                {cvData.telefone}
              </span>
            </div>
          </div>

          {/* Resumo */}
          <div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Resumo Profissional
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{cvData.resumo}</p>
          </div>

          {/* Experiência */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Experiência Profissional
            </h3>
            <div className="space-y-6">
              {cvData.experiencia.map((exp, index) => (
                <div key={index} className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  <h4 className="font-semibold text-lg text-gray-900 dark:text-white">{exp.cargo}</h4>
                  <p className="text-cyan-600 dark:text-cyan-400 font-medium">{exp.empresa}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">{exp.periodo}</p>
                  <ul className="space-y-2">
                    {exp.descricao.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                        <span className="text-cyan-500 mt-1 font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projetos Destacados */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Projetos Corporativos
            </h3>
            <div className="space-y-4">
              {cvData.projetos.map((projeto, index) => (
                <div key={index} className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 p-5 rounded-xl border border-cyan-200 dark:border-cyan-800 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{projeto.titulo}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{projeto.descricao}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Educação */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Formação Acadêmica
            </h3>
            <div className="space-y-4">
              {cvData.educacao.map((edu, index) => (
                <div key={index} className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{edu.curso}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{edu.instituicao}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">{edu.periodo}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Habilidades */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Habilidades Técnicas
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  Linguagens
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cvData.habilidades.linguagens.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-md text-sm font-medium hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Bancos de Dados
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cvData.habilidades.databases.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Automação
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cvData.habilidades.automacao.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-md text-sm font-medium hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                  Metodologias
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cvData.habilidades.metodologias.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-md text-sm font-medium hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="md:col-span-2 bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Ferramentas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cvData.habilidades.ferramentas.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-md text-sm font-medium hover:scale-110 transition-transform cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Idiomas */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
              Idiomas
            </h3>
            <div className="flex flex-wrap gap-4">
              {cvData.idiomas.map((lang, index) => (
                <div key={index} className="bg-white dark:bg-slate-900 px-5 py-3 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
                  <span className="font-semibold text-gray-900 dark:text-white">{lang.idioma}: </span>
                  <span className="text-gray-600 dark:text-gray-400">{lang.nivel}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Estilos de animação e scrollbar customizada */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        /* Scrollbar moderna e customizada */
        .custom-scrollbar::-webkit-scrollbar {
          width: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #06b6d4, #3b82f6);
          border-radius: 10px;
          transition: background 0.3s ease;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #0891b2, #2563eb);
        }
        
        /* Firefox */
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #06b6d4 rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </div>
  ) : null

  return (
    <>
      {/* Botão Preview CV */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl hover:from-cyan-500 hover:to-blue-500 transition-all font-medium flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-cyan-500/20"
      >
        <ExternalLink size={20} />
        Visualizar CV
      </button>

      {/* Modal usando Portal para renderizar no body */}
      {mounted && modalContent && createPortal(modalContent, document.body)}
    </>
  )
}