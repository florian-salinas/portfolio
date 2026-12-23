import { ThemeProvider } from '@/theme/ThemeProvider'
import { useTheme } from '@/theme/useTheme'
import { ThemeMorphButton } from '@/components/ThemeMorphButton'

function ThemedLayout() {
  const { theme } = useTheme()
  const Layout = theme.Layout
  return <Layout />
}

function App() {
  return (
    <ThemeProvider>
      <ThemedLayout />
      <ThemeMorphButton />
    </ThemeProvider>
  )
}

export default App
