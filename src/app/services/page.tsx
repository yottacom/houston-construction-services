import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services | Houston Construction Services',
  description: 'Comprehensive construction services including general contracting, commercial construction, government projects, renovations, and project management.',
};

const services = [
  {
    id: 'general-contracting',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'General Contracting',
    shortDesc: 'Complete construction management from start to finish',
    fullDesc: 'Our general contracting services cover every aspect of your construction project. From initial planning and permitting to final inspections and handover, we manage all subcontractors, materials, and timelines to ensure seamless project delivery.',
    features: [
      'Full project management and oversight',
      'Subcontractor coordination and management',
      'Permitting and regulatory compliance',
      'Quality control and inspections',
      'Budget management and cost control',
      'Timeline optimization',
    ],
  },
  {
    id: 'commercial-construction',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Commercial Construction',
    shortDesc: 'Expert construction for business and commercial spaces',
    fullDesc: 'We specialize in commercial construction projects of all sizes. Whether you need a new office building, retail space, restaurant, or warehouse, our team delivers high-quality construction that meets your business needs and timeline.',
    features: [
      'Office buildings and corporate spaces',
      'Retail stores and shopping centers',
      'Restaurants and hospitality venues',
      'Warehouses and industrial facilities',
      'Medical and healthcare facilities',
      'Educational institutions',
    ],
  },
  {
    id: 'government-projects',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    title: 'Government Projects',
    shortDesc: 'Certified contractor for public sector construction',
    fullDesc: 'As a certified MBE, SBE, and DBE contractor, we are qualified to bid on and execute government construction projects at the federal, state, and local levels. We understand the unique requirements of public sector work and maintain full compliance with all regulations.',
    features: [
      'Federal government contracts',
      'State and local municipal projects',
      'School and educational facilities',
      'Infrastructure and transportation',
      'Public safety buildings',
      'Parks and recreational facilities',
    ],
  },
  {
    id: 'renovation-remodeling',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: 'Renovation & Remodeling',
    shortDesc: 'Transform existing spaces to meet new needs',
    fullDesc: 'Revitalize your existing spaces with our comprehensive renovation and remodeling services. We work with you to reimagine and transform commercial properties, updating them for modern use while respecting structural integrity and building codes.',
    features: [
      'Interior renovations and buildouts',
      'Exterior facade improvements',
      'ADA compliance upgrades',
      'Energy efficiency retrofits',
      'Historical restoration',
      'Space reconfiguration',
    ],
  },
  {
    id: 'project-management',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: 'Project Management',
    shortDesc: 'Professional oversight for construction success',
    fullDesc: 'Our project management services ensure your construction project runs smoothly from conception to completion. We provide expert oversight, clear communication, and strategic planning to keep your project on track and within budget.',
    features: [
      'Comprehensive project planning',
      'Schedule development and monitoring',
      'Cost estimation and budget tracking',
      'Risk assessment and mitigation',
      'Stakeholder communication',
      'Progress reporting and documentation',
    ],
  },
  {
    id: 'pre-construction',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Pre-Construction Services',
    shortDesc: 'Strategic planning before ground breaks',
    fullDesc: 'Set your project up for success with our pre-construction services. We work with you during the planning phase to analyze feasibility, develop accurate estimates, and create a roadmap for successful project execution.',
    features: [
      'Feasibility studies and analysis',
      'Cost estimation and value engineering',
      'Site evaluation and assessment',
      'Constructability reviews',
      'Scheduling and phasing plans',
      'Permit and regulatory research',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-primary hero-pattern py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Comprehensive Construction Solutions
            </h1>
            <p className="text-xl text-gray-300">
              From initial planning to final walkthrough, Houston Construction Services delivers end-to-end construction solutions tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="bg-[#f7fafc] p-8 rounded-2xl border border-gray-100 card-hover group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-xl flex items-center justify-center mb-6 group-hover:from-[#d97706] group-hover:to-[#b8860b] transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1a202c] mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.shortDesc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-12 bg-[#f7fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`py-16 ${index !== services.length - 1 ? 'border-b border-gray-200' : ''}`}
            >
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-xl flex items-center justify-center mr-4">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-[#1a202c]">{service.title}</h2>
                  </div>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {service.fullDesc}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <svg className="w-5 h-5 text-[#d97706] mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-3xl flex items-center justify-center">
                    <div className="text-center text-white opacity-50">
                      {service.icon}
                      <p className="mt-4 text-sm">Service Image</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mt-3 mb-4">
              The Houston Construction Services Difference
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
                title: 'Certified Excellence',
                desc: 'MBE, SBE, and DBE certified for government and enterprise contracts',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'On-Time Delivery',
                desc: 'Proven track record of meeting deadlines without compromising quality',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Competitive Pricing',
                desc: 'Fair, transparent pricing with no hidden costs or surprises',
              },
              {
                icon: (
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: 'Expert Team',
                desc: 'Experienced professionals committed to your project success',
              },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1a202c] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-primary hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your construction project. We'll provide a free consultation and detailed estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#d97706] to-[#b8860b] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all"
            >
              Request a Quote
            </Link>
            <a
              href="tel:+18324448300"
              className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (832) 444-8300
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
