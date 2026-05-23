# DriveFleet — Next.js Frontend

React.js থেকে Next.js 14 (App Router) এ convert করা হয়েছে।

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: NextAuth.js v4 (Google + Email/Password)
- **Styling**: Tailwind CSS
- **HTTP**: Axios
- **Toast**: react-hot-toast
- **Icons**: react-icons

## Project Structure

```
app/
├── (main)/              ← Navbar + Footer সহ layout
│   ├── page.js          ← Home
│   ├── cars/page.js     ← Explore Cars
│   ├── car/[id]/page.js ← Car Details
│   ├── add-car/page.js  ← Add Car (protected)
│   ├── my-added-cars/   ← My Cars (protected)
│   ├── my-bookings/     ← My Bookings (protected)
│   └── update-car/[id]/ ← Update Car (protected)
├── login/page.js
├── register/page.js
├── api/auth/[...nextauth]/route.js  ← NextAuth config
├── layout.js
├── globals.css
└── not-found.js

components/
├── Navbar.js
├── CarCard.js
└── Footer.js

providers/
└── AuthProvider.js      ← SessionProvider wrapper

lib/
└── axios.js             ← API helper

middleware.js            ← Protected routes
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Environment variables
`.env.local` file এ এগুলো দিন:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-here

# Google Cloud Console থেকে নিন
GOOGLE_CLIENT_ID=xxxx
GOOGLE_CLIENT_SECRET=xxxx

# আপনার Express backend URL
NEXT_PUBLIC_API_URL=https://drive-fleet-server.onrender.com
```

### 3. Google OAuth Setup
1. [Google Cloud Console](https://console.cloud.google.com/) এ যান
2. New Project তৈরি করুন
3. APIs & Services → Credentials → OAuth 2.0 Client IDs
4. Authorized redirect URIs তে যোগ করুন:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://your-domain.com/api/auth/callback/google`

### 4. Backend এ নতুন routes লাগবে
Express server এ এগুলো যোগ করতে হবে:
- `POST /auth/register` — নতুন user তৈরি
- `POST /auth/login` — email/password login (JWT return করবে)
- `POST /auth/google` — Google user upsert

### 5. Run
```bash
npm run dev
```

## Firebase থেকে NextAuth পার্থক্য

| Firebase (আগে) | NextAuth (এখন) |
|---|---|
| `useContext(AuthContext)` | `useSession()` |
| `user.email` | `session.user.email` |
| `localStorage.getItem('access-token')` | `session.accessToken` |
| `signOut(auth)` | `signOut()` from next-auth/react |
| `<AuthProvider>` (custom) | `<SessionProvider>` |
| `<PrivateRoute>` component | `middleware.js` (automatic) |
