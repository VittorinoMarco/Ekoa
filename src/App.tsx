import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { TransitionProvider } from './context/TransitionContext'
import { useLenis } from './hooks/useLenis'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { PageTransition } from './components/layout/PageTransition'
import { HomePage } from './pages/HomePage'
import { ServicePage } from './pages/ServicePage'
import { ContactPage } from './pages/ContactPage'

function AppShell() {
  useLenis()

  return (
    <div className="min-h-screen bg-ekoa-bg">
      <Header />
      <main>
        <Routes>
          <Route element={<PageTransition />}>
            <Route index element={<HomePage />} />
            <Route path="servizi/:slug" element={<ServicePage />} />
            <Route path="contatti" element={<ContactPage />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <TransitionProvider>
        <AppShell />
      </TransitionProvider>
    </BrowserRouter>
  )
}
