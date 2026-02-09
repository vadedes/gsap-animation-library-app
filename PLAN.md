# Webflow GSAP Animation Library - Implementation Plan

## Context

Building a web application to store and manage custom GSAP animations for Webflow projects. The app will serve as a personal library where animations can be stored with rich metadata (name, description, tags, categories, preview HTML, dependencies, notes) and easily copied for use in Webflow projects. This solves the problem of scattered animation code across multiple projects and provides a centralized, searchable repository.

## Technical Stack

**Frontend:**
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI components
- Additional libraries:
  - Prism.js or Monaco Editor for syntax highlighting
  - react-hot-toast for notifications
  - gsap (for live previews)

**Backend:**
- Python FastAPI
- SQLite database (simple, no separate server needed for personal use)
- SQLAlchemy ORM
- Pydantic for validation
- CORS middleware for Next.js integration

## Database Schema

**animations table:**
```sql
- id: INTEGER PRIMARY KEY
- name: VARCHAR(200) NOT NULL
- description: TEXT
- gsap_code: TEXT NOT NULL
- preview_html: TEXT (HTML structure for preview)
- dependencies: JSON (array of GSAP plugins, versions)
- category: VARCHAR(100) (e.g., "scroll", "hover", "page-load")
- tags: JSON (array of strings for filtering)
- notes: TEXT (usage notes, compatibility info)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

## Architecture Overview

### Project Structure
```
/Users/dave/Desktop/project-builds-2026/test-project-1/
├── frontend/                 # Next.js app
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx         # Main animations library view
│   │   └── api/             # Optional API routes
│   ├── components/
│   │   ├── ui/              # Shadcn components
│   │   ├── AnimationCard.tsx
│   │   ├── AnimationEditor.tsx
│   │   ├── AnimationPreview.tsx
│   │   ├── CodeDisplay.tsx
│   │   └── SearchFilters.tsx
│   ├── lib/
│   │   ├── api.ts           # API client functions
│   │   └── types.ts         # TypeScript interfaces
│   └── package.json
│
└── backend/                  # FastAPI app
    ├── main.py              # FastAPI app initialization
    ├── database.py          # Database connection & models
    ├── models.py            # SQLAlchemy models
    ├── schemas.py           # Pydantic schemas
    ├── crud.py              # Database operations
    ├── routers/
    │   └── animations.py    # Animation endpoints
    ├── requirements.txt
    └── animations.db        # SQLite database file
```

## API Endpoints

**Base URL:** `http://localhost:8000/api`

1. **GET /animations**
   - Query params: `?search=`, `?category=`, `?tags=`
   - Returns: List of all animations with metadata

2. **GET /animations/{id}**
   - Returns: Single animation with full details

3. **POST /animations**
   - Body: Animation object (name, description, code, etc.)
   - Returns: Created animation with ID

4. **PUT /animations/{id}**
   - Body: Updated animation data
   - Returns: Updated animation

5. **DELETE /animations/{id}**
   - Returns: Success confirmation

6. **GET /categories**
   - Returns: List of all unique categories

7. **GET /tags**
   - Returns: List of all unique tags

## Frontend Features & Components

### 1. Main Library View (`app/page.tsx`)
- Grid/list view of animation cards
- Search bar for filtering by name/description
- Category dropdown filter
- Tag filter chips
- "Add New Animation" button

### 2. Animation Card Component
- Display: name, category, tags, preview thumbnail
- Actions: View details, Edit, Delete, Copy code
- Copy button with clipboard success notification

### 3. Animation Editor/Creator Modal
- Form fields:
  - Name (required)
  - Category dropdown (with custom option)
  - Tags (multi-select or comma-separated)
  - Description textarea
  - GSAP Code editor (Monaco or textarea with Prism highlighting)
  - Preview HTML editor
  - Dependencies checklist (GSAP core, ScrollTrigger, etc.)
  - Notes textarea
- Live preview panel (optional, can refresh on demand)
- Save & Cancel buttons

### 4. Animation Detail View
- Full metadata display
- Syntax-highlighted code with copy button
- Live preview iframe showing the animation
- Edit & Delete actions

### 5. Live Preview Component
- Sandboxed iframe rendering preview HTML + GSAP code
- Loads GSAP from CDN
- Replay button to restart animation

