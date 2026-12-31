import { en } from './en'
import { es } from './es'

export type Lang = 'es' | 'en'

const dictionaries = { es, en }

export const useText = (lang: Lang) => dictionaries[lang]

/** Spanish lives at the root, English under /en. */
export const localPath = (lang: Lang, path = '/') =>
  lang === 'es' ? path : `/en${path === '/' ? '/' : path}`

export const LOGIN_URL = 'https://admin.cervant.chat/login'
