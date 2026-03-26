'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { useRef } from 'react'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EventPlanningBusiness',
  name: 'Céleste Events',
  description: 'Dubai\'s premier luxury event design studio specializing in weddings, corporate galas, brand launches, and bespoke experiences.',
  url: 'https://celeste-events.vercel.app',
  telephone: '+971-4-000-0008',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Building 8, Dubai Design District (d3)',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.1857,
    longitude: 55.2842,
  },
  image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80',
  priceRange: 'AED 50,000 - AED 2,000,000+',
}

const services = [
  {
    title: 'Weddings',
    desc: 'Not a wedding package — a visual language built around two people. We design the entrance, the table, the light at golden hour, the farewell arch. Guests don\'t just attend. They remember.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
    stats: '200+ weddings designed',
  },
  {
    title: 'Corporate Galas',
    desc: 'Your annual gala should feel like a statement, not a dinner. We translate brand identity into spatial design — from the arrival moment to the last lighting cue of the evening.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    stats: '85+ corporate clients',
  },
  {
    title: 'Brand Launches',
    desc: 'The first impression of your product happens in a room. We design that room — the scent, the sound, the reveal sequence, the press photograph. Everything intentional.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    stats: '60+ brand activations',
  },
  {
    title: 'Private Celebrations',
    desc: 'A milestone deserves a backdrop that matches it. We design intimate celebrations with the same rigour as our largest productions — because the guest count never determines the standard.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    stats: '150+ private events',
  },
]

