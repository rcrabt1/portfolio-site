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
    metrics: ['4,000 field workers equipped', '$4M annual savings', '$700k investment'],
    builtWith: ['Native iOS app', 'Native Android app'],
    demoUrl: 'https://observations.ryancrabtree.me',
  },
  {
    name: 'Aftermarket Portal Redesign',
    company: 'Collins Aerospace',
    problem:
      'Our customers were warehouse employees at airline companies around the world, often working over spotty wifi, and pages on our B2B ordering site averaged over 11 seconds to load even on a fast connection. Purchasers stopped trusting the site to work at all. They escalated orders because they had no confidence anything would go through, and many just called in instead of ordering online. That drove up our operational costs, eroded customer confidence, and made day to day business harder than it needed to be.',
    role: "I started by going through every complaint we'd received, along with an NPS score that was remarkably low, and got on the phone with a handful of our most frustrated customers to hear it directly from them. The roadmap at the time was full of ambitious features that looked good to leadership, but once I had real user data in hand, it was obvious that none of it mattered until the site was fast enough to use. Customers didn't want more features. They wanted the thing to load.",
    process:
      "I shifted the team's focus entirely to page load speed on an architecture built on a very old SAP backend, and we brought average load times down from over 11 seconds to under 2. That's not fast by consumer standards, but it was a real shift for a B2B tool, enough to earn our customers' trust back. When I talked to those same frustrated customers again, they were genuinely relieved the site worked and told me it made their jobs easier. That trust is what let us start modernizing the experience into something closer to a familiar e-commerce site, without losing the technical detail their orders actually required.",
    outcome:
      'Page loads that used to take over 11 seconds now finish in under 2, and NPS climbed 98 points as a direct result. More importantly, customers went back to placing orders on the site instead of calling them in, which is what let the team move on to the more ambitious ideas that had been stuck on the roadmap.',
    metrics: ['11s to under 2s page loads', '98-point NPS lift', 'Customers back to self-service'],
    builtWith: ['B2B e-commerce web app', 'SAP backend'],
    demoUrl: 'https://aerospace.ryancrabtree.me',
  },
  {
    name: 'Homeowner Matching & Local Growth Engine',
    company: 'HVAC.com (M-Tech, a Red Ventures / Trane joint venture)',
    problem:
      "Homeowners whose AC or heating system failed had one real option: submit a lead and wait to see who called back. We had no data on who these homeowners actually were, what they needed in that moment, or how urgent it was for them. The product treated a homeowner comparing quotes for a planned replacement the same as one standing in a house with no air conditioning in July.",
    role: "I ran structured interviews with 20 homeowners who had recently replaced an AC or heating unit, then built the product and growth strategy around what I actually heard instead of what the roadmap assumed. This covered both the homeowner-facing matching experience and the local market strategy behind it.",
    process:
      "The interviews surfaced three distinct personas. Roughly 70% wanted trustworthy speed to resolution. 20% wanted to compare multiple quotes and were willing to run a temporary fix, like a portable AC unit, while deciding. 10% tried a DIY repair first. We didn't build for that last group. HVAC repair often requires certification, and pointing homeowners toward DIY meant pointing them toward work they weren't qualified to do safely. The other two personas shaped the product directly into a fast-match path and a compare-quotes path. Because this is such a local decision for homeowners, we tested it in three markets, Greensboro NC, Charlotte NC, and Tampa FL, before scaling further.",
    outcome:
      'The matching experience and the local growth strategy behind it took HVAC.com to 300K monthly active users within six months and grew lead volume 6x year over year.',
    metrics: ['300K MAU in 6 months', '6x YoY lead volume growth', '20 homeowner interviews', '3 test markets'],
    builtWith: ['Consumer-facing web app', 'Local contractor matching network'],
    demoUrl: 'https://comfort.ryancrabtree.me',
  },
]

const TABS = [
  { key: 'problem', label: 'Problem' },
  { key: 'role', label: 'Role' },
  { key: 'process', label: 'Process' },
  { key: 'outcome', label: 'Outcome' },
]

function ProjectCard({ project }) {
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

      <div className="flex flex-wrap gap-y-1 mb-4">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`font-body text-[11px] font-medium uppercase whitespace-nowrap px-1 py-1 rounded-full transition-colors ${
              activeTab === tab.key
                ? 'bg-sage text-offwhite'
                : 'text-charcoal/40 hover:text-charcoal/70'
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

      <p className="font-body text-xs text-charcoal/50 mt-6 mb-4">
        {project.builtWith.join(' · ')}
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
