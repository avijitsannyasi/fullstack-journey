// Study notes, keyed by date.
// N(date, big idea, [one note per topic], [question, answer], docs link, code sample)
const NOTES = {};
const N = (d, idea, topics, quiz, link, code) => { NOTES[d] = { idea, topics, quiz, link, code }; };

/* ---------- Phase 1: backend foundation ---------- */
N('2026-12-30', 'HTTP is a restaurant. The browser is the customer, the request is the order slip, the server is the kitchen, and the status code is the waiter\'s face when they come back.', [
  'The client always speaks first. It sends a request, the server sends exactly one response, and then HTTP forgets the whole thing happened. That forgetfulness is called being stateless.',
  'GET reads, POST creates, PUT replaces the whole thing, PATCH changes part of it, DELETE removes. PUT and DELETE are idempotent: repeating them leaves the same end state. POST is not, which is why double-clicking "Pay" is scary.',
  '2xx means it worked, 3xx means look elsewhere, 4xx means the client made a mistake, 5xx means the server did. When debugging, the first digit tells you whose code to open.',
  'Path says which thing (/employees/7), query says how you want it (?sort=name), headers carry facts about the message (Content-Type), and the body carries the data itself.'
], ['Why is GET with ?delete=true a bad design?', 'GET must be safe. Browsers, crawlers and caches may repeat or prefetch a GET at any time, so someone could delete data without meaning to.'],
'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
`POST /api/v1/employees?notify=true HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{ "name": "Asha", "department": "QA" }

--- the reply ---
HTTP/1.1 201 Created
Location: /api/v1/employees/7`);

N('2026-12-31', 'Node is one very fast waiter who never stands still. They take your order, hand it to the kitchen, and serve other tables until the food is ready.', [
  'Your JavaScript runs on one thread. Slow I/O (files, network, databases) is handed off, and the callback runs when the result is back. One heavy loop, though, blocks every user at once.',
  'CommonJS uses require() and module.exports. ES modules use import and export, need "type": "module" in package.json, and are the standard you already know from React.',
  'package.json is the project\'s identity card: its scripts, dependencies and entry point. package-lock.json pins the exact versions, so commit both and use npm ci on servers.',
  'process.env holds settings that change per machine: port, database URL, secrets. Every value is a string, so "false" is truthy. Convert it yourself.'
], ['Node is single-threaded. How can it serve thousands of users?', 'Most requests spend their time waiting for I/O, not using the CPU. Node waits for thousands of things at once and only uses its thread when a result is ready.'],
'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
`// package.json
{
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js"
  }
}`);

N('2027-01-01', 'An Express app is a list of functions standing in a queue. Each request walks down the queue until somebody answers it.', [
  'express() gives you an app object. Keep creating the app (app.js) apart from starting it (server.js), so tests can import the app without opening a port.',
  'app.listen(port) opens the door for traffic. Read the port from process.env.PORT, because hosting platforms choose the port for you.',
  'express.Router() is a mini app for one feature. Put all employee routes in one router and mount it at /api/v1/employees.',
  'The route decides who handles it, the controller speaks HTTP, the service knows the business rules. If a file does two of these jobs, split it.'
], ['Why split app.js from server.js?', 'Tests can then send requests to the app directly, with no real port open and no conflicts between test files.'],
'https://expressjs.com/en/starter/hello-world.html',
`// app.js
import express from 'express';
import employees from './routes/employees.js';

export const app = express();
app.use(express.json());
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/v1/employees', employees);`);

