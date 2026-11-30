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
  Lock,
  Calendar,
  Sparkles,
  Home,
  Globe,
  Layers,
  DollarSign,
  TrendingUp,
  Briefcase,
  Phone,
  Mail,
  MapPin,
  RotateCcw,
  Landmark,
  Scale,
  Video,
} from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { HR_CONFIG } from '@/data/careersData';
import { CORPORATE_OFFICE } from '@/data/constants';

// Helper: Convert number to Indian currency words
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

type InvestmentTrack = 'family_friends' | 'commercial' | 'residential' | 'land_banking' | 'nri_desk';

interface TrackOption {
  id: InvestmentTrack;
  title: string;
  badge: string;
  tagline: string;
  icon: typeof Sparkles;
  accent: string;
  codePrefix: string;
}

const TRACK_OPTIONS: TrackOption[] = [
  {
    id: 'family_friends',
    title: 'Family & Friends Desk',
    badge: '11% p.a. • 4-Mo Lock-in',
    tagline: 'Private one-time statutory investment arrangement for promoter network & relatives',
    icon: Sparkles,
    accent: 'border-gold-300/80 bg-gold-500/10 text-gold-300',
    codePrefix: 'AVYA-FF',
  },
  {
    id: 'commercial',
    title: 'Commercial & Pre-Leased',
    badge: '7% – 10% Rental Yield',
    tagline: 'Pre-leased Grade-A corporate offices, high-street retail & SCO plots with blue-chip tenants',
    icon: Building,
    accent: 'border-blue-400/80 bg-blue-500/10 text-blue-300',
    codePrefix: 'AVYA-COMM',
  },
  {
    id: 'residential',
    title: 'Residential Luxury Growth',
    badge: 'Pre-Launch & Capital Gain',
    tagline: 'Luxury high-rise condominiums, penthouses & builder floors along top Gurugram corridors',
    icon: Home,
    accent: 'border-emerald-400/80 bg-emerald-500/10 text-emerald-300',
    codePrefix: 'AVYA-RES',
  },
  {
    id: 'land_banking',
    title: 'Land Banking & JV / JD',
    badge: 'Institutional Acreage',
    tagline: 'Industrial, warehousing, and commercial land parcels with Joint Venture / Development models',
    icon: Layers,
    accent: 'border-amber-400/80 bg-amber-500/10 text-amber-300',
    codePrefix: 'AVYA-LAND',
  },
  {
    id: 'nri_desk',
    title: 'NRI & Global Wealth Desk',
    badge: 'NRE/NRO Compliant',
    tagline: 'Cross-border asset allocation, Power of Attorney facilitation & confidential virtual advisory',
    icon: Globe,
    accent: 'border-purple-400/80 bg-purple-500/10 text-purple-300',
    codePrefix: 'AVYA-NRI',
  },
];

