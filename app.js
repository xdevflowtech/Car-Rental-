const appRoot = document.getElementById('app');

const nf = new Intl.NumberFormat('en-US');
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});
const decimal = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const demo = {
  metrics: {
    totalCars: 248,
    availableCars: 62,
    activeRentals: 186,
    revenue: 1824000,
    pendingBookings: 37,
    cancelledBookings: 4,
    customerSatisfaction: 96.4,
    monthlyGrowth: 18.2,
  },
  kpis: [
    { label: 'Total Cars', value: 248, delta: '+12 this month', tone: 'blue', icon: 'car-front' },
    { label: 'Available Cars', value: 62, delta: '25% ready', tone: 'green', icon: 'badge-check' },
    { label: 'Active Rentals', value: 186, delta: '91 in premium tier', tone: 'purple', icon: 'route' },
    { label: 'Revenue', value: 1824000, delta: '+18.2% MoM', tone: 'amber', icon: 'wallet-cards' },
    { label: 'Pending Bookings', value: 37, delta: '12 need approval', tone: 'amber', icon: 'clock-3' },
    { label: 'Cancelled Bookings', value: 4, delta: '-31% vs last month', tone: 'red', icon: 'circle-x' },
    { label: 'Customer Satisfaction', value: 96.4, delta: '+1.8 pts', tone: 'green', icon: 'star' },
    { label: 'Monthly Growth', value: 18.2, delta: 'Forecast 21.0%', tone: 'blue', icon: 'line-chart' },
  ],
  revenueTrend: [32, 35, 44, 39, 47, 51, 55, 54, 61, 59, 68, 74],
  fleetUsage: [82, 76, 88, 92, 78, 85, 90],
  bookingHeatmap: [
    [0.38, 0.42, 0.56, 0.7, 0.74, 0.81, 0.79],
    [0.31, 0.36, 0.5, 0.68, 0.76, 0.83, 0.86],
    [0.22, 0.29, 0.41, 0.57, 0.69, 0.77, 0.82],
    [0.18, 0.25, 0.35, 0.49, 0.61, 0.74, 0.8],
    [0.14, 0.22, 0.33, 0.46, 0.58, 0.67, 0.73],
    [0.16, 0.23, 0.31, 0.43, 0.56, 0.63, 0.69],
  ],
  revenueByVehicle: [
    { name: 'BMW i7 xDrive60', amount: 248000 },
    { name: 'Mercedes-Maybach S680', amount: 232000 },
    { name: 'Range Rover Autobiography', amount: 198000 },
    { name: 'Bentley Bentayga EWB', amount: 186000 },
    { name: 'Tesla Model X Plaid', amount: 172000 },
  ],
  monthlyBookings: [12, 15, 18, 17, 22, 24, 26, 25, 29, 31, 35, 38],
  vehicles: [
    {
      id: 'veh-101',
      name: 'BMW i7',
      model: 'xDrive60',
      registration: 'AI-7812',
      mileage: 12480,
      fuel: 'Electric',
      transmission: 'Automatic',
      seats: 5,
      dailyRate: 990,
      availability: 'Available',
      aiPricingScore: 94,
      maintenance: 'Healthy',
      status: 'Ready',
      accent: 'from-blue-500 to-cyan-400',
      location: 'Downtown HQ',
      note: 'Frequently booked by VIP business travelers.',
    },
    {
      id: 'veh-102',
      name: 'Mercedes-Maybach',
      model: 'S680',
      registration: 'AI-8821',
      mileage: 8600,
      fuel: 'Petrol',
      transmission: 'Automatic',
      seats: 4,
      dailyRate: 1450,
      availability: 'Reserved',
      aiPricingScore: 88,
      maintenance: 'Service due in 12 days',
      status: 'Premium Hold',
      accent: 'from-violet-500 to-fuchsia-500',
      location: 'Airport Terminal 3',
      note: 'Often paired with chauffeur bookings.',
    },
    {
      id: 'veh-103',
      name: 'Range Rover',
      model: 'Autobiography LWB',
      registration: 'AI-4026',
      mileage: 16750,
      fuel: 'Hybrid',
      transmission: 'Automatic',
      seats: 5,
      dailyRate: 1180,
      availability: 'Available',
      aiPricingScore: 91,
      maintenance: 'Healthy',
      status: 'Ready',
      accent: 'from-emerald-500 to-teal-400',
      location: 'North Garage',
      note: 'High family and executive demand.',
    },
    {
      id: 'veh-104',
      name: 'Tesla Model X',
      model: 'Plaid',
      registration: 'AI-3091',
      mileage: 9800,
      fuel: 'Electric',
      transmission: 'Automatic',
      seats: 6,
      dailyRate: 1080,
      availability: 'Available',
      aiPricingScore: 97,
      maintenance: 'Tyres monitored',
      status: 'Ready',
      accent: 'from-sky-500 to-blue-400',
      location: 'West Charging Hub',
      note: 'Best response to corporate roadshows.',
    },
    {
      id: 'veh-105',
      name: 'Cadillac Escalade',
      model: 'V-Series',
      registration: 'AI-1145',
      mileage: 14300,
      fuel: 'Petrol',
      transmission: 'Automatic',
      seats: 7,
      dailyRate: 1120,
      availability: 'Active rental',
      aiPricingScore: 85,
      maintenance: 'Inspection tomorrow',
      status: 'On Trip',
      accent: 'from-orange-500 to-amber-400',
      location: 'City Center',
      note: 'Booked for executive group transfer.',
    },
    {
      id: 'veh-106',
      name: 'Bentley Bentayga',
      model: 'EWB Azure',
      registration: 'AI-5810',
      mileage: 6500,
      fuel: 'Petrol',
      transmission: 'Automatic',
      seats: 4,
      dailyRate: 1790,
      availability: 'Available',
      aiPricingScore: 93,
      maintenance: 'Healthy',
      status: 'Luxury',
      accent: 'from-slate-300 to-slate-500',
      location: 'Concierge Bay',
      note: 'High-value special requests only.',
    },
    {
      id: 'veh-107',
      name: 'Porsche Cayenne',
      model: 'Turbo E-Hybrid',
      registration: 'AI-7032',
      mileage: 11240,
      fuel: 'Hybrid',
      transmission: 'Automatic',
      seats: 5,
      dailyRate: 1260,
      availability: 'Maintenance',
      aiPricingScore: 79,
      maintenance: 'Brake service due',
      status: 'Unavailable',
      accent: 'from-red-500 to-rose-500',
      location: 'Service Bay 4',
      note: 'Blocked until inspection clears.',
    },
    {
      id: 'veh-108',
      name: 'Lexus LM',
      model: '500h Executive',
      registration: 'AI-9980',
      mileage: 5100,
      fuel: 'Hybrid',
      transmission: 'Automatic',
      seats: 4,
      dailyRate: 1310,
      availability: 'Available',
      aiPricingScore: 95,
      maintenance: 'Healthy',
      status: 'Ready',
      accent: 'from-slate-200 to-cyan-200',
      location: 'Luxury Fleet Wing',
      note: 'Strong demand from airport transfers.',
    },
  ],
  bookings: [
    {
      id: 'BK-20481',
      customer: 'Maya Chen',
      vehicle: 'BMW i7 xDrive60',
      pickup: '2026-07-08 09:30',
      return: '2026-07-12 18:00',
      driver: 'Omar Khan',
      payment: 'Card ending 4821',
      status: 'Confirmed',
      location: 'Downtown HQ',
      amount: 3960,
      channel: 'Corporate',
      insurance: 'Premium',
      docs: 'Verified',
      notes: 'Add child seat on return trip.',
    },
    {
      id: 'BK-20482',
      customer: 'Alyssa Morgan',
      vehicle: 'Mercedes-Maybach S680',
      pickup: '2026-07-08 14:00',
      return: '2026-07-10 12:00',
      driver: 'Elena Petrova',
      payment: 'Invoice net 15',
      status: 'Pending approval',
      location: 'Airport Terminal 3',
      amount: 4300,
      channel: 'Executive',
      insurance: 'Enhanced',
      docs: 'Pending license upload',
      notes: 'VIP welcome package requested.',
    },
    {
      id: 'BK-20483',
      customer: 'Northline Partners',
      vehicle: 'Range Rover Autobiography LWB',
      pickup: '2026-07-09 10:15',
      return: '2026-07-15 10:15',
      driver: 'Hassan Saleh',
      payment: 'Wire received',
      status: 'In progress',
      location: 'North Garage',
      amount: 7080,
      channel: 'B2B',
      insurance: 'Business cover',
      docs: 'All documents clear',
      notes: 'Airport to hotel transfers only.',
    },
    {
      id: 'BK-20484',
      customer: 'Priya Desai',
      vehicle: 'Tesla Model X Plaid',
      pickup: '2026-07-08 16:45',
      return: '2026-07-11 09:00',
      driver: 'Maria Gonzalez',
      payment: 'Apple Pay',
      status: 'Confirmed',
      location: 'West Charging Hub',
      amount: 3240,
      channel: 'Subscription',
      insurance: 'Standard',
      docs: 'Verified',
      notes: 'AI upsell: extend by 48h suggested.',
    },
    {
      id: 'BK-20485',
      customer: 'Luna Hotels Group',
      vehicle: 'Bentley Bentayga EWB Azure',
      pickup: '2026-07-09 08:00',
      return: '2026-07-13 08:00',
      driver: 'Chris Wallace',
      payment: 'Pending card capture',
      status: 'Pending payment',
      location: 'Concierge Bay',
      amount: 7160,
      channel: 'Concierge',
      insurance: 'Premium',
      docs: 'Verified',
      notes: 'Upgrade to VIP chauffeur package.',
    },
    {
      id: 'BK-20486',
      customer: 'Daniel Ross',
      vehicle: 'Lexus LM 500h Executive',
      pickup: '2026-07-12 11:30',
      return: '2026-07-14 12:00',
      driver: 'Nina Abramov',
      payment: 'Card ending 3310',
      status: 'Cancelled',
      location: 'Luxury Fleet Wing',
      amount: 2620,
      channel: 'Direct',
      insurance: 'Premium',
      docs: 'Verified',
      notes: 'Cancelled due to schedule change.',
    },
  ],
  drivers: [
    {
      id: 'drv-201',
      name: 'Omar Khan',
      rating: 4.98,
      completedTrips: 418,
      availability: 'On duty',
      currentAssignment: 'BK-20481 | BMW i7',
      licenseStatus: 'Valid until 2028-08',
      performanceScore: 98,
      phone: '+1 (555) 881-2204',
      shift: '07:00 - 19:00',
      vehicle: 'BMW i7',
      location: 'Downtown HQ',
    },
    {
      id: 'drv-202',
      name: 'Elena Petrova',
      rating: 4.96,
      completedTrips: 362,
      availability: 'On standby',
      currentAssignment: 'BK-20482 | Maybach',
      licenseStatus: 'Verified',
      performanceScore: 95,
      phone: '+1 (555) 991-9087',
      shift: '09:00 - 21:00',
      vehicle: 'Mercedes-Maybach',
      location: 'Airport Terminal 3',
    },
    {
      id: 'drv-203',
      name: 'Hassan Saleh',
      rating: 4.93,
      completedTrips: 295,
      availability: 'On trip',
      currentAssignment: 'BK-20483 | Range Rover',
      licenseStatus: 'Verified',
      performanceScore: 92,
      phone: '+1 (555) 312-4408',
      shift: '06:00 - 18:00',
      vehicle: 'Range Rover',
      location: 'North Garage',
    },
    {
      id: 'drv-204',
      name: 'Maria Gonzalez',
      rating: 4.97,
      completedTrips: 331,
      availability: 'On duty',
      currentAssignment: 'BK-20484 | Tesla Model X',
      licenseStatus: 'Valid until 2029-01',
      performanceScore: 97,
      phone: '+1 (555) 620-1180',
      shift: '10:00 - 22:00',
      vehicle: 'Tesla Model X',
      location: 'West Charging Hub',
    },
    {
      id: 'drv-205',
      name: 'Chris Wallace',
      rating: 4.89,
      completedTrips: 221,
      availability: 'On standby',
      currentAssignment: 'BK-20485 | Bentley',
      licenseStatus: 'Renewal in 38 days',
      performanceScore: 88,
      phone: '+1 (555) 721-3302',
      shift: '08:00 - 20:00',
      vehicle: 'Bentley Bentayga',
      location: 'Concierge Bay',
    },
    {
      id: 'drv-206',
      name: 'Nina Abramov',
      rating: 4.91,
      completedTrips: 247,
      availability: 'Off shift',
      currentAssignment: 'BK-20486 | Lexus LM',
      licenseStatus: 'Verified',
      performanceScore: 90,
      phone: '+1 (555) 812-5549',
      shift: '12:00 - 00:00',
      vehicle: 'Lexus LM',
      location: 'Luxury Fleet Wing',
    },
  ],
  customers: [
    {
      id: 'cust-101',
      name: 'Maya Chen',
      company: 'Chen Advisory',
      email: 'maya.chen@chenadvisory.com',
      status: 'VIP',
      rewards: 1420,
      upcoming: 2,
      pastRentals: 14,
      savedVehicles: 7,
      supportTickets: 1,
      licenseStatus: 'Verified',
      city: 'New York',
      preferred: 'Executive sedans',
    },
    {
      id: 'cust-102',
      name: 'Alyssa Morgan',
      company: 'Morgan Capital',
      email: 'alyssa@morgancapital.co',
      status: 'Priority',
      rewards: 960,
      upcoming: 1,
      pastRentals: 11,
      savedVehicles: 5,
      supportTickets: 0,
      licenseStatus: 'Pending upload',
      city: 'Chicago',
      preferred: 'Chauffeur service',
    },
    {
      id: 'cust-103',
      name: 'Northline Partners',
      company: 'Northline Partners',
      email: 'fleet@northlinepartners.com',
      status: 'Corporate',
      rewards: 2340,
      upcoming: 4,
      pastRentals: 36,
      savedVehicles: 9,
      supportTickets: 2,
      licenseStatus: 'Verified',
      city: 'San Francisco',
      preferred: 'SUV transfer',
    },
    {
      id: 'cust-104',
      name: 'Priya Desai',
      company: 'Independent',
      email: 'priya.desai@proton.me',
      status: 'Subscription',
      rewards: 640,
      upcoming: 1,
      pastRentals: 8,
      savedVehicles: 4,
      supportTickets: 0,
      licenseStatus: 'Verified',
      city: 'Austin',
      preferred: 'Electric luxury',
    },
    {
      id: 'cust-105',
      name: 'Luna Hotels Group',
      company: 'Luna Hotels',
      email: 'transport@lunahotels.com',
      status: 'Enterprise',
      rewards: 3180,
      upcoming: 6,
      pastRentals: 49,
      savedVehicles: 11,
      supportTickets: 3,
      licenseStatus: 'Verified',
      city: 'Miami',
      preferred: 'Airport concierge',
    },
    {
      id: 'cust-106',
      name: 'Daniel Ross',
      company: 'Ross Group',
      email: 'dross@rossgroup.com',
      status: 'Inactive',
      rewards: 220,
      upcoming: 0,
      pastRentals: 4,
      savedVehicles: 2,
      supportTickets: 1,
      licenseStatus: 'Expired',
      city: 'Seattle',
      preferred: 'Weekend getaway',
    },
  ],
  transactions: [
    { id: 'TX-9921', date: '2026-07-08 10:08', type: 'Booking payment', booking: 'BK-20481', method: 'Amex', status: 'Captured', amount: 3960 },
    { id: 'TX-9922', date: '2026-07-08 10:19', type: 'Deposit', booking: 'BK-20482', method: 'Invoice', status: 'Pending', amount: 1500 },
    { id: 'TX-9923', date: '2026-07-08 11:02', type: 'Booking payment', booking: 'BK-20484', method: 'Apple Pay', status: 'Captured', amount: 3240 },
    { id: 'TX-9924', date: '2026-07-08 11:40', type: 'Refund', booking: 'BK-20486', method: 'Visa', status: 'Refunded', amount: 2620 },
    { id: 'TX-9925', date: '2026-07-08 12:14', type: 'Invoice payment', booking: 'INV-7712', method: 'Wire', status: 'Cleared', amount: 7080 },
    { id: 'TX-9926', date: '2026-07-08 12:43', type: 'Extra insurance', booking: 'BK-20481', method: 'Card', status: 'Captured', amount: 210 },
    { id: 'TX-9927', date: '2026-07-08 13:05', type: 'Deposit hold release', booking: 'BK-20483', method: 'Stripe', status: 'Processing', amount: 1200 },
    { id: 'TX-9928', date: '2026-07-08 13:31', type: 'Subscription renewal', booking: 'SUB-5012', method: 'Card', status: 'Captured', amount: 1420 },
  ],
  workflows: [
    {
      name: 'Booking Automation',
      status: 'Healthy',
      executions: 182,
      failedRuns: 2,
      avgTime: '1.8s',
      description: 'Auto-confirm bookings, validate insurance, and notify operations.',
    },
    {
      name: 'Payment Confirmation',
      status: 'Healthy',
      executions: 144,
      failedRuns: 1,
      avgTime: '0.8s',
      description: 'Capture successful payments and reconcile invoices.',
    },
    {
      name: 'Driver Assignment',
      status: 'Healthy',
      executions: 98,
      failedRuns: 0,
      avgTime: '1.2s',
      description: 'Match driver availability, route distance, and service tier.',
    },
    {
      name: 'Invoice Generator',
      status: 'Warning',
      executions: 74,
      failedRuns: 3,
      avgTime: '2.4s',
      description: 'Generate branded invoices and attach trip logs.',
    },
    {
      name: 'Reminder Emails',
      status: 'Healthy',
      executions: 512,
      failedRuns: 4,
      avgTime: '0.6s',
      description: 'Send pre-pickup reminders and post-trip review prompts.',
    },
    {
      name: 'WhatsApp Notifications',
      status: 'Healthy',
      executions: 238,
      failedRuns: 2,
      avgTime: '0.9s',
      description: 'Push live trip updates and concierge messages.',
    },
    {
      name: 'CRM Sync',
      status: 'Warning',
      executions: 55,
      failedRuns: 5,
      avgTime: '3.2s',
      description: 'Sync customer changes into the enterprise CRM.',
    },
    {
      name: 'AI Follow-up',
      status: 'Healthy',
      executions: 161,
      failedRuns: 0,
      avgTime: '1.1s',
      description: 'Draft retention offers after rentals close.',
    },
  ],
  supportTickets: [
    { id: 'SUP-1102', subject: 'Airport pickup delayed', priority: 'High', status: 'Open', owner: 'Ops Team', age: '12 min' },
    { id: 'SUP-1103', subject: 'License upload failed', priority: 'Medium', status: 'Pending customer', owner: 'Support Desk', age: '34 min' },
    { id: 'SUP-1104', subject: 'Refund confirmation', priority: 'Low', status: 'Resolved', owner: 'Finance', age: '2 hr' },
    { id: 'SUP-1105', subject: 'Fleet availability discrepancy', priority: 'High', status: 'Open', owner: 'Fleet Ops', age: '4 hr' },
  ],
  insights: [
    {
      title: 'Demand spike in premium SUVs',
      body: 'Airport and family transfer searches are up 22% this week. Shift 2 more vehicles to the west hub.',
    },
    {
      title: 'Risk of cancellation reduced',
      body: 'Bookings with driver confirmation and insurance upsells are 31% less likely to cancel.',
    },
    {
      title: 'Suggested pricing increase',
      body: 'The BMW i7 and Maybach can support a 7% weekend uplift without affecting conversion.',
    },
  ],
  bookingTimeline: [
    { time: '08:30', label: 'Reservation created', detail: 'Customer submitted booking through executive portal.', tone: 'blue' },
    { time: '08:42', label: 'Fraud and compliance checks', detail: 'Identity, license, and payment pre-authorization passed.', tone: 'green' },
    { time: '08:55', label: 'Vehicle assigned', detail: 'BMW i7 xDrive60 reserved from downtown fleet.', tone: 'purple' },
    { time: '09:12', label: 'Driver dispatched', detail: 'Omar Khan accepted the trip and navigated to pickup.', tone: 'amber' },
    { time: '09:30', label: 'Pickup confirmed', detail: 'Customer checked in at the lobby and started trip.', tone: 'green' },
  ],
  documents: ['Driver license', 'Insurance certificate', 'Contract', 'Payment authorization', 'Trip manifest'],
  notes: [
    'Confirm bottle water and phone charger in vehicle.',
    'Add one complimentary airport waiting hour.',
    'Offer upgrade to chauffeured return leg.',
  ],
  aiPrompts: [
    'Summarize today\'s bookings',
    'Find idle luxury vehicles',
    'Suggest dynamic pricing',
    'Generate executive report',
    'Predict cancellation risk',
    'Check maintenance anomalies',
  ],
  pricingModel: [
    { label: 'BMW i7', value: 94 },
    { label: 'Maybach', value: 88 },
    { label: 'Range Rover', value: 91 },
    { label: 'Tesla X', value: 97 },
    { label: 'Bentley', value: 93 },
  ],
  paymentMethods: [
    { label: 'Card', share: 46 },
    { label: 'Invoice', share: 24 },
    { label: 'Wire', share: 18 },
    { label: 'Wallet', share: 12 },
  ],
  forecast: [
    { label: 'Week 1', value: 72 },
    { label: 'Week 2', value: 76 },
    { label: 'Week 3', value: 81 },
    { label: 'Week 4', value: 87 },
  ],
};