N('2027-01-02', 'Think of a library. The params are the shelf number, the query is "only the blue ones, sorted by size", and the body is the parcel you hand over the counter.', [
  '/employees/:id puts the value in req.params.id. It is always a string, so "7" === 7 is false. Convert before comparing.',
  '?department=QA&page=2 lands in req.query. Every part is optional and may be missing, repeated or nonsense, so give each one a default.',
  'express.json() must run before req.body exists. In Express 5 the body is undefined, not an empty object, when nothing parsed it.',
  'Check input first, then act, then answer in one predictable shape. The React side will thank you, because that is also you.'
], ['GET /employees/7?include=dept: name each part.', '7 is a path parameter identifying the resource. include=dept is a query parameter adjusting what comes back.'],
'https://expressjs.com/en/guide/routing.html',
`router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = employees.find(e => e.id === id);
  if (!found) return res.status(404).json({ error: 'Employee not found' });
  res.json({ data: found });
});`);

N('2027-01-03', 'Middleware is airport security. Every passenger passes the same checkpoints in order, and any checkpoint can send you home.', [
  'A middleware gets (req, res, next). It must either send a response or call next(). Forget both and the request hangs until it times out: the classic beginner bug.',
  'express.json() reads JSON bodies and express.urlencoded() reads classic HTML form bodies. Neither runs unless you add it.',
  'A logger can note the start time, call next(), and use res.on("finish") to print the status and duration once the reply has gone out.',
  'router.post("/", validate, create) guards just one route. Order is everything: a parser after the route is a security guard standing behind the plane.'
], ['Your req.body is undefined. What are the first two things you check?', 'Is express.json() registered before the route, and did the client send Content-Type: application/json?'],
'https://expressjs.com/en/guide/using-middleware.html',
`app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () =>
    console.log(req.method, req.originalUrl, res.statusCode, Date.now() - start + 'ms'));
  next(); // without this line, everything stops here
});`);

N('2027-01-04', 'A good REST API is guessable. If someone sees one of your endpoints, they should be able to predict the next five.', [
  'URLs name things, not actions: /employees, not /getEmployees. The HTTP method is already the verb.',
  'Create is POST, read is GET, update is PUT or PATCH, delete is DELETE. Two URLs (/employees and /employees/:id) cover the full set.',
  'Choose one envelope, such as { data, meta } for success and { error: { code, message } } for failure, and use it everywhere. Consistency beats cleverness.',
  '201 for created, 204 for "done, nothing to show", 400 for bad input, 404 for missing, 409 for conflicts like a duplicate email. Never send 200 with an error inside.'
], ['How would you design "all tasks of employee 7"?', 'GET /employees/7/tasks, or GET /tasks?employeeId=7. Nested reads well for ownership; the filter is more flexible. Stop nesting after one level.'],
'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status');

N('2027-01-05', 'The controller is the receptionist and the service is the specialist. The receptionist never performs surgery.', [
  'A thin controller reads the request, calls one service, and sends the response. If it is longer than about 15 lines, something wants to move out.',
  'Services take plain values and return plain values. They never touch req or res, so the same function works from a test, a script or a scheduled job.',
  'Utilities are small and know nothing about employees: formatDate, pick, paginate. If a utility imports a model, it is a service in disguise.',
  'In Express 5, an async handler that throws passes its error to the error middleware by itself. In Express 4 you had to catch and call next(err).'
], ['How do you tell if code belongs in the service?', 'Ask whether it would still be needed if the app were a command-line tool. If yes, it is business logic, so it goes in the service.'],
'https://expressjs.com/en/guide/migrating-5.html',
`// controller: speaks HTTP
export async function create(req, res) {
  const employee = await employeeService.create(req.body);
  res.status(201).json({ data: employee });
}

// service: speaks business
export async function create({ name, email }) {
  if (await repo.findByEmail(email)) throw new AppError(409, 'Email already used');
  return repo.insert({ name, email });
}`);

N('2027-01-06', 'Errors are not a sign of bad code. Errors with nowhere to go are. Build one hospital and send every casualty there.', [
  'try/catch only catches a rejected promise if you await it. Forget the await and the error escapes, and in modern Node an unhandled rejection crashes the process.',
  'Error middleware has four parameters (err, req, res, next). Express recognises it by that count, so keep all four even if you ignore next. It goes last.',
  'A 404 handler is just ordinary middleware placed after all routes. If a request got that far, nobody wanted it.',
  'Log the full stack for yourself and send the user a short, polite message. Stack traces show attackers your file paths and libraries.'
], ['Why must the error handler be registered last?', 'Express looks for the next error handler after the point where the error happened. Anything registered before that point is skipped.'],
'https://expressjs.com/en/guide/error-handling.html',
`app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    error: status === 500 ? 'Something went wrong' : err.message,
  });
});`);

