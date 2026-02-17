import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const DEFAULT_CATEGORIES = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'tools', label: 'Tools' },
]

export default function Skills({ data, sectionTitle }) {
  if (!data) return null

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const categories = data.categories?.length ? data.categories : DEFAULT_CATEGORIES
  const title = sectionTitle ?? data.sectionTitle ?? 'Skills'

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const items = data[cat.key] || []
            if (items.length === 0) return null
            return (
              <motion.div
                key={cat.key}
                className="p-6 rounded-2xl glass shadow-lg hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <h3 className="text-lg font-bold text-black dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-white/10">
                  {cat.label}
                </h3>
                <ul className="space-y-2">
                  {items.map((skill) => (
                    <li key={skill} className="text-gray-600 dark:text-gray-400 font-medium">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
