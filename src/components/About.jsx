import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About({ data, sectionTitle }) {
  if (!data) return null

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { intro, experienceLabel, yearsExperience, skillBars, highlights, highlightsTitle, technicalExcellence, technicalTitle } = data
  const title = sectionTitle ?? 'About Me'
  const introParagraphs = intro ? intro.split(/\n\n+/).filter(Boolean) : []
  const techEntries = technicalExcellence && typeof technicalExcellence === 'object' ? Object.entries(technicalExcellence) : []

  return (
    <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 bg-gray-100 dark:bg-gray-900/50">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h2>
        {introParagraphs.length > 0 ? introParagraphs.map((para, i) => (
          <motion.p
            key={i}
            className="text-gray-600 dark:text-gray-400 max-w-3xl text-lg leading-relaxed mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.05 + i * 0.05 }}
          >
            {para}
          </motion.p>
        )) : intro ? (
          <motion.p
            className="text-gray-600 dark:text-gray-400 max-w-3xl text-lg leading-relaxed mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {intro}
          </motion.p>
        ) : null}
        <motion.p
          className="text-black dark:text-white font-semibold mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {yearsExperience != null ? `${yearsExperience}+ Years of Experience` : experienceLabel}
        </motion.p>

        {highlights?.length > 0 && (
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <h3 className="text-xl font-bold text-black dark:text-white mb-3">{highlightsTitle ?? 'What Sets Me Apart'}</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              {highlights.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-black dark:text-white shrink-0">✔️</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {techEntries.length > 0 && (
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-black dark:text-white mb-4">{technicalTitle ?? 'Technical Excellence'}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {techEntries.map(([category, points], i) => (
                <div key={category} className="rounded-xl p-4 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
                  <h4 className="font-semibold text-black dark:text-white mb-2">{category}</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    {points.map((p, j) => (
                      <li key={j}>• {p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* <div className="space-y-6">
          {skillBars?.map((bar, i) => (
            <motion.div
              key={bar.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            >
              <div className="flex justify-between text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                <span>{bar.label}</span>
                <span>{bar.percent}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-black dark:bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${bar.percent}%` } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div> */}
      </div>
    </section>
  )
}
