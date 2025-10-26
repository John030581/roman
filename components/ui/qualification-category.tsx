import { motion } from "framer-motion"

interface QualificationCategoryProps {
  title: string
  icon: string
  children: React.ReactNode
}

export function QualificationCategory({ title, icon, children }: QualificationCategoryProps) {
  return (
    <motion.div 
      className="mb-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-500">
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  )
}