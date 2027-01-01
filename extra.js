/* JavaScript basics, hints and explanations, job practice, project guides */

LESSONS.unshift(
{
id: 'js-functions', group: '0. JavaScript you need', title: 'A. Variables and arrow functions',
learn: R`
React is JavaScript. Learn these four small things first and everything else becomes easier.

~~~
const name = 'Sara';      // cannot be given a new value
let age = 20;             // can change

function double(n) { return n * 2; }
const triple = (n) => n * 3;        // arrow function, same idea

const text = name + ' is ' + age;
const label = age >= 18 ? 'adult' : 'child';   // short if / else
~~~

- Use [[const]] by default.
- An arrow function without curly braces returns the value directly.
- With curly braces you must write [[return]].

The part called [[App]] only shows your result on screen. You will learn it in lesson 1.`,
task: 'Write an arrow function addTax that takes a price and returns the price plus 5 percent.',
start: R`
const addTax = (price) => {
  return price;
};

function App() {
  return <p>{addTax(100)} and {addTax(200)}</p>;
}`,
solution: R`
const addTax = (price) => price + price * 0.05;

function App() {
  return <p>{addTax(100)} and {addTax(200)}</p>;
}`,
check: R`
assert(text().includes('105 and 210'), 'addTax(100) should be 105 and addTax(200) should be 210.');
assert(src.includes('=>'), 'Use an arrow function.');`,
hint: '5 percent of price is price * 0.05.',
why: 'The arrow function has no curly braces, so the result of price + price * 0.05 is returned.'
},
{
id: 'js-arrays', group: '0. JavaScript you need', title: 'B. map, filter and reduce',
learn: R`
These three are used in almost every React app. None of them changes the original array.

~~~
const nums = [1, 2, 3, 4];

nums.map((n) => n * 10);                 // [10, 20, 30, 40]  change each one
nums.filter((n) => n > 2);               // [3, 4]            keep some
nums.reduce((sum, n) => sum + n, 0);     // 10                combine into one
nums.find((n) => n === 3);               // 3                 first match
~~~

In [[reduce]], [[sum]] is the running result and [[0]] is where it starts.`,
task: 'Make total = the sum of all prices, and cheap = the names of items under 20 joined with a comma.',
start: R`
const items = [
  { name: 'Pen', price: 5 },
  { name: 'Bag', price: 80 },
  { name: 'Book', price: 15 },
];

const total = 0;
const cheap = '';

function App() {
  return <p>Total {total}. Cheap: {cheap}</p>;
}`,
solution: R`
const items = [
  { name: 'Pen', price: 5 },
  { name: 'Bag', price: 80 },
  { name: 'Book', price: 15 },
];

const total = items.reduce((sum, item) => sum + item.price, 0);
const cheap = items.filter((i) => i.price < 20).map((i) => i.name).join(', ');

function App() {
  return <p>Total {total}. Cheap: {cheap}</p>;
}`,
check: R`
assert(text().includes('Total 100.'), 'Total should be 100.');
assert(text().includes('Cheap: Pen, Book'), 'Cheap should be: Pen, Book');
assert(src.includes('reduce') && src.includes('filter') && src.includes('map'), 'Use reduce, filter and map.');`,
hint: 'For cheap: filter first, then map to names, then join(", ").',
why: 'reduce adds each price to sum. filter keeps the cheap items, map takes only their names, join makes one string.'
},
{
id: 'js-objects', group: '0. JavaScript you need', title: 'C. Objects, destructuring, spread',
learn: R`
~~~
const user = { name: 'Ali', city: 'Dubai' };

const { name, city } = user;               // destructuring: take values out
const older = { ...user, age: 30 };        // spread: copy, then add or change

const list = [1, 2];
const more = [...list, 3];                 // [1, 2, 3]
const [first, second] = list;              // works with arrays too

const town = user.address?.town ?? 'none'; // ?. safe access, ?? fallback
~~~

React state is updated with copies, so spread is very important.`,
task: 'Make updated: a copy of user with age 31 and a new property job set to "Developer". Do not change user.',
start: R`
const user = { name: 'Mia', age: 30 };

const updated = user;

function App() {
  const { name, age, job } = updated;
  return <p>{name}, {age}, {job}. Old age: {user.age}</p>;
}`,
solution: R`
const user = { name: 'Mia', age: 30 };

const updated = { ...user, age: 31, job: 'Developer' };

function App() {
  const { name, age, job } = updated;
  return <p>{name}, {age}, {job}. Old age: {user.age}</p>;
}`,
check: R`
assert(text().includes('Mia, 31, Developer. Old age: 30'), 'Expected: Mia, 31, Developer. Old age: 30');
assert(src.includes('...user'), 'Use ...user to copy.');`,
hint: 'Start with { ...user, and then write the changes.',
why: '...user copies every property. Properties written after it replace the copied ones, and the original stays the same.'
},
{
id: 'js-async', group: '0. JavaScript you need', title: 'D. Promises, async and await',
learn: R`
Getting data takes time. A [[promise]] is a result that arrives later. [[await]] waits for it inside an [[async]] function.

~~~
async function load() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error.message);
  }
}
~~~

The App below already waits for your function and shows what it returns.`,
task: 'Finish greet: await both getName() and getCity(), and return "Hi NAME from CITY".',
start: R`
const getName = () => Promise.resolve('Lee');
const getCity = () => Promise.resolve('Pune');

async function greet() {
  return '';
}

function App() {
  const [message, setMessage] = useState('');
  useEffect(() => { greet().then(setMessage); }, []);
  return <p>{message}</p>;
}`,
solution: R`
const getName = () => Promise.resolve('Lee');
const getCity = () => Promise.resolve('Pune');

async function greet() {
  const name = await getName();
  const city = await getCity();
  return 'Hi ' + name + ' from ' + city;
}

function App() {
  const [message, setMessage] = useState('');
  useEffect(() => { greet().then(setMessage); }, []);
  return <p>{message}</p>;
}`,
check: R`
await wait(150);
assert(text() === 'Hi Lee from Pune', 'Expected: Hi Lee from Pune');
assert(src.includes('await getName') || src.includes('Promise.all'), 'Use await.');`,
hint: 'const name = await getName();',
why: 'await pauses the function until the promise has a value. Promise.all can run both at the same time.'
}
);

