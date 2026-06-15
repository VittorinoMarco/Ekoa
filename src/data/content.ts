export interface Service {
  slug: string
  title: string
  shortDescription: string
  description: string
  image: string
  tags?: string[]
  gridClass?: string
}

export interface Feature {
  number: string
  title: string
  description: string
}

export interface QuickService {
  slug: string
  title: string
  image: string
}

export const siteInfo = {
  name: 'EKOA Medical and Beauty',
  tagline: 'Territorio di persone curate',
  description:
    'Clinica specializzata in tricologia, medicina estetica e chirurgia estetica. Un percorso di cura personalizzato per il benessere di capelli, pelle e corpo.',
  instagram: 'https://www.instagram.com/ekoa_medical_and_beauty?igsh=enF4dnBxeGw4M290',
  email: 'info@ekoa.it',
  phone: '+39 000 000 0000',
  address: 'Via Example 12, Milano',
  hours: 'Lun–Ven 9:00–19:00 · Sab 9:00–14:00',
}

export const navLinks = [
  { label: 'SERVIZI', href: '/#servizi' },
  { label: 'COSMETICA', href: '/#cosmetica' },
  { label: 'RECENSIONI', href: '/#recensioni' },
  { label: 'CONTATTI', href: '/contatti' },
]

export const quickServices: QuickService[] = [
  {
    slug: 'tricologia',
    title: 'Programmi di cura',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=120&h=120&fit=crop',
  },
  {
    slug: 'medicina-estetica',
    title: 'Medicina estetica',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=120&h=120&fit=crop',
  },
  {
    slug: 'cosmetologia',
    title: 'Cosmetologia',
    image:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=120&h=120&fit=crop',
  },
]

export const features: Feature[] = [
  {
    number: '01',
    title: 'Team qualificato',
    description:
      'Medici e specialisti con formazione continua in tricologia, dermatologia e medicina estetica.',
  },
  {
    number: '02',
    title: 'Servizio e qualità',
    description:
      'Protocolli personalizzati, tecnologie avanzate e attenzione al dettaglio in ogni trattamento.',
  },
  {
    number: '03',
    title: 'Location comoda',
    description:
      'Ambiente accogliente e riservato, pensato per offrire comfort e tranquillità durante ogni visita.',
  },
  {
    number: '04',
    title: 'Competenze aggiornate',
    description:
      'Approccio basato sulle più recenti evidenze scientifiche in chirurgia e medicina estetica.',
  },
]

export const services: Service[] = [
  {
    slug: 'tricologia',
    title: 'Tricologia',
    shortDescription: 'Diagnosi e trattamenti per capelli e cuoio capelluto.',
    description:
      'Analisi tricologica approfondita, trattamenti rigeneranti e programmi personalizzati per caduta, diradamento e disturbi del cuoio capelluto. Utilizziamo tecnologie diagnostiche e protocolli mirati per restituire salute e vitalità ai capelli.',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop',
    tags: ['diagnostica', 'rigenerazione', 'prevenzione'],
    gridClass: 'md:col-span-2 md:row-span-2',
  },
  {
    slug: 'medicina-estetica',
    title: 'Medicina estetica',
    shortDescription: 'Trattamenti non invasivi per viso e corpo.',
    description:
      'Biorivitalizzazione, filler, botulino e trattamenti laser per migliorare l\'armonia del viso e del corpo con risultati naturali. Ogni percorso inizia con una consulenza personalizzata.',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd122d47a?w=600&h=400&fit=crop',
    tags: ['viso', 'corpo', 'anti-age'],
    gridClass: 'md:col-span-2',
  },
  {
    slug: 'chirurgia-estetica',
    title: 'Chirurgia estetica',
    shortDescription: 'Interventi eseguiti in sicurezza e con cura del dettaglio.',
    description:
      'Consulenze pre-operatorie approfondite e interventi eseguiti in strutture accreditate. Accompagniamo il paziente in ogni fase, dal primo incontro al follow-up post-operatorio.',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=800&fit=crop',
    tags: ['consulenza', 'sicurezza', 'follow-up'],
    gridClass: 'md:row-span-2',
  },
  {
    slug: 'cosmetologia',
    title: 'Cosmetologia',
    shortDescription: 'Trattamenti viso, corpo e cura della pelle.',
    description:
      'Pulizia del viso, peeling, trattamenti idratanti e protocolli anti-age con cosmeceutici di alta qualità. Ideale per chi cerca risultati visibili e un\'esperienza di benessere completa.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop',
    tags: ['viso', 'peeling', 'idratazione'],
    gridClass: '',
  },
  {
    slug: 'trattamenti-corpo',
    title: 'Trattamenti corpo',
    shortDescription: 'Rimodellamento e tonificazione.',
    description:
      'Protocolli per tonificare, drenare e migliorare la texture della pelle. Trattamenti combinati per un approccio olistico al benessere estetico.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop',
    tags: ['tonificazione', 'drenaggio'],
    gridClass: '',
  },
]

export const featuredService = services[0]

export const heroImage =
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&h=1200&fit=crop'

export const reviews = [
  {
    name: 'Giulia M.',
    text: 'Professionalità e attenzione uniche. Il percorso tricologico ha fatto una differenza enorme.',
  },
  {
    name: 'Laura B.',
    text: 'Ambiente elegante e accogliente. Mi sono sentita seguita in ogni fase del trattamento.',
  },
  {
    name: 'Elena R.',
    text: 'Consulenza chiara e risultati naturali. Consigliatissima per medicina estetica.',
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}
