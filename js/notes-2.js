/* ---------- Phase 4: React and TypeScript ---------- */
N('2027-02-14', 'You already drive this car every day. Today you open the bonnet and look at the engine.', [
  'A component is a function that returns a description of UI. JSX is only friendlier syntax for creating those description objects.',
  'Data flows down through props and events flow up through callbacks. When a value is wrong, follow it up the tree to find who owns it.',
  'Setting state asks React to call your function again. Each render is a snapshot with its own values, which is why state does not change on the very next line.',
  'Prefer passing components as children to adding a tenth boolean prop. <Card><EmployeeInfo /></Card> ages well.'
], ['After setCount(count + 1), why does console.log(count) show the old value?', 'This render\'s count is a constant snapshot. The new value exists only in the next render.'],
'https://react.dev/learn/thinking-in-react',
`function EmployeeList({ employees, onSelect }) {
  return employees.map(e => (
    <EmployeeCard key={e.id} employee={e} onClick={() => onSelect(e.id)} />
  ));
}`);

N('2027-02-15', 'A key is a name badge. Without it, React recognises guests by where they sit, and chaos begins when they swap chairs.', [
  'Pass the function, do not call it: onClick={save}, not onClick={save()}. The second runs on every render.',
  'cond && <X /> is fine until cond is 0, because React prints the 0. Use count > 0 && ....',
  'map turns data into elements. Filter during rendering from the original list, and do not store the filtered list in state.',
  'Use a stable ID from your data. An index as key breaks when items are inserted, removed or sorted: typed text can jump to the wrong row.'
], ['When is an index acceptable as a key?', 'When the list never reorders, filters or changes, and its items hold no state of their own.'],
'https://react.dev/learn/rendering-lists',
`const visible = employees.filter(e =>
  e.name.toLowerCase().includes(query.toLowerCase()));

return visible.length === 0
  ? <p>No one matches "{query}".</p>
  : <ul>{visible.map(e => <li key={e.id}>{e.name}</li>)}</ul>;`);

N('2027-02-16', 'useEffect is not "run this when something changes". It is "keep something outside React in step with this".', [
  'When the next value depends on the last one, pass a function: setCount(c => c + 1). Never mutate objects or arrays; make a copy.',
  'Think in terms of start syncing and stop syncing, not mount and unmount. In development, Strict Mode runs effects twice to reveal missing cleanup.',
  'List everything from the component that the effect reads. Removing a dependency to silence the linter just creates a stale-value bug.',
  'Return a function to undo what you did: clear the timer, remove the listener, abort the request. It prevents old responses from overwriting new ones.'
], ['What is a race condition in a search box?', 'You type "a", then "as". If the "a" reply arrives last, it overwrites the right one. Abort the old request in cleanup.'],
'https://react.dev/learn/you-might-not-need-an-effect',
`useEffect(() => {
  const controller = new AbortController();
  fetch('/api/employees?q=' + encodeURIComponent(query), { signal: controller.signal })
    .then(r => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))))
    .then(setEmployees)
    .catch(err => { if (err.name !== 'AbortError') setError(err.message); });
  return () => controller.abort();
}, [query]);`);

N('2027-02-17', 'A good form is a polite conversation. A bad form is an exam that only tells you "wrong" at the end.', [
  'Controlled means React state is the truth: value plus onChange. Start with an empty string, not undefined, or React warns that the input switched modes.',
  'Handle onSubmit on the form, not onClick on the button, so the Enter key works too. Call preventDefault() to stop the page reload.',
  'Keep errors as an object keyed by field. Show the message beside its input and connect it with aria-describedby.',
  'One <Field label error> component saves a hundred lines and makes every form look the same. Disable the button while submitting to avoid double saves.'
], ['The server says the email is taken. Where should the message go?', 'Beside the email field, just like a local error. Users do not care which computer noticed.'],
'https://react.dev/reference/react-dom/components/input');

N('2027-02-18', 'Memoization is a fridge. Great for dinner leftovers, silly for a glass of water.', [
  'A ref is a box that survives renders and does not cause them. Use it for DOM nodes, timers, and values the screen does not show.',
  'useMemo remembers a calculated value until its inputs change. It earns its place for truly slow work or for keeping an object\'s identity stable.',
  'useCallback remembers a function. By itself it speeds up nothing; it matters when a memo() child receives that function.',
  'Measure first in the React Profiler. Also know that the React Compiler, when enabled, does much of this automatically.'
], ['useRef or useState?', 'Does the screen change when the value changes? Yes means state. No means ref.'],
'https://react.dev/reference/react/hooks',
`const inputRef = useRef(null);

function startEditing() {
  setEditing(true);
  inputRef.current?.focus();
}`);