const state = {
  view: getViewFromHash(),
  mode: 'live',
  fleetView: 'grid',
  search: '',
  aiOpen: true,
  selectedBooking: demo.bookings[0].id,
  selectedDriver: demo.drivers[0].id,
  selectedCustomer: demo.customers[0].id,
  selectedVehicle: demo.vehicles[0].id,
};

const routeMeta = {
  dashboard: {
    title: 'Dashboard Overview',
    subtitle: 'Enterprise command center for fleet, bookings, payments, and AI automation.',
    badge: 'Live operations',
  },
  bookings: {
    title: 'Booking Management',
    subtitle: 'High-trust reservation operations with approvals, timelines, documents, and payment controls.',
    badge: 'Revenue center',
  },
  fleet: {
    title: 'Fleet Management',
    subtitle: 'Search, monitor, price, and dispatch luxury vehicles with AI-assisted availability control.',
    badge: 'Vehicle control',
  },
  drivers: {
    title: 'Driver Management',
    subtitle: 'Professional chauffeur operations with ratings, assignments, and license compliance.',
    badge: 'Dispatch layer',
  },
  customers: {
    title: 'Customer Management',
    subtitle: 'Premium customer CRM with loyalty data, saved vehicles, compliance, and support context.',
    badge: 'Client relations',
  },
  payments: {
    title: 'Payments Dashboard',
    subtitle: 'Finance operations with revenue, invoices, pending balances, refunds, and settlement views.',
    badge: 'Money movement',
  },
  analytics: {
    title: 'Analytics Executive View',
    subtitle: 'Forecasting, demand intelligence, and strategic recommendations for management teams.',
    badge: 'AI strategy',
  },
  automation: {
    title: 'Automation Center',
    subtitle: 'n8n-style workflows for booking orchestration, CRM sync, reminders, and AI follow-up.',
    badge: 'Workflow engine',
  },
  settings: {
    title: 'Organization Settings',
    subtitle: 'Team, permissions, billing, API keys, and integrations for enterprise rollout.',
    badge: 'Admin controls',
  },
  support: {
    title: 'Support Command Center',
    subtitle: 'Customer support, SLA tracking, live chat, and knowledge workflows for high-touch service.',
    badge: 'Service desk',
  },
  'booking-detail': {
    title: 'Booking Details',
    subtitle: 'Large hero booking page with vehicle media, pickup details, payment timeline, and AI suggestions.',
    badge: 'Trip detail',
  },
  'customer-portal': {
    title: 'Customer Portal',
    subtitle: 'Premium portal for rentals, invoices, saved vehicles, support chat, and secure account actions.',
    badge: 'Client portal',
  },
  tracking: {
    title: 'Fleet Tracking',
    subtitle: 'Google Maps-inspired live vehicle and driver monitoring with ETA, route, fuel, and health panels.',
    badge: 'Live map',
  },
  maintenance: {
    title: 'Maintenance Dashboard',
    subtitle: 'Service, inspections, warnings, and fleet health insights across all premium assets.',
    badge: 'Service control',
  },
};

const pageOrder = [
  'dashboard',
  'bookings',
  'fleet',
  'drivers',
  'customers',
  'payments',
  'automation',
  'analytics',
  'settings',
  'support',
];

const deepViews = [
  { id: 'booking-detail', title: 'Booking detail' },
  { id: 'customer-portal', title: 'Customer portal' },
  { id: 'tracking', title: 'Fleet tracking' },
  { id: 'maintenance', title: 'Maintenance' },
];

