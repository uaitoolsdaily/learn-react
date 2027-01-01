/* HTML and CSS lessons. html: true means the code is a web page, checked with check(doc, style, ok) */
const GROUP = 'Start: HTML and CSS';

LESSONS.unshift(
{
id: 'html-text', group: GROUP, title: 'W1. Your first web page', html: true,
learn: String.raw`
A website is made of three things. [[HTML]] is the content, [[CSS]] is the look, [[JavaScript]] is the behaviour. React comes later and is built on all three.

HTML uses [[tags]]. Most open and close.

~~~
<h1>Main title</h1>
<h2>Smaller title</h2>
<p>A paragraph with <strong>important</strong> words.</p>
<ul>
  <li>First item</li>
  <li>Second item</li>
</ul>
~~~`,
task: 'Make a page about you: one h1 with your name, one paragraph, and a list with 3 things you like.',
start: '<h1></h1>\n',
solution: '<h1>Sam</h1>\n<p>I am learning to make websites.</p>\n<ul>\n  <li>Coffee</li>\n  <li>Music</li>\n  <li>Football</li>\n</ul>',
check: (d, style, ok) => {
  ok(d.querySelectorAll('h1').length === 1 && d.querySelector('h1').textContent.trim(), 'Write your name inside one h1.');
  ok(d.querySelector('p') && d.querySelector('p').textContent.trim(), 'Add a paragraph with some text.');
  ok(d.querySelectorAll('ul li').length >= 3, 'Add a ul with 3 li items.');
},
hint: 'Open a tag, write the text, close it: <p>Hello</p>',
why: 'The tags tell the browser what each piece of text is: a title, a paragraph or a list.'
},
{
id: 'html-links', group: GROUP, title: 'W2. Links and images', html: true,
learn: String.raw`
Some tags have [[attributes]], extra information inside the opening tag.

~~~
<a href="https://react.dev">Read about React</a>
<a href="about.html">My second page</a>
<img src="photo.jpg" alt="A red car" width="300">
~~~

- [[href]] is where the link goes.
- [[src]] is the image file. Keep it in the same folder as your page.
- [[alt]] describes the image for people who cannot see it.`,
task: 'Add a link to https://developer.mozilla.org with some text, and an image with src="me.jpg" and a useful alt.',
start: '<h1>My links</h1>\n',
solution: '<h1>My links</h1>\n<a href="https://developer.mozilla.org">Learn HTML</a>\n<img src="me.jpg" alt="Me smiling">',
check: (d, style, ok) => {
  const a = d.querySelector('a[href="https://developer.mozilla.org"]');
  ok(a && a.textContent.trim(), 'Add the link with text inside it.');
  ok(d.querySelector('img[src="me.jpg"]'), 'Add an img with src="me.jpg".');
  ok(d.querySelector('img').alt.trim(), 'Describe the picture in alt.');
},
hint: '<a href="...">text</a> and <img src="..." alt="...">',
why: 'The picture shows as broken here because there is no me.jpg. The alt text is shown instead, which is what it is for.'
},
{
id: 'html-layout', group: GROUP, title: 'W3. Page structure and forms', html: true,
learn: String.raw`
Use tags that say what each part is. Search engines and screen readers depend on it.

~~~
<header> <nav>links</nav> </header>
<main>
  <section>...</section>
</main>
<footer>...</footer>

<form>
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <button>Send</button>
</form>
~~~`,
task: 'Make a header, a main and a footer. Inside main put a form with a labelled email input and a button.',
start: '<header></header>\n',
solution: '<header><h1>Contact us</h1></header>\n<main>\n  <form>\n    <label for="email">Email</label>\n    <input id="email" type="email" required>\n    <button>Send</button>\n  </form>\n</main>\n<footer>Thank you</footer>',
check: (d, style, ok) => {
  ok(d.querySelector('header') && d.querySelector('main') && d.querySelector('footer'), 'Use header, main and footer.');
  const input = d.querySelector('main form input[type="email"]');
  ok(input, 'Put a form with an email input inside main.');
  ok(input.labels.length, 'Connect a label: <label for="email"> and <input id="email">.');
  ok(d.querySelector('form button'), 'Add a button.');
},
hint: 'The for on the label must be the same as the id on the input.',
why: 'Clicking the label now puts the cursor in the input, and screen readers can name it.'
},
{
id: 'css-box', group: GROUP, title: 'W4. CSS: colours and spacing', html: true,
learn: String.raw`
CSS chooses elements with a [[selector]] and gives them properties.

~~~
<style>
  body { font-family: sans-serif; }
  h1 { color: navy; }
  .card {            /* class="card" */
    background: #eef;
    padding: 20px;   /* space inside */
    margin: 10px;    /* space outside */
    border: 1px solid #99c;
    border-radius: 12px;
  }
</style>
~~~

Every element is a box: content, padding, border, margin. This is the [[box model]].`,
task: 'Style the card: background color, 20px padding and 12px rounded corners. Make the h2 blue with color: blue.',
start: '<style>\n  .card {\n  }\n</style>\n\n<div class="card">\n  <h2>Coffee</h2>\n  <p>15 AED</p>\n</div>',
solution: '<style>\n  body { font-family: sans-serif; }\n  .card { background: #eef; padding: 20px; border-radius: 12px; }\n  h2 { color: blue; }\n</style>\n\n<div class="card">\n  <h2>Coffee</h2>\n  <p>15 AED</p>\n</div>',
check: (d, style, ok) => {
  const card = style('.card');
  ok(card.paddingTop === '20px', 'Give .card padding: 20px.');
  ok(card.borderTopLeftRadius === '12px', 'Give .card border-radius: 12px.');
  ok(card.backgroundColor !== 'rgba(0, 0, 0, 0)', 'Give .card a background colour.');
  ok(style('h2').color === 'rgb(0, 0, 255)', 'Make the h2 blue.');
},
hint: '.card { padding: 20px; }',
why: 'The dot means a class. Every element with class="card" gets these rules.'
},
{
id: 'css-flex', group: GROUP, title: 'W5. Flexbox: things in a row', html: true,
learn: String.raw`
Put [[display: flex]] on the parent to arrange its children.

~~~
nav {
  display: flex;
  justify-content: space-between;  /* left and right */
  align-items: center;             /* up and down */
  gap: 16px;
}
~~~

Use [[flex-direction: column]] to stack them instead.`,
task: 'Make the nav a flex row with the items pushed to both sides and a 16px gap.',
start: '<style>\n  nav {\n  }\n</style>\n\n<nav>\n  <strong>My Shop</strong>\n  <a href="#">Cart</a>\n</nav>',
solution: '<style>\n  nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; }\n</style>\n\n<nav>\n  <strong>My Shop</strong>\n  <a href="#">Cart</a>\n</nav>',
check: (d, style, ok) => {
  const nav = style('nav');
  ok(nav.display === 'flex', 'Use display: flex on nav.');
  ok(nav.justifyContent === 'space-between', 'Use justify-content: space-between.');
  ok(nav.columnGap === '16px', 'Use gap: 16px.');
},
hint: 'All three lines go inside nav { }.',
why: 'The parent controls the layout. The two children are placed at the ends of the row.'
},
{
id: 'css-grid', group: GROUP, title: 'W6. Grid and phones', html: true,
learn: String.raw`
[[Grid]] makes rows and columns. A [[media query]] changes styles on small screens. Most visitors use a phone.

~~~
.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
@media (max-width: 600px) {
  .products { grid-template-columns: 1fr; }
}
~~~

Put this in the head of a real page so phones show it at the correct size:

~~~
<meta name="viewport" content="width=device-width, initial-scale=1">
~~~`,
task: 'Show .products as a grid with 3 equal columns, and 1 column under 400px wide.',
start: '<style>\n  .products div { background: #eef; padding: 20px; }\n</style>\n\n<div class="products">\n  <div>One</div>\n  <div>Two</div>\n  <div>Three</div>\n</div>',
solution: '<style>\n  .products { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n  .products div { background: #eef; padding: 20px; }\n  @media (max-width: 400px) {\n    .products { grid-template-columns: 1fr; }\n  }\n</style>\n\n<div class="products">\n  <div>One</div>\n  <div>Two</div>\n  <div>Three</div>\n</div>',
check: (d, style, ok) => {
  const columns = () => style('.products').gridTemplateColumns.split(' ').length;
  const frame = d.defaultView.frameElement;
  ok(style('.products').display === 'grid', 'Use display: grid on .products.');
  frame.style.width = '700px';
  const wide = columns();
  frame.style.width = '320px';
  const narrow = columns();
  frame.style.width = '';
  ok(wide === 3, 'Use 3 columns: repeat(3, 1fr).');
  ok(narrow === 1, 'Add a media query so narrow screens get 1 column.');
},
hint: '@media (max-width: 400px) { .products { grid-template-columns: 1fr; } }',
why: '1fr means one equal share. The media query replaces the columns when the screen is narrow.'
}
);

GUIDES.unshift({
id: 'publish', group: 'Make a website', title: 'Publish your first website',
learn: String.raw`
## 1. Make the files
Make a folder called [[my-website]]. In VS Code or Notepad create [[index.html]]:

~~~
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My website</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello</h1>
  <script src="script.js"></script>
</body>
</html>
~~~

Create [[style.css]] and [[script.js]] next to it. Double-click index.html to see your page.

## 2. Put it online free
- Make a personal account on github.com.
- Create a public repository called [[my-website]].
- Choose "Add file", then "Upload files", and drop your three files.
- Open Settings, then Pages. Choose the branch [[main]] and press Save.
- After a few minutes your site is at [[https://YOUR-NAME.github.io/my-website/]]

## 3. Make it better
Add an about page, a contact section and your photo. Check it on your phone.

## 4. Then
Do the JavaScript lessons, then React.`
});
