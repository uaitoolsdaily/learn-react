const R = String.raw;

const LESSONS = [
{
id: 'jsx', group: '1. Basics', title: '1. JSX: HTML inside JavaScript',
learn: R`
React builds a screen from [[components]]. A component is a JavaScript function that returns [[JSX]], which looks like HTML.

~~~
function App() {
  const name = 'Sara';
  return (
    <div className="card">
      <h1>Hello {name}</h1>
      <p>2 + 3 = {2 + 3}</p>
    </div>
  );
}
~~~

- Curly braces [[{ }]] put JavaScript inside JSX.
- Write [[className]], not class.
- Return one parent element. Use [[<>...</>]] if you do not want an extra div.
- Every tag must close: [[<img />]], [[<br />]].`,
task: 'Make a variable called city with the value "Dubai". Show an h1 with the text "Welcome to Dubai" using that variable.',
start: R`
function App() {
  return (
    <div>
    </div>
  );
}`,
solution: R`
function App() {
  const city = 'Dubai';
  return (
    <div>
      <h1>Welcome to {city}</h1>
    </div>
  );
}`,
check: R`
assert($('h1'), 'Add an h1.');
assert($('h1').textContent === 'Welcome to Dubai', 'The h1 should say: Welcome to Dubai');
assert(src.includes('{city}'), 'Use {city} inside the h1.');`
},
{
id: 'components', group: '1. Basics', title: '2. Components',
learn: R`
You can make your own tags. A component name must start with a [[capital letter]].

~~~
function Header() {
  return <h1>My shop</h1>;
}

function App() {
  return (
    <div>
      <Header />
    </div>
  );
}
~~~

Think of a page as Lego: Header, ProductCard, Footer. Small components are easier to fix and reuse. In a real project each one usually has its own file and uses [[export]] and [[import]].`,
task: 'Make a component called Card that returns an li with the text "Product". Show it 3 times inside a ul.',
start: R`
function App() {
  return <ul></ul>;
}`,
solution: R`
function Card() {
  return <li>Product</li>;
}

function App() {
  return (
    <ul>
      <Card />
      <Card />
      <Card />
    </ul>
  );
}`,
check: R`
assert($$('ul li').length === 3, 'The ul should have 3 li items.');
assert(src.includes('<Card'), 'Use your <Card /> component.');`
},
{
id: 'props', group: '1. Basics', title: '3. Props: giving data to components',
learn: R`
[[Props]] are like HTML attributes for your components. The parent sends them, the child reads them.

~~~
function Price({ amount, currency = 'AED' }) {
  return <b>{amount} {currency}</b>;
}

<Price amount={50} />
<Price amount={10} currency="USD" />
~~~

- Text uses quotes: [[name="Ali"]]. Everything else uses braces: [[age={30}]].
- Props are [[read only]]. A child never changes its props.
- [[{ amount, currency }]] is called destructuring. It takes values out of the props object.`,
task: 'Make a Product component with props name and price. It returns an li like "Coffee: 15 AED". Show Coffee (15) and Tea (10).',
start: R`
function App() {
  return (
    <ul>
    </ul>
  );
}`,
solution: R`
function Product({ name, price }) {
  return <li>{name}: {price} AED</li>;
}

function App() {
  return (
    <ul>
      <Product name="Coffee" price={15} />
      <Product name="Tea" price={10} />
    </ul>
  );
}`,
check: R`
const items = $$('li').map((x) => x.textContent);
assert(items[0] === 'Coffee: 15 AED', 'First item should be: Coffee: 15 AED');
assert(items[1] === 'Tea: 10 AED', 'Second item should be: Tea: 10 AED');
assert(src.includes('<Product'), 'Use a <Product /> component.');`
},
{
id: 'state', group: '1. Basics', title: '4. State and events',
learn: R`
A normal variable does not update the screen. [[State]] does. When state changes, React runs the component again and updates the page.

~~~
function App() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>Likes: {likes}</button>;
}
~~~

- [[useState(0)]] gives you the value and a function to change it.
- Give [[onClick]] a function. [[onClick={save()}]] is wrong because it runs immediately.
- Never write [[likes = 5]]. Always use the setter.

Functions starting with [[use]] are called [[hooks]]. Call them only at the top of a component, never inside if or loops.

In a real project you write [[import { useState } from 'react';]] at the top. In this course hooks are ready for you.`,
task: 'Make a counter. Show "Count: 0" in a p, with buttons "+", "-" and "Reset". The count must never go below 0.',
start: R`
function App() {
  const count = 0;
  return (
    <div>
      <p>Count: {count}</p>
    </div>
  );
}`,
solution: R`
function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(Math.max(0, count - 1))}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
check: R`
await click('+'); await click('+');
assert(text().includes('Count: 2'), 'After + twice it should show Count: 2');
await click('-');
assert(text().includes('Count: 1'), 'After - it should show Count: 1');
await click('Reset'); await click('-');
assert(text().includes('Count: 0'), 'The count must stay at 0, not below.');`
},
{
id: 'updates', group: '1. Basics', title: '5. How state really updates',
learn: R`
State is a [[snapshot]]. Inside one click, the value does not change.

~~~
setCount(count + 1);
setCount(count + 1); // still adds only 1

setCount((c) => c + 1);
setCount((c) => c + 1); // adds 2
~~~

Use the function form [[(c) => c + 1]] when the new value depends on the old value. This is a common interview question.`,
task: 'The "+3" button only adds 1. Fix it so it adds 3, still calling setScore three times.',
start: R`
function App() {
  const [score, setScore] = useState(0);
  function addThree() {
    setScore(score + 1);
    setScore(score + 1);
    setScore(score + 1);
  }
  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={addThree}>+3</button>
    </div>
  );
}`,
solution: R`
function App() {
  const [score, setScore] = useState(0);
  function addThree() {
    setScore((s) => s + 1);
    setScore((s) => s + 1);
    setScore((s) => s + 1);
  }
  return (
    <div>
      <p>Score: {score}</p>
      <button onClick={addThree}>+3</button>
    </div>
  );
}`,
check: R`
await click('+3'); await click('+3');
assert(text().includes('Score: 6'), 'Two clicks should give Score: 6');`
},
{
id: 'conditions', group: '1. Basics', title: '6. Showing things with conditions',
learn: R`
~~~
{isLoggedIn ? <p>Welcome</p> : <p>Please log in</p>}   // if / else
{count > 0 && <p>You have {count} messages</p>}        // only if
if (loading) return <p>Loading...</p>;                 // early return
~~~

Be careful: [[{count && ...}]] prints [[0]] on screen when count is 0. Write [[count > 0 && ...]].`,
task: 'Make a button that says "Show" and reveals a p with the text "Secret code: 42". When visible, the button says "Hide".',
start: R`
function App() {
  return (
    <div>
      <button>Show</button>
    </div>
  );
}`,
solution: R`
function App() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Show'}</button>
      {open && <p>Secret code: 42</p>}
    </div>
  );
}`,
check: R`
assert(!text().includes('Secret code'), 'The secret should be hidden at the start.');
await click('Show');
assert(text().includes('Secret code: 42'), 'Show should reveal: Secret code: 42');
await click('Hide');
assert(!text().includes('Secret code'), 'Hide should hide it again.');`
},
{
id: 'lists', group: '2. Working with data', title: '7. Lists and keys',
learn: R`
Use [[map]] to turn an array into elements, and [[filter]] to keep only some items.

