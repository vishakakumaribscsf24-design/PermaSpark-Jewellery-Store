# PermaSpark — Full-Stack Jewellery E-Commerce Store

A responsive online jewellery shop built with Next.js, React, Supabase PostgreSQL and Supabase Auth. Includes product catalogue, customer signup/login, shopping cart, checkout/order saving and an admin product dashboard.

## Deliverables included
1. Complete frontend + backend application source code.
2. GitHub-ready project (create a public repository and push this folder).
3. Vercel-ready Next.js app.
4. Database file: `supabase/schema.sql` (tables, relationships, security policies and sample products).

## 1. Run locally
Install Node.js 18.17+.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## 2. Connect the database (required for real backend)
1. Create a free project at https://supabase.com/.
2. Open SQL Editor in the Supabase dashboard.
3. Paste and run all contents of `supabase/schema.sql`.
4. Open Project Settings > API and copy the Project URL and `anon` public key.
5. Put both values in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```
6. Restart `npm run dev`.

The website has local demo product cards if Supabase is not connected. Authentication and order saving require the Supabase setup.

## 3. Enable the admin dashboard
1. Sign up through `/login`.
2. In Supabase > Authentication > Users, copy your user UUID.
3. In SQL Editor run:
```sql
update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
```
4. Sign in and open `/admin`. Admins can create, edit and delete products. Do not expose a Supabase service-role key in the browser or commit it to GitHub.

## 4. Publish to GitHub
Create a **Public** repository named `permaspark-jewellery-store` on GitHub. In this project folder run:
```bash
git init
git add .
git commit -m "Initial PermaSpark full-stack store"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/permaspark-jewellery-store.git
git push -u origin main
```
Never commit `.env.local`.

## 5. Deploy to Vercel
1. Sign in at https://vercel.com/ and choose Add New > Project.
2. Import your GitHub repository.
3. In Environment Variables add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy. Vercel will provide your live URL.
5. In Supabase Authentication > URL Configuration, add your Vercel URL to Site URL and Redirect URLs if email confirmation is enabled.

## Main routes
- `/` Home
- `/products` Product catalogue
- `/products/[id]` Product detail
- `/login` Signup and login
- `/cart` Shopping cart
- `/checkout` Checkout (requires login; Cash on Delivery demo flow)
- `/order-success` Order confirmation
- `/admin` Admin product management

## Important project notes
- Orders are saved to PostgreSQL and order line items are stored separately.
- The checkout intentionally uses Cash on Delivery as a demonstration; no card payments are collected.
- Product stock is displayed and quantity in the cart is capped by the listed stock. For a production store, add a server-side transactional checkout function that validates current prices and decrements inventory atomically.
- Admin access is granted manually in Supabase using the SQL command above.
- Use only product photos and business details you have permission to publish.
