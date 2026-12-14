<template>
  <main id="main-content" tabindex="-1">
    <TreatmentHeader class="fees-header" :overview="header" />

    <section class="section container estimate" aria-labelledby="estimate-title">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Treatment fees</p>
          <h2 id="estimate-title" class="display">Estimate <em>your share.</em></h2>
        </div>
        <p>Choose a treatment and set your coverage. Paying out of pocket? Use 0%.</p>
      </header>

      <FeeCalculator id="estimate" v-slot="{ treatment }" tabindex="-1" role="group" aria-labelledby="estimate-title">
        <div class="estimate__details">
          <div ref="explanation" class="estimate__note">
            <SiteIcon :name="treatment.icon" />
            <div>
              <h3>{{ treatment.title }} <span><SiteIcon name="clock" />{{ treatment.duration }}</span></h3>
              <p>{{ treatmentDetails[treatment.id].feeNote }}</p>
            </div>
          </div>
          <div class="estimate__actions">
            <RouterLink class="button button--outline" :to="'/treatments/' + treatment.slug" :aria-label="'View details for ' + treatment.title">
              View treatment <SiteIcon name="arrow-right" />
            </RouterLink>
            <TreatmentAction class="button button--primary" :treatment="treatment" />
          </div>
        </div>
      </FeeCalculator>
    </section>

    <section id="consultation" class="section" aria-labelledby="consultation-title">
      <div class="wide-panel consultation" data-reveal>
        <img src="/images/fees/first-visit.jpg" alt="A dentist pointing out a tooth on a demonstration model" width="1254" height="1254" loading="lazy" decoding="async" />
        <div class="consultation__copy">
          <p class="eyebrow">Your first consultation</p>
          <h2 id="consultation-title" class="display">One hour, <em>{{ formatFee(practice.consultFee) }}.</em></h2>
          <p class="section-copy">Bring your questions and take your plan home. We price any treatment you choose separately.</p>
          <ul>
            <li><SiteIcon name="message" />Time to talk through your questions</li>
            <li><SiteIcon name="tooth-check" />An exam of your teeth and gums</li>
            <li><SiteIcon name="receipt" />A written plan with fees for each option</li>
          </ul>
          <RouterLink to="/book?treatment=consultation" class="button button--primary">
            Request a consultation <SiteIcon name="arrow-up-right" />
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="container section payment" aria-labelledby="payment-title">
      <header class="section-heading" data-reveal>
        <div>
          <p class="eyebrow">Payment options</p>
          <h2 id="payment-title" class="display">Ways <em>to pay.</em></h2>
        </div>
      </header>
      <ul>
        <li data-reveal>
          <SiteIcon name="shield" />
          <div>
            <h3>Dental insurance</h3>
            <p>Have your plan details handy when you call. We’ll walk you through the questions to ask your insurer about your visit.</p>
            <a :href="practice.phoneHref"><SiteIcon name="phone" />{{ practice.phone }}</a>
          </div>
        </li>
        <li data-reveal>
          <SiteIcon name="wallet" />
          <div>
            <h3>Paying out of pocket</h3>
            <p>You can pay for each visit as you go. For longer treatments, ask us to break down the cost by appointment.</p>
            <a href="#estimate" @click="showSelfPayFees(false)">See full fees <SiteIcon name="arrow-up" /></a>
          </div>
        </li>
        <li data-reveal>
          <SiteIcon name="calendar-check" />
          <div>
            <h3>Morrowline membership</h3>
            <p>Our monthly membership covers routine visits and gives you {{ practice.memberDiscount }}% off treatment fees. You can preview the discount without insurance.</p>
            <a href="#estimate" @click="showSelfPayFees(true)">See member fees <SiteIcon name="arrow-up" /></a>
          </div>
        </li>
      </ul>
    </section>

    <QuestionsSection :items="questions">
      <template #title>About <em>your fees.</em></template>
    </QuestionsSection>
  </main>
</template>

<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import FeeCalculator from '../components/FeeCalculator.vue'
import SiteIcon from '../components/SiteIcon.vue'
import TreatmentAction from '../components/TreatmentAction.vue'
import TreatmentHeader from '../components/TreatmentHeader.vue'
import QuestionsSection from '../components/sections/QuestionsSection.vue'
import { formatFee, practice } from '../dentalContent.js'
import { insurance, member, selectedId } from '../feeSettings.js'
import { treatmentDetails } from '../treatmentDetails.js'
import { usePageIntro } from '../composables/usePageIntro.js'
import { usePageMeta } from '../composables/usePageMeta.js'

