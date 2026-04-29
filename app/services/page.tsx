'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Navigation from '@/components/Navigation'
import ChatButton from '@/components/ChatButton'
import { Code, Smartphone, Palette, Database, ShoppingCart, CheckCircle, Shield, Users } from 'lucide-react'
import Link from 'next/link'
import { mockServicesData } from '@/lib/mockData'

interface Service {
  id: number
  name: string
  description: string
  features: string[]
  pricing: string
  consultation: string
}

const serviceIcons: { [key: string]: any } = {
  'Web Development': Code,
  'Mobile App Development': Smartphone,
  'UI/UX Design': Palette,
  'Backend Development': Database,
  'E-Commerce Solutions': ShoppingCart
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Use mock data directly - no backend needed
    setServices(mockServicesData)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-300 mx-auto mb-4"></div>
            <p className="text-purple-200">Loading services...</p>
          </div>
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
            My Services
          </h1>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-black max-w-3xl mx-auto">
            Comprehensive software development services tailored to bring your ideas to life with modern technologies and best practices.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => {
              const IconComponent = serviceIcons[service.name] || Code
              return (
                <Card key={service.id} className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300 hover:bg-purple-800/50 dark:hover:bg-purple-800/50 light:hover:bg-white transition-all hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 rounded-full">
                        <IconComponent className="h-8 w-8 text-purple-200 dark:text-purple-200 light:text-purple-700" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-white dark:text-white light:text-black">{service.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 text-purple-100 dark:text-purple-100 light:text-purple-700 border-purple-600/30 dark:border-purple-600/30 light:border-purple-300">
                          {service.consultation}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-purple-100 dark:text-purple-100 light:text-black">
                      {service.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-white dark:text-white light:text-black mb-3">What I Offer:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-400 dark:text-green-400 light:text-green-700 flex-shrink-0" />
                              <span className="text-purple-100 dark:text-purple-100 light:text-black">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="border-t border-purple-600/30 dark:border-purple-600/30 light:border-slate-300 pt-4">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <p className="text-sm text-purple-300 dark:text-purple-300 light:text-gray-700">Starting from</p>
                            <p className="text-lg font-semibold text-purple-200 dark:text-purple-200 light:text-black">
                              {service.pricing}
                            </p>
                          </div>
                          <Button className="bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-white light:hover:bg-white/90 text-white dark:text-white light:text-purple-600 rounded-full" asChild>
                            <Link href="/contact">Get Started</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose My Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-slate-200/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-black mb-4">
              Why Choose My Services?
            </h2>
            <p className="text-xl text-purple-200 dark:text-purple-200 light:text-black max-w-2xl mx-auto">
              I combine technical expertise, creative problem-solving, and excellent communication to deliver outstanding results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 rounded-full w-fit">
                <Code className="h-8 w-8 text-purple-200 dark:text-purple-200 light:text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold text-white dark:text-white light:text-black mb-2">Modern Tech Stack</h3>
              <p className="text-purple-100 dark:text-purple-100 light:text-black">
                Using the latest technologies and frameworks to build fast, scalable, and maintainable applications.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 rounded-full w-fit">
                <Users className="h-8 w-8 text-purple-200 dark:text-purple-200 light:text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold text-white dark:text-white light:text-black mb-2">User-Focused Design</h3>
              <p className="text-purple-100 dark:text-purple-100 light:text-black">
                Every project prioritizes user experience, accessibility, and intuitive interfaces that users love.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto mb-4 p-4 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 rounded-full w-fit">
                <Shield className="h-8 w-8 text-purple-200 dark:text-purple-200 light:text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold text-white dark:text-white light:text-black mb-2">Quality Assurance</h3>
              <p className="text-purple-100 dark:text-purple-100 light:text-black">
                Rigorous testing and code reviews ensure reliable, bug-free applications that perform flawlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-black mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-black mb-8">
            Let&apos;s discuss your ideas and create something amazing together. Free consultation available!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-purple-600 light:hover:bg-purple-700 text-white rounded-full px-8" asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 dark:bg-white/10 dark:hover:bg-white/20 light:bg-white light:hover:bg-gray-50 text-white dark:text-white light:text-purple-700 border-white/30 dark:border-white/30 light:border-purple-300 rounded-full px-8 backdrop-blur-sm" asChild>
              <Link href="/portfolio">View My Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      <ChatButton />
    </div>
  )
}
