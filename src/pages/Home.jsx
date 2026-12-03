import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import { supabase } from '../lib/supabase'
import { BOOKING_URL, FIRST_CLASS_DEAL_URL } from '../lib/booking'

const instructors = [
  { name: 'Kimmy', role: 'Pilates Instructor', bio: 'Leads Pilates Root and Pilates Rise, building strength from the ground up.' },
  { name: 'Natalie', role: 'STOTT-Trained Pilates Instructor', bio: 'Teaches Pilates Rise on Thursdays, with a focus on precise, controlled movement.' },
  { name: 'Shadeyah', role: 'Restorative Yoga Instructor', bio: 'Guides our Restorative Yoga sessions, creating space to slow down and reset.' },
  { name: 'Salima', role: 'Hatha Yoga Instructor', bio: 'Teaches Hatha Yoga, focused on steady, grounding practice.' },
]

const testimonials = [
  { name: 'Smita P.', pronouns: 'she/her', text: 'River House transformed my evenings. I feel stronger, calmer, and more focused than ever.' },
  { name: 'Kit E.', pronouns: 'he/him', text: 'The instructors genuinely care. Every class feels like it was made for me.' },
  { name: 'Lillian J.', pronouns: 'she/her', text: 'I came for the pilates, stayed for the community. This studio is my second home.' },
]

const studioPhotos = [
  { src: '/studio/kimmy.jpg', alt: 'Kimmy adjusting a member during class' },
  { src: '/studio/plank2.jpg', alt: 'A member holding a plank in warm light' },
  { src: '/studio/bridge.jpg', alt: 'A member in a bridge on her mat' },
  { src: '/studio/class.jpg', alt: 'A River House class with Pilates balls' },
  { src: '/studio/legs.jpg', alt: 'Members mid-class with legs raised' },
  { src: '/studio/plank.jpg', alt: 'A member in a plank in purple light' },
]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const defaultClasses = [
  { name: 'Root', level: 'Pilates · Lower body', description: 'Grounding, lower-body Pilates with Kimmy. Glutes, legs and core, built slowly and with control.', time: 'Tuesdays · 7pm' },
  { name: 'Rise', level: 'Pilates · Upper body', description: 'Upper-body and core Pilates with Natalie. Shoulders, arms and posture, so you leave standing taller.', time: 'Thursdays · 7pm' },
  { name: 'Full Body Flow', level: 'Pilates · All levels', description: 'A full-body Sunday class with Kimmy. Strength, mobility and breath to set up your week.', time: 'Sundays · 9:30am' },
  { name: 'Yoga with Salima', level: 'Yoga · Monthly', description: 'A slower, restorative yoga session to close the month. Included for members.', time: 'Last Thursday of the month, after Rise' },
]

