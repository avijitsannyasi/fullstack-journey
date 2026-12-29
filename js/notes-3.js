/* ---------- Phase 7: the main project ---------- */
N('2027-03-28', 'Every failed side project died of the same illness: "and it could also...". Your cure is a short list called non-goals.', [
  'Write one sentence: who has which problem, and what gets better. Then the roles, such as admin and employee, and what each one needs.',
  'The MVP is the smallest version that solves the problem from start to finish. List the non-goals too, so you can say "later" with a clear conscience.',
  'Tell the journey as a story: the admin logs in, adds Asha, creates a project, assigns a task. Each verb is a screen or a button.',
  'Decide now, with a reason. One database for the whole project is a perfectly professional answer.'
], ['How do you know the scope is realistic?', 'Count screens and endpoints and compare them with 14 days of about 2 hours each. If it looks just possible, cut a third.'],
'https://www.atlassian.com/agile/product-management/minimum-viable-product');

N('2027-03-29', 'Lay the pipes before you paint the walls. An empty app that deploys beats a pretty one that does not.', [
  'The frontend shows, the backend decides. If a rule matters, it lives in the backend, even if the frontend repeats it for comfort.',
  'Check your environment variables at startup and stop at once if one is missing. A clear crash now beats a strange bug at midnight.',
  'Reuse the structure you practised: routes, controllers, services, models. Boring and familiar is fast.',
  'main always works, and each feature gets a branch. Start the README today with three lines, and let it grow.'
], ['Monorepo or two repositories?', 'A monorepo keeps matching frontend and backend changes in one commit. Two repositories deploy more separately. Alone, a monorepo is usually simpler.'],
'https://12factor.net/',
`staffhub/
  api/   src/{routes,controllers,services,models,middleware}
  web/   app/  features/  lib/
  README.md
  .gitignore`);

N('2027-03-30', 'Code can be rewritten in an afternoon. Data stays with you for years. Give it your best hour.', [
  'Keep the login account and the employee record apart if someone may be an employee without a login. Decide now, as it is painful later.',
  'One department has many employees. Protect the link: what should happen when a department with people in it is deleted?',
  'A project has many tasks, and each task has one assignee. If tasks may have several, you need a join table.',
  'Index the columns you filter and join on: email, department_id, assignee_id, status. Skip the rest until you can measure a need.'
], ['Why write a seed script?', 'Anyone can get a realistic app in one command. It helps you, your tests, and the recruiter who clones your repository.'],
'https://dbdiagram.io/');

N('2027-03-31', 'You have built each of these pieces before. Today is assembly day, so put some music on.', [
  'Register, login, and "who am I" (GET /auth/me). The frontend calls the last one on load to restore the session.',
  'Copy the shape of your practice API, not its shortcuts. Add paging from the first day.',
  'Same pattern as employees. If you are copying and pasting a lot, notice what differs: that is the real design.',
  'Changing a status deserves its own rule. May a task go from "done" back to "todo"? Decide in the service, not in the UI.'
], ['Should deleting an employee really delete the row?', 'Often a soft delete is better: set status to "left" or fill deletedAt. Old tasks keep their history.'],
'https://expressjs.com/en/guide/routing.html');

N('2027-04-01', 'Put on a black hat for two hours. Try to break into your own app before anyone else does.', [
  'Turn your permission table into middleware, and deny by default. A forgotten route should be closed, not open.',
  'Log in as employee 7 and ask for employee 8. If you see any data, you have found the most valuable bug of the week.',
  'Allow only known fields. If a user can PATCH their own profile with "role": "admin", you have a mass-assignment hole.',
  'All errors leave through one door in one shape. Check that a 500 reveals no SQL, no stack trace and no file path.'
], ['404 or 403 when someone asks for a record they do not own?', 'Both are used. 403 is clear; 404 also hides that the record exists. Choose by how sensitive that fact is.'],
'https://owasp.org/API-Security/editions/2023/en/0x11-t10/');