function getViewFromHash() {
  const raw = window.location.hash.replace('#', '').trim();
  const known = [...pageOrder, ...deepViews.map((view) => view.id)];
  return known.includes(raw) ? raw : 'dashboard';
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalize(value) {
  return String(value).toLowerCase();
}

function matches(query, ...values) {
  const needle = normalize(query).trim();
  if (!needle) return true;
  return values.some((value) => normalize(value).includes(needle));
}

function money(value) {
  return currency.format(value);
}

function number(value) {
  return nf.format(value);
}

function pct(value) {
  return `${decimal.format(value)}%`;
}

function initials(name) {
  return name
    .split(' ')
    .map((segment) => segment[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function statusTone(status) {
  const value = normalize(status);
  if (value.includes('healthy') || value.includes('available') || value.includes('captured') || value.includes('confirmed') || value.includes('resolved') || value.includes('valid') || value.includes('verified') || value.includes('ready') || value.includes('on duty') || value.includes('cleared')) {
    return 'green';
  }
  if (value.includes('pending') || value.includes('warning') || value.includes('standby') || value.includes('processing') || value.includes('approval')) {
    return 'amber';
  }
  if (value.includes('cancel') || value.includes('failed') || value.includes('expired') || value.includes('unavailable') || value.includes('open')) {
    return 'red';
  }
  return 'blue';
}

function icon(name, extra = '') {
  return `<i data-lucide="${name}" class="${extra}"></i>`;
}

function renderShell() {
  return `
    <div class="app-shell">
      ${renderSidebar()}
      <div class="main">
        ${renderTopbar()}
        <main class="content">
          <div class="content-inner fade-in">
            ${renderPage(state.view)}
          </div>
        </main>
      </div>
    </div>
    ${renderAIPanel()}
  `;
}

function renderSidebar() {
  return `
    <aside class="sidebar">
      <a class="brand" href="#dashboard" data-view="dashboard">
        <div class="brand-mark">${icon('sparkles')}</div>
        <div class="brand-copy">
          <strong>AI Rentals</strong>
          <span>Enterprise fleet intelligence</span>
        </div>
      </a>

      <div class="sidebar-section">
        <div class="sidebar-label">
          <span>Menu</span>
          <span class="nav-pill">${demo.metrics.activeRentals} live</span>
        </div>
        <nav class="nav-list">
          ${renderNavItem('dashboard', 'layout-dashboard', 'Dashboard', 'Executive view')}
          ${renderNavItem('bookings', 'calendar-range', 'Bookings', 'Reservations and approvals')}
          ${renderNavItem('fleet', 'car-front', 'Fleet', 'Vehicle availability')}
          ${renderNavItem('drivers', 'users-round', 'Drivers', 'Assignment and status')}
          ${renderNavItem('customers', 'user-round', 'Customers', 'CRM and portal')}
          ${renderNavItem('payments', 'wallet-cards', 'Payments', 'Revenue and settlements')}
          ${renderNavItem('automation', 'brain-circuit', 'Automation', 'n8n workflows')}
          ${renderNavItem('analytics', 'chart-column-increasing', 'Analytics', 'Forecasting and insight')}
          ${renderNavItem('settings', 'settings-2', 'Settings', 'Org and integrations')}
          ${renderNavItem('support', 'life-buoy', 'Support', 'Tickets and chat')}
        </nav>
      </div>

      <div class="sidebar-section">
        <div class="sidebar-label">
          <span>Deep views</span>
          <span class="nav-pill">More</span>
        </div>
        <nav class="nav-list">
          ${renderMiniNav('booking-detail', 'file-text', 'Booking details')}
          ${renderMiniNav('customer-portal', 'shield-check', 'Customer portal')}
          ${renderMiniNav('tracking', 'map-pinned', 'Fleet tracking')}
          ${renderMiniNav('maintenance', 'wrench', 'Maintenance')}
        </nav>
      </div>

      <div class="sidebar-card">
        <div class="badge-row">
          <span class="badge green">${icon('circle-check-big')} Uptime 99.98%</span>
          <span class="badge blue">${icon('rocket')} AI assisted</span>
        </div>
        <h4>Built for enterprise operations</h4>
        <p>Design language tuned for premium rental brands, high-value bookings, and operational trust.</p>
        <div class="mini-actions">
          <a class="tertiary-button" href="#analytics" data-view="analytics">View insights</a>
          <button class="tertiary-button" type="button" data-open-ai>Open AI Copilot</button>
        </div>
      </div>
    </aside>
  `;
}

function renderNavItem(view, iconName, title, subtitle) {
  const active = state.view === view ? 'active' : '';
  return `
    <a class="nav-item ${active}" href="#${view}" data-view="${view}">
      <span class="nav-icon">${icon(iconName)}</span>
      <span class="nav-copy">
        <strong>${title}</strong>
        <span>${subtitle}</span>
      </span>
    </a>
  `;
}

function renderMiniNav(view, iconName, title) {
  const active = state.view === view ? 'active' : '';
  return `
    <a class="nav-item ${active}" href="#${view}" data-view="${view}">
      <span class="nav-icon">${icon(iconName)}</span>
      <span class="nav-copy">
        <strong>${title}</strong>
        <span>Open detailed view</span>
      </span>
    </a>
  `;
}

function renderTopbar() {
  const meta = routeMeta[state.view] ?? routeMeta.dashboard;
  return `
    <header class="topbar">
      <div class="topbar-left">
        <div class="search-wrap">
          ${icon('search')}
          <input data-search type="search" value="${escapeHtml(state.search)}" placeholder="Search bookings, vehicles, customers, drivers..." />
        </div>
      </div>
      <div class="topbar-right">
        <div class="state-switcher" aria-label="Data state selector">
          <button class="state-chip ${state.mode === 'live' ? 'active' : ''}" type="button" data-state="live">Live</button>
          <button class="state-chip ${state.mode === 'loading' ? 'active' : ''}" type="button" data-state="loading">Loading</button>
          <button class="state-chip ${state.mode === 'empty' ? 'active' : ''}" type="button" data-state="empty">Empty</button>
          <button class="state-chip ${state.mode === 'error' ? 'active' : ''}" type="button" data-state="error">Error</button>
        </div>
        <button class="icon-button" type="button" aria-label="Notifications">${icon('bell')}</button>
        <button class="topbar-chip" type="button" data-open-ai>${icon('sparkles')} AI Assistant</button>
        <button class="topbar-chip" type="button">${icon('building-2')} Workspace <strong>Executive HQ</strong>${icon('chevron-down')}</button>
        <button class="profile-chip" type="button">
          <span class="profile-avatar">AR</span>
          <span class="profile-meta">
            <strong>Amara Reed</strong>
            <span>Head of Operations</span>
          </span>
        </button>
      </div>
    </header>
  `;
}

function renderPage(view) {
  if (state.mode === 'loading') return renderLoadingPage(view);
  if (state.mode === 'empty') return renderEmptyPage(view);
  if (state.mode === 'error') return renderErrorPage(view);

  switch (view) {
    case 'dashboard':
      return renderDashboard();
    case 'bookings':
      return renderBookings();
    case 'fleet':
      return renderFleet();
    case 'drivers':
      return renderDrivers();
    case 'customers':
      return renderCustomers();
    case 'payments':
      return renderPayments();
    case 'analytics':
      return renderAnalytics();
    case 'automation':
      return renderAutomation();
    case 'settings':
      return renderSettings();
    case 'support':
      return renderSupport();
    case 'booking-detail':
      return renderBookingDetail();
    case 'customer-portal':
      return renderCustomerPortal();
    case 'tracking':
      return renderTracking();
    case 'maintenance':
      return renderMaintenance();
    default:
      return renderDashboard();
  }
}

function renderLoadingPage(view) {
  const meta = routeMeta[view] ?? routeMeta.dashboard;
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('sparkles')} ${meta.badge}</span>
        <h1>${meta.title}</h1>
        <p>${meta.subtitle}</p>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('loader-circle')} Syncing live data</button>
          <button class="secondary-button" type="button">Retry fetch</button>
        </div>
      </div>
      <div class="loading-surface">
        <div class="empty-illustration">${icon('refresh-cw')}</div>
        <h3>Loading enterprise view</h3>
        <p>The dashboard is fetching fleet, booking, payment, and workflow data.</p>
        <div class="loading-dot"><span></span><span></span><span></span></div>
      </div>
    </section>
    <div class="kpi-grid">
      ${Array.from({ length: 8 }, () => `<div class="metric-card shimmer"><div class="skeleton-stack"><div class="skeleton-line" style="width:42%"></div><div class="skeleton-line" style="width:68%;height:24px"></div><div class="skeleton-block"></div></div></div>`).join('')}
    </div>
    <section class="chart-card shimmer" style="min-height:340px"></section>
    <section class="chart-card shimmer" style="min-height:280px"></section>
  `;
}

function renderEmptyPage(view) {
  const meta = routeMeta[view] ?? routeMeta.dashboard;
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('circle-dashed')} Empty state</span>
        <h1>${meta.title}</h1>
        <p>${meta.subtitle}</p>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('plus')} Create new record</button>
          <button class="secondary-button" type="button">Import data</button>
        </div>
      </div>
      <div class="empty-state">
        <div class="empty-illustration">${icon('package-search')}</div>
        <h3>No production data connected</h3>
        <p>This surface is intentionally blank so the empty-state design can be evaluated on its own.</p>
      </div>
    </section>
    <section class="chart-card">
      ${renderEmptyTiles(view)}
    </section>
  `;
}

function renderEmptyTiles(view) {
  if (view === 'bookings') {
    return `<div class="empty-state"><div class="empty-illustration">${icon('calendar-range')}</div><h3>No bookings found</h3><p>Try a different date range or create a new reservation.</p><button class="primary-button" type="button">Create booking</button></div>`;
  }
  if (view === 'fleet') {
    return `<div class="empty-state"><div class="empty-illustration">${icon('car-front')}</div><h3>No vehicles in the current filter</h3><p>Adjust the status or location filter to restore fleet results.</p><button class="primary-button" type="button">Reset filters</button></div>`;
  }
  if (view === 'customers') {
    return `<div class="empty-state"><div class="empty-illustration">${icon('users-round')}</div><h3>No customers loaded</h3><p>Connect CRM sync to display enterprise customer records.</p><button class="primary-button" type="button">Sync CRM</button></div>`;
  }
  if (view === 'support') {
    return `<div class="empty-state"><div class="empty-illustration">${icon('life-buoy')}</div><h3>No open support threads</h3><p>All queues are clear. New tickets will appear here as soon as they arrive.</p></div>`;
  }
  return `<div class="empty-state"><div class="empty-illustration">${icon('sparkles')}</div><h3>Nothing to show yet</h3><p>Use the primary action above to seed this view with data.</p></div>`;
}

function renderErrorPage(view) {
  const meta = routeMeta[view] ?? routeMeta.dashboard;
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('circle-alert')} Error state</span>
        <h1>${meta.title}</h1>
        <p>${meta.subtitle}</p>
        <div class="button-row">
          <button class="primary-button" type="button" data-state="live">${icon('refresh-cw')} Reload data</button>
          <button class="secondary-button" type="button">View logs</button>
        </div>
      </div>
      <div class="error-state">
        <div class="empty-illustration">${icon('circle-alert')}</div>
        <h3>Data source temporarily unavailable</h3>
        <p>API latency or webhook failure is blocking this section. The UI keeps its spacing and hierarchy intact.</p>
      </div>
    </section>
    <section class="chart-card">
      <div class="table-shell">
        <table>
          <thead><tr><th>Timestamp</th><th>Service</th><th>Error</th><th>Retry</th></tr></thead>
          <tbody>
            <tr><td>09:42</td><td>Bookings API</td><td>Upstream timeout</td><td>3 attempts</td></tr>
            <tr><td>10:06</td><td>Payments sync</td><td>Webhook signature mismatch</td><td>Queued</td></tr>
            <tr><td>10:27</td><td>Fleet tracker</td><td>Location stream lag</td><td>Auto-recovered</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderDashboard() {
  return `
    ${renderDashboardHero()}
    ${renderKPIs()}
    <section class="dashboard-grid">
      <div class="dashboard-left">
        ${renderRevenuePanel()}
        <div class="two-column-grid">
          ${renderFleetUsagePanel()}
          ${renderHeatmapPanel()}
        </div>
      </div>
      <div class="dashboard-right">
        ${renderTimelineCard('Recent activity timeline', demo.bookingTimeline)}
        ${renderInsightCard()}
      </div>
    </section>
  `;
}

function renderDashboardHero() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('sparkles')} ${routeMeta.dashboard.badge}</span>
        <div>
          <h1>Luxury car rental operations, reimagined as a premium AI SaaS platform.</h1>
          <p>Designed for enterprise rental companies managing high-value vehicles, drivers, bookings, payments, automation, and strategic analytics in one control layer.</p>
        </div>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('clock-3')} Live snapshot <strong>07 Jul - 08 Jul</strong></span>
          <span class="range-chip">${icon('shield-check')} Compliance ready <strong>99.98% uptime</strong></span>
          <span class="range-chip">${icon('route')} Dispatch rate <strong>${pct(94.1)}</strong></span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('wand-sparkles')} Ask AI to optimize</button>
          <button class="secondary-button" type="button" data-view="bookings">Review bookings</button>
          <button class="ghost-button" type="button" data-view="fleet">Manage fleet</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Today’s premium dispatch</h3>
            <p class="subtle">High-end rental allocation and pricing intelligence</p>
          </div>
          <span class="badge blue">${icon('arrow-up-right')} +21% demand</span>
        </div>
        <div class="car-visual">
          <div class="car-sheen"></div>
          <div class="vehicle-copy">
            <div>
              <h3>BMW i7 xDrive60</h3>
              <span>Assigned for Maya Chen • Downtown HQ</span>
            </div>
            <div class="vehicle-icon">${icon('car-front')}</div>
          </div>
          <div class="vehicle-badges">
            <span class="badge green">${icon('badge-check')} Available</span>
            <span class="badge blue">${icon('sparkles')} AI pricing 94</span>
            <span class="badge purple">${icon('brain-circuit')} VIP preferred</span>
          </div>
          <div class="vehicle-ribbon">
            <div>
              <strong>${money(990)}/day</strong>
              <span>Dynamic rate with 7% weekend headroom</span>
            </div>
            <div class="meta-text">Service health: Healthy</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderKPIs() {
  return `
    <section class="kpi-grid">
      ${demo.kpis.map((item) => `
        <div class="metric-card">
          <div class="card-top">
            <div>
              <div class="metric-label">${item.label}</div>
              <div class="metric-value">${typeof item.value === 'number' && item.value > 999 ? money(item.value) : item.label === 'Customer Satisfaction' || item.label === 'Monthly Growth' ? pct(item.value) : number(item.value)}</div>
            </div>
            <div class="kpi-icon ${item.tone}">${icon(item.icon)}</div>
          </div>
          <div class="metric-foot">${item.delta}</div>
        </div>
      `).join('')}
    </section>
  `;
}

