import { ServiceItem, Founder, Article } from './types';

export const MORTGAGE_SERVICES: ServiceItem[] = [
  {
    id: 'resident-villa',
    label: 'High-Value Private Residential Mortgages',
    description: 'Bespoke mortgage arrangements for ultra-high-net-worth primary homeowners and investors. We secure preferred pricing and flexible debt covenants for premium villas (Palm Jumeirah, Emirates Hills, Dubai Hills) and luxury penthouses.',
    howWeAddValue: 'Leveraging exclusive relationships with regional private banks to waive standard LTV caps and provide high-liquidity lending solutions tailored to complex income streams.'
  },
  {
    id: 'non-resident',
    label: 'Non-Resident & International Investors',
    description: 'Tailored financing for global clients seeking exposure to the Dubai real estate market without local residency status. We manage the entire verification and administrative process remotely.',
    howWeAddValue: 'We bypass standard physical residency checks through vetted legal proxies and introduce international asset-backing options to lower interest rates.'
  },
  {
    id: 'portfolio-refinance',
    label: 'Multi-Asset Portfolio Refinancing & Consolidation',
    description: 'Restructuring and syndicating existing mortgages to release equity or reduce carrying costs. Ideal for developers or individuals holding five or more residential or commercial assets in the UAE.',
    howWeAddValue: 'Cross-collateralisation strategies that bundle secondary properties to negotiate a single, lower interest rate, freeing up instant cash flow for new acquisitions.'
  },
  {
    id: 'commercial-finance',
    label: 'Commercial Real Estate & Structured Debt',
    description: 'Financing solutions for corporate headquarters, warehouses, retail spaces, and boutique hotels in free zones or mainland Dubai. Underwriting is based on commercial yield projection and custom metrics.',
    howWeAddValue: 'We interface directly with institutional underwriters using sophisticated debt-service-coverage ratio (DSCR) modeling to secure amortisation profiles extending past 15 years.'
  },
  {
    id: 'equity-release',
    label: 'Equity Release & Off-Plan Bridging Loans',
    description: 'Shorter-term liquidity facilities backed by finished properties to fund off-plan development commitments, tax clearing, or venture investments with zero pre-payment penalties.',
    howWeAddValue: 'Pre-vetted bridge facilities that can be executed in under 10 banking days, providing clients with agile capitalization opportunities.'
  }
];

export const BUSINESS_SERVICES: ServiceItem[] = [
  {
    id: 'licensing-advisory',
    label: 'DIFC, DFSA, & ADGM Licensing Setup',
    description: 'End-to-end management consultancy guiding asset managers, family offices, and broker-dealers through the rigorous regulatory authorisations in Dubai (DIFC) and Abu Dhabi (ADGM).',
    howWeAddValue: 'We draft the complete regulatory business plan, compliance manual, and risk management systems, maintaining a 100% first-pass approval rating with the authorities.'
  },
  {
    id: 'operational-optimization',
    label: 'Operational Excellence & Scaled Infrastructure',
    description: 'System-by-system audit of financial services companies to integrate modern SaaS stacks, automate client onboarding (KYC/AML), and eliminate structural operational bottlenecks.',
    howWeAddValue: 'Typically reducing trade execution cycles and back-office reconciliations by 35% using API-first automated reporting lines.'
  },
  {
    id: 'compliance-audit',
    label: 'Fractional MLRO & Compliance Officer Support',
    description: 'Retained expert consultancy mimicking in-house Compliance Officers, providing proactive regulatory reporting, transaction monitoring, and external regulatory audit defense.',
    howWeAddValue: 'We provide pre-audit simulated inspections to iron out any AML gaps before the official regulatory frameworks execute their annual check.'
  },
  {
    id: 'product-structuring',
    label: 'Investment Product Structuring & Fund Launching',
    description: 'Consultancy regarding the technical setup of regional investment vehicles, Qualified Investor Funds (QIFs), and domestic mutual fund frameworks under the SCA guidelines.',
    howWeAddValue: 'Aligning custom fund structures with tax-optimized jurisdictions to ensure seamless fundraising with institutional European and GCC allocators.'
  },
  {
    id: 'scaled-strategy',
    label: 'Corporate Strategy & Advisory M&A',
    description: 'Specialist advice for independent wealth management boutiques and mortgage consultancies looking to scale via strategic partnerships, equity events, or regional market expansions.',
    howWeAddValue: 'Formulating robust, multi-year valuation metrics and matching boutique founders with capital placement partners in the UAE and wider GCC.'
  }
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Daniel Oakstone',
    title: 'Co-Founder & Head of Mortgage Advisory',
    email: 'daniel@oakstone.ae',
    linkedIn: 'https://linkedin.com/in/daniel-oakstone-luxury-finance',
    quote: 'Wealth execution in Dubai requires immediate access to private capital pools. We build the direct channel.',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    bio: 'Daniel Oakstone has spent over 15 years navigating structured property debt in Dubai. Prior to co-founding Oakstone, Daniel served as Senior Private Banker for a major regional financial institution, arranging over AED 3.2 Billion in private residential debt pools. He maintains direct, personal relationships with key retail and private banking executives throughout the UAE, ensuring bespoke treatment and unadvertised financing rates for discerning investors.'
  },
  {
    name: 'Avegale Stone',
    title: 'Co-Founder & Managing Partner',
    email: 'avegale@oakstone.ae',
    linkedIn: 'https://linkedin.com/in/avegale-stone-difc-regulatory',
    quote: 'Regulatory compliance is not a friction point; it is the ultimate competitive advantage in professional services.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    bio: 'Avegale Stone is a regulatory compliance specialist who has spearheaded the licensing of 40+ asset managers, wealth boutique firms, and family offices in the DIFC (DFSA) and ADGM (FSRA) since 2011. Formerly a senior regulatory examiner, Avegale helps international firms transition into the Middle East financial sector seamlessly. Her strategic risk frameworks and policy design ensure clients remain fully compliant under the modern UAE central banking landscape.'
  }
];