N('2027-02-19', 'Prop drilling is passing a letter through ten people. Context is a noticeboard: whoever needs it just looks.', [
  'Context suits things many components need and that seldom change: user, theme, language. It is a delivery method, not a state manager.',
  'Wrap the provider in its own component, and export a useAuth hook that throws a clear error if the provider is missing.',
  'Name it useSomething, and call hooks at the top level, never inside an if or a loop. React tells hooks apart by the order they are called in.',
  'useEmployees() can hide loading, error and refetch. Each component calling it gets its own state: hooks share logic, not data.'
], ['Why can a big Context make an app slow?', 'Every consumer re-renders when the value changes. Split contexts, or keep fast-changing state closer to where it is used.'],
'https://react.dev/learn/reusing-logic-with-custom-hooks',
`const AuthContext = createContext(null);

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}`);

N('2027-02-20', 'TypeScript is the colleague who reads your code before you run it and never gets tired of doing so.', [
  'Annotate the edges (function parameters, API data, props) and let TypeScript work out the middle.',
  'A union says "one of these": string | null. It forces you to deal with the null now, not in production on Friday evening.',
  'string[] and { id: number; name: string }. For a dictionary use Record<string, Employee>.',
  'any turns the checker off. unknown says "I do not know yet" and makes you check first. Prefer unknown for data from outside.'
], ['Do TypeScript types check your API responses at runtime?', 'No. Types vanish when compiled. If the server sends the wrong shape, only a runtime check such as Zod will notice.'],
'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
`type Status = 'active' | 'on-leave' | 'left';
type Employee = { id: number; name: string; status: Status; managerId: number | null };

const active = (list: Employee[]) => list.filter(e => e.status === 'active');`);

N('2027-02-21', 'Narrowing is detective work. Every if removes a suspect, until only one type is left in the room.', [
  'Both describe objects. interface can be extended and merged, type can also express unions. Pick one habit for objects and stay with it.',
  'phone?: string may be missing. readonly id stops reassignment at compile time only; the object is not frozen when it runs.',
  '"active" can be a type by itself. Unions of literals give you autocomplete and catch typos like "actve".',
  'A & B needs both. For unions, a shared tag such as kind or status lets TypeScript know exactly which shape you hold.'
], ['How do you make an impossible state impossible?', 'Use a tagged union. With { status: "success"; data } | { status: "error"; message } you cannot have both data and an error.'],
'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
`type Result =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: Employee[] };

function label(r: Result) {
  if (r.status === 'error') return r.message;     // message exists here
  if (r.status === 'success') return r.data.length + ' people';
  return 'Loading...';
}`);

N('2027-02-22', 'A generic is a gift box. It does not care what is inside, but it remembers.', [
  'Always type parameters. Return types can be inferred, though writing them on exported functions catches mistakes at the source.',
  'name?: string may be undefined. name = "Guest" gives a default, and its type is inferred for you.',
  '(id: number) => void describes a function. A callback typed to return void may return something; it is simply ignored.',
  'A generic is a parameter for types. If you would copy a function only to change its type, you need a generic.'
], ['What does <T extends { id: number }> mean?', 'T can be any type that has at least a numeric id. You keep the full type and can safely use item.id.'],
'https://www.typescriptlang.org/docs/handbook/2/generics.html',
`function byId<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find(item => item.id === id);
}

const e = byId(employees, 7); // Employee | undefined, not any`);

N('2027-02-23', 'Typed props are a contract printed on the box. No more opening a component to find out what it wants.', [
  'Type the props object directly: ({ employee }: Props). To accept all native button props, extend React.ComponentProps<"button">.',
  'React.ChangeEvent<HTMLInputElement> for inputs. Tip: write the handler inline first and hover over e to see its type.',
  'Usually inferred. Add a type when it starts empty: useState<Employee | null>(null) or useState<Employee[]>([]).',
  'useRef<HTMLInputElement>(null) for DOM nodes. Use React.ReactNode for children, because it covers text, elements, arrays and null.'
], ['useState([]) gives you never[]. Why?', 'An empty array offers nothing to infer from. Say what it will hold: useState<Employee[]>([]).'],
'https://react.dev/learn/typescript',
`type Props = React.ComponentProps<'button'> & { loading?: boolean };

export function Button({ loading = false, children, ...rest }: Props) {
  return (
    <button {...rest} disabled={loading || rest.disabled}>
      {loading ? 'Saving...' : children}
    </button>
  );
}`);