N('2027-01-07', 'Never trust the client, even when you wrote the client. Anyone can open Postman and skip your beautiful React form.', [
  'Create usually needs all the required fields. Update (PATCH) makes them optional, but whatever arrives must still be valid.',
  'Check type first, then length, then format. A 5 MB "name" or an age of "banana" should never reach your database.',
  'With Zod you describe the shape once and parse against it. Unknown keys are dropped by default, so a sneaky "role": "admin" quietly disappears.',
  'Return every problem at once, by field name, so the form can show each message beside its input. One error per attempt is torture.'
], ['If React already validates the form, why validate again on the server?', 'Browser validation is for convenience. Server validation is for safety, because requests can come from anywhere.'],
'https://zod.dev/',
`const createEmployee = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  salary: z.number().positive().optional(),
});

export const validate = schema => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) return res.status(400).json({ errors: result.error.issues });
  req.body = result.data;
  next();
};`);

N('2027-01-08', 'A Postman collection is your API\'s flight simulator. You get to crash as often as you like, and nobody is hurt.', [
  'One collection per API and one folder per resource. A new teammate should be able to understand your API by reading the folder names.',
  'Store {{baseUrl}} once in an environment. Switching from localhost to production is then one click, not forty edits.',
  'For each endpoint test the happy path, one missing field, one wrong type and one ID that does not exist. Bugs live in the last three.',
  'Saved examples are living documentation. They can even power a mock server while the real one is not finished.'
], ['How do you use the ID from a create request in the next request?', 'In the post-response script, read it from the JSON and store it with pm.collectionVariables.set. Then use {{employeeId}} in the next URL.'],
'https://learning.postman.com/docs/introduction/overview/',
`// Post-response script on "Create employee"
pm.test('returns 201', () => pm.response.to.have.status(201));
const { data } = pm.response.json();
pm.collectionVariables.set('employeeId', data.id);`);

N('2027-01-09', 'Git is a time machine and a commit is a save point. Name your save points so that future you knows which door to open.', [
  'Edit, stage (choose what goes in the box), commit (seal and label the box), push (send it to GitHub). git status tells you where you are at any moment.',
  'A branch is only a movable label on a commit, which is why creating one is instant. Work on a branch, merge when it works, and main stays healthy.',
  '.gitignore stops untracked files from being added. It does nothing for a file already committed: that needs git rm --cached.',
  'A README answers four questions: what is this, how do I run it, what settings does it need, what does it look like.'
], ['You pushed a .env file by accident. What now?', 'Change (rotate) those secrets first, because deleting the file leaves it in history. Then remove it, ignore it, and clean the history if needed.'],
'https://git-scm.com/book/en/v2',
`git switch -c feature/validation
git add src/validation
git commit -m "Validate employee payloads"
git push -u origin feature/validation`);

N('2027-01-10', 'Today you stop collecting bricks and build a small house. A finished small API teaches more than ten unfinished big ones.', [
  'Write the endpoint list first: method, path, input, success code, error codes. Ten minutes of this saves an hour of wandering.',
  'Build one endpoint all the way through (route, controller, service) before starting the second. The rest are then repetition.',
  'List, get one, create, update, delete. After a delete, a second GET should return 404. Try it.',
  'Run the whole collection after every big change. "Regression" just means checking that yesterday\'s features survived today.'
], ['What makes a mini-project "done"?', 'Someone else can clone it, follow the README, run it, and get sensible answers for both good and bad input.'],
'https://roadmap.sh/backend/projects');

