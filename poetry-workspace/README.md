# Poetry Workspace

A visual poetry workspace where creative thoughts can be captured and arranged like notes on a canvas. Think of it as a digital corkboard meets poetry journal.

## ✨ Features

- **Visual Canvas** - Drag and drop cards around the canvas to see relationships and patterns
- **Quick Capture** - A simple input field that's always accessible to jot down inspiration instantly  
- **Smart Card Types** - Automatically categorizes content as words, phrases, lines, themes, or inspiration
- **Real-time Updates** - See your canvas update instantly as you add and move cards
- **User Authentication** - Secure personal creative workspace with email/password or Google sign-in
- **Beautiful Design** - Calm, inspiring colors with subtle paper texture background

## 🎨 How It Works

### Quick Capture Examples
- Type `whispered secrets` → Creates a blue **phrase** card
- Type `nostalgic` → Creates a blue **word** card  
- Type `Theme: autumn` → Creates an orange **theme** card
- Type `"In gardens of memory"` → Creates a pink **inspiration** card

### Canvas Interactions
- **Click and drag** cards to rearrange them
- **Double-click** empty canvas space to create a new card
- **Click** cards to edit their content
- **Hover** over cards to see edit/delete options

## 🛠️ Tech Stack

Built with the production-ready Firebase stack:

- **React 18** + **TypeScript** - Type-safe component development
- **Vite** - Fast build tooling and development
- **Tailwind CSS 3.4.x** - Utility-first styling with design tokens
- **Firebase Auth** - Secure authentication with email/password and Google OAuth
- **Firebase Firestore** - Real-time database for storing poetry data
- **Vercel** - Production deployment and hosting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Firebase project set up
- Environment variables configured

### Installation

```bash
# Clone the repository
git clone https://github.com/calvinorr/poetryinspire.git
cd poetryinspire

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Firebase configuration

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=project_id
VITE_FIREBASE_STORAGE_BUCKET=project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=sender_id
VITE_FIREBASE_APP_ID=app_id
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PoetryCard.tsx  # Individual draggable cards
│   ├── PoetryCanvas.tsx # Main canvas workspace
│   ├── AuthForm.tsx    # Authentication forms
│   └── UserProfile.tsx # User profile dropdown
├── contexts/           # React context providers
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Main application pages
│   └── HomePage.tsx    # Primary workspace page
├── config/             # Configuration files
│   └── firebase.ts     # Firebase initialization
└── utils/              # Utility functions
    └── generateId.ts   # ID generation for cards
```

## 🎯 Design Philosophy

**"Capture fleeting thoughts, arrange them like notes on a corkboard, and watch your poetry emerge organically."**

- **Instant Capture** - No friction between inspiration and preservation
- **Visual Thinking** - Spatial arrangement helps discover connections
- **Organic Growth** - Poems emerge from collected fragments
- **Beautiful Experience** - Inspiring design that encourages creativity

## 🔒 Security & Privacy

- All user data is isolated and secure
- Firebase security rules prevent unauthorized access
- Environment variables keep sensitive configuration safe
- Authentication required for all personal creative work

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build locally
```

## 🚀 Deployment

This project is optimized for Vercel deployment:

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on every push to main branch

## 🎨 Contributing

This is a personal creative tool, but feel free to fork and adapt for your own poetry workspace!

## 📄 License

MIT License - Feel free to use this code for your own creative projects.

---

*Built with ❤️ for poets, writers, and anyone who captures thoughts in digital fragments.*