export default function Home() {
  const [classes, setClasses] = useState(defaultClasses)
  useEffect(() => {
    supabase.from('classes').select('*').eq('active', true).order('id').then(({ data }) => {
      setClasses(data && data.length ? data : defaultClasses)
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero: the River House film, playing clear and on loop */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-brown-900">
        <video
          src="/studio/hero-ad.mp4"
          poster="/studio/hero-ad.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
        {/* Light fade at the bottom only, so the words stay readable and the film stays clear */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brown-900/85 via-brown-900/30 to-transparent" />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-brown-100 text-base mb-4"
          >
            The River House Studio · Barking Riverside
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            className="text-[52px] md:text-[88px] leading-[0.95] mb-6 text-brown-50"
          >
            Strength. Confidence.
            <br />
            Connection.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-full text-base bg-brown-50 text-brown-900 hover:bg-brown-100 transition-colors duration-300"
            >
              Book a class
            </a>
            <p className="text-brown-100 text-lg">Barking Riverside&apos;s first Pilates &amp; yoga studio.</p>
          </motion.div>
        </div>
      </section>

      {/* Statement */}
      <section className="bg-[#e8ded1] text-[#2b1a12] text-center px-6 py-24 md:py-36">
        <AnimatedSection>
          <p className="photo-cut font-display text-[72px] sm:text-[120px] md:text-[190px] leading-[0.9]">Move with intention.</p>
          <p className="mt-6 text-lg text-[#5b4335] max-w-xl mx-auto">
            Small classes, real community, and a studio that feels like yours.
          </p>
        </AnimatedSection>
      </section>

      {/* Classes */}
      <section className="py-24 px-6 bg-brown-900">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">Move with intention</p>
            <h2 className="font-sans text-4xl md:text-5xl text-brown-50 font-semibold">Our classes</h2>
          </AnimatedSection>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-8"
          >
            {classes.map((c) => (
              <motion.div
                key={c.name}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group bg-brown-800 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-brown-100 bg-brown-700 px-3 py-1 rounded-full">
                  {c.level}
                </span>
                <h3 className="font-sans text-2xl text-brown-50 mt-5 mb-2">{c.name}</h3>
                <p className="text-brown-200 text-sm leading-relaxed mb-4">{c.description}</p>
                <p className="text-brown-200 text-sm font-medium">{c.time}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Inside the studio */}
      <section className="py-24 bg-brown-900">
        <div className="max-w-6xl mx-auto px-6 mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl md:text-6xl text-brown-50">Inside the studio.</h2>
          <p className="text-brown-300 max-w-sm">Warm wood, low light and good people. This is what a River House class feels like.</p>
        </div>
        <div className="photo-strip flex gap-4 overflow-x-auto px-6 pb-2">
          {studioPhotos.map((ph) => (
            <figure key={ph.src} className="flex-none w-[78vw] sm:w-[46vw] md:w-[30vw] aspect-[4/5] rounded-md overflow-hidden m-0">
              <img src={ph.src} alt={ph.alt} loading="lazy" className="w-full h-full object-cover" />
            </figure>
          ))}
        </div>
      </section>

      {/* Instructors */}
      <section className="py-24 px-6 bg-brown-900">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">Meet The Team</p>
            <h2 className="font-sans text-4xl md:text-5xl text-brown-50 font-semibold">Meet Your Instructors</h2>
          </AnimatedSection>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {instructors.map((inst) => (
              <motion.div
                key={inst.name}
                variants={fadeUp}
                className="bg-brown-800 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-brown-700 flex items-center justify-center">
                  <span className="text-brown-100 font-sans text-2xl font-semibold">{inst.name[0]}</span>
                </div>
                <h3 className="font-sans text-xl text-brown-50 mb-1">{inst.name}</h3>
                <p className="text-brown-300 text-sm font-medium mb-3">{inst.role}</p>
                <p className="text-brown-200 text-sm leading-relaxed">{inst.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brown-900">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">Testimonials</p>
            <h2 className="font-sans text-4xl md:text-5xl text-brown-50 font-semibold">Words From Our Community</h2>
          </AnimatedSection>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="bg-brown-800 rounded-2xl p-8 shadow-sm"
              >
                <div className="text-brown-50/15 text-5xl font-sans leading-none mb-4">&ldquo;</div>
                <p className="text-brown-200 leading-relaxed mb-6">{t.text}</p>
                <p className="text-brown-50 font-medium text-sm">{t.name} <span className="text-brown-300 font-normal">({t.pronouns})</span></p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-brown-900 text-center">
        <AnimatedSection>
          <p className="text-brown-50/70 text-sm font-medium uppercase tracking-[0.2em] mb-3">Ready to Join</p>
          <h2 className="font-sans text-4xl md:text-5xl text-brown-50 font-semibold mb-6">Begin Your Journey Today</h2>
          <p className="text-brown-50/80 max-w-lg mx-auto mb-10 leading-relaxed">
            Start with 2 classes for £30. Step into the studio and feel the difference.
          </p>
          <a
            href={FIRST_CLASS_DEAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brown-50 text-brown-900 px-10 py-4 rounded-full text-sm font-medium uppercase tracking-wider hover:opacity-90 transition-opacity duration-300"
          >
            Book Your First Class With Us
          </a>
        </AnimatedSection>
      </section>
    </motion.div>
  )
}