function renderRevenuePanel() {
  return `
    <section class="chart-card">
      <div class="section-title">
        <div>
          <h2>Revenue trend</h2>
          <p>Monthly performance across luxury bookings, invoice settlements, and premium add-ons.</p>
        </div>
        <span class="badge green">${icon('line-chart')} +18.2% MoM</span>
      </div>
      <div class="chart-shell">
        <div class="chart-figure">${lineChart(demo.revenueTrend, '#3b82f6', '#8b5cf6')}</div>
        <div class="chart-footer">
          <span class="badge blue">${icon('wallet-cards')} Revenue ${money(demo.metrics.revenue)}</span>
          <span class="badge purple">${icon('sparkles')} AI upsell 14.4%</span>
          <span class="badge green">${icon('circle-check-big')} Cancellation rate 1.7%</span>
        </div>
      </div>
    </section>
  `;
}

function renderFleetUsagePanel() {
  return `
    <section class="chart-card">
      <div class="section-title">
        <div>
          <h2>Fleet usage</h2>
          <p>Utilization by service tier and vehicle class over the current week.</p>
        </div>
        <span class="badge blue">${icon('car-front')} 186 active</span>
      </div>
      <div class="chart-shell">
        <div class="chart-figure">${barChart(demo.fleetUsage, '#60a5fa')}</div>
        <div class="chart-footer">
          <span class="badge green">${icon('badge-check')} Ready 62</span>
          <span class="badge amber">${icon('clock-3')} In service 14</span>
          <span class="badge red">${icon('circle-alert')} Blocked 8</span>
        </div>
      </div>
    </section>
  `;
}

