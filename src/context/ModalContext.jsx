import { createContext, useContext, useState } from 'react'

const ModalContext = createContext()

export function ModalProvider({ children }) {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [prefill, setPrefill]     = useState('')

  function openQuote(msg = '') {
    setPrefill(msg)
    setQuoteOpen(true)
    document.body.style.overflow = 'hidden'
  }
  function closeQuote() {
    setQuoteOpen(false)
    document.body.style.overflow = ''
  }

  return (
    <ModalContext.Provider value={{ quoteOpen, prefill, openQuote, closeQuote }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  return useContext(ModalContext)
}