N('2027-02-24', 'Give your app one front door to the internet. When the lock changes, you change it in one place.', [
  'Write the response type once, say ApiResponse<T> = { data: T }, and reuse it for every endpoint.',
  'One request function owns the base URL, headers and error handling. Remember that fetch does not reject on 404 or 500, so check response.ok.',
  'Every request has four possible screens: loading, error, empty and data. Most ugly apps designed only the last one.',
  'Server data in state is a photocopy that slowly goes out of date. Decide when to refetch, or use a library such as TanStack Query that decides for you.'
], ['How does fetch behave when the server returns 500?', 'The promise resolves normally with ok set to false. It rejects only on network failure or abort.'],
'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
`export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(BASE_URL + path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return res.json() as Promise<T>;
}`);

N('2027-02-25', 'The fastest render is the one that never happens. The second fastest is one in a small component.', [
  'Split where state changes. A search box that holds its own text will not re-render the whole page on each key press.',
  'If two siblings need the same value, their closest shared parent owns it. Lift only as high as needed, and push back down when you can.',
  'memo skips a render when props are equal, but it compares every time and is easily defeated by a fresh object or arrow function.',
  'Group by feature (features/employees) rather than by type (components, hooks, utils). Files that change together should live together.'
], ['A parent re-renders. Do its children?', 'Yes, by default, even if their props are the same. It is usually cheap; memo is the opt-out when it is not.'],
'https://react.dev/learn/choosing-the-state-structure');

N('2027-02-26', 'Four years of React experience plus today\'s explanations: that combination is what gets you hired.', [
  'For each hook give one sentence of purpose and one real use from your own work. Real examples beat definitions.',
  'Submit an empty form, submit twice quickly, and turn off your network halfway. Does your app stay calm?',
  'Search your project for "any" and "as". Each one is a place where you told the compiler to trust you. Were you right?',
  'Draw the component tree and mark who owns each piece of state. Anything owned twice is a future bug.'
], ['What is derived state, and why avoid storing it?', 'Values you can calculate from other state, such as a filtered list. Storing a copy means that sooner or later the two disagree.'],
'https://react.dev/learn');

N('2027-02-27', 'A test is a tiny robot user who clicks the same button at three in the morning and never complains.', [
  'Clear the oldest unfinished React day first. Then choose the exercise you avoided; it is usually the one that teaches most.',
  'Test behaviour: what appears after a click, what message shows on bad input. If a refactor breaks the test but not the app, the test was wrong.',
  'getByRole("button", { name: "Save" }) finds things as a screen reader would. If your test cannot find it, some of your users cannot either.',
  'An error boundary catches errors during rendering below it and shows a fallback. It does not catch errors in event handlers or async code.'
], ['getBy, queryBy and findBy: which when?', 'getBy when it must be there now, queryBy to prove it is absent, findBy to wait for it to appear.'],
'https://testing-library.com/docs/react-testing-library/example-intro',
`test('shows an error for a missing name', async () => {
  render(<EmployeeForm />);
  await userEvent.click(screen.getByRole('button', { name: /save/i }));
  expect(await screen.findByText(/name is required/i)).toBeInTheDocument();
});`);

/* ---------- Phase 5: Next.js ---------- */
N('2027-02-28', 'React gives you an engine. Next.js gives you the car: wheels, dashboard, and a boot for the server.', [
  'React draws the UI. Next.js adds routing, server rendering, data fetching, image handling and a build that is ready for production.',
  'npx create-next-app@latest asks a few questions. Choose TypeScript and the App Router.',
  'Folders inside app/ are your URLs. A folder becomes public only when it contains a page file, so you can keep helpers beside it.',
  'dev is for writing, build makes the optimised version, start serves it. Always run a build before you call something finished.'
], ['Why would a company choose Next.js over plain React?', 'Faster first load and better SEO from server rendering, built-in routing, and server code in the same project.'],
'https://nextjs.org/docs/app/getting-started/installation',
`app/
  layout.tsx          wraps every page
  page.tsx            /
  employees/
    page.tsx          /employees
    [id]/page.tsx     /employees/7`);

N('2027-03-01', 'A layout is the picture frame and pages are the pictures. Change the picture, and the frame stays on the wall.', [
  'page.tsx is what a URL shows. No page file, no URL.',
  'layout.tsx wraps its children and keeps its state while you navigate. The root layout is required and holds <html> and <body>.',
  'Nested folders give nested URLs and nested layouts. A (group) folder in brackets organises files without changing the URL.',
  'Put navigation in the layout so it does not re-render each time. If something should reset on each navigation, use template.tsx.'
], ['Your sidebar keeps its scroll position between pages. Why?', 'It lives in a layout, and layouts are preserved during navigation rather than rebuilt.'],
'https://nextjs.org/docs/app/getting-started/layouts-and-pages',
`export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[220px_1fr]">
      <Sidebar />
      <main>{children}</main>
    </div>
  );
}`);

