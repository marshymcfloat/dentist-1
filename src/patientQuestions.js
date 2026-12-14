import { formatFee, practice } from './dentalContent.js'

const consultFee = formatFee(practice.consultFee)

export const questionGroups = [
  {
    title: 'Appointments', icon: 'calendar',
    items: [
      {
        question: 'What should I book if I’m unsure?',
        answer: 'Choose “First consultation” and tell us what you’d like to talk about. We set aside an hour for your questions, an exam and a written plan.',
        link: 'Request a consultation', to: '/book?treatment=consultation'
      },
      {
        question: 'Can I see a particular dentist or hygienist?',
        answer: 'Yes. Open a clinician’s profile and use their visit button. Their name will appear in your notes, and the front desk can check times with you.',
        link: 'Meet our team', to: '/team'
      },
      {
        question: 'How do I change or cancel a visit?',
        answer: 'Call the front desk at ' + practice.phone + ' with your name and appointment date. We can look at other times with you if you need to reschedule.'
      },
      {
        question: 'Can I book on a Saturday?',
        answer: 'Our Saturday hours are ' + practice.hours[1].display + '. Choose a Saturday when it appears in the form, or call us about a date further ahead.',
        link: 'Check opening hours', to: '/contact#hours'
      },
      {
        question: 'Who do I call for an urgent appointment?',
        answer: 'Call ' + practice.phone + ' and tell us what happened. We keep time aside on weekdays for urgent visits and can check the next opening while you’re on the phone.',
        link: 'About urgent visits', to: '/treatments/urgent-dental-care'
      }
    ]
  },
  {
    title: 'First visits', icon: 'user',
    items: [
      {
        question: 'How much does the first visit cost?',
        answer: 'The one-hour consultation costs ' + consultFee + '. It includes a conversation, an exam and a written plan with your options. We price any additional treatment separately.',
        link: 'See the visit plan', to: '/first-visit'
      },
      {
        question: 'Does the first consultation include a cleaning?',
        answer: 'We book cleanings separately. If you’re here for a routine checkup and cleaning, choose “Exam & cleaning” on the request form.',
        link: 'Explore exam and cleaning', to: '/treatments/exam-and-cleaning'
      },
      {
        question: 'What should I bring with me?',
        answer: 'Bring your questions, a list of medications, any recent dental records you have and your insurance details if you use a plan. Call us if you’d like help requesting records from your last dentist.',
        link: 'Use the visit checklist', to: '/first-visit#checklist'
      },
      {
        question: 'What if it’s been years since my last exam?',
        answer: 'Start by telling us what brought you in today. If you feel nervous, we can agree on a pause signal, explain each step and give you time for breaks.'
      }
    ]
  },
  {
    title: 'Treatments', icon: 'tooth',
    items: [
      {
        question: 'How do I compare treatments?',
        answer: 'Use the treatment guide to find visits by concern, compare starting fees and see how long each takes. At your consultation, we’ll go through the choices that fit your situation.',
        link: 'Open the treatment guide', to: '/treatments#treatment-guide'
      },
      {
        question: 'Can I see examples of whitening or aligners?',
        answer: 'You can compare the before and after views in our results gallery. The images illustrate different treatments. Your dentist can talk through what may be possible for you.',
        link: 'Explore results', to: '/results'
      },
      {
        question: 'Do you see children?',
        answer: 'Yes. Dr. Nina Moreno sees children and adults. A child’s visit is shorter and includes time to explore the chair and meet the team.',
        link: 'Plan a child’s visit', to: '/treatments/childrens-visits'
      },
      {
        question: 'Do I have to decide on treatment that day?',
        answer: 'Take the written plan home with you. It lists options, timing and costs so you can think things over and ask more questions before choosing.'
      }
    ]
  },
  {
    title: 'Fees & insurance', icon: 'wallet',
    items: [
      {
        question: 'How do I check my insurance coverage?',
        answer: 'Have your insurer’s name and plan details handy when you call. We can help you identify which services to ask about. Your insurer can confirm network status and how much your plan covers.',
        link: 'Estimate your share', to: '/fees#estimate'
      },
      {
        question: 'Can I come in without insurance?',
        answer: 'Yes. You can pay for each visit yourself. Set insurance to 0% in our fee calculator to compare the full treatment ranges.',
        link: 'Compare treatment fees', to: '/fees'
      },
      {
        question: 'What does membership include?',
        answer: 'The monthly Morrowline membership covers routine visits and offers ' + practice.memberDiscount + '% off treatment fees. Call the front desk for membership pricing and details.'
      },
      {
        question: 'When will I know the full cost?',
        answer: 'We give you a written estimate after your exam. If your plan changes, we’ll explain why and go over the revised fee before you decide.'
      }
    ]
  },
  {
    title: 'At the practice', icon: 'map-pin',
    items: [
      {
        question: 'Where is the practice?',
        answer: 'You’ll find us at ' + practice.address + ' in Ballard, Seattle. Look for the blue Morrowline Dental sign above the wooden front door.',
        link: 'Hours and location', to: '/contact'
      },
      {
        question: 'What are your opening hours?',
        answer: 'We’re open Monday through Friday, ' + practice.hours[0].display + ', and Saturday, ' + practice.hours[1].display + ', Seattle time. We’re closed on Sundays.'
      },
      {
        question: 'Can I see the office before I arrive?',
        answer: 'Our office photos show the front desk, treatment room and the space where you can sit down with your clinician to talk about your plan.',
        link: 'See inside the practice', to: '/team#practice'
      },
      {
        question: 'Can I bring someone with me?',
        answer: 'If you’d like a friend, family member or interpreter to join you, tell the front desk when you book so we can plan space for them.'
      }
    ]
  }
]