N('2027-04-02', 'This is your home ground. Four years of frontend experience are about to make this look easy.', [
  'Use route groups: (auth) for login and register with no sidebar, (app) for everything behind the login.',
  'Start at 360 pixels wide and grow. A sidebar that turns into a menu on phones is enough; do not over-design it.',
  'Add autocomplete="email" and autocomplete="current-password" so password managers work. Users feel it even if they never notice it.',
  'Build Field, Button, Table and EmptyState once. Those four carry nearly every screen you have planned.'
], ['Which screens do people forget to design?', 'Empty, loading and error. They are also the first ones a recruiter sees in a fresh demo.'],
'https://nextjs.org/docs/app/getting-started/layouts-and-pages');

N('2027-04-03', 'The front and back of your app are about to shake hands. Expect one awkward moment, and it will be CORS.', [
  'One client, one base URL, one error type. If you see fetch( inside a component, move it.',
  'There are three states, not two: unknown, logged in and logged out. Treating "unknown" as "logged out" causes that ugly flash of the login page.',
  'Skeletons that match the final layout feel quicker than spinners. Every error needs a "Try again" button.',
  'Disable while sending, show field errors from the server, and keep what the user typed if it fails. Losing their text is unforgivable.'
], ['The token expires while someone is filling in a long form. What should happen?', 'Ideally a silent refresh. If not, ask them to log in and keep their draft. Never just throw the form away.'],
'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS');

N('2027-04-04', 'Until today you had features. After today you have a product, because someone can finish something with it.', [
  'Use the same form for create and edit, with different starting values. Two forms will drift apart within a week.',
  'Ask only for what is needed to begin. A name and an owner are enough; the rest can come later.',
  'Let the user search for people by name, not type an ID. Show who already has how many tasks if you have time.',
  'Optimistic updates feel instant: change the screen first and undo it if the server says no. Tell the user when you undo.'
], ['How do you know that a workflow is truly complete?', 'Do it from a new account, without touching the database or the URL bar. If you get stuck, so will they.'],
'https://react.dev/reference/react/useOptimistic');

N('2027-04-05', 'A dashboard should answer a question, not decorate a page. Which question does your admin ask every morning?', [
  'Wait about 300 ms after the last key press before searching. Keep filters in the URL so that a search can be shared and survives a refresh.',
  'Go back to page 1 whenever a filter changes. Otherwise people land on page 7 of a two-page result.',
  'Let the database count. Fetching all rows to use .length works in the demo and dies in production.',
  '"No employees yet" and "No results for Asha" are different messages. The first needs an Add button, the second a Clear button.'
], ['Why keep filters in the URL and not only in state?', 'Refresh, back button, bookmarks and sharing all work for free. The URL is the most underrated state manager.'],
'https://nextjs.org/docs/app/api-reference/functions/use-search-params');

N('2027-04-06', 'You cannot test everything. A good test plan is the art of worrying about the right things.', [
  'Unit tests check one function, integration tests check pieces together, end-to-end tests drive the real app. Many of the first, some of the second, a few of the last.',
  'For each feature write the happy path, the most likely mistake and the most harmful one. Three lines each will do.',
  'Tests create their own data with unique names. Relying on "the user that is always there" works until it is not there.',
  'Keep a list of the ten things that must work before each release. Whenever a bug escapes, add one line.'
], ['You have time for three tests only. Which?', 'Login, the main create flow, and one permission check. If any of those fail, nothing else matters.'],
'https://martinfowler.com/articles/practical-test-pyramid.html');

N('2027-04-07', 'Playwright is a tireless intern who uses your app in three browsers and sends you screenshots of every mistake.', [
  'The webServer setting starts your app for you, and baseURL keeps tests short. trace: "on-first-retry" records what happened.',
  'Prefer getByRole and getByLabel. expect(locator).toBeVisible() waits and retries by itself, so you never need a fixed pause.',
  'Log in once in a setup step and reuse the saved state in other tests. Keep one test that uses the real login form.',
  'Create with a unique name, find it, edit it, delete it. The test cleans up after itself just by being complete.'
], ['A test fails only sometimes. What are the usual causes?', 'Fixed waits, shared data between tests, or checking before the page is ready. Web-first assertions fix most of them.'],
'https://playwright.dev/docs/intro',
`test('admin can add an employee', async ({ page }) => {
  const name = 'Test ' + Date.now();
  await page.goto('/employees');
  await page.getByRole('link', { name: 'Add employee' }).click();
  await page.getByLabel('Name').fill(name);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name })).toBeVisible();
});`);

