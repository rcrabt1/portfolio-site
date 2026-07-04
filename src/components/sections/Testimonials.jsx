import { motion } from 'framer-motion'

const testimonials = [
  {
    quote:
      "Unlike any other manager I've ever worked with, meeting with Ryan felt very intentional and personal. I never felt under-appreciated under his guidance.",
    attribution: 'Designer @ M-Tech',
  },
  {
    quote:
      'Companies looking for a brilliant product leader who leads with empathy, respect, and transparency should look no further than Ryan.',
    attribution: 'Direct manager @ M-Tech',
  },
  {
    quote:
      "Ryan is the 'Chick-fil-A' of Product Owners (everyone loves Chick-fil-A). Always sharp, ready, and addicted to delivering real results, Ryan embodies what anyone looks for in a team member and thought leader.",
    attribution: 'Agile Coach @ Duke Energy',
  },
  {
    quote:
      "Ryan's high EQ and top-tier communication skills enable him to assess team needs within an agile workflow to garner trust, maximize productivity, and guide data-driven strategy.",
    attribution: 'Designer @ M-Tech',
  },
  {
    quote:
      'I am certain Ryan will elevate any product team and be the pivotal piece to your leadership group that makes you question how you ever got on without him.',
    attribution: 'Copywriter @ M-Tech',
  },
  {
    quote:
      'Ryan always makes time to listen to the ideas and concerns of team members. He makes everyone feel important and valued.',
    attribution: 'Copywriter @ M-Tech',
  },
  {
    quote:
      'A skilled product manager with vision and the drive to create products that provide value. Ryan is someone you want on your team.',
    attribution: 'Head of Technology @ Duke Energy',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-charcoal">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-12 text-center"
        >
          What people say
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.attribution + i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="border-l-2 border-sage pl-6 py-1"
            >
              <p className="font-display italic text-base sm:text-lg leading-relaxed text-offwhite mb-4">
                “{t.quote}”
              </p>
              <p className="font-body text-sm text-offwhite/60">{t.attribution}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
