/**
 * Projects shown in the slider, in order.
 * Leave the array empty to show the "under construction" box instead.
 */
export const projects = [
  {
    title: "SIT Campus Digital Twin",
    image: "img/projects/digital-twin-cover.png",
    summary:
      "A 3D digital twin of SIT's Punggol campus in NVIDIA Omniverse, with real building data, crowds and emergency simulations.",
    year: "2026",
    role: "Group",
    stack: ["NVIDIA Omniverse", "Python", "OpenUSD", "WebRTC"],
    private: "School ITP",
    details: [
      "Built with a team of four members to create a digital twin of the SIT campus as a set of Omniverse Kit extensions. The 3D campus is driven by live data: room occupancy and building readings from the campus's HITS system, and weather from the NEA API. A dashboard shows it all, and the scene can switch between live mode and simulated scenarios such as a building fire with an evacuation. The whole app can also be streamed to a phone browser over WebRTC.",
      "I owned the crowd simulation. I moved every pedestrian onto NVIDIA's animated agents with Mixamo skins, set up the navigation mesh so people walk on paths and zebra crossings instead of grass, and added crowd avoidance and groups that gather near lobbies.",
      "Most of the work was making it run smoothly with a busy campus on screen. I refactored the crowd code into separate modules, recycled agents when they reach a lobby instead of spawning new ones, cut the textures and per-frame logic, and fixed the frame freezes and a crash when switching between the fire simulation and other scenarios.",
      "I also connected the HITS campus data (cleaning it up before it reaches the scene, and letting users choose which fields to show), built the dashboard's occupancy trend graphs with per-building tabs, and added a toggle to show building interiors, including the E2 building interior.",
    ],
  },
  {
    title: "PDFLens",
    image: "img/projects/pdflens-cover.png",
    summary:
      "Ask questions about a lecture PDF and get answers with page citations, or a “not in the document” instead of a guess.",
    year: "2026",
    role: "Individual",
    stack: ["React", "TypeScript", "Flask", "Python", "PostgreSQL", "Claude API", "Ollama", "Docker"],
    code: "https://github.com/izzulhbz/PDFLens",
    details: [
      "PDFLens is a retrieval-augmented generation (RAG) app that runs entirely on users' own machine with Docker Compose. Upload a PDF and it becomes a chat: users get a structured summary first, with charts of any numbers in it, then users can ask questions. Every answer cites its pages, and clicking a citation shows the passage it came from. If the answer isn't in the document, it says so.",
      "Under the hood, PDFs are cleaned, split into chunks and embedded into Postgres with pgvector. Answers come from a local Llama model through Ollama, or from Anthropic's API. A router picks the default model and falls back to the next one if it's down, using a circuit breaker so a failing provider isn't retried on every request.",
      "I treated it as a production app: accounts with sessions, CSRF protection, rate limiting and security headers, Nginx as the only way in, every port bound to localhost, database migrations with Alembic, an evaluation harness that scores answer quality per model, and a GitHub Actions pipeline that tests every push.",
    ],
  },
  {
    title: "BitStock",
    image: "img/projects/bitstock-cover.png",
    summary:
      "An online store and warehouse system for a computer parts shop, from checkout to picking, packing, shipping and returns.",
    year: "2026",
    role: "Individual",
    stack: ["React", "TypeScript", "Django", "Python", "MySQL", "Docker"],
    code: "https://github.com/izzulhbz/BitStock",
    live: "https://bitstock.izzulhbz.com",
    details: [
      "BitStock is the backend and web store for a made-up computer parts shop in Singapore. Customers browse and filter parts by spec, check out, and track their order. Warehouse staff get a console for stock, restocking and suppliers.",
      "The Django backend is split into two modules that only talk through defined contracts. Inventory covers the catalogue, stock levels, receiving goods, suppliers and purchase orders. Orders covers checkout, pick lists, packing, courier booking, notifications, and returns and refunds. Stock is reserved at checkout, and cancelling an order passes its stock straight to any back-ordered customer.",
      "Payments and couriers are simulated, including declined cards and courier outages, so every path can be tested. Each staff role (warehouse, sales, customer service, managers) only sees what it needs. A Postman collection walks through a full order, and GitHub Actions runs the test suite against MySQL and builds the store on every push.",
    ],
  },
  {
    title: "JobWise",
    image: "img/projects/jobwise-cover.png",
    summary:
      "A secure job portal that matches job seekers to listings, explains the skills they're missing, and has a rule-based career helpbot.",
    year: "2026",
    role: "Group",
    stack: ["React", "TypeScript", "Flask", "Python", "PostgreSQL", "Docker", "AWS EC2"],
    private: "Course project",
    details: [
      "Built for a Secure Software Design module. Job seekers get a match percentage for each listing based on their interests, education, skills and certifications, plus a list of what they're missing. Employers post jobs and manage applicants, and admins moderate users and listings. Security was the focus: JWTs in httpOnly cookies, role-based access, CSRF protection, bcrypt, rate limiting and checked file uploads.",
      "I built the job seeker side of the app, frontend and backend: browsing and filtering jobs, the job detail page with the match analysis and missing skills, tracking applications, the profile with resume upload, and the career helpbot. I also set up the deployment, a GitHub Actions workflow that updates the app on an AWS EC2 server with Docker Compose on every push to main.",
    ],
  },
  {
    title: "Seam",
    image: "img/projects/seam-cover.png",
    summary:
      "A steganography tool for embedding messages in a PNG image or a WAV audio file.", 
    year: "2026",
    role: "Group",
    stack: ["Flask", "Python", "HTML", "Pillow"],
    code: "https://github.com/izzulhbz/Seam",
    details: [
      "Built with a team of six for the INF2005 module. Seam hides a signed, encrypted message inside a PNG image or a WAV audio file by rewriting the least significant bits, then checks the file later. Verifying proves who protected it, proves the media hasn't been edited since, and recovers the hidden message. The interface shows each security step as it happens and ends in one of six verdicts, such as Authentic, Tampered or Signature invalid.",
      "A passphrase is stretched with PBKDF2 into separate keys: one decides where the message goes, one encrypts it with AES-256, and one marks the start so the reader knows it's in the right place. The record is signed with ECDSA P-256, and nothing is decrypted until the signature checks out. Nothing in the file says where the message starts; the verifier works it out again from the passphrase.",
      "The tricky part was hashing a file that you then change by hiding data in it. Seam hashes the carrier with the bits it's about to overwrite zeroed out, so the original and the protected file hash the same, while any real edit (brightness, cropping, re-saving) breaks it.",
      "I set up the project and wrote the shared cryptography and its tests, then led a security refactor: a simpler record format that is always encrypted, matching image and audio flows, and scattering audio bits through a keyed Feistel permutation instead of writing them in one block. Scattering them by sorting every sample, as the image route does, would take about 48 seconds for a 30-second stereo clip; the permutation does it in 68 ms.",
    ],
  },
];