const HELP = {
jsx: ['Put const city = ... before return, then use {city} inside the h1.', 'Anything inside { } is JavaScript. React puts its value into the page.'],
components: ['Write function Card() above App, then use <Card /> three times.', 'Each <Card /> calls the function once and puts its li in that place.'],
props: ['function Product({ name, price }) and return an li.', 'The parent passes name and price. The same component shows different data.'],
state: ['const [count, setCount] = useState(0); For minus, use Math.max(0, count - 1).', 'Calling setCount stores the new number and React runs App again. Math.max stops it going below 0.'],
updates: ['Pass a function to setScore.', 'Each function receives the newest value, so the three updates add up.'],
conditions: ['Keep a true/false state called open.', 'The button flips open. The p exists only while open is true.'],
lists: ['products.filter(...).map(...) and give each li a key.', 'filter keeps products in stock, map turns each one into an li. The key identifies it.'],
inputs: ['Keep name in state and connect value and onChange.', 'The input shows the state, and typing updates the state. Length is calculated, not stored.'],
forms: ['You need two states: the text and the list.', 'preventDefault stops the reload. A new array is made with the old tasks plus the new one.'],
immutable: ['Use map to toggle and filter to delete.', 'map returns a new array where only one task is copied and changed. filter returns a new array without it.'],
lifting: ['The celsius state belongs in App.', 'App owns the value. TempInput changes it and Result reads it, so they always agree.'],
children: ['function Accordion({ title, children }) with its own open state.', 'children is whatever is between the tags. Each Accordion has separate state.'],
effects: ['setInterval inside useEffect, and return a function that clears it.', 'The effect starts the timer once. The cleanup stops it when the component leaves the page.'],
fetch: ['Start the state as null and show Loading... while it is null.', 'The first render has no data. The effect loads it, and saving it renders the list.'],
refs: ['const inputRef = useRef(null) and <input ref={inputRef} />.', 'React puts the real input element into inputRef.current, so you can call focus on it.'],
custom: ['A hook is a normal function that calls useState and returns what you need.', 'useToggle is used twice, so there are two separate states with the same logic.'],
context: ['createContext outside the components, useContext inside Greeting.', 'App gives the value at the top. Greeting reads it directly, so Page does not pass anything.'],
reducer: ['The state can be just the number of items. Total is items * 20.', 'Buttons only say what happened. The reducer decides the new state in one place.'],
speed: ['Wrap Heavy in memo(...).', 'Heavy has no props that change, so memo skips it when App renders again.'],
router: ['Keep the page name in state.', 'Changing state swaps what is shown. A real router does the same using the address bar.'],
project: ['Build in order: form, list, delete, total, then saving. Use Number(amount).', 'items is the only important state. Total is calculated from it, and an effect saves it after each change.']
};
for (const l of LESSONS) if (HELP[l.id]) [l.hint, l.why] = HELP[l.id];