export const INSIGHTS_ARTICLES: Article[] = [
  {
    id: 'non-resident-utnw',
    slug: 'unlocked-non-resident-structured-mortgages',
    category: 'Mortgage Advisory',
    date: 'May 14, 2026',
    readTime: '6 min read',
    title: 'Unlocking Structured Mortgages in Dubai: A Guide for Non-Resident UHNW Investors',
    excerpt: 'How overseas investors can optimize luxury real estate debt without holding physical UAE residency status.',
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800',
    content: [
      'Dubai luxury real estate remains an attractive asset class for ultra-high-net-worth individuals (UHNWIs) globally. However, one of the primary hurdles for international investors is structuring tax-efficient real estate financing without a resident visa.',
      'Historically, regional retail banks limited non-resident financing to high-cost, low-LTV (Loan-to-Value) structures that required tedious physical signatures and administrative logjams. Today, a new crop of private-client programs has fundamentally changed the landscape.',
      'By utilizing custom power-of-attorney frameworks and structured trust holding companies, global buyers can raise up to 60% leverage with prefered interest margins starting around the 3.9% range.',
      'In this article, we outline the exact documentation trail, the strategic banking networks to target, and how to successfully execute a cross-border closing in under 15 days entirely online.'
    ]
  },
  {
    id: 'dfsa-family-offices',
    slug: 'navigating-dfsa-family-office-guidelines',
    category: 'Business Regulations',
    date: 'April 28, 2026',
    readTime: '8 min read',
    title: 'Navigating the Changing DFSA Regime for Virtual Assets & Family Offices in DIFC',
    excerpt: 'Key compliance considerations for single and multi-family offices managing wealth out of the Dubai International Financial Centre.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    content: [
      'The Dubai Financial Services Authority (DFSA) has recently updated regulatory circulars governing the operational mandates of Family Offices based in the Dubai International Financial Centre (DIFC).',
      'Under the revised rules, the distinction between private wealth administration and public registry offering has been tightened. Specifically, foreign trusts holding multi-jurisdictional assets must re-verify their Ultimate Beneficial Owners (UBO) under a highly standardized format.',
      'Additionally, compliance requirements for dealing in tokenized real-estate assets and secure virtual holdings now require a dedicated, resident Compliance Officer or fractional MLRO (Money Laundering Reporting Officer) with localized accreditation.',
      'Understanding these obligations prevents costly audit gaps and ensures family offices can leverage the unmatched corporate privacy laws unique to the free zone.'
    ]
  },
  {
    id: 'equity-release-uae',
    slug: 'equity-release-industrial-commercial-properties',
    category: 'Commercial Debt',
    date: 'March 15, 2026',
    readTime: '5 min read',
    title: 'Equity Release Strategies: Optimising UAE Industrial & Commercial Property Portfolios',
    excerpt: 'How businesses and warehouse owners can free up structural capital tied in brick-and-mortar assets.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    content: [
      'Over-leveraging residential portfolios is widely understood, but commercial warehousing and industrial holdings present a significantly underutilized asset-financing mechanism in mainland UAE.',
      'Owners of retail plazas, distribution hubs, or corporate headquarters often sit on substantial paper capital that yields negative liquidity. With structured equity release loans, you can secure up to 55% of the appraised value as cash with interest-only periods extending for 36 months.',
      'This capital can immediately be deployed for operational scaling, stock acquisition, or regional product launches without diluting co-founder equity or raising costly venture debt.',
      'We discuss how the credit underwriting of commercial property operates differently, moving away from simple salary calculations to deep, net-operating-income (NOI) analysis.'
    ]
  },
  {
    id: 'fintech-compliance-difc',
    slug: 'building-compliance-first-advisory-fintechs',
    category: 'FinTech Startup',
    date: 'February 10, 2026',
    readTime: '7 min read',
    title: 'Building a Compliance-First Advisory Firm: Essential Lessons for UAE FinTechs',
    excerpt: 'An execution plan for digital brokers and investment startups to launch compliant platforms in the GCC.',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    content: [
      'As Middle East venture funding flows back into wealth technology and robot-advisory software, many young founders make the fatal error of building the product first and addressing local regulations last.',
      'Operating as an unauthorized broker-dealer in mainland UAE or free zones can result in severe fines and permanent blacklisting. Structuring a compliance-first architecture from Day 1 is the most defensive way to ensure long-term viability.',
      'By cooperating with sandbox regimes, creating digital trust agreements, and holding secure escrow pools in certified banks, startups can test their software alongside genuine capital before applying for complete DFSA category classes.',
      'This guide breaks down the tiered license classifications and offers an affordable timeline for digital advisory setups.'
    ]
  }
];

