import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ChevronRight,
  GraduationCap,
  Award,
  Cog,
  Landmark,
  Building2,
  Lightbulb,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ScrollReveal';
import {
  siteSettings,
  timelineItems,
  whyENPCards,
  engineeringJourney,
  departments,
  partners,
  historicPartners,
  leadership,
} from '@/data/enpData';

const iconMap: Record<string, React.ElementType> = {
  'graduation-cap': GraduationCap,
  award: Award,
  cog: Cog,
  landmark: Landmark,
  'building-2': Building2,
  lightbulb: Lightbulb,
};

export function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/2348EDA6-A593-49BD-A98F-A529C5062C09.jpg"
            alt="ENP Historical Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
        >
          <div className="max-w-3xl">
            {/* Logo Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
                <img
                  src="/images/6D19C8B8-431F-4644-8910-3C277BE6A52B.jpg"
                  alt="ENP Logo"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <span className="font-serif text-lg font-semibold text-white tracking-wide">
                  {siteSettings.shortName}
                </span>
                <span className="block text-xs text-muted-foreground uppercase tracking-wider">
                  National Polytechnic School of Algiers
                </span>
              </div>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6"
            >
              The Best School for
              <span className="block text-primary">Engineering Formation</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-muted-foreground mb-4"
            >
              Why is it the best?
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base text-silver/80 leading-relaxed mb-10 max-w-2xl"
            >
              For nearly a century, ENP has stood as the pinnacle of engineering education in Algeria. 
              Our rigorous curriculum, selective admission, and deep industry connections produce engineers 
              who shape the nation's infrastructure, energy sector, and technological future. Here, merit 
              is rewarded, excellence is expected, and legacy is built.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                Explore ENP
                <ChevronRight className="w-4 h-4" />
              </a>
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
              >
                1CPST Resources
              </Link>
              <Link
                to="/success-guide"
                className="inline-flex items-center gap-2 px-6 py-3 text-muted-foreground hover:text-white font-medium transition-colors"
              >
                Success Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section id="about" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Our History
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
                A Century of Engineering Legacy
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                From the Institut Industriel d'Algerie in 1925 to the modern National Polytechnic School, 
                our journey has been one of continuous excellence.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/30 to-transparent" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timelineItems.map((item, index) => (
                <ScrollReveal key={item.year} delay={index * 0.1}>
                  <div
                    className={`relative flex items-start gap-8 ${
                      index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Content */}
                    <div className="flex-1 lg:text-right pl-12 lg:pl-0 lg:pr-12">
                      <div
                        className={`glass-card rounded-xl p-6 ${
                          index % 2 === 0 ? 'lg:ml-auto' : 'lg:mr-auto'
                        } max-w-md`}
                      >
                        <span className="font-serif text-2xl font-semibold text-primary">
                          {item.year}
                        </span>
                        <h3 className="text-white font-medium mt-2">{item.event}</h3>
                        <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                    {/* Spacer for alternating layout */}
                    <div className="hidden lg:block flex-1" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why ENP Section */}
      <section className="py-24 lg:py-32 bg-navy-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Excellence Defined
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
                Why ENP Stands Out
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyENPCards.map((card) => {
              const Icon = iconMap[card.icon];
              return (
                <StaggerItem key={card.title}>
                  <div className="glass-card rounded-xl p-6 hover-lift h-full">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Engineering Journey Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Your Path
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
                The 5-Year Engineering Journey
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative">
              {/* Connection Line */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {engineeringJourney.map((stage, index) => (
                  <motion.div
                    key={stage.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="glass-card rounded-xl p-6 text-center hover-lift relative z-10">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border border-primary/30">
                        <span className="text-primary font-serif font-semibold text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-primary text-xs font-medium uppercase tracking-wider">
                        {stage.year}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-white mt-2">
                        {stage.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-2">{stage.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-24 lg:py-32 bg-navy-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Specializations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
                Departments & Engineering Fields
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <StaggerItem key={dept.name}>
                <div className="glass-card rounded-lg p-5 hover-lift">
                  <h3 className="font-serif text-base font-semibold text-white">{dept.name}</h3>
                  <p className="text-muted-foreground text-xs mt-2">{dept.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Partners Marquee Section */}
      <section className="py-16 border-y border-white/10 overflow-hidden">
        <ScrollReveal>
          <div className="text-center mb-10">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Trusted By
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-2">
              Partnership Ecosystem
            </h2>
          </div>
        </ScrollReveal>

        {/* Marquee */}
        <div className="relative">
          <div className="flex animate-marquee">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="flex-shrink-0 mx-6 px-6 py-3 glass-card rounded-full"
              >
                <span className="text-sm text-muted-foreground whitespace-nowrap">{partner}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Historic Partners */}
        <ScrollReveal delay={0.3}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
            <p className="text-center text-xs text-muted-foreground/60 mb-4">Historic Links</p>
            <div className="flex flex-wrap justify-center gap-3">
              {historicPartners.map((partner) => (
                <span
                  key={partner}
                  className="px-4 py-2 text-xs text-muted-foreground/80 border border-white/10 rounded-lg"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Leadership Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Visionaries
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3">
                Leadership & Notable Figures
              </h2>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {leadership.map((person) => (
              <StaggerItem key={person.name}>
                <div className="glass-card rounded-xl p-6 text-center hover-lift h-full">
                  <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border-2 border-primary/30">
                    <span className="font-serif text-2xl font-semibold text-primary">
                      {person.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-white">{person.name}</h3>
                  <span className="text-primary text-xs font-medium">{person.role}</span>
                  <p className="text-muted-foreground text-xs mt-3 leading-relaxed">
                    {person.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Campus Culture Section */}
      <section className="py-24 lg:py-32 bg-navy-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img
                    src="/images/9864C1B5-0047-480A-8771-C58FDA04D876.jpg"
                    alt="ENP Campus"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden border-4 border-background hidden lg:block">
                  <img
                    src="/images/BFB70607-D0B0-42C2-8513-0095473FF00F.jpg"
                    alt="ENP Building"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <span className="text-primary text-sm font-medium uppercase tracking-wider">
                Life at ENP
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-3 mb-6">
                Campus Culture & Academic Atmosphere
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The ENP campus is more than a collection of buildings—it is a living ecosystem of 
                  intellectual curiosity and engineering passion. From early morning study sessions 
                  in the library to late-night problem-solving in the dormitories, the atmosphere 
                  is one of collective ambition.
                </p>
                <p>
                  Students form tight-knit study groups, sharing knowledge and supporting each other 
                  through the challenges of the preparatory cycle. The culture is competitive but 
                  collaborative: your classmates are your rivals in exams and your allies in understanding.
                </p>
                <p>
                  Clubs and societies span robotics, programming, entrepreneurship, and more. 
                  Annual events bring the entire school together, creating memories that last a lifetime. 
                  At ENP, you don't just earn a degree—you become part of a tradition.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                Begin Your Journey
              </h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Whether you're a prospective student or already enrolled, we have resources to help you succeed.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <ScrollReveal delay={0.1}>
              <Link
                to="/resources"
                className="group glass-card rounded-xl p-8 hover-lift block"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                  <GraduationCap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-3">
                  1CPST Resources
                </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                  Access course materials, TD solutions, curated YouTube channels, and study advice 
                  for all first-year preparatory subjects.
                </p>
                <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                  Explore Resources
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Link
                to="/success-guide"
                className="group glass-card rounded-xl p-8 hover-lift block"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-3">
                  Success Guide
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  A comprehensive guide to thriving in your first preparatory year. Learn effective 
                  study strategies, time management, and exam preparation.
                </p>
                <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                  Read the Guide
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
