export const profile = {
    name: 'Vuyolwethu Dlamini',
    shortName: 'Vuyo',
    title: 'Backend & Integration Developer',
    email: 'vuyodlamean@gmail.com',
    phone: '+27 74 660 9943',
    whatsapp: 'https://wa.me/27746609943',
    github: 'https://github.com/Viewor',
    linkedin: 'https://www.linkedin.com/in/vuyolwethu-dlamini/',
    cv: '/Vuyolwethu-Dlamini-Backend-Developer-CV.pdf',
};
export type Project = {
    slug: string;
    name: string;
    type: string;
    category: string[];
    summary: string;
    stack: string[];
    role: string;
    context: string;
    problem: string;
    approach: string[];
    outcome: string;
    flow: string[];
    screenshots: string[];
    cover?: string;
    images?: string[];
    github?: string;
    live?: string;
};
export const projects: Project[] = [
    {
        slug: 'mzansi-theology-college', name: 'Mzansi Theology College', type: 'Education · Independent project',
        category: ['Full stack', 'Integrations'],
        summary: 'An online home for a new pastoral school, with applications delivered directly to the school’s inbox.',
        stack: ['React', 'PHP', 'Email integration', 'SEO'], role: 'Full-stack developer · Design to deployment',
        context: 'Independent project',
        problem: 'The college needed to share course information and receive student applications before a student portal was available.',
        approach: ['Designed and developed the React website to introduce the college and help prospective students find information.', 'Built the application form and PHP backend to send student details to the college by email.', 'Handled hosting and implemented basic SEO as part of the launch.'],
        outcome: 'Completed and deployed. Prospective students can explore the college and submit an application without needing a student portal.',
        flow: ['Student application', 'PHP form backend', 'College email inbox'],
        screenshots: ['Desktop homepage', 'Student application form', 'Mobile application experience'],
        github: 'https://github.com/Viewor/mzansi-theology', live: 'https://mzansitheologycollege.co.za',
    },
    {
        slug: 'noc-roster', name: 'NOC Roster System', type: 'Operations · Team contribution',
        category: ['Backend'],
        summary: 'Scheduling workflows for a 24/7 monitoring team, from monthly rosters to shift claims and payment calculations.',
        stack: ['Node.js', 'Express', 'MySQL', 'React', 'WebSocket', 'JWT'], role: 'Backend / software developer · Team contribution',
        context: 'TIC-IT Telecoms',
        problem: 'A Network Operations Centre needed to coordinate shifts, rest periods, overtime, and reporting for round-the-clock operations.',
        approach: ['Contributed to monthly roster generation and shift-claiming workflows.', 'Worked on scheduling constraints to prevent conflicting shifts while considering rest and break periods.', 'Contributed to overtime management, reporting, and shift-payment calculations.'],
        outcome: 'Contributed scheduling and reporting functionality for a 24/7 operations environment.',
        flow: ['Roster & shift claims', 'Scheduling constraints', 'Reports & calculations'],
        screenshots: ['Monthly roster overview', 'Shift claim and conflict handling', 'Overtime and payment report'],
    },
    {
        slug: 'sarenthub', name: 'SARentHub', type: 'Property · Collaborative freelance project',
        category: ['Backend', 'Full stack'],
        summary: 'Location-based rental discovery connecting tenants and landlords, with property searches within a 50 km radius.',
        stack: ['PHP', 'MySQL', 'Python', 'JavaScript', 'TypeScript'], role: 'Full-stack developer · Collaborative freelance project',
        context: 'SARentHub',
        problem: 'Tenants needed a practical way to find nearby rental properties, particularly in suburban areas.',
        approach: ['Implemented property discovery using the Haversine formula with a 50 km search radius.', 'Built a scheduled Python cron job to insert property coordinates used by location searches.', 'Contributed to the tenant-facing website and landlord dashboard, working with PHP and MySQL.'],
        outcome: 'Contributed to a completed, deployed rental platform with location-based discovery.',
        flow: ['Property coordinates', 'Haversine distance query', 'Nearby rental results'],
        screenshots: ['Property search results', 'Location search workflow', 'Landlord dashboard'],
    },
    {
        slug: 'weekly-reporting', name: 'Clock-In & Weekly Reporting', type: 'Internal tools · Team contribution',
        category: ['Backend', 'Integrations'],
        summary: 'Employee and intern clock-ins, weekly reports, and automated email reminders in one internal workflow.',
        stack: ['Express', 'MongoDB', 'React', 'ShadCN', 'Email integration'], role: 'Full-stack developer · Team contribution',
        context: 'Erisn Africa',
        problem: 'Employees and interns needed to record attendance and submit weekly reports, with reminders to support submissions.',
        approach: ['Developed backend functionality with Express and MongoDB for clock-in/out and weekly report submissions.', 'Worked on notifications and automated email reminders, including Friday report reminders.', 'Contributed to the React frontend using ShadCN components.'],
        outcome: 'Contributed to an internal attendance and reporting system with automated notifications.',
        flow: ['Clock-ins & reports', 'Express + MongoDB', 'Scheduled email reminders'],
        screenshots: ['Clock-in dashboard', 'Weekly report submission', 'Reminder email example'],
    },
    {
        slug: 'multi-company-accounting', name: 'Multi-Company Accounting', type: 'Business systems · Team contribution',
        category: ['Backend', 'Full stack'],
        summary: 'A Laravel-based accounting application supporting financial workflows across multiple companies.',
        stack: ['Laravel', 'PHP', 'MySQL', 'Vue'], role: 'Full-stack developer · Team contribution',
        context: 'Erisn Africa',
        problem: 'Business users needed to manage financial operations across multiple companies in one application.',
        approach: ['Collaborated on backend, database, and system functionality using Laravel, PHP, and MySQL.', 'Contributed within a Vue frontend and Laravel backend stack.', 'Worked as part of the team delivering per-company and consolidated financial workflows.'],
        outcome: 'Contributed to a multi-company accounting application.',
        flow: ['Company workflows', 'Laravel + MySQL', 'Financial operations'],
        screenshots: ['Company overview', 'Financial workflow', 'Consolidated reporting'],
    },
    {
        slug: 'bella-and-spice', name: 'Bella & Spice', type: 'B2B commerce · Team contribution',
        category: ['Integrations'],
        summary: 'Bulk spice and ingredient ordering with quotation requests through WhatsApp.',
        stack: ['WordPress', 'MySQL', 'WhatsApp integration'], role: 'Software developer · Team contribution',
        context: 'TIC-IT Telecoms',
        problem: 'Bulk ingredient buyers needed a way to browse products and request quotations through WhatsApp.',
        approach: ['Contributed to a B2B ecommerce-style platform for spice and ingredient orders.', 'Worked on the quotation request workflow through WhatsApp.'],
        outcome: 'Contributed to a product and quotation workflow connecting the website with WhatsApp.',
        flow: ['Bulk ingredient selection', 'Quotation request', 'WhatsApp conversation'],
        screenshots: ['Product catalogue', 'Quotation request', 'WhatsApp handoff'],
    },
    {
        slug: 'mzansi-gaming', name: 'RootArc / Mzansi Gaming', type: 'Gaming · Team contribution',
        category: ['Backend', 'Integrations'],
        summary: 'A gaming platform connecting developers and players around South African culture and heritage.',
        stack: ['Express', 'PostgreSQL', 'Redis', 'Docker', 'React', 'JWT'], role: 'Backend / software developer · Team contribution',
        context: 'TIC-IT Telecoms',
        problem: 'The platform brings game developers and players together around South African cultural content.',
        approach: ['Participated in platform development within an Express, PostgreSQL, Redis, Docker, and React stack.', 'Used AI assistance for troubleshooting and code generation within established project conventions, reviewing and testing generated code before use.'],
        outcome: 'Contributed to a culturally focused gaming platform.',
        flow: ['Players & developers', 'Application API', 'Platform data'],
        screenshots: ['Game discovery', 'Developer workflow', 'Player experience'],
    },
    {
        slug: 'coastal-beach-resort', name: 'Coastal Beach Resort', type: 'Hospitality · Team contribution',
        category: ['Full stack', 'Integrations'],
        summary: 'Frontend contributions to a resort platform, including NightsBridge integration.',
        stack: ['React', 'NightsBridge integration'], role: 'Frontend developer · Team contribution',
        context: 'Erisn Africa',
        problem: 'The resort platform needed a guest-facing interface connected to its hospitality booking workflow.',
        approach: ['Contributed to frontend development of the coastal beach resort platform.', 'Worked on the guest-facing experience, including NightsBridge integration.'],
        outcome: 'Contributed frontend and integration work as part of the development team.',
        flow: ['Guest-facing website', 'Booking workflow', 'NightsBridge'],
        screenshots: ['Resort homepage', 'Booking experience', 'Mobile layout'],
        live: 'https://coastal-beach-resort.vercel.app/', github: 'https://github.com/erisndev/Coastal-Beach-Resort',
    },
];
export const skills = [
    { title: 'Backend development', items: ['PHP', 'Laravel', 'Node.js', 'Express', 'REST APIs', 'Authentication / JWT'] },
    { title: 'Data & automation', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Python', 'Cron jobs', 'Redis'] },
    { title: 'Integrations & delivery', items: ['Third-party APIs', 'Email / SMTP', 'WhatsApp', 'Git / GitHub', 'Docker', 'Linux', 'Postman', 'Unit testing'] },
    { title: 'Full-stack collaboration', items: ['JavaScript', 'TypeScript', 'React', 'Vue', 'ShadCN'] },
];
// Disputed dates are intentionally omitted until confirmed by the owner.
export const experience = [
    { company: 'TIC-IT Telecoms', role: 'Backend / Software Developer', detail: 'Contributed to operational and business systems: NOC scheduling, ecommerce workflows, WhatsApp quotation requests, and the RootArc / Mzansi Gaming platform. Also worked in first-line NOC monitoring.', tags: ['Scheduling', 'Business systems', 'Team delivery'] },
    { company: 'Erisn Africa', role: 'Full Stack Developer', detail: 'Built and contributed to Express and MongoDB reporting workflows, automated email notifications, Laravel accounting functionality, and React and Vue interfaces.', tags: ['APIs', 'Automation', 'Laravel'] },
    { company: 'SARentHub', role: 'Full Stack Developer · Freelance', detail: 'Collaborated on a deployed rental platform. Implemented Haversine-based property searches and scheduled coordinate insertion, and contributed to tenant and landlord interfaces.', tags: ['Geolocation', 'PHP / MySQL', 'Python'] },
];

// Replace these fields with approved quotes and attribution before publishing real testimonials.
export const testimonials = [
    { id: 'client', label: 'Client testimonial', quote: '[Add the client’s approved testimonial here.]', name: '[Client name]', role: '[Role / organisation]', project: '[Project worked on together]' },
    { id: 'colleague', label: 'Team testimonial', quote: '[Add a colleague’s approved testimonial here.]', name: '[Colleague name]', role: '[Role / organisation]', project: '[Project worked on together]' },
];