~~~
const users = [{ id: 1, name: 'Ali' }, { id: 2, name: 'Mia' }];

<ul>
  {users.map((user) => (
    <li key={user.id}>{user.name}</li>
  ))}
</ul>
~~~

Each item needs a [[key]] that is unique and stays the same. React uses it to know which item changed. Avoid using the array position as the key when the list can be sorted or deleted.`,
task: 'Show only the products that are in stock, as li items with their names. Use filter and map.',
start: R`
const products = [
  { id: 1, name: 'Laptop', inStock: true },
  { id: 2, name: 'Phone', inStock: false },
  { id: 3, name: 'Mouse', inStock: true },
];

function App() {
  return <ul></ul>;
}`,
solution: R`
const products = [
  { id: 1, name: 'Laptop', inStock: true },
  { id: 2, name: 'Phone', inStock: false },
  { id: 3, name: 'Mouse', inStock: true },
];

function App() {
  return (
    <ul>
      {products.filter((p) => p.inStock).map((p) => (
        <li key={p.id}>{p.name}</li>
      ))}
    </ul>
  );
}`,
check: R`
assert($$('li').map((x) => x.textContent).join() === 'Laptop,Mouse', 'Show only Laptop and Mouse.');
assert(src.includes('.map(') && src.includes('.filter(') && src.includes('key='), 'Use filter, map and a key.');`
},
{
id: 'inputs', group: '2. Working with data', title: '8. Inputs',
learn: R`
In a [[controlled input]], state holds the value.

