# GSAP Animation Library

A full-stack web application for storing, managing, and retrieving custom GSAP animations for use in Webflow projects. Built with Next.js, TypeScript, FastAPI, and SQLite.

## Features

- 📚 Store and organize GSAP animations with rich metadata
- 🔍 Search and filter animations by name, category, and tags
- 👀 Live preview of animations in isolated iframe
- 📋 One-click code copying to clipboard
- ✏️ Full CRUD operations (Create, Read, Update, Delete)
- 🎨 Modern UI with Shadcn components
- 💾 SQLite database for simple, local storage
- 🎯 Monaco Editor for code editing with syntax highlighting

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **Monaco Editor** - Code editor
- **React Hot Toast** - Notifications
- **GSAP** - Animation preview

### Backend
- **FastAPI** - Python web framework
- **SQLite** - Database
- **SQLAlchemy** - ORM
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## Project Structure

```
test-project-1/
├── frontend/                 # Next.js application
│   ├── app/                  # App router pages
│   ├── components/           # React components
│   ├── lib/                  # Utilities, types, API client
│   ├── hooks/                # Custom React hooks
│   └── public/               # Static assets
│
├── backend/                  # FastAPI application
│   ├── main.py              # App initialization
│   ├── database.py          # Database setup
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── crud.py              # Database operations
│   ├── routers/             # API routes
│   └── config.py            # Configuration
│
├── CLAUDE.md                # Development guidelines
└── PLAN.md                  # Implementation plan
```

## Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+ (Note: Python 3.14 requires updated package versions)
- **Git**

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create environment file (optional):
   ```bash
   cp .env.example .env
   ```

5. Start the development server:
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`
   - API Documentation: `http://localhost:8000/docs`
   - Alternative docs: `http://localhost:8000/redoc`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Usage

### Creating an Animation

1. Click the **"New Animation"** button
2. Fill in the details:
   - **Name** (required): A descriptive name for your animation
   - **Description**: What the animation does
   - **Category**: Type of animation (Scroll, Hover, Page Load, etc.)
   - **Tags**: Keywords for easy filtering
   - **Dependencies**: GSAP plugins required
   - **GSAP Code** (required): JavaScript animation code
   - **Preview HTML**: HTML structure to preview the animation
   - **Notes**: Usage notes, browser compatibility, etc.
3. Click **"Create"**

### Viewing and Copying Animations

- **View**: Click the "View" button to see full details and live preview
- **Copy**: Click "Copy" to copy GSAP code to clipboard
- **Edit**: Click the edit icon to modify
- **Delete**: Click the trash icon to delete (with confirmation)

### Searching and Filtering

- **Search**: Type in the search bar to filter by name or description
- **Category**: Select a category from the dropdown
- **Tags**: Click tags to filter animations that include those tags

## API Endpoints

### Animations

- `GET /api/animations` - List all animations (with optional filters)
- `GET /api/animations/{id}` - Get single animation
- `POST /api/animations` - Create new animation
- `PUT /api/animations/{id}` - Update animation
- `DELETE /api/animations/{id}` - Delete animation

### Metadata

- `GET /api/animations/meta/categories` - Get all categories
- `GET /api/animations/meta/tags` - Get all tags

## Development

### Code Standards

This project follows strict code quality standards outlined in `CLAUDE.md`:

- TypeScript with explicit types (no `any`)
- Clean code principles (DRY, SOLID)
- Maximum function length: 50 lines
- Maximum file length: 300 lines
- Proper error handling
- Comprehensive comments for complex logic

### Running Tests

Frontend:
```bash
cd frontend
npm run type-check  # TypeScript check
npm run lint        # ESLint
```

Backend:
```bash
cd backend
source venv/bin/activate
pytest              # Run tests (when implemented)
black .             # Format code
ruff check .        # Lint code
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
npm start  # Run production server
```

Backend:
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

## Database

The SQLite database (`animations.db`) is created automatically on first run. It includes:

- **animations** table with fields:
  - id, name, description
  - gsap_code, preview_html
  - dependencies (JSON array)
  - category, tags (JSON array)
  - notes
  - created_at, updated_at

To reset the database, simply delete `backend/animations.db` and restart the server.

## Troubleshooting

### Backend won't start
- Ensure Python virtual environment is activated
- Check if port 8000 is already in use
- Verify all dependencies are installed

### Frontend won't start
- Clear `.next` directory: `rm -rf .next`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check if port 3000 is already in use

### Python 3.14 compatibility
If using Python 3.14, ensure you have the latest package versions:
- fastapi >= 0.115.0
- pydantic >= 2.10.0
- sqlalchemy >= 2.0.36

## Future Enhancements

- [ ] Export/import animations as JSON
- [ ] Animation versioning
- [ ] Duplicate animation feature
- [ ] Folder organization
- [ ] Dark mode toggle
- [ ] Animation templates
- [ ] Keyboard shortcuts (Cmd+K for search, Cmd+N for new)
- [ ] Drag-and-drop file upload for complex animations

## License

This is a personal project for managing Webflow GSAP animations.

## Contributing

This is a personal project, but feel free to fork and adapt for your own use!

## Acknowledgments

- **GSAP** by GreenSock for the animation library
- **Shadcn UI** for the beautiful component library
- **Next.js** team for the amazing React framework
- **FastAPI** for the elegant Python web framework
