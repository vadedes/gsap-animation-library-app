# Claude Code Instructions - Production-Grade Development Standards

## Project Overview

**Project Name:** Webflow GSAP Animation Library
**Purpose:** Personal web application for storing, managing, and retrieving custom GSAP animations for use in Webflow projects
**Stack:** Next.js (TypeScript) + FastAPI (Python) + SQLite
**Target Environment:** Local development, personal use

---

## Development Principles

### Code Quality Standards

1. **Type Safety First**
   - All TypeScript code must have explicit types, no `any` unless absolutely necessary
   - Use interfaces for data structures, types for unions/utilities
   - Backend Pydantic models must match frontend TypeScript interfaces

2. **Clean Code Principles**
   - Functions should do one thing and do it well
   - Maximum function length: 50 lines
   - Maximum file length: 300 lines
   - Use descriptive variable names (no single letters except loop indices)
   - Extract magic numbers and strings into named constants

3. **DRY (Don't Repeat Yourself)**
   - Extract repeated logic into reusable functions/hooks
   - Create shared components for common UI patterns
   - Use utility functions for common operations

4. **SOLID Principles**
   - Single Responsibility: Each module/class has one reason to change
   - Open/Closed: Open for extension, closed for modification
   - Dependency Inversion: Depend on abstractions, not concretions

---

## File Organization & Naming Conventions

### Frontend (Next.js)

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home/library page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Shadcn UI components (lowercase-with-dashes.tsx)
│   ├── AnimationCard.tsx # Feature components (PascalCase)
│   └── ...
├── lib/                   # Utilities and shared code
│   ├── api.ts            # API client functions
│   ├── types.ts          # TypeScript interfaces
│   ├── utils.ts          # Utility functions
│   └── constants.ts      # App-wide constants
├── hooks/                 # Custom React hooks (use*.ts)
└── public/               # Static assets
```

**Naming Rules:**

- Components: `PascalCase.tsx` (e.g., `AnimationCard.tsx`)
- Hooks: `use*.ts` (e.g., `useAnimations.ts`)
- Utilities: `camelCase.ts` (e.g., `formatDate.ts`)
- Types/Interfaces: `PascalCase` (e.g., `Animation`, `ApiResponse`)
- Constants: `SCREAMING_SNAKE_CASE` (e.g., `API_BASE_URL`)

### Backend (FastAPI)

```
backend/
├── main.py              # FastAPI app & configuration
├── database.py          # Database connection & session
├── models.py            # SQLAlchemy ORM models
├── schemas.py           # Pydantic request/response schemas
├── crud.py              # Database CRUD operations
├── routers/             # API route handlers
│   └── animations.py
├── utils/               # Utility functions
├── config.py            # Configuration & environment variables
└── requirements.txt     # Python dependencies
```

**Naming Rules:**

- Files: `snake_case.py`
- Classes: `PascalCase` (e.g., `AnimationModel`, `AnimationSchema`)
- Functions: `snake_case` (e.g., `get_animation`, `create_animation`)
- Constants: `SCREAMING_SNAKE_CASE`

---

## Coding Standards

### TypeScript/React Standards

1. **Component Structure**

   ```typescript
   // 1. Imports (grouped: external, internal, types)
   import { useState } from 'react'
   import { Button } from '@/components/ui/button'
   import { Animation } from '@/lib/types'

   // 2. Types/Interfaces
   interface AnimationCardProps {
     animation: Animation
     onEdit: (id: string) => void
     onDelete: (id: string) => void
   }

   // 3. Component
   export function AnimationCard({ animation, onEdit, onDelete }: AnimationCardProps) {
     // 3a. Hooks
     const [isLoading, setIsLoading] = useState(false)

     // 3b. Event handlers
     const handleCopy = () => { /* ... */ }

     // 3c. Render logic
     if (isLoading) return <Skeleton />

     // 3d. Return JSX
     return (
       <div>
         {/* ... */}
       </div>
     )
   }
   ```

2. **Error Handling**
   - Always wrap async operations in try-catch
   - Provide user-friendly error messages
   - Log errors for debugging

   ```typescript
   try {
     await api.createAnimation(data);
     toast.success('Animation created!');
   } catch (error) {
     console.error('Failed to create animation:', error);
     toast.error('Failed to create animation. Please try again.');
   }
   ```

3. **State Management**
   - Use local state for component-specific data
   - Lift state up when shared between components
   - Consider Context API for global state if needed

4. **API Calls**
   - All API functions in `lib/api.ts`
   - Use async/await, not promises
   - Include proper error handling
   ```typescript
   export async function getAnimations(
     params?: SearchParams,
   ): Promise<Animation[]> {
     const response = await fetch(
       `${API_BASE_URL}/animations?${new URLSearchParams(params)}`,
     );
     if (!response.ok) throw new Error('Failed to fetch animations');
     return response.json();
   }
   ```

### Python/FastAPI Standards

1. **Function Structure**

   ```python
   async def get_animation(
       animation_id: int,
       db: Session = Depends(get_db)
   ) -> schemas.Animation:
       """
       Retrieve a single animation by ID.

       Args:
           animation_id: The ID of the animation to retrieve
           db: Database session dependency

       Returns:
           Animation object with all fields

       Raises:
           HTTPException: If animation not found (404)
       """
       animation = crud.get_animation(db, animation_id)
       if not animation:
           raise HTTPException(status_code=404, detail="Animation not found")
       return animation
   ```

2. **Type Hints**
   - Always use type hints for function parameters and return values
   - Use `Optional[T]` for nullable values
   - Use `List[T]`, `Dict[K, V]` for collections

3. **Error Handling**
   - Use HTTPException for API errors with appropriate status codes
   - 400: Bad Request (validation errors)
   - 404: Not Found
   - 500: Internal Server Error

   ```python
   if not animation:
       raise HTTPException(
           status_code=404,
           detail=f"Animation with id {animation_id} not found"
       )
   ```

4. **Database Operations**
   - All CRUD operations in `crud.py`
   - Use context managers for transactions
   - Always commit and refresh after mutations
   ```python
   def create_animation(db: Session, animation: schemas.AnimationCreate) -> models.Animation:
       db_animation = models.Animation(**animation.dict())
       db.add(db_animation)
       db.commit()
       db.refresh(db_animation)
       return db_animation
   ```

---

## Git Workflow

### Branch Strategy

- **main**: Production-ready code, always stable
- **develop**: Integration branch for features (optional for solo projects)
- **feature/\***: New features (e.g., `feature/animation-preview`)
- **fix/\***: Bug fixes (e.g., `fix/copy-clipboard-ios`)

### Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring (no feature change)
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (dependencies, build config)

**Examples:**

```
feat(frontend): add animation preview component
fix(api): handle null tags in search query
docs: update setup instructions in README
refactor(backend): extract validation logic to utils
```

### Pre-Commit Checklist

Before committing:

- [ ] Code follows style guidelines
- [ ] No console.logs or debugger statements (except intentional logging)
- [ ] All TypeScript errors resolved
- [ ] Python code passes linting (ruff/black)
- [ ] No hardcoded secrets or API keys
- [ ] File paths use constants, not magic strings
- [ ] Error handling is present for all async operations

---

## Testing Requirements

### Frontend Testing

1. **Component Testing** (when implementing tests)
   - Use React Testing Library
   - Test user interactions, not implementation details
   - Test accessibility

2. **Manual Testing Checklist**
   - [ ] Create animation with all fields
   - [ ] Edit animation
   - [ ] Delete animation (with confirmation)
   - [ ] Search by name
   - [ ] Filter by category and tags
   - [ ] Copy code to clipboard
   - [ ] Live preview loads and plays
   - [ ] Responsive on mobile (viewport < 768px)
   - [ ] Keyboard navigation works

### Backend Testing

1. **API Testing**
   - Use FastAPI's TestClient for endpoint tests
   - Test happy paths and error cases
   - Test validation rules

2. **Manual API Testing**
   - Use FastAPI auto-generated docs at `/docs`
   - Test each endpoint with valid/invalid data
   - Verify response schemas match Pydantic models

---

## Security Best Practices

### Frontend Security

1. **Input Validation**
   - Sanitize user input before rendering (prevent XSS)
   - Validate form inputs client-side and server-side
   - Use DOMPurify for HTML content if needed

2. **Safe Code Execution**
   - Iframe previews must use sandbox attribute
   - Load GSAP from trusted CDN (official GSAP CDN)
   - Never use `eval()` or `new Function()` with user input

3. **Data Handling**
   - No sensitive data in localStorage
   - Use HTTPS in production (even for personal use)

### Backend Security

1. **Input Validation**
   - Use Pydantic schemas for all request validation
   - Validate string lengths (prevent DoS via large payloads)
   - Sanitize SQL inputs (SQLAlchemy ORM prevents SQL injection)

2. **CORS Configuration**
   - Restrict origins in production (not `"*"`)
   - Development: allow `http://localhost:3000`
   - Production: allow only your domain

3. **Error Messages**
   - Don't expose internal errors to clients
   - Use generic error messages in responses
   - Log detailed errors server-side only

---

## Performance Considerations

### Frontend Performance

1. **React Optimization**
   - Use `React.memo()` for expensive components
   - Debounce search input (300ms)
   - Lazy load Monaco Editor (dynamic import)
   - Virtualize long lists (100+ animations)

2. **Asset Optimization**
   - Use Next.js Image component for images
   - Lazy load components not in viewport
   - Code split by route

3. **API Optimization**
   - Implement client-side caching for GET requests
   - Optimistic UI updates for better UX
   - Pagination if animation count > 100

### Backend Performance

1. **Database Optimization**
   - Index frequently queried columns (name, category)
   - Use database-level search for filtering
   - Limit query results with pagination

2. **Response Optimization**
   - Return only necessary fields
   - Use response models to control serialization
   - Enable gzip compression

---

## Error Handling & Logging

### Frontend Error Handling

1. **User-Facing Errors**

   ```typescript
   // Good: Specific, actionable
   toast.error('Failed to save animation. Please check your connection.');

   // Bad: Generic, unhelpful
   toast.error('Error occurred');
   ```

2. **Error Boundaries**
   - Wrap app in error boundary to catch React errors
   - Show fallback UI with recovery options

3. **Logging**
   - Use `console.error()` for errors
   - Use `console.warn()` for warnings
   - Remove debug logs before committing

### Backend Error Handling

1. **Structured Logging**

   ```python
   import logging

   logger = logging.getLogger(__name__)

   try:
       result = perform_operation()
   except Exception as e:
       logger.error(f"Operation failed: {str(e)}", exc_info=True)
       raise HTTPException(status_code=500, detail="Internal server error")
   ```

2. **Error Responses**
   ```python
   {
       "detail": "Animation not found"  # User-friendly message
   }
   ```

---

## API Design Principles

1. **RESTful Conventions**
   - `GET /animations` - List all
   - `GET /animations/{id}` - Get one
   - `POST /animations` - Create
   - `PUT /animations/{id}` - Update (full)
   - `PATCH /animations/{id}` - Update (partial)
   - `DELETE /animations/{id}` - Delete

2. **Request/Response Consistency**
   - All requests accept JSON
   - All responses return JSON
   - Use consistent field names (snake_case for API, camelCase for frontend)

3. **Pagination & Filtering**

   ```
   GET /animations?page=1&limit=20&search=fade&category=scroll&tags=smooth,fast
   ```

4. **Status Codes**
   - 200: Success (GET, PUT, PATCH)
   - 201: Created (POST)
   - 204: No Content (DELETE)
   - 400: Bad Request (validation error)
   - 404: Not Found
   - 500: Server Error

---

## Documentation Requirements

1. **Code Comments**
   - Document "why", not "what" (code should be self-documenting)
   - Use JSDoc for complex functions
   - Add TODO comments with context and owner

   ```typescript
   // TODO(@dave): Implement animation versioning after MVP
   ```

2. **README.md**
   - Project description and purpose
   - Setup instructions (prerequisites, installation)
   - Running the app (dev and production)
   - Project structure overview
   - Contributing guidelines

3. **API Documentation**
   - FastAPI auto-generates OpenAPI docs at `/docs`
   - Add descriptions to endpoints and schemas

   ```python
   @router.post("/animations", response_model=schemas.Animation, status_code=201)
   async def create_animation(
       animation: schemas.AnimationCreate,
       db: Session = Depends(get_db)
   ):
       """
       Create a new GSAP animation.

       - **name**: Animation name (required, max 200 chars)
       - **gsap_code**: JavaScript code for the animation (required)
       - **preview_html**: HTML structure for preview (optional)
       - **category**: Animation category (optional)
       - **tags**: Array of tags for filtering (optional)
       """
   ```

---

## Environment Variables

### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_ENV=development
```

### Backend (.env)

```bash
DATABASE_URL=sqlite:///./animations.db
CORS_ORIGINS=http://localhost:3000
LOG_LEVEL=INFO
```

**Important:**

- Never commit `.env` files to git
- Add `.env*` to `.gitignore` (except `.env.example`)
- Document all env vars in `.env.example`

---

## Deployment Checklist

### Pre-Deployment

- [ ] All tests passing
- [ ] No console errors in browser
- [ ] Backend runs without errors
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] Security audit completed
- [ ] Performance tested (Lighthouse score > 90)

### Production Configuration

- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Set secure database password
- [ ] Enable error tracking (Sentry, LogRocket)
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Minimize and bundle assets

---

## Maintenance & Monitoring

1. **Dependency Updates**
   - Review updates monthly
   - Update minor/patch versions promptly
   - Test thoroughly before updating major versions

2. **Database Maintenance**
   - Backup database weekly (personal use)
   - Monitor database size
   - Vacuum SQLite database periodically

3. **Monitoring (if deployed)**
   - Track API response times
   - Monitor error rates
   - Set up uptime monitoring

---

## Code Review Guidelines

When reviewing code (or self-reviewing):

### Checklist

- [ ] **Functionality**: Does it work as intended?
- [ ] **Code Quality**: Is it clean, readable, maintainable?
- [ ] **Performance**: Any obvious performance issues?
- [ ] **Security**: Any security vulnerabilities?
- [ ] **Testing**: Are edge cases handled?
- [ ] **Documentation**: Is complex logic documented?
- [ ] **Consistency**: Follows project conventions?

### Questions to Ask

- Can this be simpler?
- Is this the right abstraction level?
- Are there any edge cases not handled?
- Is error handling sufficient?
- Would another developer understand this?
- Is there an already existing package online I could use to do all these so I woun't have to keep building stuff from scratch?
- if using an already exisisting package online, is this package reliable or I'll be better of building something custom myself?

---

## Quick Reference Commands

### Frontend

```bash
cd frontend
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

### Backend

```bash
cd backend
source venv/bin/activate       # Activate virtual environment
uvicorn main:app --reload      # Start dev server (http://localhost:8000)
python -m pytest               # Run tests
black .                        # Format code
ruff check .                   # Lint code
```

---

## Additional Resources

- **Next.js Docs**: https://nextjs.org/docs
- **FastAPI Docs**: https://fastapi.tiangolo.com
- **Shadcn UI**: https://ui.shadcn.com
- **GSAP Docs**: https://gsap.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

## Notes for Claude

When implementing this project:

1. Start with backend (database → API) before frontend
2. Test each API endpoint before building UI
3. Use Shadcn components as-is, don't customize unless needed
4. Prioritize functionality over aesthetics in MVP
5. Ask for clarification if requirements are ambiguous
6. Follow the plan in PLAN.md for implementation steps
7. All code must follow the standards outlined in this document
8. When in doubt, choose simplicity over complexity

**Remember:** This is production-grade code, not a prototype. Write code you'd be proud to maintain a year from now.