~~~
const [email, setEmail] = useState('');

<input value={email} onChange={(e) => setEmail(e.target.value)} />
~~~

You do not store things you can calculate. If you have [[email]], just write [[const isValid = email.includes('@');]]. This is called [[derived state]], and it prevents many bugs.`,
task: 'Make an input. Under it show "Hello, NAME" as the user types, and "Letters: N". When empty show "Hello, stranger".',
start: R`
function App() {
  return (
    <div>
      <input placeholder="Your name" />
      <p>Hello, stranger</p>
    </div>
  );
}`,
solution: R`
function App() {
  const [name, setName] = useState('');
  return (
    <div>
      <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello, {name || 'stranger'}</p>
      <p>Letters: {name.length}</p>
    </div>
  );
}`,
check: R`
assert(text().includes('Hello, stranger'), 'Start with Hello, stranger');
await type($('input'), 'Omar');
assert(text().includes('Hello, Omar'), 'Show Hello, Omar while typing.');
assert(text().includes('Letters: 4'), 'Show Letters: 4');`
},
{
id: 'forms', group: '2. Working with data', title: '9. Forms',
learn: R`
~~~
function handleSubmit(e) {
  e.preventDefault();      // stop the page reload
  if (!title.trim()) return;
  save(title);
  setTitle('');
}

<form onSubmit={handleSubmit}>
  <input value={title} onChange={(e) => setTitle(e.target.value)} />
  <button type="submit">Add</button>
</form>
~~~

Using a form means the Enter key works too. Real projects often use [[React Hook Form]] with [[Zod]] for big forms.`,
task: 'Make a form with an input and an "Add" button. Submitting adds an li to a list and clears the input. Ignore empty text.',
start: R`
function App() {
  return (
    <form>
      <input placeholder="Task" />
      <button type="submit">Add</button>
    </form>
  );
}`,
solution: R`
function App() {
  const [title, setTitle] = useState('');
  const [tasks, setTasks] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([...tasks, { id: Date.now(), title }]);
    setTitle('');
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input placeholder="Task" value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <ul>{tasks.map((t) => <li key={t.id}>{t.title}</li>)}</ul>
    </div>
  );
}`,
check: R`
assert(src.includes('preventDefault'), 'Call e.preventDefault() in onSubmit.');
await click('Add');
assert($$('li').length === 0, 'Empty text must not be added.');
await type($('input'), 'Buy milk'); await click('Add');
await type($('input'), 'Study'); await click('Add');
assert($$('li').map((x) => x.textContent).join() === 'Buy milk,Study', 'The list should show Buy milk and Study.');
assert($('input').value === '', 'Clear the input after adding.');`
},
{
id: 'immutable', group: '2. Working with data', title: '10. Objects and arrays in state',
learn: R`
Never change state directly. [[Make a copy]] with the change. React compares old and new, and if it is the same object it does nothing.

~~~
// object
setUser({ ...user, age: 31 });

// add
setItems([...items, newItem]);
// delete
setItems(items.filter((i) => i.id !== id));
// update one
setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
~~~

Do not use [[push]], [[splice]] or [[item.done = true]] on state. Learn these 3 patterns by heart: you will use them every day.`,
task: 'Each task needs: click the text to switch its "done" class on and off, and a button "X" to delete it.',
start: R`
const start = [
  { id: 1, title: 'Learn JSX', done: false },
  { id: 2, title: 'Learn state', done: false },
];

