import { motion } from 'framer-motion'

const paragraphs = [
  "I've always had this nagging need to understand people. Not in an abstract way, I mean the real stuff. Why someone resists a change that would clearly help them. What actually motivates a person when the incentives don't line up. What's really going on when a product gets built perfectly and no one uses it.",
  "That itch is why I studied Organizational and Industrial Psychology at UNC Charlotte. It's also why, fourteen years later, I'm still doing the same thing, just with a lot more at stake.",
  "I've built products across six industries: energy, aerospace, home services, consumer health, and now pharma. Not because I was chasing shiny new verticals, but because every one of those sectors had real people stuck in broken experiences. At Duke Energy, that meant 4,000 field workers carrying clipboards when they should've had software. A $700k investment, one native mobile app, and $4M in annual savings later, they did. At Collins Aerospace, it meant a billion-dollar e-commerce system running on infrastructure so slow it was driving customers away. We fixed it. NPS went up 98 points. At RVO Health, it meant getting a new health platform to 1 million users and $4M in revenue with a storefront and personalized condition guides for better care.",
  'Now I\'m trying to do something harder.',
  'Healthcare is a system that was never really designed around the patient. I learned that the hard way when a patient interview shared, "I\'ve lost the weight but I honestly thought I\'d feel different about myself by now. The number changed, but I\'m still working on the rest." That testimonial rewired how we built. We\'d been measuring success in pounds and she was measuring it in who she saw in the mirror. We added more support, more reassurance, more humanity to our experiences, because outcomes are never just clinical.',
  'That\'s the work now. At Fullspan Health, we\'re building software that helps pharmaceutical companies actually reach patients, improve their access to care, and keep them on treatment. I believe, as Halle Tecco writes, that "healthcare doesn\'t suffer from a lack of expertise; it suffers from a lack of fresh eyes and people willing to try new things."',
  'Fourteen years in. Still asking the same questions. Still convinced there\'s a better way, because there is.',
]

export default function About() {
  return (
    <section id="about" className="bg-offwhite">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-6 text-center"
        >
          About
        </motion.p>

        {paragraphs.map((paragraph, i) => (
          <motion.p
            key={paragraph.slice(0, 20)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.03 }}
            className={
              i === 0
                ? 'font-display text-2xl sm:text-3xl leading-snug text-charcoal mb-6'
                : 'font-body text-base leading-[1.7] text-charcoal/80 mb-6'
            }
          >
            {paragraph}
          </motion.p>
        ))}
      </div>
    </section>
  )
}
