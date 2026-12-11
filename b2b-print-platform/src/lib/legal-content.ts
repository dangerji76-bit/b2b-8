export interface LegalDocument {
  slug: string;
  number: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'privacy-policy',
    number: '01',
    title: 'Privacy Policy',
    summary: 'How we collect, protect, and limit the use of business and contact information.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Data We Collect',
        points: [
          'We collect business contact names, work email addresses, phone numbers, company names, optional GSTIN numbers, and service location details submitted during registration or quotation requests.',
          'We collect technical access logs and session identifiers necessary to maintain account security and prevent unauthorized access.',
        ],
      },
      {
        heading: '2. Purpose & Strict Limits',
        points: [
          'Your data is used strictly to match corporate buyers with independent printing service providers and wholesale consumables suppliers.',
          'We never sell, rent, or trade business contact lists or personal data to third-party data brokers.',
        ],
      },
      {
        heading: '3. Data Retention & Protection',
        points: [
          'Account and enquiry records are retained only for active business operations and statutory tax or audit compliance.',
          'All data is transmitted over encrypted TLS channels and stored in access-controlled PostgreSQL databases.',
        ],
      },
    ],
  },
  {
    slug: 'cookie-policy',
    number: '02',
    title: 'Cookie & Tracking Policy',
    summary: 'Transparent disclosure of essential session cookies and optional analytics controls.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Strictly Necessary Cookies',
        points: [
          'We use encrypted HTTP-only session cookies to keep you signed in securely across dashboards and protect forms against cross-site request forgery.',
          'Essential cookies cannot be disabled as the platform cannot authenticate users without them.',
        ],
      },
      {
        heading: '2. Optional Analytics & Consent Controls',
        points: [
          'Non-essential performance metrics are disabled by default until you explicitly opt in via our Cookie Consent Banner.',
          'You may update or withdraw your cookie preferences at any time using the browser storage controls or cookie banner.',
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    number: '03',
    title: 'Terms & Conditions',
    summary: 'Rules governing access, acceptable B2B use, intellectual property, and liability limits.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Platform Scope & Acceptable Use',
        points: [
          'This platform operates exclusively as a B2B marketplace connecting organizations with independent printing technicians and wholesale consumables suppliers.',
          'Users must provide accurate business details and must not submit fraudulent enquiries, spam, or automated scraping requests.',
        ],
      },
      {
        heading: '2. Intellectual Property & Brand Neutrality',
        points: [
          'All platform software, interface designs, generic taxonomies, and original documentation belong to the platform operator.',
          'The platform operates on a strict manufacturer-independent basis and claims no affiliation with any hardware or printer manufacturer.',
        ],
      },
      {
        heading: '3. Limitation of Liability',
        points: [
          'Direct service contracts and supply orders are executed between the participating buyer organization and the chosen independent vendor.',
          'To the maximum extent permitted by applicable law, the platform operator is not liable for indirect, incidental, or consequential commercial losses.',
        ],
      },
    ],
  },
  {
    slug: 'business-service-terms',
    number: '04',
    title: 'Business Service Terms',
    summary: 'Standards for written service scopes, client responsibilities, and remote or on-site delivery.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Written Scope of Work',
        points: [
          'Every service quotation accepted through the platform must specify clear deliverables, SLA response windows, device quantities, and pricing.',
          'Any out-of-scope hardware parts or emergency visits require separate written approval from the buyer organization.',
        ],
      },
      {
        heading: '2. Client Responsibilities',
        points: [
          'Client organizations must ensure safe physical access to office printing equipment for scheduled on-site maintenance.',
          'Clients are responsible for backing up local document queues or network configurations prior to firmware or driver servicing.',
        ],
      },
    ],
  },
  {
    slug: 'remote-access-authorisation',
    number: '05',
    title: 'Remote Access Authorisation Policy',
    summary: 'Mandatory written consent, credential safety, and instant session termination rules.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Explicit Written Permission Required',
        points: [
          'No service provider may initiate a remote diagnostic or print-server configuration session without an active, logged Remote Access Authorisation from the client.',
          'Clients can grant or revoke remote session permissions at any moment directly from their Business Dashboard.',
        ],
      },
      {
        heading: '2. Credential & Session Security',
        points: [
          'Technicians must never ask clients to share permanent administrator passwords via email, chat, or phone.',
          'All remote troubleshooting must use temporary, single-session access codes and remains visible to the client administrator throughout the session.',
        ],
      },
    ],
  },
  {
    slug: 'data-processing-addendum',
    number: '06',
    title: 'Data Processing Addendum (DPA)',
    summary: 'Clarification of Data Controller and Data Processor roles for enterprise procurement teams.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Controller & Processor Roles',
        points: [
          'Each corporate buyer acts as the Data Controller for its internal employee contact details and fleet inventory records.',
          'The platform acts as a Data Processor when routing quotation requests, SLA records, and audit logs strictly on the buyer organization’s documented instructions.',
        ],
      },
      {
        heading: '2. Subprocessing & Safeguards',
        points: [
          'All authorized infrastructure subprocessors are bound by written confidentiality and security obligations equivalent to this addendum.',
          'Upon account termination, processor records are deleted or anonymized within 30 days unless retention is required by law.',
        ],
      },
    ],
  },
  {
    slug: 'subprocessor-disclosure',
    number: '07',
    title: 'Subprocessor Disclosure',
    summary: 'Transparent register of third-party infrastructure providers supporting platform delivery.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Authorized Infrastructure Subprocessors',
        points: [
          'Managed Cloud PostgreSQL Hosting: Encrypted relational database storage and automated daily backups.',
          'Application Edge Hosting: Serverless compute and TLS certificate termination for web traffic.',
          'Transactional Email Relay: Delivery of quotation alerts, verification notices, and privacy request confirmations.',
        ],
      },
    ],
  },
  {
    slug: 'payment-cancellation-refund-policy',
    number: '08',
    title: 'Payment, Cancellation & Refund Policy',
    summary: 'Transparent rules for invoicing, notice periods, and fee adjustments.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Quotations & Direct Invoicing',
        points: [
          'Platform registration and standard RFQ submissions are currently free of charge.',
          'Commercial service fees and wholesale consumable invoices are settled directly between the buyer organization and the selected vendor per agreed quotation terms.',
        ],
      },
      {
        heading: '2. Cancellations & Refunds',
        points: [
          'Scheduled on-site maintenance visits may be cancelled or rescheduled without penalty up to 24 hours prior to the agreed SLA window.',
          'Where advance deposits are paid to a vendor, unused balances for unperformed services are refundable within 7 business days of written cancellation.',
        ],
      },
    ],
  },
  {
    slug: 'communication-marketing-policy',
    number: '09',
    title: 'Communication & Marketing Policy',
    summary: 'Strict opt-in consent for promotional messages and immediate opt-out controls.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Transactional vs. Marketing Messages',
        points: [
          'Transactional notifications (such as received quotations, security alerts, and SLA updates) are sent automatically as part of active service workflows.',
          'Promotional newsletters or marketplace updates are sent only if you explicitly check the opt-in box during registration or in your account settings.',
        ],
      },
    ],
  },
  {
    slug: 'independent-provider-disclaimer',
    number: '10',
    title: 'Independent Provider & Trademark Disclaimer',
    summary: 'Explicit declaration of complete independence from all printer and hardware manufacturers.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Manufacturer-Independent Marketplace',
        points: [
          'This platform is an independent B2B service and supply marketplace. We are not affiliated with, endorsed by, authorized by, or sponsored by any printer, scanner, or office equipment manufacturer.',
          'All service providers listed on the platform operate as independent third-party businesses.',
        ],
      },
      {
        heading: '2. Generic Device Terminology',
        points: [
          'All equipment categories (such as ink-based, laser, multifunction, and large-format printing devices) are described using generic industry-standard terminology.',
        ],
      },
    ],
  },
  {
    slug: 'business-identity-disclosure',
    number: '11',
    title: 'Business Identity & Service Disclosure',
    summary: 'Clear identification of platform operations, verification standards, and service delivery.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Platform Operation & Verification',
        points: [
          'This platform provides digital procurement, RFQ routing, and vendor management workflows for corporate offices, institutions, technicians, and wholesale suppliers.',
          'Business verification badges indicate that an administrator has reviewed the submitted company registration details and optional GSTIN format.',
        ],
      },
    ],
  },
  {
    slug: 'compliance-transparency',
    number: '12',
    title: 'Compliance & Transparency Policy',
    summary: 'Commitment to verifiable business claims, audit trails, and honest marketplace listings.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Verifiable Claims & Authentic Listings',
        points: [
          'We prohibit fabricated reviews, unverified certification claims, and misleading manufacturer affiliation statements across all vendor profiles.',
          'Critical administrative approvals and remote access consents are recorded in timestamped audit logs.',
        ],
      },
    ],
  },
  {
    slug: 'security-practices',
    number: '13',
    title: 'Security Practices',
    summary: 'Technical safeguards including encryption, role-based access control, and validation.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Application & Data Security',
        points: [
          'All user passwords are hashed using industry-standard salted bcrypt cryptography before storage.',
          'Strict Role-Based Access Control (RBAC) isolates Corporate Buyer, Service Provider, Wholesale Supplier, and Administrator endpoints.',
          'All API inputs undergo server-side schema validation and parameterized database queries to prevent SQL injection and XSS attacks.',
        ],
      },
    ],
  },
  {
    slug: 'accessibility-statement',
    number: '14',
    title: 'Accessibility Statement',
    summary: 'Commitment to readable typography, high contrast, and keyboard-accessible navigation.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Inclusive Corporate Design',
        points: [
          'Our interface uses high-contrast corporate typography, clear focus indicators, semantic HTML landmarks, and keyboard-navigable forms aligned with WCAG 2.1 AA principles.',
          'If you encounter any accessibility barrier while submitting an enquiry or reviewing documents, please contact our support team via the Contact Us page.',
        ],
      },
    ],
  },
  {
    slug: 'privacy-requests-policy',
    number: '15',
    title: 'Privacy Requests Policy',
    summary: 'How registered users can request access, correction, or deletion of their business data.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Exercising Your Data Rights',
        points: [
          'Registered users can submit formal requests for data access, record correction, processing restriction, or account deletion directly through our Privacy Request portal.',
          'All requests undergo account verification and are fulfilled within 15 business days.',
        ],
      },
    ],
  },
];
