"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Slide {
  image: string;
  description: string;
}

interface SlideshowProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  category: string;
  slides?: Slide[];
  className?: string;
}

export function SlideshowProjectCard({ 
  title, 
  description, 
  tags, 
  image, 
  category = "ai", 
  slides = [], 
  className 
}: SlideshowProjectCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [displaySlides, setDisplaySlides] = useState<Slide[]>([])
  
  const categoryColors = {
    ai: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20",
    blockchain: "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20",
    hybrid: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border-purple-500/20",
    defi: "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20",
    "smart-contracts": "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20",
    frontend: "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border-purple-500/20",
    backend: "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20",
  } as const;

  const gradientMap = {
    ai: "from-blue-900/80",
    blockchain: "from-emerald-900/80",
    hybrid: "from-purple-900/80",
    defi: "from-emerald-900/80",
    "smart-contracts": "from-blue-900/80",
    frontend: "from-purple-900/80",
    backend: "from-blue-900/80",
  } as const;

  const getCategoryColor = (cat: string) => categoryColors[cat as keyof typeof categoryColors] || categoryColors.ai;
  const getGradient = (cat: string) => gradientMap[cat as keyof typeof gradientMap] || gradientMap.ai;

  useEffect(() => {
    if (slides && slides.length > 0) {
      setDisplaySlides(slides)
    } else {
      setDisplaySlides([{ image, description }])
    }
  }, [slides, image, description])

  useEffect(() => {
    if (displaySlides.length <= 1) return
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % displaySlides.length)
    }, 3000)
    
    return () => clearInterval(interval)
  }, [displaySlides.length])

  const currentSlideData = displaySlides[currentSlide] || { image, description }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={className}
    >
      <Card className="flex flex-col h-full overflow-hidden border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 shadow-md hover:shadow-xl group">
        <div className="relative overflow-hidden">
          <motion.div
            className={`absolute inset-0 bg-gradient-to-t ${getGradient(category)} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
            whileHover={{ opacity: 0.8 }}
          />
          <div className="h-48 relative bg-muted overflow-hidden">
            <div className="relative w-full h-full">
              {displaySlides.map((slide, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ x: `${(index - currentSlide) * 100}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <img
                    src={slide.image}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
            {displaySlides.length > 1 && (
              <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1.5 z-20 bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
                {displaySlides.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-white w-4' : 'bg-white/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        <CardHeader className="pb-3">
          <CardTitle
            className={
              category === "ai" ? "text-blue-500" :
              category === "blockchain" ? "text-emerald-500" :
              category === "defi" ? "text-emerald-500" :
              category === "smart-contracts" ? "text-blue-500" :
              category === "frontend" ? "text-purple-500" : "text-blue-500"
            }
          >
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-3 flex-1">
          <div className="relative h-20 overflow-hidden">
            {displaySlides.map((slide, index) => (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={false}
                animate={{ x: `${(index - currentSlide) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <CardDescription className="text-muted-foreground text-left">
                  {slide.description}
                </CardDescription>
              </motion.div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className={getCategoryColor(category)}>
              {tag}
            </Badge>
          ))}
        </CardFooter>
      </Card>
    </motion.div>
  )
}