export const STATS = [
  { figure: 'AED 3.2B+', label: 'Structured Debt Arranged' },
  { figure: '40+', label: 'DIFC/ADGM Licenses Secured' },
  { figure: '15+ Yrs', label: 'Average Dubai Market Authority' },
  { figure: '100%', label: 'Regulatory First-Pass Approvals' }
];

export const PHILOSOPHY = {
  quote: "Discerning clients do not want a process; they want a signature result. We operate with discretion, precision, and alignment of interest.",
  principles: [
    {
      title: "Radical Discretion",
      description: "Wealth and legal structuring are deeply private. We do not maintain public case studies listing specific individual client assets or corporate details. Our records remain entirely confidential."
    },
    {
      title: "Direct Capital Channels",
      description: "Unlike brokerage networks that rely on standard bank phone-lines, we utilize direct interfaces with regional risk committee members. This bypasses automated filters and saves weeks of timeline delay."
    },
    {
      title: "Compliance-First Underwriting",
      description: "We design structures that fit regulatory expectations effortlessly. By anticipating compliance challenges, we construct applications that pass audit checks on first submission."
    }
  ]
};

export const VALUES = [
  {
    title: "Client Centricity",
    text: "We serve a limited number of clients simultaneously, ensuring every account receives senior-level attention. You will never be handoff to junior account handlers."
  },
  {
    title: "UAE Regulatory Mastery",
    text: "We live and operates inside the premium DIFC ecosystem, tracking central banking and FSRA policy shifts daily to give you ahead-of-time planning."
  },
  {
    title: "Clear Alignments",
    text: "No hidden broker commission splits or unexpected kickbacks. Our advisory fees are fully transparent, fixed at project launch, and aligned with your success."
  },
  {
    title: "Structured Execution",
    text: "Everything runs on a timeline. From first onboarding checks to Zoho integration triggers and final bank signatures, every task is detailed on your live dashboard."
  }
];
