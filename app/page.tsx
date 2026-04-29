import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Download, ArrowRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import ChatButton from '@/components/ChatButton'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-80 h-96 rounded-3xl overflow-hidden border-4 border-purple-500/40 dark:border-purple-500/40 light:border-white/50 shadow-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Tibebu Dereje"
                    width={320}
                    height={384}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full opacity-80"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500 rounded-full opacity-60"></div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-white dark:text-white light:text-black space-y-6">
              <p className="text-purple-300 dark:text-purple-300 light:text-gray-900 text-sm uppercase tracking-wider">HELLO, I&apos;M</p>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Abrham Temesgen
              </h1>
              
              <p className="text-2xl md:text-3xl text-purple-300 dark:text-purple-300 light:text-gray-900 font-light">
                Full-Stack Developer
              </p>
              
              <p className="text-lg text-purple-200 dark:text-purple-200 light:text-black leading-relaxed max-w-xl">
                Helping startups and businesses transform ideas into scalable, AI-powered platforms that deliver measurable results.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-white hover:bg-gray-100 dark:bg-white dark:hover:bg-gray-100 light:bg-white light:hover:bg-white/90 text-purple-600 dark:text-purple-600 light:text-purple-700 rounded-full px-8 py-6 text-base font-medium group shadow-lg"
                  asChild
                >
                  <Link href="/contact">
                    Hire Me
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 hover:bg-white/20 dark:bg-white/10 dark:hover:bg-white/20 light:bg-white light:hover:bg-gray-50 text-white dark:text-white light:text-purple-700 border-white/30 dark:border-white/30 light:border-purple-300 rounded-full px-8 py-6 text-base font-medium backdrop-blur-sm"
                  asChild
                >
                  <a href="/resume.pdf" download>
                    Resume
                    <Download className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>

              {/* Availability Badge */}
              <p className="text-sm text-green-400 dark:text-green-400 light:text-green-700 pt-2">
                ● Available for freelance and remote project&apos;s worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ChatButton />
    </div>
  )
}