usePageIntro('fees')
usePageMeta(
  'Dental Fees & Insurance in Ballard, Seattle | Morrowline Dental',
  'Compare dental fees, estimate your share with insurance or membership, and see what your first consultation includes at Morrowline Dental.'
)

const header = {
  label: 'Fees',
  heading: ['Fees', '& insurance'],
  description: 'Your first consultation is ' + formatFee(practice.consultFee) + '. Compare treatment costs with or without insurance.',
  image: '/images/fees/header.jpg',
  mobileImage: '/images/fees/header-mobile.jpg',
  width: 2172,
  height: 724,
  insetPortrait: true,
  target: '#estimate',
  action: 'Estimate my cost'
}

function showSelfPayFees(withMembership) {
  insurance.value = 0
  member.value = withMembership
}

const explanation = ref(null)
const animateNote = window.matchMedia('(min-width: 48rem) and (prefers-reduced-motion: no-preference)')
let reveal

watch(selectedId, () => {
  reveal?.revert()
  // On phones the amount already animates directly below the picker.
  if (!animateNote.matches) return
  reveal = gsap.fromTo(explanation.value, { opacity: .5, y: 5 }, {
    opacity: 1, y: 0, duration: .24, ease: 'power2.out', clearProps: 'opacity,transform'
  })
}, { flush: 'post' })

onBeforeUnmount(() => reveal?.kill())

const questions = [
  {
    question: 'Is the amount I see a final quote?',
    answer: 'The estimate uses the fee range and coverage percentage you choose. It can’t check your insurance plan. We’ll give you a written quote after your exam, before you decide on treatment.'
  },
  {
    question: 'Is a cleaning part of the first consultation?',
    answer: 'The ' + formatFee(practice.consultFee) + ' consultation includes an exam, a conversation and a written plan. If you’d like a routine exam and cleaning, choose “Exam & cleaning” when you request a visit.'
  },
  {
    question: 'How do I know if you take my insurance?',
    answer: 'Call us with the name of your insurer and your plan. Ask your insurer to confirm whether your dentist is in network and how much they’ll pay for the treatment on your plan.'
  },
  {
    question: 'How does the membership discount work?',
    answer: 'The calculator takes ' + practice.memberDiscount + '% off the treatment fee before applying the coverage percentage. Set insurance to 0% to see the member price on its own. The monthly membership cost is separate. Ask us which discounts apply to your visit.'
  },
  {
    question: 'What if my treatment plan changes?',
    answer: 'We’ll explain what changed, go over the alternatives and update your written estimate. You can take the revised plan home before deciding what to do next.'
  }
]
</script>
<style scoped>
.fees-header {
  --header-shade: 47%;
}

@media (min-width: 48rem) and (orientation: portrait) {
  .fees-header {
    --header-focus: 80% 32%;
    --header-shade: 32%;
  }
}

@media (min-width: 34rem) and (max-width: 47.99rem) and (orientation: portrait) {
  .fees-header {
    min-height: max(35rem, 86vw);
  }
}

.estimate {
  padding-block-start: clamp(3rem, 5.25vw, 5.5rem);
}

.estimate .section-heading,
.payment .section-heading {
  grid-template-columns: minmax(0, 1fr);
  justify-items: center;
  text-align: center;
  text-wrap: balance;
}

.estimate .eyebrow,
.payment .eyebrow,
.consultation .eyebrow {
  justify-content: center;
}

.estimate__details {
  grid-column: 1 / -1;
  display: grid;
  align-items: center;
  gap: 1rem 2rem;
  margin: .5rem .5rem 0;
  padding-block: 1rem .5rem;
  border-top: 1px solid var(--edge);
}

.estimate__note {
  display: flex;
  gap: .9rem;
}

.estimate__note > .site-icon {
  display: none;
  width: 1.625rem;
  height: 1.625rem;
  color: var(--accent);
}

.estimate__note h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .35rem 1rem;
  font-size: clamp(1.15rem, 1.6vw, 1.375rem);
  letter-spacing: -.025em;
  line-height: 1.25;
}

