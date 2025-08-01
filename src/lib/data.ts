import { PersonalInfo, Experience, Project, Education, Skills, SEOData } from './types';

export const personalInfo: PersonalInfo = {
  name: "Anuj Sharma",
  title: "Software Engineer",
  email: "anujjangra25119@gmail.com",
  phone: "+91 9729 778862",
  location: "Bangalore, India",
  github: "https://github.com/phoenixking25",
  linkedin: "https://www.linkedin.com/in/phoenixking25/",
  description: "I'm Anuj Sharma, a software engineer who values simplicity, clarity, and performance. I'm passionate about building impactful tech, living a peaceful life, and cherishing time with family.",
  tagline: "I build performant systems and delightful apps"
};

export const experiences: Experience[] = [
  {
    id: "cred",
    company: "CRED",
    position: "Software Developer",
    location: "Bengaluru, Karnataka",
    duration: "Aug 2024 – Present",
    current: true,
    achievements: [
      "Resolved Redis hot shard and skew issues with Caffeine Cache, saving $1.5K/month in infrastructure costs",
      "Optimized AWS Step Functions with Victoria Metrics, increasing deployment frequency from twice weekly to daily", 
      "Improved tenure range algorithm, integrating with data science models, reducing lifetime risk by 13%",
      "Revamped the on-call process, reducing weekly alerts by 75% (from 800 to 200), saving developer bandwidth",
      "Re-architected AWS Step Function state transitions and payload structure, reducing costs by $1K/month"
    ],
    technologies: ["AWS", "Redis", "Victoria Metrics", "Caffeine Cache", "Step Functions", "Java", "Spring Boot"]
  },
  {
    id: "dashtoon", 
    company: "Dashtoon",
    position: "Software Developer",
    location: "Bengaluru, Karnataka",
    duration: "Mar 2023 – Jul 2024",
    achievements: [
      "Implemented OpenTelemetry instrumentation across 7 Kubernetes clusters, reducing MTTR by 50%",
      "Designed Role-Based Access Control (RBAC) for the Creation Studio, isolating user creations", 
      "Migrated from single-region PostgreSQL to multi-region geo-replicated Cosmos DB with zero downtime",
      "Developed Kotlin microservices, reducing API latency from 2 seconds to 500ms",
      "Achieved 4 releases per week via CI/CD pipelines, reducing build times by 82% (50min to 9min)",
      "Increased app rating from 3.6 to 4.9 in two weeks through targeted improvements"
    ],
    technologies: ["Kubernetes", "OpenTelemetry", "Cosmos DB", "Kotlin", "Flutter", "Azure", "PostgreSQL"]
  },
  {
    id: "udaan",
    company: "Udaan", 
    position: "Software Engineer",
    location: "Bengaluru, Karnataka",
    duration: "Jul 2020 – Feb 2023",
    achievements: [
      "Reduced daily log storage from 14TB to 2TB via compression, cutting Azure Blob costs by ₹70K/month",
      "Deployed scalable multi-cluster Kubernetes monitoring for 450+ nodes and 10M+ daily metrics",
      "Enhanced CI/CD pipelines for CronJobs, reducing P90 load times from 2min to 20sec", 
      "Established SLIs/SLOs, increasing system availability from 95% to 99.9%",
      "Implemented WMS task prioritization tool, saving ₹0.5M/month"
    ],
    technologies: ["Kubernetes", "Azure", "CI/CD", "Monitoring", "WMS", "React", "Node.js"]
  },
  {
    id: "gsoc",
    company: "Google Summer of Code",
    position: "Student Developer", 
    location: "Remote",
    duration: "May 2020 – Aug 2020",
    achievements: [
      "Developed Kubectl plugin using Golang and Cobra Commander for multi-tenancy validation",
      "Revamped behavioral and configuration benchmarks for Kubernetes clusters",
      "Contributed to open-source Kubernetes repositories with 100+ GitHub stars"
    ],
    technologies: ["Golang", "Kubernetes", "Cobra", "Open Source", "CLI"]
  }
];

export const projects: Project[] = [
  {
    id: "kubectl-plugin",
    name: "Kubernetes Multi-Tenancy Plugin", 
    description: "A kubectl plugin developed during Google Summer of Code to validate and benchmark multi-tenancy models in Kubernetes clusters. Improves cluster security and efficiency for 1000+ nodes.",
    technologies: ["Golang", "Kubernetes", "Cobra CLI", "Docker"],
    github: "https://github.com/phoenixking25/kubectl-plugin",
    featured: true,
    stats: [
      { value: "100+", label: "GitHub Stars" },
      { value: "1000+", label: "Nodes Supported" }
    ]
  },
  {
    id: "monitoring-system",
    name: "Distributed Monitoring System",
    description: "Scalable multi-cluster Kubernetes monitoring solution handling 450+ nodes and 10M+ daily metric samples. Built with Prometheus, Grafana, and custom alerting.",
    technologies: ["Kubernetes", "Prometheus", "Grafana", "Go", "Docker"],
    featured: true,
    stats: [
      { value: "450+", label: "Nodes" },
      { value: "10M+", label: "Daily Metrics" }
    ]
  },
  {
    id: "opentelemetry-integration", 
    name: "OpenTelemetry Integration",
    description: "Implemented comprehensive OpenTelemetry instrumentation across 7 Kubernetes clusters, reducing mean time to resolve issues by 50%.",
    technologies: ["OpenTelemetry", "Kubernetes", "Jaeger", "Prometheus"],
    stats: [
      { value: "7", label: "Clusters" },
      { value: "50%", label: "MTTR Reduction" }
    ]
  },
  {
    id: "database-migration",
    name: "Multi-Region Database Migration", 
    description: "Zero-downtime migration from single-region PostgreSQL to multi-region geo-replicated Cosmos DB, reducing latency by 40%.",
    technologies: ["PostgreSQL", "Cosmos DB", "Azure", "Migration Scripts"],
    stats: [
      { value: "0", label: "Downtime" },
      { value: "40%", label: "Latency Reduction" }
    ]
  }
];

export const education: Education = {
  degree: "Bachelor of Technology in Electronics and Communication Engineering",
  institution: "National Institute of Technology, Kurukshetra", 
  location: "Haryana, India",
  duration: "Aug 2016 – Jun 2020"
};

export const skills: Skills = {
  "Programming Languages": [
    "Dart", "Kotlin", "Golang", "JavaScript", "TypeScript", "SQL", "Java", "Python"
  ],
  "Frontend": [
    "React", "Next.js", "Flutter", "HTML/CSS", "Tailwind CSS"
  ],
  "Backend": [
    "Node.js", "Spring Boot", "Dropwizard", "Express.js", "REST APIs"
  ],
  "Cloud & DevOps": [
    "Kubernetes", "Azure", "AWS", "Docker", "GitHub Actions", "CI/CD"
  ],
  "Databases": [
    "PostgreSQL", "Redis", "Cosmos DB", "BigQuery"
  ],
  "Monitoring": [
    "Prometheus", "Grafana", "OpenTelemetry", "Signoz", "Victoria Metrics"
  ]
};

export const seoData: SEOData = {
  title: "Anuj Sharma - Software Engineer | Full Stack Developer",
  description: "Experienced Software Engineer specializing in Kubernetes, Cloud Architecture, and Full Stack Development. Currently at CRED, previously at Dashtoon and Udaan.",
  keywords: "software engineer, full stack developer, kubernetes, cloud architecture, react, golang, kotlin, azure, cred, bangalore",
  author: "Anuj Sharma",
  url: "https://phoenixking25.github.io",
  image: "https://phoenixking25.github.io/og-image.png"
};