export function InvestorsPage() {
  const [selectedTrack, setSelectedTrack] = useState<InvestmentTrack>('family_friends');
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState('');

  // ─────────────────────────────────────────────────────────────
  // 1. STATE FOR TRACK 1: FAMILY & FRIENDS (15 Statutory Sections)
  // ─────────────────────────────────────────────────────────────
  const [ffData, setFfData] = useState({
    appId: `AVYA-FF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    applicationDate: new Date().toISOString().split('T')[0],
    referredBy: '',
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
    investmentAmountFigures: '',
    investmentAmountWords: '',
    proposedInvestmentDate: new Date().toISOString().split('T')[0],
    lockinEndDate: (() => {
      const d = new Date();
      d.setMonth(d.getMonth() + 4);
      return d.toISOString().split('T')[0];
    })(),
    returnRate: '11% per annum',
    payoutFrequency: 'Half-yearly payout' as 'Half-yearly payout' | 'Yearly payout',
    firstEligiblePayoutDate: '',
    paymentMode: 'RTGS' as 'RTGS' | 'NEFT' | 'IMPS' | 'Cheque',
    bankOrUpiProvider: '',
    utrOrChequeNo: '',
    transactionDate: new Date().toISOString().split('T')[0],
    remitterAccountName: '',
    amountRemitted: '',
    investorAccHolderName: '',
    investorBankBranch: '',
    investorAccNumber: '',
    investorIfsc: '',
    cancelledChequeEnclosed: 'Yes' as 'Yes' | 'No',
    nomineeName: '',
    nomineeRelationship: '',
    nomineeDob: '',
    nomineeContact: '',
    nomineeAddress: '',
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
    docs: {
      panCard: true,
      addressProof: true,
      cancelledCheque: true,
      paymentProof: true,
      photograph: false,
      relationshipDeclaration: false,
    },
    signaturePlace: 'Gurugram',
    witnessName: '',
    witnessRelationship: '',
  });

  // ─────────────────────────────────────────────────────────────
  // 2. STATE FOR TRACK 2: COMMERCIAL & PRE-LEASED REAL ESTATE
  // ─────────────────────────────────────────────────────────────
  const [commData, setCommData] = useState({
    appId: `AVYA-COMM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    applicationDate: new Date().toISOString().split('T')[0],
    entityType: 'Individual' as 'Individual' | 'Corporate' | 'LLP' | 'HUF / Family Trust',
    investorName: '',
    entityName: '',
    cinOrRegNo: '',
    gstin: '',
    authorizedSignatory: '',
    signatoryDesignation: '',
    pan: '',
    mobile: '',
    email: '',
    city: '',
    assetClasses: ['Grade-A Corporate Office Space', 'High-Street Retail & Anchor Shops'],
    targetCorridor: 'Golf Course Extension Road',
    budgetRange: '₹1.5 Crores – ₹3.5 Crores',
    yieldExpectation: '8.0% – 9.0% Net Rental Yield',
    tenantProfile: 'Fortune 500 / Blue-chip MNCs',
    leaseTenure: '9 Years (3+3+3 with Escalation)',
    fundingRoute: '100% Own Capital / Equity',
    bankName: '',
    bankAccountNo: '',
    bankIfsc: '',
    specialRequirements: '',
    agreeCommercialTerms: false,
  });

  // ─────────────────────────────────────────────────────────────
  // 3. STATE FOR TRACK 3: RESIDENTIAL LUXURY & CAPITAL GROWTH
  // ─────────────────────────────────────────────────────────────
  const [resData, setResData] = useState({
    appId: `AVYA-RES-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    applicationDate: new Date().toISOString().split('T')[0],
    fullName: '',
    mobile: '',
    email: '',
    currentCity: '',
    pan: '',
    propertyType: 'Ultra-Luxury High-Rise Condominium',
    preferredCorridor: 'Dwarka Expressway (DXP Corridors)',
    budgetRange: '₹2.50 Crores – ₹4.50 Crores',
    investmentStrategy: 'Pre-Launch Booking for Early Capital Growth (18–36 Months)',
    projectStage: 'Pre-Launch / Expression of Interest (EOI)',
    paymentPlanPreference: 'Construction-Linked Payment Plan (CLP)',
    fundingMode: 'Self-Funded / Equity',
    homeLoanAssistance: 'No, self-financed',
    specificPreferences: '',
    agreeTerms: false,
  });

  // ─────────────────────────────────────────────────────────────
  // 4. STATE FOR TRACK 4: STRATEGIC LAND BANKING & INDUSTRIAL / JV
  // ─────────────────────────────────────────────────────────────
  const [landData, setLandData] = useState({
    appId: `AVYA-LAND-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    applicationDate: new Date().toISOString().split('T')[0],
    investorProfile: 'Developer / Industrialist' as 'Developer / Industrialist' | 'Individual HNI' | 'Institutional Fund',
    entityName: '',
    contactPerson: '',
    designation: '',
    mobile: '',
    email: '',
    registeredCity: '',
    landCategory: 'Industrial & Manufacturing Land Parcels',
    targetCorridor: 'Sohna / DMIC Corridor (Delhi-Mumbai Expressway)',
    acreageRequirement: '5 to 20 Acres',
    deploymentCapital: '₹15 Crores – ₹30 Crores',
    engagementModel: '100% Outright Clear-Title Acquisition',
    executionHorizon: 'Immediate (Within 30–60 Days)',
    legalDueDiligenceScope: 'Comprehensive Title Search & CLU Feasibility Study',
    notes: '',
    agreeTerms: false,
  });

  // ─────────────────────────────────────────────────────────────
  // 5. STATE FOR TRACK 5: NRI & GLOBAL WEALTH DESK
  // ─────────────────────────────────────────────────────────────
  const [nriData, setNriData] = useState({
    appId: `AVYA-NRI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    applicationDate: new Date().toISOString().split('T')[0],
    fullName: '',
    residenceCountry: 'United Arab Emirates (UAE)',
    residenceCity: 'Dubai',
    citizenshipStatus: 'Non-Resident Indian (NRI)',
    passportOrOci: '',
    whatsappCountryCode: '+971',
    whatsappNumber: '',
    email: '',
    remittanceRoute: 'NRE Account (Fully Repatriable Principal & Gains)',
    poaStatus: 'Avyaavati Legal POA Drafting & Facilitation Required',
    targetAssetClass: 'Pre-Leased Commercial Office / Retail (High Rental Yield)',
    budgetInUsdOrInr: '$250,000 – $500,000 (~₹2.1 Cr – ₹4.2 Cr)',
    consultationPlatform: 'Google Meet',
    preferredTimezone: 'Gulf Standard Time (GST)',
    preferredTimeSlot: 'Evening (6 PM - 9 PM IST)',
    inquiryNotes: '',
    agreeTerms: false,
  });

  // Helper for F&F Amount in words
  const handleFfAmountChange = (val: string) => {
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10) || 0;
    const words = num > 0 ? numberToIndianWords(num) : '';
    setFfData((prev) => ({
      ...prev,
      investmentAmountFigures: val,
      investmentAmountWords: words,
      amountRemitted: prev.amountRemitted || val,
    }));
  };

  const handleFfDateChange = (dateVal: string) => {
    const d = new Date(dateVal || new Date());
    d.setMonth(d.getMonth() + 4);
    const lockin = d.toISOString().split('T')[0];
    setFfData((prev) => ({
      ...prev,
      proposedInvestmentDate: dateVal,
      lockinEndDate: lockin,
    }));
  };

  const toggleAllFfDeclarations = () => {
    const allAccepted = Object.values(ffData.declarations).every(Boolean);
    const nextState = !allAccepted;
    setFfData((prev) => ({
      ...prev,
      declarations: {
        d1: nextState,
        d2: nextState,
        d3: nextState,
        d4: nextState,
        d5: nextState,
        d6: nextState,
        d7: nextState,
        d8: nextState,
        d9: nextState,
        d10: nextState,
      },
    }));
  };

  const areAllFfDeclarationsAccepted = Object.values(ffData.declarations).every(Boolean);

  // ─────────────────────────────────────────────────────────────
  // FORM SUBMISSION ROUTER
  // ─────────────────────────────────────────────────────────────
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let subject = '';
    let body = '';
    let currentId = '';

    if (selectedTrack === 'family_friends') {
      if (!areAllFfDeclarationsAccepted) {
        alert('Please read and confirm all 10 Statutory Investor Declarations before submitting.');
        return;
      }
      currentId = ffData.appId;
      subject = `[Family & Friends 11% Investment Application] ${ffData.appId} - ${ffData.fullName} (₹${ffData.investmentAmountFigures})`;
      body =
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `OPTION 1: FAMILY & FRIENDS - ONE-TIME INVESTMENT MANDATE\n` +
        `Application • 11% P.A. • 4-Month Lock-in • Statutory Record\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `1. APPLICATION REFERENCE\n` +
        `• Application ID: ${ffData.appId}\n` +
        `• Date: ${ffData.applicationDate}\n` +
        `• Referred By: ${ffData.referredBy || 'Direct / Promoter'}\n\n` +
        `2. INVESTOR DETAILS\n` +
        `• Full Name: ${ffData.fullName}\n` +
        `• Relationship with Promoter: ${ffData.relationshipWithPromoter}\n` +
        `• Father/Spouse: ${ffData.fatherOrSpouseName}\n` +
        `• DOB: ${ffData.dob}\n` +
        `• PAN: ${ffData.pan}\n` +
        `• Aadhaar (Last 4): XXXX-XXXX-${ffData.aadhaarLast4}\n` +
        `• Occupation: ${ffData.occupation}\n` +
        `• Mobile: ${ffData.mobile}\n` +
        `• Email: ${ffData.email}\n` +
        `• Address: ${ffData.residentialAddress}\n\n` +
        `3. INVESTMENT DETAILS\n` +
        `• Amount: ₹ ${ffData.investmentAmountFigures}\n` +
        `• Words: ${ffData.investmentAmountWords}\n` +
        `• Date: ${ffData.proposedInvestmentDate}\n` +
        `• 4-Month Lock-in Expiry: ${ffData.lockinEndDate}\n\n` +
        `4. RETURN PAYOUT PREFERENCE\n` +
        `• Proposed Return Rate: 11% per annum\n` +
        `• Frequency: ${ffData.payoutFrequency}\n` +
        `• First Eligible Payout Date: ${ffData.firstEligiblePayoutDate || 'As per agreement'}\n\n` +
        `5. PAYMENT DETAILS (COMPANY ACCOUNT ONLY)\n` +
        `• Payment Mode: ${ffData.paymentMode}\n` +
        `• Bank / Provider: ${ffData.bankOrUpiProvider}\n` +
        `• UTR / Cheque No: ${ffData.utrOrChequeNo}\n` +
        `• Date: ${ffData.transactionDate}\n` +
        `• Remitter Name: ${ffData.remitterAccountName || ffData.fullName}\n` +
        `• Amount Remitted: ₹ ${ffData.amountRemitted}\n\n` +
        `6. COMPANY ACCOUNT VERIFIED: AVYAAVATI REALTORS PVT LTD\n\n` +
        `7. INVESTOR PAYOUT BANK ACCOUNT\n` +
        `• Account Holder: ${ffData.investorAccHolderName || ffData.fullName}\n` +
        `• Bank & Branch: ${ffData.investorBankBranch}\n` +
        `• Account Number: ${ffData.investorAccNumber}\n` +
        `• IFSC: ${ffData.investorIfsc}\n` +
        `• Cancelled Cheque Enclosed: ${ffData.cancelledChequeEnclosed}\n\n` +
        `8. NOMINEE DETAILS\n` +
        `• Nominee: ${ffData.nomineeName} (${ffData.nomineeRelationship})\n` +
        `• DOB: ${ffData.nomineeDob}\n` +
        `• Contact: ${ffData.nomineeContact}\n` +
        `• Address: ${ffData.nomineeAddress || 'Same as Investor'}\n\n` +
        `9. DECLARATIONS & EXECUTION\n` +
        `• All 10 Statutory Clauses Accepted: YES\n` +
        `• Place: ${ffData.signaturePlace}\n` +
        `• Introducer / Witness: ${ffData.witnessName} (${ffData.witnessRelationship})\n\n` +
        `Corporate HQ: ${CORPORATE_OFFICE.fullAddress}\n`;
    } else if (selectedTrack === 'commercial') {
      currentId = commData.appId;
      subject = `[Commercial Investment Mandate] ${commData.appId} - ${commData.investorName || commData.entityName} (${commData.budgetRange})`;
      body =
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `OPTION 2: COMMERCIAL & PRE-LEASED ASSET MANDATE\n` +
        `Pre-Leased Yield • Grade-A Office • Retail • SCO\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `• Application ID: ${commData.appId}\n` +
        `• Date: ${commData.applicationDate}\n` +
        `• Investor Entity Type: ${commData.entityType}\n` +
        `• Investor / Contact Name: ${commData.investorName}\n` +
        (commData.entityType !== 'Individual'
          ? `• Organization / Entity: ${commData.entityName}\n` +
            `• CIN / Registration: ${commData.cinOrRegNo}\n` +
            `• GSTIN: ${commData.gstin}\n` +
            `• Authorized Signatory: ${commData.authorizedSignatory} (${commData.signatoryDesignation})\n`
          : '') +
        `• PAN: ${commData.pan}\n` +
        `• Mobile: ${commData.mobile}\n` +
        `• Email: ${commData.email}\n` +
        `• City: ${commData.city}\n\n` +
        `COMMERCIAL PREFERENCES\n` +
        `• Preferred Asset Classes: ${commData.assetClasses.join(', ')}\n` +
        `• Target Corridor: ${commData.targetCorridor}\n` +
        `• Investment Budget Range: ${commData.budgetRange}\n` +
        `• Target Net Rental Yield: ${commData.yieldExpectation}\n` +
        `• Preferred Tenant Covenant: ${commData.tenantProfile}\n` +
        `• Desired Lease Tenure: ${commData.leaseTenure}\n` +
        `• Funding Route: ${commData.fundingRoute}\n\n` +
        `BANKING FOR RENTAL CREDITS\n` +
        `• Bank: ${commData.bankName}\n` +
        `• Account No: ${commData.bankAccountNo}\n` +
        `• IFSC: ${commData.bankIfsc}\n\n` +
        `SPECIAL REQUIREMENTS / NOTES\n` +
        `• ${commData.specialRequirements || 'Standard pre-leased commercial evaluation requested.'}\n`;
    } else if (selectedTrack === 'residential') {
      currentId = resData.appId;
      subject = `[Residential Luxury Mandate] ${resData.appId} - ${resData.fullName} (${resData.budgetRange})`;
      body =
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `OPTION 3: RESIDENTIAL LUXURY & CAPITAL GROWTH MANDATE\n` +
        `Condominiums • Penthouses • Builder Floors • Plotted\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `• Application ID: ${resData.appId}\n` +
        `• Date: ${resData.applicationDate}\n` +
        `• Investor Name: ${resData.fullName}\n` +
        `• Mobile: ${resData.mobile}\n` +
        `• Email: ${resData.email}\n` +
        `• City: ${resData.currentCity}\n` +
        `• PAN: ${resData.pan}\n\n` +
        `RESIDENTIAL PREFERENCES\n` +
        `• Property Category: ${resData.propertyType}\n` +
        `• Preferred Corridor: ${resData.preferredCorridor}\n` +
        `• Capital Budget Range: ${resData.budgetRange}\n` +
        `• Investment Strategy: ${resData.investmentStrategy}\n` +
        `• Project Construction Stage: ${resData.projectStage}\n` +
        `• Payment Plan Preference: ${resData.paymentPlanPreference}\n` +
        `• Funding Mode: ${resData.fundingMode}\n` +
        `• Home Loan Support: ${resData.homeLoanAssistance}\n\n` +
        `SPECIAL REQUIREMENTS\n` +
        `• ${resData.specificPreferences || 'Early pre-launch / EOI priority allocation requested.'}\n`;
    } else if (selectedTrack === 'land_banking') {
      currentId = landData.appId;
      subject = `[Land Banking & JV Mandate] ${landData.appId} - ${landData.contactPerson || landData.entityName} (${landData.deploymentCapital})`;
      body =
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `OPTION 4: STRATEGIC LAND BANKING & INDUSTRIAL / JV MANDATE\n` +
        `Large Acreage • Warehousing • Joint Venture / Development\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `• Application ID: ${landData.appId}\n` +
        `• Date: ${landData.applicationDate}\n` +
        `• Investor Profile: ${landData.investorProfile}\n` +
        `• Organization / Entity: ${landData.entityName}\n` +
        `• Contact Person: ${landData.contactPerson} (${landData.designation})\n` +
        `• Mobile: ${landData.mobile}\n` +
        `• Email: ${landData.email}\n` +
        `• Registered City: ${landData.registeredCity}\n\n` +
        `LAND & DEVELOPMENT SCOPE\n` +
        `• Land Category / Zoning: ${landData.landCategory}\n` +
        `• Target Corridor: ${landData.targetCorridor}\n` +
        `• Acreage Requirement: ${landData.acreageRequirement}\n` +
        `• Target Deployment Capital: ${landData.deploymentCapital}\n` +
        `• Proposed Engagement Model: ${landData.engagementModel}\n` +
        `• Execution Timeframe: ${landData.executionHorizon}\n` +
        `• Legal / Title Diligence Scope: ${landData.legalDueDiligenceScope}\n\n` +
        `ADDITIONAL PARAMETERS\n` +
        `• ${landData.notes || 'Institutional land search and JV facilitation required.'}\n`;
    } else if (selectedTrack === 'nri_desk') {
      currentId = nriData.appId;
      subject = `[NRI & Global Wealth Mandate] ${nriData.appId} - ${nriData.fullName} (${nriData.residenceCountry})`;
      body =
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `AVYAAVATI REALTORS PRIVATE LIMITED\n` +
        `OPTION 5: NRI & GLOBAL WEALTH ADVISORY MANDATE\n` +
        `NRE / NRO Compliance • POA Facilitation • Virtual Desk\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `• Application ID: ${nriData.appId}\n` +
        `• Date: ${nriData.applicationDate}\n` +
        `• Full Name: ${nriData.fullName}\n` +
        `• Country of Current Residence: ${nriData.residenceCountry} (${nriData.residenceCity})\n` +
        `• Status: ${nriData.citizenshipStatus}\n` +
        `• Passport / OCI Ref: ${nriData.passportOrOci || 'Provided during onboarding'}\n` +
        `• WhatsApp: ${nriData.whatsappCountryCode} ${nriData.whatsappNumber}\n` +
        `• Email: ${nriData.email}\n\n` +
        `NRI REPATRIATION & LEGAL\n` +
        `• Banking Route: ${nriData.remittanceRoute}\n` +
        `• Power of Attorney (POA) Status: ${nriData.poaStatus}\n` +
        `• Target Asset Interest: ${nriData.targetAssetClass}\n` +
        `• Investment Budget: ${nriData.budgetInUsdOrInr}\n\n` +
        `VIRTUAL CONSULTATION APPOINTMENT\n` +
        `• Platform: ${nriData.consultationPlatform}\n` +
        `• Client Timezone: ${nriData.preferredTimezone}\n` +
        `• Preferred Slot: ${nriData.preferredTimeSlot}\n\n` +
        `CLIENT INQUIRY / REMARKS\n` +
        `• ${nriData.inquiryNotes || 'Confidential portfolio allocation discussion requested.'}\n`;
    }

    setLastSubmittedId(currentId);
    setSubmitted(true);

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    const mailtoUrl = `mailto:${HR_CONFIG.applicationEmail}?subject=${encodedSubject}&body=${encodedBody}`;

    window.location.href = mailtoUrl;
  };

  const currentTrackConfig = TRACK_OPTIONS.find((t) => t.id === selectedTrack) || TRACK_OPTIONS[0];

  return (
    <div className="bg-navy-900 text-ivory min-h-screen">
      <PageHeader
        badge="Strategic Capital & Investor Desk"
        title="Investment Application & Mandate Desk"
        subtitle="Select your preferred investment track below. The form automatically adapts to provide the exact statutory clauses, financial models, and regulatory compliance requirements for your choice."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Investment Advisory', href: '/investment' },
          { label: 'Investor Desk', href: '/investors' },
        ]}
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
      />

      {/* TOP OPTION SELECTOR: Jisko jis option mai jana hai vo jaye */}
      <section className="border-b border-navy-700/80 bg-navy-950/70 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-300">
              Interactive Track Selector
            </span>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-ivory">
              Choose Your Investment Opportunity Track
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-mist/80">
              Select an option to dynamically load its tailored application mandate, financial framework, and statutory requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {TRACK_OPTIONS.map((track) => {
              const isSelected = selectedTrack === track.id;
              const IconComp = track.icon;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSelectedTrack(track.id);
                    setSubmitted(false);
                  }}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? `${track.accent} shadow-[0_0_25px_rgba(224,176,100,0.15)] ring-1 ring-gold-300/40 bg-navy-800/90`
                      : 'border-navy-700/70 bg-navy-900/60 text-mist hover:border-navy-600 hover:bg-navy-800/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                          isSelected ? 'bg-gold-300 text-navy-900' : 'bg-navy-800 text-gold-300 group-hover:bg-navy-700'
                        }`}
                      >
                        <IconComp size={20} />
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          isSelected
                            ? 'border-gold-300/60 bg-gold-400/20 text-gold-200'
                            : 'border-navy-700 bg-navy-800/80 text-mist/70'
                        }`}
                      >
                        {track.badge}
                      </span>
                    </div>

                    <h3 className={`font-serif text-base font-semibold ${isSelected ? 'text-ivory' : 'text-ivory/90'}`}>
                      {track.title}
                    </h3>

                    <p className="mt-1.5 text-[11px] leading-relaxed line-clamp-2 text-mist/70">
                      {track.tagline}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold">
                    <span className={isSelected ? 'text-gold-300' : 'text-mist/50 group-hover:text-mist'}>
                      {isSelected ? '✓ Selected Track' : 'Switch to Track'}
                    </span>
                    <ArrowRight
                      size={12}
                      className={`transition-transform duration-200 ${
                        isSelected ? 'translate-x-1 text-gold-300' : 'text-mist/40 group-hover:translate-x-1'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DYNAMIC FORM CONTAINER */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Active Track Banner */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-gold-300/30 bg-gradient-to-r from-navy-800/90 via-navy-800/70 to-navy-900/90 p-5 shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-300 text-navy-900 shadow">
                <currentTrackConfig.icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                    Active Mandate Framework
                  </span>
                  <span className="rounded-full bg-gold-300/20 px-2 py-0.5 text-[10px] font-medium text-gold-200 border border-gold-300/30">
                    {currentTrackConfig.badge}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-ivory mt-0.5">
                  {currentTrackConfig.title}
                </h3>
              </div>
            </div>

            <div className="text-right sm:border-l sm:border-navy-700/60 sm:pl-5">
              <div className="text-[10px] uppercase tracking-wider text-mist/60">Corporate Registry</div>
              <div className="text-xs font-semibold text-ivory">AVYAAVATI REALTORS PVT. LTD.</div>
              <div className="text-[11px] text-gold-300/80">Sector 69, Gurugram (Delhi-NCR)</div>
            </div>
          </div>

          {/* Submission Success Screen */}
          {submitted ? (
            <Reveal>
              <div className="rounded-3xl border border-emerald-500/40 bg-navy-800/95 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 ring-8 ring-emerald-500/5">
                  <CheckCircle2 size={44} />
                </div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold text-gold-300">
                  <FileText size={14} /> Official Application Reference ID: {lastSubmittedId}
                </div>

                <h3 className="mt-4 font-serif text-3xl text-ivory">
                  Application Successfully Registered
                </h3>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-mist">
                  Your formal investment mandate for <strong>{currentTrackConfig.title}</strong> has been generated and dispatched to the Corporate Desk of <strong>AVYAAVATI REALTORS PRIVATE LIMITED</strong>.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3 text-left">
                  <div className="rounded-2xl border border-navy-700 bg-navy-900/60 p-4">
                    <div className="text-[10px] uppercase tracking-wider text-mist/60">Recipient Desk</div>
                    <div className="text-xs font-semibold text-ivory mt-1">Rahul Tripathi</div>
                    <div className="text-[11px] text-gold-300 break-all">{HR_CONFIG.applicationEmail}</div>
                  </div>
                  <div className="rounded-2xl border border-navy-700 bg-navy-900/60 p-4">
                    <div className="text-[10px] uppercase tracking-wider text-mist/60">Compliance Status</div>
                    <div className="text-xs font-semibold text-emerald-400 mt-1">Pending Clearance &amp; Verification</div>
                    <div className="text-[11px] text-mist/60">Subject to documentation review</div>
                  </div>
                  <div className="rounded-2xl border border-navy-700 bg-navy-900/60 p-4">
                    <div className="text-[10px] uppercase tracking-wider text-mist/60">Corporate HQ</div>
                    <div className="text-xs font-semibold text-ivory mt-1">Tulip Purple, Sector 69</div>
                    <div className="text-[11px] text-mist/60">Gurugram - 122101, Haryana</div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-navy-900 transition-all hover:bg-gold-200 shadow-md"
                  >
                    <Printer size={16} /> Print Official Application Dossier
                  </button>

                  <a
                    href={`https://wa.me/919999729829?text=${encodeURIComponent(
                      `Hello Rahul ji, I have submitted the investment application ${lastSubmittedId} on Avyaavati Realtors for ${currentTrackConfig.title}. Please review.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-500/10 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-emerald-300 transition-all hover:bg-emerald-500/20"
                  >
                    <MessageCircle size={16} /> Confirm via Corporate WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-900/80 px-6 py-3 text-xs font-semibold text-mist hover:text-ivory hover:border-gold-300/40"
                  >
                    <RotateCcw size={14} /> Submit Another Mandate
                  </button>
                </div>
              </div>
            </Reveal>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* ─────────────────────────────────────────────────────────────
                  TRACK 1: FAMILY & FRIENDS (15 STATUTORY SECTIONS FROM DOCX)
                  ───────────────────────────────────────────────────────────── */}
              {selectedTrack === 'family_friends' && (
                <div className="space-y-8">
                  {/* SECTION 1: APPLICATION REFERENCE */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm">
                    <div className="flex items-center justify-between border-b border-navy-700 pb-3 mb-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                        <FileText size={16} /> 1. Application Reference &amp; Referral
                      </div>
                      <span className="text-[11px] text-mist/60 font-mono">AVYAAVATI REALTORS PVT LTD</span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Application / Investor ID</label>
                        <input
                          type="text"
                          readOnly
                          value={ffData.appId}
                          className="w-full rounded-lg border border-navy-700 bg-navy-900/70 px-3 py-2 text-xs font-mono text-gold-300"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Date of Application</label>
                        <input
                          type="date"
                          value={ffData.applicationDate}
                          onChange={(e) => setFfData({ ...ffData, applicationDate: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Referred / Introduced By *</label>
                        <input
                          type="text"
                          required
                          placeholder="Name of Director / Mutual Contact"
                          value={ffData.referredBy}
                          onChange={(e) => setFfData({ ...ffData, referredBy: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2: INVESTOR DETAILS */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-700 pb-3">
                      <UserCheck size={16} /> 2. Investor Details (Full KYC)
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Full Name (as per PAN) *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Chandra Sharma"
                          value={ffData.fullName}
                          onChange={(e) => setFfData({ ...ffData, fullName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Relationship with Promoter / Director *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Brother, Close Friend, Relative"
                          value={ffData.relationshipWithPromoter}
                          onChange={(e) => setFfData({ ...ffData, relationshipWithPromoter: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Father's / Spouse's Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Father or Spouse Name"
                          value={ffData.fatherOrSpouseName}
                          onChange={(e) => setFfData({ ...ffData, fatherOrSpouseName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Date of Birth *</label>
                        <input
                          type="date"
                          required
                          value={ffData.dob}
                          onChange={(e) => setFfData({ ...ffData, dob: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Occupation / Business *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Salaried / Business / Professional"
                          value={ffData.occupation}
                          onChange={(e) => setFfData({ ...ffData, occupation: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Permanent Account Number (PAN) *</label>
                        <input
                          type="text"
                          required
                          maxLength={10}
                          placeholder="e.g. ABCDE1234F"
                          value={ffData.pan}
                          onChange={(e) => setFfData({ ...ffData, pan: e.target.value.toUpperCase() })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Aadhaar (Last 4 digits only) *</label>
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="e.g. 5678"
                          value={ffData.aadhaarLast4}
                          onChange={(e) => setFfData({ ...ffData, aadhaarLast4: e.target.value.replace(/[^0-9]/g, '') })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={ffData.mobile}
                          onChange={(e) => setFfData({ ...ffData, mobile: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="investor@example.com"
                          value={ffData.email}
                          onChange={(e) => setFfData({ ...ffData, email: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] text-mist">Residential Address (with PIN Code) *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Complete residential address with landmark and PIN code"
                        value={ffData.residentialAddress}
                        onChange={(e) => setFfData({ ...ffData, residentialAddress: e.target.value })}
                        className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                      />
                    </div>
                  </div>

                  {/* SECTION 3 & 4: ONE-TIME INVESTMENT & 11% RETURN PREFERENCE */}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-700 pb-3">
                        <CreditCard size={16} /> 3. One-Time Investment Details
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Investment Amount (in Figures ₹) *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 500000"
                          value={ffData.investmentAmountFigures}
                          onChange={(e) => handleFfAmountChange(e.target.value)}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-sm font-semibold text-gold-300 outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Amount in Words</label>
                        <input
                          type="text"
                          readOnly
                          placeholder="Auto-generated Indian currency words"
                          value={ffData.investmentAmountWords}
                          className="w-full rounded-lg border border-navy-700 bg-navy-900/60 px-3 py-2 text-xs italic text-gold-200/90"
                        />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Proposed Date</label>
                          <input
                            type="date"
                            value={ffData.proposedInvestmentDate}
                            onChange={(e) => handleFfDateChange(e.target.value)}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-gold-300 flex items-center gap-1">
                            <Lock size={12} /> 4-Month Lock-in Ends
                          </label>
                          <input
                            type="date"
                            readOnly
                            value={ffData.lockinEndDate}
                            className="w-full rounded-lg border border-gold-300/40 bg-navy-900/90 px-3 py-2 text-xs font-semibold text-gold-300"
                          />
                        </div>
                      </div>
                      <div className="text-[10px] text-mist/60">
                        * Statutory lock-in is applicable from the date funds clear into the company's designated account.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-700 pb-3">
                        <TrendingUp size={16} /> 4. Return Payout Preference
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Proposed Rate of Return</label>
                        <input
                          type="text"
                          readOnly
                          value={ffData.returnRate}
                          className="w-full rounded-lg border border-gold-300/40 bg-gold-400/10 px-3 py-2 text-sm font-semibold text-gold-300"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-[11px] text-mist">Selected Payout Option *</label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { label: 'Half-yearly payout', desc: 'Credited every 6 months' },
                            { label: 'Yearly payout', desc: 'Credited annually' },
                          ].map((opt) => (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setFfData({ ...ffData, payoutFrequency: opt.label as any })}
                              className={`rounded-xl border p-3 text-left transition-all ${
                                ffData.payoutFrequency === opt.label
                                  ? 'border-gold-300 bg-gold-400/15 text-ivory'
                                  : 'border-navy-700 bg-navy-900/60 text-mist hover:border-navy-600'
                              }`}
                            >
                              <div className="text-xs font-semibold">{opt.label}</div>
                              <div className="text-[10px] text-mist/70 mt-0.5">{opt.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">First Eligible Payout Date</label>
                        <input
                          type="date"
                          value={ffData.firstEligiblePayoutDate}
                          onChange={(e) => setFfData({ ...ffData, firstEligiblePayoutDate: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        />
                        <div className="mt-1 text-[10px] text-mist/60">
                          Or as defined in the final signed formal investment agreement.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 5 & 6: PAYMENT REMITTANCE (COMPANY ACCOUNT ONLY) */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-navy-700 pb-3 gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                        <CreditCard size={16} /> 5. Payment Remittance Details (Company Account Only)
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 border border-red-500/30 px-3 py-1 text-[10px] font-semibold text-red-300">
                        <AlertCircle size={12} /> Strictly NO CASH Remittances Permitted
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Payment Mode *</label>
                        <select
                          value={ffData.paymentMode}
                          onChange={(e) => setFfData({ ...ffData, paymentMode: e.target.value as any })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        >
                          <option value="RTGS">RTGS (Real Time Gross Settlement)</option>
                          <option value="NEFT">NEFT (National Electronic Fund)</option>
                          <option value="IMPS">IMPS / Direct Corporate Banking</option>
                          <option value="Cheque">Account Payee Cheque</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">
                          {ffData.paymentMode === 'Cheque' ? 'Cheque Drawn On Bank *' : 'Remitting Bank / UPI *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. HDFC Bank, ICICI Bank"
                          value={ffData.bankOrUpiProvider}
                          onChange={(e) => setFfData({ ...ffData, bankOrUpiProvider: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">
                          {ffData.paymentMode === 'Cheque' ? 'Cheque Number *' : 'Transaction UTR / Ref Number *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. UTR1234567890 / CHQ 001234"
                          value={ffData.utrOrChequeNo}
                          onChange={(e) => setFfData({ ...ffData, utrOrChequeNo: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Date of Remittance</label>
                        <input
                          type="date"
                          value={ffData.transactionDate}
                          onChange={(e) => setFfData({ ...ffData, transactionDate: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Remitter Account Holder Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Name of remitter account"
                          value={ffData.remitterAccountName}
                          onChange={(e) => setFfData({ ...ffData, remitterAccountName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Actual Amount Remitted (₹) *</label>
                        <input
                          type="text"
                          required
                          placeholder="₹ Amount"
                          value={ffData.amountRemitted}
                          onChange={(e) => setFfData({ ...ffData, amountRemitted: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-gold-300 outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    {/* Section 6 Verification Box */}
                    <div className="rounded-xl border border-gold-300/30 bg-gold-400/5 p-4 text-xs text-mist/90 space-y-1.5">
                      <div className="font-semibold text-gold-300 flex items-center gap-1.5">
                        <Building size={14} /> 6. Company's Designated Bank Account Verification
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        Funds must be remitted exclusively into the corporate bank account in the name of{' '}
                        <strong className="text-ivory">AVYAAVATI REALTORS PRIVATE LIMITED</strong>. The Company does not accept cash, bearer cheques, or deposits into any personal account.
                      </p>
                    </div>
                  </div>

                  {/* SECTION 7 & 8: INVESTOR BANK ACCOUNT FOR PAYOUTS & NOMINEE */}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-700 pb-3">
                        <Landmark size={16} /> 7. Investor Bank Account for Payouts
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Account Holder Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="As per bank passbook"
                          value={ffData.investorAccHolderName}
                          onChange={(e) => setFfData({ ...ffData, investorAccHolderName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Bank Name &amp; Branch *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. State Bank of India, Gurgaon Branch"
                          value={ffData.investorBankBranch}
                          onChange={(e) => setFfData({ ...ffData, investorBankBranch: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Account Number *</label>
                          <input
                            type="text"
                            required
                            placeholder="Account number"
                            value={ffData.investorAccNumber}
                            onChange={(e) => setFfData({ ...ffData, investorAccNumber: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                          />
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] text-mist">IFSC Code *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. SBIN0001234"
                            value={ffData.investorIfsc}
                            onChange={(e) => setFfData({ ...ffData, investorIfsc: e.target.value.toUpperCase() })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Cancelled Cheque Enclosed? *</label>
                        <div className="flex gap-4">
                          {(['Yes', 'No'] as const).map((opt) => (
                            <label key={opt} className="flex items-center gap-2 text-xs text-ivory cursor-pointer">
                              <input
                                type="radio"
                                name="cancelledChequeEnclosed"
                                checked={ffData.cancelledChequeEnclosed === opt}
                                onChange={() => setFfData({ ...ffData, cancelledChequeEnclosed: opt })}
                                className="accent-gold-300"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 border-b border-navy-700 pb-3">
                        <UserCheck size={16} /> 8. Nominee Details
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Nominee Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={ffData.nomineeName}
                            onChange={(e) => setFfData({ ...ffData, nomineeName: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Relationship *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Spouse / Son / Daughter"
                            value={ffData.nomineeRelationship}
                            onChange={(e) => setFfData({ ...ffData, nomineeRelationship: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Nominee DOB</label>
                          <input
                            type="date"
                            value={ffData.nomineeDob}
                            onChange={(e) => setFfData({ ...ffData, nomineeDob: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Nominee Contact No.</label>
                          <input
                            type="tel"
                            placeholder="Contact Number"
                            value={ffData.nomineeContact}
                            onChange={(e) => setFfData({ ...ffData, nomineeContact: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Nominee Residential Address</label>
                        <input
                          type="text"
                          placeholder="Leave blank if same as investor address"
                          value={ffData.nomineeAddress}
                          onChange={(e) => setFfData({ ...ffData, nomineeAddress: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SECTION 9: 10 STATUTORY INVESTOR DECLARATIONS & CONSENTS */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-navy-700 pb-3 gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                        <Scale size={16} /> 9. Statutory Investor Declarations &amp; Consents (10 Points)
                      </div>
                      <button
                        type="button"
                        onClick={toggleAllFfDeclarations}
                        className="text-[11px] font-semibold text-gold-300 hover:text-gold-200 underline"
                      >
                        {areAllFfDeclarationsAccepted ? 'Uncheck All' : 'Accept All 10 Declarations'}
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-2 text-xs text-mist/90 border border-navy-700/60 rounded-xl p-4 bg-navy-900/60">
                      {[
                        {
                          key: 'd1',
                          text: 'I declare that I am submitting this investment in my personal capacity as a relative/friend of the promoter(s)/director(s) of Avyaavati Realtors Private Limited, and that this arrangement is private, non-public, and not based on any advertisement, prospectus, or general solicitation.',
                        },
                        {
                          key: 'd2',
                          text: 'I confirm that the funds being invested represent my own lawfully earned, tax-compliant funds, and are not borrowed, pooled, or collected from any third party.',
                        },
                        {
                          key: 'd3',
                          text: 'I acknowledge that the proposed one-time investment is subject to a mandatory 4-month lock-in period from the date of cleared funds, during which principal withdrawal is not permitted.',
                        },
                        {
                          key: 'd4',
                          text: 'I understand that the proposed return of 11% per annum is subject to final formal agreement, statutory approvals, applicable withholding tax (TDS), and company accounting norms.',
                        },
                        {
                          key: 'd5',
                          text: 'I confirm that all remittances have been made / will be made strictly into the designated corporate account of Avyaavati Realtors Private Limited through legitimate banking channels (RTGS/NEFT/Cheque).',
                        },
                        {
                          key: 'd6',
                          text: 'I have provided my true and verified PAN, Aadhaar, bank details, and nominee information, and authorize the company to verify the same for compliance under the Companies Act, 2013 and PMLA norms.',
                        },
                        {
                          key: 'd7',
                          text: 'I agree that return payouts will be remitted solely to the investor bank account specified in this form and substantiated by a cancelled cheque.',
                        },
                        {
                          key: 'd8',
                          text: 'I understand that this form is an application and record of remittance, and does not create an obligation until formal acceptance, board approval, and issue of official stamped receipt / agreement.',
                        },
                        {
                          key: 'd9',
                          text: 'I acknowledge that in the event of any statutory change or regulatory restriction under the Companies Act 2013, the company reserves the right to refund the principal amount as per lawful procedures.',
                        },
                        {
                          key: 'd10',
                          text: 'I have read, understood, and voluntarily accept all terms, declarations, and risk factors associated with this private arrangement.',
                        },
                      ].map((item, idx) => (
                        <label key={item.key} className="flex items-start gap-3 cursor-pointer group py-1">
                          <input
                            type="checkbox"
                            checked={(ffData.declarations as any)[item.key]}
                            onChange={(e) =>
                              setFfData({
                                ...ffData,
                                declarations: {
                                  ...ffData.declarations,
                                  [item.key]: e.target.checked,
                                },
                              })
                            }
                            className="mt-1 shrink-0 accent-gold-300 h-4 w-4 rounded"
                          />
                          <span className="leading-relaxed group-hover:text-ivory">
                            <strong className="text-gold-300 font-semibold">{idx + 1}.</strong> {item.text}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 11 & 12: EXECUTION & WITNESS */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-5 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                        <UserCheck size={16} /> 11. Investor Confirmation &amp; Digital Signature
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Place of Execution *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gurugram / New Delhi"
                          value={ffData.signaturePlace}
                          onChange={(e) => setFfData({ ...ffData, signaturePlace: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300"
                        />
                      </div>
                      <div className="text-[10px] text-mist/60 italic">
                        Digital consent provided under the Information Technology Act, 2000 upon form submission.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-5 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300">
                        <UserCheck size={16} /> 12. Witness / Introducer Confirmation
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Introducer / Witness Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={ffData.witnessName}
                          onChange={(e) => setFfData({ ...ffData, witnessName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Relationship / Role *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Director / Mutual Acquaintance"
                          value={ffData.witnessRelationship}
                          onChange={(e) => setFfData({ ...ffData, witnessRelationship: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-gold-300 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  TRACK 2: COMMERCIAL & PRE-LEASED REAL ESTATE
                  ───────────────────────────────────────────────────────────── */}
              {selectedTrack === 'commercial' && (
                <div className="space-y-8">
                  {/* Entity Profile */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-navy-700 pb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                        <Building size={16} /> 1. Commercial Investor / Entity Profile
                      </div>
                      <span className="text-[11px] text-mist/60 font-mono">{commData.appId}</span>
                    </div>

                    <div>
                      <label className="mb-2 block text-[11px] text-mist">Select Entity Structure *</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {(['Individual', 'Corporate', 'LLP', 'HUF / Family Trust'] as const).map((ent) => (
                          <button
                            key={ent}
                            type="button"
                            onClick={() => setCommData({ ...commData, entityType: ent })}
                            className={`rounded-xl border p-2.5 text-center text-xs font-semibold transition-all ${
                              commData.entityType === ent
                                ? 'border-blue-400 bg-blue-500/15 text-blue-200 ring-1 ring-blue-400/30'
                                : 'border-navy-700 bg-navy-900/60 text-mist hover:border-navy-600'
                            }`}
                          >
                            {ent}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">
                          {commData.entityType === 'Individual' ? 'Investor Full Name *' : 'Company / Entity Registered Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={commData.entityType === 'Individual' ? 'Your Name' : 'e.g. Acme Capital Advisors Pvt Ltd'}
                          value={commData.entityType === 'Individual' ? commData.investorName : commData.entityName}
                          onChange={(e) =>
                            commData.entityType === 'Individual'
                              ? setCommData({ ...commData, investorName: e.target.value })
                              : setCommData({ ...commData, entityName: e.target.value })
                          }
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                        />
                      </div>

                      {commData.entityType !== 'Individual' ? (
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Corporate Identification Number (CIN) / LLPIN *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. U70100HR2023PTC123456"
                            value={commData.cinOrRegNo}
                            onChange={(e) => setCommData({ ...commData, cinOrRegNo: e.target.value.toUpperCase() })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                          />
                        </div>
                      ) : (
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Permanent Account Number (PAN) *</label>
                          <input
                            type="text"
                            required
                            maxLength={10}
                            placeholder="e.g. ABCDE1234F"
                            value={commData.pan}
                            onChange={(e) => setCommData({ ...commData, pan: e.target.value.toUpperCase() })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                          />
                        </div>
                      )}
                    </div>

                    {commData.entityType !== 'Individual' && (
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Authorized Signatory Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="Full Name"
                            value={commData.authorizedSignatory}
                            onChange={(e) => setCommData({ ...commData, authorizedSignatory: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">Designation *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Director / Partner"
                            value={commData.signatoryDesignation}
                            onChange={(e) => setCommData({ ...commData, signatoryDesignation: e.target.value })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] text-mist">GSTIN</label>
                          <input
                            type="text"
                            placeholder="e.g. 06AAAAA0000A1Z5"
                            value={commData.gstin}
                            onChange={(e) => setCommData({ ...commData, gstin: e.target.value.toUpperCase() })}
                            className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Mobile / Direct Line *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={commData.mobile}
                          onChange={(e) => setCommData({ ...commData, mobile: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Official Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="investor@domain.com"
                          value={commData.email}
                          onChange={(e) => setCommData({ ...commData, email: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Base City *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gurugram / Mumbai"
                          value={commData.city}
                          onChange={(e) => setCommData({ ...commData, city: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Commercial Asset Preferences */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300 border-b border-navy-700 pb-3">
                      <Briefcase size={16} /> 2. Commercial Asset &amp; Return Preferences
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Investment Ticket Size / Capital Budget *</label>
                        <select
                          value={commData.budgetRange}
                          onChange={(e) => setCommData({ ...commData, budgetRange: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400"
                        >
                          <option value="₹75 Lakhs – ₹1.5 Crores">₹75 Lakhs – ₹1.5 Crores</option>
                          <option value="₹1.5 Crores – ₹3.5 Crores">₹1.5 Crores – ₹3.5 Crores</option>
                          <option value="₹3.5 Crores – ₹7.0 Crores">₹3.5 Crores – ₹7.0 Crores</option>
                          <option value="₹7.0 Crores – ₹15.0 Crores">₹7.0 Crores – ₹15.0 Crores</option>
                          <option value="₹15.0 Crores+">₹15.0 Crores+ (Institutional Portfolio)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Target Net Rental Yield Expectation *</label>
                        <select
                          value={commData.yieldExpectation}
                          onChange={(e) => setCommData({ ...commData, yieldExpectation: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400"
                        >
                          <option value="7.0% – 8.0% Net Rental Yield">7.0% – 8.0% Net Rental Yield (Grade-A Prime)</option>
                          <option value="8.0% – 9.0% Net Rental Yield">8.0% – 9.0% Net Rental Yield (Balanced High-Yield)</option>
                          <option value="9.0%+ Net Rental Yield">9.0%+ Net Rental Yield (High-Street / SCO Growth)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Location Corridor in Gurugram *</label>
                        <select
                          value={commData.targetCorridor}
                          onChange={(e) => setCommData({ ...commData, targetCorridor: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400"
                        >
                          <option value="Golf Course Extension Road">Golf Course Extension Road</option>
                          <option value="Cyber City / DLF Phase 2-3 / MG Road">Cyber City / DLF Phase 2-3 / MG Road</option>
                          <option value="Southern Peripheral Road (SPR - Sec 68-75)">Southern Peripheral Road (SPR - Sec 68-75)</option>
                          <option value="Dwarka Expressway Commercial Belt">Dwarka Expressway Commercial Belt</option>
                          <option value="Sohna Road / NH-48 Growth Corridor">Sohna Road / NH-48 Growth Corridor</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Tenant Profile Preference *</label>
                        <select
                          value={commData.tenantProfile}
                          onChange={(e) => setCommData({ ...commData, tenantProfile: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400"
                        >
                          <option value="Fortune 500 / Blue-chip MNCs">Fortune 500 / Blue-chip MNCs</option>
                          <option value="Scheduled Commercial Banks / BFSI">Scheduled Commercial Banks / BFSI</option>
                          <option value="National Food & Beverage / Retail Brands">National Food &amp; Beverage / Retail Brands</option>
                          <option value="Flexible (Any verified tenant with strong financials)">Flexible (Any verified tenant with strong financials)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] text-mist">Special Mandate Instructions / Cashflow Needs</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Prefer immediate rental payout, lease tenure of 9 years with 3 years lock-in, clear title validation required."
                        value={commData.specialRequirements}
                        onChange={(e) => setCommData({ ...commData, specialRequirements: e.target.value })}
                        className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-blue-400 placeholder:text-mist/40"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  TRACK 3: RESIDENTIAL LUXURY & CAPITAL GROWTH
                  ───────────────────────────────────────────────────────────── */}
              {selectedTrack === 'residential' && (
                <div className="space-y-8">
                  {/* Investor Details */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-navy-700 pb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        <Home size={16} /> 1. Residential Investor Profile
                      </div>
                      <span className="text-[11px] text-mist/60 font-mono">{resData.appId}</span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={resData.fullName}
                          onChange={(e) => setResData({ ...resData, fullName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">PAN Number</label>
                        <input
                          type="text"
                          maxLength={10}
                          placeholder="e.g. ABCDE1234F"
                          value={resData.pan}
                          onChange={(e) => setResData({ ...resData, pan: e.target.value.toUpperCase() })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs font-mono uppercase text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={resData.mobile}
                          onChange={(e) => setResData({ ...resData, mobile: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="investor@domain.com"
                          value={resData.email}
                          onChange={(e) => setResData({ ...resData, email: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Current City of Residence *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gurugram / Delhi / Bangalore"
                          value={resData.currentCity}
                          onChange={(e) => setResData({ ...resData, currentCity: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Property Preferences */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 border-b border-navy-700 pb-3">
                      <TrendingUp size={16} /> 2. Residential Investment &amp; Growth Strategy
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Property Typology *</label>
                        <select
                          value={resData.propertyType}
                          onChange={(e) => setResData({ ...resData, propertyType: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="Ultra-Luxury High-Rise Condominium">Ultra-Luxury High-Rise Condominium (4+ BHK)</option>
                          <option value="Premium 3 & 4 BHK Luxury Apartment">Premium 3 &amp; 4 BHK Luxury Apartment</option>
                          <option value="Signature Penthouse & Sky Villa">Signature Penthouse &amp; Sky Villa</option>
                          <option value="Gated Luxury Independent Builder Floor">Gated Luxury Independent Builder Floor</option>
                          <option value="Plotted Township / Gated Land Parcel">Plotted Township / Gated Land Parcel</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Target Investment Budget *</label>
                        <select
                          value={resData.budgetRange}
                          onChange={(e) => setResData({ ...resData, budgetRange: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="₹1.25 Crores – ₹2.50 Crores">₹1.25 Crores – ₹2.50 Crores</option>
                          <option value="₹2.50 Crores – ₹4.50 Crores">₹2.50 Crores – ₹4.50 Crores</option>
                          <option value="₹4.50 Crores – ₹8.00 Crores">₹4.50 Crores – ₹8.00 Crores</option>
                          <option value="₹8.00 Crores – ₹15.0 Crores">₹8.00 Crores – ₹15.0 Crores</option>
                          <option value="₹15.0 Crores+">₹15.0 Crores+ (Iconic Trophy Asset)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Corridor in Gurugram *</label>
                        <select
                          value={resData.preferredCorridor}
                          onChange={(e) => setResData({ ...resData, preferredCorridor: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="Dwarka Expressway (DXP Corridors)">Dwarka Expressway (DXP Corridors)</option>
                          <option value="Golf Course Extension Road">Golf Course Extension Road</option>
                          <option value="Southern Peripheral Road (SPR - Sec 68-75)">Southern Peripheral Road (SPR - Sec 68-75)</option>
                          <option value="New Gurgaon (Sectors 81–95)">New Gurgaon (Sectors 81–95)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Investment Goal / Horizon *</label>
                        <select
                          value={resData.investmentStrategy}
                          onChange={(e) => setResData({ ...resData, investmentStrategy: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="Pre-Launch Booking for Early Capital Growth (18–36 Months)">Pre-Launch Booking for Early Capital Growth (18–36 Months)</option>
                          <option value="Rental Income + Long-Term Capital Appreciation (5–8 Years)">Rental Income + Long-Term Capital Appreciation (5–8 Years)</option>
                          <option value="Portfolio Diversification with Self-Use Option">Portfolio Diversification with Self-Use Option</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Project Construction Stage *</label>
                        <select
                          value={resData.projectStage}
                          onChange={(e) => setResData({ ...resData, projectStage: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="Pre-Launch / Expression of Interest (EOI)">Pre-Launch / Expression of Interest (EOI - Maximum Upside)</option>
                          <option value="Under Construction (CLP Linked)">Under Construction (CLP Linked)</option>
                          <option value="Near Possession / Ready to Move (Immediate OC)">Near Possession / Ready to Move (Immediate OC)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Home Loan Assistance Required?</label>
                        <select
                          value={resData.homeLoanAssistance}
                          onChange={(e) => setResData({ ...resData, homeLoanAssistance: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400"
                        >
                          <option value="No, self-financed">No, 100% self-financed equity</option>
                          <option value="Yes, prefer pre-approved bank tie-ups (50–70%)">Yes, prefer pre-approved bank tie-ups (50–70%)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] text-mist">Specific Developer or Floor Preferences</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Prefer top developers (DLF, M3M, Godrej), high-rise unit with open green view."
                        value={resData.specificPreferences}
                        onChange={(e) => setResData({ ...resData, specificPreferences: e.target.value })}
                        className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-emerald-400 placeholder:text-mist/40"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  TRACK 4: STRATEGIC LAND BANKING & INDUSTRIAL / JV
                  ───────────────────────────────────────────────────────────── */}
              {selectedTrack === 'land_banking' && (
                <div className="space-y-8">
                  {/* Entity & Land Mandate */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-navy-700 pb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                        <Layers size={16} /> 1. Land &amp; Institutional Capital Entity
                      </div>
                      <span className="text-[11px] text-mist/60 font-mono">{landData.appId}</span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Investor Profile / Capacity *</label>
                        <select
                          value={landData.investorProfile}
                          onChange={(e) => setLandData({ ...landData, investorProfile: e.target.value as any })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="Developer / Industrialist">Developer / Industrialist / Manufacturer</option>
                          <option value="Individual HNI">Individual HNI / Private Land Buyer</option>
                          <option value="Institutional Fund">Institutional Fund / Family Office</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Company / Entity Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Apex Industrial Parks LLP"
                          value={landData.entityName}
                          onChange={(e) => setLandData({ ...landData, entityName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Contact Person *</label>
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={landData.contactPerson}
                          onChange={(e) => setLandData({ ...landData, contactPerson: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Designation *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Managing Director / Partner"
                          value={landData.designation}
                          onChange={(e) => setLandData({ ...landData, designation: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Registered City *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gurugram / Delhi"
                          value={landData.registeredCity}
                          onChange={(e) => setLandData({ ...landData, registeredCity: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Direct Mobile / WhatsApp *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={landData.mobile}
                          onChange={(e) => setLandData({ ...landData, mobile: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Official Email *</label>
                        <input
                          type="email"
                          required
                          placeholder="contact@entity.com"
                          value={landData.email}
                          onChange={(e) => setLandData({ ...landData, email: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Land Specification & Model */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300 border-b border-navy-700 pb-3">
                      <Landmark size={16} /> 2. Land Parcel Specification &amp; Development Model
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Land Classification / Purpose *</label>
                        <select
                          value={landData.landCategory}
                          onChange={(e) => setLandData({ ...landData, landCategory: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="Industrial & Manufacturing Land Parcels">Industrial &amp; Manufacturing Land Parcels</option>
                          <option value="Modern Warehousing & Logistics Park">Modern Warehousing &amp; Logistics Park</option>
                          <option value="Commercial / SCO Plotted Land">Commercial / SCO Plotted Land</option>
                          <option value="Institutional (School / University / Healthcare) Land">Institutional (School / University / Healthcare) Land</option>
                          <option value="Agricultural Land with High CLU / Master Plan Potential">Agricultural Land with High CLU / Master Plan Potential</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Target Corridor *</label>
                        <select
                          value={landData.targetCorridor}
                          onChange={(e) => setLandData({ ...landData, targetCorridor: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="Sohna / DMIC Corridor (Delhi-Mumbai Expressway)">Sohna / DMIC Corridor (Delhi-Mumbai Expressway)</option>
                          <option value="Gurugram Fringe & Manesar Industrial Corridor">Gurugram Fringe &amp; Manesar Industrial Corridor</option>
                          <option value="Pataudi / Bilaspur / Tauru Logistics Belt">Pataudi / Bilaspur / Tauru Logistics Belt</option>
                          <option value="KMP Expressway Multi-Modal Logistics Hub">KMP Expressway Multi-Modal Logistics Hub</option>
                          <option value="Pan-India Highway Arteries">Pan-India Highway Arteries</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Acreage Requirement *</label>
                        <select
                          value={landData.acreageRequirement}
                          onChange={(e) => setLandData({ ...landData, acreageRequirement: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="1 to 5 Acres">1 to 5 Acres</option>
                          <option value="5 to 20 Acres">5 to 20 Acres</option>
                          <option value="20 to 50 Acres">20 to 50 Acres</option>
                          <option value="50+ Acres">50+ Acres (Large Industrial Hub)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Deployment Capital *</label>
                        <select
                          value={landData.deploymentCapital}
                          onChange={(e) => setLandData({ ...landData, deploymentCapital: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="₹5 Crores – ₹15 Crores">₹5 Crores – ₹15 Crores</option>
                          <option value="₹15 Crores – ₹30 Crores">₹15 Crores – ₹30 Crores</option>
                          <option value="₹30 Crores – ₹60 Crores">₹30 Crores – ₹60 Crores</option>
                          <option value="₹60 Crores+">₹60 Crores+ (Institutional Mega-Project)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Engagement Model *</label>
                        <select
                          value={landData.engagementModel}
                          onChange={(e) => setLandData({ ...landData, engagementModel: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400"
                        >
                          <option value="100% Outright Clear-Title Acquisition">100% Outright Clear-Title Acquisition</option>
                          <option value="Joint Venture (JV) with Landowners">Joint Venture (JV) with Landowners</option>
                          <option value="Joint Development Agreement (JDA) Revenue Share">Joint Development Agreement (JDA) Revenue Share</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[11px] text-mist">Specific Land Requirements / Road Frontage Needs</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Minimum 60-meter road frontage required, immediate registry with clear mutation and demarcation."
                        value={landData.notes}
                        onChange={(e) => setLandData({ ...landData, notes: e.target.value })}
                        className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-amber-400 placeholder:text-mist/40"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  TRACK 5: NRI & GLOBAL WEALTH DESK
                  ───────────────────────────────────────────────────────────── */}
              {selectedTrack === 'nri_desk' && (
                <div className="space-y-8">
                  {/* Global Investor Profile */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-navy-700 pb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                        <Globe size={16} /> 1. NRI &amp; Overseas Investor Profile
                      </div>
                      <span className="text-[11px] text-mist/60 font-mono">{nriData.appId}</span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Full Name (as per Passport) *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your Full Name"
                          value={nriData.fullName}
                          onChange={(e) => setNriData({ ...nriData, fullName: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400 placeholder:text-mist/40"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Citizenship / Diaspora Status *</label>
                        <select
                          value={nriData.citizenshipStatus}
                          onChange={(e) => setNriData({ ...nriData, citizenshipStatus: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="Non-Resident Indian (NRI)">Non-Resident Indian (NRI)</option>
                          <option value="Overseas Citizen of India (OCI)">Overseas Citizen of India (OCI)</option>
                          <option value="Person of Indian Origin (PIO)">Person of Indian Origin (PIO)</option>
                          <option value="Foreign National">Foreign National / Global Entity</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Current Country of Residence *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. United Arab Emirates, USA, Singapore, UK"
                          value={nriData.residenceCountry}
                          onChange={(e) => setNriData({ ...nriData, residenceCountry: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">City of Residence *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Dubai, London, New York, Singapore"
                          value={nriData.residenceCity}
                          onChange={(e) => setNriData({ ...nriData, residenceCity: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Country Code</label>
                        <input
                          type="text"
                          placeholder="+971 / +1 / +44"
                          value={nriData.whatsappCountryCode}
                          onChange={(e) => setNriData({ ...nriData, whatsappCountryCode: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">WhatsApp / Mobile *</label>
                        <input
                          type="tel"
                          required
                          placeholder="50 123 4567"
                          value={nriData.whatsappNumber}
                          onChange={(e) => setNriData({ ...nriData, whatsappNumber: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400 placeholder:text-mist/40"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="investor@domain.com"
                          value={nriData.email}
                          onChange={(e) => setNriData({ ...nriData, email: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400 placeholder:text-mist/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cross-border Banking & Virtual Advisory */}
                  <div className="rounded-2xl border border-navy-700/80 bg-navy-800/80 p-6 backdrop-blur-sm shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300 border-b border-navy-700 pb-3">
                      <CreditCard size={16} /> 2. Cross-Border Banking, POA &amp; Virtual Consultation
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Remittance &amp; Repatriation Route *</label>
                        <select
                          value={nriData.remittanceRoute}
                          onChange={(e) => setNriData({ ...nriData, remittanceRoute: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="NRE Account (Fully Repatriable Principal & Gains)">NRE Account (Fully Repatriable Principal &amp; Gains)</option>
                          <option value="NRO Account (Non-Resident Ordinary - Restricted)">NRO Account (Non-Resident Ordinary - Restricted)</option>
                          <option value="FCNR Deposit / Foreign Currency Remittance">FCNR Deposit / Foreign Currency Remittance</option>
                          <option value="Direct Inward Wire Remittance (SWIFT)">Direct Inward Wire Remittance (SWIFT)</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Power of Attorney (POA) Arrangement *</label>
                        <select
                          value={nriData.poaStatus}
                          onChange={(e) => setNriData({ ...nriData, poaStatus: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="Avyaavati Legal POA Drafting & Facilitation Required">Avyaavati Legal POA Drafting &amp; Facilitation Required</option>
                          <option value="Existing Registered POA Holder Available in NCR">Existing Registered POA Holder Available in NCR</option>
                          <option value="Planning Personal Travel to Gurugram for Registration">Planning Personal Travel to Gurugram for Registration</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Asset Focus of Interest *</label>
                        <select
                          value={nriData.targetAssetClass}
                          onChange={(e) => setNriData({ ...nriData, targetAssetClass: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="Family & Friends 11% Fixed Return Desk">Family &amp; Friends 11% Fixed Return Desk</option>
                          <option value="Pre-Leased Commercial Office / Retail (High Rental Yield)">Pre-Leased Commercial Office / Retail (High Rental Yield)</option>
                          <option value="Luxury Residential Condominium (Golf Course Extn / DXP)">Luxury Residential Condominium (Golf Course Extn / DXP)</option>
                          <option value="Balanced Multi-Asset Portfolio">Balanced Multi-Asset Portfolio</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Allocation Budget (USD / INR) *</label>
                        <select
                          value={nriData.budgetInUsdOrInr}
                          onChange={(e) => setNriData({ ...nriData, budgetInUsdOrInr: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="$100,000 – $250,000 (~₹85 Lakhs – ₹2.1 Cr)">$100,000 – $250,000 (~₹85 Lakhs – ₹2.1 Cr)</option>
                          <option value="$250,000 – $500,000 (~₹2.1 Cr – ₹4.2 Cr)">$250,000 – $500,000 (~₹2.1 Cr – ₹4.2 Cr)</option>
                          <option value="$500,000 – $1,000,000 (~₹4.2 Cr – ₹8.4 Cr)">$500,000 – $1,000,000 (~₹4.2 Cr – ₹8.4 Cr)</option>
                          <option value="$1,000,000+ (~₹8.4 Crores+)">$1,000,000+ (~₹8.4 Crores+ Institutional)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Video Platform</label>
                        <select
                          value={nriData.consultationPlatform}
                          onChange={(e) => setNriData({ ...nriData, consultationPlatform: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="Google Meet">Google Meet</option>
                          <option value="Zoom">Zoom Video</option>
                          <option value="WhatsApp Video Call">WhatsApp Video Call</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Your Local Timezone</label>
                        <input
                          type="text"
                          placeholder="e.g. GST (Dubai) / GMT / EST"
                          value={nriData.preferredTimezone}
                          onChange={(e) => setNriData({ ...nriData, preferredTimezone: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] text-mist">Preferred Consultation Slot</label>
                        <select
                          value={nriData.preferredTimeSlot}
                          onChange={(e) => setNriData({ ...nriData, preferredTimeSlot: e.target.value })}
                          className="w-full rounded-lg border border-navy-600 bg-navy-900 px-3 py-2 text-xs text-ivory outline-none focus:border-purple-400"
                        >
                          <option value="Morning (9 AM - 12 PM IST)">Morning (9 AM - 12 PM IST)</option>
                          <option value="Afternoon (1 PM - 4 PM IST)">Afternoon (1 PM - 4 PM IST)</option>
                          <option value="Evening (5 PM - 8 PM IST)">Evening (5 PM - 8 PM IST)</option>
                          <option value="Late Night (9 PM - 11 PM IST)">Late Night (9 PM - 11 PM IST)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COMMON REGULATORY NOTICE & COMPLIANCE FOOTER */}
              <div className="rounded-2xl border border-navy-700/80 bg-navy-800/40 p-5 text-xs text-mist/80 space-y-3">
                <div className="font-semibold uppercase tracking-wider text-gold-300 text-[11px] flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-gold-300" /> Statutory Compliance &amp; Due Diligence Notice
                </div>
                <p className="leading-relaxed">
                  Submission of this application does not constitute automatic acceptance or binding contract. All transactions are subject to title verification, KYC documentation, regulatory clearances under the Companies Act 2013 and RERA, and execution of formal stamped legal agreements.
                </p>
                <div className="pt-2 border-t border-navy-700/60 text-[10px] text-mist/60">
                  <strong>Corporate Headquarters:</strong> Flat No. 204, Tower B2, Tulip Purple, Sector 69, Gurgaon - 122101, Haryana • Dispatched directly to Rahul Tripathi ({HR_CONFIG.applicationEmail})
                </div>
              </div>

              {/* ACTION SUBMIT BUTTON */}
              <div className="pt-4 space-y-4">
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-300 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-navy-900 transition-all duration-300 hover:bg-gold-200 hover:shadow-[0_0_30px_rgba(224,176,100,0.4)]"
                >
                  Submit Official {currentTrackConfig.title} Application
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-mist/60 px-2">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Encrypted transmission to Corporate Advisory Desk
                  </div>
                  <div>
                    Avyaavati Realtors Private Limited • Pan-India Pipeline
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