N('2027-01-11', 'If you cannot explain it simply, you have found exactly what to study next. That is good news, not bad news.', [
  'Say it aloud: method, path, headers, body, middleware, route, controller, service, response. Nine words, one full request.',
  'Two sentences to be able to say in your sleep: "middleware must respond or call next" and "error middleware has four arguments and goes last".',
  'Look at your own URLs as a stranger. Any verbs in there? Any 200 responses hiding an error?',
  'Write gaps as questions ("When do I use PUT over PATCH?"), not topics ("PUT"). A question can be finished.'
], ['Can you explain your API in 60 seconds?', 'Try: what it manages, how a request flows, how bad input is handled, and what you would improve next. That is an interview answer already.'],
'https://roadmap.sh/questions/backend');

/* ---------- Phase 2: exam micro revision ---------- */
const X = (d, idea, q, a, link) => N(d, idea, [null], [q, a], link);
X('2027-01-12', 'Two requests, two minutes. You are only keeping the engine warm.', 'Which header tells the server your body is JSON?', 'Content-Type: application/json. Accept is the other direction: what you would like back.', 'https://www.postman.com/');
X('2027-01-13', '401 is "Who are you?" and 403 is "I know who you are, and no."', 'Which code fits signing up with an email that already exists?', '409 Conflict. The request is well formed, but it clashes with something already there.', 'https://http.cat/');
X('2027-01-14', 'Drawing from memory beats reading three times, because your brain keeps what it has to rebuild.', 'Which box in your drawing may touch the database?', 'The service, or a repository below it. Never the route file.', 'https://excalidraw.com/');
X('2027-01-15', 'Every middleware story has two endings: it calls next(), or it sends a response. Find the one with no ending and you have found the bug.', 'What happens if a middleware sends a response and then also calls next()?', 'A later handler may try to respond too, giving "Cannot set headers after they are sent". Use return with your response.', 'https://expressjs.com/en/guide/writing-middleware.html');
X('2027-01-16', 'Design an API for your favourite team. PATCH /players/10 is a lot more fun than PATCH /employees/10.', 'Transferring a player to another club: which method and path?', 'PATCH /players/10 with { "clubId": 3 }, or POST /transfers if you want a record of each transfer.', 'https://excalidraw.com/');
X('2027-01-17', 'JSON is JavaScript objects with strict parents: double quotes only, no trailing commas, no comments.', 'How does JSON store a date?', 'It cannot. Dates travel as strings, normally ISO 8601 such as "2027-01-17T09:00:00Z", and you convert them.', 'https://jsoncrack.com/editor');
X('2027-01-18', 'Fetch is looking in the letterbox. Pull is looking in the letterbox and rearranging your desk.', 'What two commands does git pull combine?', 'git fetch, then git merge (or git rebase, if you set it that way).', 'https://learngitbranching.js.org/');
X('2027-01-19', 'Be the mean customs officer. Look at { "name": "", "age": "ten" } and find every reason to refuse it.', 'Should an empty string pass a "required" check?', 'Usually not. It is present, but useless. That is why schemas combine trimming with a minimum length.', 'https://www.postman.com/');
X('2027-01-20', 'Only study the ones you missed. Repeating what you know feels nice and teaches nothing.', '502 and 503: what is the difference?', '502 means a server in the middle got a bad reply from the server behind it. 503 means the service is temporarily unable to answer.', 'https://http.cat/');
X('2027-01-21', 'Read a response like a letter: the status is the mood, the headers are the envelope, the body is the message.', 'The status is 200 but the body says "error": what is wrong?', 'The API is lying in its status code. Clients that check response.ok will treat a failure as a success.', 'https://www.postman.com/');
X('2027-01-22', 'dependencies are the ingredients in the dish. devDependencies are the pots you leave in the kitchen.', 'Where does nodemon belong, and where does express belong?', 'nodemon in devDependencies, express in dependencies.', 'https://docs.npmjs.com/cli/configuring-npm/package-json');
X('2027-01-23', 'Use two highlighters. Anything with req or res gets one colour, and everything else gets the other. That is your split.', 'Where does "salary cannot decrease" belong?', 'The service. It is a business rule, true no matter how the request arrived.', 'https://excalidraw.com/');
X('2027-01-24', 'Good error handling means nothing surprises the client, even when everything surprises you.', 'GET /employees/abc when IDs are numbers: 400 or 404?', '400, since the ID is malformed. A valid ID with no match, such as 9999, is 404.', 'https://expressjs.com/en/guide/error-handling.html');
X('2027-01-25', 'Routes match from the top down, and the first match wins. /employees/new after /employees/:id will never be reached.', 'Fix it: /users/:id is declared before /users/me.', 'Move /users/me above it. Otherwise Express treats "me" as an id.', 'https://expressjs.com/en/guide/routing.html');
X('2027-01-26', 'MySQL is a filing cabinet with labelled drawers. MongoDB is a shelf of folders, each holding whatever that case needs.', 'Bank transfers and product catalogues: which suits which?', 'Transfers suit relational: strict structure and transactions. Catalogues with varied attributes fit documents well.', 'https://www.mongodb.com/resources/basics/databases/nosql-explained');
X('2027-01-27', 'You write SELECT first, but the database reads FROM first, then WHERE, then SELECT, ORDER BY and LIMIT.', 'Why can you not use a column alias from SELECT inside WHERE?', 'WHERE runs before SELECT, so the alias does not exist yet.', 'https://sqlbolt.com/');
X('2027-01-28', 'In MongoDB the query is itself an object. If you can write JavaScript objects, you can already write queries.', 'Top 3 salaries in QA: what is the query?', 'db.employees.find({ dept: "QA" }).sort({ salary: -1 }).limit(3)', 'https://mongoplayground.net/');
X('2027-01-29', 'Blank paper, no notes. The part where your pen stops is the part to revise.', 'Where would authentication sit in your diagram?', 'In middleware, before the controller, so unknown users never reach your business logic.', 'https://excalidraw.com/');
X('2027-01-30', 'You kept the thread through exam season. That is the hard part done. Rest is part of the plan too.', 'What is the best way to use three confusing concepts?', 'Turn each into one question. On 31 January you will start with a map, not with fog.', 'https://excalidraw.com/');

