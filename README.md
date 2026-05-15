# Makueni Youth Website

Modern Next.js website for Makueni Youth Network with a MySQL/MariaDB database, secure contact form, blog/events content, and a basic admin area.

## Local Setup

1. Install Node.js LTS from https://nodejs.org
2. Start XAMPP MySQL.
3. Create a database named `makueni_youth`.
4. Import `database/schema.sql` in phpMyAdmin.
5. Copy `.env.example` to `.env.local` and update the values.
6. Install packages:

```powershell
npm install
```

7. Create an admin password hash:

```powershell
npm run create-admin -- admin@makueniyouth.org YourStrongPassword
```

8. Copy the generated SQL into phpMyAdmin.
9. Start development:

```powershell
npm run dev
```

Open http://localhost:3000.