N('2027-04-08', 'Quality is a hundred small things nobody notices, until one of them is missing.', [
  'Run the whole collection against a fresh database. Any request that needs manual preparation is a hidden bug in your setup.',
  'Check 360, 768 and 1280 pixels. Tables are the usual culprits: let them scroll in their own box, not the whole page.',
  'Put the mouse away and use Tab and Enter. Can you see where you are? Does every input have a label? Is the contrast strong enough?',
  'Every action deserves an answer: saved, failed, or still working. Silence makes people click again.'
], ['You found 20 issues. Which five come first?', 'Those that block a main journey, then those that lose data, then those that confuse. Cosmetic ones go last.'],
'https://www.w3.org/WAI/test-evaluate/preliminary/');

N('2027-04-09', 'Pack the suitcase the night before. Deploying is stressful only if you are still looking for your passport.', [
  'List every variable each app needs. Create new secrets for production; never reuse the ones from development.',
  'Allow connections from your host, use a database user with limited rights, and take a backup before the first release.',
  'Allow exactly your frontend\'s address, with https and no slash at the end. A trailing slash is a famous one-hour bug.',
  'Run the production build locally. Listen on process.env.PORT, and check that your logs say something useful at startup.'
], ['How do you check that no secret was ever committed?', 'Search the history, not just the files, for example with git log -p -S "SECRET" or a tool like gitleaks. GitHub can scan for secrets too.'],
'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning');

N('2027-04-10', 'Somewhere on the internet there is about to be an address that opens something you made. Enjoy that.', [
  'Connect the repository, set the variables, deploy. Every push can now publish itself, so keep main healthy.',
  'Deploy the backend first, because the frontend needs its address. Call /health before anything else.',
  'Run migrations and create the first admin on purpose, not with a password everyone knows from the seed file.',
  'A smoke test takes five minutes: open, log in, create, edit, log out, on your phone using mobile data.'
], ['Production is broken five minutes after a release. First step?', 'Roll back to the last good version, then investigate calmly. Users need a working app more than a quick explanation.'],
'https://nextjs.org/docs/app/guides/production-checklist');

/* ---------- Phase 8: polish and interviews ---------- */
N('2027-04-11', 'Ask someone to use your app and say nothing. Those ten silent minutes are worth a month of guessing.', [
  'Fix what stops people first. A crash on a main path beats ten uneven margins.',
  'Better spacing, fewer colours and clearer button labels lift an app more than any animation.',
  'Look at each screen with no data, slow data and failed data. Chrome\'s network throttling makes this easy.',
  'If it is "Employees" in the menu, it must not be "Staff" in the title. One thing, one name, everywhere, including the code.'
], ['When do you stop polishing?', 'When the main journeys work well and the rest is taste. A finished project with small flaws beats a perfect one nobody can see.'],
'https://lawsofux.com/');

N('2027-04-12', 'Recruiters give your README about a minute. Win the first ten seconds with a picture and a live link.', [
  'First line: what it is and for whom. Next: live link, screenshot, and a demo login with limited rights.',
  'List what a user can do, not which libraries you installed. Two or three good screenshots are enough.',
  'Add a small diagram and one short part called "Decisions": what you chose, what you rejected and why. That shows how you think.',
  'Clone it into a new folder and follow your own steps exactly. You will find the missing step within three minutes.'
], ['Which README section do juniors usually leave out?', 'Trade-offs and known limits. Including them makes you look more experienced, not less.'],
'https://www.makeareadme.com/');

N('2027-04-13', 'You use this every day at work. The job today is only to find words for what your hands already know.', [
  'React renders to a description, compares it with the last one, and commits only the differences. Keys and element types guide that comparison.',
  'Have one story ready about a real dependency-array bug you fixed. Stories are remembered; definitions are not.',
  'Local first, then lifted, then Context, and a library only when the pain is real. Server data is its own category.',
  'Explain how you would find a slow component before you explain how you would fix it. Measure, then act.'
], ['What really happens when you call setState?', 'React schedules a render, calls your component again with the new state, compares the output, then updates the DOM. Several updates in one event are batched.'],
'https://react.dev/learn/render-and-commit');

