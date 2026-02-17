
  # Portfolio website design

  This is a code bundle for Portfolio website design. The original project is available at https://www.figma.com/design/fjWz9AtbteeQquyTRKkdSx/Portfolio-website-design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Supabase setup

  1. Copy `.env.example` to `.env`.
  2. Fill:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
     - `VITE_ADMIN_EMAILS` (emails admin separes par des virgules)
  3. Create table `contact_messages` in Supabase with:
     - `id` (uuid, primary key, default `gen_random_uuid()`)
     - `name` (text, not null)
     - `email` (text, not null)
     - `phone` (text, nullable)
     - `message` (text, not null)
     - `created_at` (timestamptz, default `now()`)
  4. If Row Level Security is enabled, add policies for the `anon` role:
     - `INSERT` on `contact_messages` (for contact form submit)
     - `SELECT` on `contact_messages` (for dashboard messages list)
  5. Create `projects` table + `project-images` bucket for admin uploads:
     - `projects` fields:
       - `id` (uuid, primary key, default `gen_random_uuid()`)
       - `title` (text, not null)
       - `category` (text, not null)
       - `description` (text, not null)
       - `image_url` (text, not null)
       - `image_path` (text, nullable)
       - `created_at` (timestamptz, default `now()`)
     - Create storage bucket name: `project-images` (public bucket)
     - Add `anon` policies:
       - `INSERT`, `SELECT` and `UPDATE` on `projects`
       - `DELETE` on `projects`
       - storage `INSERT/SELECT/DELETE` on bucket `project-images`
  