/* ---------- Phase 3: auth, security, databases ---------- */
N('2027-01-31', 'A hash is a one-way blender. You can turn fruit into a smoothie, but nobody turns a smoothie back into fruit.', [
  'Authentication asks who you are, like a passport check. Authorization asks what you may do, like a boarding pass. The first always comes first.',
  'Register: validate, check the email is free, hash, save. Login: find the user, compare, issue proof. The plain password lives for only a few milliseconds.',
  'bcrypt adds a random salt, so two people with the same password get different hashes. It is slow on purpose, which costs you 100 ms and an attacker years. It only reads the first 72 bytes.',
  'Leaked databases happen to large companies too. With good hashes a leak is a bad day; with plain text it is a disaster, because people reuse passwords.'
], ['Why use bcrypt and not SHA-256 for passwords?', 'SHA-256 is built to be fast, so attackers can try billions of guesses per second. bcrypt is deliberately slow and salted.'],
'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
`import bcrypt from 'bcrypt';

const passwordHash = await bcrypt.hash(password, 12); // on register
const ok = await bcrypt.compare(password, user.passwordHash); // on login`);

N('2027-02-01', 'A session is a cloakroom ticket: the server keeps your coat. A JWT is a festival wristband: everything needed is on your wrist, and anyone can read it.', [
  'Compare with bcrypt.compare, and give the same message for a wrong email and a wrong password. "No such user" tells attackers which emails are real.',
  'Sessions live on the server and are easy to cancel. Tokens live with the client and scale easily, but are hard to cancel early.',
  'Header.Payload.Signature. The payload is only encoded, not encrypted, so anyone can read it. The signature only proves that nobody changed it.',
  'Keep access tokens short, around 15 minutes, so a stolen one soon dies. The secret must be long, random and in an environment variable.'
], ['Can a user edit their JWT to become admin?', 'They can edit it, but the signature will no longer match and verification fails. That holds only while your secret stays secret.'],
'https://jwt.io/introduction',
`const token = jwt.sign(
  { sub: user.id, role: user.role }, // readable by anyone!
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);`);

