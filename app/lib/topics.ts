export const topics = [
  {
    title: "Why Your Next.js App is Slower Than a Legacy SPA",
    description: "The shift to Server-Side Rendering (SSR) in modern frameworks doesn't automatically mean better performance. This post breaks down common hydration bottlenecks, waterfalling API requests in Server Components, and why developers often accidentally build slower apps by misusing Next.js features.",
    tags: ["nextjs", "performance", "react"]
  },
  {
    title: "Stop Using useEffect for Data Fetching",
    description: "Even in 2026, developers are still putting fetch calls directly inside useEffect blocks, leading to race conditions and memory leaks. It’s time to fully embrace tools like React Query or native React Server Components. This article covers the right and wrong ways to handle async state.",
    tags: ["react", "frontend", "architecture"]
  },
  {
    title: "The Hidden Cost of Prisma's N+1 Query Problem",
    description: "Prisma’s developer experience is unmatched, but its abstraction can mask terrible database queries. We'll look at how naive nested includes lead to the N+1 problem, how to identify it using logging, and practical ways to restructure queries for scale.",
    tags: ["prisma", "database", "backend"]
  },
  {
    title: "You Don't Need Redux To Build Complex Apps",
    description: "Global state management used to mean boilerplate-heavy Redux setups, but modern React has shifted. This post explores how far you can get with just Context, React Query for server state, and lightweight tools like Zustand for the client.",
    tags: ["react", "state-management", "frontend"]
  },
  {
    title: "Surviving Your First Developer Interview",
    description: "Technical interviews can be terrifying, especially when you feel like you don't know enough. We cover how to handle a question you don't know the answer to, what interviewers actually care about, and practical ways to practice explaining your code out loud.",
    tags: ["career", "interviews", "junior-dev"]
  },
  {
    title: "WTF is a Next.js Server Action?",
    description: "Server Actions blur the line between backend and frontend, causing both confusion and security risks. We will break down exactly how they work under the hood, when you should use them over traditional API routes, and how to secure them properly.",
    tags: ["nextjs", "backend", "architecture"]
  },
  {
    title: "Microservices Are Overkill for Your Startup",
    description: "Engineering teams often adopt microservices too early to emulate tech giants, leading to deployment nightmares and distributed tracing headaches. Here is a strong case for building a well-structured modular monolith first and extracting services only when scaling demands it.",
    tags: ["architecture", "backend", "system-design"]
  },
  {
    title: "TypeScript Enums Are a Mistake",
    description: "TypeScript enums compile to strange JavaScript closures, bloat your bundle size, and behave weirdly with reverse mapping. This article explains why string union types or plain asynchronous objects (`as const`) provide better type safety and cleaner compiled code.",
    tags: ["typescript", "frontend", "dx"]
  },
  {
    title: "Faking Real-Time Experiences with Optimistic UI",
    description: "End users hate loading spinners. Instead of waiting for the database to confirm a change, optimistic UI updates the interface immediately while resolving the request in the background. We'll cover the pattern using modern React hooks and what to do when the server request fails.",
    tags: ["ux", "frontend", "react"]
  },
  {
    title: "Building a Portfolio That Actually Gets You Hired",
    description: "A weather app and a tic-tac-toe game won't make you stand out anymore. We look at what hiring managers are actually looking for in junior portfolios, how to frame your problem-solving skills, and why one deeply polished project is better than ten superficial ones.",
    tags: ["portfolio", "career", "junior-dev"]
  },
  {
    title: "Storing JWTs in LocalStorage is Ruining Your Security",
    description: "Countless tutorials still advocate for throwing sensitive access tokens into localStorage, leaving apps vulnerable to XSS attacks. This post outlines the proper implementation of HttpOnly cookies, CSRF tokens, and secure session management for modern web apps.",
    tags: ["security", "auth", "backend"]
  },
  {
    title: "Why I Switched from Serverless Back to a VPS",
    description: "Serverless frameworks promise infinite scaling, but they also bring cold starts, vendor lock-in, and unpredictable billing. This is a realistic look at when deploying a simple Node.js Docker container on a $5/month VPS actually provides a better developer experience.",
    tags: ["devops", "infrastructure", "backend"]
  },
  {
    title: "Tailwind CSS is Great, Except When It's Not",
    description: "Tailwind revolutionized utility-first styling, but heavily interactive components quickly turn into unreadable HTML soup. We will discuss strategies for keeping Tailwind clean, using tools like cva for variants, and acknowledging when modular CSS might still be the better choice.",
    tags: ["css", "frontend", "tailwind"]
  },
  {
    title: "React Server Components Will Break Your Mental Model",
    description: "RSCs completely change how React apps are architected. Instead of 'where does this state live', the question is now 'where does this render execute'. This post explores the difficult adjustment period, the trade-offs of shipping zero JS to the client, and common composition mistakes.",
    tags: ["react", "nextjs", "architecture"]
  },
  {
    title: "How to Ask for Help as a Junior Developer",
    description: "Getting stuck is normal, but how you ask for help can make or break your early career. We discuss how to timebox your struggles, the anatomical structure of a great question, and how to learn from seniors without overwhelming them.",
    tags: ["soft-skills", "junior-dev", "learning"]
  },
  {
    title: "Zod is the Missing Piece of Your TypeScript Stack",
    description: "TypeScript only protects you at compile time, leaving your app blind to runtime data payloads. By introducing Zod, you can write a schema once and get both robust validation and inferred TS types. We'll cover schema composition and integrating with API endpoints.",
    tags: ["typescript", "validation", "dx"]
  },
  {
    title: "Your Forms Suck: A Developer's Guide to Better UX",
    description: "Users abandon apps over frustrating forms. We'll look at the differences between inline and submit-time validation, why disabling the submit button is an anti-pattern, and how to effectively manage complex form state without destroying performance.",
    tags: ["ux", "forms", "frontend"]
  },
  {
    title: "The Cult of Clean Code is Ruining Your Productivity",
    description: "Developers often spend hours refactoring for arbitrary 'cleanness' at the expense of shipping features. Sometimes a single 500-line function is easier to read than twelve abstracted files. It's time to prioritize readable, pragmatic code over rigid adherence to DRY principles.",
    tags: ["career", "mindset", "dx"]
  },
  {
    title: "Stop Abstracting Too Early",
    description: "Premature abstraction is the root of all terrible codebases. Developers frequently build complex higher-order components or generic backend classes for use cases that don't exist yet. This post argues for the Rule of Three and learning to tolerate duplication.",
    tags: ["architecture", "mindset", "system-design"]
  },
  {
    title: "The First 90 Days of Your First Dev Job",
    description: "You got the job—now what? Navigating a massive legacy codebase and new team dynamics can induce serious imposter syndrome. Here is a realistic roadmap for onboarding, setting expectations, and finding quick wins without burning out.",
    tags: ["career", "junior-dev", "industry"]
  },
  {
    title: "PostgreSQL Constraints: Your Last Line of Defense",
    description: "Application-level validation fails all the time. Relying solely on your API to enforce data integrity is a recipe for corrupt schemas. We'll explore how using proper database-level CHECK constraints, triggers, and foreign keys saves you from middle-tier bugs.",
    tags: ["database", "backend", "postgresql"]
  },
  {
    title: "Why I Still Use console.log for Debugging",
    description: "Despite complex debuggers and observability platforms, primitive logging still wins in many day-to-day scenarios. This post breaks down how to use console features like table, time, and group to effectively track state without slowing down your workflow.",
    tags: ["debugging", "dx", "javascript"]
  },
  {
    title: "The Death of the 'Full Stack' Developer",
    description: "The gap between modern frontend architecture (React, hydration, build tools) and modern backend engineering (cloud infra, distributed databases) has grown too wide. We discuss why being a true generalist is getting harder and the rise of the specialized 'T-shaped' developer.",
    tags: ["career", "industry", "frontend"]
  },
  {
    title: "Building Resilient Webhooks That Don't Drop Data",
    description: "Third-party APIs will go down, timeout, or send duplicates. If your webhook receiver isn't idempotent or queue-based, you will lose data. Here is a robust approach to handling incoming webhooks securely, acknowledging them quickly, and processing them asynchronously.",
    tags: ["api", "backend", "system-design"]
  },
  {
    title: "Tutorial Hell and How to Escape It",
    description: "Following along with a video tutorial makes you feel productive, but the moment you start a blank project, you freeze. We outline actionable strategies to break free from passive learning and transition into building your own unstructured features.",
    tags: ["learning", "mindset", "junior-dev"]
  },
  {
    title: "Rate Limiting the Right Way",
    description: "A simple counter in memory won't protect your API in a multi-instance deployment. We'll explore implementing distributed rate limiting using Redis, the differences between token bucket and sliding window algorithms, and returning the proper HTTP 429 headers.",
    tags: ["api", "security", "backend"]
  },
  {
    title: "A Practical Guide to React Context (Without the Re-renders)",
    description: "React Context is excellent for dependency injection but terrible for frequently updating state, causing entire sub-trees to render. We'll walk through splitting your context providers, memoizing values properly, and knowing when to switch to an atomic state manager.",
    tags: ["react", "state-management", "performance"]
  },
  {
    title: "Why E2E Testing is Better Than Unit Testing for UI",
    description: "Testing individual React components in JSDOM often leads to brittle, useless tests that break on class name changes but pass when the app is broken. Playwright and Cypress have evolved; testing the actual browser rendering is almost always the better investment.",
    tags: ["testing", "frontend", "qa"]
  },
  {
    title: "The Problem with 'Serverless' Databases",
    description: "Auto-scaling databases promise infinite compute, but the reality involves cold starts, connection pooling nightmares, and massive hidden costs. This post examines real-world trade-offs of using serverless Postgres platforms and managing high-concurrency environments.",
    tags: ["database", "infrastructure", "backend"]
  },
  {
    title: "Code Reviews for Beginners: What to Expect",
    description: "Seeing your code torn apart in a pull request for the first time is brutal. We talk about detaching your ego from your code, how to interpret constructive criticism, and why lots of comments actually mean your seniors care about your growth.",
    tags: ["teamwork", "soft-skills", "learning"]
  },
  {
    title: "Dark Mode is Harder Than You Think",
    description: "Flipping a media query isn't enough. True dark mode requires a sophisticated color palette, contrast accessibility checks, and preventing the dreaded 'flash of unstyled content' (FOUC) during SSR hydration. We'll build a resilient, flicker-free implementation.",
    tags: ["css", "ux", "accessibility"]
  },
  {
    title: "Graceful Degradation: Handling Third-Party API Outages",
    description: "When Stripe or OpenAI goes down, your entire app shouldn't collapse. This article demonstrates how to build resilient systems leveraging circuit breakers, fallback content, and queued retry mechanisms to ensure users can still navigate the app.",
    tags: ["architecture", "backend", "system-design"]
  },
  {
    title: "Why I Stopped Using Prettier",
    description: "Prettier ended the formatting wars, but modern rust-based alternatives like Biome offer formatting and linting in a fraction of the time. We'll cover migrating a large monorepo away from ESLint/Prettier to unified high-speed tooling.",
    tags: ["tooling", "dx", "javascript"]
  },
  {
    title: "The Harsh Reality of Technical Debt",
    description: "Not all technical debt is bad; sometimes it's the leverage needed to ship a product out the door. We'll discuss how to classify 'good' vs 'bad' debt, when to proactively declare bankruptcy on a feature, and how to sell refactoring to product managers.",
    tags: ["career", "architecture", "mindset"]
  },
  {
    title: "You Don't Need to Know Everything to Apply",
    description: "Job descriptions for junior roles often ask for 3+ years of experience and a laundry list of frameworks. This post breaks down which requirements are real, which are wishlists, and how to confidently apply even if you only meet 60% of the criteria.",
    tags: ["career", "junior-dev", "learning"]
  },
  {
    title: "How to Review Code Without Being a Jerk",
    description: "Toxic pull request reviews destroy team morale. We'll explore the etiquette of asynchronous code review, focusing on architectural feedback over nitpicks, using automated linters as the bad cop, and asking questions instead of issuing demands.",
    tags: ["career", "soft-skills", "teamwork"]
  },
  {
    title: "Next.js Image Components: The Good, The Bad, The Expensive",
    description: "The next/image component provides incredible core web vitals out of the box, but improperly configured on-demand image optimization can skyrocket your hosting bill. This post dives into optimizing external images and using custom loaders effectively.",
    tags: ["nextjs", "performance", "frontend"]
  },
  {
    title: "Managing Environment Secrets in a Typescript Monorepo",
    description: "Managing API keys across four different apps in a Turborepo quickly becomes dangerously disorganized. We'll cover environment variable validation with Zod, syncing tools like Doppler, and ensuring secrets never accidentally leak into client bundles.",
    tags: ["tooling", "security", "dx"]
  },
  {
    title: "The False Promise of 'Zero Config' Tooling",
    description: "Tools that 'just work' out of the box are amazing until you need to change a single default behavior. This article examines the breaking point of magical abstractions like Create React App or modern bundlers, and how to escape their constraints cleanly.",
    tags: ["tooling", "dx", "frontend"]
  },
  {
    title: "Demystifying Git: From Panic to Confidence",
    description: "Many beginners are terrified of merge conflicts and accidentally breaking the main branch. This guide provides a grounded, practical look at the only 6 Git commands you actually need every day, and how to untangle yourself when things go wrong.",
    tags: ["git", "learning", "junior-dev"]
  },
  {
    title: "How to Handle Large File Uploads via API",
    description: "Sending a 500MB video directly through your Next.js API route will result in memory crashes and Vercel timeouts. We'll implement a secure process for generating pre-signed S3 URLs, letting the client upload directly to cloud storage, and processing via webhooks.",
    tags: ["backend", "cloud", "api"]
  },
  {
    title: "WebSockets Are Cool, But You Probably Don't Need Them",
    description: "Developers love integrating WebSockets for real-time features, but they introduce stateful infrastructure overhead and connection management nightmares. We'll compare WebSockets against Server-Sent Events (SSE) and basic polling to find the pragmatic solution.",
    tags: ["architecture", "backend", "web"]
  },
  {
    title: "Why You Should Avoid Soft Deletes in the Database",
    description: "Adding an 'is_deleted' flag to every table seems like a smart safety net, but it destroys query performance and corrupts unique constraints. We'll discuss when to use true deletions, archiving to separate tables, and handling cascading relations.",
    tags: ["database", "backend", "architecture"]
  },
  {
    title: "The Myth of the 10x Developer",
    description: "The industry idolizes individual coding prodigies, but the true multiplier effect comes from engineers who improve the tools, documentation, and processes of everyone around them. A deep dive into why communication and mentorship outpace raw typing speed.",
    tags: ["career", "industry", "mindset"]
  },
  {
    title: "Building a Component Library Developers Actually Like",
    description: "Most internal design systems fail because they are too rigid and hard to compose. We will explore the shift toward headless UI primitives like Radix, using Tailwind for styling, and how to expose flexible APIs that handle edge cases.",
    tags: ["frontend", "architecture", "ui"]
  },
  {
    title: "Handling React Errors Like a Pro",
    description: "A single unhandled null property can unmount your entire React tree, leaving users staring at a blank white screen. This post covers implementing robust Error Boundaries, logging errors to Sentry, and providing graceful fallback UIs for partial failures.",
    tags: ["react", "frontend", "qa"]
  },
  {
    title: "Validating API Payloads: Never Trust the Client",
    description: "Frontend form validation is just UX; backend validation is security. We'll examine how attackers bypass UI restrictions and why your REST endpoints must forcefully coerce and validate incoming JSON shapes before they hit your database.",
    tags: ["security", "api", "backend"]
  },
  {
    title: "Stop Guessing: Using OpenTelemetry for Actual Insights",
    description: "You cannot fix what you cannot measure. When a user reports that 'the app is slow', console.log won't help. We'll introduce the basics of distributed tracing, setting up spans, and visualizing where your request time is actually being spent.",
    tags: ["backend", "observability", "dx"]
  }
];