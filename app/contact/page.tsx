'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Navigation from '@/components/Navigation'
import ChatButton from '@/components/ChatButton'
import { Phone, Mail, MessageCircle, MapPin, Clock, Send } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/utils'

interface ContactForm {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    
    // Simulate form submission (no backend needed)
    setTimeout(() => {
      console.log('Contact form data:', data)
      toast.success('Message received! I\'ll get back to you soon.')
      reset()
      setIsSubmitting(false)
    }, 1000)
  }

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Me",
      description: "Let's discuss your project",
      value: CONTACT_INFO.phone,
      action: `tel:${CONTACT_INFO.phone}`
    },
    {
      icon: Mail,
      title: "Email Me",
      description: "Send me a detailed message",
      value: CONTACT_INFO.email,
      action: `mailto:${CONTACT_INFO.email}`
    },
    {
      icon: MessageCircle,
      title: "Telegram",
      description: "Quick messaging via Telegram",
      value: "Chat with me",
      action: CONTACT_INFO.telegram
    },
    {
      icon: MapPin,
      title: "Location",
      description: "Available for remote work",
      value: "Remote / Worldwide",
      action: "#"
    }
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-slate-800 mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-slate-700 max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s discuss how we can work together to bring your ideas to life.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-slate-200/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300 hover:bg-purple-800/50 dark:hover:bg-purple-800/50 light:hover:bg-white transition-all hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-purple-700/50 dark:bg-purple-700/50 light:bg-purple-200 rounded-full w-fit">
                    <method.icon className="h-6 w-6 text-purple-200 dark:text-purple-200 light:text-purple-700" />
                  </div>
                  <CardTitle className="text-lg text-white dark:text-white light:text-slate-800">{method.title}</CardTitle>
                  <p className="text-purple-200 dark:text-purple-200 light:text-slate-700">{method.description}</p>
                </CardHeader>
                <CardContent>
                  <a
                    href={method.action}
                    target={method.action.startsWith('http') ? '_blank' : undefined}
                    rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-purple-300 dark:text-purple-300 light:text-purple-600 hover:text-white dark:hover:text-white light:hover:text-purple-800 font-medium transition-colors"
                  >
                    {method.value}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-white dark:text-white light:text-slate-800 mb-6">Send Me a Message</h2>
              <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-purple-100 dark:text-purple-100 light:text-slate-700">Full Name *</Label>
                        <Input
                          id="name"
                          {...register('name', { 
                            required: 'Name is required',
                            minLength: { value: 2, message: 'Name must be at least 2 characters' }
                          })}
                          className="mt-1 bg-purple-900/50 dark:bg-purple-900/50 light:bg-white border-purple-600/30 dark:border-purple-600/30 light:border-gray-300 text-white dark:text-white light:text-gray-900 placeholder:text-purple-300 dark:placeholder:text-purple-300 light:placeholder:text-gray-400"
                        />
                        {errors.name && (
                          <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-purple-100 dark:text-purple-100 light:text-slate-700">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register('email', { 
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address'
                            }
                          })}
                          className="mt-1 bg-purple-900/50 dark:bg-purple-900/50 light:bg-white border-purple-600/30 dark:border-purple-600/30 light:border-gray-300 text-white dark:text-white light:text-gray-900 placeholder:text-purple-300 dark:placeholder:text-purple-300 light:placeholder:text-gray-400"
                        />
                        {errors.email && (
                          <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone" className="text-purple-100 dark:text-purple-100 light:text-slate-700">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          {...register('phone')}
                          className="mt-1 bg-purple-900/50 dark:bg-purple-900/50 light:bg-white border-purple-600/30 dark:border-purple-600/30 light:border-gray-300 text-white dark:text-white light:text-gray-900 placeholder:text-purple-300 dark:placeholder:text-purple-300 light:placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject" className="text-purple-100 dark:text-purple-100 light:text-slate-700">Subject *</Label>
                        <Input
                          id="subject"
                          {...register('subject', { 
                            required: 'Subject is required',
                            minLength: { value: 5, message: 'Subject must be at least 5 characters' }
                          })}
                          className="mt-1 bg-purple-900/50 dark:bg-purple-900/50 light:bg-white border-purple-600/30 dark:border-purple-600/30 light:border-gray-300 text-white dark:text-white light:text-gray-900 placeholder:text-purple-300 dark:placeholder:text-purple-300 light:placeholder:text-gray-400"
                        />
                        {errors.subject && (
                          <p className="text-red-400 text-sm mt-1">{errors.subject.message}</p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-purple-100 dark:text-purple-100 light:text-slate-700">Message *</Label>
                      <Textarea
                        id="message"
                        rows={6}
                        {...register('message', { 
                          required: 'Message is required',
                          minLength: { value: 10, message: 'Message must be at least 10 characters' }
                        })}
                        className="mt-1 bg-purple-900/50 dark:bg-purple-900/50 light:bg-white border-purple-600/30 dark:border-purple-600/30 light:border-gray-300 text-white dark:text-white light:text-gray-900 placeholder:text-purple-300 dark:placeholder:text-purple-300 light:placeholder:text-gray-400"
                      />
                      {errors.message && (
                        <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                      )}
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-purple-600 light:hover:bg-purple-700 text-white rounded-full" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        'Sending...'
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-white dark:text-white light:text-slate-800 mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white dark:text-white light:text-slate-800">
                      <Clock className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-purple-600" />
                      <span>Availability</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-purple-100 dark:text-purple-100 light:text-slate-700">
                      <div className="flex justify-between">
                        <span>Monday - Friday:</span>
                        <span>9:00 AM - 6:00 PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday:</span>
                        <span>10:00 AM - 2:00 PM EST</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday:</span>
                        <span>By Appointment</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                  <CardHeader>
                    <CardTitle className="text-white dark:text-white light:text-slate-800">What I Offer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-purple-100 dark:text-purple-100 light:text-slate-700">
                      <li>• Free project consultation</li>
                      <li>• 3+ years of experience</li>
                      <li>• Fast response time</li>
                      <li>• Flexible working hours</li>
                      <li>• Competitive rates</li>
                      <li>• Quality guaranteed</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/90 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-slate-300">
                  <CardHeader>
                    <CardTitle className="text-white dark:text-white light:text-slate-800">Quick Contact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-purple-100 dark:text-purple-100 light:text-slate-700 mb-4">
                      For quick questions or project inquiries:
                    </p>
                    <div className="space-y-2">
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="flex items-center space-x-2 text-purple-300 dark:text-purple-300 light:text-purple-600 hover:text-white dark:hover:text-white light:hover:text-purple-800 transition-colors"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{CONTACT_INFO.phone}</span>
                      </a>
                      <a
                        href={CONTACT_INFO.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-purple-300 dark:text-purple-300 light:text-purple-600 hover:text-white dark:hover:text-white light:hover:text-purple-800 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Telegram Support</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChatButton />
    </div>
  )
}