LESSONS.push(
{
id: 'p-search', group: '6. Job practice', title: 'Search filter',
learn: R`These are common live coding tasks. Try each one with a 20 minute timer, without looking at old lessons. Talk aloud as you would in an interview.`,
task: 'Show the 4 fruits in li items with an input above. Typing filters them, ignoring capital letters. If nothing matches, show a p "No results".',
start: R`
const fruits = ['Apple', 'Banana', 'Mango', 'Pineapple'];

function App() {
  return <input placeholder="Search" />;
}`,
solution: R`
const fruits = ['Apple', 'Banana', 'Mango', 'Pineapple'];

function App() {
  const [query, setQuery] = useState('');
  const found = fruits.filter((f) => f.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <input placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
      {found.length === 0 ? <p>No results</p> : <ul>{found.map((f) => <li key={f}>{f}</li>)}</ul>}
    </div>
  );
}`,
check: R`
assert($$('li').length === 4, 'Show all 4 at the start.');
await type($('input'), 'APP');
assert($$('li').map((x) => x.textContent).join() === 'Apple,Pineapple', 'APP should show Apple and Pineapple.');
await type($('input'), 'zzz');
assert(text().includes('No results'), 'Show No results.');`,
hint: 'Do not keep the filtered list in state. Calculate it.',
why: 'Only the query is state. The visible list is derived from it on every render.'
},
{
id: 'p-tabs', group: '6. Job practice', title: 'Tabs',
learn: R`Keep the data in an array and draw the tabs from it. Interviewers like to see no repeated code.`,
task: 'Buttons "HTML", "CSS", "JS". One p shows the text of the chosen tab: "Structure", "Style", "Logic". HTML is chosen first. Give the chosen button aria-selected={true}.',
start: R`
const tabs = [
  { name: 'HTML', text: 'Structure' },
  { name: 'CSS', text: 'Style' },
  { name: 'JS', text: 'Logic' },
];

function App() {
  return <div></div>;
}`,
solution: R`
const tabs = [
  { name: 'HTML', text: 'Structure' },
  { name: 'CSS', text: 'Style' },
  { name: 'JS', text: 'Logic' },
];

function App() {
  const [active, setActive] = useState(0);
  return (
    <div>
      {tabs.map((tab, i) => (
        <button key={tab.name} aria-selected={i === active} onClick={() => setActive(i)}>{tab.name}</button>
      ))}
      <p>{tabs[active].text}</p>
    </div>
  );
}`,
check: R`
assert($('p') && $('p').textContent === 'Structure', 'Show Structure first.');
await click('CSS');
assert($('p').textContent === 'Style', 'CSS should show Style.');
assert($$('button[aria-selected="true"]').map((b) => b.textContent).join() === 'CSS', 'Only the CSS button should be aria-selected.');`,
hint: 'State can be the index of the chosen tab.',
why: 'One number is enough. The text and the selected button both come from it.'
},
{
id: 'p-modal', group: '6. Job practice', title: 'Modal popup',
learn: R`Keyboard users must be able to close a popup. Listen for the Escape key in an effect, and remove the listener in the cleanup.`,
task: 'Button "Open" shows a div with role="dialog" containing "Hello" and a button "Close". The Escape key also closes it.',
start: R`
function App() {
  return <button>Open</button>;
}`,
solution: R`
function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div>
      <button onClick={() => setOpen(true)}>Open</button>
      {open && (
        <div role="dialog" aria-modal="true">
          <p>Hello</p>
          <button onClick={() => setOpen(false)}>Close</button>
        </div>
      )}
    </div>
  );
}`,
check: R`
assert(!$('[role="dialog"]'), 'The dialog should be hidden at the start.');
await click('Open');
assert($('[role="dialog"]') && text().includes('Hello'), 'Open should show the dialog.');
await click('Close');
assert(!$('[role="dialog"]'), 'Close should hide it.');
await click('Open');
document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
await wait();
assert(!$('[role="dialog"]'), 'Escape should close it.');`,
hint: 'window.addEventListener("keydown", ...) inside useEffect.',
why: 'The listener exists only while the popup is open, and the cleanup removes it.'
},
{
id: 'p-pages', group: '6. Job practice', title: 'Pagination',
learn: R`Use [[slice(start, end)]] to take one page of a list. [[Math.ceil]] gives the number of pages.`,
task: '10 items, 3 per page, in li. Buttons "Previous" and "Next", disabled at the ends. Show "Page 1 of 4".',
start: R`
const items = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

function App() {
  return <ul></ul>;
}`,
solution: R`
const items = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const SIZE = 3;

function App() {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(items.length / SIZE);
  const visible = items.slice((page - 1) * SIZE, page * SIZE);
  return (
    <div>
      <ul>{visible.map((x) => <li key={x}>{x}</li>)}</ul>
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
      <span>Page {page} of {pages}</span>
      <button disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}`,
check: R`
const shown = () => $$('li').map((x) => x.textContent).join('');
const btn = (t) => $$('button').find((b) => b.textContent === t);
assert(shown() === 'ABC' && text().includes('Page 1 of 4'), 'Start with A B C and Page 1 of 4.');
assert(btn('Previous') && btn('Previous').disabled, 'Previous is disabled on page 1.');
await click('Next'); await click('Next'); await click('Next');
assert(shown() === 'J', 'Page 4 shows only J.');
assert(btn('Next').disabled, 'Next is disabled on the last page.');`,
hint: 'items.slice((page - 1) * 3, page * 3)',
why: 'Only the page number is state. The visible items are cut from the full list.'
},
{
id: 'p-stars', group: '6. Job practice', title: 'Star rating',
learn: R`[[Array.from({ length: 5 }, (_, i) => i + 1)]] makes the numbers 1 to 5.`,
task: '5 buttons showing ☆. Clicking the third fills the first three with ★. Show "Rating: 3".',
start: R`
function App() {
  return <div></div>;
}`,
solution: R`
function App() {
  const [rating, setRating] = useState(0);
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div>
      {stars.map((n) => (
        <button key={n} aria-label={n + ' stars'} onClick={() => setRating(n)}>
          {n <= rating ? '★' : '☆'}
        </button>
      ))}
      <p>Rating: {rating}</p>
    </div>
  );
}`,
check: R`
const row = () => $$('button').map((b) => b.textContent.trim()).join('');
assert(row() === '☆☆☆☆☆', 'Start with 5 empty stars.');
await click($$('button')[2]);
assert(row() === '★★★☆☆' && text().includes('Rating: 3'), 'Third click should give 3 stars.');
await click($$('button')[0]);
assert(row() === '★☆☆☆☆', 'Clicking the first should leave one star.');`,
hint: 'A star is full when its number is less than or equal to the rating.',
why: 'One number describes all five stars.'
},
{
id: 'p-debounce', group: '6. Job practice', title: 'useDebounce hook',
learn: R`[[Debounce]] means: wait until the user stops typing, then act. It saves many server requests. The cleanup cancels the earlier timer.`,
task: 'Write useDebounce(value, delay). Show an input and "Searching: X" that updates 300 ms after typing stops.',
start: R`
function App() {
  const [query, setQuery] = useState('');
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>Searching: {query}</p>
    </div>
  );
}`,
solution: R`
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function App() {
  const [query, setQuery] = useState('');
  const slow = useDebounce(query, 300);
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>Searching: {slow}</p>
    </div>
  );
}`,
check: R`
await type($('input'), 're');
assert($('p').textContent.trim() === 'Searching:', 'It must not update at once.');
await wait(600);
assert($('p').textContent === 'Searching: re', 'After a short wait show Searching: re');`,
hint: 'setTimeout in an effect that depends on value, with clearTimeout as cleanup.',
why: 'Every key press cancels the old timer, so only the last one finishes.'
},
{
id: 'p-watch', group: '6. Job practice', title: 'Stopwatch',
learn: R`Keep the timer id in a ref: you need it later, but it is not shown on screen.`,
task: 'Show "Time: 0". Buttons "Start", "Stop", "Reset". The number goes up by 1 every 100 ms. Pressing Start twice must not make it faster.',
start: R`
function App() {
  return <p>Time: 0</p>;
}`,
solution: R`
function App() {
  const [time, setTime] = useState(0);
  const timer = useRef(null);

  function start() {
    if (timer.current) return;
    timer.current = setInterval(() => setTime((t) => t + 1), 100);
  }
  function stop() {
    clearInterval(timer.current);
    timer.current = null;
  }
  useEffect(() => stop, []);

  return (
    <div>
      <p>Time: {time}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={() => { stop(); setTime(0); }}>Reset</button>
    </div>
  );
}`,
check: R`
const now = () => Number($('p').textContent.replace('Time:', ''));
await click('Start'); await click('Start'); await wait(700);
await click('Stop');
const stopped = now();
assert(stopped >= 4 && stopped <= 10, 'After 0.7 seconds expect about 7, got ' + stopped);
await wait(300);
assert(now() === stopped, 'Stop should stop it.');
await click('Reset');
assert(now() === 0, 'Reset should give 0.');`,
hint: 'Do not start a new interval if the ref already has one.',
why: 'The ref remembers the interval between renders without causing a render.'
},
{
id: 'p-signup', group: '6. Job practice', title: 'Form validation',
learn: R`Check the values when the form is submitted and show clear messages. [[noValidate]] on the form turns off the browser's own popups so yours are used.`,
task: 'Inputs for email and password (type="password"), button "Sign up", form with noValidate. Show "Enter a valid email" if there is no @, "Password needs 8 characters" if shorter. If both are fine show "Account created".',
start: R`
function App() {
  return (
    <form noValidate>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Sign up</button>
    </form>
  );
}`,
solution: R`
function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState([]);
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    const found = [];
    if (!email.includes('@')) found.push('Enter a valid email');
    if (password.length < 8) found.push('Password needs 8 characters');
    setErrors(found);
    setDone(found.length === 0);
  }

  return (
    <form noValidate onSubmit={submit}>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Sign up</button>
      {errors.map((m) => <p key={m} role="alert">{m}</p>)}
      {done && <p>Account created</p>}
    </form>
  );
}`,
check: R`
await click('Sign up');
assert(text().includes('Enter a valid email') && text().includes('Password needs 8 characters'), 'Show both messages for an empty form.');
await type($('input[type="email"]'), 'a@b.com');
await type($('input[type="password"]'), '12345678');
await click('Sign up');
assert(text().includes('Account created') && !text().includes('Enter a valid'), 'Show Account created and no errors.');`,
hint: 'Collect the messages in an array, then save it in state.',
why: 'found is a normal array built during submit, so push is fine. It is saved to state once.'
}
);

