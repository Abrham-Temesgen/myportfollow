'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Navigation from '@/components/Navigation'
import ChatButton from '@/components/ChatButton'
import { Star, Award, GraduationCap, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { mockPortfolioData } from '@/lib/mockData'

interface DeveloperProfile {
  name: string
  title: string
  experience: string
  specializations: string[]
  education: Array<{
    degree: string
    school: string
    year: string
  }>
  certifications: string[]
}

interface Project {
  id: number
  title: string
  type: string
  description: string
  outcome: string
  year: string
  technologies?: string[]
}

interface Testimonial {
  id: number
  client: string
  case: string
  rating: number
  comment: string
}

interface PortfolioData {
  developer: DeveloperProfile
  projects: Project[]
  testimonials: Testimonial[]
}

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Use mock data directly - no backend needed
    setPortfolio(mockPortfolioData)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-300 dark:border-purple-300 light:border-white mx-auto mb-4"></div>
            <p className="text-purple-200 dark:text-purple-200 light:text-white">Loading portfolio...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <p className="text-purple-200 dark:text-purple-200 light:text-white">Failed to load portfolio data.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-black mb-4">
            My Portfolio
          </h1>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-black max-w-3xl mx-auto">
            Explore my projects, skills, and testimonials showcasing my journey in software engineering.
          </p>
        </div>
      </section>

      {/* Developer Profile */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden border-4 border-purple-600/50 dark:border-purple-600/50 light:border-purple-400 shadow-lg">
                    <Image
                      src="/profile.jpg"
                      alt={portfolio.developer.name}
                      width={128}
                      height={128}
                      className="object-cover w-full h-full"
                      priority
                    />
                  </div>
                  <CardTitle className="text-2xl text-white dark:text-white light:text-black">{portfolio.developer.name}</CardTitle>
                  <p className="text-lg text-purple-200 dark:text-purple-200 light:text-black">{portfolio.developer.title}</p>
                  <Badge className="mt-2 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 text-purple-100 dark:text-purple-100 light:text-purple-700 border-purple-600/30 dark:border-purple-600/30 light:border-purple-300">{portfolio.developer.experience}</Badge>
                </CardHeader>
              </Card>
            </div>
            
            <div className="lg:col-span-2">
              <Tabs defaultValue="specializations" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                  <TabsTrigger value="specializations" className="data-[state=active]:bg-purple-700/50 dark:data-[state=active]:bg-purple-700/50 light:data-[state=active]:bg-purple-200 data-[state=active]:text-white dark:data-[state=active]:text-white light:data-[state=active]:text-slate-800 text-purple-200 dark:text-purple-200 light:text-slate-700">Specializations</TabsTrigger>
                  <TabsTrigger value="education" className="data-[state=active]:bg-purple-700/50 dark:data-[state=active]:bg-purple-700/50 light:data-[state=active]:bg-purple-200 data-[state=active]:text-white dark:data-[state=active]:text-white light:data-[state=active]:text-slate-800 text-purple-200 dark:text-purple-200 light:text-slate-700">Education</TabsTrigger>
                  <TabsTrigger value="certifications" className="data-[state=active]:bg-purple-700/50 dark:data-[state=active]:bg-purple-700/50 light:data-[state=active]:bg-purple-200 data-[state=active]:text-white dark:data-[state=active]:text-white light:data-[state=active]:text-slate-800 text-purple-200 dark:text-purple-200 light:text-slate-700">Certifications</TabsTrigger>
                </TabsList>
                
                <TabsContent value="specializations" className="mt-6">
                  <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white light:text-slate-800">
                        <Award className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-purple-600" />
                        <span>Areas of Expertise</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {portfolio.developer.specializations.map((spec, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-400 dark:text-green-400 light:text-green-600" />
                            <span className="text-purple-100 dark:text-purple-100 light:text-slate-700">{spec}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="education" className="mt-6">
                  <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white light:text-slate-800">
                        <GraduationCap className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-purple-600" />
                        <span>Educational Background</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {portfolio.developer.education.map((edu, index) => (
                          <div key={index} className="border-l-4 border-purple-500/50 dark:border-purple-500/50 light:border-purple-400 pl-4">
                            <h4 className="font-semibold text-white dark:text-white light:text-slate-800">{edu.degree}</h4>
                            <p className="text-purple-200 dark:text-purple-200 light:text-slate-700">{edu.school}</p>
                            <p className="text-sm text-purple-300 dark:text-purple-300 light:text-slate-600">{edu.year}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="certifications" className="mt-6">
                  <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white light:text-slate-800">
                        <Award className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-purple-600" />
                        <span>Professional Certifications</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {portfolio.developer.certifications.map((cert, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-400 dark:text-green-400 light:text-green-600" />
                            <span className="text-purple-100 dark:text-purple-100 light:text-slate-700">{cert}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* Notable Projects */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-slate-200/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-slate-800 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-purple-200 dark:text-purple-200 light:text-slate-700">
              A selection of my software development projects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.projects.map((project) => (
              <Card key={project.id} className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300 hover:bg-purple-800/50 dark:hover:bg-purple-800/50 light:hover:bg-white transition-all hover:shadow-xl">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 text-purple-100 dark:text-purple-100 light:text-purple-700 border-purple-600/30 dark:border-purple-600/30 light:border-purple-300">{project.type}</Badge>
                    <span className="text-sm text-purple-300 dark:text-purple-300 light:text-slate-600">{project.year}</span>
                  </div>
                  <CardTitle className="text-xl text-white dark:text-white light:text-slate-800">{project.title}</CardTitle>
                  <p className="text-purple-100 dark:text-purple-100 light:text-slate-700">{project.description}</p>
                </CardHeader>
                <CardContent>
                  {project.technologies && (
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs bg-purple-700/30 dark:bg-purple-700/30 light:bg-purple-100 text-purple-200 dark:text-purple-200 light:text-purple-700 border-purple-600/30 dark:border-purple-600/30 light:border-purple-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="bg-green-900/30 dark:bg-green-900/30 light:bg-green-100 border border-green-700/50 dark:border-green-700/50 light:border-green-300 rounded-lg p-3">
                    <p className="text-green-300 dark:text-green-300 light:text-green-700 font-medium text-sm">
                      <CheckCircle className="h-4 w-4 inline mr-2" />
                      {project.outcome}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-slate-800 mb-4">
              Testimonials
            </h2>
            <p className="text-xl text-purple-200 dark:text-purple-200 light:text-slate-700">
              What instructors and collaborators say about my work
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300 hover:bg-purple-800/50 dark:hover:bg-purple-800/50 light:hover:bg-white transition-all hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardTitle className="text-lg text-white dark:text-white light:text-slate-800">{testimonial.client}</CardTitle>
                  <p className="text-purple-200 dark:text-purple-200 light:text-slate-700">{testimonial.case}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-purple-100 dark:text-purple-100 light:text-slate-700 italic">&quot;{testimonial.comment}&quot;</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-slate-200/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-slate-800 mb-4">
            Let&apos;s Work Together!
          </h2>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-slate-700 mb-8">
            Interested in collaborating on a project? Let&apos;s connect and build something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-purple-600 light:hover:bg-purple-700 text-white rounded-full px-8" asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 dark:bg-white/10 dark:hover:bg-white/20 light:bg-white light:hover:bg-gray-50 text-white dark:text-white light:text-purple-700 border-white/30 dark:border-white/30 light:border-purple-300 rounded-full px-8 backdrop-blur-sm" asChild>
              <Link href="/services">View My Skills</Link>
            </Button>
          </div>
        </div>
      </section>

      <ChatButton />
    </div>
  )
}
