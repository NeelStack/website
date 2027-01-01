/**
 * DhruvaOS public launch (January 2027): one place for the offer and the words that several pages share.
 *
 * Prices and the offer date come from the DhruvaOS plans file (services/core/src/app/core/plans.yaml):
 * a 60-day free trial, and the first year at a launch price for anyone who joins until `offerUntil`.
 * Whole rupees, without GST. Change them here and every page follows.
 */

export const DHRUVAOS_LAUNCH = {
  trialDays: 60,
  offerUntil: '31 January 2027',
  offerUntilIso: '2027-01-31',
  onboarding: 'Onboarding of the first businesses starts in the week of 4 January 2027.',
  gst: '18% GST extra',
  /**
   * WhatsApp number for DhruvaOS enquiries, digits only with country code (for example 91XXXXXXXXXX).
   * Leave empty until a real number is assigned: the WhatsApp buttons only appear when it is set.
   */
  whatsapp: '',
  plans: [
    {
      id: 'business',
      name: 'Shops & businesses',
      who: 'Kirana and retail shops, restaurants, suppliers, online stores, construction, clinics, pharmacies and gyms',
      launchMonthly: 299,
      launchYearly: 3588,
      regularMonthly: 499,
      storage: '10 GB of files',
    },
    {
      id: 'school',
      name: 'Schools & coaching',
      who: 'Schools, colleges and coaching centres, with up to 1,000 students',
      launchMonthly: 999,
      launchYearly: 11988,
      regularMonthly: 1999,
      storage: '50 GB of files',
    },
  ],
} as const

export const DHRUVAOS_CONTACT_HREF = '/contact?product=dhruvaos#contact-form'
export const DHRUVAOS_PAGE_HREF = '/products/dhruvaos'

export function formatInr(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`
}

export function dhruvaosWhatsAppHref(message: string): string | null {
  const digits = DHRUVAOS_LAUNCH.whatsapp.replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** Business types that DhruvaOS runs, each with a real screen of the program (sample data). */
export const DHRUVAOS_BUSINESS_TYPES = [
  {
    id: 'school',
    name: 'School',
    image: '/images/dhruvaos/school.webp',
    alt: 'DhruvaOS attendance page of a sample school, class 5 A',
    points: ['Admissions, attendance and marks', 'Fees by UPI without charges', 'Timetable, homework, bus and library'],
  },
  {
    id: 'coaching',
    name: 'Coaching centre',
    image: '/images/dhruvaos/coaching.webp',
    alt: 'DhruvaOS student list of a sample coaching centre by batch',
    points: ['Batches, students in several batches', 'Fees, tests and attendance', 'Recorded courses for sale'],
  },
  {
    id: 'shop',
    name: 'Shop',
    image: '/images/dhruvaos/show-counter.webp',
    alt: 'DhruvaOS sales counter of a sample kirana store',
    points: ['Fast counter with barcode search', 'Stock, credit and cash drawer', 'GST lists and files for Tally'],
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    image: '/images/dhruvaos/restaurant.webp',
    alt: 'DhruvaOS kitchen screen of a sample restaurant with table orders',
    points: ['Tables and kitchen screen', 'Split or shared bills', 'Recipes and daily staff list'],
  },
  {
    id: 'supplier',
    name: 'Supplier & wholesale',
    image: '/images/dhruvaos/supplier.webp',
    alt: 'DhruvaOS orders and bills of a sample trader',
    points: ['Quotations, orders and delivery', 'Credit limits and customer accounts', 'Customers order by their own link'],
  },
  {
    id: 'online_store',
    name: 'Online store',
    image: '/images/dhruvaos/online_store.webp',
    alt: 'DhruvaOS online shop of a sample business',
    points: ['Public shop and basket', 'Discount codes and delivery', 'Online payment'],
  },
  {
    id: 'clinic',
    name: 'Clinic & hospital',
    image: '/images/dhruvaos/clinic.webp',
    alt: 'DhruvaOS appointments calendar of a sample clinic',
    points: ['Appointments, also booked by patients', 'Visits, laboratory and beds', 'One bill with its own pharmacy'],
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    image: '/images/dhruvaos/pharmacy.webp',
    alt: 'DhruvaOS medicine list with stock of a sample medical store',
    points: ['Batches and expiry dates', 'Prescriptions and register', 'Ready list of medicines'],
  },
  {
    id: 'construction',
    name: 'Construction',
    image: '/images/dhruvaos/construction.webp',
    alt: 'DhruvaOS site costs of a sample construction company',
    points: ['Cost and stock for each site', 'Day wages and site diary', 'Bills by measured work'],
  },
] as const

/** What changes for a business, in its own words. */
export const DHRUVAOS_BEFORE_AFTER = [
  { before: 'Registers and Excel sheets', after: 'One app on phone and computer' },
  { before: 'Chasing fees and payments by phone', after: 'UPI fees and automatic reminders' },
  { before: 'GST lists made by hand at month end', after: 'GST lists and Tally files ready' },
  { before: 'A separate website, shop and booking tool', after: 'Your own website, shop and booking page included' },
  { before: 'Notices written one by one', after: 'AI drafts notices, quizzes and descriptions' },
] as const