GUIDES.push(
{
id: 'errors', group: 'When you are stuck', title: 'Common errors and fixes',
learn: R`
## Too many re-renders
You called a setter while rendering. Write [[onClick={() => setX(1)}]], not [[onClick={setX(1)}]].

## Each child should have a unique key
Add [[key={item.id}]] to the outer element inside map.

## Objects are not valid as a React child
You put an object in JSX. Show one property, for example [[{user.name}]].

## Cannot read properties of undefined
The data is not there yet. Show a loading message first, or use [[user?.name]].

## The screen does not update
You changed state directly. Make a copy with spread, map or filter.

## The effect runs again and again
A dependency is a new object on every render, or the effect sets a value it depends on.

## The effect runs twice in development
Strict Mode does this on purpose. Your cleanup should make it harmless.

## How to debug
- Read the first line of the error and find the line number.
- Add [[console.log]] and open the browser console with F12.
- Remove half the code and see if the error stays.
- Search the exact error message.
- Ask on Stack Overflow or a free AI assistant, and then make sure you understand the answer.`
},
{
id: 'shop', group: 'Build these projects', title: 'Project 1: Shop',
learn: R`
Do one step, run it, commit it. Then the next.

## Steps
- Create the app with Vite and install React Router: [[npm install react-router]].
- Load products from [[https://dummyjson.com/products]] (the list is in [[data.products]]).
- Show cards with image, title and price. Add loading and error messages.
- Add a search box and a category filter.
- Add a product page at [[/products/:id]] using [[useParams]].
- Add a cart with context and useReducer: add, remove, quantity, total.
- Save the cart in localStorage.
- Make it work on a phone, then deploy.

## Routing start
~~~
import { BrowserRouter, Routes, Route, Link } from 'react-router';

<BrowserRouter>
  <nav><Link to="/">Shop</Link> <Link to="/cart">Cart</Link></nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products/:id" element={<Product />} />
    <Route path="/cart" element={<Cart />} />
  </Routes>
</BrowserRouter>
~~~

## Be ready to explain
Why the cart is in context, why lists have keys, and what happens while data loads.`
},
{
id: 'dashboard', group: 'Build these projects', title: 'Project 2: Dashboard',
learn: R`
Use TypeScript for this one.

## Steps
- [[npm create vite@latest dashboard -- --template react-ts]]
- Make a layout with a side menu and pages.
- Load users from [[https://jsonplaceholder.typicode.com/users]] into a table.
- Sort when a column title is clicked. Add search and pagination.
- A form to add a user, with validation. Keep it in state (the test API does not save).
- A popup to confirm delete.
- A dark mode switch using context and localStorage.
- Three tests: search, add, delete.

## Sorting hint
~~~
const sorted = [...users].sort((a, b) => a.name.localeCompare(b.name));
~~~

Copy first, because [[sort]] changes the array.`
},
{
id: 'next', group: 'Build these projects', title: 'Project 3: Next.js + WordPress',
learn: R`
Next.js is the most common React framework.

~~~
npx create-next-app@latest my-blog
cd my-blog
npm run dev
~~~

## Pages are files
[[app/page.js]] is the home page. [[app/blog/page.js]] is [[/blog]]. [[app/blog/[slug]/page.js]] is one post.

## Server components load data directly
~~~
export default async function Blog() {
  const res = await fetch('https://your-site.com/wp-json/wp/v2/posts', {
    next: { revalidate: 3600 }
  });
  const posts = await res.json();
  return (
    <ul>
      {posts.map((p) => (
        <li key={p.id} dangerouslySetInnerHTML={{ __html: p.title.rendered }} />
      ))}
    </ul>
  );
}
~~~

Use [[dangerouslySetInnerHTML]] only for HTML from a site you trust. Use your own test WordPress, not a client site.

## Steps
- Post list, single post page, images with [[next/image]].
- Page titles and descriptions with [[metadata]].
- A small client component for search: put [["use client"]] at the top.
- Deploy on Vercel with your personal account.

Learn more at nextjs.org/learn.`
}
);

GUIDES.push({
id: 'code', group: 'Build these projects', title: 'Finished code: shop and dashboard', download: 'projects.zip',
learn: R`
Two complete apps to study. Use them [[after]] you try to build your own.

## Run one
- Install Node.js LTS from nodejs.org.
- Download the zip below and unzip it.
- Open the shop or dashboard folder in VS Code, then open the terminal.

~~~
npm install
npm run dev
~~~

## Learn from it like a pro
- Read the files in the order written in its README.
- Change one thing and guess what will happen before you look.
- Delete one file and write it again from memory.
- Answer the interview questions in the README aloud.
- Add the "Make it yours" features.

Do not show these as your own work. Build your own version and you can explain every line of it.`
});