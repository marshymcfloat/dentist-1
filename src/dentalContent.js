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
  { id: 'treatments', label: 'Treatments', href: '#' },
  { id: 'results', label: 'Results', href: '#' },
  { id: 'fees', label: 'Fees', href: '#' },
  { id: 'team', label: 'Our team', href: '#' },
  { id: 'questions', label: 'FAQs', href: '#' }
]

export const treatments = [
  {
    id: 'exam', title: 'Exam & cleaning', icon: 'tooth-check', category: 'Preventive care',
    description: 'An exam, a gentle clean, and time to talk through anything you’ve noticed.',
    image: '/images/treatments/exam-and-cleaning.jpg',
    fee: [135, 180], duration: '45–60 min', featured: true
  },
  {
    id: 'fillings', title: 'Tooth-colored fillings', icon: 'tooth-repair',
    description: 'A shade-matched repair for a cavity or a small chip, with the steps explained beforehand.',
    fee: [210, 330], duration: '45–75 min'
  },
  {
    id: 'whitening', title: 'Whitening', icon: 'sparkle', category: 'Cosmetic care',
    description: 'Discuss your shade goals and compare in-studio whitening with custom take-home trays.',
    image: '/images/treatments/whitening.jpg',
    fee: [360, 480], duration: '60–90 min', featured: true
  },
  {
    id: 'aligners', title: 'Clear aligners', icon: 'aligner', category: 'Orthodontics',
    description: 'A digital scan helps us map tooth movement and explain how the trays fit into your routine.',
    image: '/images/treatments/clear-aligners.jpg',
    fee: [2800, 4600], duration: '6–15 months', featured: true
  },
  {
    id: 'implants', title: 'Single implants', icon: 'dental-implant', category: 'Restorative care',
    description: 'A fixed replacement for a missing tooth. We discuss planning, placement, and recovery at your consult.',
    image: '/images/treatments/single-implants.jpg',
    fee: [3600, 4900], duration: '4–7 months', featured: true
  },
  {
    id: 'children', title: 'Children’s visits', icon: 'smile',
    description: 'Short, friendly appointments with room for questions and a look at the tools before we start.',
    fee: [80, 125], duration: '30 min'
  },
  {
    id: 'urgent', title: 'Urgent dental care', icon: 'first-aid',
    description: 'Call the front desk about a broken tooth, a lost filling, or new pain so we can check availability.',
    fee: [110, 165], duration: '30–45 min'
  }
]

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const formatFee = (value) => usd.format(value)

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
  const todayHours = practice.hours.find(({ days }) => days.includes(today.getUTCDay()))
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

  if (open) return { open, message: 'Open until ' + labelTime(todayHours.closes), bookingDays }
  if (todayHours && minutes < todayHours.opens) {
    return { open, message: 'Opens today at ' + labelTime(todayHours.opens), bookingDays }
  }

  const next = bookingDays[0]
  return { open, message: 'Opens ' + next.day + ' at ' + labelTime(next.opens), bookingDays }
}
