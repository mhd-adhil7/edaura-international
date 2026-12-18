export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Study Abroad', to: '/study-abroad' },
  { label: 'Academy', to: '/academy' },
  { label: 'Edaura Plus', to: '/edaura-plus' },
]

export const secondaryLinks = [
  { label: 'Credit Transfer', to: '/credit-transfer', description: 'UG, PG and BTech credit transfer pathways' },
  { label: 'University Associations', to: '/universities', description: '22+ relationships across India' },
  { label: 'Student Stories', to: '/stories', description: 'Student experiences, coming soon' },
]

export const allLinks = [
  ...navLinks,
  { label: 'Credit Transfer', to: '/credit-transfer' },
  { label: 'Universities', to: '/universities' },
  { label: 'Student Stories', to: '/stories' },
]

export const stats = [
  { value: 2023, label: 'Established', note: 'The Edaura group began', plain: true },
  { value: 22, suffix: '+', label: 'University relationships in India', note: 'Across our academic network' },
  { value: 2000, suffix: '+', label: 'Enrolments in 2025–2026', note: 'Students and professionals supported', separator: true },
]

export const brands = [
  {
    name: 'Edaura International',
    category: 'Overseas Education',
    copy: 'Helping students explore international higher education opportunities with considered guidance from first question to first day.',
    cta: 'Explore Study Abroad',
    to: '/study-abroad',
    image: 'campus-quad',
  },
  {
    name: 'Edaura Academy',
    category: 'Flexible Learning',
    copy: 'Flexible academic pathways for working professionals and students balancing study with work and life.',
    cta: 'Explore Academy',
    to: '/academy',
    image: 'student-online',
  },
  {
    name: 'Edaura Plus',
    category: 'Student Assistance',
    copy: 'Essential support beyond the classroom — education loans, forex, travel tickets and insurance guidance.',
    cta: 'Explore Student Support',
    to: '/edaura-plus',
    image: 'travel-plane',
  },
]

export const programs = [
  { name: 'Diploma Courses', copy: 'Focused, practical study built around defined academic outcomes.', image: 'academy-study', imageAlt: 'Study notes beside a laptop' },
  { name: 'Advanced Diploma Courses', copy: 'Deeper specialisation for learners building on prior study.', image: 'academy-professional', imageAlt: 'Professionals studying together with laptops and notes' },
  { name: 'Degree Courses', copy: 'Structured degree routes for learners progressing through higher education.', image: 'students-classroom', imageAlt: 'Students attending a lecture in a modern classroom' },
  { name: 'B.Voc Courses', copy: 'Vocational degree pathways combining applied skills with academic progression.', image: 'students-collaboration', imageAlt: 'Students collaborating around a table with laptops' },
  { name: 'Undergraduate Pathways', copy: 'Entry and progression options at the start of a higher education journey.', image: 'campus-quad', imageAlt: 'Students walking across a campus quadrangle' },
  { name: 'Postgraduate Pathways', copy: 'Advanced study routes for graduates and working professionals.', image: 'campus-library', imageAlt: 'A bright university library with tall bookshelves' },
]

// Home "Edaura Academy" section: the six programme categories grouped into tabs.
export const programTabs = [
  { id: 'diploma', label: 'Diploma Courses', programs: ['Diploma Courses', 'Advanced Diploma Courses'] },
  { id: 'degree', label: 'Degree Courses', programs: ['Degree Courses', 'B.Voc Courses'] },
  { id: 'pathways', label: 'UG & PG Pathways', programs: ['Undergraduate Pathways', 'Postgraduate Pathways'] },
]

// Home "Study abroad" showcase. The four journey steps are the floating image
// cards. Destination countries are not yet approved by Edaura (see
// .qa/CLIENT_CONTENT_REQUIRED.md); once supplied, they can replace these titles.
export const studySteps = [
  {
    title: 'Discover your direction',
    copy: 'Start with your goals, academic background and the kind of experience you want.',
    image: 'travel-backpacker',
  },
  {
    title: 'Shortlist the right fit',
    copy: 'Explore options that align with your profile, priorities and budget.',
    image: 'campus-main',
  },
  {
    title: 'Prepare with clarity',
    copy: 'Build your application with guidance on documents, timelines and next steps.',
    image: 'about-consultation',
  },
  {
    title: 'Plan the move',
    copy: 'Prepare for travel, arrival and the practical details of studying away from home.',
    image: 'travel-departure',
  },
]

