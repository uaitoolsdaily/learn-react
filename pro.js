/* Advanced parts: TypeScript, Router, state libraries, data, testing, advanced React, login, backend, quizzes */
(() => {
const R = String.raw;
const pinned = 'deps=react@19.2.0,react-dom@19.2.0';
const add = (group, list) => list.forEach((l) => LESSONS.push({ group, ...l }));

/* ---------- TypeScript (type checked for real) ---------- */
add('Pro 1: TypeScript', [
{
id: 'ts-basic', title: 'T1. Basic types', ts: true,
learn: R`
TypeScript is JavaScript with [[types]]. It shows mistakes before the code runs. Here your code is type checked, not run.

~~~
const name: string = 'Ali';
const age: number = 30;
const done: boolean = false;
const tags: string[] = ['a', 'b'];

function add(a: number, b: number): number {
  return a + b;
}
~~~

TypeScript often guesses the type by itself. Always type function parameters.`,
task: 'Give full and repeat correct parameter types. full takes two strings. repeat takes a string and a number.',
start: R`
function full(first, last) {
  return first + ' ' + last;
}

function repeat(word, times) {
  let out = '';
  for (let i = 0; i < times; i++) out += word;
  return out;
}`,
solution: R`
function full(first: string, last: string) {
  return first + ' ' + last;
}

function repeat(word: string, times: number) {
  let out = '';
  for (let i = 0; i < times; i++) out += word;
  return out;
}`,
good: "const a: string = full('a', 'b'); const b: string = repeat('a', 2);",
bad: ['full(1, 2);', "repeat('a', 'b');"],
hint: 'function full(first: string, ...)',
why: 'With types, calling full(1, 2) is found while you write, not by a user.'
},
{
id: 'ts-object', title: 'T2. Object types', ts: true,
learn: R`
~~~
type Product = {
  id: number;
  title: string;
  price: number;
  note?: string;      // optional
};

const list: Product[] = [];
~~~

[[interface Product { ... }]] does almost the same. Pick one style and keep it.`,
task: 'Make a type User with id (number), name (string) and optional phone (string). Type the parameter of label as User.',
start: R`
function label(user) {
  return user.id + ': ' + user.name;
}`,
solution: R`
type User = { id: number; name: string; phone?: string };

function label(user: User) {
  return user.id + ': ' + user.name;
}`,
good: "const u: User = { id: 1, name: 'A' }; label(u); label({ id: 2, name: 'B', phone: '1' });",
bad: ['label({ id: 1 });', "label({ id: '1', name: 'A' });", 'label({ id: 1, name: "A", phone: 5 });'],
hint: 'type User = { id: number; name: string; phone?: string };',
why: 'The question mark lets phone be missing. id and name must always be there.'
},
{
id: 'ts-union', title: 'T3. Unions and narrowing', ts: true,
learn: R`
A [[union]] allows a few types or exact values.

~~~
type Size = 'small' | 'large';
let id: number | string;

if (typeof id === 'string') id.toUpperCase();  // narrowing
~~~

After the check, TypeScript knows which type it is.`,
task: 'Make type Status = loading, success or error (as exact strings). message takes a Status and returns a string.',
start: R`
type Status = string;

function message(status: Status): string {
  if (status === 'loading') return 'Please wait';
  if (status === 'error') return 'Something broke';
  return 'Done';
}`,
solution: R`
type Status = 'loading' | 'success' | 'error';

function message(status: Status): string {
  if (status === 'loading') return 'Please wait';
  if (status === 'error') return 'Something broke';
  return 'Done';
}`,
good: "message('loading'); message('success'); message('error');",
bad: ["message('hello');"],
hint: "type Status = 'loading' | 'success' | 'error';",
why: 'Only those three strings are allowed, so a spelling mistake is caught.'
},
{
id: 'ts-generic', title: 'T4. Generics', ts: true,
learn: R`
A [[generic]] is a type you fill in later. It keeps the type that goes in.

~~~
function wrap<T>(value: T): T[] {
  return [value];
}
wrap(5);     // number[]
wrap('a');   // string[]
~~~

React uses them: [[useState<User | null>(null)]].`,
task: 'Make first generic: it takes an array of any item type T and returns T or undefined.',
start: R`
function first(items) {
  return items[0];
}`,
solution: R`
function first<T>(items: T[]): T | undefined {
  return items[0];
}`,
good: "const n: number | undefined = first([1, 2]); const s: string | undefined = first(['a']);",
bad: ["const wrong: string = first([1]);", 'first(5);'],
hint: 'function first<T>(items: T[]): ...',
why: 'T becomes number or string depending on what you pass in.'
},
{
id: 'ts-props', title: 'T5. Typing React props', ts: true,
learn: R`
In a React project the file ends in [[.tsx]].

~~~
type Props = {
  title: string;
  count?: number;
  onSelect: (id: number) => void;
};

function Card({ title, count = 0, onSelect }: Props) { ... }

const [user, setUser] = useState<User | null>(null);
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => ...
~~~

Here we type the function only, without JSX.`,
task: 'Make type Props with title (string), optional count (number) and onSelect, a function that takes a number and returns nothing. Use it on Card.',
start: R`
function Card({ title, count = 0, onSelect }) {
  onSelect(count);
  return title.toUpperCase();
}`,
solution: R`
type Props = {
  title: string;
  count?: number;
  onSelect: (id: number) => void;
};

function Card({ title, count = 0, onSelect }: Props) {
  onSelect(count);
  return title.toUpperCase();
}`,
good: "Card({ title: 'a', onSelect: (id) => { const x: number = id; } });",
bad: ["Card({ title: 'a' });", "Card({ title: 1, onSelect: () => {} });", "Card({ title: 'a', onSelect: (id: string) => {} });"],
hint: 'onSelect: (id: number) => void;',
why: 'Anyone using Card now gets an error if they forget a prop or pass the wrong type.'
}
]);

/* ---------- React Router ---------- */
const router = [{ url: 'https://esm.sh/react-router@7?' + pinned, names: ['MemoryRouter', 'Routes', 'Route', 'Link', 'NavLink', 'Outlet', 'useParams', 'useNavigate'] }];
add('Pro 2: React Router', [
{
id: 'rr-pages', title: 'R1. Routes and links', libs: router,
learn: R`
[[React Router]] shows a component for each address. In a real project: [[npm install react-router]] and use [[BrowserRouter]]. Here we use [[MemoryRouter]], which works the same inside a preview.

~~~
<MemoryRouter>
  <Link to="/about">About</Link>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<h1>Not found</h1>} />
  </Routes>
</MemoryRouter>
~~~

Use [[Link]], not a normal a tag, so the page does not reload.`,
task: 'Add links "Home" and "About" and two routes. Each page shows an h1 with its name.',
start: R`
function App() {
  return (
    <MemoryRouter>
    </MemoryRouter>
  );
}`,
solution: R`
function App() {
  return (
    <MemoryRouter>
      <Link to="/">Home</Link> <Link to="/about">About</Link>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/about" element={<h1>About</h1>} />
      </Routes>
    </MemoryRouter>
  );
}`,
check: R`
assert($('h1') && $('h1').textContent === 'Home', 'Start on Home.');
await click($$('a').find((a) => a.textContent === 'About'));
assert($('h1').textContent === 'About', 'The About link should show About.');
assert(src.includes('<Link') && src.includes('<Route'), 'Use Link and Route.');`,
hint: '<Route path="/about" element={<h1>About</h1>} />',
why: 'Link changes the address, and Routes picks the matching element.'
},
{
id: 'rr-params', title: 'R2. Addresses with an id', libs: router,
learn: R`
A part starting with [[:]] is a parameter.

~~~
<Route path="/products/:id" element={<Product />} />

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <button onClick={() => navigate('/')}>Back</button>;
}
~~~

The id is always a string.`,
task: 'Home lists links "Pen" and "Bag". Clicking opens /products/:id showing an h1 with the name, and a "Back" button returns home.',
start: R`
const products = [{ id: 1, name: 'Pen' }, { id: 2, name: 'Bag' }];

function App() {
  return (
    <MemoryRouter>
    </MemoryRouter>
  );
}`,
solution: R`
const products = [{ id: 1, name: 'Pen' }, { id: 2, name: 'Bag' }];

function Home() {
  return <ul>{products.map((p) => <li key={p.id}><Link to={'/products/' + p.id}>{p.name}</Link></li>)}</ul>;
}

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <p>Not found</p>;
  return (
    <div>
      <h1>{product.name}</h1>
      <button onClick={() => navigate('/')}>Back</button>
    </div>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<Product />} />
      </Routes>
    </MemoryRouter>
  );
}`,
check: R`
await click($$('a').find((a) => a.textContent === 'Bag'));
assert($('h1') && $('h1').textContent === 'Bag', 'Clicking Bag should show an h1 Bag.');
await click('Back');
assert($$('a').length === 2, 'Back should show the list again.');
assert(src.includes('useParams'), 'Use useParams.');`,
hint: 'products.find((p) => p.id === Number(id))',
why: 'The address carries the id, and the page looks up the product with it.'
},
{
id: 'rr-layout', title: 'R3. Shared layout', libs: router,
learn: R`
Nested routes share a layout. [[Outlet]] is where the child page appears.

~~~
<Route element={<Layout />}>
  <Route path="/" element={<Home />} />
  <Route path="/help" element={<Help />} />
</Route>

function Layout() {
  return (<><nav>...</nav><Outlet /></>);
}
~~~

[[NavLink]] adds the class [[active]] to the current link.`,
task: 'Make a Layout with NavLinks "Home" and "Help" and an Outlet, used by both routes.',
start: R`
function App() {
  return (
    <MemoryRouter>
    </MemoryRouter>
  );
}`,
solution: R`
function Layout() {
  return (
    <div>
      <nav><NavLink to="/">Home</NavLink> <NavLink to="/help">Help</NavLink></nav>
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<h1>Welcome</h1>} />
          <Route path="/help" element={<h1>Help page</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}`,
check: R`
const help = () => $$('a').find((a) => a.textContent === 'Help');
assert(help(), 'Add a NavLink called Help.');
await click(help());
assert(help().className.includes('active'), 'The Help link should be active. Use NavLink.');
assert($('nav') && $('h1'), 'Show the nav and the page together.');
assert(src.includes('<Outlet'), 'Use Outlet.');`,
hint: 'A Route without a path wraps the other routes.',
why: 'The layout stays on screen and only the Outlet content changes.'
}
]);

/* ---------- State libraries and server data ---------- */
add('Pro 3: State and data libraries', [
{
id: 'zustand', title: 'S1. Zustand', libs: [{ url: 'https://esm.sh/zustand@5?deps=react@19.2.0', names: ['create'] }],
learn: R`
[[Zustand]] is a small store any component can read, without a provider.

~~~
const useCart = create((set) => ({
  count: 0,
  add: () => set((s) => ({ count: s.count + 1 })),
}));

const count = useCart((s) => s.count);   // pick only what you need
~~~`,
task: 'Make a store with count, add and clear. Header shows "Cart: N". Another component has buttons "Add" and "Clear". No props.',
start: R`
function Header() {
  return <h2>Cart: 0</h2>;
}

function Buttons() {
  return <div></div>;
}

function App() {
  return <><Header /><Buttons /></>;
}`,
solution: R`
const useCart = create((set) => ({
  count: 0,
  add: () => set((s) => ({ count: s.count + 1 })),
  clear: () => set({ count: 0 }),
}));

function Header() {
  const count = useCart((s) => s.count);
  return <h2>Cart: {count}</h2>;
}

function Buttons() {
  const add = useCart((s) => s.add);
  const clear = useCart((s) => s.clear);
  return <div><button onClick={add}>Add</button><button onClick={clear}>Clear</button></div>;
}

function App() {
  return <><Header /><Buttons /></>;
}`,
check: R`
await click('Add'); await click('Add');
assert(text().includes('Cart: 2'), 'After two Adds show Cart: 2');
await click('Clear');
assert(text().includes('Cart: 0'), 'Clear should give Cart: 0');
assert(src.includes('create('), 'Use create from Zustand.');`,
hint: 'const count = useCart((s) => s.count);',
why: 'Both components read the same store. Each renders again only when its selected value changes.'
},
{
id: 'redux', title: 'S2. Redux Toolkit', libs: [
  { url: 'https://esm.sh/@reduxjs/toolkit@2', names: ['createSlice', 'configureStore'] },
  { url: 'https://esm.sh/react-redux@9?deps=react@19.2.0', names: ['Provider', 'useSelector', 'useDispatch'] }
],
learn: R`
Many companies use [[Redux Toolkit]]. It is a bigger version of useReducer.

~~~
const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increase: (state) => { state.value += 1; },  // safe to write like this here
  },
});
const store = configureStore({ reducer: { counter: counter.reducer } });

<Provider store={store}> ... </Provider>
const value = useSelector((s) => s.counter.value);
const dispatch = useDispatch();
dispatch(counter.actions.increase());
~~~`,
task: 'Make a slice with increase and decrease. Show "Value: N" with buttons "+" and "-".',
start: R`
function Counter() {
  return <p>Value: 0</p>;
}

function App() {
  return <Counter />;
}`,
solution: R`
const counter = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increase: (state) => { state.value += 1; },
    decrease: (state) => { state.value -= 1; },
  },
});
const store = configureStore({ reducer: { counter: counter.reducer } });

function Counter() {
  const value = useSelector((s) => s.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <p>Value: {value}</p>
      <button onClick={() => dispatch(counter.actions.increase())}>+</button>
      <button onClick={() => dispatch(counter.actions.decrease())}>-</button>
    </div>
  );
}

function App() {
  return <Provider store={store}><Counter /></Provider>;
}`,
check: R`
await click('+'); await click('+'); await click('-');
assert(text().includes('Value: 1'), 'Expected Value: 1');
assert(src.includes('createSlice') && src.includes('useSelector'), 'Use createSlice and useSelector.');`,
hint: 'Wrap Counter in <Provider store={store}>.',
why: 'Actions describe what happened, the slice changes the store, and useSelector reads it.'
},
{
id: 'query', title: 'S3. TanStack Query', libs: [{ url: 'https://esm.sh/@tanstack/react-query@5?deps=react@19.2.0', names: ['QueryClient', 'QueryClientProvider', 'useQuery', 'useMutation', 'useQueryClient'] }],
learn: R`
[[TanStack Query]] loads, caches and refreshes server data.

~~~
const client = new QueryClient();
<QueryClientProvider client={client}>...</QueryClientProvider>

const { data, isPending, error } = useQuery({
  queryKey: ['users'],
  queryFn: getUsers,
});
~~~

No useEffect and no loading state of your own.`,
task: 'Use useQuery to show "Loading..." and then the users in li items.',
start: R`
const getUsers = () => new Promise((ok) => setTimeout(() => ok(['Aisha', 'Ben']), 400));

function App() {
  return <div></div>;
}`,
solution: R`
const getUsers = () => new Promise((ok) => setTimeout(() => ok(['Aisha', 'Ben']), 400));
const client = new QueryClient();

function Users() {
  const { data, isPending } = useQuery({ queryKey: ['users'], queryFn: getUsers });
  if (isPending) return <p>Loading...</p>;
  return <ul>{data.map((u) => <li key={u}>{u}</li>)}</ul>;
}

function App() {
  return <QueryClientProvider client={client}><Users /></QueryClientProvider>;
}`,
check: R`
assert(text().includes('Loading...'), 'Show Loading... first.');
await wait(900);
assert($$('li').length === 2, 'Show the 2 users.');
assert(src.includes('useQuery'), 'Use useQuery.');`,
hint: 'useQuery must be used inside a component that is inside QueryClientProvider.',
why: 'The queryKey names the data in the cache, so other components can reuse it.'
},
{
id: 'mutation', title: 'S4. Saving data', libs: [{ url: 'https://esm.sh/@tanstack/react-query@5?deps=react@19.2.0', names: ['QueryClient', 'QueryClientProvider', 'useQuery', 'useMutation', 'useQueryClient'] }],
learn: R`
A [[mutation]] changes data on the server. Afterwards, tell the cache that the old list is out of date.

~~~
const queryClient = useQueryClient();
const save = useMutation({
  mutationFn: addTodo,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
});
save.mutate('Buy milk');
~~~`,
task: 'Add a button "Add" that calls addTodo("New") with useMutation and then refreshes the list.',
start: R`
const db = ['First'];
const getTodos = async () => [...db];
const addTodo = async (title) => { db.push(title); };
const client = new QueryClient();

function Todos() {
  const { data = [] } = useQuery({ queryKey: ['todos'], queryFn: getTodos });
  return <ul>{data.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

function App() {
  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;
}`,
solution: R`
const db = ['First'];
const getTodos = async () => [...db];
const addTodo = async (title) => { db.push(title); };
const client = new QueryClient();

function Todos() {
  const { data = [] } = useQuery({ queryKey: ['todos'], queryFn: getTodos });
  const queryClient = useQueryClient();
  const save = useMutation({
    mutationFn: addTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
  return (
    <div>
      <button disabled={save.isPending} onClick={() => save.mutate('New')}>Add</button>
      <ul>{data.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </div>
  );
}

function App() {
  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;
}`,
check: R`
await wait(300);
await click('Add');
await wait(400);
assert($$('li').length === 2, 'The list should show 2 items after Add.');
assert(src.includes('useMutation') && src.includes('invalidateQueries'), 'Use useMutation and invalidateQueries.');`,
hint: 'onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] })',
why: 'After saving, the list is marked old and loaded again.'
}
]);

/* ---------- Testing ---------- */
const testing = [
  { url: 'https://esm.sh/@testing-library/dom@10.4.0', names: ['screen'] },
  { url: 'https://esm.sh/@testing-library/user-event@14.6.1?deps=@testing-library/dom@10.4.0', names: ['default:userEvent'] }
];
const expectHelper = R`
function expect(value) {
  return {
    toBe(other) { if (value !== other) throw new Error('Expected ' + other + ' but got ' + value); },
    toBeTruthy() { if (!value) throw new Error('Expected a value'); },
  };
}`;
add('Pro 4: Testing', [
{
id: 'test-counter', title: 'V1. Your first test', libs: testing,
learn: R`
A test uses your component like a user and checks the result. You write [[myTest]]. The check runs it on a correct counter, where it must pass, and on a broken one, where it must fail.

~~~
render(<Counter />);
await userEvent.click(screen.getByRole('button', { name: '+' }));
expect(screen.getByText('Count: 1')).toBeTruthy();
~~~

[[getByRole]] and [[getByText]] throw an error when nothing is found. [[expect]] here is a small copy of the one in Vitest.`,
task: 'Finish myTest: render Counter, click "+" twice and expect "Count: 2".',
start: expectHelper + R`

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + (window.STEP || 1))}>+</button>
    </div>
  );
}

async function myTest() {
  render(<Counter />);
}

function App() {
  return <p>Press Run to test your test</p>;
}`,
solution: expectHelper + R`

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + (window.STEP || 1))}>+</button>
    </div>
  );
}

async function myTest() {
  render(<Counter />);
  const plus = screen.getByRole('button', { name: '+' });
  await userEvent.click(plus);
  await userEvent.click(plus);
  expect(screen.getByText('Count: 2')).toBeTruthy();
}

function App() {
  return <p>Press Run to test your test</p>;
}`,
expose: 'myTest',
check: R`
cleanup(); window.STEP = 1;
try { await tested(); } catch (e) { throw new Error('Your test fails on a correct counter: ' + e.message.split('\n')[0]); }
cleanup(); window.STEP = 2;
let caught = false;
try { await tested(); } catch (e) { caught = true; }
cleanup(); window.STEP = 1;
assert(caught, 'Your test passes even when the counter is broken. Click + and check the number.');`,
hint: 'await userEvent.click(screen.getByRole("button", { name: "+" }));',
why: 'A useful test passes when the code is right and fails when it is wrong.'
},
{
id: 'test-form', title: 'V2. Testing a form', libs: testing,
learn: R`
~~~
await userEvent.type(screen.getByLabelText('Name'), 'Sara');
await userEvent.click(screen.getByRole('button', { name: 'Save' }));
expect(screen.getByText('Saved Sara')).toBeTruthy();
~~~

Find inputs by their label, like a user does.`,
task: 'Finish myTest: type "Sara" into Name, click "Save" and expect "Saved Sara".',
start: expectHelper + R`

function Form() {
  const [name, setName] = useState('');
  const [saved, setSaved] = useState('');
  return (
    <div>
      <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button onClick={() => setSaved(window.STEP === 2 ? '' : name)}>Save</button>
      {saved && <p>Saved {saved}</p>}
    </div>
  );
}

async function myTest() {
  render(<Form />);
}

function App() {
  return <p>Press Run to test your test</p>;
}`,
solution: expectHelper + R`

function Form() {
  const [name, setName] = useState('');
  const [saved, setSaved] = useState('');
  return (
    <div>
      <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button onClick={() => setSaved(window.STEP === 2 ? '' : name)}>Save</button>
      {saved && <p>Saved {saved}</p>}
    </div>
  );
}

async function myTest() {
  render(<Form />);
  await userEvent.type(screen.getByLabelText('Name'), 'Sara');
  await userEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(screen.getByText('Saved Sara', { exact: false })).toBeTruthy();
}

function App() {
  return <p>Press Run to test your test</p>;
}`,
expose: 'myTest',
check: R`
cleanup(); window.STEP = 1;
try { await tested(); } catch (e) { throw new Error('Your test fails on a correct form: ' + e.message.split('\n')[0]); }
cleanup(); window.STEP = 2;
let caught = false;
try { await tested(); } catch (e) { caught = true; }
cleanup(); window.STEP = 1;
assert(caught, 'Your test passes even when saving is broken. Check the saved text.');`,
hint: 'screen.getByLabelText("Name")',
why: 'The test only uses what a user can see, so it keeps working when you change the code inside.'
}
]);

/* ---------- Advanced React ---------- */
add('Pro 5: Advanced React', [
{
id: 'memo-calc', title: 'X1. useMemo',
learn: R`
[[useMemo]] keeps the result of slow work until its inputs change.

~~~
const sorted = useMemo(() => slowSort(items), [items]);
~~~`,
task: 'slowTotal runs again on every click of "Theme". Stop that with useMemo.',
start: R`
window.runs = 0;
const numbers = [1, 2, 3];
function slowTotal(list) { window.runs++; return list.reduce((a, b) => a + b, 0); }

function App() {
  const [dark, setDark] = useState(false);
  const total = slowTotal(numbers);
  return (
    <div>
      <p>Total: {total}</p>
      <button onClick={() => setDark(!dark)}>Theme</button>
    </div>
  );
}`,
solution: R`
window.runs = 0;
const numbers = [1, 2, 3];
function slowTotal(list) { window.runs++; return list.reduce((a, b) => a + b, 0); }

function App() {
  const [dark, setDark] = useState(false);
  const total = useMemo(() => slowTotal(numbers), []);
  return (
    <div>
      <p>Total: {total}</p>
      <button onClick={() => setDark(!dark)}>Theme</button>
    </div>
  );
}`,
check: R`
const before = window.runs;
await click('Theme'); await click('Theme');
assert(window.runs === before, 'slowTotal still runs on every click.');
assert(text().includes('Total: 6'), 'Keep showing Total: 6');`,
hint: 'useMemo(() => slowTotal(numbers), [])',
why: 'numbers never changes, so the result is calculated once.'
},
{
id: 'callback', title: 'X2. useCallback with memo',
learn: R`
A new function is made on every render. That breaks [[memo]], because the prop looks changed. [[useCallback]] keeps the same function.`,
task: 'Row is memo, but still renders when you press "Other". Fix it with useCallback.',
start: R`
window.rows = 0;
const Row = memo(function Row({ onPick }) {
  window.rows++;
  return <button onClick={onPick}>Pick</button>;
});

function App() {
  const [other, setOther] = useState(0);
  const [picked, setPicked] = useState(false);
  const pick = () => setPicked(true);
  return (
    <div>
      <button onClick={() => setOther(other + 1)}>Other</button>
      <Row onPick={pick} />
      {picked && <p>Picked</p>}
    </div>
  );
}`,
solution: R`
window.rows = 0;
const Row = memo(function Row({ onPick }) {
  window.rows++;
  return <button onClick={onPick}>Pick</button>;
});

function App() {
  const [other, setOther] = useState(0);
  const [picked, setPicked] = useState(false);
  const pick = useCallback(() => setPicked(true), []);
  return (
    <div>
      <button onClick={() => setOther(other + 1)}>Other</button>
      <Row onPick={pick} />
      {picked && <p>Picked</p>}
    </div>
  );
}`,
check: R`
const before = window.rows;
await click('Other'); await click('Other');
assert(window.rows === before, 'Row still renders again.');
await click('Pick');
assert(text().includes('Picked'), 'Pick must still work.');`,
hint: 'const pick = useCallback(() => setPicked(true), []);',
why: 'The function stays the same between renders, so memo sees the same prop.'
},
{
id: 'suspense', title: 'X3. lazy and Suspense',
learn: R`
[[lazy]] loads a component only when needed, which makes the first page faster. [[Suspense]] shows something while it loads.

~~~
const Chart = lazy(() => import('./Chart.jsx'));

<Suspense fallback={<p>Loading...</p>}>
  <Chart />
</Suspense>
~~~

Here a pretend import waits half a second.`,
task: 'Load Chart lazily with fakeImport, showing "Loading chart..." meanwhile.',
start: R`
const Chart = () => <p>Sales chart</p>;
const fakeImport = () => new Promise((ok) => setTimeout(() => ok({ default: Chart }), 500));

function App() {
  return <Chart />;
}`,
solution: R`
const Chart = () => <p>Sales chart</p>;
const fakeImport = () => new Promise((ok) => setTimeout(() => ok({ default: Chart }), 500));
const LazyChart = lazy(fakeImport);

function App() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <LazyChart />
    </Suspense>
  );
}`,
check: R`
assert(text().includes('Loading chart...'), 'Show Loading chart... first.');
await wait(900);
assert(text().includes('Sales chart'), 'Then show the chart.');`,
hint: 'const LazyChart = lazy(fakeImport); outside App.',
why: 'React shows the fallback until the lazy component has arrived.'
},
{
id: 'boundary', title: 'X4. Error boundaries',
learn: R`
If a component crashes while rendering, the whole app disappears. An [[error boundary]] catches it. It is the one place where a class is still needed.

~~~
class Boundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
~~~

It does not catch errors in event handlers or async code. Use try and catch there.`,
task: 'Broken crashes. Wrap it in a Boundary showing "Widget failed", so the title stays.',
start: R`
function Broken() {
  throw new Error('crash');
}

function App() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Put the widget here</p>
    </div>
  );
}`,
solution: R`
class Boundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Broken() {
  throw new Error('crash');
}

function App() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Boundary fallback={<p>Widget failed</p>}>
        <Broken />
      </Boundary>
    </div>
  );
}`,
check: R`
assert(text().includes('Dashboard') && text().includes('Widget failed'), 'Show the title and Widget failed.');
assert(src.includes('<Broken'), 'Keep Broken on the page, inside the boundary.');`,
hint: 'getDerivedStateFromError sets failed to true.',
why: 'Only the part inside the boundary is replaced. The rest keeps working.'
},
{
id: 'deferred', title: 'X5. Compound components',
learn: R`
Senior developers design components that are easy to use. [[Compound components]] share state through context.

~~~
<Tabs>
  <Tab id="a">First</Tab>
  <Tab id="b">Second</Tab>
  <Panel id="a">Hello</Panel>
</Tabs>
~~~

The user of Tabs does not manage any state.`,
task: 'Build Tabs, Tab and Panel so the code in App works. The first tab "a" is open at the start.',
start: R`
function Tabs({ children }) { return <div>{children}</div>; }
function Tab({ id, children }) { return <button>{children}</button>; }
function Panel({ id, children }) { return <p>{children}</p>; }

function App() {
  return (
    <Tabs>
      <Tab id="a">First</Tab>
      <Tab id="b">Second</Tab>
      <Panel id="a">Apples</Panel>
      <Panel id="b">Bananas</Panel>
    </Tabs>
  );
}`,
solution: R`
const TabsContext = createContext(null);

function Tabs({ children }) {
  const [active, setActive] = useState('a');
  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>;
}
function Tab({ id, children }) {
  const { setActive } = useContext(TabsContext);
  return <button onClick={() => setActive(id)}>{children}</button>;
}
function Panel({ id, children }) {
  const { active } = useContext(TabsContext);
  return active === id ? <p>{children}</p> : null;
}

function App() {
  return (
    <Tabs>
      <Tab id="a">First</Tab>
      <Tab id="b">Second</Tab>
      <Panel id="a">Apples</Panel>
      <Panel id="b">Bananas</Panel>
    </Tabs>
  );
}`,
check: R`
assert(text().includes('Apples') && !text().includes('Bananas'), 'Only Apples at the start.');
await click('Second');
assert(text().includes('Bananas') && !text().includes('Apples'), 'Second should show only Bananas.');`,
hint: 'Tabs keeps the state and shares it with context.',
why: 'The state is hidden inside Tabs, so the component is simple to reuse.'
}
]);

/* ---------- Login, backend ---------- */
add('Pro 6: Login and backend', [
{
id: 'auth', title: 'L1. Login flow',
learn: R`
The app shows different things for logged in users. The [[server]] must check the password and protect the data. Hiding a button in React is not security.

- Keep the session in an [[httpOnly cookie]] set by the server.
- Do not keep passwords anywhere in the browser.
- Use a ready service such as Supabase, Clerk, Auth.js or Firebase.`,
task: 'login() is a pretend server. Show a form with a password input and "Log in". Wrong password: show "Wrong password". Right one: show "Secret area" and a "Log out" button.',
start: R`
const login = async (password) => {
  if (password !== 'react') throw new Error('Wrong password');
  return { name: 'Student' };
};

function App() {
  return <div></div>;
}`,
solution: R`
const login = async (password) => {
  if (password !== 'react') throw new Error('Wrong password');
  return { name: 'Student' };
};

function App() {
  const [user, setUser] = useState(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      setUser(await login(password));
      setError('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (user) {
    return (
      <div>
        <h1>Secret area</h1>
        <button onClick={() => setUser(null)}>Log out</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit}>
      <input type="password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Log in</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}`,
check: R`
await type($('input[type="password"]'), 'nope'); await click('Log in');
assert(text().includes('Wrong password') && !text().includes('Secret area'), 'Show Wrong password.');
await type($('input[type="password"]'), 'react'); await click('Log in');
assert(text().includes('Secret area'), 'The right password shows Secret area.');
await click('Log out');
assert(!text().includes('Secret area') && $('input[type="password"]'), 'Log out returns to the form.');`,
hint: 'Use try and catch around await login(password).',
why: 'One user state decides which screen is shown.'
},
{
id: 'crud', title: 'L2. Talking to a backend',
learn: R`
A backend offers an [[API]]. The four actions are called CRUD.

~~~
GET    /todos        read
POST   /todos        create
PATCH  /todos/5      update
DELETE /todos/5      delete

await fetch('/todos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title }),
});
~~~`,
task: 'api is a pretend server. Load the list, add "Study" with an "Add" button, and delete with "X". Always show what the server returns.',
start: R`
let rows = [{ id: 1, title: 'Read' }];
const api = {
  list: async () => [...rows],
  create: async (title) => { rows.push({ id: Date.now(), title }); },
  remove: async (id) => { rows = rows.filter((r) => r.id !== id); },
};

function App() {
  return <ul></ul>;
}`,
solution: R`
let rows = [{ id: 1, title: 'Read' }];
const api = {
  list: async () => [...rows],
  create: async (title) => { rows.push({ id: Date.now(), title }); },
  remove: async (id) => { rows = rows.filter((r) => r.id !== id); },
};

function App() {
  const [todos, setTodos] = useState([]);
  const refresh = () => api.list().then(setTodos);

  useEffect(() => { refresh(); }, []);

  const add = async () => { await api.create('Study'); await refresh(); };
  const remove = async (id) => { await api.remove(id); await refresh(); };

  return (
    <div>
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>{t.title} <button onClick={() => remove(t.id)}>X</button></li>
        ))}
      </ul>
    </div>
  );
}`,
check: R`
await wait(150);
assert($$('li').length === 1, 'Load the first item.');
await click('Add'); await wait(100);
assert($$('li').length === 2 && text().includes('Study'), 'Add should show Study.');
await click($$('li button')[0]); await wait(100);
assert($$('li').length === 1 && !text().includes('Read'), 'X should delete that item.');`,
hint: 'Write one refresh function and call it after every change.',
why: 'The server holds the truth. After each change you read it again.'
}
]);

/* ---------- Quizzes ---------- */
const q = (question, options, answer, why) => ({ q: question, options, answer, why });
add('Pro 7: Quizzes', [
{
id: 'quiz-git', title: 'Q1. Git', learn: R`Read the Git page under Get the job first, then answer.`,
quiz: [
q('Which saves a snapshot of your staged changes?', ['git add', 'git commit', 'git push'], 1, 'add stages, commit saves, push uploads.'),
q('Which makes a new branch and moves to it?', ['git switch -c name', 'git merge name', 'git clone name'], 0, '-c means create.'),
q('What gets your teammates latest work?', ['git pull', 'git init', 'git status'], 0, 'pull downloads and merges.'),
q('What must never be committed?', ['README.md', '.env with secret keys', 'package.json'], 1, 'Add .env to .gitignore.'),
q('What is a pull request for?', ['Deleting a branch', 'Asking to merge your work after review', 'Installing packages'], 1, 'The team reviews before merging.')
]
},
{
id: 'quiz-next', title: 'Q2. Next.js',
learn: R`
## Key ideas
- Files in [[app]] become pages: [[app/about/page.js]] is [[/about]].
- [[layout.js]] wraps pages. [[loading.js]] and [[error.js]] show those states.
- Components are [[server components]] by default. They can await data and keep secrets.
- Add [["use client"]] for state, effects and click handlers.
- [[Server actions]] ([["use server"]]) let a form run code on the server. Check who the user is inside them.
- [[route.js]] makes an API endpoint.
- [[next/image]] and [[next/link]] give faster images and page changes.
- SSG builds pages ahead, SSR builds them per request, CSR renders in the browser.

The official course at nextjs.org/learn is the best practice.`,
quiz: [
q('Which file makes the address /blog?', ['app/blog.js', 'app/blog/page.js', 'pages/blog/index.css'], 1, 'Each folder is a part of the address, and page.js shows it.'),
q('You need useState. What do you add?', ['"use server"', '"use client"', 'Nothing'], 1, 'Server components cannot hold state.'),
q('Where is a secret API key safe?', ['In a client component', 'In server code', 'In NEXT_PUBLIC_ variables'], 1, 'NEXT_PUBLIC_ values are sent to the browser.'),
q('Which is good for a blog that rarely changes?', ['Static generation', 'Client rendering only', 'No rendering'], 0, 'Ready pages are fast and good for search engines.'),
q('What does loading.js do?', ['Loads CSS', 'Shows while the page is loading', 'Starts the server'], 1, 'It is a Suspense fallback for that folder.')
]
},
{
id: 'quiz-security', title: 'Q3. Security',
learn: R`
- React escapes text, so user text is shown safely. [[dangerouslySetInnerHTML]] turns that off. Clean the HTML first, for example with DOMPurify.
- Everything in browser code can be read by anyone. No secret keys there.
- The server checks every request: who is it, and may they do this?
- Validate on the client to help the user, and on the server for safety.
- Use HTTPS. Keep packages updated ([[npm audit]]).`,
quiz: [
q('You hide the Delete button from normal users. Is data safe?', ['Yes', 'No, the server must also check'], 1, 'Anyone can send the request without your button.'),
q('Which is risky with text from users?', ['{comment}', 'dangerouslySetInnerHTML'], 1, 'It can run their script in other browsers.'),
q('Where should a payment secret key be?', ['On the server', 'In React code', 'In localStorage'], 0, 'Browser code is public.'),
q('Where do you validate a form?', ['Only in the browser', 'Only on the server', 'Both'], 2, 'Browser for comfort, server for safety.')
]
},
{
id: 'quiz-backend', title: 'Q4. Backend and databases',
learn: R`
A [[database]] stores data in tables with rows and columns. [[SQL]] reads it.

~~~
SELECT title, price FROM products WHERE price < 20 ORDER BY price;
INSERT INTO products (title, price) VALUES ('Pen', 5);
UPDATE products SET price = 6 WHERE id = 1;
DELETE FROM products WHERE id = 1;
~~~

A small server in Node:

~~~
import { createServer } from 'node:http';

createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify([{ id: 1, title: 'Pen' }]));
}).listen(3000);
~~~

Learn Express next, or use Supabase for a ready database and login.`,
quiz: [
q('Which status means not found?', ['200', '404', '500'], 1, '200 is OK and 500 is a server error.'),
q('Which method creates something new?', ['GET', 'POST', 'DELETE'], 1, 'POST sends new data.'),
q('What does WHERE do in SQL?', ['Sorts rows', 'Chooses which rows', 'Makes a table'], 1, 'ORDER BY sorts.'),
q('UPDATE without WHERE changes...', ['one row', 'no rows', 'every row'], 2, 'Always check the WHERE.'),
q('How do you stop SQL injection?', ['Join text into the query', 'Use parameters', 'Hide the form'], 1, 'Parameters keep data separate from commands.')
]
},
{
id: 'quiz-design', title: 'Q5. App design and speed',
learn: R`
- Keep state as close as possible to where it is used. Lift it only when needed.
- Server data, such as users and products, belongs in a query cache, not in your own store.
- Organise by feature when an app grows: [[features/cart]], [[features/auth]].
- Big lists: paginate or [[virtualise]] (TanStack Virtual).
- Speed: smaller images, lazy loading, fewer packages. Measure with Lighthouse and the React Profiler.
- Accessibility: real buttons and labels, keyboard use, good contrast.`,
quiz: [
q('A list has 50,000 rows. Best fix?', ['Render all with memo', 'Show only the visible rows', 'Use more state'], 1, 'This is virtualisation.'),
q('Where should products from the server live?', ['A query cache', 'A global variable', 'Copied into many states'], 0, 'The cache handles loading and refresh.'),
q('What do you do before optimising?', ['Add useMemo everywhere', 'Measure', 'Rewrite the app'], 1, 'Find the real slow part first.'),
q('Which is the best clickable thing?', ['div with onClick', 'button', 'span with onClick'], 1, 'A button works with keyboard and screen readers.'),
q('A form value used by one component belongs in...', ['Redux', 'that component', 'context'], 1, 'Local state is simplest.')
]
}
]);
})();