function App() {
  const [tasks, setTasks] = useState(start);
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span className={task.done ? 'done' : ''}>{task.title}</span>
        </li>
      ))}
    </ul>
  );
}`,
solution: R`
const start = [
  { id: 1, title: 'Learn JSX', done: false },
  { id: 2, title: 'Learn state', done: false },
];

function App() {
  const [tasks, setTasks] = useState(start);
  const toggle = (id) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id));
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span className={task.done ? 'done' : ''} onClick={() => toggle(task.id)}>{task.title}</span>
          <button onClick={() => remove(task.id)}>X</button>
        </li>
      ))}
    </ul>
  );
}`,
check: R`
await click($$('span')[0]);
assert($$('span')[0].className === 'done', 'Clicking a task should add the class done.');
assert($$('span')[1].className !== 'done', 'Only the clicked task should change.');
await click($$('span')[0]);
assert($$('span')[0].className !== 'done', 'Clicking again should remove done.');
await click('X');
assert($$('li').length === 1 && text().includes('Learn state'), 'X should delete only that task.');`
},
{
id: 'lifting', group: '2. Working with data', title: '11. Sharing state between components',
learn: R`
If two components need the same data, move the state to their [[closest parent]]. This is called [[lifting state up]]. Data goes down as props, changes come up as functions.

~~~
function App() {
  const [query, setQuery] = useState('');
  return (
    <>
      <Search query={query} onChange={setQuery} />
      <Results query={query} />
    </>
  );
}
~~~`,
task: 'Make TempInput (props: value, onChange) and Result (prop: celsius). Result shows "Fahrenheit: N". Formula: C * 9 / 5 + 32.',
start: R`
function App() {
  return <div></div>;
}`,
solution: R`
function TempInput({ value, onChange }) {
  return <input type="number" value={value} onChange={(e) => onChange(e.target.value)} />;
}

function Result({ celsius }) {
  return <p>Fahrenheit: {Number(celsius) * 9 / 5 + 32}</p>;
}

function App() {
  const [celsius, setCelsius] = useState('0');
  return (
    <div>
      <TempInput value={celsius} onChange={setCelsius} />
      <Result celsius={celsius} />
    </div>
  );
}`,
check: R`
assert(text().includes('Fahrenheit: 32'), 'Start at 0 C, so show Fahrenheit: 32');
await type($('input'), '100');
assert(text().includes('Fahrenheit: 212'), '100 C should show Fahrenheit: 212');
assert(src.includes('<TempInput') && src.includes('<Result'), 'Use both components.');`
},
{
id: 'children', group: '2. Working with data', title: '12. Children and composition',
learn: R`
Whatever you put between your tags arrives as the [[children]] prop. Use it to make boxes, layouts, popups.

~~~
function Box({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

<Box title="News"><p>Anything here</p></Box>
~~~`,
task: 'Make an Accordion with a title prop and children. Clicking the title button shows or hides the children. Use it twice: "Delivery" and "Returns".',
start: R`
function App() {
  return <div></div>;
}`,
solution: R`
function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen((o) => !o)}>{title}</button>
      {open && <div>{children}</div>}
    </div>
  );
}

function App() {
  return (
    <div>
      <Accordion title="Delivery"><p>2 days</p></Accordion>
      <Accordion title="Returns"><p>14 days</p></Accordion>
    </div>
  );
}`,
check: R`
assert($$('p').length === 0, 'Both should be closed at the start.');
await click('Delivery');
assert($$('p').length === 1, 'Only Delivery should open. Each Accordion has its own state.');
await click('Delivery');
assert($$('p').length === 0, 'Click again to close.');
assert(src.includes('children'), 'Use the children prop.');`
},
{
id: 'effects', group: '3. Hooks in depth', title: '13. useEffect',
learn: R`
An [[effect]] connects your component to something outside React: a timer, the browser, a server.

~~~
useEffect(() => {
  const id = setInterval(() => setTime((t) => t + 1), 1000);
  return () => clearInterval(id);   // cleanup
}, []);                              // dependencies
~~~

