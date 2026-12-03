import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

const instructors = [
  { name: 'Kimmy', role: 'Founder and Lead Instructor', bio: 'The founder behind River House Studio.' },
]

const values = [
  { title: 'Strength', desc: 'Built slowly and properly. Small movements, full control — the kind of strength that holds up outside the studio in your everyday lives.' },
  { title: 'Confidence', desc: 'Every body is a Pilates body. We learn to love our bodies and feel empowered by how they move.' },
  { title: 'Connection', desc: "Intimate classes, same faces, growing within the community that you create — not just a studio, it's a village." },
  { title: 'Presence', desc: 'Time on the mat is time back with yourself — a chance to slow down, tune in, and come back to who you are.' },
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Instructors */}
      <section className="relative pt-32 pb-24 px-6 bg-brown-800 overflow-hidden">
        <img
          src="/founder.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[50%_34%] opacity-45"
        />
        <div className="absolute inset-0 bg-brown-800/55" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">Meet The Founder</p>
            <h2 className="font-sans text-4xl text-brown-50 font-semibold">Your Guide</h2>
          </AnimatedSection>

          <div className="flex justify-center">
            {instructors.map((inst, i) => (
              <AnimatedSection key={inst.name} delay={i * 0.12} className="w-full max-w-sm">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-brown-900/45 backdrop-blur-sm rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-brown-600 flex items-center justify-center">
                    <span className="text-brown-50 font-sans text-3xl font-semibold">{inst.name[0]}</span>
                  </div>
                  <h3 className="font-sans text-xl text-brown-50 mb-1">{inst.name}</h3>
                  <p className="text-brown-300 text-sm font-medium mb-3">{inst.role}</p>
                  <p className="text-brown-200 text-sm leading-relaxed">{inst.bio}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-brown-900">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">Our Philosophy</p>
            <h2 className="font-sans text-4xl text-brown-50 font-semibold">What We Stand For</h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-brown-700 flex items-center justify-center">
                    <span className="text-brown-100 font-sans text-xl font-semibold">{v.title[0]}</span>
                  </div>
                  <h3 className="font-sans text-xl text-brown-50 mb-2">{v.title}</h3>
                  <p className="text-brown-200 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 bg-brown-800">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection className="mb-4">
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-4">Our Story</p>
            <h2 className="font-sans text-4xl md:text-5xl text-brown-50 font-semibold mb-6">The River House Journey</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="text-brown-100 text-lg leading-relaxed text-center space-y-4">
              <p>The River House is a place for you to come to, come back to, and feel at home.</p>
              <p>I&apos;m someone who creates from a place of heart posture. Everything I&apos;ve built started with me wanting something for myself, and wellness became that thing. I literally live, eat and breathe it. So to be able to give that to somebody else and share it with them? Honestly, it feels like purpose.</p>
              <p>When I found Barking Riverside, something in me recognised it straight away. I&apos;m a water baby, so naturally I connect to the water whenever I&apos;m around it. River House: by the water, away from the noise, coming back to your self, your home.</p>
              <p>We opened our doors in summer 2026 as the first Pilates and yoga studio in Barking Riverside, and I&apos;m still honoured to say that. What we&apos;ve created since is so much more than classes. It&apos;s a village. Same faces, new faces, people cheering each other on and holding space for one another.</p>
              <p>So to every single person who has walked through our doors, whether it was once or it&apos;s every week: thank you. Truly. You are River House.</p>
              <p>And a big shout out to my founding members, the ones who have been with me from the very beginning. You believed in this before it was anything, and I&apos;ll never forget that.</p>
              <p>I say all this to say, this was built for community, by the community, on hope, and on faith that the best is still ahead. My wish is that you leave feeling lighter and collectively held.</p>
              <p>You've got this x</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Studio */}
      <section className="py-24 px-6 bg-brown-900">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-brown-300 text-sm font-medium uppercase tracking-[0.2em] mb-3">The Space</p>
            <h2 className="font-sans text-4xl text-brown-50 font-semibold mb-6">Our Studio</h2>
            <div className="bg-brown-800 rounded-3xl p-12 md:p-16">
              <p className="text-brown-100 text-lg leading-relaxed">
                We practise in The Seminar, at The Wilds, Barking Riverside. Warm timber, smooth floors underfoot and full-height glass doors that pull in the light. Somewhere to arrive, breathe out, and be with self — the next 50 minutes are yours.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </motion.div>
  )
}
