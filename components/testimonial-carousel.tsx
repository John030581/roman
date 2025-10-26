"use client"

import { useState, useEffect, useCallback, memo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

interface Testimonial {
  id: number;
  content: string;
  author: string;
  role: string;
  avatar: string;
  company: string;
}

const testimonials: Testimonial[] = process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? [
  {
    id: 1,
    content:
      "Roman Pavlyk's expertise in smart contract development transformed our DeFi platform. His Solidity and Rust skills delivered secure, scalable staking contracts that boosted user trust by 40%.",
    author: "Sarah Johnson",
    role: "CTO, CryptoWave",
    avatar: "/Sarah-Johnson.png?height=50&width=50",
    company: "CryptoWave",
  },
  {
    id: 2,
    content:
      "Working with Roman on our Solana-based presale platform was outstanding. His deep knowledge of blockchain security and tokenomics ensured a seamless launch and robust user adoption.",
    author: "Michael Chen",
    role: "Founder, SolanaVentures",
    avatar: "/chen.png?height=50&width=50",
    company: "SolanaVentures",
  },
  {
    id: 3,
    content:
      "Roman developed AI-powered trading bots that integrated flawlessly with our blockchain platform, increasing trading efficiency by 30%. His ability to blend AI and blockchain is exceptional.",
    author: "Emily Rodriguez",
    role: "Product Director, TradeSmart",
    avatar: "/emiley.png?height=50&width=50",
    company: "TradeSmart",
  },
  {
    id: 4,
    content:
      "Roman's work on our blockchain identity verification system streamlined customer onboarding, reducing processing time by 50%. His innovative approach to smart contracts is unmatched.",
    author: "David Park",
    role: "CEO, ChainSecure",
    avatar: "/david-park.png?height=50&width=50",
    company: "ChainSecure",
  },
] : [
  {
    id: 1,
    content:
      "Roman Pavlyk's computer vision models for defect detection revolutionized our industrial processes, improving accuracy by 35%. His AI expertise is truly game-changing.",
    author: "Sarah Johnson",
    role: "CTO, IndusTech",
    avatar: "/Sarah-Johnson.png?height=50&width=50",
    company: "IndusTech",
  },
  {
    id: 2,
    content:
      "Roman's work on our Android TV system enhanced user experience with a custom UI, boosting engagement by 25%. His skills in Android development and optimization are remarkable.",
    author: "Michael Chen",
    role: "Founder, StreamVision",
    avatar: "/chen.png?height=50&width=50",
    company: "StreamVision",
  },
  {
    id: 3,
    content:
      "Roman built a scalable SaaS architecture for our platform, improving performance and reducing costs by 20%. His full-stack and cloud expertise delivered outstanding results.",
    author: "Emily Rodriguez",
    role: "Product Director, CloudCore",
    avatar: "/emiley.png?height=50&width=50",
    company: "CloudCore",
  },
  {
    id: 4,
    content:
      "Roman's AI-driven chatbot automated our customer support, reducing response times by 40%. His ability to combine AI with practical solutions is highly impressive.",
    author: "David Park",
    role: "CEO, SupportAI",
    avatar: "/david-park.png?height=50&width=50",
    company: "SupportAI",
  },
];

interface TestimonialCarouselProps {
  direction: number;
}

export const TestimonialCarousel = memo(function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(0);
  const [autoplay, setAutoplay] = useState(true);

  const handlePrevious = useCallback(() => {
    setAutoplay(false);
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  }, []);

  const handleNext = useCallback(() => {
    setAutoplay(false);
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative overflow-hidden py-10">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full"
          >
            <Card className="border-blue-500/20 bg-gradient-to-b from-background to-blue-950/5 shadow-lg">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Quote className="h-10 w-10 text-blue-500/50 mb-2" />
                  <p className="text-lg italic">{testimonials[currentIndex].content}</p>
                  <div className="flex flex-col items-center mt-6">
                    <Avatar className="h-16 w-16 border-2 border-blue-500/20">
                      <AvatarImage
                        src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                        alt={testimonials[currentIndex].author}
                      />
                      <AvatarFallback>{testimonials[currentIndex].author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="mt-4 text-center">
                      <h4 className="font-semibold text-blue-500">{testimonials[currentIndex].author}</h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center mt-6 space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevious}
            className="rounded-full border-blue-500/20 hover:border-blue-500/40 hover:bg-blue-500/10"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Previous</span>
          </Button>
          <div className="flex items-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-blue-500 w-4" : "bg-blue-500/30 hover:bg-blue-500/50"
                }`}
                onClick={() => {
                  setAutoplay(false);
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNext}
            className="rounded-full border-blue-500/20 hover:border-blue-500/40 hover:bg-blue-500/10"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Next</span>
          </Button>
        </div>
      </div>
    </div>
  );
});