N('2027-03-02', 'One file, a million pages. [id] is a blank on a form that the URL fills in.', [
  '<Link> changes page without a full reload, and in production it preloads pages as links come into view. It still renders a real <a>.',
  'useRouter comes from next/navigation in the App Router (not next/router). Use it for moves made by code, such as after saving a form.',
  '[id] catches one segment and [...slug] catches many. The names in brackets become the keys in params.',
  'In current versions params is a Promise, so await it. Call notFound() to show the nearest not-found.tsx.'
], ['Link or router.push?', 'Link for anything the user clicks to navigate: it is accessible, can be opened in a new tab and preloads. push for after an action.'],
'https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes',
`export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employee = await getEmployee(id);
  if (!employee) notFound();
  return <h1>{employee.name}</h1>;
}`);

N('2027-03-03', 'Server Components are cooked in the kitchen. Client Components are cooked at your table, so the chef has to bring the stove.', [
  'In app/ everything is a Server Component unless you say otherwise. Its code never reaches the browser, so it can use databases and secrets.',
  'You need the client for state, effects, event handlers and browser APIs such as localStorage.',
  '"use client" marks a door. Everything imported past that door joins the browser bundle, so put it on small leaf components.',
  'Props crossing from server to client must be serialisable: plain objects, arrays, dates and promises are fine; ordinary functions and class instances are not.'
], ['Do Client Components render only in the browser?', 'No. They are also pre-rendered to HTML on the server, then made interactive in the browser. That second step is hydration.'],
'https://nextjs.org/docs/app/getting-started/server-and-client-components',
`// employees/page.tsx: server
export default async function Page() {
  const employees = await getEmployees();
  return <EmployeeSearch employees={employees} />;
}

// employee-search.tsx: client
'use client';
export function EmployeeSearch({ employees }: Props) {
  const [query, setQuery] = useState('');
  // ...
}`);

N('2027-03-04', 'No useEffect, no loading state, no spinner juggling. You just await it, like a normal person.', [
  'Fetching on the server keeps your API keys private and avoids an extra round trip from the browser.',
  'A Server Component can be async. If two requests do not depend on each other, start both with Promise.all so they do not queue.',
  'loading.tsx shows straight away while the page waits. error.tsx catches failures and must be a Client Component.',
  'Since Next.js 15, fetch is not cached by default. You opt in, and set how long the data may stay. Caching has changed between versions, so check the docs for yours.'
], ['Where does console.log from a Server Component appear?', 'In the terminal running Next.js, because the code runs there. In development it may be mirrored to the browser too.'],
'https://nextjs.org/docs/app/getting-started/fetching-data',
`export default async function Page() {
  const [employees, departments] = await Promise.all([
    getEmployees(),
    getDepartments(),
  ]);
  return <Dashboard employees={employees} departments={departments} />;
}`);

N('2027-03-05', 'Reading is easy, writing is a promise. After every save, the user should know that it worked and see that it did.', [
  'You can post to your Express API, to a Route Handler, or use a Server Action. With an existing Express backend, the first keeps all rules in one place.',
  'A Server Action is a server function a form can call directly. It is still a public endpoint underneath, so check login and input every time.',
  'app/api/x/route.ts exports functions named GET, POST and so on. They use the web-standard Request and Response objects.',
  'Validate on the server, return field errors, disable the button while pending, then refresh the affected data.'
], ['Is a Server Action secure because users cannot see its code?', 'No. Anyone can send it a request. Treat it like any POST endpoint: authenticate, authorise, validate.'],
'https://nextjs.org/docs/app/getting-started/mutating-data',
`// app/api/employees/route.ts
export async function POST(request: Request) {
  const parsed = employeeSchema.safeParse(await request.json());
  if (!parsed.success) {
    return Response.json({ errors: parsed.error.issues }, { status: 400 });
  }
  const created = await createEmployee(parsed.data);
  return Response.json({ data: created }, { status: 201 });
}`);

