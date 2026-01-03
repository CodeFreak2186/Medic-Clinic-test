'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';
import { Header, Footer } from '@/components/layout';
import {
  CounterAnimation,
  AnimatedSection,
  ScrollProgress,
  FloatingShapes,
  Card3D,
  MagneticButton
} from '@/components/motion';

// Services data
const services = [
  {
    id: 1,
    title: 'General Consultation',
    description: 'Comprehensive health assessments and medical consultations for all ages.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    color: '#0062d6',
  },
  {
    id: 2,
    title: 'Health Checkup',
    description: 'Complete health screening packages with detailed reports and analysis.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    color: '#16a34a',
  },
  {
    id: 3,
    title: 'Specialist Care',
    description: 'Access to top specialists across cardiology, neurology, and more.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    color: '#7c3aed',
  },
  {
    id: 4,
    title: 'Emergency Services',
    description: '24/7 emergency care with rapid response and critical care facilities.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    color: '#dc2626',
  },
  {
    id: 5,
    title: 'Diagnostic Services',
    description: 'State-of-the-art diagnostic facilities with quick and accurate results.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9h6M9 15h6M9 12h6" />
      </svg>
    ),
    color: '#0891b2',
  },
  {
    id: 6,
    title: 'Preventive Care',
    description: 'Personalized preventive health programs to keep you healthy long-term.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    color: '#059669',
  },
];

// Stats data
const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 25000, suffix: '+', label: 'Happy Patients' },
  { value: 50, suffix: '+', label: 'Expert Doctors' },
  { value: 98, suffix: '%', label: 'Success Rate' },
];

