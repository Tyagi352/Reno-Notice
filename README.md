# Reno Notice Board

A full-stack Notice Board web application built for the Reno Engineering assignment. It supports full CRUD (Create, Read, Update, Delete) operations.

## Features
- View a list of notices displayed as responsive cards on both desktop and mobile.
- Urgent notices are automatically prioritized and displayed first with a visible red badge.
- Create new notices or edit existing ones through a unified form.
- Confirmations are requested before deleting a notice to prevent accidental data loss.
- Fully server-side validated API routes.

## Tech Stack
- **Framework**: Next.js (Pages Router)
- **Database**: PostgreSQL (hosted on Neon)
- **ORM**: Prisma
- **Styling**: Tailwind CSS

## How to run the project locally

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd reno-notice
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your database connection string:
   ```env
   DATABASE_URL="postgresql://user:password@endpoint.neon.tech/neondb?sslmode=require"
   ```

4. **Set up the Database:**
   Generate the Prisma Client and push the schema to your database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

