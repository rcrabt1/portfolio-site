import { motion } from 'framer-motion'

const PARAGRAPHS = [
  "I've always had this nagging need to understand people. Why someone resists a change that would clearly help them. What actually motivates a person when the incentives don't line up. And what's really going on when a product gets built well and no one uses it.",
  "That itch is why I studied Organizational and Industrial Psychology at UNC Charlotte. It's also why, years later, I'm still asking the same questions with a lot more at stake.",
  "I've built products across six industries: energy, aerospace, home services, consumer health, and pharma. I ended up in each one because it had real people stuck in broken experiences and I felt I could bring a new and different perspective. You just saw a few of those stories above.",
  "I'm still convinced there's a better way. And I'll keep working to find it.",
]

export default function About() {
  return (
    <section id="about" className="bg-charcoal">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-6 text-center"
        >
          About Me
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.25 }}
        >
          {PARAGRAPHS.map((paragraph, i) => (
            <p
              key={i}
              className="font-display text-xl sm:text-2xl leading-relaxed text-offwhite/90 mb-6 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