N('2027-02-02', 'Your middleware is the bouncer. It checks the wristband once at the door, so the bartender does not have to ask again.', [
  'The client sends Authorization: Bearer <token>. "Bearer" means whoever carries this gets in, so treat it like cash.',
  'Split the header, verify the token, and only then call next(). Always use jwt.verify: jwt.decode reads the token without checking the signature.',
  'All three cases are 401. An expired token throws TokenExpiredError, which your frontend can use to trigger a fresh login.',
  'Set req.user = { id, role } so later handlers know who is calling. Never take the user ID from the request body when the token already tells you.'
], ['Why is jwt.decode() not enough?', 'It does not check the signature, so anyone could forge a token and your server would believe it.'],
'https://github.com/auth0/node-jsonwebtoken#readme',
`export function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Bearer' || !token) return res.status(401).json({ error: 'Login required' });
  try {
    const { sub, role } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: sub, role };
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  next();
}`);

N('2027-02-03', 'A hotel key opens your room, not every room. Having a key is authentication; which doors it opens is authorization.', [
  'Give users roles and let routes state which roles they accept. requireRole("admin") reads like English in your route file.',
  'Roles are not enough. Employee 7 must not edit employee 8, so compare the owner of the record with req.user.id. Forgetting this is one of the most common API holes.',
  'Write a small table: rows are actions, columns are roles. That table is your spec, your test list and an interview talking point.',
  '401: I do not know you, please log in. 403: I know you, and logging in again will not help.'
], ['What is an IDOR bug?', 'Insecure Direct Object Reference: changing /invoices/7 to /invoices/8 and seeing someone else\'s data, because ownership was never checked.'],
'https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/',
`export const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ error: 'Not allowed' });

router.delete('/:id', requireAuth, requireRole('admin'), remove);`);

N('2027-02-04', 'Security is an onion, not a wall. No layer is perfect, but together they make attackers cry.', [
  'CORS is a browser rule about which websites may read your responses. It does not protect the API itself: Postman and curl ignore it completely.',
  'helmet() sets a group of safer response headers in one line. It is the cheapest security win in Express.',
  'Limit login attempts strictly and general traffic loosely. When someone goes over, answer 429 Too Many Requests.',
  'Treat all input as data, never as code. An attacker may send { "$ne": null } as a password, so checking that it is a string blocks a whole class of NoSQL injection.'
], ['Your API works in Postman but fails in the browser with a CORS error. Why?', 'Only browsers enforce CORS. The server must reply with Access-Control-Allow-Origin naming your frontend.'],
'https://expressjs.com/en/advanced/best-practice-security.html',
`app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use('/api/v1/auth', rateLimit({ windowMs: 15 * 60_000, limit: 20 }));`);

N('2027-02-05', 'An upload endpoint is a letterbox on the internet. Decide the slot size before someone posts you a sofa.', [
  'JSON is poor at carrying files, so forms send multipart: a body in several parts, each with its own headers. express.json() ignores it, so Multer steps in.',
  'Memory storage is handy when you pass files on to cloud storage. Disk storage suits local practice. A fileFilter decides what is allowed in.',
  'Set limits.fileSize, or one user can fill your memory. Generate your own filename: a user-supplied "../../server.js" is an attack, not a name.',
  'Multer throws MulterError with codes like LIMIT_FILE_SIZE. Turn them into a clear 400 or 413 in your central error handler.'
], ['Why is checking the .png extension not enough?', 'Extensions and the declared MIME type both come from the client and can lie. For real safety, check the file\'s first bytes, and serve uploads from a separate place.'],
'https://github.com/expressjs/multer#readme',
`const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    cb(null, ['image/png', 'image/jpeg'].includes(file.mimetype)),
});
router.post('/avatar', requireAuth, upload.single('avatar'), saveAvatar);`);