.estimate__note span {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  color: var(--accent);
  font-size: .875rem;
  letter-spacing: -.01em;
}

.estimate__note span .site-icon {
  width: 1rem;
  height: 1rem;
}

.estimate__note p {
  max-width: 78ch;
  margin-top: .4rem;
  color: var(--muted);
  font-size: .9375rem;
  line-height: 1.5;
}

.estimate__actions {
  display: grid;
  gap: .6rem;
}

.estimate__actions .button,
.consultation .button {
  width: 100%;
}

.consultation {
  display: grid;
  overflow: hidden;
  padding: 0;
  background: var(--soft);
}

.consultation img {
  width: 100%;
  height: auto;
  aspect-ratio: 1.65;
  object-fit: cover;
  object-position: 50% 31%;
}

.consultation__copy {
  width: min(100%, 31rem);
  margin: auto;
  padding: 1.8rem clamp(1rem, 5vw, 2rem);
  text-align: center;
}

.consultation .display,
.consultation .section-copy {
  margin: .9rem auto 0;
  text-wrap: balance;
}

.consultation ul {
  margin-block: 1.35rem 1.6rem;
  text-align: left;
}

.consultation li {
  display: flex;
  align-items: center;
  gap: .85rem;
  padding-block: .8rem;
  border-top: 1px solid var(--edge);
  font-size: clamp(.9375rem, 1.25vw, 1.125rem);
  line-height: 1.4;
}

.consultation li:last-child {
  border-bottom: 1px solid var(--edge);
}

.consultation li .site-icon {
  color: var(--accent);
  width: 1.4rem;
  height: 1.4rem;
}

.payment ul {
  display: grid;
  gap: .6rem 2rem;
}

.payment li {
  display: flex;
  gap: .9rem;
  align-items: start;
  border-top: 1px solid var(--edge);
  padding-top: 1.25rem;
}

.payment li > .site-icon {
  width: 1.625rem;
  height: 1.625rem;
  color: var(--accent);
}

.payment h3 {
  font-size: clamp(1.25rem, 1.85vw, 1.625rem);
  letter-spacing: -.03em;
  line-height: 1.18;
}

.payment li p {
  max-width: 48ch;
  color: var(--muted);
  font-size: clamp(.9375rem, 1.2vw, 1rem);
  margin-top: .65rem;
  text-wrap: pretty;
}

.payment li a {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: .45rem;
  margin-top: .5rem;
  font-size: .9375rem;
  color: var(--accent);
}

.payment li a .site-icon {
  width: 1.05rem;
  height: 1.05rem;
}

.payment li a:hover {
  text-decoration: underline;
  text-underline-offset: .25em;
}

@media (min-width: 36rem) {
  .estimate__actions {
    display: flex;
    flex-wrap: wrap;
  }

  .estimate__actions .button {
    width: fit-content;
  }

  .estimate__note > .site-icon {
    display: block;
  }
}

@media (min-width: 48rem) {
  .estimate .section-heading {
    grid-template-columns: minmax(0, 1fr) minmax(15rem, 24rem);
    justify-items: start;
    text-align: left;
    text-wrap: pretty;
  }

  .estimate .eyebrow,
  .consultation .eyebrow {
    justify-content: start;
  }

  .estimate__details {
    margin-inline: .85rem;
    padding-block: 1.25rem .75rem;
  }

  .consultation {
    grid-template-columns: .95fr 1.05fr;
  }

  .consultation img {
    height: 100%;
    min-height: 0;
    aspect-ratio: auto;
  }

  .consultation__copy {
    width: 100%;
    padding: clamp(2.1rem, 5.1vw, 5.5rem) clamp(1.75rem, 4.7vw, 4.75rem);
    text-align: left;
  }

  .consultation .display,
  .consultation .section-copy {
    margin-inline: 0;
    text-wrap: pretty;
  }

  .consultation .button {
    width: fit-content;
  }

  .payment ul {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .payment li {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1.2rem;
    padding-top: 1.8rem;
  }

  .payment li > .site-icon {
    width: 2.25rem;
    height: 2.25rem;
  }

  .payment li div {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .payment li p {
    flex: 1;
    max-width: 38ch;
    text-wrap: balance;
  }
}

@media (min-width: 60rem) {
  .estimate__details {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
</style>