N('2027-04-14', 'Closures sound like philosophy, until you realise that every event handler you have written is one.', [
  'A function remembers the variables from where it was created. That is why handlers see your props, and why old ones can see stale props.',
  'async/await is promises in nicer clothes. Awaiting in a loop runs one by one; Promise.all runs together and fails fast.',
  'map, filter, reduce, find, some, every return without changing the original. sort and reverse do change it; toSorted is the safe one.',
  'Be ready to write one small generic and one tagged union on a whiteboard. Those two answer most TypeScript questions.'
], ['What prints first: a setTimeout of 0 or a resolved promise\'s then?', 'The promise. Microtasks run before the next timer. Order: current code, then promises, then timers.'],
'https://javascript.info/',
`function debounce(fn, delay) {
  let timer;                       // remembered by the closure
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}`);

N('2027-04-15', 'Do not recite the docs. Say "in my project, I had to decide...", and watch the interviewer lean in.', [
  'Folders are routes, layouts persist, special files handle loading and errors. Draw your own app\'s tree as proof.',
  'Best short answer: "Server by default, client where there is interaction, and I keep the client parts small."',
  'State which version you used, since the defaults changed. Knowing that they changed is itself a strong signal.',
  'Say when you used a Route Handler and when Express. "Because Express already owned the business rules" is an excellent reason.'
], ['What is hydration, and what causes a mismatch?', 'React attaches itself to server-made HTML. If the first browser render differs, for example because of Date.now() or window, you get a mismatch.'],
'https://nextjs.org/docs/app');

N('2027-04-16', 'If you can walk one request from the browser to the database and back, you can answer half of all backend questions.', [
  'Name the order: security headers, CORS, body parser, auth, validation, controller, 404, error handler. Then say why it is in that order.',
  'Prepare the pairs people mix up: 401 and 403, 400 and 409, PUT and PATCH, 200 and 204.',
  'Explain it with your own permission table. Add the ownership check, because many candidates forget it.',
  'One schema for each payload, one error format, one error handler. "One" is the word that makes it sound designed.'
], ['How would you make a slow endpoint faster?', 'Measure first. Then look for missing indexes, N+1 queries, too much data returned, and finally caching.'],
'https://roadmap.sh/questions/nodejs');

N('2027-04-17', 'Database questions are rarely about syntax. They are about whether you know what your query costs.', [
  'Draw two circles for joins, then talk about indexes: what they speed up, what they slow down, and how you check with EXPLAIN.',
  'Give the money-transfer example, then one from your own project. Two examples prove you did not memorise it.',
  'Write $match, $group, $sort by hand once more. Say why $match goes first.',
  'One sentence is enough: "Embed what is read together and stays small; reference what is shared or grows."'
], ['Second-highest salary, a true classic. How?', 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees). Then mention DENSE_RANK for the general case.'],
'https://www.hackerrank.com/domains/sql');

N('2027-04-18', 'Two merge conflicts walk into a bar. You are the barman: listen to both sides, then decide.', [
  'A conflict only means two people changed the same lines. Read both, keep the intention of each, run the tests, commit.',
  'Small pull requests, a clear title, what and why, how to test it. Reviewers approve what they can understand.',
  'Describe your own project: which logic you unit-tested, which endpoints you integration-tested, which journey you automated.',
  'Role-based locators and auto-waiting assertions are the two ideas behind reliable Playwright tests. Say those and give an example.'
], ['Merge or rebase?', 'Merge keeps history as it happened. Rebase makes a straight line but rewrites commits, so avoid it on branches others use.'],
'https://learngitbranching.js.org/');

N('2027-04-19', 'Your resume is not your life story. It is a trailer, and its only job is to sell a ticket to the interview.', [
  'Action, what, result: "Cut dashboard load time from 4 s to 1.5 s by splitting bundles." Use real numbers only; if you have none, describe the effect.',
  'Four years of React comes first. List backend skills as project experience. It is true, and it is still impressive.',
  'Two lines: the problem it solves and the most interesting technical decision. Then the live link and the code.',
  'One column, ordinary headings, real text, saved as PDF. Copy the text into a plain editor: if it reads well there, a machine can read it too.'
], ['How do you test each line of your resume?', 'Ask yourself "tell me more about that". If you cannot talk for two minutes, rewrite the line or remove it.'],
'https://www.techinterviewhandbook.org/resume/');

