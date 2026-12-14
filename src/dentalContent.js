export const practice = {
  name: 'Morrowline Dental',
  neighborhood: 'Ballard, Seattle',
  address: '48 Daybreak Lane',
  city: 'Seattle, WA',
  phone: '(206) 555-0174',
  phoneHref: 'tel:+12065550174',
  email: 'hello@morrowline.example',
  consultFee: 90,
  memberDiscount: 10,
  hours: [
    { days: [1, 2, 3, 4, 5], label: 'Monday–Friday', display: '8:30 am–5:30 pm', opens: 510, closes: 1050 },
    { days: [6], label: 'Saturday', display: '9 am–1 pm', opens: 540, closes: 780 }
  ]
}

export const navigation = [
  { id: 'treatments', label: 'Treatments', href: '/treatments' },
  { id: 'results', label: 'Results', href: '/results' },
  { id: 'fees', label: 'Fees', href: '/fees' },
  { id: 'team', label: 'Our team', href: '/team' },
  { id: 'first-visit', label: 'First visit', href: '/first-visit' },
  { id: 'questions', label: 'FAQs', href: '/faqs' },
  { id: 'contact', label: 'Contact', href: '/contact' }
]

export const team = [
  {
    id: 'nina', name: 'Dr. Nina Moreno',
    image: '/images/team/nina-moreno.jpg',
    role: 'General & cosmetic dentist',
    focus: 'First visits and smile planning',
    credentials: 'DDS'
  },
  {
    id: 'elias', name: 'Dr. Elias Park',
    image: '/images/team/elias-park.jpg',
    role: 'Restorative dentist',
    focus: 'Implants and tooth repair',
    credentials: 'DMD'
  },
  {
    id: 'amara', name: 'Dr. Amara Ellison',
    image: '/images/team/amara-ellison.jpg',
    role: 'Orthodontist',
    focus: 'Clear aligners for teens and adults',
    credentials: 'DDS, MS'
  },
  {
    id: 'rowan', name: 'Rowan Bell',
    image: '/images/team/rowan-bell.jpg',
    role: 'Dental hygienist',
    focus: 'Preventive care and gentle cleanings',
    credentials: 'RDH'
  }
]