N('2027-02-06', 'You have been writing MongoDB documents for years. You just called them JavaScript objects.', [
  'A database holds collections and a collection holds documents. Documents in one collection may have different fields, which is freedom and danger together.',
  'BSON is JSON in a binary suit, with extra types such as Date, ObjectId and Decimal128. You write objects, and MongoDB stores BSON.',
  'mongosh is a JavaScript shell. "use company" switches database, and the database only really appears once you insert something.',
  'find returns a cursor over many documents, findOne returns one document or null. Every document gets a unique _id if you do not supply one.'
], ['What is hidden inside an ObjectId?', 'Its first 4 bytes are the creation time, so sorting by _id is roughly sorting by age.'],
'https://www.mongodb.com/docs/manual/crud/',
`use company
db.employees.insertOne({ name: "Asha", dept: "QA", salary: 50000, skills: ["Postman"] })
db.employees.find({ dept: "QA" })
db.employees.updateOne({ name: "Asha" }, { $set: { salary: 55000 } })
db.employees.deleteOne({ name: "Asha" })`);

N('2027-02-07', 'Every dollar sign is a little machine. Learn eight of them and you can ask almost any question.', [
  '$gt, $gte, $lt, $lte, $ne, $in. Several on one field are combined: { salary: { $gte: 30000, $lt: 60000 } } is a range.',
  'Commas already mean AND. Use $or with an array of conditions when any one of them will do.',
  'Projection picks the fields: { name: 1, salary: 1, _id: 0 }. Less data over the network, and no password hash leaking by accident.',
  'MongoDB always applies sort, then skip, then limit, whatever order you chain them in. Skip gets slow on deep pages, since it still walks past every skipped document.'
], ['Employees in QA or Dev earning above 40000?', 'find({ dept: { $in: ["QA", "Dev"] }, salary: { $gt: 40000 } }). $in is neater than $or for one field.'],
'https://www.mongodb.com/docs/manual/reference/operator/query/',
`db.employees
  .find({ active: true, salary: { $gte: 30000 } }, { name: 1, salary: 1, _id: 0 })
  .sort({ salary: -1 })
  .skip(10)
  .limit(10)`);

N('2027-02-08', 'MongoDB lets you store anything. Mongoose is the friend who asks "are you sure?"', [
  'Connect once at startup and reuse that connection. Start listening only after it succeeds, or your first users meet a sleepy server.',
  'A schema is the blueprint, a model is the factory built from it, and a document is one product off the line.',
  'Declare type, default, enum, trim. { timestamps: true } gives you createdAt and updatedAt for free.',
  'required and custom validate run before save. unique is different: it builds a database index and is not a validator, so a duplicate appears as error code 11000.'
], ['Does findByIdAndUpdate run your validators?', 'Not by default. Pass { runValidators: true }, or load the document, change it and call save().'],
'https://mongoosejs.com/docs/guide.html',
`const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  status: { type: String, enum: ['active', 'left'], default: 'active' },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
}, { timestamps: true });

export const Employee = mongoose.model('Employee', employeeSchema);`);

N('2027-02-09', 'Embedding is keeping the photo inside the letter. Referencing is writing "see album 12".', [
  'Embed what you always read together and what stays small. Reference what is shared, large, or changes by itself.',
  'A reference is just a stored _id. MongoDB does not check that it points to anything, so deleting a department can leave orphans.',
  'populate("department") swaps the ID for the document by running another query. Handy, but every populate has a cost.',
  'A few children: embed them. Thousands: put the parent\'s ID on each child. An array that grows for ever will hit the 16 MB document limit.'
], ['Comments on a blog post: embed or reference?', 'If there are a handful, embed. If a post may go viral, reference, perhaps embedding just the latest three for quick display.'],
'https://www.mongodb.com/docs/manual/data-modeling/',
`const employee = await Employee
  .findById(id)
  .populate('department', 'name location'); // only these fields`);