- No array: runs after every render. Usually a mistake.
- [[[]]]: runs once, when the component appears.
- [[[userId]]]: runs again when userId changes.
- The cleanup function stops what you started.

Do [[not]] use an effect to calculate something from state, or to handle a click. Calculate during render, and put click logic in the click handler.`,
task: 'Make a timer showing "Seconds: 0" that counts up every second. Clean up the interval.',
start: R`
function App() {
  const [seconds, setSeconds] = useState(0);
  return <p>Seconds: {seconds}</p>;
}`,
solution: R`
function App() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>Seconds: {seconds}</p>;
}`,
check: R`
await wait(2300);
assert(text().includes('Seconds: 2'), 'After about 2 seconds it should show Seconds: 2');
assert(src.includes('clearInterval'), 'Add a cleanup with clearInterval.');`
},
{
id: 'fetch', group: '3. Hooks in depth', title: '14. Loading data',
learn: R`
Every request has 3 states: [[loading]], [[error]], [[data]]. Handle all of them.

~~~
useEffect(() => {
  let ignore = false;
  async function load() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();
      if (!ignore) setUsers(data);
    } catch (e) {
      if (!ignore) setError(e.message);
    }
  }
  load();
  return () => { ignore = true; };
}, []);
~~~

[[ignore]] stops an old request from overwriting a newer one. In real apps use [[TanStack Query]] or your framework's data loading. It does caching and retries for you.`,
task: 'getUsers() is a pretend server. Show "Loading..." first, then each user name in an li.',
start: R`
const getUsers = () =>
  new Promise((done) => setTimeout(() => done(['Aisha', 'Ben', 'Chen']), 500));

function App() {
  return <div></div>;
}`,
solution: R`
const getUsers = () =>
  new Promise((done) => setTimeout(() => done(['Aisha', 'Ben', 'Chen']), 500));

function App() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    let ignore = false;
    getUsers().then((data) => { if (!ignore) setUsers(data); });
    return () => { ignore = true; };
  }, []);

  if (!users) return <p>Loading...</p>;
  return <ul>{users.map((u) => <li key={u}>{u}</li>)}</ul>;
}`,
check: R`
assert(text().includes('Loading...'), 'Show Loading... first.');
await wait(800);
assert($$('li').map((x) => x.textContent).join() === 'Aisha,Ben,Chen', 'Show the 3 names after loading.');`
},
{
id: 'refs', group: '3. Hooks in depth', title: '15. useRef',
learn: R`
A [[ref]] is a box that keeps a value between renders. Changing it does [[not]] update the screen.

~~~
const inputRef = useRef(null);
<input ref={inputRef} />
inputRef.current.focus();
~~~

Use refs for DOM elements (focus, scroll, video play) and for things like timer ids. Use state for anything the user sees.`,
task: 'Add a button "Focus" that puts the cursor in the input.',
start: R`
function App() {
  return (
    <div>
      <input />
      <button>Focus</button>
    </div>
  );
}`,
solution: R`
function App() {
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}`,
check: R`
const input = $('input'); let focused = false;
const original = input.focus.bind(input);
input.focus = () => { focused = true; original(); };
await click('Focus');
assert(focused, 'The input should have the cursor after clicking Focus.');
assert(src.includes('useRef'), 'Use useRef.');`
},
{
id: 'custom', group: '3. Hooks in depth', title: '16. Your own hooks',
learn: R`
If two components use the same state logic, move it into a function whose name starts with [[use]].

~~~
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}
~~~

Hooks share the [[logic]], not the data. Each component that calls it gets its own state.`,
task: 'Write useToggle(start) that returns [value, toggle]. Use it for two buttons, "Light" and "Fan", each with a p showing "Light: off" / "Light: on" and the same for Fan.',
start: R`
function App() {
  return <div></div>;
}`,
solution: R`
function useToggle(start) {
  const [value, setValue] = useState(start);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}

function App() {
  const [light, toggleLight] = useToggle(false);
  const [fan, toggleFan] = useToggle(false);
  return (
    <div>
      <button onClick={toggleLight}>Light</button>
      <p>Light: {light ? 'on' : 'off'}</p>
      <button onClick={toggleFan}>Fan</button>
      <p>Fan: {fan ? 'on' : 'off'}</p>
    </div>
  );
}`,
check: R`
assert(src.includes('function useToggle'), 'Write a function called useToggle.');
await click('Light');
assert(text().includes('Light: on') && text().includes('Fan: off'), 'Only the light should turn on.');
await click('Fan'); await click('Light');
assert(text().includes('Light: off') && text().includes('Fan: on'), 'Each one should switch on its own.');`
},
{
id: 'context', group: '4. Advanced', title: '17. Context',
learn: R`
[[Context]] sends data to deep components without passing props through every level. Good for theme, language, logged-in user.

~~~
const UserContext = createContext(null);

<UserContext value={user}>   {/* React 19. Older code: UserContext.Provider */}
  <Page />
</UserContext>

const user = useContext(UserContext);  // anywhere inside
~~~

Do not put everything in context. Every component that reads it renders again when it changes. For big app state people use [[Zustand]] or [[Redux Toolkit]].`,
task: 'Share the language with context. The Greeting component is two levels deep and takes no props. The "Language" button switches "Hello" and "Marhaba".',
start: R`
function Greeting() {
  return <h2>Hello</h2>;
}

function Page() {
  return <div><Greeting /></div>;
}

function App() {
  return (
    <div>
      <button>Language</button>
      <Page />
    </div>
  );
}`,
solution: R`
const LangContext = createContext('en');

function Greeting() {
  const lang = useContext(LangContext);
  return <h2>{lang === 'en' ? 'Hello' : 'Marhaba'}</h2>;
}

function Page() {
  return <div><Greeting /></div>;
}

function App() {
  const [lang, setLang] = useState('en');
  return (
    <LangContext value={lang}>
      <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>Language</button>
      <Page />
    </LangContext>
  );
}`,
check: R`
assert(text().includes('Hello'), 'Start with Hello.');
await click('Language');
assert(text().includes('Marhaba'), 'Button should change it to Marhaba.');
await click('Language');
assert(text().includes('Hello'), 'Click again for Hello.');
assert(src.includes('createContext') && src.includes('useContext'), 'Use createContext and useContext.');`
},
{
id: 'reducer', group: '4. Advanced', title: '18. useReducer',
learn: R`
When state has many kinds of changes, put them all in one function: a [[reducer]]. It takes the old state and an action, and returns new state.

~~~
function reducer(count, action) {
  switch (action.type) {
    case 'add': return count + action.amount;
    case 'reset': return 0;
    default: throw new Error('Unknown action');
  }
}

const [count, dispatch] = useReducer(reducer, 0);
dispatch({ type: 'add', amount: 5 });
~~~

A reducer must be [[pure]]: no requests, no timers, no changing the old state. Redux uses the same idea.`,
task: 'Make a cart with useReducer. Buttons "Add", "Remove" and "Clear". Show "Items: N" and "Total: N AED". One item costs 20. Never below 0.',
start: R`
function App() {
  return (
    <div>
      <p>Items: 0</p>
      <p>Total: 0 AED</p>
    </div>
  );
}`,
solution: R`
function reducer(items, action) {
  switch (action.type) {
    case 'add': return items + 1;
    case 'remove': return Math.max(0, items - 1);
    case 'clear': return 0;
    default: throw new Error('Unknown action');
  }
}

function App() {
  const [items, dispatch] = useReducer(reducer, 0);
  return (
    <div>
      <button onClick={() => dispatch({ type: 'add' })}>Add</button>
      <button onClick={() => dispatch({ type: 'remove' })}>Remove</button>
      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>
      <p>Items: {items}</p>
      <p>Total: {items * 20} AED</p>
    </div>
  );
}`,
check: R`
assert(src.includes('useReducer'), 'Use useReducer.');
await click('Add'); await click('Add'); await click('Add'); await click('Remove');
assert(text().includes('Items: 2') && text().includes('Total: 40 AED'), 'Expected Items: 2 and Total: 40 AED');
await click('Clear'); await click('Remove');
assert(text().includes('Items: 0'), 'Clear gives 0, and Remove must not go below 0.');`
},
{
id: 'speed', group: '4. Advanced', title: '19. Performance',
learn: R`
A component renders again when its state changes, or when its parent renders. That is usually fine. [[Measure first]] with React DevTools Profiler.

- [[memo(Component)]]: skip rendering if props did not change.
- [[useMemo]]: remember a slow calculation.
- [[useCallback]]: keep the same function between renders, so memo works.

~~~
const Row = memo(function Row({ name }) { ... });
const sorted = useMemo(() => slowSort(items), [items]);
const onSelect = useCallback((id) => setSelected(id), []);
~~~

The new [[React Compiler]] can do much of this automatically when a project turns it on.`,
task: 'Typing in the input makes Heavy render again every time. Stop that with memo.',
start: R`
window.heavyRenders = 0;

function Heavy() {
  window.heavyRenders++;
  return <p>Big slow chart</p>;
}

function App() {
  const [text, setText] = useState('');
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <Heavy />
    </div>
  );
}`,
solution: R`
window.heavyRenders = 0;

const Heavy = memo(function Heavy() {
  window.heavyRenders++;
  return <p>Big slow chart</p>;
});

function App() {
  const [text, setText] = useState('');
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <Heavy />
    </div>
  );
}`,
check: R`
const before = window.heavyRenders;
await type($('input'), 'a'); await type($('input'), 'ab');
assert(window.heavyRenders === before, 'Heavy still renders while typing.');`
},
{
id: 'router', group: '4. Advanced', title: '20. Pages and routing',
learn: R`
A React app is often one HTML page that swaps components. A [[router]] picks the component from the address. Real apps use [[React Router]]:

~~~
<BrowserRouter>
  <Link to="/about">About</Link>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products/:id" element={<Product />} />
  </Routes>
</BrowserRouter>
~~~

Here you build a tiny one with state, so you understand the idea.`,
task: 'Make 3 buttons "Home", "Shop", "Contact". Show an h1 with the current page name. Start on Home.',
start: R`
function App() {
  return <div></div>;
}`,
solution: R`
const pages = ['Home', 'Shop', 'Contact'];

function App() {
  const [page, setPage] = useState('Home');
  return (
    <div>
      {pages.map((p) => <button key={p} onClick={() => setPage(p)}>{p}</button>)}
      <h1>{page}</h1>
    </div>
  );
}`,
check: R`
assert($('h1') && $('h1').textContent === 'Home', 'Start with an h1 saying Home.');
await click('Shop');
assert($('h1').textContent === 'Shop', 'Shop button should show Shop.');
await click('Contact');
assert($('h1').textContent === 'Contact', 'Contact button should show Contact.');`
},
{
id: 'project', group: '5. Final project', title: '21. Expense tracker',
learn: R`
Now build an app by yourself. Use what you learned: state, forms, lists, delete, derived totals, localStorage.

~~~
// read once at the start
const [items, setItems] = useState(
  () => JSON.parse(localStorage.getItem('expenses') || '[]')
);
// save on every change
useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(items));
}, [items]);
~~~

Build it in small steps and run after each step. It is normal if this takes a few hours.`,
task: 'Form with a text input, a number input and an "Add" button. Each expense is an li with its name, amount and an "X" button. Show "Total: N". Save in localStorage under a key of your choice. Start empty.',
start: R`
function App() {
  return (
    <div>
      <h2>Expenses</h2>
    </div>
  );
}`,
solution: R`
function App() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('expenses') || '[]'));
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(items));
  }, [items]);

  const total = items.reduce((sum, item) => sum + item.amount, 0);

  function add(e) {
    e.preventDefault();
    if (!name.trim() || Number(amount) <= 0) return;
    setItems([...items, { id: Date.now(), name, amount: Number(amount) }]);
    setName('');
    setAmount('');
  }

  return (
    <div>
      <h2>Expenses</h2>
      <form onSubmit={add}>
        <input type="text" placeholder="What" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}: {item.amount}
            <button onClick={() => setItems(items.filter((i) => i.id !== item.id))}>X</button>
          </li>
        ))}
      </ul>
      <p>Total: {total}</p>
    </div>
  );
}`,
check: R`
for (let i = 0; i < 20 && $$('li button').length; i++) await click($$('li button')[0]);
assert(text().includes('Total: 0'), 'With no expenses show Total: 0');
const name = $('input[type="text"]') || $('input');
const amount = $('input[type="number"]');
await type(name, 'Rent'); await type(amount, '1000'); await click('Add');
await type(name, 'Food'); await type(amount, '250'); await click('Add');
assert($$('li').length === 2, 'There should be 2 expenses.');
assert(text().includes('Total: 1250'), 'Total should be 1250. Convert the amount with Number().');
await click($$('li button')[0]);
assert(text().includes('Total: 250'), 'Deleting Rent should give Total: 250');
assert(src.includes('localStorage'), 'Save with localStorage.');`
}
];

