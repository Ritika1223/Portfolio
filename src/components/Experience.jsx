import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Experience({ data }) {
  const items = data?.items ?? (Array.isArray(data) ? data : [])
  const sectionTitle = data?.sectionTitle ?? 'Experience'
  if (!items.length) return null

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6">
      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {sectionTitle}
        </motion.h2>

        <div className="relative pl-8 border-l-2 border-gray-200 dark:border-white/20 space-y-12">
          {items.map((item, i) => (
            <motion.div
              key={item.company + item.role}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.15 }}
            >
              <span className="absolute left-0 top-0 -translate-x-[33px] w-4 h-4 rounded-full bg-black dark:bg-white border-4 border-white dark:border-black shadow" />
              <div className="glass rounded-xl p-6 shadow-md">
                <h3 className="text-lg font-bold text-black dark:text-white">{item.role}</h3>
                <p className="text-gray-600 dark:text-gray-400 font-semibold mb-1">{item.company}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {item.location ? `${item.location} | ${item.duration}` : item.duration}
                </p>
                <ul className="space-y-2">
                  {item.responsibilities?.map((resp, j) => (
                    <li key={j} className="text-gray-600 dark:text-gray-400 text-sm flex gap-2">
                      <span className="text-black dark:text-white">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
