import type { ImageMetadata } from 'astro'
import aguilas from '@/assets/clients/aguilas.png'
import diablitos from '@/assets/clients/diablitos.png'
import elAvila from '@/assets/clients/el-avila.png'
import forum from '@/assets/clients/forum.png'
import sambil from '@/assets/clients/sambil.png'
import sanLucas from '@/assets/clients/san-lucas.png'
import tedexis from '@/assets/clients/tedexis.png'
import zonatech from '@/assets/clients/zonatech.png'
import zuum from '@/assets/clients/zuum.png'

export type Client = {
  name: string
  logo: ImageMetadata
  /** Tunes the logo's visual weight; the files have very different padding. */
  scale: number
  industry: { es: string; en: string }
  whatsapp: string
}

const HEALTH = { es: 'Salud', en: 'Healthcare' }
const TECH = { es: 'Tecnología', en: 'Technology' }

export const clients: Client[] = [
  { name: 'Sambil', logo: sambil, scale: 0.9, industry: { es: 'Centro comercial', en: 'Shopping mall' }, whatsapp: '584122890459' },
  { name: 'Clínica El Ávila', logo: elAvila, scale: 2, industry: HEALTH, whatsapp: '584228001694' },
  { name: 'Diablitos', logo: diablitos, scale: 1.3, industry: { es: 'Consumo masivo', en: 'Consumer goods' }, whatsapp: '584122313652' },
  { name: 'Tedexis', logo: tedexis, scale: 1.3, industry: TECH, whatsapp: '584241438866' },
  { name: 'Forum', logo: forum, scale: 1.7, industry: { es: 'Retail', en: 'Retail' }, whatsapp: '584126020095' },
  { name: 'Clínica San Lucas', logo: sanLucas, scale: 2.6, industry: HEALTH, whatsapp: '584146081985' },
  { name: 'Águilas del Zulia', logo: aguilas, scale: 1.3, industry: { es: 'Deportes', en: 'Sports' }, whatsapp: '584162423682' },
  { name: 'ZuumPark', logo: zuum, scale: 2.4, industry: { es: 'Entretenimiento', en: 'Entertainment' }, whatsapp: '584222024000' },
  { name: 'ZonaTech', logo: zonatech, scale: 1.3, industry: TECH, whatsapp: '584220161436' },
]
