import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Navigation from '@/components/Navigation'
import ChatButton from '@/components/ChatButton'
import { 
  Code, 
  Users, 
  Award, 
  Target, 
  Heart, 
  CheckCircle,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react'
import { CONTACT_INFO } from '@/lib/utils'
import Link from 'next/link'

export default function AboutPage() {
  const values = [
    {
      icon: Code,
      title: "Quality & Excellence",
      description: "Writing clean, maintainable code following best practices and industry standards."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Strong team player with excellent communication skills and experience in agile environments."
    },
    {
      icon: Award,
      title: "Continuous Learning",
      description: "Always staying updated with the latest technologies and development methodologies."
    },
    {
      icon: Heart,
      title: "User-Focused",
      description: "Building applications with the end-user in mind, prioritizing accessibility and usability."
    }
  ]

  const achievements = [
    { number: "3+", label: "Years of Experience" },
    { number: "20+", label: "Projects Completed" },
    { number: "10+", label: "Technologies Mastered" },
    { number: "100%", label: "Client Satisfaction" }
  ]

  const whyChooseUs = [
    "Full-stack development expertise",
    "Modern tech stack (React, Next.js, Node.js)",
    "Responsive and mobile-first design",
    "Clean, well-documented code",
    "Fast turnaround times",
    "Excellent problem-solving skills",
    "Strong debugging and testing abilities",
    "Passionate about creating great user experiences"
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white dark:text-white light:text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-gray-800 max-w-3xl mx-auto">
            Passionate software engineer dedicated to building innovative solutions with modern technologies and best practices.
          </p>
        </div>
      </section>

      {/* My Journey Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-6">
                My Journey
              </h2>
              <div className="space-y-4 text-purple-100 dark:text-purple-100 light:text-gray-800">
                <p>
                  My passion for software development began during my first programming course in college. What started as curiosity quickly evolved into a deep commitment to mastering the craft of building elegant, efficient software solutions.
                </p>
                <p>
                  Over the past 3+ years, I&apos;ve worked on diverse projects ranging from e-commerce platforms to mobile applications, always focusing on writing clean, maintainable code and creating exceptional user experiences. I believe in continuous learning and staying current with the latest technologies and best practices.
                </p>
                <p>
                  Today, I&apos;m proud to have completed over 20 projects, mastered multiple programming languages and frameworks, and built a strong foundation in both frontend and backend development. My goal is to continue growing as a developer while contributing to meaningful projects that make a difference.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-600/30 dark:border-purple-600/30 light:border-white/50">
                  <Image
                    src="/profile.jpg"
                    alt="Profile"
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-purple-700/80 dark:bg-purple-700/80 light:bg-violet-600 backdrop-blur-sm p-6 rounded-lg shadow-xl border-2 border-purple-500/50 dark:border-purple-500/50 light:border-violet-500">
                  <h3 className="text-xl font-bold text-white mb-2">My Mission</h3>
                  <p className="text-purple-100 dark:text-purple-100 light:text-violet-100 text-sm">
                    To create innovative software solutions that solve real-world problems
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/95 backdrop-blur-sm p-8 rounded-lg border border-purple-600/30 dark:border-purple-600/30 light:border-violet-200 shadow-xl">
            <div className="flex items-start space-x-4">
              <Target className="h-8 w-8 text-purple-300 dark:text-purple-300 light:text-violet-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-xl font-semibold text-white dark:text-white light:text-gray-900 mb-2">My Vision</h4>
                <p className="text-purple-100 dark:text-purple-100 light:text-gray-800">
                  To become a leading full-stack developer known for delivering exceptional results while maintaining the highest standards of code quality, user experience, and professional excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-violet-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-4">
              My Achievements
            </h2>
            <p className="text-xl text-purple-200 dark:text-purple-200 light:text-gray-800">
              Numbers that reflect my commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-purple-300 dark:text-purple-300 light:text-violet-600 mb-2">
                  {achievement.number}
                </div>
                <div className="text-purple-100 dark:text-purple-100 light:text-gray-800 font-medium">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-4">
              My Core Values
            </h2>
            <p className="text-xl text-purple-200 dark:text-purple-200 light:text-gray-800">
              The principles that guide my work
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/95 backdrop-blur-sm border-purple-600/30 dark:border-purple-600/30 light:border-violet-200 hover:bg-purple-800/50 dark:hover:bg-purple-800/50 light:hover:bg-white shadow-xl transition-colors">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-purple-700/50 dark:bg-purple-700/50 light:bg-violet-100 rounded-full">
                      <value.icon className="h-6 w-6 text-purple-200 dark:text-purple-200 light:text-violet-600" />
                    </div>
                    <CardTitle className="text-xl text-white dark:text-white light:text-gray-900">{value.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-purple-100 dark:text-purple-100 light:text-gray-800">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-purple-900/50 dark:bg-purple-900/50 light:bg-violet-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-6">
                Why Work With Me?
              </h2>
              <p className="text-xl text-purple-200 dark:text-purple-200 light:text-gray-800 mb-8">
                I combine technical expertise with a genuine passion for creating great software, ensuring you receive both high-quality code and excellent communication.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {whyChooseUs.map((reason, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-400 dark:text-green-400 light:text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-purple-100 dark:text-purple-100 light:text-gray-800">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-purple-800/30 dark:bg-purple-800/30 light:bg-white/95 backdrop-blur-sm p-8 rounded-lg shadow-xl border border-purple-600/30 dark:border-purple-600/30 light:border-violet-200">
              <h3 className="text-2xl font-bold text-white dark:text-white light:text-gray-900 mb-6">Let&apos;s Connect</h3>
              <p className="text-purple-100 dark:text-purple-100 light:text-gray-800 mb-6">
                Interested in working together? I&apos;d love to hear about your project and discuss how I can help.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-violet-600" />
                  <a 
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="text-purple-200 dark:text-purple-200 light:text-gray-800 hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium transition-colors"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-violet-600" />
                  <a 
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-purple-200 dark:text-purple-200 light:text-gray-800 hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-5 w-5 text-purple-300 dark:text-purple-300 light:text-violet-600" />
                  <a 
                    href={CONTACT_INFO.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-200 dark:text-purple-200 light:text-gray-800 hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium transition-colors"
                  >
                    Contact via Telegram
                  </a>
                </div>
              </div>
              <Button className="w-full bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-violet-600 light:hover:bg-violet-700 text-white rounded-full" asChild>
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white light:text-gray-900 mb-4">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-xl text-purple-200 dark:text-purple-200 light:text-gray-800 mb-8">
            Ready to bring your ideas to life? Let&apos;s discuss your project and create something amazing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black hover:bg-gray-900 dark:bg-black dark:hover:bg-gray-900 light:bg-violet-600 light:hover:bg-violet-700 text-white rounded-full px-8" asChild>
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 dark:bg-white/10 dark:hover:bg-white/20 light:bg-white light:hover:bg-violet-50 text-white dark:text-white light:text-gray-900 border-white/30 dark:border-white/30 light:border-violet-300 rounded-full px-8 backdrop-blur-sm font-medium" asChild>
              <Link href="/portfolio">View My Work</Link>
            </Button>
          </div>
        </div>
      </section>

      <ChatButton />
    </div>
  )
}
