import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Projects | Houston Construction Services',
  description: 'View our portfolio of completed commercial and government construction projects across the Greater Houston area.',
};

const projects = [
  {
    id: 1,
    title: 'Harris County Administrative Building',
    category: 'Government',
    location: 'Houston, TX',
    size: '45,000 sq ft',
    description: 'Complete renovation of county administrative offices including ADA compliance upgrades.',
  },
  {
    id: 2,
    title: 'Metro Business Park',
    category: 'Commercial',
    location: 'Spring, TX',
    size: '120,000 sq ft',
    description: 'New construction of a multi-building business park with modern amenities.',
  },
  {
    id: 3,
    title: 'City of Houston Community Center',
    category: 'Government',
    location: 'Houston, TX',
    size: '28,000 sq ft',
    description: 'State-of-the-art community center with gymnasium, meeting rooms, and recreational facilities.',
  },
  {
    id: 4,
    title: 'Westside Medical Plaza',
    category: 'Commercial',
    location: 'Katy, TX',
    size: '65,000 sq ft',
    description: 'Medical office building with specialized healthcare facility requirements.',
  },
  {
    id: 5,
    title: 'HISD Elementary School Renovation',
    category: 'Government',
    location: 'Houston, TX',
    size: '52,000 sq ft',
    description: 'Comprehensive renovation including new HVAC, electrical, and classroom modernization.',
  },
  {
    id: 6,
    title: 'Cypress Creek Retail Center',
    category: 'Commercial',
    location: 'Cypress, TX',
    size: '85,000 sq ft',
    description: 'Mixed-use retail development with anchor tenant buildout and pad site construction.',
  },
];

const categories = ['All', 'Commercial', 'Government'];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-primary hero-pattern py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Our Portfolio</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Featured Projects
            </h1>
            <p className="text-xl text-gray-300">
              Explore our portfolio of successfully completed construction projects across the Greater Houston area.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 py-4 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 font-medium whitespace-nowrap transition-colors ${
                  category === 'All'
                    ? 'text-[#1e3a5f] border-b-2 border-[#d97706]'
                    : 'text-gray-500 hover:text-[#1e3a5f]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-[#f7fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover group"
              >
                {/* Project Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.category === 'Government'
                        ? 'bg-[#1e3a5f] text-white'
                        : 'bg-[#d97706] text-white'
                    }`}>
                      {project.category}
                    </span>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <button className="text-white font-semibold flex items-center">
                      View Project
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1a202c] mb-2">{project.title}</h3>
                  <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {project.location}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      {project.size}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-[#1a202c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">$50M+</div>
              <div className="text-gray-400">Project Value Delivered</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100+</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
              <div className="text-gray-400">On-Time Delivery</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients/Partners Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Trusted By</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mt-3 mb-4">
              Our Clients & Partners
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're proud to work with government agencies, municipalities, and leading commercial enterprises.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              'City of Houston',
              'Harris County',
              'Texas DOT',
              'HISD',
              'Metro Authority',
              'Various Private Clients',
            ].map((client, i) => (
              <div
                key={i}
                className="aspect-[3/2] bg-gray-100 rounded-xl flex items-center justify-center p-4 text-center"
              >
                <span className="text-gray-500 font-medium text-sm">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 gradient-primary hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let's Build Your Next Project
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to add your project to our portfolio? Contact us today to discuss your construction needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#d97706] to-[#b8860b] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
