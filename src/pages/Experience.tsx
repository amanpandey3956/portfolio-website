import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, Building2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/section-heading";
import { SEO } from "@/components/SEO";
import { HireMeButton } from "@/components/ui/hire-me-button";

const experiences = [
  {
    title: "Associate Full Stack Engineer",
    company: "CloudRaft",
    location: "Remote",
    period: "July 2025 - Oct 2025",
    description: [
      "Developed a full-stack internal Service Desk application using React.js, TypeScript, Supabase, Tailwind CSS, and Mantine UI, enabling clients to raise support tickets and admins to manage, track, and resolve issues.",
      "Implemented RBAC authentication, ticket management, real-time updates, live chat, files and image attachments, SLA tracking, advanced filtering, and timestamped ticket activity for clientadmin support workflows.",
      "Improved CloudRaft website performance upto 60% by optimizing the Next.js application, while also resolving major JavaScript errors and improving mobile responsiveness.",
      "Published a technical blog on Kubernetes application deployment best practices on the CloudRaft website.",
    ],
    type: "work",
    current: false,
  },
  {
    title: "Frontend Developer Intern",
    company: "CloudRaft",
    location: "Remote",
    period: "April 2025 - July 2025",
    description: [
      "Led frontend development team for a client SaaS MVP, translating Figma designs into a scalable responsive web application using React.js, TypeScript, and Tailwind CSS.",
      "Integrated all major golang backend Rest APIs across authentication, including email/password and Google OAuth, password reset, account invitations, and account management.",
      "Implemented Stripe billing and subscription workflows through backend APIs, including plan management, payment methods, billing history, and account creation/change flows.",
      "Built core SaaS functionality including role-based access for admins/users, credit tracking, compression job management, job history, and account management.",
      "Integrated backend logs and metrics APIs for getting live status of running and existing jobs to display compression-job status information in the frontend, and used Redux for state management across complex user, account, and subscription flows.",
      "Developed frontend tests with Jest and React Testing Library, resolved TypeScript/runtime issues, and optimized Rest APIs request handling to improve application stability.",
    ],
    type: "work",
    current: false,
  },
  {
    title: "ReactJS Developer Intern",
    company: "Travel Eco",
    location: "Remote",
    period: "Feb 2025 - March 2025",
    description: [
      "Developed a secure Admin Authentication System using Firebase Two-Factor Authentication (2FA) and React Redux for state management. Utilized TypeScript for type safety and Clean Architecture for files and folder structure, ensuring maintainable and scalable code.",
      "Built a fully responsive Admin Dashboard featuring data visualization using Recharts for bar charts and various dashboard stats. Implemented a scalable Rides Management System with clear UI for filtering, searching, and exporting ride records.",
      "Integrated React Pro Sidebar and React Router v6+ for smooth navigation and dynamic route handling using nested layouts. Applied Tailwind CSS for rapid UI development, focusing on consistency and responsiveness across laptop screens",
    ],
    type: "work",
    current: false,
  },
  {
    title: "Java Developer Intern",
    company: "Capgemini (FUEL)",
    location: "Maharashtra, India",
    period: "Feb 2024 - May 2024",
    description: [
      "Developed applications using Core Java, applying OOP principles (inheritance, polymorphism, encapsulation).",
      "Managed and manipulated data with MySQL, performing database design and SQL queries.",
    ],
    type: "work",
    current: false,
  },
];

const education = [
  {
    title: "Bachelor of Technology (B.Tech)",
    institution: "Deogiri Institute of Engineering and Management Studies",
    period: "2020 - 2024",
    type: "education",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const chipClass =
  "inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/70 bg-card border border-zinc-200 dark:border-border px-3 py-1 rounded-full";

const Experience = () => {
  return (
    <Layout>
      <SEO
        title="Experience"
        description="My experience at CloudRaft as a Frontend Developer Intern and Associate Full Stack Engineer, earlier roles, and education."
        keywords="DevOps Engineer, Full Stack Engineer, CloudRaft, React Developer, TypeScript, Work Experience, Software Engineer, Frontend Developer"
        url="https://amanpandey-portfolio.vercel.app/experience"
      />
      <section className="experience-page classic-section min-h-screen relative overflow-hidden bg-muted pb-16 md:pb-20">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-200/50 rounded-full blur-[130px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-200/50 rounded-full blur-[110px]" />
        </div>

        <div className="container mx-auto px-6 max-w-5xl">
          <SectionHeading
            as="h1"
            title="Experience"
            subtitle="My professional journey and educational background"
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background">
                <Briefcase size={22} />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">Work Experience</h2>
            </div>

            <div className="self-start sm:self-auto">
              <HireMeButton />
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 mb-20"
          >
            {experiences.map((exp) => (
              <motion.div
                key={exp.title + exp.company}
                variants={itemVariants}
                className="relative md:pl-12"
              >
                <div className="absolute left-2 top-8 bottom-0 w-px bg-zinc-300 dark:bg-border hidden md:block" />
                <div className="absolute left-0 top-8 w-4 h-4 rounded-full border-4 border-[#F6F8F7] dark:border-muted bg-emerald-500 hidden md:block" />

                <div className="rounded-2xl border-2 border-zinc-200 dark:border-border bg-card shadow-sm hover:shadow-xl hover:shadow-zinc-900/10 hover:border-zinc-300 dark:hover:border-emerald-400/50 transition-all duration-300 p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {exp.title}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 font-bold text-emerald-700 dark:text-emerald-400">
                        <Building2 size={16} />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className={chipClass}>
                        <Calendar size={14} className="text-emerald-600" />
                        {exp.period}
                      </span>
                      <span className={chipClass}>
                        <MapPin size={14} className="text-sky-600" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-zinc-100 dark:border-border pt-5">
                    <ul className="space-y-3.5">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-[15px] font-medium text-foreground/75 leading-relaxed"
                        >
                          <span className="flex-shrink-0 w-2 h-2 rounded-full bg-emerald-500 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background">
              <GraduationCap size={22} />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Education</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {education.map((edu) => (
              <motion.div
                key={edu.title}
                variants={itemVariants}
                className="rounded-2xl border-2 border-zinc-200 dark:border-border bg-card shadow-sm hover:shadow-xl hover:shadow-zinc-900/10 hover:border-zinc-300 dark:hover:border-emerald-400/50 transition-all duration-300 p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-1">
                      {edu.title}
                    </h3>
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">{edu.institution}</p>
                  </div>
                  <span className={`${chipClass} self-start shrink-0`}>
                    <Calendar size={14} className="text-sky-600" />
                    {edu.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Experience;
