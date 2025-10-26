"use client"

import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SlideshowProjectCard } from "@/components/cards/slideshow-project-card"
import { getPortfolioConfig, Project } from "@/lib/portfolio-config";

export function ProjectsSection() {
  const portfolioConfig = getPortfolioConfig();
  
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30 relative">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center space-y-4 text-center"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 dark:from-blue-300 dark:via-emerald-400 dark:to-blue-500">
              Featured Projects
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              {portfolioConfig.description}
            </p>
          </div>
          <Tabs defaultValue="all" className="w-full max-w-4xl">
            <TabsContent value="all" className="mt-6">
              <motion.div
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 },
                  },
                }}
              >
                {portfolioConfig.projects.map((project: Project, index: number) => (
                  <div key={index} className="h-full flex flex-col">
                    <SlideshowProjectCard
                      title={project.title}
                      description={project.description}
                      tags={project.tags}
                      image={`${project.image}?height=200&width=300`}
                      category={project.category}
                      slides={project.slides}
                      className="flex-1"
                    />
                  </div>
                ))}
              </motion.div>
            </TabsContent>
            {portfolioConfig.type === 'blockchain' ? (
              <>
                <TabsContent value="defi" className="mt-6">
                  <motion.div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 },
                      },
                    }}
                  >
                    {portfolioConfig.projects
                      .filter((project: Project) => project.category === 'defi')
                      .map((project: Project, index: number) => (
                        <div key={index} className="h-full flex flex-col">
                          <SlideshowProjectCard
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            image={`${project.image}?height=200&width=300`}
                            category={project.category}
                            slides={project.slides}
                            className="flex-1"
                          />
                        </div>
                    ))}
                  </motion.div>
                </TabsContent>
                <TabsContent value="smart-contracts" className="mt-6">
                  <motion.div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 },
                      },
                    }}
                  >
                    {portfolioConfig.projects
                      .filter((project: Project) => project.category === 'smart-contracts')
                      .map((project: Project, index: number) => (
                        <div key={index} className="h-full flex flex-col">
                          <SlideshowProjectCard
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            image={`${project.image}?height=200&width=300`}
                            category={project.category}
                            slides={project.slides}
                            className="flex-1"
                          />
                        </div>
                    ))}
                  </motion.div>
                </TabsContent>
              </>
            ) : (
              <>
                <TabsContent value="frontend" className="mt-6">
                  <motion.div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 },
                      },
                    }}
                  >
                    {portfolioConfig.projects
                      .filter((project: Project) => project.category === 'frontend')
                      .map((project: Project, index: number) => (
                        <div key={index} className="h-full flex flex-col">
                          <SlideshowProjectCard
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            image={`${project.image}?height=200&width=300`}
                            category={project.category}
                            slides={project.slides}
                            className="flex-1"
                          />
                        </div>
                    ))}
                  </motion.div>
                </TabsContent>
                <TabsContent value="backend" className="mt-6">
                  <motion.div
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 },
                      },
                    }}
                  >
                    {portfolioConfig.projects
                      .filter((project: Project) => project.category === 'backend')
                      .map((project: Project, index: number) => (
                        <div key={index} className="h-full flex flex-col">
                          <SlideshowProjectCard
                            title={project.title}
                            description={project.description}
                            tags={project.tags}
                            image={`${project.image}?height=200&width=300`}
                            category={project.category}
                            slides={project.slides}
                            className="flex-1"
                          />
                        </div>
                    ))}
                  </motion.div>
                </TabsContent>
              </>
            )}
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}