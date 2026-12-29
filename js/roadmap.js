// The roadmap itself. Days marked "added" were not in the original document.
const ROADMAP = [
 {
  "n": 1,
  "title": "Backend-first foundation",
  "dates": "30 December–11 January",
  "days": [
   {
    "d": "2026-12-30",
    "title": "HTTP and client-server fundamentals",
    "topics": [
     "client, server and request-response cycle",
     "HTTP methods: GET, POST, PUT, PATCH, DELETE",
     "status-code families: 2xx, 3xx, 4xx, 5xx",
     "headers, body, query string and path parameters"
    ],
    "task": "Draw a request flow and send sample requests in Postman.",
    "recall": "Explain what happens when a React page calls an API."
   },
   {
    "d": "2026-12-31",
    "title": "Node.js backend refresher",
    "topics": [
     "Node.js runtime and event loop at a high level",
     "CommonJS vs ES modules",
     "npm, package.json and scripts",
     "environment variables and process.env"
    ],
    "task": "Create a clean Node project with dev/start scripts and a .env.example.",
    "recall": "Recall Node vs browser JavaScript and why secrets belong in environment variables."
   },
   {
    "d": "2027-01-01",
    "title": "Express 5 application structure",
    "topics": [
     "create an Express app",
     "app.listen and configuration",
     "routes and route modules",
     "controllers and separation of concerns"
    ],
    "task": "Create /health and /api/v1 routes in a small project.",
    "recall": "Trace request → route → controller → response."
   },
   {
    "d": "2027-01-02",
    "title": "Routing and request data",
    "topics": [
     "route parameters",
     "query parameters",
     "JSON request body",
     "request validation and response shape"
    ],
    "task": "Build GET /employees, GET /employees/:id and POST /employees.",
    "recall": "Compare params, query and body using examples."
   },
   {
    "d": "2027-01-03",
    "title": "Middleware chapter",
    "topics": [
     "what middleware is and next()",
     "built-in middleware: express.json and express.urlencoded",
     "custom logging middleware",
     "route-level middleware and middleware order"
    ],
    "task": "Write a request logger and a validation middleware.",
    "recall": "Explain why middleware order matters."
   },
   {
    "d": "2027-01-04",
    "title": "REST API design",
    "topics": [
     "resource naming and plural routes",
     "CRUD mapping to HTTP methods",
     "consistent JSON response structure",
     "status codes and error responses"
    ],
    "task": "Design a small employee REST API with at least five endpoints.",
    "recall": "Review REST conventions and correct status codes."
   },
   {
    "d": "2027-01-05",
    "title": "Controllers and service layer",
    "topics": [
     "thin controllers",
     "business logic in services",
     "reusable utility functions",
     "async route handlers"
    ],
    "task": "Move employee CRUD logic into controller/service modules.",
    "recall": "Explain the responsibility of each folder."
   },
   {
    "d": "2027-01-06",
    "title": "Error handling",
    "topics": [
     "try/catch and rejected promises",
     "central error middleware",
     "404 handling",
     "safe error messages vs internal logs"
    ],
    "task": "Add not-found and centralized error handling.",
    "recall": "Trigger and inspect 400, 404 and 500 responses."
   },
   {
    "d": "2027-01-07",
    "title": "Input validation",
    "topics": [
     "required and optional fields",
     "type, length and format checks",
     "express-validator or Zod basics",
     "validation error response design"
    ],
    "task": "Validate employee create/update payloads.",
    "recall": "Test invalid, missing and malformed values."
   },
   {
    "d": "2027-01-08",
    "title": "API testing with Postman",
    "topics": [
     "collections and folders",
     "environment variables",
     "path/query/body testing",
     "saving example responses"
    ],
    "task": "Create a Postman collection for your CRUD endpoints.",
    "recall": "Run the collection without manually rebuilding requests."
   },
   {
    "d": "2027-01-09",
    "title": "Git and GitHub backend workflow",
    "topics": [
     "init, status, add, commit and push",
     "branch and merge basics",
     ".gitignore and .env safety",
     "README with setup instructions"
    ],
    "task": "Push the practice API to GitHub with a clear README.",
    "recall": "Explain your commit history and never commit secrets."
   },
   {
    "d": "2027-01-10",
    "title": "Backend mini-project day",
    "topics": [
     "review project requirements",
     "connect routes/controllers/services",
     "complete CRUD flow",
     "manual API regression"
    ],
    "task": "Finish an Employee API with validation and error handling.",
    "recall": "Demonstrate every endpoint and explain its flow."
   },
   {
    "d": "2027-01-11",
    "title": "Phase checkpoint and recap",
    "topics": [
     "HTTP and Express recap",
     "middleware and error handling recap",
     "REST design review",
     "identify gaps for post-exam study"
    ],
    "task": "Record a 3–5 minute explanation of your API or write a project walkthrough.",
    "recall": "Make a list of three strong areas and three weak areas."
   }
  ]
 },
 {
  "n": 2,
  "title": "Exam-period micro revision",
  "dates": "12–30 January",
  "days": [
   {
    "d": "2027-01-12",
    "title": "Postman quick challenge",
    "topics": [
     "Open your saved collection; send one GET and one POST request; inspect status, headers and JSON response."
    ],
    "task": "Tool: Postman. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-13",
    "title": "HTTP status-code flash round",
    "topics": [
     "Use a flashcard app or paper cards: match 200, 201, 400, 401, 403, 404, 409 and 500 to situations."
    ],
    "task": "Tool: Anki / Quizlet. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-14",
    "title": "Express request-flow sketch",
    "topics": [
     "Draw client → middleware → route → controller → service → response in Excalidraw."
    ],
    "task": "Tool: Excalidraw. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-15",
    "title": "Middleware detective",
    "topics": [
     "Read one small Express middleware example and predict whether next() runs; explain the order."
    ],
    "task": "Tool: Express docs / paper. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-16",
    "title": "REST API design game",
    "topics": [
     "Invent routes for books or football players and choose the correct HTTP method for each."
    ],
    "task": "Tool: Excalidraw / notes. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-17",
    "title": "JSON practice",
    "topics": [
     "Create a small JSON employee object; identify strings, numbers, booleans, arrays and nested objects."
    ],
    "task": "Tool: JSON Crack. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-18",
    "title": "Git command memory sprint",
    "topics": [
     "Practise recalling status, add, commit, log, branch, switch, pull and push. No repository changes required."
    ],
    "task": "Tool: Learn Git Branching. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-19",
    "title": "Validation spot-the-error",
    "topics": [
     "Look at a sample payload and list missing/invalid fields and the appropriate response."
    ],
    "task": "Tool: Postman. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-20",
    "title": "Status-code quiz",
    "topics": [
     "Do a 5-minute HTTP status quiz; review only the mistakes."
    ],
    "task": "Tool: Quizlet / flashcards. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-21",
    "title": "API response reading",
    "topics": [
     "Open a previous Postman response and identify status, data, message and error fields."
    ],
    "task": "Tool: Postman. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-22",
    "title": "Node/npm recall",
    "topics": [
     "Explain package.json, scripts, dependencies, devDependencies and environment variables from memory."
    ],
    "task": "Tool: One-page notes. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-23",
    "title": "Controller vs service",
    "topics": [
     "Take a tiny endpoint and label which lines belong in the controller and which belong in a service."
    ],
    "task": "Tool: Excalidraw. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-24",
    "title": "Error-handling mini puzzle",
    "topics": [
     "Predict what happens for a missing ID, invalid ID and unexpected server error."
    ],
    "task": "Tool: Notes / Postman. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-25",
    "title": "Express route puzzle",
    "topics": [
     "Write three route patterns from memory and explain params vs query string."
    ],
    "task": "Tool: CodePen / StackBlitz. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-26",
    "title": "MongoDB vs MySQL card sort",
    "topics": [
     "Sort examples into document data vs relational data and explain why."
    ],
    "task": "Tool: Anki / paper cards. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-27",
    "title": "SQL mini challenge",
    "topics": [
     "Practise SELECT, WHERE, ORDER BY and LIMIT with a tiny sample dataset."
    ],
    "task": "Tool: SQLBolt. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-28",
    "title": "MongoDB query playground",
    "topics": [
     "Try one find() filter and one sort/limit operation on sample documents."
    ],
    "task": "Tool: MongoDB Playground. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-29",
    "title": "API architecture recap",
    "topics": [
     "Rebuild the request lifecycle diagram without looking at notes."
    ],
    "task": "Tool: Excalidraw. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   },
   {
    "d": "2027-01-30",
    "title": "Celebrate and reset",
    "topics": [
     "Choose your three most confusing concepts; write one question for each. Then stop and focus on exams."
    ],
    "task": "Tool: Notes / voice memo. Keep this to a tiny experiment, not a new lesson.",
    "recall": "Recall one idea from the previous backend chapter and write one sentence about it."
   }
  ]
 },
 {
  "n": 3,
  "title": "Backend depth: authentication, security and databases",
  "dates": "31 January–13 February",
  "days": [
   {
    "d": "2027-01-31",
    "title": "Authentication foundations",
    "topics": [
     "authentication vs authorization",
     "registration and login lifecycle",
     "password hashing with bcrypt",
     "never store plain-text passwords"
    ],
    "task": "Implement registration with hashed passwords.",
    "recall": "Explain the complete registration flow."
   },
   {
    "d": "2027-02-01",
    "title": "Login and session concepts",
    "topics": [
     "verify password hash",
     "session vs token authentication",
     "JWT parts: header, payload, signature",
     "token expiry and secret management"
    ],
    "task": "Implement login and issue a short-lived JWT.",
    "recall": "Explain what must never be stored in a JWT payload."
   },
   {
    "d": "2027-02-02",
    "title": "JWT protected routes",
    "topics": [
     "Authorization header and Bearer token",
     "token verification middleware",
     "missing/invalid/expired token handling",
     "attach authenticated user to req"
    ],
    "task": "Protect a profile endpoint with middleware.",
    "recall": "Test valid, invalid and expired tokens."
   },
   {
    "d": "2027-02-03",
    "title": "Authorization and roles",
    "topics": [
     "role-based access control",
     "resource ownership checks",
     "admin vs employee permissions",
     "403 vs 401"
    ],
    "task": "Add admin-only and owner-only endpoints.",
    "recall": "Explain authentication vs authorization with examples."
   },
   {
    "d": "2027-02-04",
    "title": "Security essentials",
    "topics": [
     "CORS and allowed origins",
     "Helmet/security headers",
     "rate limiting",
     "input sanitization and safe errors"
    ],
    "task": "Add basic security middleware to your API.",
    "recall": "List common API security mistakes."
   },
   {
    "d": "2027-02-05",
    "title": "File uploads and API reliability",
    "topics": [
     "multipart/form-data",
     "Multer storage and file filters",
     "size limits and safe filenames",
     "upload error handling"
    ],
    "task": "Build a small image/document upload endpoint with limits.",
    "recall": "Explain why uploaded files need validation."
   },
   {
    "d": "2027-02-06",
    "title": "MongoDB foundations",
    "topics": [
     "database, collection and document",
     "BSON and JSON relationship",
     "mongosh connection and database selection",
     "insertOne, find and findOne"
    ],
    "task": "Create a small database and practise CRUD in mongosh.",
    "recall": "Explain collection vs table."
   },
   {
    "d": "2027-02-07",
    "title": "MongoDB querying",
    "topics": [
     "comparison operators",
     "logical operators",
     "projection",
     "sort, skip and limit"
    ],
    "task": "Write filters for employee status, salary and department.",
    "recall": "Solve five query examples without copying."
   },
   {
    "d": "2027-02-08",
    "title": "Mongoose models",
    "topics": [
     "connect Express to MongoDB",
     "schema and model",
     "field types and defaults",
     "required, unique and custom validation"
    ],
    "task": "Create Employee and Department schemas.",
    "recall": "Explain schema vs document."
   },
   {
    "d": "2027-02-09",
    "title": "MongoDB relationships",
    "topics": [
     "embedding vs referencing",
     "ObjectId references",
     "populate",
     "one-to-many modelling"
    ],
    "task": "Connect employees to departments and populate department details.",
    "recall": "Explain when to embed and when to reference."
   },
   {
    "d": "2027-02-10",
    "title": "MySQL foundations",
    "topics": [
     "database, table, row and column",
     "data types",
     "primary and foreign keys",
     "constraints and NULL"
    ],
    "task": "Design employees and departments tables.",
    "recall": "Explain primary key vs foreign key."
   },
   {
    "d": "2027-02-11",
    "title": "SQL query practice",
    "topics": [
     "SELECT and WHERE",
     "ORDER BY and LIMIT",
     "INSERT, UPDATE and DELETE",
     "aggregate functions"
    ],
    "task": "Write at least 10 employee queries in MySQL.",
    "recall": "Redo the three queries you found hardest."
   },
   {
    "d": "2027-02-12",
    "title": "Database checkpoint",
    "topics": [
     "MongoDB vs MySQL use cases",
     "indexes and query performance basics",
     "transactions concept",
     "choose the right data model"
    ],
    "task": "Write a short decision note: which project feature belongs in which database and why.",
    "recall": "Explain your database choices aloud."
   },
   {
    "d": "2027-02-13",
    "title": "Buffer day: staying logged in safely",
    "topics": [
     "catch up on unfinished backend days",
     "httpOnly, Secure and SameSite cookies",
     "access token and refresh token pattern",
     "logout and token revocation"
    ],
    "task": "Finish one incomplete backend exercise, then add a logout endpoint or sketch a refresh-token flow.",
    "recall": "Explain where you would keep a token in a browser app and why.",
    "added": 1
   }
  ]
 },
 {
  "n": 4,
  "title": "React + TypeScript",
  "dates": "14–27 February",
  "days": [
   {
    "d": "2027-02-14",
    "title": "React mental model refresh",
    "topics": [
     "components and JSX",
     "props and one-way data flow",
     "state and re-rendering",
     "component composition"
    ],
    "task": "Build a small employee card/list UI.",
    "recall": "Explain props vs state."
   },
   {
    "d": "2027-02-15",
    "title": "Events and rendering",
    "topics": [
     "event handlers",
     "conditional rendering",
     "rendering lists",
     "stable keys"
    ],
    "task": "Build searchable employee list with empty state.",
    "recall": "Explain why list keys matter."
   },
   {
    "d": "2027-02-16",
    "title": "State and effects",
    "topics": [
     "useState patterns",
     "useEffect lifecycle mental model",
     "dependency arrays",
     "cleanup functions"
    ],
    "task": "Fetch sample data and handle loading/error states.",
    "recall": "Explain common useEffect mistakes."
   },
   {
    "d": "2027-02-17",
    "title": "Forms and validation",
    "topics": [
     "controlled inputs",
     "form submission",
     "field-level errors",
     "reusable form components"
    ],
    "task": "Build an employee create/edit form.",
    "recall": "Test invalid and valid form cases."
   },
   {
    "d": "2027-02-18",
    "title": "React hooks toolkit",
    "topics": [
     "useRef",
     "useMemo",
     "useCallback",
     "when not to use memoization"
    ],
    "task": "Use useRef for focus and memoization only where useful.",
    "recall": "Explain the problem each hook solves."
   },
   {
    "d": "2027-02-19",
    "title": "Context and custom hooks",
    "topics": [
     "Context API",
     "provider pattern",
     "custom hook rules",
     "extract reusable data-fetching logic"
    ],
    "task": "Create an AuthContext or useEmployees hook.",
    "recall": "Explain when Context is suitable."
   },
   {
    "d": "2027-02-20",
    "title": "TypeScript fundamentals",
    "topics": [
     "type annotations",
     "primitive and union types",
     "arrays and object types",
     "type inference and any/unknown"
    ],
    "task": "Type your employee data and utility functions.",
    "recall": "Replace avoidable any types."
   },
   {
    "d": "2027-02-21",
    "title": "Interfaces and advanced types",
    "topics": [
     "interface vs type",
     "optional and readonly properties",
     "literal types",
     "intersection and narrowing"
    ],
    "task": "Create typed props for reusable components.",
    "recall": "Explain union narrowing."
   },
   {
    "d": "2027-02-22",
    "title": "TypeScript functions",
    "topics": [
     "parameter and return types",
     "optional/default parameters",
     "function types",
     "generics introduction"
    ],
    "task": "Write generic table/list helper examples.",
    "recall": "Explain a generic using a real component example."
   },
   {
    "d": "2027-02-23",
    "title": "React with TypeScript",
    "topics": [
     "typing props",
     "typing events",
     "typing useState",
     "typing refs and children"
    ],
    "task": "Convert your employee UI to React + TypeScript.",
    "recall": "Review compiler errors and what they taught you."
   },
   {
    "d": "2027-02-24",
    "title": "API layer and state patterns",
    "topics": [
     "typed API response",
     "central API client",
     "loading/error/data states",
     "basic caching/state trade-offs"
    ],
    "task": "Create a typed employee API service.",
    "recall": "Explain how API data travels to components."
   },
   {
    "d": "2027-02-25",
    "title": "React performance and architecture",
    "topics": [
     "component boundaries",
     "lifting state",
     "memoization trade-offs",
     "folder organisation"
    ],
    "task": "Refactor the UI into feature-based components.",
    "recall": "Identify one unnecessary re-render and why."
   },
   {
    "d": "2027-02-26",
    "title": "React checkpoint",
    "topics": [
     "review hooks",
     "review forms and API calls",
     "review TypeScript",
     "review component architecture"
    ],
    "task": "Build a small typed CRUD frontend using a mock API.",
    "recall": "Explain the app without reading the source line by line."
   },
   {
    "d": "2027-02-27",
    "title": "Buffer day: testing React components",
    "topics": [
     "catch up on unfinished React days",
     "what a component test should check",
     "Testing Library queries by role and label",
     "error boundaries"
    ],
    "task": "Write two tests for your employee form: one valid submit and one validation error.",
    "recall": "Explain why tests should look for what the user sees, not internal state.",
    "added": 1
   }
  ]
 },
 {
  "n": 5,
  "title": "Next.js",
  "dates": "28 February–13 March",
  "days": [
   {
    "d": "2027-02-28",
    "title": "Next.js overview and setup",
    "topics": [
     "React vs Next.js",
     "create project with TypeScript",
     "App Router structure",
     "development scripts"
    ],
    "task": "Create a clean Next.js app and inspect its folders.",
    "recall": "Explain what Next.js adds."
   },
   {
    "d": "2027-03-01",
    "title": "Pages and layouts",
    "topics": [
     "page.tsx",
     "layout.tsx",
     "nested routes",
     "shared UI"
    ],
    "task": "Create dashboard, employees and projects pages.",
    "recall": "Trace the route from URL to page file."
   },
   {
    "d": "2027-03-02",
    "title": "Navigation and dynamic routes",
    "topics": [
     "Link component",
     "useRouter basics",
     "dynamic segments",
     "route params and not-found"
    ],
    "task": "Create /employees/[id] details page.",
    "recall": "Explain dynamic routing."
   },
   {
    "d": "2027-03-03",
    "title": "Server and Client Components",
    "topics": [
     "default Server Component",
     "Client Component use cases",
     "use client boundary",
     "serializable props"
    ],
    "task": "Build one server-rendered page and one interactive client component.",
    "recall": "Choose server or client for five examples."
   },
   {
    "d": "2027-03-04",
    "title": "Data fetching",
    "topics": [
     "fetch in Server Components",
     "async components",
     "loading and error UI",
     "cache/revalidation concepts"
    ],
    "task": "Fetch a public or local API and show loading/error states.",
    "recall": "Explain where the fetch runs."
   },
   {
    "d": "2027-03-05",
    "title": "Forms and mutations",
    "topics": [
     "form submission options",
     "Server Actions overview",
     "Route Handler overview",
     "validation and user feedback"
    ],
    "task": "Build a simple create/update flow using a Route Handler or your Express API.",
    "recall": "Compare Route Handler and Express endpoint."
   },
   {
    "d": "2027-03-06",
    "title": "Metadata and SEO",
    "topics": [
     "metadata export",
     "dynamic metadata",
     "title and description",
     "image optimisation basics"
    ],
    "task": "Add metadata to key pages and inspect browser tabs.",
    "recall": "Explain why metadata matters."
   },
   {
    "d": "2027-03-07",
    "title": "Next.js authentication integration",
    "topics": [
     "protecting routes conceptually",
     "server-side session/token checks",
     "client auth state limitations",
     "secure cookie basics"
    ],
    "task": "Plan and prototype protected dashboard access.",
    "recall": "Explain why hiding a button is not authorization."
   },
   {
    "d": "2027-03-08",
    "title": "Next.js with Express backend",
    "topics": [
     "base URL environment variables",
     "server-side vs browser-side requests",
     "CORS implications",
     "consistent API error handling"
    ],
    "task": "Connect one Next.js page to your Express API.",
    "recall": "Trace request from browser/server to Express."
   },
   {
    "d": "2027-03-09",
    "title": "Next.js project structure",
    "topics": [
     "feature-based folders",
     "shared components",
     "loading/error boundaries",
     "environment separation"
    ],
    "task": "Refactor your Next.js practice app.",
    "recall": "Explain the structure to another developer."
   },
   {
    "d": "2027-03-10",
    "title": "Next.js deployment basics",
    "topics": [
     "production build",
     "environment variables",
     "deployment platform concepts",
     "logs and runtime errors"
    ],
    "task": "Create a production build locally and fix build errors.",
    "recall": "List what changes between development and production."
   },
   {
    "d": "2027-03-11",
    "title": "Next.js checkpoint",
    "topics": [
     "routing and layouts",
     "server/client components",
     "data fetching",
     "API integration"
    ],
    "task": "Build a small dashboard with dynamic details and API data.",
    "recall": "Give a short explanation of rendering choices."
   },
   {
    "d": "2027-03-12",
    "title": "Interview and revision day",
    "topics": [
     "React vs Next.js",
     "App Router concepts",
     "TypeScript in components",
     "data fetching and auth"
    ],
    "task": "Answer 10 questions aloud and note weak areas.",
    "recall": "Revise only weak areas."
   },
   {
    "d": "2027-03-13",
    "title": "Buffer day: Next.js catch-up and caching",
    "topics": [
     "catch up on unfinished Next.js days",
     "static vs dynamic rendering",
     "time-based and on-demand revalidation",
     "streaming with Suspense"
    ],
    "task": "Take one page and make it refresh its data after a mutation without a full reload.",
    "recall": "For each page of your dashboard, say whether it should be static or dynamic.",
    "added": 1
   }
  ]
 },
 {
  "n": 6,
  "title": "Database depth and backend integration",
  "dates": "14–27 March",
  "days": [
   {
    "d": "2027-03-14",
    "title": "SQL relationships and joins",
    "topics": [
     "one-to-one, one-to-many, many-to-many",
     "INNER JOIN",
     "LEFT JOIN",
     "aliases and join conditions"
    ],
    "task": "Query employees with department names.",
    "recall": "Draw the relationship diagram."
   },
   {
    "d": "2027-03-15",
    "title": "SQL schema quality",
    "topics": [
     "normalisation basics",
     "unique and check constraints",
     "foreign-key actions",
     "date and decimal types"
    ],
    "task": "Improve your employee schema and add constraints.",
    "recall": "Explain why duplicated data causes problems."
   },
   {
    "d": "2027-03-16",
    "title": "SQL transactions and indexes",
    "topics": [
     "ACID at a high level",
     "BEGIN/COMMIT/ROLLBACK",
     "index purpose and trade-offs",
     "EXPLAIN basics"
    ],
    "task": "Practise a transaction and inspect a simple query plan.",
    "recall": "Explain why indexes are not free."
   },
   {
    "d": "2027-03-17",
    "title": "Node MySQL integration",
    "topics": [
     "connection pool",
     "parameterised queries",
     "async query flow",
     "safe error handling"
    ],
    "task": "Build Express endpoints using parameterised SQL.",
    "recall": "Explain SQL injection prevention."
   },
   {
    "d": "2027-03-18",
    "title": "MongoDB deeper queries",
    "topics": [
     "update operators",
     "array queries",
     "projection and sorting",
     "aggregation pipeline stages"
    ],
    "task": "Write a small aggregation for project/task summaries.",
    "recall": "Explain match, group and project."
   },
   {
    "d": "2027-03-19",
    "title": "MongoDB indexes and performance",
    "topics": [
     "single-field and compound indexes",
     "unique indexes",
     "explain basics",
     "pagination patterns"
    ],
    "task": "Add an index for a common filter and compare query plans.",
    "recall": "Explain index selection."
   },
   {
    "d": "2027-03-20",
    "title": "Mongoose production patterns",
    "topics": [
     "schema validation",
     "middleware/hooks overview",
     "populate trade-offs",
     "lean queries"
    ],
    "task": "Refactor models and service methods.",
    "recall": "Explain populate vs separate query."
   },
   {
    "d": "2027-03-21",
    "title": "Choose database per feature",
    "topics": [
     "relational consistency needs",
     "document flexibility",
     "transaction requirements",
     "reporting/query patterns"
    ],
    "task": "Create a data map for your main project.",
    "recall": "Justify each database choice."
   },
   {
    "d": "2027-03-22",
    "title": "Authentication with persistent users",
    "topics": [
     "user model/table",
     "unique email",
     "password hashing",
     "login and token verification"
    ],
    "task": "Connect your auth endpoints to a real database.",
    "recall": "Test duplicate email and wrong password."
   },
   {
    "d": "2027-03-23",
    "title": "Pagination and filtering APIs",
    "topics": [
     "limit/offset vs cursor concept",
     "filter validation",
     "sort allowlists",
     "metadata in response"
    ],
    "task": "Add pagination, search and sorting to employees API.",
    "recall": "Test edge cases and invalid page values."
   },
   {
    "d": "2027-03-24",
    "title": "API documentation",
    "topics": [
     "endpoint description",
     "request/response examples",
     "auth requirements",
     "OpenAPI/Swagger overview"
    ],
    "task": "Document your core endpoints.",
    "recall": "Try calling an endpoint using only the documentation."
   },
   {
    "d": "2027-03-25",
    "title": "Database integration tests",
    "topics": [
     "test database setup",
     "test data lifecycle",
     "CRUD integration tests",
     "cleanup"
    ],
    "task": "Write a few integration tests for critical endpoints.",
    "recall": "Review test isolation."
   },
   {
    "d": "2027-03-26",
    "title": "Database checkpoint",
    "topics": [
     "SQL joins and transactions",
     "MongoDB aggregation and indexes",
     "Mongoose and SQL driver",
     "database selection"
    ],
    "task": "Explain your main project's data model and run a demo.",
    "recall": "Create a short database revision sheet."
   },
   {
    "d": "2027-03-27",
    "title": "Weekly buffer and catch-up",
    "topics": [
     "finish unfinished exercises",
     "fix integration bugs",
     "revisit confusing database concepts",
     "prepare project backlog"
    ],
    "task": "Use this day for the most important unfinished item.",
    "recall": "Do not start a new framework."
   }
  ]
 },
 {
  "n": 7,
  "title": "Main full-stack project, testing and deployment",
  "dates": "28 March–10 April",
  "days": [
   {
    "d": "2027-03-28",
    "title": "Project planning",
    "topics": [
     "problem statement and user roles",
     "MVP scope and non-goals",
     "page list and user journeys",
     "database choice per feature"
    ],
    "task": "Write a one-page project specification.",
    "recall": "Check scope is achievable."
   },
   {
    "d": "2027-03-29",
    "title": "Architecture and repository setup",
    "topics": [
     "frontend/backend separation",
     "environment config",
     "folder conventions",
     "Git branches and initial README"
    ],
    "task": "Create repositories or a monorepo and initial skeleton.",
    "recall": "Explain the architecture diagram."
   },
   {
    "d": "2027-03-30",
    "title": "Database and models",
    "topics": [
     "users and roles",
     "employees/departments",
     "projects/tasks",
     "indexes and constraints"
    ],
    "task": "Implement schema/models and seed data.",
    "recall": "Check relationships and validation."
   },
   {
    "d": "2027-03-31",
    "title": "Backend API build",
    "topics": [
     "auth endpoints",
     "employee CRUD",
     "project CRUD",
     "task assignment and status"
    ],
    "task": "Implement core endpoints in Express.",
    "recall": "Run Postman collection."
   },
   {
    "d": "2027-04-01",
    "title": "Authorization and validation",
    "topics": [
     "role permissions",
     "ownership checks",
     "payload validation",
     "central error handling"
    ],
    "task": "Test admin vs employee permissions.",
    "recall": "Try forbidden and malformed requests."
   },
   {
    "d": "2027-04-02",
    "title": "Frontend shell",
    "topics": [
     "Next.js layouts",
     "navigation and responsive shell",
     "login/register pages",
     "shared form and table components"
    ],
    "task": "Build the main app layout.",
    "recall": "Check mobile and desktop widths."
   },
   {
    "d": "2027-04-03",
    "title": "Frontend API integration",
    "topics": [
     "API client",
     "auth state handling",
     "loading/error states",
     "form submission"
    ],
    "task": "Connect login and employee list pages.",
    "recall": "Test expired/invalid login states."
   },
   {
    "d": "2027-04-04",
    "title": "Core user workflows",
    "topics": [
     "create/edit employee",
     "create project",
     "assign task",
     "update task status"
    ],
    "task": "Complete the main end-to-end workflows.",
    "recall": "Test as each user role."
   },
   {
    "d": "2027-04-05",
    "title": "Search and dashboard",
    "topics": [
     "search and filters",
     "pagination",
     "summary counts",
     "empty/loading states"
    ],
    "task": "Add dashboard metrics and employee search.",
    "recall": "Check empty and large result sets."
   },
   {
    "d": "2027-04-06",
    "title": "Testing strategy",
    "topics": [
     "unit vs integration vs end-to-end",
     "test scenarios",
     "test data and cleanup",
     "regression checklist"
    ],
    "task": "Write a test plan for the MVP.",
    "recall": "Prioritise critical user journeys."
   },
   {
    "d": "2027-04-07",
    "title": "Playwright E2E tests",
    "topics": [
     "test runner and config",
     "locators and assertions",
     "login flow",
     "CRUD workflow test"
    ],
    "task": "Automate login and one complete employee workflow.",
    "recall": "Run tests and inspect failures."
   },
   {
    "d": "2027-04-08",
    "title": "API and UI quality",
    "topics": [
     "Postman regression",
     "responsive UI review",
     "accessibility basics",
     "error and success feedback"
    ],
    "task": "Fix the top five issues you discover.",
    "recall": "Repeat the main user journeys."
   },
   {
    "d": "2027-04-09",
    "title": "Deployment preparation",
    "topics": [
     "production env variables",
     "database hosting connection",
     "CORS and allowed origins",
     "build scripts and logs"
    ],
    "task": "Prepare frontend/backend for deployment.",
    "recall": "Check no secrets are committed."
   },
   {
    "d": "2027-04-10",
    "title": "Deployment and release",
    "topics": [
     "deploy frontend",
     "deploy backend",
     "configure database",
     "smoke test production"
    ],
    "task": "Deploy the MVP and verify key flows.",
    "recall": "Write down deployment steps and known issues."
   }
  ]
 },
 {
  "n": 8,
  "title": "Polish, interview preparation and applications",
  "dates": "11–25 April",
  "days": [
   {
    "d": "2027-04-11",
    "title": "Project polish",
    "topics": [
     "fix high-impact bugs",
     "improve UX and responsive layout",
     "empty/loading/error states",
     "consistent naming"
    ],
    "task": "Resolve the highest-priority issues.",
    "recall": "Check the project as a new user."
   },
   {
    "d": "2027-04-12",
    "title": "Project documentation",
    "topics": [
     "README overview",
     "features and screenshots",
     "tech stack and architecture",
     "local setup and environment sample"
    ],
    "task": "Write a professional README without secrets.",
    "recall": "Ask whether another developer could run it."
   },
   {
    "d": "2027-04-13",
    "title": "React interview revision",
    "topics": [
     "rendering and reconciliation concepts",
     "hooks and dependency arrays",
     "state management choices",
     "forms and performance"
    ],
    "task": "Answer 10 React questions aloud.",
    "recall": "Review incorrect answers."
   },
   {
    "d": "2027-04-14",
    "title": "JavaScript and TypeScript interview revision",
    "topics": [
     "closures and scope",
     "promises and async/await",
     "array/object methods",
     "types, unions, generics and narrowing"
    ],
    "task": "Solve 3 small coding exercises.",
    "recall": "Explain solutions without memorised scripts."
   },
   {
    "d": "2027-04-15",
    "title": "Next.js interview revision",
    "topics": [
     "App Router",
     "Server vs Client Components",
     "data fetching and caching concepts",
     "route handlers and metadata"
    ],
    "task": "Explain your Next.js project architecture.",
    "recall": "Review weak concepts."
   },
   {
    "d": "2027-04-16",
    "title": "Express and API interview revision",
    "topics": [
     "middleware and request lifecycle",
     "REST and status codes",
     "auth and authorization",
     "validation and error handling"
    ],
    "task": "Design an API on paper for a small feature.",
    "recall": "Explain one endpoint from request to DB."
   },
   {
    "d": "2027-04-17",
    "title": "Database interview revision",
    "topics": [
     "SQL joins and indexes",
     "transactions and constraints",
     "MongoDB aggregation",
     "embedding vs referencing"
    ],
    "task": "Solve sample SQL and MongoDB questions.",
    "recall": "Review mistakes."
   },
   {
    "d": "2027-04-18",
    "title": "Git and testing interview revision",
    "topics": [
     "branching and conflict resolution",
     "pull request workflow",
     "unit/integration/E2E differences",
     "Playwright locator/assertion basics"
    ],
    "task": "Explain your Git and testing workflow.",
    "recall": "Run your test suite."
   },
   {
    "d": "2027-04-19",
    "title": "Resume preparation",
    "topics": [
     "experience bullets with impact",
     "truthful skills section",
     "project description and links",
     "ATS-friendly formatting"
    ],
    "task": "Update resume; list only skills you can demonstrate.",
    "recall": "Check every claim is defensible."
   },
   {
    "d": "2027-04-20",
    "title": "GitHub profile preparation",
    "topics": [
     "pin best repositories",
     "clean READMEs",
     "remove accidental secrets",
     "profile summary and project links"
    ],
    "task": "Polish GitHub profile.",
    "recall": "Open links as a recruiter would."
   },
   {
    "d": "2027-04-21",
    "title": "Job search and applications",
    "topics": [
     "React/full-stack role filters",
     "match skills to job descriptions",
     "tailor resume summary",
     "application tracking"
    ],
    "task": "Apply to a small batch of relevant roles.",
    "recall": "Record roles and follow-up dates."
   },
   {
    "d": "2027-04-22",
    "title": "Mock interview",
    "topics": [
     "self-introduction",
     "current work experience",
     "project walkthrough",
     "technical trade-off discussion"
    ],
    "task": "Do a 30–45 minute mock interview.",
    "recall": "Write down answers to improve."
   },
   {
    "d": "2027-04-23",
    "title": "Weak-area repair",
    "topics": [
     "choose top three gaps",
     "revise docs/examples",
     "fix one code issue",
     "re-test understanding"
    ],
    "task": "Repair the most job-relevant gap.",
    "recall": "Do not add a new technology."
   },
   {
    "d": "2027-04-24",
    "title": "Final review and next plan",
    "topics": [
     "review completed checklist",
     "review project quality",
     "review applications/interviews",
     "plan next 30 days"
    ],
    "task": "Create your next-month action plan.",
    "recall": "Celebrate progress; keep applying."
   },
   {
    "d": "2027-04-25",
    "title": "Finish line: launch your next 30 days",
    "topics": [
     "compare today with your 11 January recording",
     "send this week's applications and follow-ups",
     "set a sustainable weekly rhythm",
     "thank the people who helped you"
    ],
    "task": "Record a fresh 3-minute project walkthrough and compare it with your first one.",
    "recall": "Name three things you can build now that you could not build in December.",
    "added": 1
   }
  ]
 }
];
