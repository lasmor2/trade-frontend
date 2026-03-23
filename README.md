# TradeGame Frontend

A Next.js 14 React application with TypeScript for the TradeGame Telegram Mini App platform. Features daily trading challenges, 1v1 PvP duels, leaderboards, and user profiles.

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main app - auth flow & tab navigation
│   │   └── globals.css         # Global Tailwind CSS
│   ├── components/
│   │   ├── common/             # Reusable UI components
│   │   │   ├── Button.tsx      # Multi-variant button
│   │   │   ├── Card.tsx        # Card container components
│   │   │   ├── Tabs.tsx        # Tab navigation
│   │   │   ├── Loader.tsx      # Spinner & skeleton loaders
│   │   │   └── Alert.tsx       # Alert notification
│   │   ├── layout/             # Layout components
│   │   │   └── Header.tsx      # Sticky header with user info
│   │   └── features/           # Feature-specific components
│   │       ├── LoginForm.tsx   # Telegram authentication
│   │       ├── HomeTab.tsx     # Dashboard with stats
│   │       ├── ChallengeTab.tsx # Daily challenge interface
│   │       ├── DuelTab.tsx     # 1v1 duel matching
│   │       ├── LeaderboardTab.tsx # Top 10 rankings
│   │       └── ProfileTab.tsx  # User profile & stats
│   ├── hooks/                  # Custom React hooks
│   │   └── index.ts           # useUser, useChallenge, useTab, etc.
│   ├── services/               # API communication
│   │   └── api.ts             # Typed fetch wrapper & API clients
│   ├── types/                  # TypeScript interfaces
│   │   └── index.ts           # All type definitions
│   ├── constants/              # App configuration
│   │   └── index.ts           # API endpoints, game rules, UI text
│   └── lib/                    # Utility functions
│       └── utils.ts           # Telegram, formatting, helpers
├── .env.local                  # Environment variables (local)
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS config
└── next.config.ts              # Next.js configuration
```

## Installation

1. **Install dependencies:**

   ```bash
   cd frontend
   npm install
   ```

2. **Environment Setup:**
   Create or verify `.env.local`:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Technology Stack

- **Framework:** Next.js 14 (React with TypeScript)
- **Styling:** Tailwind CSS (utility-first)
- **State Management:** React Hooks (useState, useCallback, useEffect)
- **Type Safety:** TypeScript with strict mode
- **API Client:** Native fetch with typed wrappers
- **Mini App:** Telegram Mini App SDK integration

## Key Features

### Authentication

- **LoginForm Component:** Telegram authentication via `getTelegramInitData()`
- Auto-stores user in localStorage with token
- Redirects to app dashboard on successful login

### Tabs & Navigation

- **5 Main Tabs:**
  1. **Home:** Dashboard with quick stats and action buttons
  2. **Challenge:** Daily trading challenge (pick LONG/SHORT)
  3. **Duel:** 1v1 PvP duel matching and execution
  4. **Leaderboard:** Top 10 players with medals and stats
  5. **Profile:** User profile, statistics, and achievement records

### Game Features

**Daily Challenge:**

- One challenge per day with LONG/SHORT positions
- Difficulty levels: Easy, Medium, Hard
- Rewards based on difficulty (10-30 points)
- Feedback on submission with explanation
- Learn section explaining market moves

**PvP Duel:**

- 1v1 match against random opponent
- Pick LONG or SHORT position
- Opponent position auto-selected
- Market result determines winner
- Rewards or penalty on profile stats immediately

**Leaderboard:**

- Top 10 ranked players
- Shows: username, score, win rate, total wins
- Medals for top 3 (🥇🥈🥉)
- Quick access to user rank

**User Profile:**

- Account info (Telegram name, avatar/initials)
- Lifetime statistics (duels, wins, losses, win rate, score)
- Trading record (wins/losses/draws)
- Achievement indicators

## API Integration

All API calls are typed through the service layer in `src/services/api.ts`:

```typescript
// Authentication
await authService.login(initData);

// User
await userService.getProfile(userId);
await userService.getStats(userId);

// Daily Challenge
await challengeService.getTodayChallenge();
await challengeService.submitAnswer(challengeId, { userId, answer });

// Duel
await duelService.executeDuel({ player1Id, player2Id, positions });

// Leaderboard
await leaderboardService.getTopLeaderboard(limit);
await leaderboardService.getUserRank(userId);
```

### API Base URL

- Development: `http://localhost:5000` (set in `.env.local`)
- Production: Configure via `NEXT_PUBLIC_API_URL` environment variable

## Custom Hooks

### `useUser()`

Manages user authentication and profile

```typescript
const { user, stats, loading, loadUserProfile, setUser, setStats } = useUser();
```