// Why choose us data
const whyChooseUs = [
  {
    title: 'Expert Medical Team',
    description: 'Board-certified doctors and specialists leading their fields with decades of experience.',
  },
  {
    title: 'Modern Facilities',
    description: 'State-of-the-art equipment in comfortable, hygienic, and welcoming environments.',
  },
  {
    title: 'Patient-Centric Care',
    description: 'Personalized treatment plans designed around your unique health needs and lifestyle.',
  },
  {
    title: 'Easy Online Booking',
    description: 'Book appointments 24/7 with our seamless online scheduling system.',
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const whyChooseRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [heroProgress, setHeroProgress] = useState(0);

  useEffect(() => {
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      // Smooth Hero entrance animation
      if (heroContentRef.current) {
        const heroElements = heroContentRef.current.querySelectorAll('.hero-animate');
        gsap.fromTo(
          heroElements,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
          }
        );
      }

      // Hero scroll-triggered parallax and fade
      if (heroRef.current && heroContentRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            setHeroProgress(self.progress);
            if (heroContentRef.current) {
              gsap.set(heroContentRef.current, {
                y: self.progress * 100,
                scale: 1 - self.progress * 0.1,
                opacity: 1 - self.progress * 1.5,
              });
            }
          },
        });
      }

      // Services stagger animation with 3D reveal
      if (servicesRef.current) {
        gsap.fromTo(
          servicesRef.current.querySelectorAll('.service-card'),
          { y: 100, opacity: 0, rotateX: -15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.08,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: servicesRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats dramatic entrance
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          { y: 80, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            duration: 0.8,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Why choose us slide in
      if (whyChooseRef.current) {
        gsap.fromTo(
          whyChooseRef.current.querySelectorAll('.why-card'),
          { x: -100, opacity: 0, rotateY: -10 },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: whyChooseRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // CTA dramatic reveal
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 120, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header />

      <main>
        {/* ===== HERO SECTION ===== */}
        <section
          ref={heroRef}
          className="section"
          style={{
            background: 'var(--gradient-hero)',
            minHeight: '100vh',
            position: 'relative',
          }}
        >
          <FloatingShapes variant="hero" />

          <div
            ref={heroContentRef}
            className="section-inner"
            style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--space-6)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {/* Badge */}
            <div
              className="hero-animate"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.625rem 1.25rem',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(12px)',
                borderRadius: 'var(--radius-full)',
                boxShadow: 'var(--shadow-md)',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: 'var(--foreground)',
                border: '1px solid rgba(255, 255, 255, 0.5)',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  boxShadow: '0 0 8px rgba(34, 197, 94, 0.5)',
                }}
              />
              Trusted by 25,000+ patients across India
            </div>

            {/* Main Heading */}
            <h1
              className="hero-animate"
              style={{
                maxWidth: '900px',
                fontSize: 'clamp(2.75rem, 7vw, 5rem)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                color: 'var(--foreground)',
              }}
            >
              Premium Healthcare
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--medical-blue-600), var(--medical-blue-400))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                For Every Family
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="hero-animate"
              style={{
                maxWidth: '580px',
                fontSize: '1.1875rem',
                color: 'var(--neutral-700)',
                lineHeight: 1.7,
              }}
            >
              Experience world-class medical care with compassion and expertise.
              Book appointments, access specialists, and manage your health journey seamlessly.
            </p>

            {/* CTA Buttons */}
            <div
              className="hero-animate"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-4)',
                justifyContent: 'center',
                marginTop: 'var(--space-2)',
              }}
            >
              <MagneticButton href="/appointment" className="btn btn-primary btn-large">
                Book Appointment
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </MagneticButton>
              <MagneticButton href="#services" className="btn btn-secondary btn-large">
                Explore Services
              </MagneticButton>
            </div>

            {/* Feature Pills */}
            <div
              className="hero-animate"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-6)',
                marginTop: 'var(--space-8)',
                justifyContent: 'center',
              }}
            >
              {['24/7 Emergency', 'Online Booking', '50+ Specialists', 'Modern Facilities'].map((feature, i) => (
                <span
                  key={feature}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.875rem',
                    color: 'var(--neutral-700)',
                    fontWeight: 500,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Scroll Indicator - OUTSIDE heroContentRef, direct child of section */}
          <div
            style={{
              position: 'absolute',
              bottom: '2rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              opacity: Math.max(0, 1 - heroProgress * 3),
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <span style={{ fontSize: '0.6875rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 500 }}>
              Scroll to explore
            </span>
            <div
              style={{
                width: '28px',
                height: '44px',
                borderRadius: '14px',
                border: '2px solid rgba(0, 0, 0, 0.1)',
                position: 'relative',
                background: 'rgba(255, 255, 255, 0.5)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px',
                  height: '10px',
                  borderRadius: '2px',
                  background: 'var(--primary)',
                  animation: 'scrollBounce 2s ease-in-out infinite',
                }}
              />
            </div>
          </div>
        </section>

        {/* ===== SERVICES SECTION ===== */}
        <section
          id="services"
          className="section"
          style={{
            background: 'var(--background)',
            position: 'relative',
          }}
        >
          <FloatingShapes variant="minimal" />

          <div className="section-inner">
            <AnimatedSection
              className="text-center"
              style={{ marginBottom: 'var(--space-12)' }}
            >
              <p
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  marginBottom: 'var(--space-3)',
                }}
              >
                Our Services
              </p>
              <h2 style={{ marginBottom: 'var(--space-4)' }}>
                Comprehensive Healthcare
              </h2>
              <p style={{ maxWidth: '550px', margin: '0 auto', color: 'var(--neutral-500)' }}>
                From routine checkups to specialized treatments, we provide complete
                medical care tailored to your needs.
              </p>
            </AnimatedSection>

            <div
              ref={servicesRef}
              className="grid-3"
              style={{ perspective: '1200px' }}
            >
              {services.map((service) => (
                <Card3D key={service.id} className="service-card">
                  <div
                    className="icon-box"
                    style={{
                      marginBottom: 'var(--space-4)',
                      background: `linear-gradient(135deg, ${service.color}15, ${service.color}08)`,
                      color: service.color,
                    }}
                  >
                    {service.icon}
                  </div>
                  <h4 style={{ marginBottom: 'var(--space-2)', fontSize: '1.125rem' }}>
                    {service.title}
                  </h4>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--neutral-500)', margin: 0 }}>
                    {service.description}
                  </p>
                </Card3D>
              ))}
            </div>
          </div>
        </section>

        {/* ===== STATS SECTION ===== */}
        <section
          ref={statsRef}
          className="section"
          style={{
            background: 'linear-gradient(135deg, var(--medical-blue-600) 0%, var(--medical-blue-700) 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `
                radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)
              `,
              pointerEvents: 'none',
            }}
          />

          <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
            <div className="grid-4">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card stat-item">
                  <div className="stat-number" style={{ color: 'white', WebkitTextFillColor: 'white' }}>
                    <CounterAnimation
                      endValue={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                      once
                    />
                  </div>
                  <div className="stat-label" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== WHY CHOOSE US SECTION ===== */}
        <section
          id="about"
          className="section"
          style={{ background: 'var(--neutral-50)', position: 'relative' }}
        >
          <FloatingShapes variant="minimal" />

          <div className="section-inner">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: 'var(--space-12)',
                alignItems: 'center',
              }}
            >
              {/* Left Content */}
              <AnimatedSection animation="fadeInLeft">
                <p
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: 'var(--space-3)',
                  }}
                >
                  Why Choose Us
                </p>
                <h2 style={{ marginBottom: 'var(--space-4)' }}>
                  Your Health Is Our
                  <br />
                  <span
                    style={{
                      background: 'linear-gradient(135deg, var(--medical-blue-600), var(--medical-green-500))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Top Priority
                  </span>
                </h2>
                <p style={{ color: 'var(--neutral-600)', marginBottom: 'var(--space-6)' }}>
                  With over 15 years of experience, MediCare has been a trusted healthcare
                  partner for thousands of families. We combine medical expertise with
                  genuine compassion.
                </p>
                <MagneticButton href="/appointment" className="btn btn-primary">
                  Schedule a Visit
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticButton>
              </AnimatedSection>

              {/* Right Cards */}
              <div
                ref={whyChooseRef}
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
              >
                {whyChooseUs.map((item, index) => (
                  <div
                    key={index}
                    className="card why-card"
                    style={{
                      display: 'flex',
                      gap: 'var(--space-4)',
                      alignItems: 'flex-start',
                      padding: 'var(--space-5)',
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, var(--accent), rgba(10, 125, 255, 0.15))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        flexShrink: 0,
                      }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h4 style={{ marginBottom: '0.25rem', fontSize: '1rem' }}>
                        {item.title}
                      </h4>
                      <p style={{ fontSize: '0.875rem', color: 'var(--neutral-500)', margin: 0 }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA SECTION ===== */}
        <section
          className="section"
          style={{ background: 'var(--background)' }}
        >
          <div
            ref={ctaRef}
            className="section-inner"
            style={{
              background: 'linear-gradient(135deg, var(--medical-blue-600) 0%, var(--medical-blue-700) 50%, var(--medical-blue-800) 100%)',
              borderRadius: 'var(--radius-3xl)',
              padding: 'var(--space-16) var(--space-8)',
              textAlign: 'center',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 30px 60px -15px rgba(0, 98, 214, 0.3)',
            }}
          >
            {/* Background effect */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `
                  radial-gradient(ellipse at 30% 0%, rgba(255,255,255,0.15) 0%, transparent 50%),
                  radial-gradient(ellipse at 70% 100%, rgba(255,255,255,0.08) 0%, transparent 50%)
                `,
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ marginBottom: 'var(--space-4)', color: 'white' }}>
                Ready to Take Control of Your Health?
              </h2>
              <p
                style={{
                  maxWidth: '500px',
                  margin: '0 auto',
                  marginBottom: 'var(--space-8)',
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '1.0625rem',
                }}
              >
                Book your appointment today and experience healthcare the way it should be—
                personalized, professional, and always patient-first.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
                <MagneticButton
                  href="/appointment"
                  className="btn btn-large"
                  style={{ background: 'white', color: 'var(--primary)' }}
                >
                  Book Appointment Now
                </MagneticButton>
                <MagneticButton
                  href="https://wa.me/919876543210"
                  className="btn btn-large"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: 'white',
                    border: '2px solid rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CONTACT SECTION ===== */}
        <section
          id="contact"
          className="section"
          style={{ background: 'var(--neutral-50)' }}
        >
          <div className="section-inner">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: 'var(--space-8)',
              }}
            >
              {/* Contact Info */}
              <AnimatedSection animation="fadeInLeft">
                <p
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: 'var(--space-3)',
                  }}
                >
                  Contact Us
                </p>
                <h2 style={{ marginBottom: 'var(--space-4)' }}>
                  Get In Touch
                </h2>
                <p style={{ color: 'var(--neutral-600)', marginBottom: 'var(--space-6)' }}>
                  Have questions? We&apos;re here to help. Reach out through any of
                  these channels.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  {[
                    {
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      ),
                      title: 'Address',
                      content: '123 Medical Plaza, Sector 15\nMumbai, Maharashtra 400001',
                    },
                    {
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                      ),
                      title: 'Phone',
                      content: '+91 98765 43210',
                    },
                    {
                      icon: (
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12,6 12,12 16,14" />
                        </svg>
                      ),
                      title: 'Hours',
                      content: 'Mon - Fri: 9AM - 8PM\nSat: 9AM - 5PM',
                    },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                      <div className="icon-box" style={{ width: '48px', height: '48px' }}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.9375rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--neutral-500)', margin: 0, whiteSpace: 'pre-line' }}>
                          {item.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* Map */}
              <AnimatedSection animation="fadeInRight">
                <div
                  style={{
                    width: '100%',
                    height: '400px',
                    borderRadius: 'var(--radius-2xl)',
                    overflow: 'hidden',
                    border: '1px solid rgba(0,0,0,0.04)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                  />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style jsx global>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); opacity: 1; }
          50% { transform: translateX(-50%) translateY(12px); opacity: 0.5; }
        }
      `}</style>
    </>
  );
}
