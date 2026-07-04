import { motion } from 'framer-motion'

const projects = [
  {
    name: 'Field Safety Observation Tool',
    company: 'Duke Energy',
    problem:
      'Field supervisors documented safety observations on paper, so trends across crews were invisible until it was too late.',
    metrics: ['4,000 field workers equipped', '$4M annual savings', '$700k investment'],
    tech: ['React', 'Supabase', 'Recharts'],
    demoUrl: 'https://observations.ryancrabtree.me',
  },
]

export default function Portfolio() {
  return (
    <section id="work" className="bg-offwhite">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-12 text-center"
        >
          Selected work
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-hairline p-7"
            >
              <p className="font-body text-xs uppercase tracking-widest text-sage mb-2">
                {project.company}
              </p>
              <h3 className="font-display text-2xl text-charcoal mb-3">{project.name}</h3>
              <p className="font-body text-sm text-charcoal/70 leading-relaxed mb-5">
                {project.problem}
              </p>

              <ul className="flex flex-wrap gap-2 mb-5">
                {project.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="font-body text-xs text-charcoal bg-offwhite border border-hairline rounded-full px-3 py-1"
                  >
                    {metric}
                  </li>
                ))}
              </ul>

              <p className="font-body text-xs text-charcoal/50 mb-6">
                {project.tech.join(' · ')}
              </p>

              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-body text-sm font-medium text-sage hover:opacity-80 transition-opacity"
              >
                View live demo →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
