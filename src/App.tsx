/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  User, 
  Briefcase, 
  Code, 
  Trophy, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  FileText, 
  BarChart3, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Database,
  Terminal,
  Search,
  Lightbulb
} from 'lucide-react';
import { motion } from 'motion/react';

const Section = ({ children, id, className = "" }: { children: React.ReactNode, id?: string, className?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    {children}
  </section>
);

const ProjectCard = ({ 
  title, 
  problem, 
  approach, 
  tech, 
  impact, 
  metrics 
}: { 
  title: string, 
  problem: string, 
  approach: string, 
  tech: string[], 
  impact: string, 
  metrics: string[] 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex justify-between items-start mb-6">
      <h3 className="text-2xl font-bold text-zinc-900">{title}</h3>
      <div className="flex gap-3">
        <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Github size={20} /></a>
        <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><ExternalLink size={20} /></a>
      </div>
    </div>
    
    <div className="space-y-6">
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">The Problem</h4>
        <p className="text-zinc-600 leading-relaxed">{problem}</p>
      </div>
      
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Approach & Tech</h4>
        <div className="flex flex-wrap gap-2 mb-3">
          {tech.map(t => (
            <span key={t} className="px-3 py-1 bg-zinc-100 text-zinc-700 text-xs font-medium rounded-full">{t}</span>
          ))}
        </div>
        <p className="text-zinc-600 leading-relaxed">{approach}</p>
      </div>
      
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
        <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Impact & Metrics</h4>
        <ul className="space-y-2">
          {metrics.map((m, i) => (
            <li key={i} className="flex items-start gap-2 text-emerald-800 text-sm">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const ExperienceItem = ({ role, company, period, bullets }: { role: string, company: string, period: string, bullets: string[] }) => (
  <div className="relative pl-8 border-l border-zinc-200 pb-12 last:pb-0">
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-zinc-900" />
    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4">
      <h3 className="text-xl font-bold text-zinc-900">{role}</h3>
      <span className="text-sm font-mono text-zinc-400">{period}</span>
    </div>
    <p className="text-zinc-500 font-medium mb-4">{company}</p>
    <ul className="space-y-3">
      {bullets.map((b, i) => (
        <li key={i} className="text-zinc-600 text-sm leading-relaxed flex gap-2">
          <span className="text-zinc-300">•</span>
          {b}
        </li>
      ))}
    </ul>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-bottom border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tight text-lg">R. Yaligar</span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-500">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          </div>
          <a 
            href="mailto:rakeshyaligar37@gmail.com"
            className="bg-zinc-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-40 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold uppercase tracking-widest mb-8">
            <Users size={14} />
            <span>HR & Business Analytics Specialist</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 mb-6 leading-[1.1]">
            Bridging Human Capital with <span className="text-zinc-400">Data-Driven Insights.</span>
          </h1>
          <p className="text-xl text-zinc-500 mb-10 leading-relaxed">
            BBA student specializing in HR and Business Analytics. I transform complex talent data into actionable strategies for recruitment and engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#projects" 
              className="bg-zinc-900 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all"
            >
              View Projects <ArrowRight size={18} />
            </a>
            <a 
              href="#" 
              className="bg-white border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-zinc-50 transition-all"
            >
              <FileText size={18} /> Download Resume
            </a>
          </div>
        </motion.div>
      </Section>

      {/* About Section */}
      <Section id="about" className="bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Strategic Positioning</h2>
            <p className="text-zinc-600 text-lg leading-relaxed mb-8">
              I am a Business Administration student with an 8.5 CGPA, focused on the intersection of human behavior and quantitative analysis. My goal is to modernize HR operations through systematic record management and predictive analytics.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-zinc-900 mb-2">Core Strengths</h4>
                <ul className="text-sm text-zinc-500 space-y-2">
                  <li>• Recruitment Optimization</li>
                  <li>• Data Visualization</li>
                  <li>• Workflow Efficiency</li>
                  <li>• Strategic Reporting</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-zinc-900 mb-2">Academic Focus</h4>
                <ul className="text-sm text-zinc-500 space-y-2">
                  <li>• HR Management</li>
                  <li>• Digital Marketing</li>
                  <li>• Business Analytics</li>
                  <li>• Power BI</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Technical Stack</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Analytics (Power BI, Excel)</span>
                  <span className="text-zinc-400">90%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-900 w-[90%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">HR Operations & Recruitment</span>
                  <span className="text-zinc-400">85%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-900 w-[85%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Programming (Python, Java, C++)</span>
                  <span className="text-zinc-400">75%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <div className="h-full bg-zinc-900 w-[75%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects" className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">Featured Case Studies</h2>
          <p className="text-zinc-500">Proof of work through data-driven problem solving.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <ProjectCard 
            title="Consumer Research Analysis"
            problem="Identifying shifts in consumer behavior and purchasing patterns to drive strategic business recommendations."
            approach="Conducted primary market research, collected survey data, and utilized Power BI for multi-dimensional visualization."
            tech={["Power BI", "MS Excel", "Market Research"]}
            impact="Delivered a structured analytical report with 5+ strategic suggestions for business growth."
            metrics={[
              "Analyzed data from 100+ survey participants",
              "Identified 3 key purchasing triggers",
              "Reduced reporting time by 40% using automated Power BI dashboards"
            ]}
          />
          <ProjectCard 
            title="Portfolio Management Competition"
            problem="Optimizing asset allocation to maximize returns while managing risk in a simulated market environment."
            approach="Applied financial analysis principles to select and manage a diverse portfolio of assets."
            tech={["Financial Analysis", "Risk Management", "Excel"]}
            impact="Awarded 'Winner' at the Inter-College Portfolio Management Event."
            metrics={[
              "Outperformed benchmark by 15% in simulation",
              "Maintained 100% compliance with risk constraints",
              "Presented strategy to a panel of industry experts"
            ]}
          />
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" className="bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Professional Experience</h2>
            <p className="text-zinc-400">Impact-focused roles and ownership.</p>
          </div>
          <div className="max-w-3xl">
            <ExperienceItem 
              role="HR / Operations Intern"
              company="The Print House"
              period="2024 - Present"
              bullets={[
                "Optimized recruitment workflow by screening and organizing 200+ candidate resumes, reducing initial review time by 25%.",
                "Architected a structured digital record management system for employee documentation, ensuring 100% data integrity.",
                "Facilitated seamless onboarding for new hires, improving the 'First Week' satisfaction score through proactive communication.",
                "Identified and eliminated bottlenecks in internal documentation processes, increasing administrative efficiency."
              ]}
            />
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-6">
              <BarChart3 className="text-zinc-900" />
            </div>
            <h3 className="text-xl font-bold mb-4">HR & Business Tools</h3>
            <ul className="space-y-2 text-zinc-500">
              <li>Power BI (Advanced)</li>
              <li>MS Excel (Macros/VLOOKUP)</li>
              <li>MS Office Suite</li>
              <li>Recruitment Support Systems</li>
            </ul>
          </div>
          <div>
            <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-6">
              <Terminal className="text-zinc-900" />
            </div>
            <h3 className="text-xl font-bold mb-4">Programming</h3>
            <ul className="space-y-2 text-zinc-500">
              <li>Python (Data Analysis)</li>
              <li>Java</li>
              <li>C++</li>
            </ul>
          </div>
          <div>
            <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-6">
              <Users className="text-zinc-900" />
            </div>
            <h3 className="text-xl font-bold mb-4">Core Competencies</h3>
            <ul className="space-y-2 text-zinc-500">
              <li>Talent Acquisition</li>
              <li>Employee Engagement</li>
              <li>Report Preparation</li>
              <li>Digital Marketing</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Certifications & Achievements */}
      <Section className="bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Trophy className="text-zinc-400" size={24} /> Achievements
            </h2>
            <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
              <p className="font-bold text-zinc-900">Winner – Portfolio Management Competition</p>
              <p className="text-sm text-zinc-500 mt-1">Inter-College Event | Demonstrated superior financial modeling and risk assessment skills.</p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <CheckCircle2 className="text-zinc-400" size={24} /> Certifications
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 border border-zinc-100 rounded-xl">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold">DM</div>
                <div>
                  <p className="font-bold text-sm">Digital Marketing Certification</p>
                  <p className="text-xs text-zinc-400">Professional Credential</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-zinc-100 rounded-xl">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold">BC</div>
                <div>
                  <p className="font-bold text-sm">Basic Computer Certification</p>
                  <p className="text-xs text-zinc-400">Foundational Skills</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-zinc-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to optimize your HR operations?</h2>
          <p className="text-zinc-400 text-lg mb-10">
            I am currently seeking an HR Internship where I can contribute to talent acquisition and data-driven engagement strategies.
          </p>
          <a 
            href="mailto:rakeshyaligar37@gmail.com"
            className="inline-flex items-center gap-2 bg-white text-zinc-900 px-10 py-5 rounded-full font-bold text-lg hover:bg-zinc-100 transition-all"
          >
            <Mail size={20} /> rakeshyaligar37@gmail.com
          </a>
          <div className="flex justify-center gap-6 mt-12">
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Linkedin /></a>
            <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Github /></a>
          </div>
        </div>
      </Section>

      {/* Recruiter's Guide / SEO / Suggestions */}
      <Section className="bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* SEO Bio */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-2">
                <Search size={14} /> SEO Bio (LinkedIn & Google)
              </h3>
              <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm">
                <p className="text-zinc-600 text-sm leading-relaxed italic">
                  "Rakesh M Yaligar is a high-potential Business Administration student specializing in Human Resources and Business Analytics. With an 8.5 CGPA and hands-on experience as an HR Intern at The Print House, Rakesh bridges the gap between talent management and data-driven decision-making. Proficient in Power BI, MS Excel, and Python, he excels at optimizing recruitment workflows, visualizing employee engagement metrics, and streamlining administrative operations. A winner of inter-college portfolio management competitions, Rakesh combines financial acumen with strategic HR positioning. Seeking opportunities in Talent Acquisition, HR Analytics, and People Operations to drive organizational efficiency through quantitative insights and systematic record management."
                </p>
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-2">
                <Lightbulb size={14} /> 10x Your Portfolio
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border border-zinc-200 flex gap-4">
                  <div className="text-emerald-500 shrink-0"><CheckCircle2 size={20} /></div>
                  <div>
                    <p className="font-bold text-sm">Add a Live Dashboard</p>
                    <p className="text-xs text-zinc-500">Embed a public Power BI report showing a mock 'Employee Turnover Analysis' to prove your visualization skills.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-zinc-200 flex gap-4">
                  <div className="text-amber-500 shrink-0"><CheckCircle2 size={20} /></div>
                  <div>
                    <p className="font-bold text-sm">Quantify the 'Winner' Status</p>
                    <p className="text-xs text-zinc-500">Mention how many teams you competed against (e.g., 'Winner out of 50+ teams') to show scale.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-zinc-200 flex gap-4">
                  <div className="text-blue-500 shrink-0"><CheckCircle2 size={20} /></div>
                  <div>
                    <p className="font-bold text-sm">Remove 'Basic' Language</p>
                    <p className="text-xs text-zinc-500">Replace 'Assisted in' with 'Executed' or 'Optimized' to show ownership rather than just support.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 text-center text-zinc-400 text-xs border-t border-zinc-100">
        <p>© 2026 Rakesh M Yaligar. Built for Impact.</p>
      </footer>
    </div>
  );
}
