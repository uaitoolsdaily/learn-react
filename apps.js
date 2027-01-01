/* API integration, complete websites, online shops and apps */
(() => {
const R = String.raw;
const add = (group, list) => list.forEach((l) => LESSONS.push({ group, ...l }));
const q = (question, options, answer, why) => ({ q: question, options, answer, why });

// A pretend server with the same shape as the real fetch, so exercises work every time
const server = R`
let products = [{ id: 1, title: 'Pen', price: 5 }, { id: 2, title: 'Bag', price: 80 }];
const fakeFetch = async (url, options = {}) => {
  const reply = (status, data) => ({ ok: status < 400, status, json: async () => data });
  if (url === '/products' && !options.method) return reply(200, [...products]);
  if (url === '/products' && options.method === 'POST') {
    if (!options.headers || options.headers['Content-Type'] !== 'application/json') return reply(400, { error: 'Send JSON' });
    const item = { id: Date.now(), ...JSON.parse(options.body) };
    products.push(item);
    return reply(201, item);
  }
  return reply(404, { error: 'Not found' });
};
`;

add('Pro 8: API integration', [
{
id: 'api-get', title: 'P1. GET data from an API',
learn: R`
An [[API]] is a way for programs to talk. Most send [[JSON]].

~~~
const res = await fetch('https://dummyjson.com/products');
if (!res.ok) throw new Error('Status ' + res.status);
const data = await res.json();
~~~

[[fetch]] does not fail on 404 or 500, so always check [[res.ok]]. Here [[fakeFetch]] works the same way without internet problems.`,
task: 'Load /products with fakeFetch and show each title in an li. Show "Loading..." first.',
start: server + R`
function App() {
  return <ul></ul>;
}`,
solution: server + R`
function App() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await fakeFetch('/products');
      if (!res.ok) throw new Error('Status ' + res.status);
      setItems(await res.json());
    }
    setTimeout(load, 300);
  }, []);

  if (!items) return <p>Loading...</p>;
  return <ul>{items.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}`,
check: R`
await wait(600);
assert($$('li').map((x) => x.textContent).join() === 'Pen,Bag', 'Show Pen and Bag.');
assert(src.includes('useEffect') && src.includes('.json()'), 'Load inside useEffect and use res.json().');`,
hint: 'setItems(await res.json()) inside an async function in useEffect.',
why: 'The effect asks the server once, and saving the answer in state draws the list.'
},
{
id: 'api-post', title: 'P2. POST: send data',
learn: R`
~~~
const res = await fetch('/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Cap', price: 30 }),
});
const created = await res.json();
~~~`,
task: 'Button "Add" sends { title: "Cap", price: 30 } with POST and then shows "Created Cap".',
start: server + R`
function App() {
  return <button>Add</button>;
}`,
solution: server + R`
function App() {
  const [message, setMessage] = useState('');
  async function add() {
    const res = await fakeFetch('/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Cap', price: 30 }),
    });
    if (!res.ok) return setMessage('Failed');
    const created = await res.json();
    setMessage('Created ' + created.title);
  }
  return <div><button onClick={add}>Add</button><p>{message}</p></div>;
}`,
check: R`
await click('Add'); await wait(100);
assert(text().includes('Created Cap'), 'Expected: Created Cap');
assert(src.includes('JSON.stringify') && src.includes('Content-Type'), 'Send headers and a JSON body.');`,
hint: 'The body must be a string: JSON.stringify(...)',
why: 'The header tells the server the body is JSON. The server answers with the new item.'
},
{
id: 'api-error', title: 'P3. Errors and retry',
learn: R`
Networks fail. Show a clear message and a way to try again.

~~~
try { ... } catch (e) { setError(e.message); }
~~~

Keys: a secret API key must stay on your server. Your React app calls your server, and your server calls the other API. [[CORS]] errors are fixed on the server.`,
task: 'getPrice fails the first time. On error show "Could not load" and a "Retry" button. On success show "Price: 20".',
start: R`
let tries = 0;
const getPrice = async () => {
  tries++;
  if (tries === 1) throw new Error('Network');
  return 20;
};

function App() {
  return <p></p>;
}`,
solution: R`
let tries = 0;
const getPrice = async () => {
  tries++;
  if (tries === 1) throw new Error('Network');
  return 20;
};

function App() {
  const [price, setPrice] = useState(null);
  const [failed, setFailed] = useState(false);

  async function load() {
    setFailed(false);
    try {
      setPrice(await getPrice());
    } catch {
      setFailed(true);
    }
  }
  useEffect(() => { load(); }, []);

  if (failed) return <div><p role="alert">Could not load</p><button onClick={load}>Retry</button></div>;
  if (price === null) return <p>Loading...</p>;
  return <p>Price: {price}</p>;
}`,
check: R`
await wait(100);
assert(text().includes('Could not load'), 'The first try fails. Show Could not load.');
await click('Retry'); await wait(100);
assert(text().includes('Price: 20'), 'Retry should show Price: 20');`,
hint: 'Put the loading code in a function that both the effect and the button call.',
why: 'Retry runs the same function again, so there is one place for loading.'
}
]);

const basket = R`
const catalog = [{ id: 1, name: 'Shirt', price: 50 }, { id: 2, name: 'Shoes', price: 120 }];
`;

add('Pro 9: Online shops', [
{
id: 'shop-cart', title: 'E1. Cart with quantities',
learn: R`
An online shop needs: product list, product page, cart, checkout, payment and orders.

Store only product ids and quantities. Calculate names and totals from the catalog.`,
task: 'Each product has "Add NAME". The cart shows lines like "Shirt x 2" in li and "Total: N".',
start: basket + R`
function App() {
  return (
    <div>
      {catalog.map((p) => <button key={p.id}>Add {p.name}</button>)}
      <ul></ul>
      <p>Total: 0</p>
    </div>
  );
}`,
solution: basket + R`
function App() {
  const [cart, setCart] = useState({});
  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const lines = catalog.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return (
    <div>
      {catalog.map((p) => <button key={p.id} onClick={() => add(p.id)}>Add {p.name}</button>)}
      <ul>{lines.map((l) => <li key={l.id}>{l.name} x {l.qty}</li>)}</ul>
      <p>Total: {total}</p>
    </div>
  );
}`,
check: R`
await click('Add Shirt'); await click('Add Shirt'); await click('Add Shoes');
assert($$('li').map((x) => x.textContent).join() === 'Shirt x 2,Shoes x 1', 'Show Shirt x 2 and Shoes x 1.');
assert(text().includes('Total: 220'), 'Total should be 220.');`,
hint: 'Keep an object like { 1: 2, 2: 1 } in state.',
why: 'The cart holds the smallest data, and everything shown is calculated from it.'
},
{
id: 'shop-coupon', title: 'E2. Coupon, delivery, VAT',
learn: R`
Checkout rules are normal functions. Keep them outside components so they are easy to test.

The [[server]] must calculate the real price again. Never trust a total sent by the browser.`,
task: 'Write totals(subtotal, code): code "SAVE10" gives 10 percent off. Delivery is 20, free from 200 after discount. VAT is 5 percent of discounted subtotal plus delivery. Return the final number.',
start: R`
function totals(subtotal, code) {
  return subtotal;
}

function App() {
  return <p>{totals(100, '')} | {totals(300, 'SAVE10')}</p>;
}`,
solution: R`
function totals(subtotal, code) {
  const discounted = code === 'SAVE10' ? subtotal * 0.9 : subtotal;
  const delivery = discounted >= 200 ? 0 : 20;
  return (discounted + delivery) * 1.05;
}

function App() {
  return <p>{totals(100, '')} | {totals(300, 'SAVE10')}</p>;
}`,
check: R`
assert(text() === '126 | 283.5', 'Expected 126 | 283.5 but got ' + text());`,
hint: 'First the discount, then delivery, then VAT.',
why: 'The order of the steps matters, so one function keeps it in one place.'
},
{
id: 'shop-checkout', title: 'E3. Checkout form',
learn: R`
Ask only for what you need. Disable the button while the order is being sent, so it is not sent twice.`,
task: 'Inputs with aria-label "Name" and "Address", button "Place order". Empty field: show "Fill in all fields". Else call placeOrder, disable the button while waiting, then show "Order 1001 received".',
start: R`
const placeOrder = (order) => new Promise((ok) => setTimeout(() => ok({ number: 1001 }), 300));

function App() {
  return <button>Place order</button>;
}`,
solution: R`
const placeOrder = (order) => new Promise((ok) => setTimeout(() => ok({ number: 1001 }), 300));

function App() {
  const [form, setForm] = useState({ name: '', address: '' });
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!form.name || !form.address) return setMessage('Fill in all fields');
    setSending(true);
    const order = await placeOrder(form);
    setSending(false);
    setMessage('Order ' + order.number + ' received');
  }

  return (
    <form onSubmit={submit}>
      <input name="name" aria-label="Name" value={form.name} onChange={change} />
      <input name="address" aria-label="Address" value={form.address} onChange={change} />
      <button type="submit" disabled={sending}>Place order</button>
      <p>{message}</p>
    </form>
  );
}`,
check: R`
await click('Place order');
assert(text().includes('Fill in all fields'), 'Show Fill in all fields.');
await type($('input[aria-label="Name"]'), 'Sam'); await type($('input[aria-label="Address"]'), 'Street 1');
await click('Place order');
assert($('button').disabled, 'Disable the button while sending.');
await wait(600);
assert(text().includes('Order 1001 received'), 'Show Order 1001 received.');`,
hint: 'setSending(true) before await, false after.',
why: 'The disabled button prevents a double order.'
},
{
id: 'shop-quiz', title: 'E4. Payments and orders',
learn: R`
## Taking payments
Use a payment provider: Stripe, Telr, PayTabs, Tap or Razorpay. Use their hosted page or their form, so card numbers never touch your server.

## The safe flow
- Browser sends product ids and quantities to your server.
- Server calculates the price and creates a payment.
- Customer pays on the provider's page.
- Provider calls your server (a [[webhook]]). Your server checks its signature and marks the order paid.

Practise only with [[test mode]] keys.

## Ready platforms
Many shops use WooCommerce or Shopify. A React developer can build a custom front end with the WooCommerce Store API or Shopify Storefront API.`,
quiz: [
q('Who calculates the final price?', ['The browser', 'Your server'], 1, 'Browser values can be changed.'),
q('When is an order really paid?', ['When the thank you page opens', 'When the server confirms with the provider'], 1, 'Anyone can open a page address.'),
q('Should you save card numbers?', ['Yes, in your database', 'No, the provider handles them'], 1, 'It is dangerous and strictly regulated.'),
q('What is a webhook?', ['A React hook', 'The provider calling your server about an event'], 1, 'It is how you learn about payments.')
]
}
]);

add('Pro 10: Apps', [
{
id: 'app-quiz', title: 'A1. React Native basics',
learn: R`
[[React Native]] makes Android and iPhone apps with React. Start with [[Expo]].

~~~
npx create-expo-app@latest my-app
cd my-app
npx expo start
~~~

Install [[Expo Go]] on your phone and scan the code.

~~~
import { View, Text, Pressable } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View style={{ padding: 40 }}>
      <Text>Count: {count}</Text>
      <Pressable onPress={() => setCount(count + 1)}>
        <Text>Add one</Text>
      </Pressable>
    </View>
  );
}
~~~

State, props and hooks are the same. The tags are different: [[View]] for div, [[Text]] for text, [[TextInput]] for input, [[FlatList]] for lists. Styles are JavaScript objects and use flexbox, column first.`,
quiz: [
q('Which shows text?', ['<p>', '<Text>', '<span>'], 1, 'React Native has no HTML tags.'),
q('Which handles a tap?', ['onPress', 'onClick'], 0, 'Phones use press events.'),
q('Best for a long list?', ['FlatList', 'Many View tags'], 0, 'It draws only what is visible.'),
q('Default flex direction?', ['row', 'column'], 1, 'Phones are tall.')
]
}
]);

GUIDES.push(
{
id: 'full-site', group: 'Build and launch', title: 'A complete website, start to live',
learn: R`
## 1. Plan
Write who it is for, the pages (Home, About, Services, Contact), and one goal, such as a message from a customer.

## 2. Design
Sketch on paper. Choose 2 colours and 1 or 2 fonts. Design the phone view first.

## 3. Build
Use Next.js. Make header, footer and one component per section.

## 4. Content
Real text and compressed images with alt text.

## 5. Forms
Send the contact form through your server or a form service. Add spam protection.

## 6. Quality
Check phone, keyboard use, Lighthouse, broken links and a 404 page.

## 7. Search engines
A title and description on each page, one h1, sitemap and robots file.

## 8. Launch
Put the code on GitHub, import it in Vercel, connect your domain, then add analytics with a privacy page.

## 9. After
Keep backups, update packages and test the form every month.

Check the terms of the hosting plan before using a free plan for a business.`
},
{
id: 'full-shop', group: 'Build and launch', title: 'A complete online shop',
learn: R`
A good big project: Next.js, Supabase (database and login) and Stripe in test mode.

## Tables
- products: id, title, price, image, stock
- orders: id, user_id, total, status, created_at
- order_items: order_id, product_id, quantity, price

## Build in this order
- Product list and product page.
- Cart saved in the browser.
- Login.
- Checkout on the server, with prices read from the database.
- Payment and webhook.
- Order history and an admin page.
- Row level security, so users see only their own orders.

## Before real customers
Refunds, delivery, terms, privacy, VAT rules and a business licence. Ask about the rules in your country.`
},
{
id: 'apps', group: 'Build and launch', title: 'Apps: installable and native',
learn: R`
## Installable website (PWA)
Easiest way to an app. Add a [[manifest.json]] with name, icons and [["display": "standalone"]], link it in your page, and add a service worker for offline use. [[vite-plugin-pwa]] does most of it.

## React Native with Expo
For real store apps. Learn Expo Router for screens, then camera, notifications and storage from the Expo packages.

## Publishing
Expo's build service makes the files. Google Play and Apple both need a developer account with a fee, and they review the app.

## First app ideas
A notes app, an expense tracker, then your shop as an app using the same API.`
}
);
})();