function renderHeatmapPanel() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6a', '9a', '12p', '3p', '6p', '9p'];
  return `
    <section class="chart-card">
      <div class="section-title">
        <div>
          <h2>Booking heatmap</h2>
          <p>Demand intensity by hour and day, optimized for pricing and dispatching.</p>
        </div>
        <span class="badge purple">${icon('map-pinned')} Demand map</span>
      </div>
      <div class="heatmap-card">
        <div class="chart-shell" style="gap:10px; padding:16px;">
          <div class="meta-row" style="justify-content:space-between; color:var(--muted); font-size:0.78rem;">
            <span></span>
            ${days.map((day) => `<span>${day}</span>`).join('')}
          </div>
          ${hours.map((hour, rowIndex) => `
            <div class="meta-row" style="justify-content:space-between; align-items:center; gap:8px;">
              <span class="helper-text" style="width:34px;">${hour}</span>
              ${demo.bookingHeatmap[rowIndex].map((value) => `<span style="flex:1;height:34px;border-radius:12px;background:rgba(59,130,246,${0.12 + value * 0.55});border:1px solid rgba(148,163,184,0.08);"></span>`).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderTimelineCard(title, items) {
  return `
    <section class="timeline-card">
      <div class="section-title">
        <div>
          <h2>${title}</h2>
          <p>Operational events, approvals, and customer touchpoints.</p>
        </div>
        <span class="badge blue">${icon('clock-3')} Today</span>
      </div>
      <div class="timeline-list">
        ${items.map((item) => `
          <div class="timeline-item">
            <div class="timeline-left">
              <span class="badge ${item.tone}">${item.time}</span>
              <div>
                <strong>${item.label}</strong>
                <div class="timeline-meta">${item.detail}</div>
              </div>
            </div>
            <span class="badge ${item.tone}">${icon('arrow-up-right')}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderInsightCard() {
  return `
    <section class="chart-card">
      <div class="section-title">
        <div>
          <h2>AI insights</h2>
          <p>Operational recommendations grounded in demand, fleet, and booking behavior.</p>
        </div>
        <span class="badge purple">${icon('brain-circuit')} Predictive</span>
      </div>
      <div class="recent-list">
        ${demo.insights.map((insight) => `
          <div class="workflow-item">
            <div class="workflow-left">
              <span class="action-icon purple">${icon('sparkles')}</span>
              <div>
                <strong>${insight.title}</strong>
                <span>${insight.body}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function filteredVehicles() {
  return demo.vehicles.filter((vehicle) => matches(state.search, vehicle.name, vehicle.model, vehicle.registration, vehicle.location, vehicle.status, vehicle.fuel));
}

function selectedVehicle() {
  return filteredVehicles().find((vehicle) => vehicle.id === state.selectedVehicle) ?? filteredVehicles()[0] ?? demo.vehicles[0];
}

function renderFleet() {
  const vehicles = filteredVehicles();
  const selected = selectedVehicle();
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('car-front')} ${routeMeta.fleet.badge}</span>
        <h1>${routeMeta.fleet.title}</h1>
        <p>${routeMeta.fleet.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('search')} Search across ${number(vehicles.length)} vehicles</span>
          <span class="range-chip">${icon('filter')} Filters: status, fuel, rate, location</span>
          <span class="range-chip">${icon('sparkles')} AI pricing score active</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('plus')} Add vehicle</button>
          <button class="secondary-button" type="button">${icon('filter')} Advanced filters</button>
          <button class="ghost-button" type="button" data-view="tracking">Live tracking</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Selected vehicle</h3>
            <p class="subtle">Operational detail and dispatch readiness</p>
          </div>
          <span class="badge ${statusTone(selected.availability)}">${selected.availability}</span>
        </div>
        <div class="car-visual">
          <div class="car-sheen"></div>
          <div class="vehicle-copy">
            <div>
              <h3>${selected.name}</h3>
              <span>${selected.model} • ${selected.registration}</span>
            </div>
            <div class="vehicle-icon">${icon('car-front')}</div>
          </div>
          <div class="vehicle-badges">
            <span class="badge blue">${icon('sparkles')} AI pricing ${selected.aiPricingScore}</span>
            <span class="badge ${statusTone(selected.maintenance)}">${icon('wrench')} ${selected.maintenance}</span>
            <span class="badge green">${icon('badge-check')} ${selected.location}</span>
          </div>
          <div class="vehicle-ribbon">
            <div>
              <strong>${money(selected.dailyRate)}/day</strong>
              <span>${selected.fuel} • ${selected.seats} seats • ${selected.transmission}</span>
            </div>
            <div class="meta-text">Mileage ${number(selected.mileage)} km</div>
          </div>
        </div>
      </div>
    </section>

    <section class="fleet-grid">
      <div class="chart-card">
        <div class="section-title">
          <div>
            <h2>Fleet inventory</h2>
            <p>Grid and list modes for operations, pricing, and assignment.</p>
          </div>
          <div class="button-row">
            <button class="state-chip ${state.fleetView === 'grid' ? 'active' : ''}" type="button" data-fleet-view="grid">${icon('layout-grid')} Grid view</button>
            <button class="state-chip ${state.fleetView === 'list' ? 'active' : ''}" type="button" data-fleet-view="list">${icon('list')} List view</button>
          </div>
        </div>
        ${state.fleetView === 'grid' ? renderFleetGrid(vehicles) : renderFleetList(vehicles)}
      </div>
      <div class="right-rail">
        ${renderVehicleDetailPanel(selected)}
        ${renderMaintenanceSummary()}
      </div>
    </section>
  `;
}

function renderFleetGrid(vehicles) {
  if (!vehicles.length) {
    return renderInlineEmpty('No fleet matches this search.', 'Reset filters to restore vehicles.', 'car-front');
  }
  return `
    <div class="vehicle-grid">
      ${vehicles.map((vehicle) => `
        <article class="vehicle-card ${vehicle.id === state.selectedVehicle ? 'selected' : ''}" data-select-vehicle="${vehicle.id}">
          <div class="vehicle-image">
            <div class="vehicle-icon">${icon('car-front')}</div>
            <div class="floating-card badge ${statusTone(vehicle.status)}">${vehicle.status}</div>
          </div>
          <div class="card-top">
            <div>
              <h3>${vehicle.name}</h3>
              <div class="card-subtext">${vehicle.model} • ${vehicle.registration}</div>
            </div>
            <span class="badge ${statusTone(vehicle.availability)}">${vehicle.availability}</span>
          </div>
          <div class="spec-grid">
            <div class="spec"><span>Mileage</span><strong>${number(vehicle.mileage)} km</strong></div>
            <div class="spec"><span>Fuel</span><strong>${vehicle.fuel}</strong></div>
            <div class="spec"><span>Transmission</span><strong>${vehicle.transmission}</strong></div>
            <div class="spec"><span>Seats</span><strong>${vehicle.seats}</strong></div>
            <div class="spec"><span>Daily rate</span><strong>${money(vehicle.dailyRate)}</strong></div>
            <div class="spec"><span>AI pricing</span><strong>${vehicle.aiPricingScore}</strong></div>
          </div>
          <div class="badge-row">
            <span class="badge ${statusTone(vehicle.maintenance)}">${icon('wrench')} ${vehicle.maintenance}</span>
            <span class="badge blue">${icon('map-pinned')} ${vehicle.location}</span>
          </div>
          <div class="button-row">
            <button class="tertiary-button" type="button">${icon('file-text')} View</button>
            <button class="tertiary-button" type="button">${icon('users-round')} Assign driver</button>
            <button class="tertiary-button" type="button">${icon('pencil')} Edit</button>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderFleetList(vehicles) {
  if (!vehicles.length) {
    return renderInlineEmpty('No fleet matches this search.', 'Reset filters to restore vehicles.', 'car-front');
  }
  return `
    <div class="table-shell">
      <table>
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Registration</th>
            <th>Mileage</th>
            <th>Fuel</th>
            <th>Transmission</th>
            <th>Seats</th>
            <th>Daily rate</th>
            <th>Availability</th>
            <th>AI pricing</th>
            <th>Maintenance</th>
          </tr>
        </thead>
        <tbody>
          ${vehicles.map((vehicle) => `
            <tr data-select-vehicle="${vehicle.id}" class="${vehicle.id === state.selectedVehicle ? 'selected' : ''}">
              <td><strong>${vehicle.name}</strong><div class="helper-text">${vehicle.model} • ${vehicle.location}</div></td>
              <td>${vehicle.registration}</td>
              <td>${number(vehicle.mileage)} km</td>
              <td>${vehicle.fuel}</td>
              <td>${vehicle.transmission}</td>
              <td>${vehicle.seats}</td>
              <td>${money(vehicle.dailyRate)}</td>
              <td><span class="badge ${statusTone(vehicle.availability)}">${vehicle.availability}</span></td>
              <td>${vehicle.aiPricingScore}</td>
              <td><span class="badge ${statusTone(vehicle.maintenance)}">${vehicle.maintenance}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderVehicleDetailPanel(vehicle) {
  return `
    <section class="detail-card">
      <div class="section-title">
        <div>
          <h2>Vehicle detail</h2>
          <p>Pricing, assignment, maintenance, and operational actions.</p>
        </div>
        <span class="badge blue">${icon('sparkles')} ${vehicle.aiPricingScore}</span>
      </div>
      <div class="vehicle-specs">
        <div class="spec"><span>Name</span><strong>${vehicle.name}</strong></div>
        <div class="spec"><span>Model</span><strong>${vehicle.model}</strong></div>
        <div class="spec"><span>Registration</span><strong>${vehicle.registration}</strong></div>
        <div class="spec"><span>Location</span><strong>${vehicle.location}</strong></div>
        <div class="spec"><span>Mileage</span><strong>${number(vehicle.mileage)} km</strong></div>
        <div class="spec"><span>Availability</span><strong>${vehicle.availability}</strong></div>
      </div>
      <div class="button-row" style="margin-top:14px;">
        <button class="primary-button" type="button">${icon('users-round')} Assign driver</button>
        <button class="secondary-button" type="button">${icon('circle-alert')} Mark service</button>
      </div>
      <div class="helper-text" style="margin-top:12px;">${vehicle.note}</div>
    </section>
  `;
}

function renderMaintenanceSummary() {
  return `
    <section class="timeline-card">
      <div class="section-title">
        <div>
          <h2>Maintenance status</h2>
          <p>Highlights from current fleet service and inspection queues.</p>
        </div>
        <span class="badge amber">${icon('wrench')} 14 due soon</span>
      </div>
      <div class="timeline-list">
        <div class="timeline-item"><div class="timeline-left"><span class="badge green">OK</span><div><strong>Tyre health</strong><div class="timeline-meta">38 vehicles with green score.</div></div></div><span class="badge green">${icon('circle-check-big')}</span></div>
        <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Watch</span><div><strong>Oil and fluids</strong><div class="timeline-meta">9 vehicles need inspection within 5 days.</div></div></div><span class="badge amber">${icon('circle-alert')}</span></div>
        <div class="timeline-item"><div class="timeline-left"><span class="badge red">Critical</span><div><strong>Insurance expiry</strong><div class="timeline-meta">2 vehicles require urgent admin follow-up.</div></div></div><span class="badge red">${icon('circle-x')}</span></div>
      </div>
    </section>
  `;
}

function renderBookings() {
  const bookings = demo.bookings.filter((booking) => matches(state.search, booking.id, booking.customer, booking.vehicle, booking.driver, booking.status, booking.location, booking.payment));
  const selected = bookings.find((booking) => booking.id === state.selectedBooking) ?? bookings[0] ?? demo.bookings[0];
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('calendar-range')} ${routeMeta.bookings.badge}</span>
        <h1>${routeMeta.bookings.title}</h1>
        <p>${routeMeta.bookings.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('filter')} Advanced filters ready</span>
          <span class="range-chip">${icon('map-pinned')} Location aware</span>
          <span class="range-chip">${icon('wallet-cards')} Payment status linked</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('plus')} New booking</button>
          <button class="secondary-button" type="button">${icon('file-text')} Export list</button>
          <button class="ghost-button" type="button" data-view="booking-detail">Open booking details</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Selected booking</h3>
            <p class="subtle">Trip lifecycle and customer compliance status</p>
          </div>
          <span class="badge ${statusTone(selected.status)}">${selected.status}</span>
        </div>
        <div class="vehicle-ribbon" style="position:relative; inset:auto; margin-top:10px;">
          <div>
            <strong>${selected.id}</strong>
            <span>${selected.customer} • ${selected.vehicle}</span>
          </div>
          <div>
            <strong>${money(selected.amount)}</strong>
            <span>${selected.channel} • ${selected.payment}</span>
          </div>
        </div>
        <div class="badge-row">
          <span class="badge blue">${icon('route')} ${selected.driver}</span>
          <span class="badge green">${icon('shield-check')} ${selected.insurance}</span>
          <span class="badge ${statusTone(selected.docs)}">${icon('file-text')} ${selected.docs}</span>
        </div>
        <div class="helper-text">${selected.notes}</div>
      </div>
    </section>

    <section class="booking-grid">
      <div class="chart-card">
        <div class="section-title">
          <div>
            <h2>Booking operations</h2>
            <p>Professional table layout with filters and actionable rows.</p>
          </div>
          <div class="filter-row">
            <span class="filter-badge blue">Date</span>
            <span class="filter-badge blue">Vehicle</span>
            <span class="filter-badge blue">Driver</span>
            <span class="filter-badge blue">Status</span>
            <span class="filter-badge blue">Location</span>
            <span class="filter-badge blue">Payment</span>
          </div>
        </div>
        <div class="table-shell">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Pickup</th>
                <th>Return</th>
                <th>Driver</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${bookings.map((booking) => `
                <tr class="${booking.id === selected.id ? 'selected' : ''}" data-select-booking="${booking.id}">
                  <td><strong>${booking.id}</strong></td>
                  <td>${booking.customer}<div class="helper-text">${booking.channel}</div></td>
                  <td>${booking.vehicle}</td>
                  <td>${booking.pickup}</td>
                  <td>${booking.return}</td>
                  <td>${booking.driver}</td>
                  <td>${booking.payment}</td>
                  <td><span class="badge ${statusTone(booking.status)}">${booking.status}</span></td>
                  <td>
                    <div class="inline-actions">
                      <button class="tertiary-button" type="button">${icon('file-text')} View</button>
                      <button class="tertiary-button" type="button">${icon('navigation')} Track</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="right-rail">
        ${renderBookingDetailsPanel(selected)}
      </div>
    </section>
  `;
}

function renderBookingDetailsPanel(booking) {
  return `
    <section class="detail-card">
      <div class="section-title">
        <div>
          <h2>Booking details</h2>
          <p>Timeline, documents, notes, and operational context.</p>
        </div>
        <span class="badge ${statusTone(booking.status)}">${booking.status}</span>
      </div>
      <div class="booking-specs">
        <div class="spec"><span>Customer</span><strong>${booking.customer}</strong></div>
        <div class="spec"><span>Vehicle</span><strong>${booking.vehicle}</strong></div>
        <div class="spec"><span>Pickup</span><strong>${booking.pickup}</strong></div>
        <div class="spec"><span>Return</span><strong>${booking.return}</strong></div>
        <div class="spec"><span>Driver</span><strong>${booking.driver}</strong></div>
        <div class="spec"><span>Amount</span><strong>${money(booking.amount)}</strong></div>
      </div>
      <div class="timeline-list" style="margin-top:14px;">
        ${demo.bookingTimeline.map((item) => `
          <div class="timeline-item">
            <div class="timeline-left">
              <span class="badge ${item.tone}">${item.time}</span>
              <div>
                <strong>${item.label}</strong>
                <div class="timeline-meta">${item.detail}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="badge-row" style="margin-top:14px;">
        ${demo.documents.map((document) => `<span class="badge blue">${icon('file-text')} ${document}</span>`).join('')}
      </div>
      <div class="note-list" style="margin-top:14px;">
        ${demo.notes.map((note) => `<div class="note-item"><div class="note-left"><span class="action-icon blue">${icon('message-square-more')}</span><div><strong>Note</strong><div class="note-meta">${note}</div></div></div></div>`).join('')}
      </div>
    </section>
  `;
}

function renderBookingDetail() {
  const booking = demo.bookings[0];
  return `
    <section class="page-hero" style="grid-template-columns:minmax(0,1.25fr) minmax(340px,0.75fr);">
      <div class="hero-copy">
        <span class="eyebrow">${icon('file-text')} ${routeMeta['booking-detail'].badge}</span>
        <h1>${routeMeta['booking-detail'].title}</h1>
        <p>Large hero detail page with pickup, drop-off, insurance, driver, payment timeline, and AI suggestions.</p>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('wand-sparkles')} Ask AI to optimize trip</button>
          <button class="secondary-button" type="button">${icon('receipt-text')} Invoice</button>
          <button class="ghost-button" type="button" data-view="bookings">Back to bookings</button>
        </div>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('shield-check')} Insurance ${booking.insurance}</span>
          <span class="range-chip">${icon('users-round')} Driver ${booking.driver}</span>
          <span class="range-chip">${icon('wallet-cards')} ${money(booking.amount)}</span>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Vehicle media</h3>
            <p class="subtle">Hero imagery for premium booking detail</p>
          </div>
          <span class="badge blue">${icon('sparkles')} Enhanced trip</span>
        </div>
        <div class="vehicle-grid" style="grid-template-columns:repeat(2, minmax(0, 1fr)); gap: 10px;">
          <div class="car-visual" style="min-height:130px; padding:14px; border-radius:20px;"><div class="car-sheen"></div><div class="vehicle-copy"><div><h3>${booking.vehicle}</h3><span>Front angle</span></div><div class="vehicle-icon">${icon('car-front')}</div></div></div>
          <div class="car-visual" style="min-height:130px; padding:14px; border-radius:20px;"><div class="car-sheen"></div><div class="vehicle-copy"><div><h3>Interior</h3><span>Executive cabin</span></div><div class="vehicle-icon">${icon('sofa')}</div></div></div>
          <div class="car-visual" style="min-height:130px; padding:14px; border-radius:20px;"><div class="car-sheen"></div><div class="vehicle-copy"><div><h3>Pickup</h3><span>Lobby bay</span></div><div class="vehicle-icon">${icon('map-pinned')}</div></div></div>
          <div class="car-visual" style="min-height:130px; padding:14px; border-radius:20px;"><div class="car-sheen"></div><div class="vehicle-copy"><div><h3>Insurance</h3><span>Premium cover</span></div><div class="vehicle-icon">${icon('shield-check')}</div></div></div>
        </div>
      </div>
    </section>

    <section class="booking-detail-grid">
      <div class="chart-card">
        <div class="section-title">
          <div>
            <h2>Pickup and payment timeline</h2>
            <p>The trip lifecycle is kept transparent from booking to settlement.</p>
          </div>
          <span class="badge green">${icon('clock-3')} In progress</span>
        </div>
        ${renderTimelineCard('Booking timeline', demo.bookingTimeline)}
      </div>
      <div class="right-rail">
        <section class="detail-card">
          <div class="section-title">
            <div>
              <h2>AI suggestions</h2>
              <p>Upsell opportunities and risk-reduction actions.</p>
            </div>
            <span class="badge purple">${icon('brain-circuit')} AI copilot</span>
          </div>
          <div class="timeline-list">
            <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Upgrade</span><div><strong>Upgrade vehicle</strong><div class="timeline-meta">Propose Bentley or Maybach replacement if client needs more presence.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">Cover</span><div><strong>Extra insurance</strong><div class="timeline-meta">Suggest enhanced liability for airport and multi-city travel.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge purple">Staff</span><div><strong>Add driver</strong><div class="timeline-meta">Offer second driver for long haul comfort and compliance.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Extend</span><div><strong>Extend rental</strong><div class="timeline-meta">Use time-based pricing to retain the reservation longer.</div></div></div></div>
          </div>
        </section>
        <section class="detail-card">
          <div class="section-title">
            <div>
              <h2>Payment timeline</h2>
              <p>Booking payment, add-ons, and settlement visibility.</p>
            </div>
          </div>
          <div class="timeline-list">
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">Captured</span><div><strong>Reservation hold</strong><div class="timeline-meta">Payment authorized and captured.</div></div></div><span>${money(booking.amount)}</span></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Pending</span><div><strong>Fuel and add-ons</strong><div class="timeline-meta">May be billed on return if used.</div></div></div><span>${money(190)}</span></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge purple">Invoice</span><div><strong>Final settlement</strong><div class="timeline-meta">Auto-generated after trip close.</div></div></div><span>${money(0)}</span></div>
          </div>
        </section>
      </div>
    </section>
  `;
}

function filteredDrivers() {
  return demo.drivers.filter((driver) => matches(state.search, driver.name, driver.currentAssignment, driver.licenseStatus, driver.vehicle, driver.location));
}

function renderDrivers() {
  const drivers = filteredDrivers();
  const selected = drivers.find((driver) => driver.id === state.selectedDriver) ?? drivers[0] ?? demo.drivers[0];
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('users-round')} ${routeMeta.drivers.badge}</span>
        <h1>${routeMeta.drivers.title}</h1>
        <p>${routeMeta.drivers.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('star')} Average rating ${pct(4.96)}</span>
          <span class="range-chip">${icon('badge-check')} License coverage 100%</span>
          <span class="range-chip">${icon('navigation')} Live tracking enabled</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('plus')} Add driver</button>
          <button class="secondary-button" type="button">${icon('phone')} Contact team</button>
          <button class="ghost-button" type="button" data-view="tracking">Track drivers</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Selected chauffeur</h3>
            <p class="subtle">Readiness, license, and assignment status</p>
          </div>
          <span class="badge ${statusTone(selected.availability)}">${selected.availability}</span>
        </div>
        <div class="vehicle-ribbon" style="position:relative; inset:auto; margin-top:10px;">
          <div>
            <strong>${selected.name}</strong>
            <span>${selected.vehicle} • ${selected.location}</span>
          </div>
          <div>
            <strong>${selected.performanceScore}</strong>
            <span>Performance score</span>
          </div>
        </div>
        <div class="badge-row">
          <span class="badge green">${icon('star')} ${pct(selected.rating)}</span>
          <span class="badge blue">${icon('route')} ${number(selected.completedTrips)} trips</span>
          <span class="badge ${statusTone(selected.licenseStatus)}">${icon('shield-check')} ${selected.licenseStatus}</span>
        </div>
      </div>
    </section>

    <section class="driver-grid">
      <div class="chart-card">
        <div class="section-title">
          <div>
            <h2>Driver roster</h2>
            <p>Cards optimized for assignment, contact, and performance review.</p>
          </div>
          <span class="badge blue">${icon('users-round')} ${number(drivers.length)} active</span>
        </div>
        <div class="vehicle-grid">
          ${drivers.map((driver) => `
            <article class="driver-card ${driver.id === selected.id ? 'selected' : ''}" data-select-driver="${driver.id}">
              <div class="card-top">
                <div class="driver-left">
                  <div class="avatar photo">${initials(driver.name)}</div>
                  <div>
                    <h3>${driver.name}</h3>
                    <div class="card-subtext">${driver.currentAssignment}</div>
                  </div>
                </div>
                <span class="badge ${statusTone(driver.availability)}">${driver.availability}</span>
              </div>
              <div class="spec-grid">
                <div class="spec"><span>Rating</span><strong>${pct(driver.rating)}</strong></div>
                <div class="spec"><span>Trips</span><strong>${number(driver.completedTrips)}</strong></div>
                <div class="spec"><span>License</span><strong>${driver.licenseStatus}</strong></div>
                <div class="spec"><span>Score</span><strong>${driver.performanceScore}</strong></div>
              </div>
              <div class="badge-row">
                <span class="badge blue">${icon('navigation')} ${driver.location}</span>
                <span class="badge green">${icon('badge-check')} ${driver.shift}</span>
              </div>
              <div class="button-row">
                <button class="tertiary-button" type="button">${icon('users-round')} Assign</button>
                <button class="tertiary-button" type="button">${icon('phone')} Contact</button>
                <button class="tertiary-button" type="button">${icon('map-pinned')} Track</button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
      <div class="right-rail">
        ${renderDriverPanel(selected)}
      </div>
    </section>
  `;
}

function renderDriverPanel(driver) {
  return `
    <section class="detail-card">
      <div class="section-title">
        <div>
          <h2>Driver detail</h2>
          <p>Compliance, contact, and operational readiness.</p>
        </div>
        <span class="badge ${statusTone(driver.availability)}">${driver.availability}</span>
      </div>
      <div class="vehicle-specs">
        <div class="spec"><span>Name</span><strong>${driver.name}</strong></div>
        <div class="spec"><span>Phone</span><strong>${driver.phone}</strong></div>
        <div class="spec"><span>Vehicle</span><strong>${driver.vehicle}</strong></div>
        <div class="spec"><span>Current assignment</span><strong>${driver.currentAssignment}</strong></div>
        <div class="spec"><span>License</span><strong>${driver.licenseStatus}</strong></div>
        <div class="spec"><span>Performance</span><strong>${driver.performanceScore}</strong></div>
      </div>
      <div class="button-row" style="margin-top:14px;">
        <button class="primary-button" type="button">${icon('users-round')} Assign</button>
        <button class="secondary-button" type="button">${icon('phone')} Contact</button>
        <button class="ghost-button" type="button">${icon('navigation')} Track</button>
      </div>
    </section>
  `;
}

function filteredCustomers() {
  return demo.customers.filter((customer) => matches(state.search, customer.name, customer.company, customer.email, customer.city, customer.status, customer.preferred));
}

function renderCustomers() {
  const customers = filteredCustomers();
  const selected = customers.find((customer) => customer.id === state.selectedCustomer) ?? customers[0] ?? demo.customers[0];
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('users-round')} ${routeMeta.customers.badge}</span>
        <h1>${routeMeta.customers.title}</h1>
        <p>${routeMeta.customers.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('shield-check')} License uploads</span>
          <span class="range-chip">${icon('gift')} Rewards balance live</span>
          <span class="range-chip">${icon('message-square-more')} Support chat visible</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('plus')} Add customer</button>
          <button class="secondary-button" type="button" data-view="customer-portal">Open portal</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Selected customer</h3>
            <p class="subtle">Account, loyalty, and compliance summary</p>
          </div>
          <span class="badge ${statusTone(selected.status)}">${selected.status}</span>
        </div>
        <div class="vehicle-ribbon" style="position:relative; inset:auto; margin-top:10px;">
          <div>
            <strong>${selected.name}</strong>
            <span>${selected.company} • ${selected.city}</span>
          </div>
          <div>
            <strong>${selected.rewards}</strong>
            <span>Rewards points</span>
          </div>
        </div>
        <div class="badge-row">
          <span class="badge green">${icon('badge-check')} ${selected.licenseStatus}</span>
          <span class="badge blue">${icon('calendar-range')} ${selected.upcoming} upcoming</span>
          <span class="badge purple">${icon('car-front')} ${selected.savedVehicles} saved</span>
        </div>
      </div>
    </section>

    <section class="customer-grid">
      <div class="chart-card">
        <div class="section-title">
          <div>
            <h2>Customer records</h2>
            <p>CRM view for enterprise support, loyalty, and vehicle preferences.</p>
          </div>
          <span class="badge blue">${icon('users-round')} ${number(customers.length)} customers</span>
        </div>
        <div class="customer-list">
          ${customers.map((customer) => `
            <div class="customer-item ${customer.id === selected.id ? 'selected' : ''}" data-select-customer="${customer.id}">
              <div class="customer-left">
                <div class="avatar">${initials(customer.name)}</div>
                <div>
                  <strong>${customer.name}</strong>
                  <span>${customer.company} • ${customer.email}</span>
                </div>
              </div>
              <div class="badge-row">
                <span class="badge ${statusTone(customer.status)}">${customer.status}</span>
                <span class="badge blue">${icon('gift')} ${customer.rewards} pts</span>
                <span class="badge green">${icon('shield-check')} ${customer.licenseStatus}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="right-rail">
        ${renderCustomerPanel(selected)}
      </div>
    </section>
  `;
}

function renderCustomerPanel(customer) {
  return `
    <section class="customer-panel">
      <div class="section-title">
        <div>
          <h2>Customer profile</h2>
          <p>Portal preview for upcoming bookings, invoices, saved vehicles, and security.</p>
        </div>
        <span class="badge ${statusTone(customer.status)}">${customer.status}</span>
      </div>
      <div class="spec-grid">
        <div class="spec"><span>Upcoming bookings</span><strong>${customer.upcoming}</strong></div>
        <div class="spec"><span>Past rentals</span><strong>${customer.pastRentals}</strong></div>
        <div class="spec"><span>Saved vehicles</span><strong>${customer.savedVehicles}</strong></div>
        <div class="spec"><span>Support tickets</span><strong>${customer.supportTickets}</strong></div>
      </div>
      <div class="button-row" style="margin-top:14px;">
        <button class="primary-button" type="button">${icon('message-square-more')} Support chat</button>
        <button class="secondary-button" type="button">${icon('upload')} Upload license</button>
      </div>
    </section>
  `;
}

function renderCustomerPortal() {
  const customer = demo.customers[0];
  return `
    <section class="page-hero" style="grid-template-columns:minmax(0,1.18fr) minmax(340px,0.82fr);">
      <div class="hero-copy">
        <span class="eyebrow">${icon('shield-check')} ${routeMeta['customer-portal'].badge}</span>
        <h1>${routeMeta['customer-portal'].title}</h1>
        <p>Premium self-serve portal with bookings, invoices, rewards, saved vehicles, license upload, and security controls.</p>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('calendar-range')} Upcoming bookings</button>
          <button class="secondary-button" type="button">${icon('message-square-more')} Support chat</button>
          <button class="ghost-button" type="button" data-view="customers">Back to CRM</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>${customer.name}</h3>
            <p class="subtle">Portal account overview</p>
          </div>
          <span class="badge ${statusTone(customer.status)}">${customer.status}</span>
        </div>
        <div class="badge-row">
          <span class="badge blue">${icon('gift')} ${customer.rewards} rewards</span>
          <span class="badge green">${icon('shield-check')} ${customer.licenseStatus}</span>
          <span class="badge purple">${icon('lock-keyhole')} Secure account</span>
        </div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">1</span><div><strong>Driving license upload</strong><div class="timeline-meta">Encrypted document upload and auto-verification.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">2</span><div><strong>Payment wallet</strong><div class="timeline-meta">Manage cards, invoices, and settlement history.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge purple">3</span><div><strong>Support chat</strong><div class="timeline-meta">24/7 concierge and trip assistance.</div></div></div></div>
        </div>
      </div>
    </section>

    <section class="portal-grid">
      <div class="chart-card">
        <div class="section-title">
          <div><h2>Upcoming bookings</h2><p>Self-service reservation visibility.</p></div>
          <span class="badge blue">${icon('calendar-range')} 2 confirmed</span>
        </div>
        <div class="timeline-list">
          ${demo.bookings.slice(0, 2).map((booking) => `
            <div class="timeline-item">
              <div class="timeline-left">
                <span class="badge ${statusTone(booking.status)}">${booking.status}</span>
                <div>
                  <strong>${booking.vehicle}</strong>
                  <div class="timeline-meta">${booking.pickup} • ${booking.location}</div>
                </div>
              </div>
              <span>${money(booking.amount)}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Support chat</h2><p>Premium concierge response view.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="action-icon blue">${icon('message-square-more')}</span><div><strong>Concierge</strong><div class="timeline-meta">How can we optimize your next pickup?</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="action-icon purple">${icon('sparkles')}</span><div><strong>AI assistant</strong><div class="timeline-meta">Suggesting extra insurance and return extension.</div></div></div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Invoices and payments</h2><p>Financial self-service for the customer.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Paid</span><div><strong>INV-7712</strong><div class="timeline-meta">Corporate settlement</div></div></div><span>${money(7080)}</span></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Pending</span><div><strong>Hold release</strong><div class="timeline-meta">Deposit pending inspection</div></div></div><span>${money(1200)}</span></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Saved vehicles</h2><p>Wishlist and preferred fleet options.</p></div></div>
        <div class="badge-row">
          ${demo.vehicles.slice(0, 4).map((vehicle) => `<span class="badge blue">${icon('car-front')} ${vehicle.name}</span>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPayments() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('wallet-cards')} ${routeMeta.payments.badge}</span>
        <h1>${routeMeta.payments.title}</h1>
        <p>${routeMeta.payments.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('wallet-cards')} Revenue ${money(1824000)}</span>
          <span class="range-chip">${icon('circle-alert')} Refunds ${money(2620)}</span>
          <span class="range-chip">${icon('receipt-text')} Pending ${money(18420)}</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('receipt-text')} New invoice</button>
          <button class="secondary-button" type="button">${icon('file-spreadsheet')} Export finance</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Monthly revenue</h3>
            <p class="subtle">Cash collection and invoice lifecycle</p>
          </div>
          <span class="badge green">${icon('circle-check-big')} Settlement healthy</span>
        </div>
        <div class="chart-figure" style="min-height:220px;">${lineChart([58, 61, 63, 62, 68, 74, 78, 77, 81, 84, 90, 94], '#22c55e', '#3b82f6')}</div>
      </div>
    </section>

    <section class="payment-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Finance overview</h2><p>Revenue, expenses, pending payments, refunds, and invoices.</p></div></div>
        <div class="kpi-grid" style="grid-template-columns:repeat(4, minmax(0,1fr));">
          <div class="metric-card"><div class="metric-label">Revenue</div><div class="metric-value">${money(1824000)}</div><div class="metric-foot">+18.2% this month</div></div>
          <div class="metric-card"><div class="metric-label">Expenses</div><div class="metric-value">${money(742000)}</div><div class="metric-foot">Fuel, maintenance, payroll</div></div>
          <div class="metric-card"><div class="metric-label">Pending payments</div><div class="metric-value">${money(18420)}</div><div class="metric-foot">8 invoices awaiting capture</div></div>
          <div class="metric-card"><div class="metric-label">Refunds</div><div class="metric-value">${money(2620)}</div><div class="metric-foot">2 refunds in review</div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title">
          <div><h2>Payment methods</h2><p>Balanced payment mix across enterprise channels.</p></div>
        </div>
        <div class="timeline-list">
          ${demo.paymentMethods.map((method) => `
            <div class="timeline-item">
              <div class="timeline-left">
                <span class="badge blue">${method.share}%</span>
                <div>
                  <strong>${method.label}</strong>
                  <div class="timeline-meta">${method.share}% of monthly volume</div>
                </div>
              </div>
              <div class="flex-grow" style="flex:1; height: 10px; border-radius:999px; background: rgba(148,163,184,0.12); overflow:hidden; margin-left: 16px;">
                <div style="width:${method.share}%; height:100%; background: linear-gradient(135deg, #3b82f6, #8b5cf6);"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Outstanding balance</h2><p>Invoices, settlements, and refunds in one table.</p></div></div>
        <div class="table-shell">
          <table>
            <thead><tr><th>Transaction</th><th>Type</th><th>Booking</th><th>Method</th><th>Status</th><th>Amount</th><th>Date</th></tr></thead>
            <tbody>
              ${demo.transactions.map((tx) => `
                <tr>
                  <td><strong>${tx.id}</strong></td>
                  <td>${tx.type}</td>
                  <td>${tx.booking}</td>
                  <td>${tx.method}</td>
                  <td><span class="badge ${statusTone(tx.status)}">${tx.status}</span></td>
                  <td>${money(tx.amount)}</td>
                  <td>${tx.date}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Invoice health</h2><p>Automated invoice generation and aging.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Cleared</span><div><strong>12 invoices</strong><div class="timeline-meta">Settled in the last 24 hours.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Pending</span><div><strong>8 invoices</strong><div class="timeline-meta">Awaiting payment capture or wire clearance.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge red">Overdue</span><div><strong>2 invoices</strong><div class="timeline-meta">Requires finance follow-up.</div></div></div></div>
        </div>
      </div>
    </section>
  `;
}

function renderAnalytics() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('chart-column-increasing')} ${routeMeta.analytics.badge}</span>
        <h1>${routeMeta.analytics.title}</h1>
        <p>${routeMeta.analytics.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('brain-circuit')} Demand prediction</span>
          <span class="range-chip">${icon('sparkles')} Suggested pricing</span>
          <span class="range-chip">${icon('car-front')} Fleet expansion</span>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Executive forecast</h3>
            <p class="subtle">Strategic revenue and fleet view</p>
          </div>
          <span class="badge purple">${icon('sparkles')} AI insights</span>
        </div>
        <div class="chart-figure" style="min-height:220px;">${barChart(demo.monthlyBookings, '#8b5cf6')}</div>
      </div>
    </section>

    <section class="analytics-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Executive metrics</h2><p>Revenue, bookings, peak hours, fleet usage, and customer growth.</p></div></div>
        <div class="kpi-grid" style="grid-template-columns:repeat(5, minmax(0,1fr));">
          <div class="metric-card"><div class="metric-label">Revenue</div><div class="metric-value">${money(1824000)}</div><div class="metric-foot">Forecast ${money(1980000)}</div></div>
          <div class="metric-card"><div class="metric-label">Bookings</div><div class="metric-value">${number(142)}</div><div class="metric-foot">18 cancellations prevented</div></div>
          <div class="metric-card"><div class="metric-label">Peak hours</div><div class="metric-value">18:00</div><div class="metric-foot">Airport departures</div></div>
          <div class="metric-card"><div class="metric-label">Fleet usage</div><div class="metric-value">${pct(81.6)}</div><div class="metric-foot">High-end category lead</div></div>
          <div class="metric-card"><div class="metric-label">Customer growth</div><div class="metric-value">${pct(14.8)}</div><div class="metric-foot">+32 corporate accounts</div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Revenue forecast</h2><p>Quarterly demand curve with AI confidence.</p></div></div>
        <div class="chart-figure">${lineChart(demo.forecast.map((point) => point.value), '#8b5cf6', '#3b82f6')}</div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>AI insights</h2><p>Strategic recommendations for pricing and fleet deployment.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Pricing</span><div><strong>Suggested pricing increase</strong><div class="timeline-meta">Raise premium sedan rates by 7% on Fridays.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Fleet</span><div><strong>Suggested fleet expansion</strong><div class="timeline-meta">Add 2 executive SUVs near the west hub.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge purple">Demand</span><div><strong>Seasonal trends</strong><div class="timeline-meta">Airport and wedding season are the strongest demand signals.</div></div></div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Revenue by vehicle</h2><p>High-performing assets by contribution.</p></div></div>
        <div class="timeline-list">
          ${demo.revenueByVehicle.map((item) => `
            <div class="timeline-item">
              <div class="timeline-left">
                <span class="badge blue">${money(item.amount / 1000)}k</span>
                <div>
                  <strong>${item.name}</strong>
                  <div class="timeline-meta">Estimated revenue contribution</div>
                </div>
              </div>
              <div class="flex-grow" style="flex:1;height:10px;border-radius:999px;background:rgba(148,163,184,0.12);overflow:hidden;margin-left:16px;">
                <div style="width:${Math.max(40, Math.min(100, Math.round(item.amount / 2500)))}%;height:100%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAutomation() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('brain-circuit')} ${routeMeta.automation.badge}</span>
        <h1>${routeMeta.automation.title}</h1>
        <p>${routeMeta.automation.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('refresh-cw')} Executions 1,464</span>
          <span class="range-chip">${icon('circle-alert')} Failed runs 17</span>
          <span class="range-chip">${icon('clock-3')} Avg time 1.4s</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('play-circle')} Open n8n</button>
          <button class="secondary-button" type="button">${icon('refresh-cw')} Run again</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Automation health</h3>
            <p class="subtle">Status, execution count, and failure tracking</p>
          </div>
          <span class="badge green">${icon('circle-check-big')} 6 healthy</span>
        </div>
        <div class="chart-figure" style="min-height:220px;">${barChart([92, 88, 96, 84, 90, 87, 93], '#22c55e')}</div>
      </div>
    </section>

    <section class="automation-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Workflow cards</h2><p>Operational automations inspired by n8n and production workflow tooling.</p></div></div>
        <div class="workflow-grid">
          ${demo.workflows.map((workflow) => `
            <article class="workflow-card">
              <div class="card-top">
                <div>
                  <h3>${workflow.name}</h3>
                  <div class="card-subtext">${workflow.description}</div>
                </div>
                <span class="badge ${statusTone(workflow.status)}">${workflow.status}</span>
              </div>
              <div class="spec-grid">
                <div class="spec"><span>Execution count</span><strong>${number(workflow.executions)}</strong></div>
                <div class="spec"><span>Failed runs</span><strong>${workflow.failedRuns}</strong></div>
                <div class="spec"><span>Avg time</span><strong>${workflow.avgTime}</strong></div>
                <div class="spec"><span>Priority</span><strong>${workflow.status === 'Warning' ? 'Review' : 'Normal'}</strong></div>
              </div>
              <div class="button-row" style="margin-top:12px;">
                <button class="tertiary-button" type="button">${icon('file-text')} View workflow</button>
                <button class="tertiary-button" type="button">${icon('play-circle')} Open n8n</button>
                <button class="tertiary-button" type="button">${icon('refresh-cw')} Run again</button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
      <div class="right-rail">
        <section class="detail-card">
          <div class="section-title"><div><h2>Webhook logs</h2><p>Operational logs for automation runs.</p></div></div>
          <div class="timeline-list">
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">200</span><div><strong>Booking Automation</strong><div class="timeline-meta">Reservation confirmed and customer notified.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">200</span><div><strong>Payment Confirmation</strong><div class="timeline-meta">Invoice generated and synced to finance.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge amber">429</span><div><strong>CRM Sync</strong><div class="timeline-meta">Rate limited, retry scheduled in 3 minutes.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge red">500</span><div><strong>AI Follow-up</strong><div class="timeline-meta">Temporary model timeout, auto-recovered.</div></div></div></div>
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('settings-2')} ${routeMeta.settings.badge}</span>
        <h1>${routeMeta.settings.title}</h1>
        <p>${routeMeta.settings.subtitle}</p>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('building-2')} Update organization</button>
          <button class="secondary-button" type="button">${icon('key-round')} API keys</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Enterprise access</h3>
            <p class="subtle">Role-based permissions and billing controls</p>
          </div>
          <span class="badge blue">${icon('shield-check')} Secure</span>
        </div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Roles</span><div><strong>Admin, Ops, Finance, Support</strong><div class="timeline-meta">Granular access to bookings and finance modules.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Billing</span><div><strong>Annual enterprise plan</strong><div class="timeline-meta">Seats, usage, and invoice controls.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge purple">Integrations</span><div><strong>Stripe, Twilio, Google, OpenAI</strong><div class="timeline-meta">Production-ready API connections.</div></div></div></div>
        </div>
      </div>
    </section>

    <section class="settings-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Organization</h2><p>Brand, business details, and office configuration.</p></div></div>
        <div class="spec-grid">
          <div class="spec"><span>Company</span><strong>AI Rentals Group</strong></div>
          <div class="spec"><span>Region</span><strong>North America</strong></div>
          <div class="spec"><span>Timezone</span><strong>America/New_York</strong></div>
          <div class="spec"><span>Currency</span><strong>USD</strong></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Team members</h2><p>Roles, access and operational ownership.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="avatar">AR</span><div><strong>Amara Reed</strong><div class="timeline-meta">Head of Operations</div></div></div><span class="badge blue">Admin</span></div>
          <div class="timeline-item"><div class="timeline-left"><span class="avatar">JS</span><div><strong>Jamal Stone</strong><div class="timeline-meta">Fleet Manager</div></div></div><span class="badge green">Ops</span></div>
          <div class="timeline-item"><div class="timeline-left"><span class="avatar">NL</span><div><strong>Nadia Lee</strong><div class="timeline-meta">Finance Lead</div></div></div><span class="badge purple">Finance</span></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Integrations</h2><p>Payment, maps, messaging, and AI services.</p></div></div>
        <div class="badge-row">
          <span class="badge blue">${icon('wallet-cards')} Stripe</span>
          <span class="badge green">${icon('message-square-more')} Twilio</span>
          <span class="badge purple">${icon('map-pinned')} Google Maps</span>
          <span class="badge blue">${icon('calendar-range')} Google Calendar</span>
          <span class="badge purple">${icon('brain-circuit')} OpenAI</span>
          <span class="badge green">${icon('send')} WhatsApp</span>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Notification settings</h2><p>Channel-level alerts and activity logs.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">On</span><div><strong>Booking approvals</strong><div class="timeline-meta">Email and WhatsApp notifications enabled.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">On</span><div><strong>Payment confirmations</strong><div class="timeline-meta">Finance team receives real-time alerts.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Review</span><div><strong>Activity logs</strong><div class="timeline-meta">Security review scheduled weekly.</div></div></div></div>
        </div>
      </div>
    </section>
  `;
}

function renderSupport() {
  const tickets = demo.supportTickets.filter((ticket) => matches(state.search, ticket.id, ticket.subject, ticket.owner, ticket.priority, ticket.status));
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('life-buoy')} ${routeMeta.support.badge}</span>
        <h1>${routeMeta.support.title}</h1>
        <p>${routeMeta.support.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('message-square-more')} Live chat active</span>
          <span class="range-chip">${icon('shield-check')} SLA 2 min</span>
          <span class="range-chip">${icon('book-open')} Knowledge base</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button">${icon('message-square-more')} New conversation</button>
          <button class="secondary-button" type="button">${icon('file-text')} Knowledge base</button>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Support health</h3>
            <p class="subtle">SLA tracking and queue coverage</p>
          </div>
          <span class="badge green">${icon('circle-check-big')} 98.6% SLA</span>
        </div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Resolved</span><div><strong>Average first response</strong><div class="timeline-meta">2 minutes 14 seconds</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Pending</span><div><strong>Open tickets</strong><div class="timeline-meta">4 live support threads</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Self-serve</span><div><strong>Knowledge articles</strong><div class="timeline-meta">128 help documents</div></div></div></div>
        </div>
      </div>
    </section>

    <section class="support-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Ticket queue</h2><p>High-touch support desk for premium customer service.</p></div></div>
        <div class="support-list">
          ${tickets.map((ticket) => `
            <div class="support-item">
              <div class="support-left">
                <span class="badge ${statusTone(ticket.priority)}">${ticket.priority}</span>
                <div>
                  <strong>${ticket.subject}</strong>
                  <span>${ticket.id} • ${ticket.owner} • ${ticket.age}</span>
                </div>
              </div>
              <span class="badge ${statusTone(ticket.status)}">${ticket.status}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Knowledge base</h2><p>Articles for operations, drivers, and customer support.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="action-icon blue">${icon('book-open')}</span><div><strong>Pickup instructions</strong><div class="timeline-meta">How to greet VIP customers at airport terminals.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="action-icon green">${icon('shield-check')}</span><div><strong>License verification</strong><div class="timeline-meta">Rules for verifying driver documents securely.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="action-icon purple">${icon('wallet-cards')}</span><div><strong>Billing disputes</strong><div class="timeline-meta">Refund, invoice, and card authorization flows.</div></div></div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Chat panel</h2><p>Live concierge and internal collaboration.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="avatar">CS</span><div><strong>Concierge Sarah</strong><div class="timeline-meta">Customer needs a pickup time adjustment.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="avatar">AO</span><div><strong>Ops Alex</strong><div class="timeline-meta">Driver reassigned and ETA updated.</div></div></div></div>
        </div>
      </div>
      <div class="chart-card">
        <div class="section-title"><div><h2>Activity logs</h2><p>Traceability for support and security events.</p></div></div>
        <div class="timeline-list">
          <div class="timeline-item"><div class="timeline-left"><span class="badge green">Auth</span><div><strong>Role change approved</strong><div class="timeline-meta">Finance permissions updated for Nadia Lee.</div></div></div></div>
          <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Audit</span><div><strong>Invoice export recorded</strong><div class="timeline-meta">Generated by API key with tracking enabled.</div></div></div></div>
        </div>
      </div>
    </section>
  `;
}

function renderTracking() {
  const selected = selectedVehicle();
  return `
    <section class="page-hero" style="grid-template-columns:minmax(0,1.18fr) minmax(340px,0.82fr);">
      <div class="hero-copy">
        <span class="eyebrow">${icon('map-pinned')} ${routeMeta.tracking.badge}</span>
        <h1>${routeMeta.tracking.title}</h1>
        <p>${routeMeta.tracking.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('route')} Live routes</span>
          <span class="range-chip">${icon('fuel')} Fuel monitoring</span>
          <span class="range-chip">${icon('gauge')} ETA and speed</span>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Selected vehicle</h3>
            <p class="subtle">Live tracking and maintenance context</p>
          </div>
          <span class="badge ${statusTone(selected.availability)}">${selected.availability}</span>
        </div>
        <div class="vehicle-ribbon" style="position:relative; inset:auto; margin-top:10px;">
          <div>
            <strong>${selected.name}</strong>
            <span>${selected.location}</span>
          </div>
          <div>
            <strong>${selected.fuel}</strong>
            <span>${selected.model}</span>
          </div>
        </div>
        <div class="badge-row">
          <span class="badge blue">${icon('gauge')} 68 mph</span>
          <span class="badge green">${icon('fuel')} 72% fuel</span>
          <span class="badge purple">${icon('clock-3')} ETA 14 min</span>
        </div>
      </div>
    </section>

    <section class="tracking-grid">
      <div class="map-card">
        <div class="section-title">
          <div><h2>Live vehicle map</h2><p>Google Maps-inspired control surface for drivers and trip status.</p></div>
          <span class="badge blue">${icon('navigation')} Route active</span>
        </div>
        <div class="map-surface">
          <div class="map-grid"></div>
          <div class="map-route"></div>
          <div class="map-route alt"></div>
          <span class="map-pin one"></span>
          <span class="map-pin two purple"></span>
          <span class="map-pin three green"></span>
          <span class="map-pin four"></span>
        </div>
      </div>
      <div class="right-rail">
        <section class="detail-card">
          <div class="section-title"><div><h2>Trip status</h2><p>Vehicle telemetry and route intelligence.</p></div></div>
          <div class="timeline-list">
            <div class="timeline-item"><div class="timeline-left"><span class="badge blue">Speed</span><div><strong>68 mph</strong><div class="timeline-meta">Smooth on-time highway segment</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">Route</span><div><strong>Downtown HQ to Airport</strong><div class="timeline-meta">5.4 miles remaining</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Fuel</span><div><strong>72%</strong><div class="timeline-meta">Enough for current trip and return leg</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge purple">Health</span><div><strong>Last service 14 days ago</strong><div class="timeline-meta">No active faults detected</div></div></div></div>
          </div>
        </section>
        <section class="detail-card">
          <div class="section-title"><div><h2>Live vehicles</h2><p>Current fleet movement across the city.</p></div></div>
          <div class="timeline-list">
            ${demo.vehicles.slice(0, 4).map((vehicle, index) => `
              <div class="timeline-item">
                <div class="timeline-left">
                  <span class="badge ${index % 2 === 0 ? 'blue' : 'purple'}">#${index + 1}</span>
                  <div>
                    <strong>${vehicle.name}</strong>
                    <div class="timeline-meta">${vehicle.status} • ${vehicle.location}</div>
                  </div>
                </div>
                <span class="badge ${statusTone(vehicle.availability)}">${vehicle.availability}</span>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderMaintenance() {
  return `
    <section class="page-hero">
      <div class="hero-copy">
        <span class="eyebrow">${icon('wrench')} ${routeMeta.maintenance.badge}</span>
        <h1>${routeMeta.maintenance.title}</h1>
        <p>${routeMeta.maintenance.subtitle}</p>
        <div class="hero-meta-row">
          <span class="range-chip">${icon('circle-alert')} Red cards 2</span>
          <span class="range-chip">${icon('circle-check-big')} Green cards 38</span>
          <span class="range-chip">${icon('badge-check')} Inspection 100% scheduled</span>
        </div>
      </div>
      <div class="hero-panel">
        <div class="panel-title">
          <div>
            <h3>Service queue</h3>
            <p class="subtle">Red, yellow, and green priority model</p>
          </div>
          <span class="badge amber">${icon('circle-alert')} 14 alerts</span>
        </div>
        <div class="badge-row">
          <span class="badge red">${icon('circle-alert')} 2 critical</span>
          <span class="badge amber">${icon('clock-3')} 12 due soon</span>
          <span class="badge green">${icon('circle-check-big')} 38 clear</span>
        </div>
      </div>
    </section>

    <section class="maintenance-grid">
      <div class="chart-card">
        <div class="section-title"><div><h2>Service table</h2><p>Vehicle health, inspection, insurance, and repair cadence.</p></div></div>
        <div class="table-shell">
          <table>
            <thead><tr><th>Vehicle</th><th>Service date</th><th>Engine health</th><th>Tyres</th><th>Oil</th><th>Insurance expiry</th><th>Inspection</th><th>Alerts</th></tr></thead>
            <tbody>
              ${demo.vehicles.map((vehicle, index) => `
                <tr>
                  <td><strong>${vehicle.name}</strong><div class="helper-text">${vehicle.registration}</div></td>
                  <td>${index % 2 === 0 ? '2026-06-28' : '2026-07-12'}</td>
                  <td><span class="badge ${index % 3 === 0 ? 'green' : index % 3 === 1 ? 'amber' : 'red'}">${index % 3 === 0 ? 'Healthy' : index % 3 === 1 ? 'Watch' : 'Critical'}</span></td>
                  <td><span class="badge ${index % 4 === 0 ? 'green' : 'amber'}">${index % 4 === 0 ? 'Green' : 'Yellow'}</span></td>
                  <td><span class="badge ${index % 5 === 0 ? 'red' : 'green'}">${index % 5 === 0 ? 'Low' : 'OK'}</span></td>
                  <td>${index % 3 === 0 ? '2027-02-14' : '2026-09-30'}</td>
                  <td><span class="badge ${index % 3 === 0 ? 'green' : 'amber'}">${index % 3 === 0 ? 'Cleared' : 'Due soon'}</span></td>
                  <td><span class="badge ${index % 3 === 0 ? 'green' : index % 3 === 1 ? 'amber' : 'red'}">${index % 3 === 0 ? 'Green' : index % 3 === 1 ? 'Yellow' : 'Red'}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="right-rail">
        <section class="detail-card">
          <div class="section-title"><div><h2>Alert summary</h2><p>Fleet service priorities at a glance.</p></div></div>
          <div class="timeline-list">
            <div class="timeline-item"><div class="timeline-left"><span class="badge red">Red</span><div><strong>Engine health critical</strong><div class="timeline-meta">2 vehicles require immediate inspection.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge amber">Yellow</span><div><strong>Tyres and oil watchlist</strong><div class="timeline-meta">12 vehicles due within 7 days.</div></div></div></div>
            <div class="timeline-item"><div class="timeline-left"><span class="badge green">Green</span><div><strong>Healthy fleet</strong><div class="timeline-meta">38 vehicles are fully service-ready.</div></div></div></div>
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderInlineEmpty(title, body, iconName) {
  return `
    <div class="empty-state" style="min-height:240px; margin-top:14px;">
      <div class="empty-illustration">${icon(iconName)}</div>
      <h3>${title}</h3>
      <p>${body}</p>
    </div>
  `;
}

function renderAIPanel() {
  return `
    <aside class="floating-ai ${state.aiOpen ? '' : 'hidden'}">
      <div class="ai-header">
        <div class="ai-title">
          <div class="ai-orb">${icon('brain-circuit')}</div>
          <div>
            <strong>AI Copilot</strong>
            <div class="helper-text">Fleet intelligence for bookings, pricing, maintenance, and reporting.</div>
          </div>
        </div>
        <button class="icon-button" type="button" data-open-ai aria-label="Close assistant">${icon('x')}</button>
      </div>
      <div class="ai-body">
        <div class="ai-suggest-grid">
          ${demo.aiPrompts.slice(0, 3).map((prompt, index) => `
            <div class="ai-suggestion">
              <strong>${prompt}</strong>
              <span>${index === 0 ? 'Generate an executive-ready summary with anomalies and key actions.' : index === 1 ? 'Filter idle assets by location and maintenance status.' : 'Recommend pricing changes based on demand and vehicle class.'}</span>
            </div>
          `).join('')}
        </div>
        <div class="ai-prompt-list">
          ${demo.aiPrompts.map((prompt) => `<button class="ai-prompt" type="button" data-prompt="${escapeHtml(prompt)}">${prompt}</button>`).join('')}
        </div>
        <div class="ai-input-row">
          <input type="text" placeholder="Ask about bookings, vehicles, cancellations, revenue..." />
          <button class="primary-button" type="button">Send</button>
        </div>
      </div>
    </aside>
  `;
}

function lineChart(values, strokeA, strokeB) {
  const width = 720;
  const height = 240;
  const padding = 18;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = Math.max(1, max - min);
  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });
  const area = `${points.join(' ')} ${width - padding},${height - padding} ${padding},${height - padding}`;
  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="lineFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="${strokeB}" stop-opacity="0.28" />
          <stop offset="100%" stop-color="${strokeA}" stop-opacity="0.02" />
        </linearGradient>
        <linearGradient id="lineStroke" x1="0" x2="1">
          <stop offset="0%" stop-color="${strokeA}" />
          <stop offset="100%" stop-color="${strokeB}" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="${width}" height="${height}" rx="22" fill="rgba(15, 23, 42, 0.08)" />
      <g opacity="0.28">
        ${Array.from({ length: 4 }, (_, index) => `<line x1="${padding}" x2="${width - padding}" y1="${padding + index * 54}" y2="${padding + index * 54}" stroke="rgba(148, 163, 184, 0.22)" stroke-width="1" />`).join('')}
      </g>
      <polygon points="${area}" fill="url(#lineFill)" />
      <polyline points="${points.join(' ')}" fill="none" stroke="url(#lineStroke)" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" />
      ${points.map((point) => {
        const [x, y] = point.split(',');
        return `<circle cx="${x}" cy="${y}" r="5" fill="${strokeB}" stroke="rgba(9, 9, 11, 0.9)" stroke-width="3" />`;
      }).join('')}
    </svg>
  `;
}

function barChart(values, fill) {
  const width = 720;
  const height = 240;
  const padding = 18;
  const barWidth = (width - padding * 2) / values.length - 14;
  const max = Math.max(...values);
  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="${width}" height="${height}" rx="22" fill="rgba(15, 23, 42, 0.08)" />
      <g opacity="0.26">
        ${Array.from({ length: 4 }, (_, index) => `<line x1="${padding}" x2="${width - padding}" y1="${padding + index * 54}" y2="${padding + index * 54}" stroke="rgba(148, 163, 184, 0.22)" stroke-width="1" />`).join('')}
      </g>
      ${values.map((value, index) => {
        const x = padding + index * ((width - padding * 2) / values.length) + 4;
        const barHeight = ((height - padding * 2) * value) / max;
        const y = height - padding - barHeight;
        return `<rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="10" fill="${fill}" opacity="${0.44 + index * 0.05}" />`;
      }).join('')}
    </svg>
  `;
}

function updateRouteFromHash() {
  state.view = getViewFromHash();
  state.selectedVehicle = selectedVehicle().id;
  const bookings = demo.bookings.filter((booking) => matches(state.search, booking.id, booking.customer, booking.vehicle, booking.driver, booking.status, booking.location, booking.payment));
  state.selectedBooking = (bookings.find((booking) => booking.id === state.selectedBooking) ?? bookings[0] ?? demo.bookings[0]).id;
  const drivers = filteredDrivers();
  state.selectedDriver = (drivers.find((driver) => driver.id === state.selectedDriver) ?? drivers[0] ?? demo.drivers[0]).id;
  const customers = filteredCustomers();
  state.selectedCustomer = (customers.find((customer) => customer.id === state.selectedCustomer) ?? customers[0] ?? demo.customers[0]).id;
}

function renderApp() {
  updateRouteFromHash();
  document.title = `${routeMeta[state.view]?.title ?? 'AI Rentals'} | AI Rentals`;
  appRoot.innerHTML = renderShell();
  requestAnimationFrame(() => {
    window.lucide?.createIcons();
  });
}

function handleClick(event) {
  const viewLink = event.target.closest('[data-view]');
  if (viewLink) {
    const view = viewLink.getAttribute('data-view');
    if (view) {
      event.preventDefault();
      window.location.hash = view;
    }
    return;
  }

  const stateButton = event.target.closest('[data-state]');
  if (stateButton) {
    state.mode = stateButton.getAttribute('data-state') || 'live';
    renderApp();
    return;
  }

  const fleetView = event.target.closest('[data-fleet-view]');
  if (fleetView) {
    state.fleetView = fleetView.getAttribute('data-fleet-view') || 'grid';
    renderApp();
    return;
  }

  const openAi = event.target.closest('[data-open-ai]');
  if (openAi) {
    state.aiOpen = !state.aiOpen;
    renderApp();
    return;
  }

  const vehicleCard = event.target.closest('[data-select-vehicle]');
  if (vehicleCard) {
    state.selectedVehicle = vehicleCard.getAttribute('data-select-vehicle') || state.selectedVehicle;
    renderApp();
    return;
  }

  const bookingRow = event.target.closest('[data-select-booking]');
  if (bookingRow) {
    state.selectedBooking = bookingRow.getAttribute('data-select-booking') || state.selectedBooking;
    renderApp();
    return;
  }

  const driverCard = event.target.closest('[data-select-driver]');
  if (driverCard) {
    state.selectedDriver = driverCard.getAttribute('data-select-driver') || state.selectedDriver;
    renderApp();
    return;
  }

  const customerItem = event.target.closest('[data-select-customer]');
  if (customerItem) {
    state.selectedCustomer = customerItem.getAttribute('data-select-customer') || state.selectedCustomer;
    renderApp();
    return;
  }

  const promptButton = event.target.closest('[data-prompt]');
  if (promptButton) {
    const prompt = promptButton.getAttribute('data-prompt') || 'Summarize bookings';
    const input = appRoot.querySelector('.ai-input-row input');
    if (input) {
      input.value = prompt;
      input.focus();
    }
  }
}

function handleInput(event) {
  const search = event.target.closest('[data-search]');
  if (search) {
    state.search = search.value;
    renderApp();
  }
}

window.addEventListener('hashchange', renderApp);
document.addEventListener('click', handleClick);
document.addEventListener('input', handleInput);
renderApp();