### `useChallenge()`

Handles daily challenge state and submissions

```typescript
const {
  challenge,
  loading,
  submitted,
  feedback,
  loadTodayChallenge,
  submitAnswer,
} = useChallenge();
```

### `useLeaderboard(userId?)`

Manages leaderboard data and user ranking

```typescript
const { leaderboard, userRank, loading } = useLeaderboard(userId);
```

### `useTab()`

Manages active tab navigation state

```typescript
const { activeTab, setActiveTab } = useTab();
```

### `useLoading()`

Generic async operation loading wrapper

```typescript
const { loading, error, execute } = useLoading();
```

## Component Props

All components use TypeScript interfaces for type-safe props. See `src/types/index.ts` for complete definitions.

### Button Component

```typescript
<Button
  variant="primary" // primary | secondary | success | danger
  size="md"         // sm | md | lg
  onClick={() => {}}
  disabled={false}
  className="optional extra classes"
>
  Click me
</Button>
```

### Tabs Component

```typescript
<Tabs
  tabs={[{ id: "tab1", label: "Home" }]}
  activeTab="tab1"
  onTabChange={(tabId) => {}}
/>
```

### Card Component

```typescript
<Card>
  <CardHeader>Title</CardHeader>
  <CardBody>Content here</CardBody>
  <CardFooter>Footer</CardFooter>
</Card>
```

## Styling

This project uses **Tailwind CSS v4** with a custom configuration:

- Mobile-first responsive design
- Dark mode support (optional)
- Custom colors for game rewards and status
- Utility-first approach for rapid UI development

Key classes:

- `bg-blue-500` - Primary action color
- `bg-green-500` - Success states
- `bg-red-500` - Danger/losses
- `bg-yellow-500` - Warnings/neutral positions

## Running the App

### Development Mode

```bash
npm run dev
```

Auto-reloads on file changes. Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

## Backend Integration

Make sure the backend is running before testing:

```bash
cd ../backend
npm install
npm run dev
```

Backend should be accessible at `http://localhost:5000`

### Endpoints Called by Frontend

- `POST /api/auth/login` - Authenticate with Telegram
- `GET /api/user/profile/:userId` - Get user profile
- `GET /api/user/stats/:userId` - Get user statistics
- `GET /api/challenge/today` - Get today's challenge
- `POST /api/challenge/submit` - Submit challenge answer
- `POST /api/duel/execute` - Execute a duel
- `GET /api/leaderboard/top` - Get top leaderboard
- `GET /api/leaderboard/rank/:userId` - Get user rank

## Environment Variables

**Development (.env.local):**

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Production (.env.production.local):**

```
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Telegram Mini App Setup

The app automatically initializes Telegram Mini App features:

```typescript
import { initTelegramApp, getTelegramInitData } from "@/lib/utils";

// Initialize once on app load
initTelegramApp();

// Get user init data for authentication
const initData = getTelegramInitData();
```

## Error Handling

- Network errors display alert notifications
- Type system prevents runtime errors
- Components gracefully handle loading states
- Fallback UI for missing data

## Mobile Responsive

- Mobile-optimized layout with `max-w-2xl` constraint
- Touch-friendly buttons and tap targets
- Responsive grid layouts
- Fixed header for easy navigation
- Floating bottom padding for mobile keyboards

## Performance Optimization

- Next.js automatic code splitting
- Lazy loading of heavy components
- Image optimization for avatars
- Optimized re-renders with React.memo on heavy components
- Efficient hook dependency arrays

## Testing the app

1. **Start backend:** `npm run dev` in `backend/`
2. **Start frontend:** `npm run dev` in `frontend/`
3. **Visit:** http://localhost:3000
4. **Login:** Use Telegram Mini App authentication (or test mode)
5. **Test workflows:**
   - Submit challenge (LONG/SHORT)
   - Execute duel vs random opponent
   - View leaderboard rankings
   - Check profile stats

## Common Issues

### API Connection Fails

- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure backend is running (`npm run dev` in backend/)
- Verify backend port is 5000

### Telegram Data Not Loading

- App must run in Telegram Mini App context
- Test with `isInTelegram()` utility function
- Verify Bot Token in backend

### Types Not Generating

- Run `npm run type-check` to verify TypeScript
- Check import paths match file structure
- Ensure all services export proper types

## Future Enhancements

- [ ] Real-time duel matching (WebSocket)
- [ ] Tournament mode with brackets
- [ ] Daily streak tracking
- [ ] Social features (chat, friend requests)
- [ ] Advanced analytics and stats
- [ ] Mobile app native version
- [ ] Push notifications
- [ ] Offline mode support

## License

MIT License - See LICENSE file for details