const portfolioImages = [
  { url: 'https://images.unsplash.com/photo-1478146059778-26028b07395a', alt: 'Luxury wedding ceremony setup' },
  { url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3', alt: 'Grand ballroom event' },
  { url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622', alt: 'Elegant table setting' },
  { url: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329', alt: 'Floral arrangement detail' },
  { url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a', alt: 'Outdoor garden ceremony' },
  { url: 'https://images.unsplash.com/photo-1549451371-64aa98a6f660', alt: 'Corporate gala dinner' },
]

const testimonials = [
  {
    name: 'Sheikha Mariam Al Nahyan',
    role: 'Private Client, Abu Dhabi',
    text: 'Céleste transformed our family celebration into something beyond imagination. Every detail was impeccable — from the custom floral installations to the final farewell. They don\'t plan events; they create memories.',
  },
  {
    name: 'James Hartington',
    role: 'VP Marketing, Cartier Middle East',
    text: 'We\'ve worked with event agencies across the region. Céleste is in a league of their own. Our product launch generated three times the press coverage we anticipated. Flawless execution.',
  },
  {
    name: 'Nadia & Khalid Al Maktoum',
    role: 'Wedding Clients, Dubai',
    text: 'Our wedding was featured in Vogue Arabia and Harper\'s Bazaar. That says everything. Céleste didn\'t just meet our expectations — they redefined what we thought was possible.',
  },
  {
    name: 'Sophie Laurent',
    role: 'Head of Events, LVMH Gulf',
    text: 'Céleste understands luxury at a molecular level. Their attention to detail, vendor relationships, and ability to manage high-profile guests is unmatched in the region.',
  },
]

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'We listen. Your vision, your story, your non-negotiables. Every great event starts with understanding.' },
  { num: '02', title: 'Concept', desc: 'A bespoke creative direction — mood boards, colour palettes, spatial design, and narrative arc. Presented for your approval.' },
  { num: '03', title: 'Design', desc: 'Detailed blueprints, vendor coordination, custom fabrication, floral architecture, lighting design, and menu curation.' },
  { num: '04', title: 'Production', desc: 'On-site installation, real-time management, and seamless coordination. You arrive as a guest at your own event.' },
]

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#0C0F1A]/90 backdrop-blur-md border-b border-[#C9A96E]/10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          <span className="font-display text-xl text-[#C9A96E] tracking-[0.15em]">Céleste</span>
          <span className="text-[#9B9DAA] text-[10px] tracking-[0.4em] uppercase">Events & Design</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center gap-8 text-xs tracking-[0.15em] text-[#9B9DAA]"
        >
          <a href="#services" className="hover:text-[#C9A96E] transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-[#C9A96E] transition-colors">Portfolio</a>
          <a href="#process" className="hover:text-[#C9A96E] transition-colors">Process</a>
          <a href="#contact" className="border border-[#C9A96E] text-[#C9A96E] px-6 py-2 hover:bg-[#C9A96E] hover:text-[#0C0F1A] transition-all">Enquire</a>
        </motion.div>
      </nav>

      {/* HERO — Editorial, large format */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=85"
            alt="Céleste Events luxury setup"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0F1A]/70 via-[#0C0F1A]/40 to-[#0C0F1A]/80" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="w-16 h-px bg-[#C9A96E]" />
            <p className="text-[#C9A96E] text-xs tracking-[0.5em] uppercase">Event Design · Dubai</p>
            <div className="w-16 h-px bg-[#C9A96E]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-[#FAF7F0] mb-6 leading-[1.05]"
          >
            We don&apos;t plan<br />
            events. We <em className="text-[#C9A96E]">design</em><br />
            them.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[#9B9DAA] text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Floral architecture. Bespoke lighting narratives. Tables that make guests stop mid-conversation to look.
            Every element considered — nothing left to chance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a href="#contact" className="bg-[#C9A96E] text-[#0C0F1A] px-10 py-4 font-semibold text-sm tracking-[0.15em] uppercase hover:bg-[#E0C185] transition-colors">
              Begin Your Brief
            </a>
            <a href="#portfolio" className="border border-[#C9A96E]/40 text-[#C9A96E] px-10 py-4 font-semibold text-sm tracking-[0.15em] uppercase hover:border-[#C9A96E] transition-colors">
              See the Work
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-0 left-0 right-0 z-10 bg-[#0C0F1A]/80 backdrop-blur-sm border-t border-[#C9A96E]/10"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-wrap gap-8 justify-center md:justify-between text-sm">
            {[
              { val: '500+', label: 'Events Produced' },
              { val: '12', label: 'Years of Excellence' },
              { val: 'AED 2B+', label: 'Combined Event Value' },
              { val: '100%', label: 'Client Satisfaction' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="font-display text-2xl text-[#C9A96E]">{item.val}</p>
                <p className="text-[#9B9DAA] text-xs tracking-wider">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="section-pad bg-[#0C0F1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-[#C9A96E]" />
                <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">The Studio</p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-[#FAF7F0] mb-6 leading-tight">
                Most planners<br />
                coordinate. <em className="text-[#C9A96E]">We art-direct.</em>
              </h2>
              <p className="text-[#9B9DAA] mb-5 leading-relaxed text-lg">
                Layla Mansouri founded Céleste in 2014 after working with the world&apos;s top floral architects
                and set designers. She had one conviction: an event should feel like it was designed,
                not organised.
              </p>
              <p className="text-[#9B9DAA] mb-8 leading-relaxed">
                Today, our 45-person studio covers everything from spatial concept to day-of production.
                We work with a curated network of florists, lighting designers, chefs, and fabricators
                who share one standard: if a guest can&apos;t remember how a space made them feel,
                we haven&apos;t done our job.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { val: 'Vogue Arabia', label: 'Featured in' },
                  { val: '45+', label: 'Team members' },
                  { val: '7', label: 'Design awards' },
                  { val: 'Dubai, d3', label: 'Studio location' },
                ].map((item) => (
                  <div key={item.label} className="border-l-2 border-[#C9A96E]/30 pl-4">
                    <p className="font-display text-xl text-[#C9A96E]">{item.val}</p>
                    <p className="text-[#9B9DAA] text-xs tracking-wider">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80"
                  alt="Céleste Events floral design"
                  width={600}
                  height={750}
                  className="object-cover w-full"
                />
                <div className="absolute top-6 right-6 bg-[#C9A96E] text-[#0C0F1A] px-4 py-2 text-xs font-bold uppercase tracking-wider">
                  Est. 2014
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad bg-[#141829]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-px bg-[#C9A96E]" />
              <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">The Canvas</p>
              <div className="w-16 h-px bg-[#C9A96E]" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-[#FAF7F0]">
              Every occasion<br />is a <em className="text-[#C9A96E]">different brief.</em>
            </h2>
          </motion.div>

          <div className="space-y-12">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}
              >
                <div className={`relative aspect-[4/3] overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 bg-[#C9A96E] text-[#0C0F1A] px-4 py-1.5 text-xs font-bold tracking-wider">
                    {service.stats}
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                  <h3 className="font-display text-3xl md:text-4xl text-[#FAF7F0] mb-4">{service.title}</h3>
                  <p className="text-[#9B9DAA] leading-relaxed text-lg">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="section-pad bg-[#0C0F1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-px bg-[#C9A96E]" />
              <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">Selected Work</p>
              <div className="w-16 h-px bg-[#C9A96E]" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-[#FAF7F0]">
              Rooms we have<br /><em className="text-[#C9A96E]">transformed.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {portfolioImages.map((img, i) => (
              <motion.div
                key={img.alt}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative overflow-hidden group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                style={{ aspectRatio: i === 0 ? '1/1' : '1/1' }}
              >
                <Image
                  src={`${img.url}?w=800&q=80`}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0C0F1A]/0 group-hover:bg-[#C9A96E]/10 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[#0C0F1A]/90">
                  <p className="text-[#FAF7F0] text-sm font-medium">{img.alt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section-pad bg-[#141829]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-px bg-[#C9A96E]" />
              <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">How We Work</p>
              <div className="w-16 h-px bg-[#C9A96E]" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl text-[#FAF7F0]">
              From brief<br />to <em className="text-[#C9A96E]">breathtaking.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <span className="font-display text-6xl text-[#C9A96E]/15 absolute -top-4 -left-2">{step.num}</span>
                <div className="pt-12">
                  <div className="w-12 h-px bg-[#C9A96E] mb-4" />
                  <h3 className="font-display text-xl text-[#FAF7F0] mb-3">{step.title}</h3>
                  <p className="text-[#9B9DAA] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-[#0C0F1A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-px bg-[#C9A96E]" />
              <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">Client Voices</p>
              <div className="w-16 h-px bg-[#C9A96E]" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-[#FAF7F0]">
              They trusted us<br />with <em className="text-[#C9A96E]">the day that mattered.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 bg-[#141829] border border-[#C9A96E]/10 hover:border-[#C9A96E]/25 transition-colors"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} className="text-[#C9A96E] text-sm">★</span>
                  ))}
                </div>
                <p className="text-[#9B9DAA] leading-relaxed mb-6 text-lg italic font-display">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#C9A96E] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#0C0F1A] font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#FAF7F0]">{t.name}</p>
                    <p className="text-[#C9A96E] text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-[#141829]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-[#C9A96E]" />
                <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase">Begin Your Journey</p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-[#FAF7F0] mb-6 leading-tight">
                Tell us what<br />
                you&apos;re <em className="text-[#C9A96E]">imagining.</em>
              </h2>
              <p className="text-[#9B9DAA] mb-10 leading-relaxed text-lg">
                We take on a limited number of events each year. If you have a date and a vision —
                even a half-formed one — let&apos;s talk. The best events start before anything is decided.
              </p>
              <div className="space-y-6">
                {[
                  { icon: '📍', label: 'Studio', val: 'Building 8, Dubai Design District (d3)' },
                  { icon: '📞', label: 'Phone', val: '+971 4 000 0008' },
                  { icon: '✉️', label: 'Email', val: 'hello@celesteevents.ae' },
                  { icon: '⏰', label: 'Consultations', val: 'By appointment · Sun – Thu' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-xl mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-[#C9A96E] text-xs tracking-wider uppercase mb-1">{item.label}</p>
                      <p className="text-[#9B9DAA]">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <form
                action="https://formspree.io/f/placeholder"
                method="POST"
                className="space-y-5"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                      placeholder="Your surname"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Event Type</label>
                  <select
                    name="eventType"
                    className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                  >
                    <option>Wedding</option>
                    <option>Corporate Gala</option>
                    <option>Brand Launch</option>
                    <option>Private Celebration</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Event Date</label>
                    <input
                      type="date"
                      name="date"
                      className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Guest Count</label>
                    <select
                      name="guests"
                      className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors"
                    >
                      <option>Under 50</option>
                      <option>50 – 150</option>
                      <option>150 – 300</option>
                      <option>300 – 500</option>
                      <option>500+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[#9B9DAA] text-xs uppercase tracking-wider mb-2 block">Your Vision</label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full bg-[#1A1E30] border border-[#C9A96E]/15 text-[#FAF7F0] px-4 py-3 focus:outline-none focus:border-[#C9A96E] transition-colors resize-none"
                    placeholder="Tell us about your dream event — theme, venue preferences, must-haves..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C9A96E] text-[#0C0F1A] py-4 font-bold text-sm tracking-[0.15em] uppercase hover:bg-[#E0C185] transition-colors"
                >
                  Send Your Brief
                </button>
              </form>
            </motion.div>
          </div>

          {/* Google Maps */}
          <div className="mt-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.0!2d55.2634!3d25.1867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69e73fc3d96f%3A0x1!2sBusiness+Bay%2C+Dubai!5e0!3m2!1sen!2sae!4v1711449600000"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Celeste Events location — Business Bay, Dubai"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0C0F1A] border-t border-[#C9A96E]/10 py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="font-display text-2xl text-[#C9A96E] mb-2">Céleste Events</p>
          <p className="text-[#9B9DAA] text-sm mb-6">Dubai Design District (d3), Dubai, UAE</p>
          <div className="flex justify-center gap-8 text-sm text-[#9B9DAA] mb-6">
            <a href="#services" className="hover:text-[#C9A96E] transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-[#C9A96E] transition-colors">Portfolio</a>
            <a href="#process" className="hover:text-[#C9A96E] transition-colors">Process</a>
            <a href="#contact" className="hover:text-[#C9A96E] transition-colors">Enquire</a>
          </div>
          <p className="text-[#9B9DAA]/30 text-xs">© 2026 Céleste Events. All rights reserved.</p>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/97140000008?text=Hello%20C%C3%A9leste%20Events%2C%20I%20would%20like%20to%20discuss%20an%20upcoming%20event."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] flex items-center justify-center shadow-xl hover:bg-[#1EBE5D] transition-colors"
        aria-label="Contact via WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  )
}
