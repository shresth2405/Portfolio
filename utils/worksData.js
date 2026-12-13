export const WORK_CATEGORIES = [
  { id: "all", label: "All Works" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "animated", label: "Animated Websites" },
  { id: "low-level", label: "Low-Level" },
];

const LOW_LEVEL_REGEX = /criu|proof_of_concept|esp-32|dsa|^cpp$|wall--e|upskillcampus/i;
const ANIMATED_REGEX = /technova|portfolio|vibhav|agency|lemon-studio|task1|task2|thiranex/i;

export function classifyRepoCategory(repo) {
  const name = repo.name || "";
  const lang = repo.language || repo.lang || "";

  if (
    LOW_LEVEL_REGEX.test(name) ||
    ["C", "C++", "C#", "Rust", "Assembly", "Java"].includes(lang)
  ) {
    return "low-level";
  }

  if (ANIMATED_REGEX.test(name) || ["HTML", "CSS"].includes(lang)) {
    return "animated";
  }

  return "full-stack";
}

export function getCategoryLabel(category) {
  if (category === "low-level") return "Low-Level";
  if (category === "animated") return "Animated Websites";
  return "Full-Stack";
}

// Verified snapshot from https://github.com/shresth2405
export const GITHUB_WORKS_SNAPSHOT = [
  {
    name: "cpp",
    description: "C++ systems practice, memory-level problem solving, and competitive implementations.",
    language: "C++",
    url: "https://github.com/shresth2405/cpp",
    homepage: null,
    fork: false,
    updatedAt: "2026-10-06T17:00:48Z",
  },
  {
    name: "upskillcampus",
    description: "Core Java engineering modules and object-oriented systems coursework.",
    language: "Java",
    url: "https://github.com/shresth2405/upskillcampus",
    homepage: null,
    fork: false,
    updatedAt: "2026-09-07T15:07:33Z",
  },
  {
    name: "Technova",
    description: "Interactive technical event web experience with dynamic layouts and motion.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Technova",
    homepage: "https://technova-lime.vercel.app",
    fork: false,
    updatedAt: "2026-08-05T18:33:37Z",
  },
  {
    name: "Task2",
    description: "Responsive CSS UI layout and visual styling exercise.",
    language: "CSS",
    url: "https://github.com/shresth2405/Task2",
    homepage: null,
    fork: false,
    updatedAt: "2026-08-05T18:04:42Z",
  },
  {
    name: "thiranex-todo",
    description: "Interactive task management interface with custom CSS styling.",
    language: "CSS",
    url: "https://github.com/shresth2405/thiranex-todo",
    homepage: null,
    fork: false,
    updatedAt: "2026-08-05T17:07:16Z",
  },
  {
    name: "Task1",
    description: "Semantic HTML and responsive web page structure implementation.",
    language: "HTML",
    url: "https://github.com/shresth2405/Task1",
    homepage: null,
    fork: false,
    updatedAt: "2026-08-05T12:11:05Z",
  },
  {
    name: "Contraker",
    description: "Decentralized government tender tracking web application.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Contraker",
    homepage: "https://contracker.vercel.app",
    fork: true,
    updatedAt: "2026-07-02T08:26:27Z",
  },
  {
    name: "assignment-vaymp",
    description: "Full-stack TypeScript web engineering assignment.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/assignment-vaymp",
    homepage: null,
    fork: false,
    updatedAt: "2026-06-17T03:55:08Z",
  },
  {
    name: "Test-Vaymp",
    description: "TypeScript application architecture and automated validation build.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/Test-Vaymp",
    homepage: null,
    fork: false,
    updatedAt: "2026-06-07T11:27:28Z",
  },
  {
    name: "contracker1",
    description: "CivicLedger decentralized tender tracking platform on Polygon.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/contracker1",
    homepage: "https://contracker-six.vercel.app",
    fork: true,
    updatedAt: "2026-06-04T14:24:13Z",
  },
  {
    name: "Lemon-Studio-Assignment",
    description: "Creative studio frontend and animated interaction build.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Lemon-Studio-Assignment",
    homepage: null,
    fork: false,
    updatedAt: "2026-05-23T15:47:18Z",
  },
  {
    name: "Assignment-Connectixx",
    description: "Full-stack TypeScript engineering assignment for Connectixx.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/Assignment-Connectixx",
    homepage: null,
    fork: false,
    updatedAt: "2026-04-22T20:26:23Z",
  },
  {
    name: "Portfolio",
    description: "Batcomputer terminal-styled developer portfolio with GSAP animations.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Portfolio",
    homepage: "https://portfolio-sigma-weld-23.vercel.app",
    fork: false,
    updatedAt: "2026-03-30T21:52:17Z",
  },
  {
    name: "Proof_of_concept",
    description: "Copy-on-Write (COW) physical memory tracking via mmap, fork, and /proc/<pid>/pagemap for CRIU.",
    language: "C",
    url: "https://github.com/shresth2405/Proof_of_concept",
    homepage: null,
    fork: false,
    updatedAt: "2026-03-30T12:14:57Z",
  },
  {
    name: "Criu-hands-on-practice",
    description: "Linux internals lab: ptrace debugger, namespaces, and /proc/<pid>/maps inspection.",
    language: "C",
    url: "https://github.com/shresth2405/Criu-hands-on-practice",
    homepage: null,
    fork: false,
    updatedAt: "2026-03-30T12:11:33Z",
  },
  {
    name: "Vibhav",
    description: "Animated showcase website for Team Vibhav.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Vibhav",
    homepage: "https://vibhav-nine.vercel.app",
    fork: false,
    updatedAt: "2026-03-29T17:59:57Z",
  },
  {
    name: "steel-browser",
    description: "Open Source Browser API for AI Agents & Apps — batteries-included browser sandbox.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/steel-browser",
    homepage: "https://steel.dev",
    fork: true,
    updatedAt: "2025-10-23T13:13:10Z",
  },
  {
    name: "SoilSathi-backend",
    description: "Backend API service powering the SoilSathi platform.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/SoilSathi-backend",
    homepage: null,
    fork: false,
    updatedAt: "2025-09-20T18:40:40Z",
  },
  {
    name: "ESP-32_script",
    description: "Embedded C++ firmware and hardware control scripts for ESP-32 microcontrollers.",
    language: "C++",
    url: "https://github.com/shresth2405/ESP-32_script",
    homepage: null,
    fork: false,
    updatedAt: "2025-09-04T08:35:15Z",
  },
  {
    name: "Agency",
    description: "Animated digital agency showcase website.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Agency",
    homepage: "https://agency-six-umber.vercel.app",
    fork: true,
    updatedAt: "2025-08-23T00:27:45Z",
  },
  {
    name: "layerfore2",
    description: "Web application experiment and layer architecture.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/layerfore2",
    homepage: null,
    fork: true,
    updatedAt: "2025-08-13T19:28:04Z",
  },
  {
    name: "AttendEase",
    description: "Never miss an attendance — student attendance tracking web app.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/AttendEase",
    homepage: null,
    fork: true,
    updatedAt: "2025-07-11T22:03:01Z",
  },
  {
    name: "AttendEase-backend",
    description: "REST API and data layer for the AttendEase platform.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/AttendEase-backend",
    homepage: null,
    fork: false,
    updatedAt: "2025-07-09T19:15:55Z",
  },
  {
    name: "attendance-app",
    description: "TypeScript attendance tracking client and schedule manager.",
    language: "TypeScript",
    url: "https://github.com/shresth2405/attendance-app",
    homepage: null,
    fork: false,
    updatedAt: "2025-06-26T12:21:54Z",
  },
  {
    name: "videotube-frontend",
    description: "Frontend client for the VideoTube video streaming backend.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/videotube-frontend",
    homepage: null,
    fork: false,
    updatedAt: "2025-06-04T07:04:50Z",
  },
  {
    name: "Backend-Project",
    description: "YouTube-like Node.js, Express, and MongoDB streaming backend with JWT and Cloudinary.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Backend-Project",
    homepage: null,
    fork: false,
    updatedAt: "2025-05-15T11:21:22Z",
  },
  {
    name: "ConTracker",
    description: "A project to decentralize government tenders.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/ConTracker",
    homepage: null,
    fork: true,
    updatedAt: "2025-03-18T21:54:42Z",
  },
  {
    name: "Iot-security",
    description: "IoT security monitoring and full-stack web dashboard.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Iot-security",
    homepage: "https://iot-security.vercel.app",
    fork: false,
    updatedAt: "2025-03-07T22:04:48Z",
  },
  {
    name: "Vibhav2k25",
    description: "Official Nimbus 2k25 animated site for Team Vibhav.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/Vibhav2k25",
    homepage: "https://vibhav2k25-pearl.vercel.app",
    fork: true,
    updatedAt: "2025-02-05T20:00:12Z",
  },
  {
    name: "Wall--E",
    description: "Wall-E robotics and control system repository.",
    language: "C#",
    url: "https://github.com/shresth2405/Wall--E",
    homepage: null,
    fork: true,
    updatedAt: "2025-01-17T06:17:08Z",
  },
  {
    name: "VibhavWeb",
    description: "Team Vibhav web frontend build.",
    language: "JavaScript",
    url: "https://github.com/shresth2405/VibhavWeb",
    homepage: null,
    fork: false,
    updatedAt: "2025-01-14T17:00:07Z",
  },
  {
    name: "DSA",
    description: "Learning Data Structures and Algorithms from scratch in C++.",
    language: "C++",
    url: "https://github.com/shresth2405/DSA",
    homepage: null,
    fork: false,
    updatedAt: "2025-01-11T20:05:26Z",
  },
].map((repo) => {
  const category = classifyRepoCategory(repo);
  return {
    ...repo,
    category,
    categoryLabel: getCategoryLabel(category),
  };
});
