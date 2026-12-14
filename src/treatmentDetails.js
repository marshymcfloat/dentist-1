// The directory supplies shared prices, timing, photos and clinician assignments.
export const treatmentDetails = {
  exam: {
    heading: ['Exam &', 'cleaning'],
    focus: '22%',
    steps: [
      { title: 'Start with your questions', copy: 'Tell Rowan what’s changed since your last visit. If you’d like breaks, agree on a signal before you settle into the chair.' },
      { title: 'Look and clean', copy: 'Rowan checks your gums and cleans around each tooth. The dentist examines your teeth and talks through anything worth a closer look.' },
      { title: 'Review what we found', copy: 'We’ll show you the areas we discussed, go over your routine at home and write down any follow-up visits and fees.' }
    ],
    feeNote: 'This range covers the exam and routine cleaning. If the dentist suggests X-rays or a different type of cleaning, we’ll explain the extra cost first.',
    questions: [
      { question: 'What if it’s been a few years?', answer: 'Start with the date of your last visit if you remember it. Tell us what you’d like to focus on today and we’ll plan the appointment around that.' },
      { question: 'Can you use X-rays from my previous dentist?', answer: 'Ask your previous practice to send your records before your visit. The dentist can review them and explain whether any new images would help.' },
      { question: 'Can I ask for a break during the cleaning?', answer: 'Yes. Raise your hand and Rowan will pause. We can also talk through each step before we begin.' },
      { question: 'What if I need another appointment?', answer: 'We’ll list what we found, the order we suggest and what each visit would cost. You can take the plan home before choosing a date.' }
    ],
    related: ['fillings', 'whitening']
  },
  fillings: {
    heading: ['Tooth-colored', 'fillings'],
    focus: '48%',
    steps: [
      { title: 'See the area together', copy: 'Dr. Park will show you the cavity or chip, explain the repair options and ask how the tooth feels when you bite.' },
      { title: 'Match the shade', copy: 'If you choose a filling, we’ll compare shades with the surrounding enamel. Dr. Park shapes the repair to follow the contours of your tooth.' },
      { title: 'Check the fit', copy: 'You’ll have a chance to close your teeth together and tell us how the repair feels. We’ll review any adjustments and your follow-up plan.' }
    ],
    feeNote: 'The range is for one filling. The size and location of the repair affect the fee. If several teeth need attention, you’ll see each price separately.',
    questions: [
      { question: 'How will you choose the color?', answer: 'Dr. Park compares a set of shades with your tooth in the chair. You can look at the choices in a mirror before deciding.' },
      { question: 'Can I show you an old filling?', answer: 'Yes. Point out which one concerns you and what you’ve noticed. We’ll take a look and talk through the options before scheduling any work.' },
      { question: 'Can we plan several fillings together?', answer: 'We’ll map out the time needed for each repair. You can compare a longer appointment with splitting the work across shorter visits.' },
      { question: 'Who can I talk to about the fit afterward?', answer: 'Call the front desk and mention the tooth Dr. Park worked on. We’ll help arrange a bite check with the team.' }
    ],
    related: ['exam', 'urgent']
  },
  whitening: {
    heading: ['Teeth', 'whitening'],
    focus: '24%',
    steps: [
      { title: 'Pick a starting point', copy: 'Dr. Moreno checks your current shade with you. Bring a photo if it helps you explain how subtle or bright you’d like the change to be.' },
      { title: 'Compare your options', copy: 'We’ll talk about sensitivity and the time you have. Compare an appointment in the studio with a set of custom trays to use at home.' },
      { title: 'Look at the change', copy: 'We’ll compare your shade with the original in similar light and answer questions about the result and any future touch-ups.' }
    ],
    feeNote: 'The price depends on whether you choose an in-studio visit or take-home trays. We’ll list what each option includes before you choose.',
    questions: [
      { question: 'Can I choose a subtle change?', answer: 'Yes. Use the shade guide with Dr. Moreno to point out what looks natural to you. She’ll explain what to expect from each option.' },
      { question: 'Do I need to decide between the studio and trays now?', answer: 'You can decide after we’ve discussed the timing, fees and how each option fits into your routine.' },
      { question: 'What if I’ve had sensitivity before?', answer: 'Tell us what you’ve tried and how it felt. Dr. Moreno will discuss that experience with you before recommending a plan.' },
      { question: 'Can we plan around an event?', answer: 'Share the date when you request a visit. We’ll work backward with you to see which appointments fit and what timing is realistic.' }
    ],
    related: ['exam', 'aligners']
  },
  aligners: {
    heading: ['Clear', 'aligners'],
    focus: '8%',
    steps: [
      { title: 'See your digital scan', copy: 'Point out what you’d like to change. Dr. Ellison will use a scan to show you how your teeth fit together and discuss possible movements.' },
      { title: 'Try your first trays', copy: 'Once you’ve agreed on a plan, we’ll check the fit together. You can practice taking the trays in and out and ask about your daily routine.' },
      { title: 'Check in along the way', copy: 'At each visit we’ll compare your progress with the plan. Toward the end, Dr. Ellison will walk you through the retainer options.' }
    ],
    feeNote: 'This is a range for a course of aligners. Your written estimate lists the trays, check-ins and any separate retainer costs.',
    questions: [
      { question: 'Can I see a preview before I decide?', answer: 'Dr. Ellison can show you the proposed movements on a screen. The preview helps you discuss the plan. Your actual progress is reviewed at each check-in.' },
      { question: 'Does the listed time mean I’ll visit every month?', answer: 'It describes the whole course. The number of visits varies, and you’ll see a proposed check-in schedule before you order the trays.' },
      { question: 'Can I plan around travel or school?', answer: 'Bring your calendar to the planning visit. We can work through tray changes, time away and dates for in-person checks together.' },
      { question: 'Do you see teens as well as adults?', answer: 'Yes. Dr. Ellison works with both. For a teen’s visit, we’ll make time for their questions as well as a parent’s or guardian’s.' }
    ],
    related: ['exam', 'whitening']
  },
  implants: {
    heading: ['Single', 'implants'],
    focus: '2%',
    steps: [
      { title: 'Talk through the gap', copy: 'Dr. Park examines the space and asks what you’d like to change. We’ll compare ways to replace the tooth, including the time and cost of each.' },
      { title: 'Plan each appointment', copy: 'If you choose an implant, we’ll go through the placement visit, the checks that follow and the time set aside for healing.' },
      { title: 'Fit the new tooth', copy: 'When Dr. Park confirms you’re ready, we’ll check the shade and shape of the crown with you, then review the fit and next visit.' }
    ],
    feeNote: 'This estimate is for one replacement tooth. Your plan separates placement and the final crown, and lists any additional imaging or preparation.',
    questions: [
      { question: 'Can I compare an implant with other options?', answer: 'Yes. Ask Dr. Park to show you the alternatives for that space. We’ll compare the appointments, costs and upkeep for each.' },
      { question: 'Why does the plan span several months?', answer: 'The timeline includes time between placement, healing checks and fitting the crown. We’ll show you which dates involve a visit to the practice.' },
      { question: 'What should I bring to the planning visit?', answer: 'If another practice has recent records or images, ask them to share those with us. Bring any questions about the gap or an existing replacement.' },
      { question: 'Can you break the estimate down by visit?', answer: 'Yes. We’ll show you the fees for each stage and the proposed payment dates so you can plan before choosing a start date.' }
    ],
    related: ['fillings', 'exam']
  },
  children: {
    heading: ['Children’s', 'visits'],
    focus: '34%',
    steps: [
      { title: 'Meet the room', copy: 'Your child can sit with you, try the chair and see the little mirror. Dr. Moreno asks what they’re curious about before taking a look.' },
      { title: 'Count teeth together', copy: 'We’ll explain each tool in familiar words and ask before using it. We can pause for a question or a break at any point.' },
      { title: 'Take one idea home', copy: 'We’ll show you what we noticed, practice a brushing tip together and agree on a good time to come back.' }
    ],
    feeNote: 'This range covers a routine child’s visit. We’ll talk with you about the cost of any extra images or treatment before going ahead.',
    questions: [
      { question: 'Can I stay with my child?', answer: 'Yes. You’re welcome beside the chair, and we can start with your child sitting with you while we introduce the room.' },
      { question: 'Can we bring a favorite toy?', answer: 'Of course. A familiar toy or book can join us in the chair. Tell us about any sounds or textures your child would prefer to avoid.' },
      { question: 'What if my child isn’t ready for the exam?', answer: 'We’ll pause and talk with you about what feels manageable. Sometimes the first visit is mostly about meeting the team and seeing the tools.' },
      { question: 'Can siblings come in on the same day?', answer: 'Mention both children when you contact the front desk. We’ll check for appointments close together and give each child their own time.' }
    ],
    related: ['exam', 'aligners']
  },
  urgent: {
    heading: ['Urgent', 'dental care'],
    focus: '16%',
    steps: [
      { title: 'Call the front desk', copy: 'Tell us what happened, when it started and how to reach you. We’ll check the schedule and explain the fee for a focused visit.' },
      { title: 'Focus on the problem', copy: 'Dr. Park will examine the area you’re concerned about and explain what he sees. You can ask about each option and its cost.' },
      { title: 'Agree on the next step', copy: 'We’ll explain what we can do during the visit and what might need another appointment. You’ll leave with the next steps in writing.' }
    ],
    feeNote: 'This range covers the focused assessment. We’ll discuss any imaging or repair separately and explain the cost before you decide.',
    questions: [
      { question: 'Can I get a same-day appointment?', answer: 'We set aside time on weekdays for urgent visits. Availability changes throughout the day, so call the front desk for the next opening.' },
      { question: 'Do I need to be an existing patient?', answer: 'No. When you call, let us know if it’s your first visit. We’ll explain what information to have ready and how to find us.' },
      { question: 'Can I use the online request form?', answer: 'Please call for urgent appointments. The form is a preview and doesn’t reserve a time or send a message to the practice.' },
      { question: 'Will a repair happen at the same visit?', answer: 'That depends on what Dr. Park finds and the time available. We’ll go over the choices and fees with you before arranging any repair.' }
    ],
    related: ['fillings', 'exam']
  }
}