N('2027-04-20', 'Your GitHub profile is a shop window. Three nice things on display beat forty dusty boxes.', [
  'Pin the main project first, then two others that each show a different skill. Archive or hide the half-finished ones.',
  'Each pinned repository needs a description, a live link, topics and a README with a picture.',
  'Look through old repositories too. Anything that leaked must be changed at its source; deleting the commit is not enough.',
  'Who you are, what you build with, what you are looking for, how to reach you. Four lines. Animated banners are optional, and so is reading them.'
], ['Do recruiters care about the green squares?', 'Very little. One clear, working project tells them far more than a full contribution graph.'],
'https://docs.github.com/en/account-and-profile');

N('2027-04-21', 'Applying is a numbers game with a memory. The memory part is a simple table, and most people skip it.', [
  'Search "React developer", "frontend engineer", "MERN" and "full stack Next.js". The same job hides behind different names.',
  'If you match about 60 to 70 percent of the requirements, apply. Job descriptions are wish lists.',
  'Change the two-line summary and the order of skills to fit each role. Ten minutes each, never a full rewrite.',
  'Company, role, link, date, status, next step. Follow up politely after about a week. The notes box below is a good place to begin.'
], ['Cold application or referral?', 'A referral, whenever you can. A short, friendly message to a former colleague often does more than twenty forms.'],
'https://www.techinterviewhandbook.org/software-engineering-interview-guide/');

N('2027-04-22', 'The first time you tell your story should not be the time that counts.', [
  'Present, past, future in 90 seconds: what you do now, what led there, what you want next and why this role fits.',
  'Pick one achievement and one difficulty. Speak well of your current workplace, whatever the truth is.',
  'Problem, demo, architecture, one hard decision, what you would do differently. Five minutes, then stop and let them ask.',
  'There is no perfect answer. Name two options, choose one, say what you give up. That is the whole skill.'
], ['How do you answer "What is your weakness?"', 'Name a real one that is not fatal, and show what you do about it: "Backend was my gap, so I built and deployed this project."'],
'https://www.techinterviewhandbook.org/behavioral-interview/');

N('2027-04-23', 'A weak spot you have named is already half repaired. Today you do the other half.', [
  'Choose by how often it appears in job adverts, not by how much it annoys you.',
  'Read one official page, then write one small example with the page closed. In that order.',
  'Pick a fix you can mention in an interview: a missing index, an unhandled error, a slow list.',
  'Explain the topic aloud again, or answer the flashcards from that phase. Do it once more tomorrow, because forgetting happens overnight.'
], ['What if you find ten gaps?', 'Good, you can see clearly now. Fix the top three and write the rest into your next 30 days.'],
'https://roadmap.sh/full-stack');

N('2027-04-24', 'Scroll back to 30 December and look at that first tick. You are not the same developer any more.', [
  'Skipped days are information, not failure. Is there a pattern, such as Fridays, or databases?',
  'Open the project as a stranger. Write down the one thing you would proudly show, and the one thing to improve.',
  'Few replies suggest the resume needs work. Replies but no offers suggest interview practice. The numbers tell you what to train.',
  'One goal for skills, one for applications, one for rest. Three goals fit in a life; ten do not.'
], ['What is the best next step after a roadmap?', 'Use it on something real. Another roadmap would be comfortable, but it would also be hiding.'],
'https://roadmap.sh/');

N('2027-04-25', 'The finish line turns out to be a starting line with better shoes.', [
  'Play your January recording. You may cringe a little. That feeling is measurable progress.',
  'Send the applications you have been polishing. "Good enough and sent" beats "perfect and saved as draft".',
  'Something like three short sessions a week keeps skills alive without eating your evenings. Choose what you could keep up in a bad week.',
  'A two-line message to whoever answered your questions or gave you quiet time. It costs a minute, and they will remember it.'
], ['What should you do this evening?', 'Nothing technical. Close the laptop and celebrate.'],
'https://roadmap.sh/');