export const treatments = [
  {
    id: 'exam', slug: 'exam-and-cleaning', title: 'Exam & cleaning', icon: 'tooth-check', category: 'Preventive care',
    concern: 'I’m due for a checkup', clinician: 'rowan',
    detail: 'We’ll check your teeth and gums, clean around each tooth and show you any areas that need attention. Bring your questions, even if it’s been a while.',
    description: 'An exam, a gentle clean, and time to talk through anything you’ve noticed.',
    image: '/images/treatments/exam-and-cleaning.jpg',
    fee: [135, 180], duration: '45–60 min', featured: true
  },
  {
    id: 'fillings', slug: 'tooth-colored-fillings', title: 'Tooth-colored fillings', icon: 'tooth-repair',
    concern: 'I have a cavity or a small chip', clinician: 'elias',
    detail: 'We’ll look at the area together and discuss repair options. If a filling is right for you, we’ll match the shade to your tooth and check how your bite feels.',
    image: '/images/treatments/fillings.jpg', category: 'Restorative care',
    description: 'A shade-matched repair for a cavity or a small chip, with the steps explained beforehand.',
    fee: [210, 330], duration: '45–75 min'
  },
  {
    id: 'whitening', slug: 'whitening', title: 'Whitening', icon: 'sparkle', category: 'Cosmetic care',
    concern: 'I’d like a brighter smile', clinician: 'nina',
    detail: 'Bring an idea of the shade you’d like. We’ll compare an in-studio visit with custom trays to use at home and talk through your schedule and any sensitivity.',
    description: 'Discuss your shade goals and compare in-studio whitening with custom take-home trays.',
    image: '/images/treatments/whitening.jpg',
    fee: [360, 480], duration: '60–90 min', featured: true
  },
  {
    id: 'aligners', slug: 'clear-aligners', title: 'Clear aligners', icon: 'aligner', category: 'Orthodontics',
    concern: 'I’d like straighter teeth', clinician: 'amara',
    detail: 'See a digital model of your teeth and the changes we could plan together. We’ll show you how the trays fit and talk through the timing of your check-ins.',
    description: 'A digital scan helps us map tooth movement and explain how the trays fit into your routine.',
    image: '/images/treatments/clear-aligners.jpg',
    fee: [2800, 4600], duration: '6–15 months', featured: true
  },
  {
    id: 'implants', slug: 'single-implants', title: 'Single implants', icon: 'dental-implant', category: 'Restorative care',
    concern: 'I’m missing a tooth', clinician: 'elias',
    detail: 'We’ll review the space left by the missing tooth and compare ways to replace it. If you’re considering an implant, we’ll map out the visits and time between them.',
    description: 'A fixed replacement for a missing tooth. We discuss planning, placement, and recovery at your consult.',
    image: '/images/treatments/single-implants.jpg',
    fee: [3600, 4900], duration: '4–7 months', featured: true
  },
  {
    id: 'children', slug: 'childrens-visits', title: 'Children’s visits', icon: 'smile',
    concern: 'I’m booking for my child', clinician: 'nina',
    detail: 'Your child can explore the chair, meet the team and see the little mirror before we begin. We’ll go at their pace and leave time for your questions.',
    image: '/images/treatments/children.jpg', category: 'Family care',
    description: 'Short, friendly appointments with room for questions and a look at the tools before we start.',
    fee: [80, 125], duration: '30 min'
  },
  {
    id: 'urgent', slug: 'urgent-dental-care', title: 'Urgent dental care', icon: 'first-aid',
    concern: 'I need an urgent appointment', clinician: 'elias',
    detail: 'Call us about a broken tooth, a lost filling or new pain. Tell us what happened and we’ll check the next available appointment with you.',
    image: '/images/treatments/urgent.jpg', category: 'Urgent care',
    description: 'Call the front desk about a broken tooth, a lost filling, or new pain so we can check availability.',
    fee: [110, 165], duration: '30–45 min'
  }
]

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const formatFee = (value) => usd.format(value)

export function priceRange([low, high]) {
  if (low === high) return formatFee(low)
  return formatFee(low) + ' – ' + formatFee(high)
}

const practiceClock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23'
})
const shortDay = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short' })
const dateLabel = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' })
const clockLabel = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' })

export const appointmentTimes = [
  { label: 'Morning', starts: 540 },
  { label: 'Midday', starts: 720 },
  { label: 'Late afternoon', starts: 930 }
]

function labelTime(minutes) {
  return clockLabel.format(minutes * 60_000).replace(':00', '').toLowerCase()
}

export function getPracticeSchedule(now = new Date()) {
  const parts = Object.fromEntries(practiceClock.formatToParts(now).map(({ type, value }) => [type, Number(value)]))
  const today = new Date(Date.UTC(parts.year, parts.month - 1, parts.day))
  const minutes = parts.hour * 60 + parts.minute
  const weekday = today.getUTCDay()
  const todayHours = practice.hours.find(({ days }) => days.includes(weekday))
  const open = Boolean(todayHours && todayHours.opens <= minutes && minutes < todayHours.closes)
  const bookingDays = []

  for (let offset = 1; bookingDays.length < 5; offset += 1) {
    const date = new Date(today)
    date.setUTCDate(today.getUTCDate() + offset)
    const hours = practice.hours.find(({ days }) => days.includes(date.getUTCDay()))
    if (!hours) continue

    bookingDays.push({
      value: date.toISOString().slice(0, 10),
      day: shortDay.format(date),
      number: date.getUTCDate(),
      label: dateLabel.format(date),
      opens: hours.opens,
      times: appointmentTimes.filter(({ starts }) => hours.opens <= starts && starts < hours.closes)
    })
  }

  if (open) return { open, message: 'Open until ' + labelTime(todayHours.closes), bookingDays, weekday }
  if (todayHours && minutes < todayHours.opens) {
    return { open, message: 'Opens today at ' + labelTime(todayHours.opens), bookingDays, weekday }
  }

  const next = bookingDays[0]
  return { open, message: 'Opens ' + next.day + ' at ' + labelTime(next.opens), bookingDays, weekday }
}
