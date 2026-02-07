import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Houston Construction Services',
  description: 'Learn about Houston Construction Services, led by CEO Ray Gutierrez. A certified MBE, SBE, and DBE general contractor serving Houston.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-primary hero-pattern py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
              Building Excellence Since Day One
            </h1>
            <p className="text-xl text-gray-300">
              Houston Construction Services is a certified minority-owned general contractor committed to delivering exceptional construction projects across the Greater Houston area.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-3xl flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-24 h-24 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-gray-300">CEO Photo</p>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[#d97706] to-[#b8860b] text-white p-6 rounded-2xl shadow-2xl">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>

            <div>
              <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mt-3 mb-6">
                Meet Ray Gutierrez, CEO
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Ray Gutierrez founded Houston Construction Services with a vision to bring excellence, integrity, and unmatched quality to the construction industry. With deep roots in Houston and a passion for building, Ray has grown the company into a trusted partner for both government agencies and commercial enterprises.
                </p>
                <p>
                  Under Ray's leadership, Houston Construction Services has earned certifications as a Minority Business Enterprise (MBE), Small Business Enterprise (SBE), and Disadvantaged Business Enterprise (DBE). These certifications reflect our commitment to diversity and our qualification to serve on major public and private construction projects.
                </p>
                <p>
                  Our team brings together experienced professionals who share a commitment to quality craftsmanship, safety, and customer satisfaction. We take pride in every project we undertake, treating each as an opportunity to build lasting relationships and showcase our expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#f7fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#1a202c] mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of safety, quality, and integrity. We are committed to building strong relationships with our clients, employees, and community.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-[#d97706] to-[#b8860b] rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#1a202c] mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the premier general contractor in the Greater Houston area, recognized for our commitment to excellence, innovation, and sustainable building practices. We strive to set the standard for quality construction while creating opportunities for growth and development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Certifications</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mt-3 mb-4">
              Certified for Excellence
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our certifications demonstrate our commitment to diversity and our qualification to serve on major public and private construction projects.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* MBE */}
            <div className="bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8a] p-10 rounded-3xl text-white text-center card-hover">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl font-bold">MBE</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Minority Business Enterprise</h3>
              <p className="text-gray-300 leading-relaxed">
                Certified minority-owned business, supporting diversity and inclusion in the construction industry. This certification opens doors to government and corporate contracts with diversity requirements.
              </p>
            </div>

            {/* SBE */}
            <div className="bg-gradient-to-br from-[#d97706] to-[#b8860b] p-10 rounded-3xl text-white text-center card-hover">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl font-bold">SBE</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Small Business Enterprise</h3>
              <p className="text-gray-200 leading-relaxed">
                Recognized small business bringing agility, personalized service, and competitive pricing. We provide the attention to detail that larger contractors often cannot match.
              </p>
            </div>

            {/* DBE */}
            <div className="bg-gradient-to-br from-[#1a202c] to-[#2d3748] p-10 rounded-3xl text-white text-center card-hover">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl font-bold">DBE</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Disadvantaged Business Enterprise</h3>
              <p className="text-gray-300 leading-relaxed">
                Federal certification for government contract opportunities. This certification qualifies us for federally-funded transportation and infrastructure projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-[#f7fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#d97706] font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a202c] mt-3 mb-4">
              What Drives Us
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🏗️', title: 'Quality', desc: 'Excellence in every detail of construction' },
              { icon: '🤝', title: 'Integrity', desc: 'Honest, transparent business practices' },
              { icon: '⚡', title: 'Efficiency', desc: 'On-time, on-budget project delivery' },
              { icon: '🛡️', title: 'Safety', desc: 'Zero compromise on workplace safety' },
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center card-hover">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-[#1a202c] mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 gradient-primary hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let's Build Something Great Together
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to start your next construction project? Contact us today to discuss how we can help.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#d97706] to-[#b8860b] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all"
          >
            Contact Us Today
          </a>
        </div>
      </section>
    </>
  );
}
