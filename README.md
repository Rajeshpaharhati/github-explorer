# ⬡ GitHub Explorer

A sleek, dark-themed web app that lets you explore any GitHub user's profile and repositories using the GitHub REST API.

![GitHub Explorer Preview](https://via.placeholder.com/800x450/0a0a0f/00e5a0?text=GitHub+Explorer)

---

## ✨ Features

- 🔍 **Search any GitHub user** by username
- 👤 **Profile card** — avatar, bio, stats (repos, followers, following), location
- 📦 **Repository grid** — view up to 30 most recently updated repos
- 🏷️ **Filter by language** — dynamically generated from the user's repos
- 🔃 **Sort repos** — by updated date, stars, forks, or name (A–Z)
- ⏳ **Skeleton loading states** — polished shimmer placeholders while fetching
- ⚠️ **Error handling** — clear messages for invalid usernames or API failures
- 📱 **Responsive layout** — works on mobile, tablet, and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Bundler | Vite |
| Styling | Plain CSS (CSS Variables) |
| Fonts | Syne (display) + Space Mono (mono) |
| API | [GitHub REST API v3](https://docs.github.com/en/rest) |
| Language | JavaScript (ES Modules) |

---

## 📁 Project Structure

```
github-explorer/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component & state
    ├── services/
    │   └── github.js         # GitHub API calls
    ├── components/
    │   ├── SearchBar.jsx     # Username search input
    │   ├── UserCard.jsx      # Profile display
    │   ├── RepoCard.jsx      # Single repo card
    │   ├── FilterBar.jsx     # Language filter + sort
    │   ├── ErrorMessage.jsx  # Error display
    │   └── SkeletonLoader.jsx# Loading placeholders
    └── styles/
        └── global.css        # All styles
```

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/Rajeshpaharhati/github-explorer.git

# 2. Navigate into the project folder
cd github-explorer

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🌐 API Usage

This project uses the **public GitHub REST API** — no authentication or API key required.

| Endpoint | Purpose |
|---|---|
| `GET /users/{username}` | Fetch user profile data |
| `GET /users/{username}/repos` | Fetch user repositories |

> **Note:** The unauthenticated rate limit is **60 requests/hour** per IP. For higher limits, you can add a `Authorization: token YOUR_TOKEN` header in `src/services/github.js`.

---

## 📄 License

MIT
