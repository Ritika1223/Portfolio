import { useRef, useState, useMemo } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

function ProjectCard({ project, inView, liveLabel, githubLabel, index }) {
  const [imgError, setImgError] = useState(false)
  const showImage = project.image && !imgError

  return (
    <motion.article
      className="rounded-2xl overflow-hidden glass shadow-lg hover:shadow-xl transition-shadow duration-300 group"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
    >
      <div className="aspect-video bg-gray-200 dark:bg-gray-800 overflow-hidden relative">
        {showImage ? (
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4 }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl font-bold text-gray-400 dark:text-gray-600 group-hover:text-gray-500 transition-colors">
            {project.title.charAt(0)}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-black dark:text-white mb-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech?.map((t) => (
            <span
              key={t}
              className="px-2 py-1 text-xs font-medium rounded bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-black dark:text-white hover:underline"
            >
              {liveLabel}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
            >
              {githubLabel}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects({ data }) {
  const items = data?.items ?? (Array.isArray(data) ? data : [])
  const sectionTitle = data?.sectionTitle ?? 'Projects'
  const liveLabel = data?.liveLabel ?? 'Live Demo →'
  const githubLabel = data?.githubLabel ?? 'GitHub'
  const seeAllLabel = data?.seeAllLabel ?? 'See all projects'
  const showLessLabel = data?.showLessLabel ?? 'Show less'
  const featuredTitles = data?.featuredTitles ?? []

  const featuredItems = useMemo(() => {
    if (!featuredTitles.length) return items.slice(0, 3)
    const byTitle = Object.fromEntries(items.map((p) => [p.title, p]))
    return featuredTitles.map((title) => byTitle[title]).filter(Boolean)
  }, [items, featuredTitles])

  const [showAll, setShowAll] = useState(false)
  const displayItems = showAll ? items : featuredItems
  const hasMore = items.length > featuredItems.length

  if (!items.length) return null

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="projects" className="py-20 sm:py-24 px-4 sm:px-6 bg-gray-100 dark:bg-gray-900/50">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {sectionTitle}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {displayItems.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                inView={inView}
                liveLabel={liveLabel}
                githubLabel={githubLabel}
                index={i}
              />
            ))}
          </AnimatePresence>
        </div>

        {hasMore && (
          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 rounded-lg font-semibold border-2 border-black/40 dark:border-white/60 text-black dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {showAll ? showLessLabel : seeAllLabel}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