N('2027-02-10', 'A relational database is a strict librarian. It is annoying on day one and you love it on day one thousand.', [
  'Each table describes one kind of thing, each row is one of them, and each column is one fact about it.',
  'INT for counts, VARCHAR(n) for short text, DECIMAL for money, DATE or DATETIME for time. Never use FLOAT for money: 0.1 + 0.2 will betray you.',
  'A primary key identifies a row. A foreign key points at another table\'s primary key, and the database refuses to let it point at nothing.',
  'NULL means "unknown", not zero or empty. NULL = NULL is not true, so write IS NULL.'
], ['Can a table have two primary keys?', 'No, only one, though it may be made of several columns (a composite key). Other unique columns get a UNIQUE constraint.'],
'https://dev.mysql.com/doc/refman/8.4/en/tutorial.html',
`CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  salary DECIMAL(10,2) NOT NULL,
  department_id INT,
  FOREIGN KEY (department_id) REFERENCES departments(id)
);`);

N('2027-02-11', 'SQL is one of the few languages where you describe what you want and somebody else works out how.', [
  'SELECT chooses columns and WHERE chooses rows. LIKE "A%" finds names starting with A, and IN (1, 2) replaces a chain of ORs.',
  'Without ORDER BY, the order of rows is not guaranteed, even if it looks stable today. LIMIT without ORDER BY gives you some rows, not the top rows.',
  'Write the WHERE before anything else in UPDATE and DELETE. Better still, run it as a SELECT first. An UPDATE without WHERE changes everybody.',
  'COUNT, SUM, AVG, MIN, MAX squash many rows into one. GROUP BY does it per group, WHERE filters rows before grouping, and HAVING filters groups after.'
], ['COUNT(*) and COUNT(manager_id): what is the difference?', 'COUNT(*) counts rows. COUNT(column) skips rows where that column is NULL.'],
'https://sqlbolt.com/',
`SELECT department_id, COUNT(*) AS people, AVG(salary) AS avg_salary
FROM employees
WHERE salary > 20000
GROUP BY department_id
HAVING COUNT(*) >= 3
ORDER BY avg_salary DESC;`);

N('2027-02-12', '"Which database is best?" is like "which shoe is best?" The right answer begins with "where are you walking?"', [
  'Strong relationships and reports point to MySQL. Flexible, nested, read-together data points to MongoDB. Most business apps are happily relational.',
  'An index is the index at the back of a book. Without it the database reads every page, which is called a full scan.',
  'A transaction is all or nothing. Money leaves one account and reaches the other, or neither happens. Both databases support them.',
  'Start from the questions your screens will ask, not from the shape of the data. The most frequent query should be the easiest one.'
], ['An interviewer asks "SQL or NoSQL?" How do you begin?', 'With questions: how related is the data, which queries are most common, how strict must consistency be? Then choose and state the trade-off.'],
'https://www.mongodb.com/resources/basics/databases/nosql-explained/nosql-vs-sql');

N('2027-02-13', 'Buffer days are not empty days. They are the shock absorbers that keep the whole plan on the road.', [
  'Pick the oldest unticked item, not the most fun one. One finished exercise beats three restarted ones.',
  'httpOnly keeps JavaScript from reading the cookie, so an XSS bug cannot simply steal it. Secure means HTTPS only. SameSite limits cross-site sending, which helps against CSRF.',
  'A short access token does the daily work. A longer refresh token, kept in an httpOnly cookie, does one job: fetching a new access token.',
  'You cannot un-sign a JWT. To log out properly, delete or mark the refresh token on the server and let the short access token expire.'
], ['localStorage or httpOnly cookie for a token?', 'A cookie, in most browser apps. Any script on the page can read localStorage. With cookies you must also think about CSRF.'],
'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
`res.cookie('refreshToken', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});`);