### 6. Code Display Component
- Syntax highlighted GSAP code
- Copy to clipboard button
- Option to show code formatted for Webflow embed

## Implementation Steps

### Phase 1: Backend Setup
1. Initialize FastAPI project structure
   - Create `backend/` directory
   - Set up virtual environment
   - Install dependencies: `fastapi`, `uvicorn`, `sqlalchemy`, `pydantic`

2. Create database models (`models.py`)
   - Define Animation SQLAlchemy model matching schema

3. Implement CRUD operations (`crud.py`)
   - Create, read, update, delete functions

4. Build API routes (`routers/animations.py`)
   - Implement all 7 endpoints
   - Add request/response validation with Pydantic

5. Configure CORS for Next.js (`main.py`)
   - Allow localhost:3000 during development

6. Database initialization
   - Create SQLite database
   - Generate tables

### Phase 2: Frontend Setup
1. Initialize Next.js with TypeScript
   - `npx create-next-app@latest frontend --typescript --tailwind --app`

2. Install Shadcn UI
   - Initialize Shadcn: `npx shadcn-ui@latest init`
   - Add components: Button, Card, Input, Dialog, Badge, Select, Textarea

3. Install additional dependencies
   - `npm install @monaco-editor/react gsap react-hot-toast`

4. Create TypeScript interfaces (`lib/types.ts`)
   - Animation interface matching backend schema

5. Build API client (`lib/api.ts`)
   - Fetch functions for all endpoints
   - Error handling

### Phase 3: Core Features
1. Main library page
   - Fetch and display animations grid
   - Implement search functionality
   - Category and tag filters

2. Animation card component
   - Display animation metadata
   - Copy to clipboard action
   - Delete with confirmation

3. Create/Edit modal
   - Form with all fields
   - Monaco editor for code
   - Form validation
   - Submit to API

4. Animation detail view
   - Full metadata display
   - Syntax highlighted code display
   - Copy button

5. Live preview component
   - Iframe with GSAP loaded
   - Inject HTML + code
   - Replay functionality

### Phase 4: Polish & UX
1. Add loading states and skeletons
2. Error handling and toast notifications
3. Responsive design for mobile
4. Empty states for no animations
5. Confirmation dialogs for destructive actions
6. Keyboard shortcuts (Cmd+K for search, Cmd+N for new)

## Key Technical Decisions

1. **SQLite over PostgreSQL**: Personal use case doesn't require multi-user concurrency, SQLite is simpler with no separate database server to manage

2. **Next.js App Router**: Modern approach with server components where beneficial, though most will be client components for interactivity

3. **Monaco Editor**: Professional code editing experience with syntax highlighting, better than basic textarea with Prism

4. **Iframe Preview**: Sandboxed environment prevents animation code from affecting main app, easy to refresh/replay

5. **Copy to Clipboard**: Primary workflow is simple copy/paste into Webflow, no complex export formats needed

6. **JSON for arrays**: SQLite doesn't have native array types, JSON columns are sufficient for tags/dependencies

## Verification & Testing

**Backend Testing:**
1. Start FastAPI server: `cd backend && uvicorn main:app --reload`
2. Visit `http://localhost:8000/docs` for interactive API docs
3. Test each endpoint using FastAPI's Swagger UI
4. Verify CRUD operations create/update database records

**Frontend Testing:**
1. Start Next.js dev server: `cd frontend && npm run dev`
2. Test animation creation with sample GSAP code
3. Verify live preview renders correctly
4. Test copy to clipboard functionality
5. Test search and filtering
6. Test edit and delete operations
7. Verify responsive design on mobile viewport

**Integration Testing:**
1. Create animation with all fields populated
2. Verify it appears in library grid
3. Search for it by name and tags
4. Edit the animation
5. Preview the animation works
6. Copy code to clipboard
7. Delete animation with confirmation

**Sample GSAP Code for Testing:**
```javascript
gsap.to(".box", {
  duration: 2,
  x: 300,
  rotation: 360,
  ease: "power2.inOut",
  repeat: -1,
  yoyo: true
});
```

**Sample Preview HTML:**
```html
<div class="box" style="width:100px;height:100px;background:blue;"></div>
```

## Future Enhancements (Not in Initial Scope)
- Export animations as JSON file for backup
- Import animations from JSON
- Animation versioning
- Duplicate animation feature
- Folder organization
- Dark mode toggle
- Animation templates/starter kits
