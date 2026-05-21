import { ArrowRight, Zap, Users, BarChart3, Handshake, Star, Check } from 'lucide-react';
import Nav from '../components/ui/Nav';
import Button from '../components/ui/Button';

const stats = [
  { value: '2,400+', label: 'Events hosted' },
  { value: '$1.2M', label: 'In brand partnerships matched' },
  { value: '48K+', label: 'Community members' },
  { value: '94%', label: 'Host satisfaction rate' },
];

const companies = ['Notion', 'Figma', 'Stripe', 'Anthropic', 'Linear', 'Vercel', 'Loom', 'Retool'];

const steps = [
  {
    number: '01',
    title: 'Create your event',
    description:
      'Set up your event in minutes. Add details, ticketing, and open it up for brand partnerships with a single toggle.',
    icon: Zap,
  },
  {
    number: '02',
    title: 'Get matched with brands',
    description:
      'Our algorithm surfaces brands whose audience perfectly overlaps with your attendee community — zero cold outreach.',
    icon: Handshake,
  },
  {
    number: '03',
    title: 'Grow your community',
    description:
      'Track attendance, engagement, and revenue. Build a network that compounds with every event you host.',
    icon: Users,
  },
];

const features = [
  {
    title: 'Event Creation',
    description:
      'Beautiful event pages, flexible ticketing (free or paid), and RSVP management that feels effortless.',
    icon: Zap,
    color: '#1C3A2A',
  },
  {
    title: 'Brand Partnerships',
    description:
      'A curated marketplace of 200+ brands actively looking to sponsor founder and startup events.',
    icon: Handshake,
    color: '#C4A882',
  },
  {
    title: 'Community Graph',
    description:
      'Map your attendee network, see who knows who, and unlock warm intros across your community.',
    icon: Users,
    color: '#1C3A2A',
  },
  {
    title: 'Analytics',
    description:
      'Deep event metrics, cohort retention, sponsor ROI reports — everything you need to make in-person defensible.',
    icon: BarChart3,
    color: '#C4A882',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9F5F0' }}>
      <Nav variant="light" />

      {/* ─── Hero ─── */}
      <section
        className="relative min-h-screen flex items-center pt-16"
        style={{ backgroundColor: '#F9F5F0' }}
      >
        {/* Subtle texture overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #C4A882 0%, transparent 50%), radial-gradient(circle at 80% 20%, #1C3A2A15 0%, transparent 50%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C4A882]/40 bg-white/60 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#1C3A2A] animate-pulse" />
              <span className="text-sm text-[#4A4A4A] font-medium">
                Now live in SF, NYC, Austin & LA
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display text-6xl sm:text-7xl lg:text-8xl font-light text-[#1C3A2A] leading-none tracking-tight mb-6"
            >
              Where startups
              <br />
              <em className="font-medium">build community.</em>
            </h1>

            {/* Sub */}
            <p className="text-xl text-[#4A4A4A] leading-relaxed max-w-2xl mb-10">
              The all-in-one event platform for founders who know that in-person is everything.
              Host events, match with brand partners, and grow a community that compounds.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg" as="a" href="/(app)/events/new">
                Host an event
                <ArrowRight size={18} />
              </Button>
              <Button variant="secondary" size="lg" as="a" href="/(app)/discover">
                Find events near you
              </Button>
            </div>

            {/* Social proof mini */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['N', 'F', 'S', 'A', 'L'].map((letter, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-[#F9F5F0] flex items-center justify-center text-xs font-semibold text-white"
                    style={{
                      backgroundColor: ['#1C3A2A', '#2A5440', '#C4A882', '#8B6E45', '#2C2C2C'][i],
                    }}
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#4A4A4A]">
                <strong className="text-[#2C2C2C]">2,400+ founders</strong> are already hosting on IRLaunch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Social proof bar ─── */}
      <section className="border-y border-[#F0EDE8] bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-sm text-[#4A4A4A] font-medium uppercase tracking-widest mb-8">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 mb-10">
            {companies.map((name) => (
              <span key={name} className="text-lg font-semibold text-[#2C2C2C]/30 tracking-tight">
                {name}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-[#F0EDE8]">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl font-semibold text-[#1C3A2A]">{stat.value}</p>
                <p className="text-sm text-[#4A4A4A] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section id="how-it-works" className="py-24 lg:py-32" style={{ backgroundColor: '#F9F5F0' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm text-[#C4A882] font-medium uppercase tracking-widest mb-3">
              Simple by design
            </p>
            <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1C3A2A]">
              How IRLaunch works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  <div className="mb-6">
                    <span className="font-display text-7xl font-light text-[#1C3A2A]/10">
                      {step.number}
                    </span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#1C3A2A] flex items-center justify-center mb-5 -mt-4">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#2C2C2C] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#4A4A4A] leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Features grid ─── */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm text-[#C4A882] font-medium uppercase tracking-widest mb-3">
              Everything you need
            </p>
            <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1C3A2A]">
              Built for serious hosts
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="group p-8 rounded-2xl border border-[#F0EDE8] hover:border-[#C4A882]/40 hover:shadow-md transition-all duration-300"
                  style={{ backgroundColor: '#F9F5F0' }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: feature.color }}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#2C2C2C] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#4A4A4A] leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Testimonial ─── */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: '#F9F5F0' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-[#C4A882] text-[#C4A882]" />
            ))}
          </div>
          <blockquote className="font-display text-3xl lg:text-4xl font-light text-[#1C3A2A] leading-relaxed mb-10 italic">
            &ldquo;Before IRLaunch, I was using Google Forms and Eventbrite and a spreadsheet to manage
            RSVPs. Now I run our entire community calendar — 3 events a month, two brand partners
            consistently — in one place. The brand matching alone paid for a year of IRLaunch in the
            first deal.&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#1C3A2A] flex items-center justify-center text-white font-semibold">
              JL
            </div>
            <div className="text-left">
              <p className="font-semibold text-[#2C2C2C]">Jamie Lin</p>
              <p className="text-sm text-[#4A4A4A]">Co-founder, Arcadia — SF Bay Area</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA section ─── */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: '#1C3A2A' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-4">
            Ready to build your community?
          </h2>
          <p className="text-[#C4A882] text-lg leading-relaxed mb-10">
            Join the fastest-growing network of startup founders who are betting on in-person.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@startup.com"
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/60 text-sm"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full font-medium text-sm transition-all duration-200"
              style={{ backgroundColor: '#C4A882', color: '#1C3A2A' }}
            >
              Join the waitlist
            </button>
          </form>
          <p className="text-white/40 text-xs mt-4">
            No spam. No credit card. Just community.
          </p>

          {/* Features list */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              'Free to get started',
              'Unlimited events on Pro',
              'Brand matching included',
              'Cancel anytime',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/70">
                <Check size={14} className="text-[#C4A882]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-[#0F2218] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <a href="/" className="font-display text-3xl font-semibold text-white block mb-4">
                Cove
              </a>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                The all-in-one event platform for founders who know that in-person is everything.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
                Product
              </p>
              <ul className="space-y-3">
                {['Features', 'Pricing', 'Changelog', 'Roadmap'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
                Company
              </p>
              <ul className="space-y-3">
                {['About', 'Blog', 'Careers', 'Press'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
                Resources
              </p>
              <ul className="space-y-3">
                {['Docs', 'Community', 'Support', 'Privacy'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">© 2026 IRLaunch Inc. All rights reserved.</p>
            <div className="flex items-center gap-5">
              {/* Instagram */}
              <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              {/* X */}
              <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="X">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.258 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              {/* LinkedIn */}
              <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
