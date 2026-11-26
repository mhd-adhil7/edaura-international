import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SmoothScrollProvider } from './hooks/useSmoothScroll'
import { ContactModalProvider, useContactModal } from './context/ContactModalContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import './styles/pages.css'
import './styles/editorial.css'
import './styles/inner-pages.css'

const About = lazy(() => import('./pages/About'))
const StudyAbroad = lazy(() => import('./pages/StudyAbroad'))
const Academy = lazy(() => import('./pages/Academy'))
const CreditTransfer = lazy(() => import('./pages/CreditTransfer'))
const EdauraPlus = lazy(() => import('./pages/EdauraPlus'))
const Universities = lazy(() => import('./pages/Universities'))
const Stories = lazy(() => import('./pages/Stories'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ContactRedirect() {
  const { openContactModal } = useContactModal()

  useEffect(() => {
    openContactModal({ source: 'route' })
  }, [openContactModal])

  return <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <ContactModalProvider>
          <Suspense fallback={<div className="page-fallback" aria-hidden="true" />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="study-abroad" element={<StudyAbroad />} />
                <Route path="academy" element={<Academy />} />
                <Route path="credit-transfer" element={<CreditTransfer />} />
                <Route path="edaura-plus" element={<EdauraPlus />} />
                <Route path="universities" element={<Universities />} />
                <Route path="stories" element={<Stories />} />
                <Route path="contact" element={<ContactRedirect />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </ContactModalProvider>
      </SmoothScrollProvider>
    </BrowserRouter>
  )
}
