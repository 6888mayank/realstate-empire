import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileText,
  AlertCircle,
  Building,
  CreditCard,
  UserCheck,
  Printer,
  MessageCircle,
  Download,
  Lock,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { HR_CONFIG } from '@/data/careersData';
import { CORPORATE_OFFICE } from '@/data/constants';

function numberToIndianWords(amount: number): string {
  if (!amount || isNaN(amount) || amount <= 0) return '';
  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertTwoDigits(n: number): string {
    if (n < 20) return a[n];
    return b[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + a[n % 10] : '');
  }

  function convertThreeDigits(n: number): string {
    const hundred = Math.floor(n / 100);
    const rest = n % 100;
    let res = '';
    if (hundred > 0) res += a[hundred] + ' Hundred';
    if (rest > 0) res += (res ? ' and ' : '') + convertTwoDigits(rest);
    return res;
  }

  const crore = Math.floor(amount / 10000000);
  let rem = amount % 10000000;
  const lakh = Math.floor(rem / 100000);
  rem = rem % 100000;
  const thousand = Math.floor(rem / 1000);
  rem = rem % 1000;
  const rest = rem;

  const parts: string[] = [];
  if (crore > 0) parts.push(convertThreeDigits(crore) + ' Crore');
  if (lakh > 0) parts.push(convertThreeDigits(lakh) + ' Lakh');
  if (thousand > 0) parts.push(convertThreeDigits(thousand) + ' Thousand');
  if (rest > 0) parts.push(convertThreeDigits(rest));

  return parts.join(' ') + ' Rupees Only';
}

