import Nav from './components/Nav'
import Contact from './components/Contact'
import Home from './pages/Home'
import About from './pages/About'
import SayHi from './pages/SayHi'
import ImanageTeams from './pages/ImanageTeams'
import DevSuiteMcp from './pages/DevSuiteMcp'
import useHashRoute from './hooks/useHashRoute'
import useScrollEffects from './hooks/useScrollEffects'

const PROJECT_PAGES = {
  'imanage-teams': ImanageTeams,
  'devsuite-mcp': DevSuiteMcp,
}

const PAGES = {
  about: About,
  'say-hi': SayHi,
}

export default function App() {
  const route = useHashRoute()
  const Page = route.page === 'project' ? PROJECT_PAGES[route.slug] : PAGES[route.page] || null

  // Re-run reveal/scroll effects whenever the page changes
  useScrollEffects(Page ? route.key : 'home')

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Nav page={route.page} />
      {Page ? <Page /> : <Home />}
      <Contact />
    </>
  )
}
