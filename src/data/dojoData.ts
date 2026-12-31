export interface ProgramItem {
  index: string
  jp: string
  title: string
  summary: string
  level: string
}

export interface DojoLocation {
  index: string
  name: string
  area: string
  schedule: string
  mapUrl: string
}

export interface DojoTenet {
  index: string
  jp: string
  title: string
  description: string
}

export interface Instructor {
  role: string
  name: string
  rank: string
}

export const BRAND = {
  name: 'MYDOJO',
  jpMark: '空手道',
  tagline: 'Discipline in silence. Power in motion.',
  whatsappNumber: '919447991891',
  whatsappMessage: 'Hello, I would like to enquire about Karate classes at MYDOJO.',
}

export const INSTRUCTORS: Instructor[] = [
  {
    role: 'Founder Instructor · MYDOJO',
    name: 'Shijith Rami',
    rank: '5th Dan Black Belt · JKA Kerala Rep & CIA Kerala Rep',
  },
  {
    role: 'Chief Instructor',
    name: 'Manoj Pookkottil',
    rank: '3rd Dan Black Belt · Japan Karate Association (JKA)',
  },
]

export const DOJO_TENETS: DojoTenet[] = [
  {
    index: '01',
    jp: '礼',
    title: 'Respect',
    description:
      'Every session opens and closes in silence — respect for instructors, training partners, and the floor itself.',
  },
  {
    index: '02',
    jp: '忍',
    title: 'Endurance',
    description:
      'Repetition builds composure when the body grows tired. Steady daily practice shapes lasting mental resilience.',
  },
  {
    index: '03',
    jp: '心',
    title: 'Presence',
    description:
      'Clear mind, grounded stance, zero wasted movement. Stillness sharpens awareness and every decisive response.',
  },
]

export const PROGRAMS: ProgramItem[] = [
  {
    index: '01',
    jp: '型',
    title: 'Kata',
    summary:
      'Form carved through repetition. Balance, breath, and razor-sharp geometry refined through stillness.',
    level: 'All Levels',
  },
  {
    index: '02',
    jp: '組手',
    title: 'Kumite',
    summary:
      'Controlled intensity under pressure. Timing, distance, and composure when every split second counts.',
    level: 'Intermediate+',
  },
  {
    index: '03',
    jp: '護身',
    title: 'Self-Defense',
    summary:
      'Instinctive awareness and decisive response built for real-world calm and personal safety.',
    level: 'All Ages',
  },
  {
    index: '04',
    jp: '競技',
    title: 'Sports Karate',
    summary:
      'Precision, speed, and competitive spirit coached to traditional JKA standards for tournaments and grading.',
    level: 'Youth & Adults',
  },
]

export const LINEAGE_PILLARS = [
  {
    value: '06+',
    label: 'Dojos',
    note: 'Active training floors across the region',
  },
  {
    value: 'JKA',
    label: 'Affiliated',
    note: 'Aligned with JKA India standards',
  },
  {
    value: '5TH',
    label: 'Dan Seniority',
    note: 'Led by senior graded instructors',
  },
]

export const DOJO_LOCATIONS: DojoLocation[] = [
  {
    index: '01',
    name: 'Main Dojo',
    area: 'Thrissur Region · See map for directions',
    schedule: 'Sun · 7:00 AM – 11:00 AM  |  Fri · 6:00 PM – 8:30 PM',
    mapUrl: 'https://maps.app.goo.gl/1raVGbVnKQvfic3H7',
  },
  {
    index: '02',
    name: 'Second Dojo',
    area: 'Thrissur Region · See map for directions',
    schedule: 'Mon & Wed · 6:00 PM – 8:30 PM',
    mapUrl: 'https://maps.app.goo.gl/1sYc85BEVHdat6YY9',
  },
  {
    index: '03',
    name: 'Third Dojo',
    area: 'Guruvayur – Chavakkad Belt · 10.5896°N, 76.0117°E',
    schedule: 'Tue & Sat · 6:00 PM – 8:30 PM',
    mapUrl:
      'https://www.google.com/maps/@10.589552,76.0117282,23a,75y,329.11h,109.85t/data=!3m10!1e1!3m8!1sINdut2feTvrr_FrW45VZ1A!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-19.853368717699226%26panoid%3DINdut2feTvrr_FrW45VZ1A%26yaw%3D329.11306754778917!7i16384!8i8192!9m2!1b1!2i24?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    index: '04',
    name: 'Fourth Dojo',
    area: 'Thrissur Region · See map for directions',
    schedule: 'Fri & Sun · 6:00 PM – 8:30 PM',
    mapUrl: 'https://maps.app.goo.gl/2sDYhd2cFHcefb877',
  },
]

export function getWhatsAppUrl(): string {
  const encoded = encodeURIComponent(BRAND.whatsappMessage)
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encoded}`
}