N('2027-03-06', 'Metadata is the cover of your book. Google and WhatsApp both judge it.', [
  'Export a metadata object from a page or layout. It works in Server Components only.',
  'generateMetadata is an async function, so an employee page can carry that employee\'s name in the tab.',
  'Set title.template to "%s | StaffHub" in the root layout and each page adds only its own part. Descriptions influence clicks more than ranking.',
  'next/image resizes, serves modern formats and lazy-loads. Give width and height so the page does not jump as images arrive.'
], ['Why does server rendering help SEO?', 'Crawlers get finished HTML at once, with no need to run JavaScript first.'],
'https://nextjs.org/docs/app/getting-started/metadata-and-og-images',
`export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const employee = await getEmployee(id);
  return { title: employee?.name ?? 'Employee not found' };
}`);

N('2027-03-07', 'Hiding the button is drawing a curtain over an unlocked door. The lock belongs on the server.', [
  'Protect in layers: redirect early for a pleasant experience, then check again right where the data is read.',
  'Read the cookie on the server and verify it. Next.js middleware (called proxy from version 16) is good for quick redirects, but should not be your only check.',
  'Client state is for display, like showing a name or hiding a menu. The user controls their browser, so it can never be proof.',
  'Use httpOnly, Secure and SameSite, with a sensible expiry. JavaScript cannot read an httpOnly cookie, and that is the point.'
], ['Why check auth again near the data if the layout already checked?', 'Layouts do not re-run on every navigation, and data functions may be called from elsewhere. The check beside the data always runs.'],
'https://nextjs.org/docs/app/guides/authentication');

N('2027-03-08', 'Your two worlds finally meet. Remember to ask "who is calling?", because browser and server have different rules.', [
  'Only variables starting with NEXT_PUBLIC_ reach the browser, and they are baked in at build time. Never put a secret in one.',
  'From a Server Component the Next.js server calls Express. From a Client Component the user\'s browser does. Different network, different cookies.',
  'CORS matters only for browser calls. Server-to-server calls skip it, which explains many "works here, fails there" mysteries.',
  'Make one helper that turns every non-OK reply into the same error object. Then the UI has just one kind of bad news to show.'
], ['Your Server Component calls Express but the user appears logged out. Why?', 'The browser\'s cookies are not forwarded automatically. Read them with cookies() and pass them on yourself.'],
'https://nextjs.org/docs/app/guides/environment-variables',
`# .env.local
API_URL=http://localhost:4000                # server only
NEXT_PUBLIC_API_URL=http://localhost:4000    # visible to everyone`);

N('2027-03-09', 'A good folder structure is a tidy kitchen. You find the salt without thinking about salt.', [
  'Keep app/ thin, for routing only, and place the real work in features/employees with its components, API calls and types.',
  'Something becomes shared when a second feature needs it, not when you guess that one might. Early sharing makes strange components.',
  'Put error.tsx and loading.tsx near the risky part, so one broken widget does not take down the whole dashboard.',
  '.env.local is for your machine and stays out of Git. Production values are set in the hosting dashboard. Keep .env.example up to date for others.'
], ['How deep should folders go?', 'Until things are easy to find, then stop. If you often open three folders to reach one file, flatten it.'],
'https://nextjs.org/docs/app/getting-started/project-structure');

N('2027-03-10', '"It works on my machine" is a lovely sentence. The build is where the machine changes.', [
  'next build type-checks, prerenders what it can, and prints whether each route is static or dynamic. Read that table; it is telling you something.',
  'Changing a NEXT_PUBLIC_ value needs a new build. Server-only values can be read at run time.',
  'Vercel runs Next.js with no setup. Any Node host works too. A full Next.js server cannot run on GitHub Pages, which serves static files only.',
  'In production users see a short digest, and the real error is in the server logs. Know where your logs are before you need them.'
], ['The app works in dev and fails in build. What are common causes?', 'Type errors, missing environment variables, or code using window while a page is being prerendered.'],
'https://nextjs.org/docs/app/getting-started/deploying');

N('2027-03-11', 'Choosing how a page renders is like choosing between bottled water and a tap: ready early, or fresh on demand.', [
  'Can you name the job of page, layout, loading, error and not-found without looking?',
  'Start on the server. Move to the client only the part that needs clicks, state or browser APIs.',
  'Ask of each page: how fresh must it be, and is it the same for everyone? The two answers choose the strategy.',
  'Stop your Express server and open your dashboard. A clear error message means you have done today properly.'
], ['A dashboard with private, live figures: static or dynamic?', 'Dynamic, since it is personal and must be fresh. A public "About" page is a perfect static one.'],
'https://nextjs.org/learn');

