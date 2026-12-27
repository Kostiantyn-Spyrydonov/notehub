# NoteHub 📝

A clean, responsive web app for managing personal notes — create, search, read
and delete them from any device.

🌐 **[Live Demo](https://notehub-six-eta.vercel.app)**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat&logo=reactquery&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat&logo=axios&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

## 📌 About

NoteHub keeps your notes in one place. Browse them page by page, find the right
one by keyword, open it on its own page, or add a new one in a couple of clicks.

The project started as a single-page **React + Vite** app and was then migrated
to **Next.js** with server-side rendering.

## 🚀 Key Features

- **Instant Search** — Debounced keyword search without page reloads.
- **Note Management** — Create notes in a modal with a validated form, and
  delete them in one click.
- **Note Pages** — Every note has its own link: `/notes/[id]`.
- **Server-Side Rendering** — Notes are already in the first HTML, thanks to
  prefetching and cache hydration.
- **Clear Feedback** — Loading states, error pages and toast notifications.
- **Responsive Design** — Adapts to phones, tablets and desktops.

## 🛠 Tech Stack

- **Core:** Next.js (App Router), React, TypeScript
- **Styling:** CSS Modules
- **Code Quality:** ESLint, Prettier
- **Key Libraries:**
  - `TanStack Query` (Data Fetching & Caching)
  - `Axios` (API Communication)
  - `Formik` + `Yup` (Forms & Validation)
  - `React Paginate` (Pagination)
  - `React Hot Toast` (User Notifications)

## ⚡ How It Works

1. 🖥 **Server** — requests the notes from the API and puts them in the cache.
2. 📦 **Hydration** — sends the page to the browser together with that cache.
3. 🌍 **Browser** — shows the notes right away, then handles search, pagination,
   creating and deleting.

## 📂 Project Structure

```text
notehub/
├── app/          # Pages, layout, loading and error states
├── components/   # UI components with their styles
├── lib/          # API requests
└── types/        # Shared TypeScript types
```

## 💻 Run Locally

> 🔑 You need **Node.js 24+** and an access token for the
> [NoteHub API](https://notehub-public.goit.study/api/docs).

1. Clone the repository:

```bash
git clone https://github.com/Kostiantyn-Spyrydonov/notehub.git
```

2. Navigate to project folder:

```bash
cd notehub
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add your token:

```bash
NEXT_PUBLIC_NOTEHUB_TOKEN=your_token
```

5. Start development server:

```bash
npm run dev
```

6. Open in browser:

```
http://localhost:3000
```

> ⚠️ **Note:** the `NEXT_PUBLIC_` prefix makes the token visible in the browser.
> Use it only with test notes.

## 👨‍💻 Author

**[Kostiantyn Spyrydonov](https://github.com/Kostiantyn-Spyrydonov)**

---

> 💡 _Note: Built as a learning project to practise Next.js, SSR and TanStack
> Query._
