"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function ProjectCard({ title, description, tags, image, category = "ai" }) {
  const categoryColors = {
    ai: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20",
    blockchain: "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20",
    hybrid: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border-purple-500/20",
  }

  const gradientMap = {
    ai: "from-blue-900/80",
    blockchain: "from-emerald-900/80",
    hybrid: "from-purple-900/80",
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className="flex flex-col h-full overflow-hidden border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 shadow-md hover:shadow-xl group">
        <div className="relative overflow-hidden">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-t ${gradientMap[category]} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
            whileHover={{ opacity: 0.8 }}
          />
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            width={300}
            height={200}
            className="w-full object-cover h-40 transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-2 right-2 z-20">
            <Badge variant="outline" className={categoryColors[category]}>
              {category === "ai" ? "AI" : category === "blockchain" ? "Blockchain" : "AI + Blockchain"}
            </Badge>
          </div>
        </div>
        <CardHeader>
          <CardTitle
            className={
              category === "ai" ? "text-blue-500" : category === "blockchain" ? "text-emerald-500" : "text-purple-500"
            }
          >
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="h-24">
          <CardDescription className="line-clamp-3 text-muted-foreground">{description}</CardDescription>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className={categoryColors[category]}>
              {tag}
            </Badge>
          ))}
        </CardFooter>
      </Card>
    </motion.div>
  )
}
