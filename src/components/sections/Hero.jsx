import { motion } from 'framer-motion'

const stats = [
  { value: '14+', label: 'Years' },
  { value: '6', label: 'Industries' },
  { value: '12', label: 'PMs led across 5 products' },
  { value: '2', label: 'Agentic experiences built 0 to 1' },
]

export default function Hero() {
  return (
    <section id="top" className="bg-charcoal text-offwhite">
      <div className="max-w-4xl mx-auto px-6 py-28 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-6"
        >
          Senior Director of Product Management · RVO Health
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl"
        >
          Ryan Crabtree
        </motion.h1>

        <div className="w-10 h-px bg-gold mx-auto my-6" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-body text-lg text-offwhite/80 max-w-xl mx-auto mb-10"
        >
          Product leader obsessed with why people really behave the way they
          do.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
        >
          <a
            href="#work"
            className="font-body text-sm font-medium bg-sage text-offwhite px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            View my work →
          </a>
          <a
            href="https://www.linkedin.com/in/ryancrabtreeproduct/"
            target="_blank"
            rel="noreferrer"
            className="font-body text-sm font-medium border border-sage text-sage px-6 py-3 rounded-full hover:bg-sage/10 transition-colors"
          >
            Connect on LinkedIn
          </a>
        </motion.div>

        <motion.a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="inline-block font-body text-xs text-offwhite/50 hover:text-offwhite/80 transition-colors mb-16"
        >
          Download resume (PDF)
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl text-gold">{stat.value}</p>
              <p className="font-body text-xs uppercase tracking-wider text-offwhite/60 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
