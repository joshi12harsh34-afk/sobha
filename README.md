# Eldeco 7 Peaks Residences - Real Estate Website

A modern, responsive real estate website built with Next.js 14, TypeScript, and Tailwind CSS. This application uses **Next.js API Routes** with **PostgreSQL** for data storage.

## Features

- 🏠 Luxury real estate project showcase
- 📱 Fully responsive design
- ⚡ Next.js API Routes for backend functionality
- 🎨 Modern UI with Tailwind CSS
- 📧 Contact forms with PostgreSQL storage
- 🗺️ Location and amenities showcase
- 📸 Image gallery
- 💰 Price list and project details
- 🗄️ PostgreSQL database integration

## Tech Stack

- **Framework**: Next.js 14.1.0 (App Router with API Routes)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Validation**: Zod

## Project Structure

```
app/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── leads/        # Leads API endpoints
│   │   └── enquiries/    # Enquiries API endpoints
│   ├── about/            # About page
│   ├── amenities/        # Amenities page
│   ├── contact/          # Contact page
│   ├── gallery/          # Gallery page
│   ├── location/         # Location page
│   ├── price-list/       # Price list page
│   └── page.tsx          # Home page
├── src/
│   ├── lib/
│   │   ├── db/              # Database utilities
│   │   │   ├── connection.ts # PostgreSQL connection
│   │   │   └── schema.sql    # Database schema
│   │   └── validations/      # Zod validation schemas
├── src/
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   └── ui-custom/   # Custom components
│   ├── data/            # Project data and configuration
│   └── lib/             # Utilities and configurations
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+ installed and running

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up PostgreSQL database:**
```bash
# Create database
createdb eldeco7peaks

# Or using psql
psql -U postgres
CREATE DATABASE eldeco7peaks;
```

3. **Run database schema:**
```bash
psql -U postgres -d eldeco7peaks -f src/lib/db/schema.sql
```

4. **Set up environment variables:**
Create a `.env.local` file in the root directory:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=eldeco7peaks
DB_USER=postgres
DB_PASSWORD=your_password_here

# Node Environment
NODE_ENV=development
```

### Development

1. **Start the Next.js development server:**
```bash
npm run dev
```

2. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

The application includes both frontend and API routes, so no separate backend server is needed!

### Building for Production

```bash
npm run build
npm start
```

This will build and start the Next.js production server with API routes enabled.

## Database Setup

### PostgreSQL Installation

**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Or use Chocolatey: `choco install postgresql`

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Create Database and Tables

1. **Connect to PostgreSQL:**
```bash
psql -U postgres
```

2. **Create database:**
```sql
CREATE DATABASE eldeco7peaks;
\c eldeco7peaks
```

3. **Run schema:**
```bash
psql -U postgres -d eldeco7peaks -f src/lib/db/schema.sql
```

Or manually copy and paste the SQL from `src/lib/db/schema.sql` into psql.

## API Routes

The application uses Next.js API Routes (located in `app/api/`):

### Leads API
- `POST /api/leads` - Create a new lead
- `GET /api/leads` - Get all leads (with pagination)
- `GET /api/leads/[id]` - Get lead by ID
- `PUT /api/leads/[id]` - Update lead
- `DELETE /api/leads/[id]` - Delete lead
- `GET /api/leads/statistics` - Get lead statistics

### Enquiries API
- `POST /api/enquiries` - Create a new enquiry

All API routes use:
- **Zod** for input validation
- **PostgreSQL** for data storage
- **TypeScript** for type safety

## Database Schema

The database includes two main tables:

### `leads` Table
- Stores contact form submissions
- Fields: name, email, phone, project_interested, message, status, etc.
- Indexes on: created_at, status, phone, email

### `enquiries` Table
- Stores enquiry form submissions (from modal)
- Fields: name, phone, email, project_interested, status, etc.
- Indexes on: created_at, phone

See `src/lib/db/schema.sql` for complete schema definition.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `eldeco7peaks` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | (required) |
| `NODE_ENV` | Environment | `development` |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Vercel automatically detects Next.js and handles API routes.

### Other Platforms

For platforms that support Node.js:
1. Set environment variables
2. Run `npm run build`
3. Run `npm start`

## Migration from MongoDB/Express.js

This project has been migrated from MongoDB/Express.js to PostgreSQL/Next.js API Routes:
- ✅ All routes converted to Next.js API Routes
- ✅ MongoDB models converted to PostgreSQL schema
- ✅ Express.js routes converted to Next.js route handlers
- ✅ Mongoose replaced with `pg` (node-postgres)
- ✅ Backend folder removed (no longer needed)

## Troubleshooting

### Database Connection Issues

1. **Check PostgreSQL is running:**
```bash
# Linux/macOS
sudo systemctl status postgresql
# or
brew services list

# Windows
# Check Services panel
```

2. **Verify connection string:**
```bash
psql -U postgres -d eldeco7peaks
```

3. **Check environment variables:**
Ensure `.env.local` has correct database credentials.

### API Route Errors

- Check browser console for errors
- Check server logs in terminal
- Verify database tables exist: `\dt` in psql
- Test API routes directly: `curl http://localhost:3000/api/health`

## License

Private project - All rights reserved
