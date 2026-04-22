# CareSync HMS

<div align="center">

### Modern Hospital Management System Frontend

Responsive, enterprise-style HMS dashboard built with **React**, **Tailwind CSS**, **Zustand**, **Recharts**, and **React Router**.

[![React](https://img.shields.io/badge/React-18-0f172a?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-1e293b?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-0f172a?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-State-1e293b?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
[![Responsive UI](https://img.shields.io/badge/UI-Responsive-0f172a?style=for-the-badge&logo=googlechrome)](#)

</div>

---

## Overview

**CareSync HMS** is a production-style hospital dashboard frontend designed for hospital staff workflows like patient management, appointments, billing, pharmacy, lab operations, reports, and settings.

The UI is built with a clean SaaS-inspired medical theme, soft shadows, rounded cards, dark mode support, reusable components, and responsive behavior across desktop, tablet, and mobile devices.

---

## Highlights

- Modern left sidebar + top navbar dashboard shell
- Clean hospital-focused UX for staff and admin workflows
- Fully responsive layouts for mobile, tablet, laptop, and large screens
- Light mode and dark mode support
- Reusable cards, tables, forms, modals, and empty states
- Mock data powered frontend with clean structure for future API integration
- Interactive charts using `Recharts`
- Smooth UI motion using `Framer Motion`
- Route-based page structure using `React Router`
- Local app state handled with `Zustand`

---

## Pages Included

- `Dashboard`
  Real-time style summary cards, analytics charts, and recent activities

- `Patients`
  Search, filter, pagination, add/edit modal, patient records table

- `Appointments`
  Calendar/list toggle, booking modal, schedule overview

- `Doctors`
  Grid/table view, doctor profile management, add doctor workflow

- `Billing`
  Invoice builder, service selection, total calculation, invoice preview

- `Pharmacy`
  Medicine inventory management with add medicine modal

- `Lab Tests`
  Test tracking, status view, upload report action UI

- `Reports`
  Revenue and patient visit analytics with date-range filtering

- `Settings`
  Profile settings, hospital details, theme toggle

---

## Tech Stack

| Category | Tools |
|---|---|
| Frontend | React 18, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| State | Zustand |
| Charts | Recharts |
| Icons | Lucide React |
| Motion | Framer Motion |

---

## UI Design Direction

- Blue + white medical theme with subtle slate gray surfaces
- Rounded cards and soft elevation for premium SaaS feel
- Readable spacing and hierarchy for hospital staff productivity
- Accessibility-friendly layout with fast visual scanning
- Responsive table-to-card adaptation on smaller devices

---

## Project Structure

```bash
Hospital/
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Deepudholiwal/HMS.git
cd HMS
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

---

## Responsive Experience

This project has been tuned for:

- Mobile phones
- Tablets and iPads
- Standard laptops
- Large desktop screens

Shared layout, tables, cards, filters, forms, modals, and navigation are all adapted for better responsiveness and usability.

---

## Future Enhancements

- Backend/API integration
- Authentication and role-based access
- Real PDF invoice generation
- Real calendar scheduling integration
- File upload handling for lab reports
- Notifications and real-time activity feed
- Advanced analytics and admin reporting

---

## Why This Project Stands Out

This is not just a basic CRUD dashboard.  
It is structured like a scalable product UI:

- component-driven
- easy to maintain
- easy to extend
- ready for backend integration later
- polished enough for portfolio, internship, freelance, or product demo use

---

## Author

**Deepu Dholiwal**

- GitHub: [@Deepudholiwal](https://github.com/Deepudholiwal)
- Email: `dk4796804@gmail.com`

---

## License

This project is currently available for personal, portfolio, and learning use.

---

<div align="center">

### Built with care for modern healthcare operations

If you like this project, give it a star on GitHub.

</div>
