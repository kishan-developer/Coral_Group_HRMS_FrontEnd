export const DASHBOARD_URL = (
  process.env.NEXT_PUBLIC_DASHBOARD_URL || 'http://localhost:3001'
).replace(/\/+$/, '');

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export interface RolePortal {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export const ROLE_PORTALS: RolePortal[] = [
  {
    id: 'superadmin',
    name: 'Super Admin',
    badge: 'Enterprise Governance',
    tagline: 'Centralized multi-company command center',
    description:
      'Oversee multiple companies, configure granular role-based permissions, audit security logs, manage subscriptions, and standardize leave policies from one executive cockpit.',
    highlights: [
      'Multi-company & branch administration',
      'Granular page & action-level RBAC matrix',
      'Real-time security audit logs & access control',
      'Global leave policies & master data configuration',
    ],
    metrics: [
      { label: 'Active Tenants', value: '24 Branches' },
      { label: 'Security Score', value: '99.8%' },
      { label: 'Policy Sync', value: 'Instant' },
    ],
  },
  {
    id: 'hr_manager',
    name: 'HR Manager',
    badge: 'Workforce Operations',
    tagline: 'End-to-end hiring, attendance, and people ops',
    description:
      'Automate digital onboarding links, monitor daily & monthly attendance, manage shifts and regularizations, track employee performance, and export executive HR reports in one click.',
    highlights: [
      'Live daily & monthly attendance monitoring + CSV import',
      '1-click digital joining links & document verification',
      'Shift scheduling, regularization & leave approvals',
      'Performance appraisals, training, assets & recruitment',
    ],
    metrics: [
      { label: 'Avg Onboarding', value: '< 10 mins' },
      { label: 'Attendance Sync', value: 'Real-Time' },
      { label: 'HR Reports', value: '8+ Formats' },
    ],
  },
  {
    id: 'accounts',
    name: 'Accounts & Payroll',
    badge: 'Finance Automation',
    tagline: 'Error-free monthly payroll & compliance',
    description:
      'Calculate attendance-linked salaries, manage salary structures, process reimbursements and employee loans, generate automated PDF payslips, and stay compliant with statutory deductions.',
    highlights: [
      'Attendance-synced monthly payroll runs',
      'Configurable earnings, deductions & tax slabs',
      'Expense claims, reimbursements & loan tracking',
      'Automated payslip generation & financial reports',
    ],
    metrics: [
      { label: 'Payroll Speed', value: '5x Faster' },
      { label: 'Calc Accuracy', value: '100%' },
      { label: 'Payslip Dispatch', value: 'Automated' },
    ],
  },
  {
    id: 'support',
    name: 'Support Desk',
    badge: 'Employee Helpdesk',
    tagline: 'Fast internal ticketing & knowledge base',
    description:
      'Resolve IT, HR, and operational tickets with structured SLAs, live chat assistance, internal announcements, and a self-service knowledge base for your entire workforce.',
    highlights: [
      'Categorized employee tickets & priority queues',
      'Live support chat & escalation workflows',
      'Company-wide announcements & technical guides',
      'Resolution time analytics & satisfaction tracking',
    ],
    metrics: [
      { label: 'Avg Response', value: '12 mins' },
      { label: 'SLA Met', value: '98.4%' },
      { label: 'Self-Service', value: '24/7' },
    ],
  },
  {
    id: 'employee',
    name: 'Employee Self-Service',
    badge: 'Everyday Workspace',
    tagline: 'Empower every employee from web & mobile',
    description:
      'Let team members check in via GPS or web, view attendance calendars, apply for CL/PL leaves, download monthly payslips, and keep their personal profile up to date effortlessly.',
    highlights: [
      'Instant check-in/out & personal attendance calendar',
      'Real-time CL/PL leave balance & 1-tap requests',
      'Secure access to monthly payslips & tax docs',
      'Profile management & instant notifications',
    ],
    metrics: [
      { label: 'Leave Requests', value: '15 sec' },
      { label: 'Payslip Access', value: 'Anytime' },
      { label: 'Mobile App', value: 'Android' },
    ],
  },
];

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString('en-IN')}`;

export const PRICING_PLANS = [
  {
    name: 'Starter',
    tagline: 'For growing teams digitizing core HR & attendance',
    monthlyPrice: 3999,
    annualPrice: 3199,
    popular: false,
    cta: 'Start Free Trial',
    features: [
      'Up to 50 active employees',
      'Daily & monthly attendance tracking',
      'Leave management (CL / PL rules)',
      'Digital employee joining forms',
      'Employee self-service portal',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    tagline: 'Complete HR, automated payroll & GPS workforce suite',
    monthlyPrice: 9999,
    annualPrice: 7999,
    popular: true,
    cta: 'Get Started Now',
    features: [
      'Up to 250 active employees',
      'All 5 role-based dashboards (RBAC)',
      'Automated monthly payroll & payslips',
      'Mobile GPS Attendance App sync',
      'Shift scheduling & regularization',
      'Expenses, loans & reimbursement workflows',
      'Priority support & custom reports',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'Multi-company governance with custom SLAs & integrations',
    monthlyPrice: 24999,
    annualPrice: 19999,
    popular: false,
    cta: 'Contact Sales',
    features: [
      'Unlimited employees & branches',
      'Multi-tenant Super Admin control center',
      'Granular page & action permission controls',
      'Dedicated audit logs & compliance suite',
      'Biometric & custom ERP API integrations',
      'Dedicated onboarding specialist & 24/7 SLA',
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Switching to Coral Group HRMS cut our monthly payroll cycle from four days to under two hours. Attendance syncs straight from field staff check-ins into salary sheets without a single manual spreadsheet.',
    author: 'Priya Deshmukh',
    role: 'Head of HR Operations',
    company: 'Apex Infrastructure Ltd.',
  },
  {
    quote:
      'Having separate, tailored workspaces for HR, Accounts, Support, and Employees eliminated permission headaches completely. Our audit compliance has never been cleaner.',
    author: 'Rajeshwar Nair',
    role: 'Finance Controller',
    company: 'Vanguard Logistics Group',
  },
  {
    quote:
      'Digital joining links changed how we hire across branches. New joiners submit documents before day one, and their profiles flow straight into HR review.',
    author: 'Ananya Kulkarni',
    role: 'Talent & People Lead',
    company: 'Meridian Tech Solutions',
  },
];

export const FAQS = [
  {
    q: 'How does the separated FrontEnd and Dashboard architecture work?',
    a: 'Your public corporate portal and candidate digital joining forms run on the fast public website, while authenticated staff sign into the dedicated Dashboard portal with role-based access.',
  },
  {
    q: 'Does Coral Group HRMS support mobile GPS attendance?',
    a: 'Yes! Our Android Attendance App syncs live GPS check-ins, shift timings, and field logs directly with the HR Manager daily and monthly attendance dashboards.',
  },
  {
    q: 'Can we customize permissions for each role or user?',
    a: 'Absolutely. Super Admins have granular page-level and action-level RBAC controls to configure exactly what HR Managers, Accounts, Support, and Employees can view or edit.',
  },
  {
    q: 'How are employee joining forms handled?',
    a: 'HR generates a secure, time-bound digital joining link from the Dashboard. Candidates open it on the public FrontEnd portal, fill in personal, banking, and family details, and submit directly for HR approval.',
  },
  {
    q: 'Can we switch visual themes or brand colors?',
    a: 'Yes—use the built-in Enterprise Theme Switcher in the navigation bar to preview Coral Lime, Royal Sapphire, Emerald Mint, Deep Amethyst, and Pure Slate palettes instantly.',
  },
];
