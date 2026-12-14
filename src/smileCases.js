import { team, treatments } from './dentalContent.js'

// Each image pair uses the same crop, so the divider can move without shifting the smile.
const cases = [
  {
    id: 'aligners',
    treatment: 'aligners',
    title: 'Clear aligners',
    before: 'A small gap between the upper front teeth.',
    after: 'The two front teeth meet at the center of the smile.',
    description: 'The goal was to close the space between the two front teeth while keeping their natural shape and color.',
    duration: '9 months',
    fee: 3600,
    split: 61,
    name: 'Jules M.',
    story: 'I travel for work, so we talked through how I’d manage the trays on the road. I knew what I was signing up for.'
  },
  {
    id: 'shade',
    treatment: 'whitening',
    title: 'Teeth whitening',
    before: 'A warm yellow tint across the upper and lower teeth.',
    after: 'A lighter shade with the same natural tooth edges.',
    description: 'The only change here is the shade. Look at the tips of the front teeth and the color near the gumline.',
    duration: '75 minutes',
    fee: 420,
    split: 50,
    name: 'Alex T.',
    story: 'I brought in an old photo and pointed to the color my teeth used to be. That gave us a starting point I could actually picture.'
  },
  {
    id: 'repair',
    treatment: 'fillings',
    title: 'Chipped tooth repair',
    before: 'A small chip on the corner of an upper front tooth.',
    after: 'A smooth edge that matches the neighboring tooth.',
    description: 'A tooth-colored filling replaces just the missing corner of one front tooth. The rest of the smile stays the same.',
    duration: '1 visit',
    fee: 275,
    split: 66,
    name: 'Riley C.',
    story: 'I kept running my tongue over the little chip while I was on the phone. The first thing I noticed afterward was how smooth it felt.'
  },
  {
    id: 'whitening',
    treatment: 'whitening',
    title: 'Whitening and edge bonding',
    before: 'Warm ivory teeth with a small notch on one front tooth.',
    after: 'Slightly brighter teeth and a smoother edge on the front tooth.',
    description: 'This example combines a lighter shade with a small repair. Compare the edges of the two front teeth as you move the divider.',
    duration: '2 visits over 6 weeks',
    fee: 920,
    split: 50,
    name: 'Morgan S.',
    story: 'We looked at both front teeth together. I liked that one was a little longer, so we left that part alone and just filled in the notch.'
  }
]

export const smileCases = cases.map(item => {
  const treatment = treatments.find(service => service.id === item.treatment)
  return {
    ...item,
    service: treatment,
    clinician: team.find(member => member.id === treatment.clinician).name,
    beforeImage: '/images/results/' + item.id + '-before.jpg',
    afterImage: '/images/results/' + item.id + '-after.jpg'
  }
})

export const featuredCase = smileCases.find(item => item.id === 'whitening')
