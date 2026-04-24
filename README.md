# Note Board App

A full-stack collaborative note-taking application built with modern web technologies. Create, manage, and share notes in real-time with a clean and intuitive user interface.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Docker Setup](#docker-setup)
- [Development](#development)
- [API Documentation](#api-documentation)
- [Project Pages & Routes](#project-pages--routes)
- [Contributing](#contributing)
- [License](#license)

## Overview

Note Board App is a comprehensive note-taking platform designed for users who want to organize their thoughts, ideas, and tasks efficiently. With real-time synchronization, authentication, and a modern UI, it provides a seamless experience for personal and collaborative note management.

## Features

✨ **Core Features**
- **User Authentication** - Secure sign-up and sign-in with Firebase Authentication
- **Note Management** - Create, read, update, and delete notes
- **Real-time Synchronization** - Live updates using WebSocket (Socket.io)
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **User Authorization** - Protected routes and role-based access control

🎯 **User Experience**
- Clean and intuitive interface built with modern UI components
- Toast notifications for user feedback
- Loading skeletons for better perceived performance
- Form validation and error handling
- Smooth animations and transitions

🔐 **Security**
- Firebase Authentication integration
- Protected API endpoints with JWT tokens
- Environment variable configuration
- Rate limiting for server APIs
- CORS protection

## Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) - React framework with SSR/SSG
- **Language**: TypeScript
- **Styling**: Tailwind CSS + PostCSS
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: TanStack React Query
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Real-time**: Socket.io Client
- **Authentication**: Firebase SDK
- **Icons**: Lucide React
- **Notifications**: Sonner

### Backend
- **Framework**: [NestJS](https://nestjs.com/) - Progressive Node.js framework
- **Language**: TypeScript
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication
- **Real-time**: Socket.io
- **HTTP Server**: Fastify
- **Testing**: Jest
- **Rate limiting**: Throttler
- **Linting**: ESLint
- **Formatting**: Prettier

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Firebase Emulator**: Local Firebase development environment
- **Database**: Firestore (Cloud or Emulator)

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Layer (Next.js)                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Pages          │ Components      │ Hooks    │ Utils   │ │
│  │  - Auth Pages   │ - NoteCard      │ - Auth   │ - API   │ │
│  │  - Dashboard    │ - NoteForm      │ - Notes  │ - Socket│ │
│  │  - Note Update  │ - Navbar        │ - Socket │ - Utils │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP/WebSocket
┌─────────────────────────────────────────────────────────────┐
│                  Server Layer (NestJS)                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Controllers    │ Services        │ Guards   │ DTOs    │ │
│  │  - Auth         │ - Auth Service  │ - Auth   │ - Signup| |
│  │  - Notes        │ - Note Service  │          │ - Note  | |
│  │  - Gateway      │ - Socket Logic  │          │         │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│               Data Layer (Firebase/Firestore)               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Authentication │ Firestore      │ Emulator            │ │
│  │  - Users        │ - Collections  │ - Local Dev         │ │
│  │  - Sessions     │ - Documents    │ - Testing           │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

### Root Directory
```
note-board-app/
├── docker-compose.yml          # Docker services orchestration
├── README.md                    # This file
├── firebase-emulator/           # Firebase emulator configuration
├── note-board-client/           # Frontend application (Next.js)
└── note-board-server/           # Backend application (NestJS)
```

### Frontend Structure (`note-board-client/`)
```
src/
├── app/                         # Next.js app router
│   ├── (board)/                # Private routes (authenticated)
│   │   ├── page.tsx            # Dashboard page
│   │   └── note/               # Note detail page
│   ├── (public)/               # Public routes
│   │   ├── signin/             # Sign in page
│   │   └── signup/             # Sign up page
│   ├── layout.tsx              # Root layout
│   ├── providers.tsx           # Context/providers setup
│   └── globals.css             # Global styles
├── components/                  # React components
│   ├── AuthGuard.tsx           # Authentication guard component
│   ├── Navbar.tsx              # Navigation bar
│   ├── NoteCard.tsx            # Individual note card
│   ├── NoteForm.tsx            # Note creation/editing form
│   ├── NoteFormModal.tsx       # Modal wrapper for form
│   ├── NoteListBoard.tsx       # Notes grid/list layout
│   ├── DeleteConfirmModal.tsx  # Delete confirmation dialog
│   ├── NoteSkeleton.tsx        # Loading skeleton
│   └── ui/                     # shadcn/ui components
├── hooks/                       # Custom React hooks
│   ├── useAuth.ts              # Authentication hook
│   ├── useAuthRedirect.ts      # Auth-based routing hook
│   ├── useNotes.ts             # Notes management hook
│   └── useSocket.ts            # WebSocket connection hook
├── lib/                         # Utility libraries
│   ├── api.ts                  # API client setup
│   ├── firebase.ts             # Firebase configuration
│   ├── socket.ts               # Socket.io setup
│   └── utils.ts                # Helper functions
└── types/                       # TypeScript type definitions
    ├── index.ts                # Exported types
    ├── note.type.ts            # Note interface
    └── user.type.ts            # User interface
```

### Backend Structure (`note-board-server/`)
```
src/
├── modules/                     # Feature modules
│   ├── auth/                   # Authentication module
│   │   ├── auth.controller.ts  # Auth endpoints
│   │   ├── auth.service.ts     # Auth business logic
│   │   ├── auth.module.ts      # Module definition
│   │   └── dto/                # Data transfer objects
│   ├── note/                   # Notes module
│   │   ├── note.controller.ts  # Notes endpoints
│   │   ├── note.service.ts     # Notes business logic
│   │   ├── note.gateway.ts     # WebSocket gateway
│   │   ├── note.module.ts      # Module definition
│   │   ├── dto/                # Note DTOs
│   │   └── schemas/            # Firestore schemas
│   └── firebase/               # Firebase module
│       └── firebase.module.ts  # Firebase integration
├── guards/                      # Authorization guards
│   └── auth.guard.ts           # JWT authentication guard
├── decorators/                  # Custom decorators
│   └── current-user.decorator.ts # Extract current user
├── types/                       # TypeScript types
│   ├── index.ts                # Exported types
│   └── user.type.ts            # User type definitions
├── seed/                        # Database seeding
│   └── index.ts                # Seed data script
├── app.module.ts               # Root module
├── app.controller.ts           # Root controller
└── main.ts                     # Application entry point
```

## Screenshots

### Authentication Pages
**Sign In Page**
![Sign In Page][signin-screenshot]

**Sign Up Page**
![Sign Up Page][signup-screenshot]

### Application Pages
**Note Board Dashboard**
![Dashboard][dashboard-screenshot]

**Note Details View**
![Note Update][note-update-screenshot]

**Create/Edit Note Modal**
![Note Form][note-form-screenshot]

### User Interface Components
**Navigation Bar**
![Navbar][navbar-screenshot]

**Note Cards**
![Note Cards][note-cards-screenshot]

**Loading States**
![Loading Skeleton][skeleton-screenshot]

[signin-screenshot]: https://via.placeholder.com/1200x800?text=Sign+In+Page
[signup-screenshot]: https://via.placeholder.com/1200x800?text=Sign+Up+Page
[dashboard-screenshot]: https://via.placeholder.com/1200x800?text=Dashboard
[note-update-screenshot]: https://via.placeholder.com/1200x800?text=Note+Details
[note-form-screenshot]: https://via.placeholder.com/1200x800?text=Note+Form+Modal
[navbar-screenshot]: https://via.placeholder.com/1200x800?text=Navigation+Bar
[note-cards-screenshot]: https://via.placeholder.com/1200x800?text=Note+Cards
[skeleton-screenshot]: https://via.placeholder.com/1200x800?text=Loading+Skeleton

## Getting Started

### Prerequisites
- **Node.js** (v24)
- **npm** or **yarn** package manager
- **Docker** & **Docker Compose** (for containerized setup)
- **Firebase Account** (for production) or use Firebase Emulator for development

### System Requirements
- **OS**: Windows, macOS, or Linux
- **Memory**: 8GB  minimum,  16GB recommended
- **Disk Space**: 2GB for dependencies and builds

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/ahmed3oun/note-board-app.git
cd note-board-app
```

### 2. Install Dependencies

**Frontend**
```bash
cd note-board-client
npm install
```

**Backend**
```bash
cd ../note-board-server
npm install
```

### 3. Configure Environment Variables

**Backend** (`note-board-server/.env.local`)
```env
# Firebase Configuration
FIREBASE_PROJECT_ID=note-board-3aa9d
FIREBASE_AUTH_EMULATOR_HOST=localhost:9099
FIRESTORE_EMULATOR_HOST=localhost:8080
<!-- FIREBASE_API_KEY=your_api_key -->
<!-- FIREBASE_AUTH_DOMAIN=your_auth_domain -->
<!-- FIREBASE_DATABASE_URL=your_database_url -->
<!-- FIREBASE_STORAGE_BUCKET=your_storage_bucket -->

# Server Configuration
CORS_ORIGIN=http://localhost:3000
PORT=5000
NODE_ENV=development
```

**Frontend** (`note-board-client/.env.local`)
```env
# Firebase Configuration
<!-- NEXT_PUBLIC_FIREBASE_API_KEY=http:/localhost:5000/ -->
<!-- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain -->
NEXT_PUBLIC_FIREBASE_PROJECT_ID=note-board-3aa9d
<!-- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket -->

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## Running the Application

### Development Mode (Local with Firebase Emulator)

#### Option 1: Using npm scripts (Recommended)

1. **Start Firebase Emulator**
```bash
cd firebase-emulator
firebase emulators:start --project note-board-3aa9d --only firestore,auth
```
Access the Firebase UI at: `http://localhost:4000`

2. **Start Backend Server** (in a new terminal)
```bash
cd note-board-server
npm run start:dev
```

3. **Seed Database** (in another terminal, optional)
```bash
cd note-board-server
npm run seed
```

4. **Start Frontend** (in another terminal)
```bash
cd note-board-client
npm run dev
```

Access the application at: `http://localhost:3000`

#### Option 2: Using Docker Compose

```bash
docker-compose up --build
```

Access:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Firebase Emulator UI**: http://localhost:4000

### Production Mode

**Build Frontend**
```bash
cd note-board-client
npm run build
npm run start
```

**Build Backend**
```bash
cd note-board-server
npm run build
npm run start:prod
```

## Docker Setup

### Build Docker Images

```bash
# Build all services
docker-compose build

# Build specific service
docker-compose build note-board-server
docker-compose build note-board-client
```

### Run Services

```bash
# Start all services
docker-compose up

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f [service-name]

# Stop all services
docker-compose down
```

### Docker Services

- **firebase-emulator**: Firebase emulator for local development
- **note-board-server**: NestJS backend API
- **note-board-client**: Next.js frontend application
- **note-board-seed**: Database seeding service
- **note-board-test**: Test execution service

## Development

### Running Tests

**Backend Unit Tests**
```bash
cd note-board-server
npm run test
npm run test:watch      # Watch mode
npm run test:cov        # With coverage
```

**Backend E2E Tests**
```bash
cd note-board-server
npm run test:e2e
```

**Frontend Testing**
```bash
cd note-board-client
npm run test            # Run tests
npm run test:watch     # Watch mode
```

### Code Quality

**Linting**
```bash
# Frontend
cd note-board-client
npm run lint

# Backend
cd note-board-server
npm run lint
```

**Formatting**
```bash
# Backend
cd note-board-server
npm run format
```

### Database Seeding

Populate the database with sample data:

```bash
cd note-board-server
npm run seed
```

This will create:
- Sample users
- Sample notes with various content
- Related associations

## API Documentation

### Authentication Endpoints

**Sign Up**
```
POST /auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "displayName": "John Doe"
}
```

**Sign In**
```
POST /auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Note Endpoints

**Get All Notes**
```
GET api/note/find
Authorization: Bearer {token}
```

**Get Note by ID**
```
GET api/note/find/:id
Authorization: Bearer {token}
```

**Create Note**
```
POST   api/note/new
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "My Note",
  "content": "Note content here",
  "color": "blue",
  "position": 1
}
```

**Update Note**
```
PATCH    api/note/update/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "id": "fugqSf8dsAEcds"
  "title": "Updated Title",
  "content": "Updated content",
  "color": "blue",
  "position": 1
}
```

**Delete Note**
```
DELETE  api/note/delete/:id
Authorization: Bearer {token}
```

### WebSocket Events

**Connect to Socket**
```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

// Authentication
socket.emit('authenticate', { token: 'your_token' });

// Listen for note updates
socket.on('note:updated', (note) => {
  console.log('Note updated:', note);
});

// Emit note changes
socket.emit('note:updated', { noteId: '123', title: 'New Title' });
```

## Project Pages & Routes

### Public Routes (No Authentication Required)
- **`/signin`** - User sign in page
- **`/signup`** - User registration page
- **`/`** - Redirect to dashboard or signin based on auth status

### Protected Routes (Authentication Required)
- **`/`** - Dashboard/Note Board main page
  - Displays grid of all user notes
  - Create new note button
  - Search and filter options
  - Delete note option
  - Edit note button
  
- **`/note/:id`** - Individual note update page
  - Full note content view
  - Update Note form
  - Share functionality (if enabled)

### Components & UI Pages

**Authentication Components**
- **AuthGuard**: Wrapper component that redirects unauthenticated users to signin
- **Navbar**: Navigation bar with user profile and logout option

**Note Management Components**
- **NoteCard**: Individual note display card with title, preview, and actions
- **NoteListBoard**: Grid layout displaying all notes
- **NoteForm**: Form for creating and editing notes
- **NoteFormModal**: Modal wrapper for the note form
- **DeleteConfirmModal**: Confirmation dialog for note deletion
- **NoteSkeleton**: Loading placeholder for notes

**UI Components** (shadcn/ui)
- Alert
- Avatar
- Button
- Card
- Dialog
- Form Field
- Input
- Label
- Select
- Separator
- Sheet
- Skeleton
- Spinner
- Textarea
- Sonner (Toast notifications)

## Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
   ```bash
   git clone https://github.com/ahmed3oun/note-board-app.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Write clean, documented code
   - Follow the project's code style
   - Add tests for new features
   - Update documentation as needed

4. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```

5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Describe your changes clearly
   - Link any related issues
   - Wait for code review and approval

### Code Style Guidelines
- Use TypeScript for type safety
- Follow ESLint rules
- Write meaningful commit messages
- Add comments for complex logic
- Keep components small and reusable

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the project wiki

## Changelog

### Version 1.0.0
- Initial release
- Basic note CRUD operations
- User authentication
- Real-time synchronization
- Responsive UI
- Docker support

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [NestJS](https://nestjs.com/) - Node.js framework
- [Firebase](https://firebase.google.com/) - Backend services
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Tailwind CSS](https://tailwindcss.com/) - Utility CSS framework

---

**Last Updated**: April 2026

For more information and updates, visit the project repository.
