// The offline portfolio. A repo is an exact public repository name under omkar2xt.
// Use url instead for collaborations or a file inside an existing repository.
const PORTFOLIO = [
  {
    title: "CyberShield", demo: "cyber", repo: "cybershield-command-center", category: "Security",
    art: "art/cybershield.svg", label: "Endpoint security",
    summary: "Offline ransomware detection and file recovery, with a live dashboard for incident response.",
    story: "A ransomware alert leaves an operator with two immediate questions. Which files were affected, and can we get them back? I connected our team’s offline detector to a React dashboard over WebSockets. Operators can review alerts, track isolation and confirm that files were restored from versioned backups.",
    impact: "Our prototype passed 86 automated tests. It placed first among 82 teams at Hack Fusion 2K26. In a 100-device benchmark, I reduced the event payload from 429 to 82 bytes.",
    tools: ["Python", "FastAPI", "React", "WebSockets", "PostgreSQL", "Redis"]
  },
  {
    title: "StorePulse AI", demo: "store", repo: "E-CELL-IITBOMBAY", category: "AI & data",
    art: "art/storepulse.svg", label: "Computer vision",
    summary: "A retail traffic tracker and floor plan editor for testing ways to reduce congestion.",
    story: "I used YOLO11 and ByteTrack to measure how long shoppers stay in different areas of a store. When someone briefly crossed a zone boundary, the tracker counted an extra visit. A two-second grace period fixed that. I also built a floor plan editor to compare walking distances before moving shelves.",
    impact: "The project passed 46 automated tests and reached the final of E-Cell IIT Bombay’s Everseen Computer Vision AI Hackathon.",
    tools: ["Python", "OpenCV", "YOLO11", "ByteTrack", "FastAPI", "React"]
  },
  {
    title: "YODHRA", demo: "yodhra", repo: "Hackfusion2.0-APP", category: "Security",
    art: "art/yodhra.svg", label: "Campus security",
    summary: "A phishing checker for campus messages, suspicious web addresses and QR codes.",
    story: "A QR code on a campus notice can hide a lookalike domain. I built a tool that checks the destination without opening it, then explains the warning signs. The app groups related reports so campus staff can spot the same scam reaching different students.",
    impact: "Placed third in the cybersecurity category at Hack Fusion 2.0, KLS VDIT, in October 2026.",
    tools: ["React", "TypeScript", "FastAPI", "Python"]
  },
  {
    title: "DFIR Workbench", repo: "dfir-workbench", category: "Security",
    summary: "Reconstruct an incident from login and file access logs, then export an annotated HTML report.",
    story: "The workbench combines CSV logs into a single UTC timeline. Analysts can review a rule match alongside the original event, check file hashes, attach notes and export the case. It works offline using only the Python standard library.",
    tools: ["Python", "CSV", "HTML"]
  },
  {
    title: "Linux Auditing Toolkit", repo: "linux-privesc-toolkit", category: "Security",
    summary: "Eight local checks for unsafe Linux permissions, services, scheduled tasks and sudo rules.",
    story: "I built this toolkit during my internship at Unified Mentor. The checks run locally and produce reports with evidence, severity and remediation steps. A separate Flask demo serves sample results without running commands on the host.",
    tools: ["Python", "Linux", "Flask", "JSON"]
  },
  {
    title: "Spend It Right", repo: "EnCode-2027", category: "Web & mobile",
    summary: "A planning tool that helps agencies compare creator fees and estimated YouTube views against a campaign budget.",
    story: "Agencies can keep separate client workspaces, import creator quotes, compare different plans and record approvals. After the campaign, they can compare the forecast with actual results.",
    tools: ["JavaScript", "Node.js", "SQLite"]
  },
  {
    title: "MisinfoGuard-Env", repo: "Scaler-Hackthon", category: "AI & data",
    summary: "A simulated social network for comparing ways to slow the spread of misinformation.",
    story: "I entered the Meta PyTorch OpenEnv × Scaler hackathon solo with this reinforcement learning environment. It models how a claim spreads through connected groups and lets researchers test different moderation decisions.",
    tools: ["Python", "OpenEnv", "Docker"]
  },
  {
    title: "GeoSentinel OS", repo: "smart-municipal-tracker-", category: "Web & mobile",
    summary: "Municipal work tracking with GPS attendance, before-and-after photos and supervisor review.",
    story: "Field workers record attendance and submit proof of completed tasks from a mobile app. Supervisors can review locations, compare photos and follow a task across different levels of local government.",
    tools: ["React", "React Native", "FastAPI", "JavaScript", "Python"]
  },
  {
    title: "Pashu-Raksha", repo: "SIH2K26--SIH26128", category: "Web & mobile",
    summary: "A livestock monitoring dashboard that flags changes in behavior for veterinary review.",
    story: "The project compares changes in activity, feeding and movement with an animal’s usual behavior. Farmers and veterinary staff can inspect the reason for an alert through role-specific dashboards.",
    tools: ["JavaScript", "React", "Leaflet", "Recharts"]
  },
  {
    title: "SignalSafe Campus", repo: "HackFusion2.O-CyberSecurity", category: "Security",
    summary: "A campus reporting platform for suspicious messages, payment requests and QR codes.",
    story: "The platform flags possible fraud, gives students a way to report an incident and offers practical next steps for dealing with suspicious messages.",
    tools: ["Python", "Phishing detection"]
  },
  {
    title: "COMPESA Feedback", repo: "FEEDBACK-SYSTEM-COMPESA", category: "Web & mobile",
    summary: "Students review sessions one question at a time. Organizers can filter responses and compare ratings.",
    tools: ["React", "TypeScript", "Supabase", "Recharts"]
  },
  {
    title: "Student Info Portal", repo: "student-info", category: "Web & mobile",
    summary: "A student record lookup backed by PostgreSQL, with a separate administration panel.",
    tools: ["Node.js", "Express", "PostgreSQL", "JavaScript"]
  },
  {
    title: "Tech Team Work Log", repo: "Tech_team", category: "Web & mobile",
    summary: "A shared daily log for recording team members’ work and reviewing previous entries.",
    tools: ["JavaScript", "Firebase", "HTML", "CSS"]
  },
  {
    title: "Image Description", repo: "Image-Description", category: "AI & data",
    summary: "A Python image captioning project that uses BLIP to turn a picture into a text description.",
    tools: ["Python", "PyTorch", "Transformers", "Pillow"]
  },
  {
    title: "JavaScript Practice Lab", repo: "Web-technology-", category: "Practice",
    summary: "Seven interactive exercises covering arithmetic, text transformations and a calculator. Progress stays in the browser.",
    tools: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "LeetCode Solutions", repo: "Leetcode", category: "Practice",
    summary: "My programming practice, grouped by problem and topic, including arrays and strings.",
    tools: ["Python", "Algorithms"]
  },
  {
    title: "Calculator", repo: "Calculator", category: "Practice",
    summary: "A browser calculator I built to practice interface styling and JavaScript event handling.",
    tools: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Portfolio V2", repo: "Portfolio", category: "Web & mobile",
    summary: "My interactive portfolio, with three browser demos, two career views and a searchable GitHub archive.",
    tools: ["JavaScript", "HTML", "CSS", "SVG", "GitHub API"]
  },
  {
    title: "First Portfolio", repo: "Portfilo", category: "Web & mobile",
    summary: "My earlier portfolio, with a café menu, quiz and tic-tac-toe project.",
    tools: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Web Résumé", repo: "resume", category: "Practice",
    summary: "An early exercise in organizing education, skills and project experience with HTML and CSS.",
    tools: ["HTML", "CSS"]
  },
  {
    title: "Gemini CLI", repo: "gemini-cli", category: "Open source", label: "Fork · Google Gemini",
    summary: "My fork of Google’s open-source terminal assistant. The upstream project is maintained by Google and its contributors.",
    tools: ["Open source", "CLI"]
  },
  {
    title: "CogniCode", url: "https://github.com/Rushikesh1408/Kurushektra", category: "AI & data", label: "Team Diamond · Collaboration",
    summary: "A learning platform that asks students to explain, debug and predict changes to their code.",
    impact: "Team Diamond entered CogniCode at Kurukshetra, Pune, in October 2026.",
    tools: ["Python", "Programming education"]
  },
  {
    title: "AcademIQ", category: "Web & mobile", label: "College ERP",
    summary: "Attendance, timetables and leave requests in one college administration system.",
    story: "I designed role-based APIs for attendance, timetables and leave requests. Faculty can export Excel reports to identify students below the attendance threshold. I also added form protection and parameterized database queries.",
    tools: ["Flask", "PostgreSQL", "JavaScript", "Excel"]
  },
  {
    title: "Hotel Menu", category: "Practice", label: "Early work",
    url: "https://github.com/omkar2xt/Portfilo/blob/main/main.js#L35-L112",
    summary: "One of my first Python projects. It takes a café order from a text menu and adds up the bill.",
    tools: ["Python"]
  },
  {
    title: "Quiz App", category: "Practice", label: "Early work",
    url: "https://github.com/omkar2xt/Portfilo/blob/main/main.js#L113-L243",
    summary: "An interactive quiz I built while learning to respond to user choices with JavaScript.",
    tools: ["JavaScript", "HTML", "CSS"]
  },
  {
    title: "Tic-Tac-Toe", category: "Practice", label: "Early work",
    url: "https://github.com/omkar2xt/Portfilo/blob/main/main.js#L244-L270",
    summary: "An early Tkinter prototype with a three-by-three board and a turn indicator for two players.",
    tools: ["Python", "Tkinter"]
  }
];
