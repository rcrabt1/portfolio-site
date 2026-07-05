import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabase'

export default function About() {
  const [paragraphs, setParagraphs] = useState([])

  useEffect(() => {
    let isMounted = true

    supabase
      .from('site_content')
      .select('content')
      .eq('id', 'about')
      .single()
      .then(({ data, error }) => {
        if (!isMounted) return
        if (error) {
          console.error('Failed to load About content:', error)
          return
        }
        setParagraphs(data.content.split('\n\n'))
      })

    return () => {
      isMounted = false
    }
  }, [])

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
          {paragraphs.map((paragraph, i) => (
            <p
              key={paragraph.slice(0, 20)}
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