const GUIDES = [
{
id: 'real', group: 'After the course', title: 'Make a real project',
learn: R`
Professionals write React in files on their computer.

## Step 1: install
Install [[Node.js LTS]] from nodejs.org and [[VS Code]] from code.visualstudio.com.

## Step 2: create the app
~~~
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
~~~

Open the address it prints. Edit [[src/App.jsx]] and the page updates. If it asks extra questions, accept the defaults.

## Step 3: folders
~~~
src/
  components/   Button.jsx, ProductCard.jsx
  pages/        Home.jsx, Cart.jsx
  hooks/        useCart.js
  App.jsx
~~~

## Step 4: put it online free
Push the code to GitHub, then import the project in Vercel or Netlify with your [[personal]] account.

## Without installing anything
Use stackblitz.com and choose React.`
},
{
id: 'pro', group: 'After the course', title: 'Road to pro (6 months)',
learn: R`
This course teaches the core. You become a pro by [[building]] and finishing projects.

## Month 1
Redo every exercise without looking at answers. Learn JavaScript well: map, filter, reduce, spread, promises, async and await (javascript.info).

## Month 2
Build 3 apps with Vite: weather app (real API), shop with cart, notes app. Learn Git.

## Month 3
React Router, TanStack Query, Tailwind CSS or CSS Modules.

## Month 4
TypeScript. Most React jobs ask for it.

## Month 5
Next.js: server components, routing, SEO. Deploy it.

## Month 6
Testing with Vitest and React Testing Library. Accessibility. Polish 2 projects for your portfolio.

## Idea that uses your strengths
If you know WordPress, build a React front end that reads posts from the WordPress REST API ([[/wp-json/wp/v2/posts]]). Few people can do both.

## Free places to learn
- react.dev/learn (the official guide, the best one)
- javascript.info
- typescriptlang.org/docs
- nextjs.org/learn
- developer.mozilla.org`
},
{
id: 'interview', group: 'After the course', title: 'Interview questions',
learn: R`
Say the answers aloud in your own words.

## What is React?
A JavaScript library for building user interfaces from components.

## Props or state?
Props come from the parent and are read only. State belongs to the component and changes over time.

## Why do lists need keys?
So React can match each item between renders. Keys should be stable and unique.

## What is the virtual DOM?
A description of the UI in memory. React compares the new one with the old one and changes only what is different in the page.

## When does a component render again?
When its state changes, its parent renders, or a context it reads changes.

## Controlled or uncontrolled input?
Controlled: React state holds the value. Uncontrolled: the DOM holds it, and you read it with a ref or FormData.

## When do you use useEffect?
To sync with something outside React. Not for values you can calculate during render.

## useState or useRef?
Changing state renders again. Changing a ref does not.

## What is prop drilling?
Passing props through many levels that do not use them. Composition or context can fix it.

## Why not change state directly?
React may not see the change, and old values get damaged.

## What are the rules of hooks?
Call them at the top level, only from components or other hooks.

## Server components?
They run on the server, can read data directly and send no JavaScript for themselves to the browser. They cannot use state or click handlers. Add [["use client"]] for those.`
}
];
