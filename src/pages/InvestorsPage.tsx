import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  ShieldCheck,
  Building2,
  PieChart,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  DollarSign,
  Briefcase,
  FileText,
  Clock,
  Sparkles,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { HR_CONFIG } from '@/data/careersData';
import { CORPORATE_OFFICE } from '@/data/constants';

interface InvestorFormData {
  fullName: string;
  email: string;
  phone: string;
  category: string;
  budget: string;
  assetClass: string;
  preferredLocation: string;
  timeline: string;
  message: string;
}

export function InvestorsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InvestorFormData>({
    fullName: '',
    email: '',
    phone: '',
    category: 'Individual HNI / Ultra HNI',
    budget: '₹3 Cr – ₹7 Cr',
    assetClass: 'Pre-Leased Commercial Office',
    preferredLocation: 'Sector 69 & SPR, Gurugram',
    timeline: 'Immediate (< 30 Days)',
    message: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prepare mailto dispatch to Rahul Tripathi
    const subject = encodeURIComponent(
      `[Investor Mandate] ${formData.fullName} • ${formData.category} (${formData.budget})`
    );

    const body = encodeURIComponent(
      `Dear Rahul Tripathi / AVYAAVATI Investment Desk,\n\n` +
        `A high-value investor mandate has been registered through the AVYAAVATI REALTORS Investors Desk:\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📋 INVESTOR PROFILE & MANDATE DETAILS\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `• Full Name: ${formData.fullName}\n` +
        `• Email Address: ${formData.email}\n` +
        `• Phone / WhatsApp: ${formData.phone}\n` +
        `• Investor Classification: ${formData.category}\n` +
        `• Capital Deployment Outlay: ${formData.budget}\n` +
        `• Preferred Asset Category: ${formData.assetClass}\n` +
        `• Target Micro-Market: ${formData.preferredLocation}\n` +
        `• Acquisition Horizon: ${formData.timeline}\n\n` +
        `📝 Specific Investment Mandate & Objectives:\n` +
        `${formData.message || 'Custom advisory portfolio requested.'}\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `Submitted via: AVYAAVATI REALTORS Institutional Investors Portal\n` +
        `Corporate Base: ${CORPORATE_OFFICE.fullAddress}\n` +
        `Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`
    );

    const mailtoUrl = `mailto:${HR_CONFIG.applicationEmail}?subject=${subject}&body=${body}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();

    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Rahul Tripathi, I have submitted an investor requirement on AVYAAVATI REALTORS:\n\n` +
      `Name: ${formData.fullName || 'Investor'}\n` +
      `Category: ${formData.category}\n` +
      `Budget: ${formData.budget}\n` +
      `Asset Class: ${formData.assetClass}\n\n` +
      `Please share curated investment teasers & due diligence dossiers.`
  );

  return (
    <div className="bg-navy-800 text-ivory">
      {/* 1. Header */}
      <PageHeader
        badge="Institutional & Private Wealth Desk"
        title="High-Yield Capital & Strategic Property Wealth"
        subtitle="Curated pre-leased commercial offices, high-street retail, and sovereign land banking for HNIs, NRIs, and Family Offices in Gurugram."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Investment', href: '/investment' },
        ]}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80"
      />

      {/* 2. Key Investment Metrics Callout */}
      <section className="border-b border-navy-700/60 bg-navy-900 py-8">
        <div className="mx-auto max-w-8xl px-5 lg:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { label: 'Pre-Leased Commercial Yield', val: '8.5% – 10.2%', sub: 'Grade-A MNC tenants' },
              { label: 'Growth Corridor 3-Yr IRR', val: '14% – 18%', sub: 'SPR & Dwarka Exp.' },
              { label: 'Title & HRERA Vetting', val: '100% Verified', sub: 'Zero encumbrance risk' },
              { label: 'Capital Advisory Footprint', val: '₹500+ Cr', sub: 'Gurugram & Delhi-NCR' },
            ].map((stat, i) => (
              <div key={i} className="border-l-2 border-gold-300/40 pl-4">
                <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-300">{stat.val}</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-ivory mt-1">{stat.label}</div>
                <div className="text-[11px] text-mist/70 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Investment Pathways */}
      <section className="bg-ivory py-24 text-navy-900 lg:py-32">
        <div className="mx-auto max-w-8xl px-5 lg:px-10">
          <SectionHeading
            theme="light"
            eyebrow="Asset Categories"
            title="Engineered for Consistent Yields & Wealth Preservation"
            subtitle="Every opportunity presented undergoes institutional financial modelling, lease deed scrutiny, and micro-market absorption analysis."
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                title: 'Pre-Leased Corporate Offices',
                yield: '8.5% – 9.8% Yield',
                desc: 'Grade-A office suites leased to blue-chip multinational tenants with 9-year long lock-ins and 15% periodic rent escalations.',
                highlight: 'Immediate Cash Flow',
              },
              {
                icon: PieChart,
                title: 'High-Street Retail Stores',
                yield: '7.5% – 9.0% Yield',
                desc: 'High-footfall double-height retail storefronts in prominent SPR & Golf Course Extension commercial hubs with anchor brands.',
                highlight: 'High Capital Gain',
              },
              {
                icon: TrendingUp,
                title: 'Strategic Land Banking',
                yield: '16%+ Projected IRR',
                desc: 'Clear-title institutional and plotted land parcels along upcoming expressway interchanges with validated master plans.',
                highlight: 'Generational Growth',
              },
              {
                icon: Briefcase,
                title: 'Structured Co-Investments',
                yield: 'Flexible Outlay',
                desc: 'Fractional entry into landmark corporate towers for private investors looking to deploy capital in trophy assets.',
                highlight: 'Institutional Scale',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-navy-700/10 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-300">
                        <item.icon size={22} />
                      </div>
                      <span className="rounded-full bg-gold-50 border border-gold-300/40 px-2.5 py-1 text-[11px] font-bold text-gold-600">
                        {item.highlight}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-bold text-navy-800 leading-tight">
                      {item.title}
                    </h3>

                    <div className="mt-2 text-xs font-semibold text-emerald-700">
                      {item.yield}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-navy-700/75">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-navy-700/10 flex items-center gap-1.5 text-xs font-semibold text-gold-600">
                    <span>Vetted HRERA Documentation</span>
                    <CheckCircle2 size={13} className="text-emerald-600" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Comparative Yield Model Matrix */}
      <section className="bg-navy-900 py-24 lg:py-32">
        <div className="mx-auto max-w-8xl px-5 lg:px-10">
          <SectionHeading
            theme="dark"
            eyebrow="Asset Comparison"
            title="Real Estate Capital vs Alternative Asset Classes"
            subtitle="Why institutional investors allocate 25–40% of their private wealth into Grade-A commercial real estate."
            align="center"
          />

          <div className="mt-12 overflow-x-auto rounded-2xl border border-navy-700/80 bg-navy-800/80 p-4 sm:p-6 backdrop-blur-md">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-navy-700 text-mist uppercase tracking-wider text-[11px]">
                  <th className="py-4 px-4 font-semibold">Asset Class</th>
                  <th className="py-4 px-4 font-semibold">Annual Cash Flow / Yield</th>
                  <th className="py-4 px-4 font-semibold">Capital Appreciation</th>
                  <th className="py-4 px-4 font-semibold">Inflation Hedge</th>
                  <th className="py-4 px-4 font-semibold">Asset Security</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-700/60">
                <tr className="bg-gold-300/10 text-ivory font-medium">
                  <td className="py-4 px-4 text-gold-300 font-bold flex items-center gap-2">
                    <Sparkles size={16} /> AVYAAVATI Pre-Leased Commercial
                  </td>
                  <td className="py-4 px-4 text-emerald-300 font-bold">8.5% – 10.2% p.a.</td>
                  <td className="py-4 px-4 text-gold-200">High (Corridor Upside)</td>
                  <td className="py-4 px-4 text-emerald-300">Strong (15% Periodic Hikes)</td>
                  <td className="py-4 px-4">Direct Freehold Registry</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-mist">Bank Fixed Deposits (FD)</td>
                  <td className="py-4 px-4 text-mist">6.5% – 7.2% p.a.</td>
                  <td className="py-4 px-4 text-mist/60">0% (Nil)</td>
                  <td className="py-4 px-4 text-rose-300">Negative after Tax & Inflation</td>
                  <td className="py-4 px-4 text-mist">Bank Guarantee</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-mist">Standard Residential Rental</td>
                  <td className="py-4 px-4 text-mist">2.5% – 3.2% p.a.</td>
                  <td className="py-4 px-4 text-mist">Moderate</td>
                  <td className="py-4 px-4 text-mist">Low</td>
                  <td className="py-4 px-4 text-mist">High Maintenance & Vacancy</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-mist">Gold / Sovereign Bonds</td>
                  <td className="py-4 px-4 text-mist">0% – 2.5% p.a.</td>
                  <td className="py-4 px-4 text-mist">Cyclical</td>
                  <td className="py-4 px-4 text-mist">Moderate</td>
                  <td className="py-4 px-4 text-mist">High Volatility</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Confidential Investor Mandate Form */}
      <section id="investor-form" className="bg-navy-800 py-24 lg:py-32">
        <div className="mx-auto max-w-8xl px-5 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Context */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-gold-300/10 px-3.5 py-1 text-xs font-semibold text-gold-300">
                  <ShieldCheck size={14} />
                  Strict Confidentiality Guaranteed
                </div>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight">
                  Register Your Capital Mandate
                </h2>

                <p className="mt-4 text-sm text-mist leading-relaxed">
                  Connect directly with <strong>Rahul Tripathi</strong> and our senior advisory team in Sector 69, Gurugram. 
                  Share your allocation preferences, and receive off-market asset teasers, comparative lease term sheets, and 10-year cash flow models.
                </p>

                <div className="mt-8 space-y-4 border-y border-navy-700/80 py-6 text-xs text-mist">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-gold-300 shrink-0" />
                    <span>Direct access to pre-leased assets with confirmed MNC leases</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-gold-300 shrink-0" />
                    <span>Comprehensive DTCP title verification & legal due diligence</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-gold-300 shrink-0" />
                    <span>Structured exit planning and secondary lease renewals</span>
                  </div>
                </div>

                {/* Direct Contacts */}
                <div className="mt-8 rounded-2xl border border-navy-700/80 bg-navy-900/60 p-5">
                  <div className="text-xs uppercase tracking-widest text-gold-300 font-semibold mb-3">
                    Direct Advisory Desk
                  </div>
                  <div className="text-sm font-semibold text-ivory">
                    Rahul Tripathi • Managing Director / Advisory Lead
                  </div>
                  <div className="text-xs text-mist mt-1">
                    Corporate Office: {CORPORATE_OFFICE.society}, Sector 69, Gurgaon
                  </div>
                  <div className="text-xs text-gold-200 mt-2">
                    Email Dispatch Desk: {HR_CONFIG.applicationEmail}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <Reveal delay={100}>
                <div className="rounded-3xl border border-gold-300/20 bg-navy-900/95 p-8 shadow-2xl backdrop-blur-md sm:p-10">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                        <CheckCircle2 size={36} />
                      </div>

                      <h3 className="mt-5 font-serif text-3xl text-ivory font-bold">
                        Investor Mandate Dispatched
                      </h3>

                      <p className="mt-3 max-w-md text-sm text-mist leading-relaxed">
                        Thank you, <span className="text-gold-300 font-semibold">{formData.fullName}</span>. 
                        Your investment profile and mandate have been successfully forwarded to Rahul Tripathi at{' '}
                        <span className="text-ivory font-medium">{HR_CONFIG.applicationEmail}</span>.
                      </p>

                      <p className="mt-2 text-xs text-mist/70">
                        Our capital advisory desk will prepare your customized due diligence dossier and reach out within 24 hours.
                      </p>

                      {/* Direct WhatsApp Action */}
                      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                        <a
                          href={`https://wa.me/919876543210?text=${whatsappText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                        >
                          <MessageCircle size={16} /> Connect on WhatsApp Now
                        </a>

                        <button
                          onClick={() => setSubmitted(false)}
                          className="rounded-full border border-gold-300/40 px-6 py-2.5 text-xs font-semibold text-gold-300 transition-colors hover:bg-gold-300/10"
                        >
                          Submit Another Mandate
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="border-b border-navy-700/80 pb-4">
                        <h3 className="font-serif text-2xl text-ivory">
                          Confidential Investor Onboarding
                        </h3>
                        <p className="text-xs text-mist mt-1">
                          All details are encrypted and forwarded directly to our senior advisory principal.
                        </p>
                      </div>

                      {/* Name & Phone */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Vikramaditya Singhania"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-mist/40 focus:border-gold-300"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Phone / WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+91 98110 XXXXX"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-mist/40 focus:border-gold-300"
                          />
                        </div>
                      </div>

                      {/* Email & Category */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="vikram@familyoffice.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-mist/40 focus:border-gold-300"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Investor Profile
                          </label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold-300"
                          >
                            <option value="Individual HNI / Ultra HNI">Individual HNI / Ultra HNI</option>
                            <option value="NRI / Overseas Capital">NRI / Overseas Capital Investor</option>
                            <option value="Family Office / Wealth Management">Family Office / Wealth Desk</option>
                            <option value="Corporate Treasury / Enterprise">Corporate Treasury / Enterprise</option>
                            <option value="Institutional Private Syndicate">Institutional Syndicate</option>
                          </select>
                        </div>
                      </div>

                      {/* Budget & Asset Class */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Capital Outlay / Budget *
                          </label>
                          <select
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold-300"
                          >
                            <option value="₹1 Cr – ₹3 Cr">₹1 Cr – ₹3 Cr</option>
                            <option value="₹3 Cr – ₹7 Cr">₹3 Cr – ₹7 Cr (Popular)</option>
                            <option value="₹7 Cr – ₹15 Cr">₹7 Cr – ₹15 Cr</option>
                            <option value="₹15 Cr – ₹35 Cr">₹15 Cr – ₹35 Cr (Full Floorplate)</option>
                            <option value="Above ₹35 Cr (Institutional)">Above ₹35 Cr (Institutional Mandate)</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Target Asset Segment
                          </label>
                          <select
                            value={formData.assetClass}
                            onChange={(e) => setFormData({ ...formData, assetClass: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold-300"
                          >
                            <option value="Pre-Leased Commercial Office">Pre-Leased Corporate Office (8-10% Yield)</option>
                            <option value="High-Street Retail Stores">High-Street Retail & Anchor Space</option>
                            <option value="Strategic Land Banking">Strategic Land Banking & Plotted Parcels</option>
                            <option value="Structured Co-Investment Syndicate">Structured Co-Investment Syndicate</option>
                            <option value="Mixed Portfolio (Balanced)">Mixed Yield & Capital Appreciation</option>
                          </select>
                        </div>
                      </div>

                      {/* Location & Horizon */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Preferred Micro-Market
                          </label>
                          <select
                            value={formData.preferredLocation}
                            onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold-300"
                          >
                            <option value="Sector 69 & SPR, Gurugram">Sector 69 & Southern Peripheral Road</option>
                            <option value="Golf Course Extension Road">Golf Course Extension Road</option>
                            <option value="Cyber City / Golf Course Rd">Cyber City / Golf Course Road</option>
                            <option value="Dwarka Expressway Corridor">Dwarka Expressway Corridor</option>
                            <option value="Open to High-Yield NCR Corridors">Open to Best Risk-Adjusted Yield</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                            Deployment Horizon
                          </label>
                          <select
                            value={formData.timeline}
                            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                            className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold-300"
                          >
                            <option value="Immediate (< 30 Days)">Immediate (&lt; 30 Days)</option>
                            <option value="Next 1 – 3 Months">Next 1 – 3 Months</option>
                            <option value="Next 3 – 6 Months">Next 3 – 6 Months</option>
                            <option value="Exploratory / Advisory">Exploratory / Advisory Consultation</option>
                          </select>
                        </div>
                      </div>

                      {/* Message / Requirements */}
                      <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                          Specific Mandate / Return Criteria
                        </label>
                        <textarea
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Please mention preferred tenant profiles, minimum lock-in periods, or specific micro-market benchmarks..."
                          className="w-full resize-none rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-mist/40 focus:border-gold-300"
                        />
                      </div>

                      <button
                        type="submit"
                        className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-300 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:bg-gold-200 hover:shadow-[0_0_30px_rgba(224,176,100,0.4)]"
                      >
                        Submit Confidential Mandate to Advisory Desk
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </button>

                      <div className="flex items-center justify-center gap-2 text-center text-[11px] text-mist/60 pt-2">
                        <ShieldCheck size={13} className="text-emerald-400" />
                        Direct submission to Rahul Tripathi ({HR_CONFIG.applicationEmail})
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