N('2027-03-12', 'Speaking an answer is a different skill from knowing it. Today you train the mouth, not the memory.', [
  'React is a library for UI. Next.js is a framework around it with opinions on routing, rendering and data. Give one case where you would not need Next.js.',
  'File-based routing, nested layouts, server-first components, streaming. Four phrases, each with an example from your own app.',
  'Say why TypeScript helps a team: safer refactors, autocomplete, and types that act as documentation that cannot go stale.',
  'Describe one request from click to database, and mention where you check who the user is.'
], ['What do you say when you do not know?', '"I have not used that yet. My guess would be this, and I would check it like so." Honest and curious beats bluffing.'],
'https://roadmap.sh/questions/react');

N('2027-03-13', 'There are only two hard things in computer science: cache invalidation, naming things, and off-by-one errors.', [
  'Finish the oldest open Next.js day before you read on. Caching makes far more sense with a working app in front of you.',
  'Static pages are made ahead and shared by everyone. Reading cookies, headers or search params makes a page dynamic, because the answer depends on the visitor.',
  'Time-based says "at most this old". On-demand says "it changed, refresh now", using revalidatePath or revalidateTag after a mutation.',
  'Wrap the slow part in <Suspense fallback> and the rest of the page arrives first. The user sees something useful straight away.'
], ['You add an employee but the list still shows the old data. Why?', 'Something cached the old result. Revalidate that path or tag after the mutation, or call router.refresh() from the client.'],
'https://nextjs.org/docs/app/getting-started/caching',
`<h1>Dashboard</h1>
<Suspense fallback={<ChartSkeleton />}>
  <SlowSalaryChart />
</Suspense>`);

/* ---------- Phase 6: database depth ---------- */
N('2027-03-14', 'A join is a matchmaker. It introduces rows from two tables who have an ID in common.', [
  'One person has one passport, one department has many people, many students take many courses. The last kind needs a third table in the middle.',
  'INNER JOIN keeps only the matches. An employee without a department disappears from the result.',
  'LEFT JOIN keeps everyone on the left and fills the gaps with NULL. That also gives you a trick: LEFT JOIN plus IS NULL finds the ones with no match.',
  'Short aliases (e, d) keep queries readable. Forget the ON condition and 100 rows times 100 rows becomes 10,000.'
], ['How do you find departments with no employees?', 'LEFT JOIN employees and keep the rows WHERE e.id IS NULL.'],
'https://sqlbolt.com/lesson/select_queries_with_joins',
`SELECT e.name, d.name AS department
FROM employees e
LEFT JOIN departments d ON d.id = e.department_id
ORDER BY d.name, e.name;`);

N('2027-03-15', 'Store each fact once. If the department\'s name lives in 200 rows, one day 199 of them will be right.', [
  'Each column holds one value, and every column describes the key. If you type the same text twice, it probably wants its own table.',
  'UNIQUE blocks duplicates and CHECK (salary > 0) blocks nonsense. Constraints hold even when a buggy script skips your API.',
  'ON DELETE decides what happens to the children: RESTRICT refuses, CASCADE deletes them too, SET NULL lets them go. Be careful with CASCADE.',
  'DECIMAL(10,2) for money. DATE for birthdays, DATETIME for moments. Store times in UTC and convert when displaying.'
], ['When is it fine to break normalisation?', 'When you measured a real reading problem, or need a historic copy, like the price at the time of an order.'],
'https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html',
`ALTER TABLE employees
  ADD CONSTRAINT chk_salary CHECK (salary > 0),
  ADD CONSTRAINT fk_department FOREIGN KEY (department_id)
    REFERENCES departments(id) ON DELETE SET NULL;`);

N('2027-03-16', 'A transaction is a wedding, not a date: everybody says yes, or nobody goes home married.', [
  'Atomic: all or nothing. Consistent: rules always hold. Isolated: others do not see half-finished work. Durable: once committed, it survives a power cut.',
  'START TRANSACTION, do the work, then COMMIT or ROLLBACK. Keep it short, since open transactions hold locks and make others wait.',
  'Indexes speed up reading and slow down writing, because each insert must update them too. A composite index works from its left-most column.',
  'Put EXPLAIN before a SELECT. type: ALL means it read the whole table; key shows which index it chose.'
], ['You have an index on (department_id, salary). Does WHERE salary > 50000 use it well?', 'Generally not. It is like a phone book sorted by surname when you know only the first name.'],
'https://dev.mysql.com/doc/refman/8.4/en/commit.html',
`START TRANSACTION;
UPDATE accounts SET balance = balance - 500 WHERE id = 1;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT; -- or ROLLBACK if anything went wrong`);

