import { motion } from "framer-motion"

interface QualificationCardProps {
  children: React.ReactNode
}

export function QualificationCard({ children }: QualificationCardProps) {
  return (
    <motion.div 
      className="bg-background/80 border border-blue-500/20 p-4 rounded-lg"
      whileHover={{ 
        scale: 1.03,
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)"
      }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}