// Decorative imagery that extends the drifting showcase columns (no text).
export const showcaseExtras = {
  left: ['students-city', 'campus-quad'],
  right: ['travel-plane', 'students-graduation'],
}

export const services = [
  {
    title: 'Education Loan Support',
    copy: 'Guidance on education finance options and documentation, with support through the lender’s assessment process.',
    icon: 'landmark',
    image: 'assistance-finance',
    imageAlt: 'Education finance documents and a calculator',
  },
  {
    title: 'Forex Assistance',
    copy: 'Help understanding foreign exchange requirements for tuition, living costs and travel.',
    icon: 'banknote',
    image: 'assistance-currency',
    imageAlt: 'International currency notes',
  },
  {
    title: 'Travel Tickets',
    copy: 'Practical support with student travel planning and ticketing for the journey ahead.',
    icon: 'plane',
    image: 'travel-departure',
    imageAlt: 'An airport terminal at sunset',
  },
  {
    title: 'Insurance Assistance',
    copy: 'Guidance on student insurance options so you can prepare for time abroad with confidence.',
    icon: 'shield',
    image: 'assistance-insurance',
    imageAlt: 'Financial paperwork and a calculator',
  },
]

export const testimonials = [
  {
    quote:
      'A verified student story will be published here once it has been approved by the student and the Edaura team.',
    name: 'Student story one',
    detail: 'Programme and university details to be confirmed',
    image: 'student-01',
  },
  {
    quote:
      'This space is reserved for a genuine account of studying abroad with Edaura International.',
    name: 'Student story two',
    detail: 'Programme and university details to be confirmed',
    image: 'student-02',
  },
  {
    quote:
      'Client-approved feedback from an Edaura Academy learner will appear here.',
    name: 'Student story three',
    detail: 'Programme and university details to be confirmed',
    image: 'student-03',
  },
  {
    quote:
      'Approved reflections from an Edaura Plus support recipient will appear here.',
    name: 'Student story four',
    detail: 'Programme and university details to be confirmed',
    image: 'student-04',
  },
]

export const galleryItems = [
  {
    image: 'students-lawn',
    title: 'A place to begin',
    caption: 'Representative student imagery',
    alt: 'Students sitting together on a campus lawn',
  },
  {
    image: 'students-talking',
    title: 'New perspectives',
    caption: 'Representative student imagery',
    alt: 'Students in conversation around a table',
  },
  {
    image: 'travel-backpacker',
    title: 'A wider horizon',
    caption: 'Representative travel imagery',
    alt: 'A traveller with a backpack overlooking a mountain lake',
  },
  {
    image: 'travel-departure',
    title: 'The journey over',
    caption: 'Representative travel imagery',
    alt: 'An airport terminal at sunset',
  },
  {
    image: 'campus-main',
    title: 'Room to grow',
    caption: 'Representative campus imagery',
    alt: 'A university campus building and lawn',
  },
  {
    image: 'students-graduation',
    title: 'The next chapter',
    caption: 'Representative graduation imagery',
    alt: 'Graduates celebrating together',
  },
]

// Confirmed office address. Email, phone and consultation hours are not yet
// confirmed, so they are intentionally not published.
export const officeDetails = {
  name: 'Edaura International',
  addressLines: [
    'Jubilee Junction, Calicut - Palakkad Highway',
    'Perinthalmanna, Malappuram, Kerala',
    'PIN: 679321',
  ],
}

// Verified direct contact channels. Email stays empty until it is confirmed.
export const contactChannels = {
  whatsappNumber: '919567461624',
  whatsappDisplay: '+91 9567461624',
  whatsappUrl: 'https://wa.me/919567461624',
  email: '',
}

// Builds a wa.me link with a pre-filled message. WhatsApp opens the chat with
// the text ready; nothing is sent until the visitor presses Send.
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${contactChannels.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const interestOptions = [
  'Study Abroad',
  'Edaura Academy',
  'Credit Transfer',
  'Edaura Plus',
  'University Associations',
  'General Enquiry',
]
