'use client'

import { useState } from 'react'
import Accordion from '@/components/Accordion'
import JobCard from '@/components/JobCard'
import JobDetailsModal from '@/components/JobDetailsModal'
import Modal from '@/components/Modal'
import ApplicationForm from '@/components/ApplicationForm'

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const benefits = [
    'Daily Buyer & Seller Leads',
    'Advanced CRM & Automation',
    'Luxury Projects Access',
    'Marketing & Branding Support',
    'Mentorship & Weekly Training',
    'Flexible Commission Structure',
    'Supportive Team Culture',
    'Technology Platform Access',
    'Market Insights & Analytics',
  ]

  const stats = [
    { value: '1500+', label: 'qualified leads monthly' },
    { value: '80%', label: 'agents close first deal in 60 days' },
    { value: 'AED 1M+', label: 'monthly closing volume' },
    { value: '10+', label: 'premium developers' },
    { value: '30+', label: 'years leadership experience' },
    { value: '2', label: 'offices (Dubai & Moscow)' },
  ]

  const resources = [
    {
      title: 'CRM & Automation',
      description: 'Advanced tools to manage your pipeline and automate follow-ups.',
    },
    {
      title: 'Daily Buyer & Seller Leads',
      description: 'High-quality, qualified leads delivered to you every day.',
    },
    {
      title: 'Marketing & Branding Support',
      description: 'Professional marketing materials and brand assets to elevate your presence.',
    },
    {
      title: 'Training & Mentorship',
      description: 'Weekly training sessions and one-on-one mentorship from experienced leaders.',
    },
    {
      title: 'Developer Access',
      description: 'Exclusive access to Dubai’s premium developers and luxury projects.',
    },
    {
      title: '24/7 Team Support',
      description: 'Round-the-clock support from a dedicated team committed to your success.',
    },
  ]

  const applicationSteps = [
    {
      step: '1',
      title: 'Submit Application',
      description: 'Fill out our online application form with your details and experience.',
    },
    {
      step: '2',
      title: 'Access Candidate Platform',
      description: 'Receive access to our candidate platform to complete your profile.',
    },
    {
      step: '3',
      title: 'Profile Review (48h)',
      description: 'Our team reviews your application within 48 hours.',
    },
    {
      step: '4',
      title: 'Welcome Internship',
      description: 'Begin your welcome internship to learn our processes and culture.',
    },
    {
      step: '5',
      title: 'Documentation & Onboarding',
      description: 'Complete necessary documentation and structured onboarding program.',
    },
    {
      step: '6',
      title: 'Start Your Journey',
      description: 'Begin your career with daily leads, training, and full team support.',
    },
  ]

  const jobs = [
    {
      title: 'Real Estate Broker – Dubai',
      location: 'Dubai, UAE',
      description: 'Join our team as a real estate broker with access to daily qualified leads, luxury projects, and comprehensive training.',
      fullDescription: 'Alpha Star Properties is seeking motivated and driven Real Estate Brokers to join our boutique luxury brokerage in Dubai. As a broker with us, you will have access to daily qualified buyer and seller leads, exclusive luxury projects from premium developers, and comprehensive training programs designed to accelerate your success in Dubai\'s competitive real estate market. This role is ideal for individuals who are passionate about luxury real estate and committed to building long-term relationships with high-net-worth clients.',
      responsibilities: [
        'Manage daily qualified leads from our advanced CRM system',
        'Build and maintain relationships with luxury property buyers and sellers',
        'Showcase premium properties from Dubai\'s top developers',
        'Negotiate deals and facilitate transactions from start to close',
        'Attend weekly training sessions and mentorship programs',
        'Utilize marketing materials and branding support to elevate your presence',
        'Collaborate with team members to maximize closing opportunities',
      ],
      requirements: [
        'Valid real estate license in Dubai (or willingness to obtain)',
        'Strong communication and interpersonal skills',
        'Passion for luxury real estate and client service',
        'Self-motivated with a drive to succeed',
        'Professional appearance and demeanor',
        'Ability to work in a fast-paced, results-driven environment',
        'Fluent in English; additional languages are a plus',
      ],
      benefits: [
        'Daily qualified buyer and seller leads',
        'Access to 10+ premium developers and luxury projects',
        'Comprehensive onboarding and ongoing training',
        'Weekly mentorship sessions with experienced leaders',
        'Marketing and branding support',
        'Flexible commission structure',
        'Advanced CRM and automation tools',
        'Supportive team culture and 24/7 support',
      ],
    },
    {
      title: 'Senior Broker – Dubai',
      location: 'Dubai, UAE',
      description: 'Lead with experience. Senior brokers receive premium support, higher commission structures, and leadership opportunities.',
      fullDescription: 'We are looking for experienced Senior Real Estate Brokers to join Alpha Star Properties and take on a leadership role within our team. Senior brokers at Alpha Star enjoy premium support, higher commission structures, and opportunities to mentor junior agents while building their own portfolio of luxury real estate transactions. This position is designed for seasoned professionals who have a proven track record in luxury real estate and are ready to leverage our exclusive developer relationships and lead generation system to achieve exceptional results.',
      responsibilities: [
        'Lead high-value luxury real estate transactions',
        'Mentor and support junior brokers in their development',
        'Manage a portfolio of premium clients and properties',
        'Negotiate complex deals with high-net-worth individuals',
        'Represent Alpha Star Properties at exclusive developer events',
        'Contribute to team strategy and business development',
        'Maintain and expand relationships with premium developers',
      ],
      requirements: [
        'Minimum 5 years of experience in luxury real estate',
        'Proven track record of closing high-value transactions',
        'Valid real estate license in Dubai',
        'Strong network of clients and industry contacts',
        'Leadership experience and mentoring capabilities',
        'Excellent negotiation and communication skills',
        'Deep knowledge of Dubai\'s luxury real estate market',
      ],
      benefits: [
        'Premium commission structure with higher earning potential',
        'Priority access to exclusive luxury projects',
        'Leadership and mentoring opportunities',
        'Dedicated support team and resources',
        'Invitations to exclusive developer events',
        'Advanced technology platform and tools',
        'Flexible working arrangements',
        'Recognition and growth opportunities within the company',
      ],
    },
    {
      title: 'Telemarketing Specialist',
      location: 'Dubai, UAE',
      description: 'Support our team by connecting with qualified leads and managing client communications.',
      fullDescription: 'Alpha Star Properties is seeking a professional Telemarketing Specialist to support our brokerage team by connecting with qualified leads and managing client communications. In this role, you will be responsible for reaching out to pre-qualified leads, scheduling appointments for our brokers, and ensuring smooth communication between our team and potential clients. This position is crucial to our lead generation and conversion process, providing essential support that enables our brokers to focus on closing deals.',
      responsibilities: [
        'Contact qualified leads from our CRM system',
        'Schedule appointments and property viewings for brokers',
        'Follow up with prospects and maintain communication',
        'Update CRM with accurate client information and interactions',
        'Qualify leads and identify high-potential opportunities',
        'Support brokers with client relationship management',
        'Maintain professional communication standards',
      ],
      requirements: [
        'Excellent verbal communication skills in English',
        'Professional phone manner and customer service orientation',
        'Ability to work in a fast-paced environment',
        'Strong organizational and time management skills',
        'Proficiency with CRM systems and basic computer skills',
        'Resilience and persistence in reaching out to prospects',
        'Previous telemarketing or sales support experience preferred',
      ],
      benefits: [
        'Competitive salary and performance-based incentives',
        'Structured training and professional development',
        'Supportive team environment',
        'Opportunities for career growth',
        'Regular feedback and coaching',
        'Modern office environment in DIFC',
        'Access to company resources and tools',
      ],
    },
    {
      title: 'Marketing Coordinator',
      location: 'Dubai, UAE',
      description: 'Help shape our brand presence and support agent marketing efforts across digital and traditional channels.',
      fullDescription: 'We are looking for a creative and strategic Marketing Coordinator to join Alpha Star Properties and help shape our brand presence in Dubai\'s luxury real estate market. This role involves supporting our agents with marketing materials, managing our digital presence, and developing campaigns that reflect our boutique, luxury brand identity. The Marketing Coordinator will work closely with our brokers to create compelling marketing content, manage social media channels, and ensure consistent brand messaging across all touchpoints.',
      responsibilities: [
        'Develop marketing materials and brand assets for agents',
        'Manage social media channels and digital marketing campaigns',
        'Create content for website, newsletters, and promotional materials',
        'Coordinate marketing events and developer partnerships',
        'Support brokers with personalized marketing solutions',
        'Monitor and analyze marketing performance metrics',
        'Maintain brand consistency across all channels',
      ],
      requirements: [
        'Bachelor\'s degree in Marketing, Communications, or related field',
        '2+ years of experience in marketing or communications',
        'Strong written and verbal communication skills',
        'Proficiency in social media platforms and digital marketing tools',
        'Creative thinking and attention to detail',
        'Knowledge of luxury brand marketing principles',
        'Experience with content creation and graphic design tools',
      ],
      benefits: [
        'Competitive salary package',
        'Creative freedom and input on brand strategy',
        'Professional development opportunities',
        'Collaborative work environment',
        'Access to premium marketing tools and resources',
        'Opportunity to work with luxury real estate brands',
        'Regular training and skill development',
      ],
    },
  ]

  const faqItems = [
    {
      question: 'What qualifications do I need to apply?',
      answer: 'We welcome candidates with a passion for real estate and a drive to succeed. While prior experience is beneficial, we provide comprehensive training for motivated individuals. A real estate license in Dubai is required, which we can help you obtain during onboarding.',
    },
    {
      question: 'How does the lead generation system work?',
      answer: 'Our advanced CRM system delivers daily qualified buyer and seller leads directly to your dashboard. Leads are pre-screened and matched to your expertise, ensuring you spend time with serious prospects. We generate over 1,500 qualified leads monthly across our team.',
    },
    {
      question: 'What is the commission structure?',
      answer: 'We offer a flexible commission structure designed to reward high performance. Commission rates are competitive and increase with your success. Details are discussed during the application process to ensure transparency and alignment.',
    },
    {
      question: 'What kind of training and support do you provide?',
      answer: 'Every agent receives structured onboarding, weekly training sessions, and ongoing mentorship from experienced leaders. We provide marketing support, CRM training, negotiation skills development, and access to exclusive developer relationships. Our 30+ years of combined leadership experience ensures you learn from the best.',
    },
    {
      question: 'How long does the application process take?',
      answer: 'The application process is streamlined for efficiency. After submitting your application, you’ll receive access to our candidate platform within 24 hours. Profile review takes up to 48 hours. The welcome internship and onboarding typically take 1-2 weeks, after which you can start receiving leads and closing deals.',
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-deep-black text-white-smoke overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ minHeight: '100%', minWidth: '100%', opacity: 0.8 }}
        >
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-deep-black/60 z-0" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 py-24 text-center">
          <h1 className="font-cormorant text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 leading-tight">
            Build Your Real Estate Career in Dubai with Alpha Star Properties
          </h1>
          <p className="text-lg md:text-xl text-marble-gray mb-10 max-w-3xl mx-auto leading-relaxed">
            Join a high-performing brokerage that gives you daily qualified leads, structured onboarding, mentorship, and access to Dubai’s premium developers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => setShowApplicationForm(true)}
              className="px-8 py-4 bg-sand-gold text-deep-black hover:bg-sand-gold/90 transition-colors duration-300 font-medium text-lg"
            >
              Apply Now
            </button>
            <button className="px-8 py-4 border-2 border-white-smoke text-white-smoke hover:bg-white-smoke hover:text-deep-black transition-colors duration-300 font-medium text-lg">
              View Vacancies
            </button>
          </div>
          <p className="text-marble-gray text-sm md:text-base">
            Boutique brokerage. Private access. Serious results.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 px-6 md:px-8 bg-white-smoke">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sand-gold text-sm uppercase tracking-wider mb-4">Who We Are</p>
            <h2 className="font-cormorant text-4xl md:text-5xl text-deep-black mb-8">
              A Luxury Real Estate Brokerage in Dubai
            </h2>
            <p className="text-graphite text-lg leading-relaxed max-w-3xl mx-auto">
              Alpha Star Properties is a boutique real estate brokerage in Dubai focused on high-end projects, exclusive developer access, and curated client service. We empower driven agents with high-quality leads, strong marketing support, and personal mentorship to help them succeed in Dubai’s luxury real estate market.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div
              className="h-64 md:h-80 bg-cover bg-center rounded-sm"
              style={{
                backgroundImage: "url('/images/dubai-1.jpeg')",
              }}
            />
            <div
              className="h-64 md:h-80 bg-cover bg-center rounded-sm"
              style={{
                backgroundImage: "url('/images/dubai-2.webp')",
              }}
            />
          </div>
        </div>
      </section>

      {/* Why Join Our Team */}
      <section className="py-24 px-6 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-graphite text-lg leading-relaxed max-w-3xl mx-auto mb-12">
              At Alpha Star Properties, we give our agents everything they need to succeed in Dubai’s luxury real estate market — from daily qualified leads to powerful training and full marketing support.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-6 border-2 border-sand-gold bg-sand-gold/5 hover:bg-sand-gold/10 transition-all duration-300"
              >
                <p className="font-cormorant text-xl text-deep-black">{benefit}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pt-12 border-t border-marble-gray/20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-cormorant text-3xl md:text-4xl text-sand-gold mb-2">
                  {stat.value}
                </p>
                <p className="text-marble-gray text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 px-6 md:px-8 bg-white-smoke">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-4xl md:text-5xl text-deep-black mb-4">
              Resources That Help You Close More Deals
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white p-8 border border-marble-gray/20 hover:border-sand-gold transition-all duration-300"
              >
                <h3 className="font-cormorant text-2xl text-deep-black mb-4">
                  {resource.title}
                </h3>
                <p className="text-graphite leading-relaxed">
                  {resource.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-24 px-6 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div
              className="w-full md:w-80 h-80 bg-cover bg-center flex-shrink-0 rounded-sm"
              style={{
                backgroundImage: "url('/images/ceo.jpg')",
              }}
            />
            <div>
              <blockquote className="font-cormorant text-2xl md:text-3xl text-deep-black mb-8 leading-relaxed italic">
                "I believe in people who dare to grow. At Alpha Star, we build an environment where every agent feels supported, valued, and confident — and grows faster than they expect."
              </blockquote>
              <p className="font-cormorant text-xl text-sand-gold">
                Elena Yurgeneva — CEO & Owner
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-24 px-6 md:px-8 bg-white-smoke">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-4xl md:text-5xl text-deep-black mb-4">
              How to Apply
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applicationSteps.map((step, index) => (
              <div key={index} className="bg-white p-8 border border-marble-gray/20">
                <div className="flex items-start gap-4 mb-4">
                  <span className="font-cormorant text-4xl text-sand-gold flex-shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-cormorant text-2xl text-deep-black mb-3">
                      {step.title}
                    </h3>
                    <p className="text-graphite leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Open Positions */}
      <section className="py-24 px-6 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-4xl md:text-5xl text-deep-black mb-4">
              Current Open Positions
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {jobs.map((job, index) => (
              <JobCard
                key={index}
                title={job.title}
                location={job.location}
                description={job.description}
                onViewDetails={() => setSelectedJob(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Job Details Modal */}
      {selectedJob !== null && (
        <JobDetailsModal
          isOpen={selectedJob !== null}
          onClose={() => setSelectedJob(null)}
          job={jobs[selectedJob]}
          onApply={() => {
            setSelectedJob(null)
            setShowApplicationForm(true)
          }}
        />
      )}

      {/* Application Form Modal */}
      {showApplicationForm && (
        <Modal isOpen={showApplicationForm} onClose={() => setShowApplicationForm(false)}>
          <ApplicationForm onClose={() => setShowApplicationForm(false)} />
        </Modal>
      )}

      {/* FAQ Section */}
      <section className="py-24 px-6 md:px-8 bg-white-smoke">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-cormorant text-4xl md:text-5xl text-deep-black mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion items={faqItems} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 md:px-8 bg-deep-black text-white-smoke">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-cormorant text-4xl md:text-5xl mb-6">
            Ready to Build Your Career in Dubai?
          </h2>
          <p className="text-lg text-marble-gray mb-10 max-w-2xl mx-auto leading-relaxed">
            Apply now and join a boutique brokerage built on structure, trust, and serious results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => setShowApplicationForm(true)}
              className="px-8 py-4 bg-sand-gold text-deep-black hover:bg-sand-gold/90 transition-colors duration-300 font-medium text-lg"
            >
              Apply Now
            </button>
          </div>
          <p className="text-marble-gray text-sm">
            All applications are confidential.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-graphite text-white-smoke py-16 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-cormorant text-2xl mb-4">Alpha Star Properties</h3>
              <p className="text-marble-gray text-sm mb-2">DIFC, Dubai</p>
              <p className="text-marble-gray text-sm">United Arab Emirates</p>
            </div>
            <div>
              <h4 className="font-cormorant text-xl mb-4">Contact</h4>
              <p className="text-marble-gray text-sm mb-2">
                <a href="mailto:careers@alphastardubai.ae" className="hover:text-sand-gold transition-colors">
                  careers@alphastardubai.ae
                </a>
              </p>
              <p className="text-marble-gray text-sm">
                <a href="https://wa.me/971501234567" className="hover:text-sand-gold transition-colors">
                  WhatsApp Business
                </a>
              </p>
            </div>
            <div>
              <h4 className="font-cormorant text-xl mb-4">Links</h4>
              <ul className="space-y-2 text-sm text-marble-gray">
                <li>
                  <a href="/privacy" className="hover:text-sand-gold transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/careers" className="hover:text-sand-gold transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-sand-gold transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-marble-gray/30 pt-8 text-center">
            <p className="text-marble-gray text-sm font-cormorant">
              Private. Intelligent. Iconic.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

