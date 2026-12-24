import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@/theme/ThemeProvider'
import { useTheme } from '@/theme/useTheme'
import { ThemeMorphButton } from '@/components/ThemeMorphButton'
import { LegalPage } from '@/pages/LegalPage'
import { PrivacyPage } from '@/pages/PrivacyPage'

function ThemedLayout() {
  const { theme } = useTheme()
  const Layout = theme.Layout
  return <Layout />
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<ThemedLayout />} />
          <Route path="/mentions-legales" element={<LegalPage />} />
          <Route path="/confidentialite" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ThemeMorphButton />
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
