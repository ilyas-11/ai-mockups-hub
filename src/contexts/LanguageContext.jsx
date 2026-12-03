import { useEffect, useMemo, useState } from 'react'
import { translate, translateStatus } from '../i18n'
import { LanguageContext } from './language-context'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('ai-hub-language') === 'ar' ? 'ar' : 'en')
  useEffect(() => { document.documentElement.lang = language; document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr' }, [language])
  const changeLanguage = (next) => {
    const value = next === 'ar' ? 'ar' : 'en'
    localStorage.setItem('ai-hub-language', value)
    setLanguage(value)
    document.documentElement.lang = value
    document.documentElement.dir = value === 'ar' ? 'rtl' : 'ltr'
  }
  const context = useMemo(() => ({ language, setLanguage: changeLanguage, t: (key) => translate(language, key), status: (value) => translateStatus(language, value) }), [language])
  return <LanguageContext.Provider value={context}>{children}</LanguageContext.Provider>
}

