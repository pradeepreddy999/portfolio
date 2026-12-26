import * as React from 'react'

/** Turns the shared `.dark` tokens on or off for the whole web view. */
export function useDocumentTheme(theme: 'light' | 'dark') {
  React.useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])
}
