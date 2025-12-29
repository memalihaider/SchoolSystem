import Link from "next/link";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe, 
  Database,
  CheckCircle,
  ArrowRight,
  Building2,
  UserCheck,
  Wallet,
  CalendarCheck,
  MessageSquare,
  FileCheck
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">ESMS</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900">Features</a>
              <a href="#portals" className="text-slate-600 hover:text-slate-900">Portals</a>
              <a href="#technology" className="text-slate-600 hover:text-slate-900">Technology</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900">Contact</a>
              <Link 
                href="/login" 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Enterprise School<br />
            <span className="text-blue-600">Management System</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            A Complete Role-Based Digital Ecosystem Built with Next.js for Modern Institutions.
            Transform your school into a data-driven, efficient organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/demo" 
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Request Demo <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href="#features" 
              className="px-8 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-lg hover:border-slate-300 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Learn More
            </a>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">1000+</div>
              <div className="text-sm text-slate-600">Schools Managed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">100K+</div>
              <div className="text-sm text-slate-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">99.9%</div>
              <div className="text-sm text-slate-600">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-slate-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose ESMS?</h2>
            <p className="text-xl text-slate-600">Built for enterprise, designed for simplicity</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-8 h-8" />}
              title="Role-Based Access"
              description="Strict access control ensures everyone sees only what they need. From Super Admin to Students."
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8" />}
              title="Real-Time Updates"
              description="No delayed reports. Every action updates instantly across all portals."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-8 h-8" />}
              title="Advanced Analytics"
              description="Make data-driven decisions with comprehensive dashboards and reports."
            />
            <FeatureCard 
              icon={<Database className="w-8 h-8" />}
              title="Centralized Database"
              description="One source of truth for all school data. Multi-branch support included."
            />
            <FeatureCard 
              icon={<Globe className="w-8 h-8" />}
              title="Cloud-Ready"
              description="Access from anywhere. Scalable infrastructure that grows with you."
            />
            <FeatureCard 
              icon={<CheckCircle className="w-8 h-8" />}
              title="Automation First"
              description="Reduce manual work by 60%. Automated attendance, fees, notifications, and more."
            />
          </div>
        </div>
      </section>

      {/* Portals Section */}
      <section id="portals" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">8 Intelligent Portals</h2>
            <p className="text-xl text-slate-600">Each role gets a dedicated, purpose-built experience</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PortalCard 
              icon={<Shield className="w-6 h-6" />}
              title="Super Admin"
              description="System owner command center"
              color="bg-purple-600"
            />
            <PortalCard 
              icon={<Building2 className="w-6 h-6" />}
              title="Principal"
              description="Strategic leadership dashboard"
              color="bg-blue-600"
            />
            <PortalCard 
              icon={<UserCheck className="w-6 h-6" />}
              title="Admin"
              description="Operations backbone"
              color="bg-green-600"
            />
            <PortalCard 
              icon={<BookOpen className="w-6 h-6" />}
              title="Teacher"
              description="Focus on teaching, not paperwork"
              color="bg-orange-600"
            />
            <PortalCard 
              icon={<GraduationCap className="w-6 h-6" />}
              title="Student"
              description="Stay informed and accountable"
              color="bg-pink-600"
            />
            <PortalCard 
              icon={<Users className="w-6 h-6" />}
              title="Parent"
              description="Trust through transparency"
              color="bg-indigo-600"
            />
            <PortalCard 
              icon={<Wallet className="w-6 h-6" />}
              title="Finance"
              description="Enterprise-level control"
              color="bg-emerald-600"
            />
            <PortalCard 
              icon={<UserCheck className="w-6 h-6" />}
              title="HR"
              description="Professional staff management"
              color="bg-cyan-600"
            />
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Complete Feature Set</h2>
            <p className="text-xl text-slate-600">Everything you need in one system</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ModuleCard icon={<CalendarCheck />} title="Smart Attendance" />
            <ModuleCard icon={<FileCheck />} title="Examination Engine" />
            <ModuleCard icon={<BarChart3 />} title="Result Analytics" />
            <ModuleCard icon={<Wallet />} title="Fee Management" />
            <ModuleCard icon={<MessageSquare />} title="Communication Center" />
            <ModuleCard icon={<FileCheck />} title="Document Generator" />
            <ModuleCard icon={<BookOpen />} title="Academic Planning" />
            <ModuleCard icon={<Users />} title="HR Management" />
            <ModuleCard icon={<Database />} title="Audit Logs" />
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Enterprise-Grade Technology</h2>
            <p className="text-xl text-slate-400">Built for performance, security, and scale</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <TechCard title="Next.js" description="Lightning-fast React framework" />
            <TechCard title="PostgreSQL" description="Enterprise database" />
            <TechCard title="Prisma ORM" description="Type-safe data access" />
            <TechCard title="NextAuth" description="Secure authentication" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Institution?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of schools already using ESMS to improve efficiency and outcomes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/demo" 
              className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Schedule a Demo <ArrowRight className="w-5 h-5" />
            </Link>
            <a 
              href="mailto:info@esms.com" 
              className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-6 h-6 text-blue-500" />
                <span className="text-lg font-bold text-white">ESMS</span>
              </div>
              <p className="text-sm">
                Enterprise School Management System - Built for modern institutions
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#portals" className="hover:text-white">Portals</a></li>
                <li><a href="#technology" className="hover:text-white">Technology</a></li>
                <li><a href="/pricing" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/about" className="hover:text-white">About Us</a></li>
                <li><a href="/case-studies" className="hover:text-white">Case Studies</a></li>
                <li><a href="/blog" className="hover:text-white">Blog</a></li>
                <li><a href="/careers" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/docs" className="hover:text-white">Documentation</a></li>
                <li><a href="/help" className="hover:text-white">Help Center</a></li>
                <li><a href="/contact" className="hover:text-white">Contact</a></li>
                <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; 2024 ESMS. All rights reserved. Built with Next.js</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{description}</p>
    </div>
  );
}

function PortalCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-lg transition-all">
      <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}

function ModuleCard({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all">
      <div className="text-blue-600">{icon}</div>
      <span className="font-medium text-slate-900">{title}</span>
    </div>
  );
}

function TechCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-slate-800 rounded-lg flex items-center justify-center text-2xl font-bold text-blue-400 mb-4 mx-auto">
        {title[0]}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
    </div>
  );
}
