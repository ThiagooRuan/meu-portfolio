import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import PersonalProjects from '@/components/PersonalProjects'
import Skills from '@/components/Skills'

export default function Home() {
    return(
        <main className='min-h-screen'>
            <Header />
            <Hero /> 
            <Skills /> 
            <Projects />
            <PersonalProjects/>
            <Contact /> 
        </main>
    )
}