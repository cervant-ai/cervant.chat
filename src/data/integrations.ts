export type Integration = { name: string; icon: string; /** The logo already spells the name. */ wordmark?: boolean }

const icon = (file: string) => `/integrations/${file}.svg`

export const channels: Integration[] = [
  { name: 'WhatsApp', icon: icon('whatsapp') },
  { name: 'Instagram', icon: icon('instagram') },
  { name: 'Telegram', icon: icon('telegram') },
]

export const tools: Integration[] = [
  { name: 'Google Calendar', icon: icon('google-calendar') },
  { name: 'Shopify', icon: icon('shopify') },
  { name: 'HubSpot', icon: icon('hubspot') },
  { name: 'Google Sheets', icon: icon('google-sheets') },
  { name: 'WooCommerce', icon: icon('woocommerce') },
  { name: 'Calendly', icon: icon('calendly') },
  { name: 'Odoo', icon: icon('odoo'), wordmark: true },
  { name: 'Airtable', icon: icon('airtable') },
  { name: 'WordPress', icon: icon('wordpress') },
  { name: 'Zapier', icon: icon('zapier') },
  { name: 'Make', icon: icon('make') },
  { name: 'n8n', icon: icon('n8n') },
  { name: 'Clau', icon: icon('clau'), wordmark: true },
  { name: 'SPIDI', icon: icon('spidi'), wordmark: true },
  { name: 'Resend', icon: icon('resend'), wordmark: true },
  { name: 'Stellar', icon: icon('stellar'), wordmark: true },
]