N('2027-03-17', 'SQL injection is over 25 years old and still works, because somebody somewhere is still joining strings together.', [
  'Opening a connection is slow, so a pool keeps several ready and lends them out, like trolleys at a supermarket.',
  'Send the query with ? marks and the values separately. The database treats values as data only, whatever they contain.',
  'pool.execute returns [rows, fields], so destructure the first. For a transaction take one connection, and release it in finally.',
  'Turn ER_DUP_ENTRY into a 409. Everything unexpected goes to the logs and leaves as a plain 500, with no SQL in the message.'
], ['Can you use ? for a column name in ORDER BY?', 'No, placeholders are for values. Pick the column from a fixed allowlist in your code.'],
'https://sidorares.github.io/node-mysql2/docs',
`import mysql from 'mysql2/promise';
const pool = mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 10 });

const [rows] = await pool.execute(
  'SELECT id, name FROM employees WHERE department_id = ?',
  [departmentId]
);`);

N('2027-03-18', 'An aggregation pipeline is a factory line. Raw documents go in at one end and an answer drops out at the other.', [
  '$set changes fields, $inc adds, $push appends, $addToSet appends only if new, $pull removes. Without an operator, updateOne simply refuses.',
  '{ skills: "Postman" } matches if the array contains it. Use $elemMatch when a single element must meet several conditions.',
  'Return only the fields the screen needs. Mixing 1 and 0 in one projection is not allowed, except for _id.',
  '$match filters, $group totals, $project shapes, $sort orders, $lookup joins. Put $match first so that later stages handle less and an index can help.'
], ['What is the SQL translation of $match and $group?', '$match before $group is WHERE, $group is GROUP BY, and $match after $group is HAVING.'],
'https://www.mongodb.com/docs/manual/core/aggregation-pipeline/',
`db.tasks.aggregate([
  { $match: { status: "done" } },
  { $group: { _id: "$projectId", finished: { $sum: 1 } } },
  { $sort: { finished: -1 } },
  { $limit: 5 }
])`);

N('2027-03-19', 'Finding a name in a phone book takes seconds. Finding a number in the same book takes all day. That is indexing.', [
  'For a compound index remember ESR: Equality fields first, then Sort, then Range. It is a strong rule of thumb.',
  'A unique index is the only real defence against duplicates. Checking first in code fails when two requests arrive together.',
  '.explain("executionStats"): COLLSCAN means it read everything, IXSCAN means it used an index. Compare documents examined with documents returned.',
  'skip and limit are simple but slow down on deep pages. Cursor paging ("after this _id") stays fast and does not shift when new rows arrive.'
], ['It examined 50,000 documents and returned 10. What does that say?', 'The query is doing far too much work. An index that fits the filter would bring those numbers close together.'],
'https://www.mongodb.com/docs/manual/indexes/',
`db.employees.createIndex({ dept: 1, joinedAt: -1 })
db.employees.find({ dept: "QA" }).sort({ joinedAt: -1 }).explain("executionStats")`);

N('2027-03-20', 'Mongoose is wonderful, and it charges for its services. Learn to read the bill.', [
  'Schema validation is the last gate before the database. Keep request validation too, because it gives friendlier messages earlier.',
  'pre("save") is a good home for hashing passwords. It does not run on updateOne or findByIdAndUpdate, which has surprised a great many people.',
  'populate runs extra queries. Populating inside a loop is worst of all: populate once on the whole query.',
  '.lean() returns plain objects without Mongoose features. It is faster and lighter for read-only lists, but has no save() and no virtuals.'
], ['When should you not use lean()?', 'When you plan to change and save the document, or rely on virtuals, getters or instance methods.'],
'https://mongoosejs.com/docs/tutorials/lean.html');

N('2027-03-21', 'Using two databases because you can is like carrying two umbrellas. Sometimes right, mostly heavy.', [
  'Salaries, permissions and assignments must agree with each other. Foreign keys and constraints make that the database\'s job.',
  'Activity logs, settings and form answers vary in shape. Documents take that in their stride.',
  'If several records must change together, put them in the same database. A transaction cannot stretch across MySQL and MongoDB.',
  'List your five busiest screens and the query behind each. If most need joins and totals, you have your answer.'
], ['How do you defend using both in one project?', 'Give each a clear reason, for example MySQL for core records and MongoDB for flexible logs, and admit the cost: two things to run and no shared transactions.'],
'https://www.mongodb.com/docs/manual/data-modeling/');

