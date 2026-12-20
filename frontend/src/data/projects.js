// Edit this file to add, remove, or update projects.
// Each project follows the same shape so the UI never needs to change.

export const projects = [
  {
    id: 'paysplit',
    featured: true,
    title: 'PaySplit',
    category: 'Full-Stack · Fintech',
    badges: ['Full-Stack', 'Fintech'],
    description:
      'A salary-splitting app for Nigerian workers. Salary paid into a personal account number is automatically divided into wallets by user-defined rules, with identity verification, receipts, statements and a full admin area.',
    technologies: ['React', 'Node.js', 'Express', 'Supabase (PostgreSQL)', 'Monnify', 'Dojah KYC', 'Brevo'],
    githubUrl: 'https://github.com/joywuese74-web/Paysplit-for-TalentNation',
    liveUrl: 'https://paysplit-for-talent-nation.vercel.app',
    image: '/projects/paysplit.png',
    status: 'Complete',
    caseStudy: {
      overview:
        'PaySplit lets a user receive salary into a dedicated account number and have it split automatically into wallets, such as savings and bills, according to rules they set.',
      problem:
        'Salary arrives as one lump sum, and people who want to save or budget have to move the money by hand each month.',
      solution:
        'Each user gets a salary account. When money arrives, their rules split it automatically across wallets, and every movement is recorded in a ledger with receipts and statements.',
      role:
        'Built the application end-to-end for the Talent Nation practical, working from a product requirements document (PRD) with 33 functional requirements.',
      keyFeatures: [
        'Sign-up with email verification, plus BVN/NIN and selfie identity checks',
        'Salary account, wallets, beneficiaries and rule-based automatic splits, plus Run Now',
        'Transactions, receipts, statements and email notifications',
        'Admin area for managing users, admins and test salary pay-ins',
        'Profile photo upload, audit log, rate limiting and idempotent payments',
        'Responsive layout that works on phones',
      ],
      challenges:
        'Keeping money correct: the same payment notification must never be applied twice, and every split has to balance exactly.',
      solutions:
        'Used a ledger for every movement, idempotency checks on payments, and 43 automated tests covering the money rules.',
      outcome:
        'A working fintech application covering all 33 functional requirements of the PRD, submitted for the Talent Nation practical.',
      lessons:
        'Learned to work from a written requirements document, trace each requirement to code, and document decisions where the PRD left a choice.',
    },
  },
  {
    id: 'laura',
    featured: true,
    title: "L'AURA",
    category: 'Full-Stack · Marketplace',
    badges: ['Full-Stack', 'Web Development'],
    description:
      "A beauty and wellness marketplace connecting customers with professional service providers — supporting multi-skill provider profiles, service discovery, and booking.",
    technologies: ['React', 'Vite', 'Tailwind CSS', 'FastAPI (Python)', 'SQLite', 'Paystack', 'Brevo'],
    githubUrl: 'https://github.com/joywuese74-web/The-L-aura',
    liveUrl: 'https://joywuese74-web.github.io/The-L-aura/',
    image: '/projects/Laura.png', // e.g. '/projects/laura-cover.png'
    status: 'Live',
    caseStudy: {
      overview:
        "L'AURA is a marketplace built to connect customers with beauty and wellness professionals in one place — profiles, service listings, and bookings brought together in a single product.",
      problem:
        'Finding and booking a trustworthy beauty or wellness provider is fragmented — most providers rely on word of mouth or social media DMs, with no structured way to showcase services or manage bookings.',
      solution:
        'L\'AURA gives service providers a structured profile where they can list multiple skills and services, and gives customers a way to discover, compare, and book providers directly.',
      role:
        'Designed and built the application end-to-end, including the provider onboarding flow, multi-skill profile system, and the customer-facing discovery and booking experience.',
      keyFeatures: [
        'Provider onboarding with support for multiple skills/services per provider',
        'Service-provider profiles with structured listings',
        'Service discovery for customers',
        'Booking functionality',
        'Responsive interface across devices',
      ],
      challenges:
        'Modeling a data structure that cleanly supports a provider offering many different services, each with its own details, while keeping the onboarding flow simple rather than overwhelming.',
      solutions:
        'Built a flexible schema that treats each service as its own record linked to a provider, so the UI can render one profile with many services without special-casing single-service providers.',
      outcome:
        'A working marketplace platform demonstrating full-stack product thinking — from data modeling through to a usable booking flow.',
      lessons:
        'Reinforced the value of designing data models around real-world flexibility (one provider, many services) before writing UI code.',
    },
  },
  {
    id: 'jtech',
    featured: true,
    title: 'JTech Landing Page',
    category: 'Front-End · E-commerce',
    badges: ['Front-End', 'Responsive'],
    description:
      'A multi-page, fully responsive website for JTech, a demo online shop selling tech gadgets, with a working shopping cart, form validation and a mobile-friendly layout.',
    technologies: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript'],
    githubUrl: 'https://github.com/joywuese74-web/saiket-fullstack-internship/tree/main/Task2_Landing_Page',
    liveUrl: 'https://saiket-fullstack-internship.vercel.app/task2/index.html',
    image: '/projects/jtech.png',
    imageFit: 'contain', // show the whole screenshot instead of cropping it
    imageBg: '#f8fbff',
    status: 'Complete',
    caseStudy: {
      overview:
        'JTech is a demo online shop for tech gadgets, built as Task 2 of the SaiKet Systems Full Stack Development internship. It has four pages: Home, Products, Why JTech and Contact.',
      problem:
        'An online shop has to let visitors browse products, collect what they want and contact the shop, and it has to work equally well on a laptop, a tablet and a phone.',
      solution:
        'Built the pages with HTML, CSS and Bootstrap 5, and added vanilla JavaScript for a slide-out shopping cart and form validation. The Bootstrap grid shows 3 products per row on laptops, 2 on tablets and 1 on phones.',
      role:
        'Designed and built the whole site: page layouts, responsive styling and all the JavaScript behaviour.',
      keyFeatures: [
        'Add to Cart with a counter animation and a pop-up naming the product',
        'Slide-out cart panel with quantities, remove, clear and an estimated total',
        'Cart saved in localStorage, so it stays the same across pages and visits',
        'Newsletter and contact form validation with clear error and success messages',
        'Responsive Bootstrap grid and a collapsible navbar that keeps the cart visible',
      ],
      challenges:
        'Keeping the cart the same on every page and after a refresh, with no server to store it.',
      solutions:
        'Saved the cart items as JSON in localStorage and rebuilt the cart panel from that saved data whenever a page loads.',
      outcome:
        'A working multi-page demo shop, deployed on Vercel together with the other internship projects.',
      lessons:
        'Practised DOM manipulation, browser storage, form validation and responsive layout with Bootstrap.',
    },
  },
  {
    id: 'ascii-art-web',
    featured: true,
    title: 'ASCII Art Web',
    category: 'Go · Web Application',
    badges: ['Go', 'Backend'],
    description:
      'A Go-based web application that converts user text into ASCII art using banner file parsing.',
    technologies: ['Go', 'HTML/CSS', 'Banner file parsing'],
    githubUrl: 'https://github.com/joywuese74-web/ascii-art-web',
    liveUrl: '',
    image: '/projects/ascii-art-web.png',
    status: 'Complete',
    caseStudy: {
      overview:
        'ASCII Art Web takes plain text input and renders it as ASCII art in the browser, using predefined banner styles parsed from text files.',
      problem:
        'Converting text into stylized ASCII art requires correctly mapping each character to its multi-line banner representation and reassembling lines in the right order — easy to get subtly wrong.',
      solution:
        'A Go backend parses banner files into a character map at startup, then processes each line of user input character-by-character, building the output row by row.',
      role:
        'Built the full application — banner parsing logic, input validation, character-to-art mapping, and the web handler serving the interface.',
      keyFeatures: [
        'Multiple banner/font styles to choose from',
        'Line-by-line text-to-ASCII conversion',
        'Input validation for unsupported characters',
        'Web interface for entering text and viewing output',
      ],
      challenges:
        'Correctly handling runes rather than bytes so multi-line banner characters align properly, and validating input without silently dropping unsupported characters.',
      solutions:
        'Processed input as runes throughout, and added explicit validation with clear error handling before any rendering happens.',
      outcome:
        'A functioning web tool that reliably converts text to ASCII art across the supported banner styles.',
      lessons:
        'Deepened understanding of string/rune handling in Go and how to structure a small but correct text-processing pipeline.',
    },
  },
]