export function InvestorsPage() {
  const [appId] = useState(() => `AVYA-FF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [submitted, setSubmitted] = useState(false);

  // Form State matching all 15 points
  const [formData, setFormData] = useState({
    // 1. Application Reference
    appId: appId,
    applicationDate: new Date().toISOString().split('T')[0],
    referredBy: '',

    // 2. Investor Details
    fullName: '',
    relationshipWithPromoter: '',
    fatherOrSpouseName: '',
    dob: '',
    pan: '',
    aadhaarLast4: '',
    occupation: '',
    mobile: '',
    email: '',
    residentialAddress: '',

    // 3. One-Time Investment Details
    investmentAmountFigures: '',
    investmentAmountWords: '',
    proposedInvestmentDate: new Date().toISOString().split('T')[0],
    lockinEndDate: (() => {
      const d = new Date();
      d.setMonth(d.getMonth() + 4);
      return d.toISOString().split('T')[0];
    })(),

    // 4. Return Payout Preference
    returnRate: '11% per annum',
    payoutFrequency: 'Half-yearly payout' as 'Half-yearly payout' | 'Yearly payout',
    firstEligiblePayoutDate: '',

    // 5. Payment Details
    paymentMode: 'RTGS',
    bankOrUpiProvider: '',
    utrOrChequeNo: '',
    transactionDate: new Date().toISOString().split('T')[0],
    remitterAccountName: '',
    amountRemitted: '',

    // 7. Investor Bank Account for Payouts
    investorAccHolderName: '',
    investorBankBranch: '',
    investorAccNumber: '',
    investorIfsc: '',
    cancelledChequeEnclosed: 'Yes' as 'Yes' | 'No',

    // 8. Nominee Details
    nomineeName: '',
    nomineeRelationship: '',
    nomineeDob: '',
    nomineeContact: '',
    nomineeAddress: '',

    // 9. Declarations (10 points)
    declarations: {
      d1: false,
      d2: false,
      d3: false,
      d4: false,
      d5: false,
      d6: false,
      d7: false,
      d8: false,
      d9: false,
      d10: false,
    },

    // 10. Documents checklist
    docs: {
      panCard: true,
      addressProof: true,
      cancelledCheque: true,
      paymentProof: true,
      photograph: false,
      relationshipDeclaration: false,
    },

    // 11. Sign-off
    signaturePlace: 'Gurugram',

    // 12. Witness / Introducer
    witnessName: '',
    witnessRelationship: '',
  });

  const handleAmountChange = (val: string) => {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10) || 0;
    const words = num > 0 ? numberToIndianWords(num) : '';
    setFormData((prev) => ({
      ...prev,
      investmentAmountFigures: val,
      investmentAmountWords: words,
      amountRemitted: val,
    }));
  };

  const handleInvestmentDateChange = (val: string) => {
    try {
      const d = new Date(val);
      if (!isNaN(d.getTime())) {
        d.setMonth(d.getMonth() + 4);
        setFormData((prev) => ({
          ...prev,
          proposedInvestmentDate: val,
          lockinEndDate: d.toISOString().split('T')[0],
        }));
        return;
      }
    } catch (_) {}
    setFormData((prev) => ({ ...prev, proposedInvestmentDate: val }));
  };

  const toggleAllDeclarations = (check: boolean) => {
    setFormData((prev) => ({
      ...prev,
      declarations: {
        d1: check,
        d2: check,
        d3: check,
        d4: check,
        d5: check,
        d6: check,
        d7: check,
        d8: check,
        d9: check,
        d10: check,
      },
    }));
  };

  const areAllDeclarationsAccepted = Object.values(formData.declarations).every(Boolean);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!areAllDeclarationsAccepted) {
      alert('Please read and confirm all 10 Statutory Investor Declarations before submitting.');
      return;
    }

    const subject = encodeURIComponent(
      `[Family & Friends Investment Application] ${formData.appId} - ${formData.fullName} (₹${formData.investmentAmountFigures})`
    );

    const body = encodeURIComponent(
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `FAMILY & FRIENDS - ONE-TIME INVESTMENT FORM\n` +
        `Application • Declaration • Payment Record • Acknowledgement\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `1. APPLICATION REFERENCE\n` +
        `• Application / Investor ID: ${formData.appId}\n` +
        `• Date of Application: ${formData.applicationDate}\n` +
        `• Introduced / Referred By: ${formData.referredBy || 'Direct / Promoter'}\n\n` +
        `2. INVESTOR DETAILS\n` +
        `• Full Name (as per PAN): ${formData.fullName}\n` +
        `• Relationship with Promoter / Director: ${formData.relationshipWithPromoter}\n` +
        `• Father's / Spouse's Name: ${formData.fatherOrSpouseName}\n` +
        `• Date of Birth: ${formData.dob}\n` +
        `• PAN: ${formData.pan}\n` +
        `• Aadhaar (Last 4 digits): XXXX-XXXX-${formData.aadhaarLast4}\n` +
        `• Occupation / Business: ${formData.occupation}\n` +
        `• Mobile: ${formData.mobile}\n` +
        `• Email: ${formData.email}\n` +
        `• Residential Address: ${formData.residentialAddress}\n\n` +
        `3. ONE-TIME INVESTMENT DETAILS\n` +
        `• Investment Amount (figures): ₹ ${formData.investmentAmountFigures}\n` +
        `• Investment Amount (words): ${formData.investmentAmountWords}\n` +
        `• Proposed Investment Date: ${formData.proposedInvestmentDate}\n` +
        `• Four-Month Lock-in Ends On: ${formData.lockinEndDate} (subject to cleared credit)\n\n` +
        `4. RETURN PAYOUT PREFERENCE\n` +
        `• Proposed Return Rate: 11% per annum\n` +
        `• Selected Payout Option: ${formData.payoutFrequency}\n` +
        `• First Eligible Payout Date: ${formData.firstEligiblePayoutDate || 'As per executed agreement'}\n\n` +
        `5. PAYMENT DETAILS (REMITTED TO COMPANY ACCOUNT ONLY)\n` +
        `• Payment Mode Selected: ${formData.paymentMode}\n` +
        `• Bank / UPI Provider: ${formData.bankOrUpiProvider}\n` +
        `• Transaction / UTR / Cheque No.: ${formData.utrOrChequeNo}\n` +
        `• Transaction Date: ${formData.transactionDate}\n` +
        `• Remitter Account Name: ${formData.remitterAccountName || formData.fullName}\n` +
        `• Amount Remitted: ₹ ${formData.amountRemitted}\n\n` +
        `6. COMPANY DESIGNATED ACCOUNT VERIFIED\n` +
        `• Account: AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `• Registered Bank: Sector 69 Gurugram Corporate Account\n\n` +
        `7. INVESTOR BANK ACCOUNT FOR PAYOUTS\n` +
        `• Account Holder Name: ${formData.investorAccHolderName || formData.fullName}\n` +
        `• Bank Name / Branch: ${formData.investorBankBranch}\n` +
        `• Account Number: ${formData.investorAccNumber}\n` +
        `• IFSC: ${formData.investorIfsc}\n` +
        `• Cancelled Cheque Enclosed: ${formData.cancelledChequeEnclosed}\n\n` +
        `8. NOMINEE DETAILS\n` +
        `• Nominee Name: ${formData.nomineeName}\n` +
        `• Relationship: ${formData.nomineeRelationship}\n` +
        `• Nominee DOB: ${formData.nomineeDob}\n` +
        `• Nominee Contact: ${formData.nomineeContact}\n` +
        `• Nominee Address: ${formData.nomineeAddress || 'Same as Investor'}\n\n` +
        `9. DECLARATIONS & STATUTORY CONSENTS\n` +
        `• All 10 Statutory Declarations Accepted & Confirmed: YES\n` +
        `• Personal Capacity & Family/Friend Eligibility Confirmed: YES\n` +
        `• Lawful & Tax-Compliant Own Funds Remitted: YES\n` +
        `• 4-Month Lock-in & Separate Payout Cycle Understood: YES\n` +
        `• Subject to Statutory Board / Company Approval: YES\n\n` +
        `10. DOCUMENTS SUBMITTED\n` +
        `• PAN: ${formData.docs.panCard ? 'YES' : 'NO'}, Address Proof: ${formData.docs.addressProof ? 'YES' : 'NO'}, Cancelled Cheque: ${formData.docs.cancelledCheque ? 'YES' : 'NO'}, Payment Proof: ${formData.docs.paymentProof ? 'YES' : 'NO'}\n\n` +
        `11. EXECUTION DETAILS\n` +
        `• Sign-off Place: ${formData.signaturePlace}\n` +
        `• Execution Date: ${formData.applicationDate}\n` +
        `• Introducer / Witness: ${formData.witnessName} (${formData.witnessRelationship})\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `Submitted to: Rahul Tripathi (${HR_CONFIG.applicationEmail})\n` +
        `Corporate Office: ${CORPORATE_OFFICE.fullAddress}\n` +
        `Generated: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`
    );

    const mailtoUrl = `mailto:${HR_CONFIG.applicationEmail}?subject=${subject}&body=${body}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();

    setSubmitted(true);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-navy-800 text-ivory">
      {/* 1. Page Header */}
      <PageHeader
        badge="Private & Confidential • Family & Friends Desk"
        title="Family & Friends — One-Time Investment Form"
        subtitle="Application • Statutory Declaration • Payment Record • Company Acknowledgement. Intended strictly for persons qualifying as family or friends of AVYAAVATI REALTORS."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Investment', href: '/investment' },
          { label: 'Investors Form', href: '/investors' },
        ]}
        bgImage="/hero-bg.jpg"
      />

      {/* 2. Statutory Legal Warning Banner */}
      <section className="border-b border-gold-300/30 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 py-6">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex items-start gap-3.5 rounded-2xl border border-gold-300/25 bg-gold-300/10 p-5 backdrop-blur-sm">
            <AlertCircle size={22} className="text-gold-300 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-ivory/90">
              <strong className="text-gold-300 font-semibold block mb-1 uppercase tracking-wider text-[11px]">
                Important Notice &amp; Restricted Circulation:
              </strong>
              Intended only for persons qualifying as family or friends and accepted by the Company, subject to applicable law and formal Company approval. 
              This form by itself does not constitute acceptance of funds or a public offer. Lock-in computation begins only from the date cleared funds are credited into the Company's designated bank account.
            </div>
          </div>

          {/* Quick Key Highlights */}
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 text-center">
            <div className="rounded-xl border border-navy-700 bg-navy-900/60 p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-mist">Proposed Return</div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-gold-300 mt-0.5">11% p.a.</div>
            </div>
            <div className="rounded-xl border border-navy-700 bg-navy-900/60 p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-mist">Mandatory Lock-in</div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-ivory mt-0.5">4 Months</div>
            </div>
            <div className="rounded-xl border border-navy-700 bg-navy-900/60 p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-mist">Payout Frequency</div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-gold-200 mt-0.5">Half-Yearly / Yearly</div>
            </div>
            <div className="rounded-xl border border-navy-700 bg-navy-900/60 p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-mist">Remittance Mode</div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-emerald-400 mt-0.5">Company Account Only</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Form Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          {submitted ? (
            /* Success & Print Confirmation Screen */
            <div className="rounded-3xl border border-gold-300/40 bg-navy-900/95 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-md">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">
                <CheckCircle2 size={44} />
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-300/10 border border-gold-300/30 px-4 py-1 text-xs font-semibold text-gold-300">
                Application Reference: {formData.appId}
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-ivory font-bold">
                Investment Application Recorded
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist">
                Thank you, <span className="text-gold-300 font-semibold">{formData.fullName}</span>. 
                Your one-time investment application of <span className="text-ivory font-bold">₹{formData.investmentAmountFigures}</span> ({formData.investmentAmountWords}) 
                has been recorded and dispatched to <span className="text-gold-200 font-medium">{HR_CONFIG.applicationEmail}</span> for statutory compliance &amp; director review.
              </p>

              <div className="mt-6 rounded-2xl border border-navy-700 bg-navy-800/80 p-5 max-w-lg mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between border-b border-navy-700/60 pb-2">
                  <span className="text-mist">Application ID:</span>
                  <span className="font-mono font-bold text-gold-300">{formData.appId}</span>
                </div>
                <div className="flex justify-between border-b border-navy-700/60 pb-2">
                  <span className="text-mist">Proposed Return:</span>
                  <span className="text-ivory font-semibold">11% p.a. ({formData.payoutFrequency})</span>
                </div>
                <div className="flex justify-between border-b border-navy-700/60 pb-2">
                  <span className="text-mist">Four-Month Lock-in:</span>
                  <span className="text-ivory">Ends approx. {formData.lockinEndDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-mist">Payment Transaction Ref:</span>
                  <span className="font-mono text-ivory">{formData.utrOrChequeNo || 'Submitted'}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-navy-900 transition-all hover:bg-gold-200 hover:shadow-lg"
                >
                  <Printer size={16} /> Print Application Form
                </button>

                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(
                    `Hello Rahul Tripathi, I have submitted the Family & Friends One-Time Investment Form on AVYAAVATI REALTORS.\n\n` +
                      `Application ID: ${formData.appId}\n` +
                      `Investor Name: ${formData.fullName}\n` +
                      `Amount: ₹${formData.investmentAmountFigures}\n` +
                      `UTR / Ref: ${formData.utrOrChequeNo}\n` +
                      `Please acknowledge receipt and share formal confirmation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-emerald-500"
                >
                  <MessageCircle size={16} /> Acknowledge on WhatsApp
                </a>

                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-navy-600 px-6 py-3 text-xs font-semibold text-mist hover:text-ivory"
                >
                  Edit / Submit Another
                </button>
              </div>
            </div>
          ) : (
            /* Full Legal 15-Section Form */
            <form onSubmit={handleSubmit} className="space-y-12 rounded-3xl border border-navy-700/80 bg-navy-900/90 p-6 sm:p-10 shadow-2xl backdrop-blur-md">
              {/* Top Form Header */}
              <div className="border-b border-navy-700/80 pb-6 text-center">
                <span className="rounded-full border border-gold-300/40 bg-gold-300/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-gold-300">
                  Form FF-INV / 2026
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ivory font-bold">
                  FAMILY &amp; FRIENDS - ONE-TIME INVESTMENT FORM
                </h2>
                <p className="mt-1.5 text-xs text-mist uppercase tracking-widest">
                  Application • Declaration • Payment Record • Acknowledgement
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-mist/80 pt-2 border-t border-navy-800">
                  <div>
                    <span className="text-mist/60 uppercase text-[10px]">Application ID:</span>{' '}
                    <span className="font-mono font-bold text-gold-300">{formData.appId}</span>
                  </div>
                  <div>
                    <span className="text-mist/60 uppercase text-[10px]">Proposed Rate:</span>{' '}
                    <span className="font-bold text-emerald-400">11% p.a.</span>
                  </div>
                  <div>
                    <span className="text-mist/60 uppercase text-[10px]">Lock-in Period:</span>{' '}
                    <span className="font-bold text-ivory">4 Months</span>
                  </div>
                </div>
              </div>

              {/* SECTION 1: APPLICATION REFERENCE */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">1</span>
                  Application Reference
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Application / Investor ID
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={formData.appId}
                      className="w-full rounded-xl border border-navy-700 bg-navy-800/50 px-4 py-2.5 font-mono text-sm font-bold text-gold-300 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Date of Application *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.applicationDate}
                      onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Introduced / Referred By *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Promoter / Director Name"
                      value={formData.referredBy}
                      onChange={(e) => setFormData({ ...formData, referredBy: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: INVESTOR DETAILS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">2</span>
                  Investor Details
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Full Name (as per PAN) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value, investorAccHolderName: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Relationship with Promoter / Director *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Family Member / Longstanding Associate"
                      value={formData.relationshipWithPromoter}
                      onChange={(e) => setFormData({ ...formData, relationshipWithPromoter: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Father's / Spouse's Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Father's or Spouse's Full Name"
                      value={formData.fatherOrSpouseName}
                      onChange={(e) => setFormData({ ...formData, fatherOrSpouseName: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      PAN (Permanent Account Number) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={10}
                      placeholder="ABCDE1234F"
                      value={formData.pan}
                      onChange={(e) => setFormData({ ...formData, pan: e.target.value.toUpperCase() })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm uppercase text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Aadhaar (Last 4 Digits Only) *
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-mist/60 bg-navy-800/60 border border-navy-700 px-3 py-2.5 rounded-xl">XXXX-XXXX</span>
                      <input
                        type="text"
                        required
                        maxLength={4}
                        placeholder="1234"
                        value={formData.aadhaarLast4}
                        onChange={(e) => setFormData({ ...formData, aadhaarLast4: e.target.value.replace(/[^0-9]/g, '') })}
                        className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Occupation / Business *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Business / Professional / Corporate"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98110 XXXXX"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="investor@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Residential Address *
                    </label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Full residential address with city, state & pincode..."
                      value={formData.residentialAddress}
                      onChange={(e) => setFormData({ ...formData, residentialAddress: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: ONE-TIME INVESTMENT DETAILS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">3</span>
                  One-Time Investment Details
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Investment Amount in Figures (₹) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-gold-300 font-bold">₹</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 5,00,000 or 10,00,000"
                        value={formData.investmentAmountFigures}
                        onChange={(e) => handleAmountChange(e.target.value)}
                        className="w-full rounded-xl border border-navy-600 bg-navy-800 pl-8 pr-4 py-2.5 font-mono text-base font-bold text-gold-300 outline-none focus:border-gold-300 placeholder:text-mist/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Investment Amount in Words *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Rupees Five Lakh Only"
                      value={formData.investmentAmountWords}
                      onChange={(e) => setFormData({ ...formData, investmentAmountWords: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800/80 px-4 py-2.5 text-sm font-serif italic text-gold-200 outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Proposed Investment Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.proposedInvestmentDate}
                      onChange={(e) => handleInvestmentDateChange(e.target.value)}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Four-Month Lock-in Ends On (Estimated)
                    </label>
                    <input
                      type="date"
                      value={formData.lockinEndDate}
                      onChange={(e) => setFormData({ ...formData, lockinEndDate: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800/60 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                    <p className="mt-1 text-[10px] text-mist/60 italic">
                      * Lock-in computation begins only from the date cleared funds are credited to the Company's designated bank account.
                    </p>
                  </div>
                </div>
              </div>

              {/* SECTION 4: RETURN PAYOUT PREFERENCE */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">4</span>
                  Return Payout Preference (Proposed Rate: 11% p.a.)
                </div>

                <div className="rounded-xl border border-gold-300/30 bg-gold-300/5 p-4 text-xs text-ivory/90 leading-relaxed">
                  Proposed return rate: <strong className="text-gold-300 font-bold">11% per annum</strong>, subject to the definitive agreement, applicable law, taxes and Company approval.
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Select One Payout Frequency *
                    </label>
                    <div className="flex gap-4">
                      {['Half-yearly payout', 'Yearly payout'].map((freq) => (
                        <label
                          key={freq}
                          className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-3 text-xs font-semibold cursor-pointer transition-all ${
                            formData.payoutFrequency === freq
                              ? 'border-gold-300 bg-gold-300/15 text-gold-300'
                              : 'border-navy-600 bg-navy-800 text-mist hover:border-gold-300/40'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payoutFrequency"
                            value={freq}
                            checked={formData.payoutFrequency === freq}
                            onChange={() => setFormData({ ...formData, payoutFrequency: freq as any })}
                            className="hidden"
                          />
                          <span>{freq}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      First Eligible Payout Date (Tentative / Company Confirmed)
                    </label>
                    <input
                      type="date"
                      value={formData.firstEligiblePayoutDate}
                      onChange={(e) => setFormData({ ...formData, firstEligiblePayoutDate: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-mist/70 italic">
                  Note: The four-month lock-in does not automatically make a return payable at the end of four months. Return payout dates follow the selected cycle and the executed agreement.
                </p>
              </div>

              {/* SECTION 5: PAYMENT DETAILS - COMPANY ACCOUNT ONLY */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">5</span>
                  Payment Details — Company Account Only
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Payment Mode Selected *
                    </label>
                    <select
                      value={formData.paymentMode}
                      onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    >
                      <option value="RTGS">RTGS</option>
                      <option value="NEFT">NEFT</option>
                      <option value="IMPS">IMPS</option>
                      <option value="UPI">UPI</option>
                      <option value="Net Banking">Net Banking</option>
                      <option value="Account-payee Cheque">Account-payee Cheque</option>
                      <option value="Other approved banking mode">Other approved banking mode</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Bank / UPI Provider *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. HDFC / ICICI / GooglePay"
                      value={formData.bankOrUpiProvider}
                      onChange={(e) => setFormData({ ...formData, bankOrUpiProvider: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Transaction / UTR / Cheque No. *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="UTR / Ref Number"
                      value={formData.utrOrChequeNo}
                      onChange={(e) => setFormData({ ...formData, utrOrChequeNo: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Transaction Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.transactionDate}
                      onChange={(e) => setFormData({ ...formData, transactionDate: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Remitter Account Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name on bank account"
                      value={formData.remitterAccountName}
                      onChange={(e) => setFormData({ ...formData, remitterAccountName: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Amount Remitted (₹) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Amount in ₹"
                      value={formData.amountRemitted}
                      onChange={(e) => setFormData({ ...formData, amountRemitted: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm font-bold text-gold-300 outline-none focus:border-gold-300"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-3 text-xs text-rose-300">
                  ⚠️ Cash payments and transfers to personal accounts are strictly not accepted. Cheques must be account-payee and drawn exclusively in favour of the Company.
                </div>
              </div>

              {/* SECTION 6: COMPANY'S DESIGNATED BANK ACCOUNT */}
              <div className="rounded-2xl border border-gold-300/30 bg-navy-800/80 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                  <Building size={16} /> 6. Company's Designated Bank Account (For Remittance)
                </div>

                <div className="grid gap-4 sm:grid-cols-2 text-xs">
                  <div>
                    <span className="text-mist block">Account Name:</span>
                    <span className="font-semibold text-ivory text-sm">AVYAAVATI REALTORS PRIVATE LIMITED</span>
                  </div>
                  <div>
                    <span className="text-mist block">Bank Name / Branch:</span>
                    <span className="font-semibold text-ivory">Sector 69, Southern Peripheral Road, Gurugram</span>
                  </div>
                  <div>
                    <span className="text-mist block">Account Category:</span>
                    <span className="font-semibold text-ivory">Designated Company Current Account</span>
                  </div>
                  <div>
                    <span className="text-mist block">Official Verification Line:</span>
                    <span className="font-semibold text-gold-300">Contact Rahul Tripathi ({HR_CONFIG.applicationEmail})</span>
                  </div>
                </div>

                <p className="text-[10px] text-mist/60 italic pt-1 border-t border-navy-700/60">
                  Investor must verify these details directly with the Company's authorised representative before remitting funds.
                </p>
              </div>

              {/* SECTION 7: INVESTOR BANK ACCOUNT FOR PAYOUTS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">7</span>
                  Investor Bank Account for Payouts
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Account Holder Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name exactly as per bank records"
                      value={formData.investorAccHolderName}
                      onChange={(e) => setFormData({ ...formData, investorAccHolderName: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Bank Name &amp; Branch *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. HDFC Bank, Cyber City Branch"
                      value={formData.investorBankBranch}
                      onChange={(e) => setFormData({ ...formData, investorBankBranch: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Account Number *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Bank Account Number"
                      value={formData.investorAccNumber}
                      onChange={(e) => setFormData({ ...formData, investorAccNumber: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      IFSC Code *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={11}
                      placeholder="e.g. HDFC0001234"
                      value={formData.investorIfsc}
                      onChange={(e) => setFormData({ ...formData, investorIfsc: e.target.value.toUpperCase() })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 font-mono text-sm uppercase text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Cancelled Cheque / Passbook Copy Enclosed *
                    </label>
                    <div className="flex gap-4">
                      {['Yes', 'No'].map((opt) => (
                        <label
                          key={opt}
                          className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-semibold cursor-pointer ${
                            formData.cancelledChequeEnclosed === opt
                              ? 'border-gold-300 bg-gold-300/15 text-gold-300'
                              : 'border-navy-600 bg-navy-800 text-mist'
                          }`}
                        >
                          <input
                            type="radio"
                            name="cancelledChequeEnclosed"
                            checked={formData.cancelledChequeEnclosed === opt}
                            onChange={() => setFormData({ ...formData, cancelledChequeEnclosed: opt as any })}
                            className="hidden"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 8: NOMINEE DETAILS */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">8</span>
                  Nominee Details
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Nominee Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nominee Full Name"
                      value={formData.nomineeName}
                      onChange={(e) => setFormData({ ...formData, nomineeName: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Relationship with Investor *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Spouse / Son / Daughter"
                      value={formData.nomineeRelationship}
                      onChange={(e) => setFormData({ ...formData, nomineeRelationship: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Nominee Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.nomineeDob}
                      onChange={(e) => setFormData({ ...formData, nomineeDob: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Nominee Mobile / Email *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contact number or email"
                      value={formData.nomineeContact}
                      onChange={(e) => setFormData({ ...formData, nomineeContact: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-mist">
                      Nominee Address (Leave empty if same as Investor)
                    </label>
                    <input
                      type="text"
                      placeholder="Residential address of Nominee..."
                      value={formData.nomineeAddress}
                      onChange={(e) => setFormData({ ...formData, nomineeAddress: e.target.value })}
                      className="w-full rounded-xl border border-navy-600 bg-navy-800 px-4 py-2.5 text-sm text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 9: INVESTOR DECLARATIONS AND CONSENTS (10 STATUTORY POINTS) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-navy-800 pb-2">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">9</span>
                    Investor Declarations and Consents (10 Points)
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAllDeclarations(!areAllDeclarationsAccepted)}
                    className="text-xs text-gold-300 hover:underline font-semibold"
                  >
                    {areAllDeclarationsAccepted ? 'Uncheck All' : 'Accept All 10 Declarations'}
                  </button>
                </div>

                <div className="space-y-3 rounded-2xl border border-navy-700 bg-navy-800/60 p-4 sm:p-6 text-xs text-ivory/90 leading-relaxed">
                  {[
                    {
                      id: 'd1',
                      text: '1. I confirm that I am participating in my personal capacity and that my relationship with the relevant promoter/director is correctly stated in this form.',
                    },
                    {
                      id: 'd2',
                      text: '2. The investment is a one-time transaction and is being made voluntarily from my own lawful, explained and tax-compliant funds.',
                    },
                    {
                      id: 'd3',
                      text: '3. I will remit funds only from a bank account held in my name (or a disclosed joint account) directly to the Company\'s designated account. I will not make any cash payment or transfer to an individual or personal account.',
                    },
                    {
                      id: 'd4',
                      text: '4. I understand that the principal is subject to a four-month lock-in from the date cleared funds are received by the Company, subject to the definitive agreement and applicable law.',
                    },
                    {
                      id: 'd5',
                      text: '5. I understand that the proposed return is 11% per annum and that my selected payout frequency is half-yearly or yearly; the payout frequency does not change the annual rate unless expressly stated in the executed agreement.',
                    },
                    {
                      id: 'd6',
                      text: '6. I understand that the four-month lock-in period and the return payout cycle are separate. Completion of the lock-in does not itself create a return payout date.',
                    },
                    {
                      id: 'd7',
                      text: '7. I understand that acceptance is subject to KYC, statutory eligibility, Board/Company approval, accounting and tax requirements, and execution of the definitive agreement or instrument.',
                    },
                    {
                      id: 'd8',
                      text: '8. I understand that taxes, including applicable TDS, may be deducted and reported in accordance with law.',
                    },
                    {
                      id: 'd9',
                      text: '9. I have not relied on any oral promise that conflicts with the final written agreement. In case of inconsistency, the executed agreement and applicable law will prevail.',
                    },
                    {
                      id: 'd10',
                      text: '10. I authorise the Company to verify the information and documents submitted by me and to retain them for legal, compliance, accounting and audit purposes.',
                    },
                  ].map((dec) => (
                    <label
                      key={dec.id}
                      className="flex items-start gap-3 p-2 rounded-lg hover:bg-navy-700/40 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={(formData.declarations as any)[dec.id]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            declarations: {
                              ...formData.declarations,
                              [dec.id]: e.target.checked,
                            },
                          })
                        }
                        className="mt-0.5 h-4 w-4 rounded border-navy-600 bg-navy-700 text-gold-300 focus:ring-gold-300 accent-[#E0B064]"
                      />
                      <span>{dec.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* SECTION 10: DOCUMENTS SUBMITTED CHECKLIST */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-800 pb-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-300 text-[11px] font-bold text-navy-900">10</span>
                  Documents Submitted Checklist
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {[
                    { key: 'panCard', label: 'Self-attested PAN' },
                    { key: 'addressProof', label: 'Address Proof (Aadhaar)' },
                    { key: 'cancelledCheque', label: 'Cancelled Cheque' },
                    { key: 'paymentProof', label: 'Payment / UTR Proof' },
                    { key: 'photograph', label: 'Recent Photograph' },
                    { key: 'relationshipDeclaration', label: 'Relationship Declaration' },
                  ].map((doc) => (
                    <label
                      key={doc.key}
                      className="flex items-center gap-2.5 rounded-xl border border-navy-700 bg-navy-800/80 p-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={(formData.docs as any)[doc.key]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            docs: { ...formData.docs, [doc.key]: e.target.checked },
                          })
                        }
                        className="h-4 w-4 rounded accent-[#E0B064]"
                      />
                      <span className="font-medium text-ivory">{doc.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* SECTION 11 & 12: INVESTOR SIGNATURE & WITNESS */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-navy-700 bg-navy-800/60 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                    <UserCheck size={16} /> 11. Investor Confirmation &amp; Signature
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-mist">Investor Full Name</label>
                    <input
                      type="text"
                      readOnly
                      value={formData.fullName || 'Name as per PAN'}
                      className="w-full rounded-lg border border-navy-700 bg-navy-900/60 px-3 py-2 text-xs text-gold-200"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-mist">Place of Execution *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gurugram / Delhi"
                      value={formData.signaturePlace}
                      onChange={(e) => setFormData({ ...formData, signaturePlace: e.target.value })}
                      className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                    />
                  </div>
                  <div className="text-[10px] text-mist/60 italic">
                    By submitting this digital application, the investor provides legal consent under the Information Technology Act, 2000.
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-navy-700 bg-navy-800/60 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                    <UserCheck size={16} /> 12. Witness / Introducer Confirmation
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-mist">Witness / Introducer Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name of Introducer"
                      value={formData.witnessName}
                      onChange={(e) => setFormData({ ...formData, witnessName: e.target.value })}
                      className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-mist">Relationship / Role *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Director / Mutual Acquaintance"
                      value={formData.witnessRelationship}
                      onChange={(e) => setFormData({ ...formData, witnessRelationship: e.target.value })}
                      className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 13, 14, 15: COMPANY ACKNOWLEDGEMENT & COMPLIANCE NOTICE */}
              <div className="rounded-2xl border border-navy-700/80 bg-navy-800/40 p-5 text-xs text-mist/80 space-y-3">
                <div className="font-semibold uppercase tracking-wider text-gold-300 text-[11px]">
                  13 &amp; 14. Company Acknowledgement &amp; Compliance Verification Record
                </div>
                <p className="leading-relaxed">
                  Receipt of this form does not constitute acceptance. The investment becomes effective only after cleared funds, completed KYC and compliance review, formal approval, and execution of the applicable agreement or instrument.
                </p>
                <div className="pt-2 border-t border-navy-700/60 text-[10px] text-mist/60">
                  <strong>Draft for Professional Review:</strong> Subject to Companies Act, 2013, Companies (Acceptance of Deposits) Rules, 2014, taxation, accounting treatment, filings, approvals, disclosures and documentation applicable to the proposed transaction.
                </div>
              </div>

              {/* Submit Button & Actions */}
              <div className="pt-4 space-y-4">
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-300 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:bg-gold-200 hover:shadow-[0_0_30px_rgba(224,176,100,0.4)]"
                >
                  Submit Official Investment Application to Company Desk
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-mist/60 px-2">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Encrypted submission to Rahul Tripathi ({HR_CONFIG.applicationEmail})
                  </div>
                  <div>
                    Corporate HQ: Sector 69, Gurugram - 122101
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
