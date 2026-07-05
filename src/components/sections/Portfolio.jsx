import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const projects = [
  {
    name: 'Field Safety Observation Tool',
    company: 'Duke Energy',
    problem:
      'We had hundreds of thousands of safety observations a year from field supervisors across six states, and no way to learn from any of it at scale. Every form lived and died on paper, so the patterns that could have made crews safer stayed invisible.',
    role: 'I defined the requirements myself, starting with gemba walks alongside field supervisors in each function to understand their actual day to day context, not just their stated needs. From there I worked directly with engineering, safety leadership, and the supervisors themselves to make sure we built exactly what they needed.',
    process:
      "To figure out what the app actually needed to capture, I collected the existing paper forms from every business unit, mapped them side by side, and standardized where it made sense without flattening real differences between functions. For the pilot, I chose field supervisors who were already eager for something new and who other supervisors tended to listen to, a grassroots way of building adoption inside a company that was genuinely risk averse. That adoption challenge turned out to be the biggest obstacle to the product's success, bigger than anything technical.",
    outcome:
      'The tool now equips 4,000 field workers across the six state footprint. Paper checklists became structured digital observations feeding directly into trend reporting, and the company is saving an estimated $4M a year against a $700k investment.',
    reflection:
      'Looking back, I underestimated how hard it would be to ask field supervisors, whose top priority was safety, to trust a new way of doing the very thing that kept people safe. They could see the value, but their preference for the familiar slowed adoption more than I expected. With continued persistence, time earning trust with the field supervisors, and support from our organization\'s leadership, we succeeded in rolling it out across the full enterprise.',
    metrics: ['4,000 field workers equipped', '$4M annual savings', '$700k investment'],
    tech: ['React', 'Supabase', 'Recharts'],
    demoUrl: 'https://observations.ryancrabtree.me',
  },
]

const TABS = [
  { key: 'problem', label: 'Problem' },
  { key: 'role', label: 'Role' },
  { key: 'process', label: 'Process' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'reflection', label: 'Reflection' },
]

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)
  const [activeTab, setActiveTab] = useState(TABS[0].key)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl border border-hairline p-6 sm:p-7"
    >
      <p className="font-body text-xs uppercase tracking-widest text-sage mb-2">
        {project.company}
      </p>
      <h3 className="font-display text-2xl text-charcoal mb-3">{project.name}</h3>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="flex gap-x-1 border-b border-hairline mb-4">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`font-body text-[11px] font-medium uppercase pb-2 border-b-2 whitespace-nowrap transition-colors ${
                    activeTab === tab.key
                      ? 'text-sage border-sage'
                      : 'text-charcoal/40 border-transparent hover:text-charcoal/70'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <p className="font-body text-sm text-charcoal/80 leading-relaxed">
                  {project[activeTab]}
                </p>

                {activeTab === 'outcome' && (
                  <ul className="flex flex-wrap gap-2 mt-4">
                    {project.metrics.map((metric) => (
                      <li
                        key={metric}
                        className="font-body text-xs text-charcoal bg-offwhite border border-hairline rounded-full px-3 py-1"
                      >
                        {metric}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="font-body text-sm text-charcoal/70 leading-relaxed mb-5">
            {project.problem}
          </p>
        )}
      </AnimatePresence>

      <p className="font-body text-xs text-charcoal/50 mt-6 mb-4">{project.tech.join(' · ')}</p>

      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => {
            setExpanded((v) => !v)
            setActiveTab(TABS[0].key)
          }}
          className="font-body text-sm font-medium text-sage hover:opacity-80 transition-opacity"
        >
          {expanded ? 'Show less' : 'Read case study'} →
        </button>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="font-body text-sm font-medium text-sage hover:opacity-80 transition-opacity"
        >
          View live demo →
        </a>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  return (
    <section id="work" className="bg-offwhite">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-3 text-center"
        >
          Selected work
        </motion.p>
        <p className="font-body text-xs text-charcoal/50 text-center mb-12">
          You can click through every project below. They're real, working app demos I built with Claude Code.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