N('2027-03-22', 'Until now your users vanished each time the server restarted. Today they get a permanent address.', [
  'Store the email, hash, role and timestamps. Mark the hash select: false in Mongoose so ordinary queries never return it.',
  'Lower-case and trim the email before saving. Put a unique index behind it and turn the duplicate error into a 409.',
  'Hash in one place only. Hashing in both the service and a hook gives you a hash of a hash, and nobody can log in.',
  'The token proves who they were when it was issued. For sensitive actions, look the user up again, as their role may have changed.'
], ['How do you prevent duplicate emails when two sign-ups arrive together?', 'With the unique index. Both may pass your "exists?" check, but the database lets only one insert through.'],
'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html');

N('2027-03-23', 'Nobody has ever read row 40,000. Send twenty, and be ready to send the next twenty.', [
  'Offset paging allows "jump to page 7". Cursor paging gives smooth endless scrolling. Admin tables like the first, feeds the second.',
  'Convert page and limit to numbers, set defaults, and cap the limit at something like 100. Otherwise ?limit=9999999 is an attack.',
  'Accept only sort fields from your own list. This prevents injection and avoids sorting on columns with no index.',
  'Return { data, meta: { page, limit, total } } so the UI can draw its buttons without guessing.'
], ['What should page=-3 return?', 'Either a 400 with a clear message, or fall back to page 1. Pick one and be consistent. Never let it reach the database.'],
'https://use-the-index-luke.com/no-offset',
`const SORTABLE = { name: 'name', salary: 'salary', joined: 'joined_at' };

const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
const orderBy = SORTABLE[req.query.sort] ?? 'name';
const offset = (page - 1) * limit;`);

N('2027-03-24', 'Documentation is a love letter to the next developer. Quite often, that is you in three months.', [
  'One line of purpose for each endpoint, then parameters, body and possible replies. Say what it is for, not just what it is called.',
  'People copy examples before they read text. Give one real success and one real failure for each endpoint.',
  'Say which endpoints need a token, which role, and how to get one. This is the first place newcomers get stuck.',
  'OpenAPI is a standard file that describes your API. Swagger UI turns it into a page where people can try it out.'
], ['How do you keep docs from going stale?', 'Keep them in the same repository, update them in the same pull request, and check the examples with tests.'],
'https://learn.openapis.org/',
`paths:
  /employees/{id}:
    get:
      summary: Get one employee
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer } }
      responses:
        '200': { description: The employee }
        '404': { description: No employee with this id }`);

N('2027-03-25', 'A test that passes only on Tuesdays is not a test, it is a horoscope. Isolation makes it science.', [
  'Use a separate database with its own URL. Add a guard that refuses to run unless the name contains "test". One day it will save you.',
  'Each test creates what it needs. Tests that depend on one another fail in packs, and hide the real cause.',
  'Send real HTTP requests to the app with Supertest: create, read back, update, delete, then confirm the 404.',
  'Clean before each test, not only after. If a run crashes midway, the next one still starts fresh. Close connections at the end or the runner hangs.'
], ['Unit or integration test for "duplicate email returns 409"?', 'Integration. The behaviour depends on the unique index, so a mocked database would prove nothing.'],
'https://github.com/forwardemail/supertest#readme',
`import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

test('rejects a duplicate email', async () => {
  const body = { name: 'Asha', email: 'asha@example.com' };
  await request(app).post('/api/v1/employees').send(body).expect(201);
  const res = await request(app).post('/api/v1/employees').send(body);
  assert.equal(res.status, 409);
});`);

N('2027-03-26', 'You can now talk to two very different databases. That makes you bilingual.', [
  'Write a LEFT JOIN and a transaction from memory. Two minutes, no peeking.',
  'Name the stages you would use for "top 5 projects by finished tasks", then say which index would help.',
  'Mongoose maps objects and guards their shape; mysql2 hands you raw rows and full control. Say when you would want each.',
  'Give your choice in one breath: "I chose X because our main queries do Y, and I accept Z as the cost."'
], ['What is the N+1 problem?', 'One query for a list, then one more for each item. 100 employees means 101 queries. Fix it with a join, $lookup, populate or an IN query.'],
'https://roadmap.sh/questions/sql');

N('2027-03-27', 'Tomorrow the big build starts. Today you sharpen the axe, and maybe take a nap.', [
  'Finish the exercise that the main project depends on. The others can stay unticked with no guilt at all.',
  'Reproduce the bug first, then fix it. If you cannot make it happen on demand, you cannot know that it has gone.',
  'Explain the confusing idea aloud to an empty chair. The point where you begin waving your hands is the real gap.',
  'Write the backlog as things a user can do: "An admin can add an employee." Small, testable and motivating.'
], ['How do you pick the most important unfinished item?', 'Ask which one would block next week if it stayed unfinished. Do that one.'],
'https://roadmap.sh/full-stack');
