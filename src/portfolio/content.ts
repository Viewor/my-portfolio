export const profile = {
    name: 'Vuyolwethu Dlamini',
    shortName: 'Vuyo',
    title: 'Software Developer',
    focus: 'Backend & Integrations',
    availability: 'Immediately',
    workPreference: 'Remote worldwide · Hybrid in South Africa',
    engagement: 'Permanent · Contract · Freelance',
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
    technicalDetails?: { title: string; body: string }[];
    verification?: string;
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
        approach: ["Designed and developed the React website, application form, and PHP backend, then handled hosting and basic SEO.","Sanitised form inputs and added text, numeric, email, and minimum/maximum length validation before email processing.","Configured the form workflow to send submitted details from one company email address to another, with PHP CORS configuration for the frontend integration.","Added a submitting state, disabled repeat clicks while a request was in progress, and implemented rate limiting.","Provided a success-page redirect after submission and user-friendly error messages that advise retrying or contacting the college if a problem persists."],
        outcome: "Completed and deployed an application workflow that sends student details to the college’s email, with input validation, submission feedback, rate limiting, and a contact fallback when delivery fails.",
        flow: ["Validated application form","PHP processing & email","Confirmation or retry guidance"],
        technicalDetails: [{"title":"Validating before sending","body":"Input sanitisation is combined with field-type checks, email validation, and minimum/maximum input limits. Submitted details are processed by the PHP backend for the college’s email workflow."},{"title":"Connecting the form to company email","body":"Two company email addresses are configured for the workflow: one sends the application details and the other receives them. PHP CORS configuration supports the frontend-to-backend connection."},{"title":"Handling the submission lifecycle","body":"The button displays a submitting state and is disabled while the request is pending. A successful application redirects to a confirmation page. A server error tells the student that the application was not sent and offers retry and contact guidance."},{"title":"Limiting repeated submissions","body":"Rate limiting handles repeated requests at the application level, while the disabled submit button prevents additional clicks during a pending request."}],
        screenshots: ['Desktop homepage', 'Student application form', 'Mobile application experience'],
        github: 'https://github.com/Viewor/mzansi-theology', live: 'https://mzansitheologycollege.co.za',
    },
    {
        slug: 'noc-roster', name: 'NOC Roster System', type: 'Operations · Team contribution',
        category: ["Backend","Integrations"],
        summary: "Rotation-based roster generation for a 24/7 NOC team, with session-based integration, compliance alerts, and month-end claim calculations.",
        stack: ['Node.js', 'Express', 'MySQL', 'React', 'WebSocket', 'JWT'],
        context: 'TIC-IT Telecoms',
        problem: 'A Network Operations Centre needed to coordinate shifts, rest periods, overtime, and reporting for round-the-clock operations.',
        approach: ["Focused on backend development and integration, connecting frontend data-fetching hooks and mutation operations to the API.","Used HttpOnly cookies for token-based sessions in the application integration.","Worked on generating rosters for a selected period from administrator-defined rotation cycles, keeping the cycle aligned with existing assignments even when generation starts mid-month.","Contributed to roster checks that notify administrators when configured BCEA-related rules detect a potential violation.","Worked with roster assignments, shift types, weekends, and public holidays to support month-end claim calculations."],
        outcome: "Contributed backend and integration functionality for roster generation, on-shift visibility, potential rule-violation alerts, and month-end shift claims.",
        flow: ["Admin rotation cycle","Period-based roster","Alerts & shift claims"],
        role: "Backend development & frontend integration · Team contribution",
        technicalDetails: [{"title":"Keeping the rotation in step","body":"The key challenge was retaining the current position in an administrator-defined rotation cycle. Generating a new period, including a mid-month period, needed to continue the existing rotation rather than restart at day one."},{"title":"Connecting the interface to the API","body":"Data-fetching hooks and mutation operations connected the frontend to backend workflows. Token-based sessions used HttpOnly cookies."},{"title":"Flagging potential rule violations","body":"During roster creation, the system checks assignments against configured BCEA-related rules and sends a notification when it detects a potential violation."},{"title":"From assignments to month-end claims","body":"The generated roster identifies who is on shift for NOC monitoring. Month-end claims use assigned days and shift types, including weekend and public-holiday assignments, to calculate the applicable amount."}],
        screenshots: ['Monthly roster overview', 'Shift claim and conflict handling', 'Overtime and payment report'],
    },
    {
        slug: 'sarenthub', name: 'SARentHub', type: 'Property · Collaborative freelance project',
        category: ['Backend', 'Full stack'],
        summary: 'Location-based rental discovery connecting tenants and landlords, with property searches within a 50 km radius.',
        stack: ["PHP","MySQL","Python","Redis","JavaScript","TypeScript"],
        role: "Full-stack developer · Collaborative freelance project",
        context: 'SARentHub',
        problem: 'Tenants needed a practical way to find nearby rental properties, particularly in suburban areas.',
        approach: ["Implemented Haversine-based property discovery across SQL queries and application code, using the visitor’s permitted browser location and stored property coordinates.","Used property addresses entered through the admin dashboard to obtain coordinates stored in the database, with scheduled Python tasks supporting coordinate insertion.","Used local storage during development and Redis in production to cache data and reduce repeated server requests.","Provided a general property-listing fallback when coordinates were unavailable, without distance labels that could imply a known location.","Manually checked location-based results with collaborators in different locations, including the distance labels for properties within a 50 km radius."],
        outcome: "Contributed to a deployed rental platform with location-based property discovery, distance labels within 50 km, and general listings when location data is unavailable.",
        flow: ["Browser & property coordinates","Haversine distance calculation","Nearby results or fallback"],
        technicalDetails: [{"title":"Two sets of coordinates","body":"With permission, browser geolocation supplies the visitor’s location. Property addresses entered in the admin dashboard are used to obtain the property coordinates stored in the database. The distance calculation compares those two locations."},{"title":"Distance logic across SQL and application code","body":"Haversine calculations were implemented across database queries and application logic. Nearby properties within a 50 km radius receive distance labels to help tenants compare listings."},{"title":"A fallback without misleading distances","body":"When coordinates are missing, the application shows general property listings without specific kilometre labels rather than presenting an unverified nearby distance."},{"title":"Caching as the application moved to production","body":"The development version used local storage. The production version used Redis caching to reduce repeated server traffic."}],
        verification: "Collaborators in different physical locations manually checked the returned properties and nearby-distance labels. This describes team validation of the location workflow; no automated test coverage or performance figures are claimed.",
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
    {
        slug: 'library-backend-api', name: 'Library Backend API', type: 'Personal project · Public source',
        category: ['Backend'],
        summary: 'A public Express code sample covering authentication, user profiles, and transactional book borrowing with MySQL and Redis.',
        stack: ['Node.js', 'Express', 'MySQL', 'Redis', 'JWT', 'Swagger'],
        role: 'Developer · Personal backend project',
        context: 'Personal project',
        problem: 'Explore how a backend connects account sessions, profile data, and book availability in a small library application.',
        approach: ['Built Express routes for registration, login, token refresh, logout, profiles, a dashboard, and book borrowing.', 'Used signed HttpOnly refresh-token cookies and Redis-backed token records, alongside JWT-protected application routes.', 'Used parameterised MySQL queries and transactions, including a row lock around the book availability check and borrowing update.', 'Included setup instructions, a route summary, and Swagger UI wiring for inspecting the API.'],
        outcome: 'Published a personal backend code sample that employers can inspect. The linked source demonstrates the implementation; it is not presented as a deployed production service.',
        flow: ['Authenticated API request', 'Express + MySQL transaction', 'Borrowing record & response'],
        technicalDetails: [
            { title: 'Session handling', body: 'The authentication controller creates access and refresh tokens. Refresh tokens are returned in signed HttpOnly cookies and checked against token records stored in Redis.' },
            { title: 'Borrowing as a transaction', body: 'The borrowing handler locks the selected book row with SELECT FOR UPDATE, checks available copies, decrements inventory, and creates the borrowing record within one transaction.' },
            { title: 'A small API to inspect', body: 'The server defines account, profile, dashboard, and borrowing routes. The repository includes setup instructions and a route summary, with Swagger UI mounted at /api-docs.' },
        ],
        verification: 'The case study is based on reading the public source. The API has not been executed as part of this portfolio update, and the repository currently has no runnable automated test suite.',
        screenshots: ['API documentation overview', 'Authentication request and response', 'Book borrowing workflow'],
        github: 'https://github.com/Viewor/mini_project_backend',
    },
];
export const skills = [
    { title: 'Backend development', items: ['PHP', 'Laravel', 'Node.js', 'Express', 'REST APIs', 'Authentication / JWT'] },
    { title: 'Data & automation', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Python', 'Cron jobs', 'Redis'] },
    { title: 'Integrations & delivery', items: ['Third-party APIs', 'Email / SMTP', 'WhatsApp', 'Git / GitHub', 'Docker', 'Linux', 'Postman', 'Unit testing'] },
    { title: 'Full-stack collaboration', items: ['JavaScript', 'TypeScript', 'React', 'Vue', 'ShadCN'] },
];
// Dates confirmed by the owner on 19 November 2026.
export const experience = [
    { company: 'TIC-IT Telecoms', role: 'Backend / Software Developer', period: 'December 2025 – Present', detail: 'Contributing to operational and business systems, including NOC roster generation, backend-to-frontend integration with HttpOnly token sessions, ecommerce workflows, WhatsApp quotation requests, and RootArc / Mzansi Gaming. Also worked in first-line NOC monitoring.', tags: ['Backend & integrations', 'Roster generation', 'Business systems'] },
    { company: 'Erisn Africa', role: 'Full Stack Developer', period: 'September 2024 – December 2025', detail: 'Built and contributed to Express and MongoDB reporting workflows, automated email notifications, Laravel accounting functionality, and React and Vue interfaces.', tags: ['APIs', 'Automation', 'Laravel'] },
    { company: 'SARentHub', role: 'Full Stack Developer · Freelance', period: 'August 2025 – December 2025', detail: 'Collaborated on a deployed rental platform. Implemented Haversine-based property discovery across SQL and application logic, coordinate processing, Redis caching, and location fallbacks, while contributing to tenant and landlord interfaces.', tags: ['Geolocation', 'PHP / MySQL', 'Redis'] },
];

export const education = {
    qualification: 'Diploma in ICT (Software Development)',
    institution: 'Mangosuthu University of Technology',
    studyPeriod: '2017 – 2019',
    graduation: 'April 2020',
};

// Replace these fields with approved quotes and attribution before publishing real testimonials.
export const testimonials = [
    { id: 'client', label: 'Client testimonial', quote: '[Add the client’s approved testimonial here.]', name: '[Client name]', role: '[Role / organisation]', project: '[Project worked on together]' },
    { id: 'colleague', label: 'Team testimonial', quote: '[Add a colleague’s approved testimonial here.]', name: '[Colleague name]', role: '[Role / organisation]', project: '[Project worked on together]' },
];
