# NV1DEA

A role-based Employee Management System. Admins manage people and payroll, HR handles attendance and leave approvals, and employees check in, request leave and view payslips.

Built for the Software Engineering Lab project.

## Tech stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **Supabase** (Postgres, Auth, Row Level Security)
- **Tailwind CSS 4** with shadcn/Base UI components
- **react-hook-form + zod** for forms and validation
- **Recharts** for the dashboard chart, **Sonner** for toasts

## Features

### Admin
- Dashboard: active employees, present today, pending leaves, 7 day attendance chart, headcount by department, this month's payroll (total, paid, pending)
- Employees: list, add, edit (name, role, department, position, phone, salary), deactivate or reactivate, delete
- Departments: add and delete, with live headcount
- Attendance: view any day's check-ins with hours worked
- Leaves: view all requests, filter by status, approve or reject
- Payroll: generate a month for all active employees, adjust bonus and deductions, mark as paid

### HR
- Dashboard with the same stats as admin (without payroll numbers)
- Attendance for any day
- Leave requests: approve or reject

### Employee
- Dashboard: today's status, days present this month, pending requests, latest payslip
- Check in and check out
- Request leave (casual, sick, earned, unpaid) and track status
- Payslip history
- Edit own name and phone

### Rules built into the backend
- Every server action checks the user's role before doing anything, and Postgres RLS protects reads too
- Nobody can approve their own leave
- Overlapping leave requests are blocked
- One check-in per person per day
- Admins can't demote, deactivate or delete themselves
- Deactivated users are blocked from logging in
- Payroll can only be edited while pending, and generating a month twice never overwrites existing bonuses or deductions
- Employees can only edit their own name and phone, never role or salary
- All dates use the Asia/Kolkata timezone

## Getting started

### 1. Install

```bash
npm install
```

### 2. Environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SECRET_KEY=your-secret-key
```

Find these in Supabase under Project Settings, API Keys. The secret key is server only, never commit it or expose it to the browser.

### 3. Create the database

Open the Supabase SQL Editor, paste the contents of `src/supabase/migrations/001_init.sql` and run it. This creates the tables, enums, the trigger that makes a profile for every new auth user, and the RLS policies.

### 5. Run it

```bash
npm run dev
```

Open http://localhost:3000 and log in. You get sent to the right dashboard for your role.

## Test logins

All seeded accounts use the same password: **`Password123!`**

| Role | Email | Name | Department |
| --- | --- | --- | --- |
| Admin | `admin@nv1dea.test` | Admin User | Operations |
| HR | `hr@nv1dea.test` | Riya Sharma | Operations |
| Employee | `aarav@nv1dea.test` | Aarav Mehta | Engineering |
| Employee | `ananya@nv1dea.test` | Ananya Iyer | Engineering |
| Employee | `kabir@nv1dea.test` | Kabir Singh | Engineering |
| Employee | `meera@nv1dea.test` | Meera Nair | Engineering |
| Employee | `vivaan@nv1dea.test` | Vivaan Gupta | Engineering |
| Employee | `diya@nv1dea.test` | Diya Kapoor | Design |
| Employee | `arjun@nv1dea.test` | Arjun Rao | Design |
| Employee | `saanvi@nv1dea.test` | Saanvi Joshi | Marketing |
| Employee | `rohan@nv1dea.test` | Rohan Verma | Marketing |
| Employee | `ishaan@nv1dea.test` | Ishaan Malhotra | Sales |
| Employee | `tara@nv1dea.test` | Tara Bose | Sales |
| Employee | `neil@nv1dea.test` | Neil Dsouza | Sales |
| Employee | `pooja@nv1dea.test` | Pooja Reddy | Operations |
| Employee (deactivated) | `yash@nv1dea.test` | Yash Agarwal | Operations |

Quick tour: log in as **admin** for everything, **hr** to review leaves, **aarav** for the employee view. Yash is deactivated on purpose, so you can see the inactive badge and the blocked login.

These accounts are for development only. Run `npm run seed:reset` (or `delete from auth.users where email like '%@nv1dea.test';`) before using the app for real.

## Project structure

```
src/
  app/
    (auth)/login/          login page
    (dashboard)/
      admin/               overview, employees, departments, attendance, leaves, payroll
      hr/                  overview, attendance, leaves
      employee/            today, attendance, leaves, payslips, profile
    actions/               server actions (auth, employee, departments, attendance, leaves, payroll, dashboard)
  components/
    layout/                Sidebar, Navbar
    forms/                 client forms and action buttons
    views/                 server views shared by admin and HR
    ui/                    button, table and card primitives, skeleton loaders
  lib/
    supabase/              browser, server and admin (service role) clients
    validations/           zod schemas
    auth.ts                getCurrentProfile, requireRole
    constants.ts           roles, labels, sidebar links
  proxy.ts                 session refresh and role based redirects
  supabase/migrations/     SQL schema
```

To change sidebar links, edit `NAV_LINKS` in `src/lib/constants.ts`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint |
| `npm run seed` | Add fake data |
| `npm run seed:reset` | Remove fake data |