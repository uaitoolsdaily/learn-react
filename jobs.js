GUIDES.push(
{
id: 'git', group: 'Get the job', title: 'Git and GitHub',
learn: R`
Every React job expects Git. Use your [[personal]] GitHub account.

~~~
git init
git add .
git commit -m "Add expense form"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/my-app.git
git push -u origin main
~~~

Daily work in a team:

~~~
git switch -c add-login      # new branch
git add . && git commit -m "Add login form"
git push -u origin add-login # then open a pull request on GitHub
git switch main && git pull
~~~

Commit small changes with clear messages. Employers look at your history.`
},
{
id: 'ts', group: 'Get the job', title: 'TypeScript for React',
learn: R`
TypeScript finds mistakes before you run the app. Start a project with [[--template react-ts]].

~~~
type Product = { id: number; name: string; price: number };

type Props = {
  product: Product;
  onAdd: (id: number) => void;
  highlight?: boolean;          // ? means optional
};

function ProductCard({ product, onAdd, highlight = false }: Props) {
  return <button onClick={() => onAdd(product.id)}>{product.name}</button>;
}

const [user, setUser] = useState<Product | null>(null);
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value);
~~~

Avoid [[any]]. Practice: convert your expense tracker to TypeScript.`
},
{
id: 'testing', group: 'Get the job', title: 'Testing',
learn: R`
~~~
npm install -D vitest jsdom @testing-library/react @testing-library/user-event
~~~

~~~
// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import Counter from './Counter';

test('adds one when + is clicked', async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole('button', { name: '+' }));
  expect(screen.getByText('Count: 1')).toBeDefined();
});
~~~

Run [[npx vitest]]. Test what the user sees and does, not the state inside.`
},
{
id: 'portfolio', group: 'Get the job', title: 'Portfolio that gets interviews',
learn: R`
Three finished projects are better than ten half ones.

## 1. Shop
Product list from an API, search, filter, cart with context or Zustand, React Router.

## 2. Dashboard
Login screen, table with sorting, a form with validation, TypeScript and tests.

## 3. Your special one
A Next.js site using WordPress as the backend. This shows real work experience.

## Each project needs
- A live link and a GitHub link
- A README: what it does, a screenshot, how to run it
- Loading, error and empty states
- Works on a phone
- Works with the keyboard, and inputs have labels

Never copy client code or client content into your portfolio.`
},
{
id: 'jobhunt', group: 'Get the job', title: 'Applying and interviewing',
learn: R`
## Your CV
One or two pages. Put project links at the top. Write what you built and what changed for users. Only list skills you can talk about.

## Where to look
LinkedIn, company career pages, Bayt, Naukrigulf, Indeed, Wellfound and remote job boards. Titles to search: React developer, frontend developer, web developer.

## Apply
Send a few good applications every day, each with 3 lines about that company. If you have WordPress experience, say it. Many agencies want both.

## Live coding tasks to practise until easy
- Counter, todo list, search filter
- Fetch a list with loading and error
- Tabs, accordion, modal, pagination
- Form with validation
- A custom hook such as useDebounce

## In the interview
Think aloud. Ask what the task should do before coding. If you do not know, say how you would find out.`
}
);
