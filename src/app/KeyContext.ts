import { createContext, useContext } from 'react'

interface KeyContextValue {
  camelotKey: string | null
  onKeyChange: (key: string) => void
}

export const KeyContext = createContext<KeyContextValue>({
  camelotKey: null,
  onKeyChange: () => {},
})

export const useKeyContext = (): KeyContextValue => useContext(KeyContext)
