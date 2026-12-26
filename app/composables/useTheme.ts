export function useTheme() {
  const isDark = useState<boolean>('theme-is-dark', () => false)

  const syncFromDom = () => {
    if (!import.meta.client) return
    isDark.value = document.documentElement.classList.contains('dark')
  }

  const toggleTheme = () => {
    if (!import.meta.client) return
    const next = !isDark.value
    isDark.value = next
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Ignore storage restrictions
    }
  }

  onMounted(() => {
    syncFromDom()
  })

  return {
    isDark,
    toggleTheme,
  }
}
