/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowUpRight, 
  CheckCircle2, 
  HardHat, 
  Ruler, 
  ClipboardCheck, 
  Home, 
  Building2, 
  Paintbrush,
  ArrowUp,
  Instagram,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';
import { ELALAN_DATA } from './data';
import { Service } from './types';

const IconMap: { [key: string]: React.ElementType } = {
  HardHat,
  Ruler,
  ClipboardCheck,
  Home,
  Building2,
  Paintbrush
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-12 md:mb-16">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-white/60' : 'text-zinc-500'} mb-4 block`}
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-3xl md:text-5xl font-display font-bold tracking-tight ${light ? 'text-white' : 'text-zinc-900'}`}
    >
      {title}
    </motion.h2>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = `https://wa.me/${ELALAN_DATA.whatsapp}?text=${encodeURIComponent("Hello, I found your business online and I'd like to make an inquiry")}`;

  return (
    <div className="min-h-screen font-sans selection:bg-zinc-900 selection:text-white">
      {/* Schema Markup */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": ELALAN_DATA.name,
          "image": ELALAN_DATA.photos[0],
          "@id": ELALAN_DATA.website,
          "url": ELALAN_DATA.website,
          "telephone": ELALAN_DATA.phone,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "9 Macgregor Rd, Ikoyi",
            "addressLocality": "Lagos",
            "postalCode": "106104",
            "addressCountry": "NG"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 6.4514,
            "longitude": 3.4354
          },
          "openingHoursSpecification": Object.entries(ELALAN_DATA.hours).map(([day, time]) => ({
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": day,
            "opens": time.split(' – ')[0],
            "closes": time.split(' – ')[1]
          })),
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": ELALAN_DATA.rating,
            "reviewCount": ELALAN_DATA.reviewCount
          }
        })}
      </script>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-xl md:text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 rounded-sm flex items-center justify-center text-white text-xs">EL</div>
            <span className={scrolled ? 'text-zinc-900' : 'text-zinc-900'}>ELALAN</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'About', 'Gallery', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-zinc-900"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Services', 'About', 'Gallery', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-display font-bold text-zinc-900"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <hr className="border-zinc-100" />
              <div className="flex flex-col gap-4">
                <a href={`tel:${ELALAN_DATA.phone}`} className="flex items-center gap-3 text-zinc-600">
                  <Phone size={18} /> {ELALAN_DATA.phone}
                </a>
                <a href={whatsappLink} className="w-full py-4 bg-[#25D366] text-white rounded-xl flex items-center justify-center gap-2 font-bold">
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={ELALAN_DATA.photos[0]} 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6">
                {ELALAN_DATA.category}
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-bold text-white leading-[1.1] tracking-tight mb-8">
                Building the <span className="text-zinc-400 italic">Future</span> of Nigeria.
              </h1>
              <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
                World-class construction and engineering excellence delivered with precision and integrity.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white text-zinc-900 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-zinc-100 transition-all hover:scale-105"
                >
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
                <a 
                  href="#services"
                  className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
                >
                  View Services <ArrowUpRight size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 hidden md:block"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/40 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-white border-b border-zinc-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-zinc-100 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-zinc-900">
                  {ELALAN_DATA.rating}/5 from {ELALAN_DATA.reviewCount} reviews
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8 md:gap-16 opacity-40 grayscale">
              <span className="text-xl font-display font-bold tracking-tighter">ISO 9001</span>
              <span className="text-xl font-display font-bold tracking-tighter">COREN</span>
              <span className="text-xl font-display font-bold tracking-tighter">NIQS</span>
              <span className="text-xl font-display font-bold tracking-tighter">LCCI</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img 
                  src={ELALAN_DATA.photos[1]} 
                  alt="About ELALAN" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-zinc-900 rounded-2xl p-8 text-white hidden md:flex flex-col justify-end">
                <span className="text-4xl font-display font-bold mb-2">40+</span>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Years of Experience</span>
              </div>
            </motion.div>

            <div>
              <SectionHeading 
                subtitle="Our Legacy" 
                title="Redefining the Skyline of Lagos." 
              />
              <p className="text-lg text-zinc-600 leading-relaxed mb-8">
                {ELALAN_DATA.description}
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-zinc-50 rounded-lg text-zinc-900">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">Quality First</h4>
                    <p className="text-sm text-zinc-500">Uncompromising standards in every brick.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-zinc-50 rounded-lg text-zinc-900">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900 mb-1">Safety Driven</h4>
                    <p className="text-sm text-zinc-500">Zero-accident policy on all our sites.</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 font-bold text-zinc-900 hover:gap-4 transition-all">
                Learn more about our process <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 bg-zinc-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <SectionHeading 
                subtitle="What We Do" 
                title="Comprehensive Construction Solutions." 
              />
            </div>
            <a href={whatsappLink} className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition-colors">
              View all services
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ELALAN_DATA.services.map((service, index) => {
              const Icon = IconMap[service.icon] || HardHat;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-8 bg-white rounded-2xl border border-zinc-100 hover:border-zinc-900 transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-zinc-50 rounded-xl flex items-center justify-center text-zinc-900 mb-6 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-display font-bold mb-4">{service.title}</h3>
                  <p className="text-zinc-500 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <button className="text-sm font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ChevronRight size={16} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading 
            subtitle="Portfolio" 
            title="Our Iconic Projects." 
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {ELALAN_DATA.photos.map((photo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative group overflow-hidden rounded-2xl cursor-pointer ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img 
                  src={photo} 
                  alt={`Project ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-zinc-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-zinc-900">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-32 bg-zinc-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeading 
                light
                subtitle="Why ELALAN" 
                title="The Gold Standard in Construction." 
              />
              <div className="space-y-8">
                {[
                  { title: "Unmatched Expertise", desc: "Decades of experience handling the most complex structural challenges." },
                  { title: "Global Standards", desc: "We bring international construction methodologies to the local market." },
                  { title: "Timely Delivery", desc: "Our project management systems ensure we never miss a deadline." },
                  { title: "Sustainable Building", desc: "Committed to eco-friendly practices and energy-efficient designs." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0 font-display font-bold text-white/40">
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src={ELALAN_DATA.photos[4]} 
                  alt="Construction Site" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -left-10 w-64 h-64 border border-white/10 rounded-2xl -z-10 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <SectionHeading 
              subtitle="Testimonials" 
              title="What Our Clients Say." 
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ELALAN_DATA.testimonials.map((t, i) => (
              <div key={i} className="p-8 bg-zinc-50 rounded-2xl relative">
                <div className="flex items-center gap-1 text-amber-500 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg text-zinc-700 italic mb-8 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900">{t.name}</span>
                  <span className="text-xs text-zinc-400 font-bold uppercase">{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.65484831862!2d3.433211314770208!3d6.451400095332616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b6e5e5e5e5f%3A0x477a7a7a7a7a7a7a!2s9%20Macgregor%20Rd%2C%20Ikoyi%2C%20Lagos!5e0!3m2!1sen!2sng!4v1620000000000!5m2!1sen!2sng" 
          className="w-full h-full border-0 grayscale" 
          allowFullScreen={true} 
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-6 rounded-2xl max-w-xs text-center">
          <MapPin className="mx-auto mb-4 text-zinc-900" size={32} />
          <h4 className="font-bold mb-2">Our Headquarters</h4>
          <p className="text-sm text-zinc-500">{ELALAN_DATA.address}</p>
          <a 
            href="https://maps.google.com/?cid=5147833948038357612" 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs font-bold uppercase tracking-widest text-zinc-900 underline underline-offset-4"
          >
            Get Directions
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <SectionHeading 
                subtitle="Contact Us" 
                title="Let's Build Something Great Together." 
              />
              <p className="text-lg text-zinc-600 mb-10">
                Ready to start your next project? Contact our team for a professional consultation and quote.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-900">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Call Us</p>
                    <a href={`tel:${ELALAN_DATA.phone}`} className="text-xl font-bold text-zinc-900">{ELALAN_DATA.phone}</a>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-900">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Opening Hours</p>
                    <p className="text-xl font-bold text-zinc-900">Mon - Fri: 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-900">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-1">Visit Us</p>
                    <p className="text-xl font-bold text-zinc-900">Ikoyi, Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-50 p-8 md:p-12 rounded-3xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-zinc-900 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-zinc-900 transition-colors" placeholder="+234..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Project Type</label>
                  <select className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-zinc-900 transition-colors appearance-none">
                    <option>Residential Construction</option>
                    <option>Commercial Building</option>
                    <option>Renovation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-zinc-900 transition-colors" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full py-4 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <a href="#" className="text-3xl font-display font-bold tracking-tighter flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-white rounded-sm flex items-center justify-center text-zinc-900 text-sm">EL</div>
                <span>ELALAN</span>
              </a>
              <p className="text-zinc-400 text-lg max-w-md leading-relaxed mb-10">
                Building excellence across Nigeria since 1982. We are committed to shaping the future through innovative engineering and sustainable construction.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Quick Links</h4>
              <ul className="space-y-4 text-zinc-400">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Headquarters</h4>
              <p className="text-zinc-400 leading-relaxed mb-4">
                9 Macgregor Rd, Ikoyi,<br />
                Lagos 106104, Nigeria
              </p>
              <p className="text-zinc-400">{ELALAN_DATA.phone}</p>
              <p className="text-zinc-400">info@elalan.com</p>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-500">
            <p>© 2026 ELALAN Construction Company. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 px-4 py-2 bg-white text-zinc-900 text-sm font-bold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
        </span>
      </a>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-28 right-8 z-50 w-12 h-12 bg-white text-zinc-900 rounded-full flex items-center justify-center shadow-xl border border-zinc-100 hover:bg-zinc-50 transition-colors"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
