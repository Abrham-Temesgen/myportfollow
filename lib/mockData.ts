// Mock data for portfolio when backend is unavailable

export const mockPortfolioData = {
  developer: {
    name: "Abrham Temesgen",
    title: "Full-Stack Developer",
    experience: "3+ Years Experience",
    specializations: [
      "React & Next.js Development",
      "Node.js & Express Backend",
      "TypeScript & JavaScript",
      "Flutter and React Native",
      "RESTful API Design",
      "Database Design (SQL & NoSQL(Mongodb))",
      "Git & Version Control"
    ],
    education: [
      {
        degree: "Bachelor of Science in Software Engineering",
        school: "woldia university(WLDU)",
        year: "2021 - 2026"
      },
      {
        degree: "Full-Stack Web Development Bootcamp",
        school: "Tech Academy",
        year: "2025"
      }
    ],
    certifications: [
    //   "AWS Certified Cloud Practitioner",
    //   "MongoDB Certified Developer",
    //   "React Professional Certificate",
    //   "Node.js Application Developer"
    ]
  },
  projects: [
    {
      id: 1,
      title: "employee management system",
      type: "Full-Stack Web App",
      description: "Built a complete employee management system solution with Leave Employee,Accept and Reject Leave and admin dashboard. and full authentcat using jwt Token",
      outcome: "Successfully push into github active users",
      year: "2025",
      technologies: ["Next.js", "Node.js", "MongoDB", "Shadcn Ui", "Tailwind css","Express"]
    },
    {
      id: 2,
      title: "Student management system",
      type: "Full-Stack Web App",
      description: "50% done all SMS Activity",
      outcome: "To Generet Good And Efficent SMS App ",
      year: "2023",
      technologies: ["Next.js", "MongoDB", "Node.js", "Tailwind CSS" ,"Shadcn UI","Express"]
    },
    {
      id: 3,
      title: "certificate generator system",
      type: "SAAS Full-Stack Web App include flutter mobile app",
      description: "Real-time certificate generator system app with interactive Tamplate Desighn Certficate Include QRcode Verfication free and primem version",
      outcome: "SAAS App",
      year: "2026",
      technologies: ["Next.js", "Node.js", "Shadcn UI", "MySql DB","Express"]
    },
    {
      id: 4,
      title: "simple TODO app",
      type: "backend Node.js and React Native Mobile App",
      description: "Good And Atractive mobile app",
      outcome: "Learn React Native Mobile app",
      year: "2025",
      technologies: ["React Native ", "Node.js", "Express", "Tailwind css"]
    },
    {
      id: 5,
      title: "Mobile Fitness Tracker",
      type: "Mobile App",
      description: "Cross-platform fitness tracking app with workout plans and progress monitoring.",
      outcome: "5000+ downloads in first month",
      year: "2023",
      technologies: ["React Native", "Firebase", "Redux", "Expo"]
    },
    {
      id: 6,
      title: "Real Time Chating app",
      type: "Full-Stack Web App",
      description: "Real Time Chating in image ,text ,audio and Video",
      outcome: "To Write Efficent Chating App",
      year: "2025",
      technologies: ["Next.js", "Node.js", "Tailwind Css", "Express","Mongo DB"]
    }
  ],
  testimonials: [
    // {
    //   id: 1,
    //   client: "Dr. Sarah Mitchell",
    //   case: "Senior Software Engineer",
    //   rating: 5,
    //   comment: "Alex is an exceptional developer with strong problem-solving skills. Their code is clean, well-documented, and maintainable."
    // },
    // {
    //   id: 2,
    //   client: "Michael Chen",
    //   case: "Project Manager",
    //   rating: 5,
    //   comment: "Outstanding work ethic and technical expertise. Always delivers projects on time with excellent quality."
    // },
    // {
    //   id: 3,
    //   client: "Emily Rodriguez",
    //   case: "Tech Lead",
    //   rating: 5,
    //   comment: "Great team player who brings creative solutions to complex problems. A pleasure to work with!"
    // }
  ]
}

export const mockServicesData = [
  {
    id: 1,
    name: "Web Development",
    description: "Full-stack web applications using modern frameworks like React, Next.js, and Node.js. Responsive, fast, and scalable solutions.",
    features: [
      "Custom web application development",
      "Responsive design for all devices",
      "RESTful API development",
      "Database design and optimization",
      "Third-party API integration",
      "Performance optimization"
    ],
    pricing: "$50/hour",
    consultation: "Free Consultation"
  },
  {
    id: 2,
    name: "Mobile App Development",
    description: "Cross-platform mobile applications using React Native and Flutter for iOS and Android.",
    features: [
      "iOS and Android app development",
      "Cross-platform solutions",
      "App Store deployment",
      "Push notifications",
      "Offline functionality",
      "App maintenance and updates"
    ],
    pricing: "$60/hour",
    consultation: "Free Consultation"
  },
  {
  id: 3,
  name: "Node.js Backend Development",
  description: "Scalable and high-performance backend systems built with Node.js, providing secure authentication, efficient database management, and powerful API development.",
  features: [
    "RESTful API development with Express.js",
    "Database management (MongoDB, MySQL, PostgreSQL)",
    "Authentication and authorization (JWT)",
    "Microservices and scalable architecture",
    "API documentation with Swagger",
    "Real-time applications using Socket.io"
  ],
  pricing: "$55/hour",
  consultation: "Free Consultation"
},
{
  id: 4,
  name: "Frontend Development (Next.js)",
  description: "Modern and high-performance frontend applications built with Next.js, focusing on fast loading, SEO optimization, and responsive user interfaces.",
  features: [
    "Server-side rendering (SSR) and Client-side rendering (CSR)",
    "Responsive UI development with React and Tailwind CSS",
    "SEO optimization for better search engine ranking",
    "Dynamic routing and page optimization",
    "API integration with backend services",
    "Performance optimization and code splitting",
    "Reusable component-based architecture",
    "Deployment on Vercel and other cloud platforms"
  ],
  pricing: "$50/hour",
  consultation: "Free Consultation"
}
]
