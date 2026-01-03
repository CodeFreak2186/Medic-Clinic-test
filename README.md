# 🏥 MediCare - Premium Healthcare Platform

A modern, motion-driven medical clinic website with appointment booking and doctor dashboard. Built with Next.js 14+, TypeScript, Tailwind CSS, and GSAP animations.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02)

---

## ✨ Features

### 🎬 Scroll-Cinematic Homepage
- 3D floating geometric shapes with parallax effects
- GSAP-powered scroll animations
- Magnetic button effects
- 3D card tilt on hover
- Animated counter statistics

### 📅 Appointment Booking System
- Multi-step animated booking flow
- Dynamic time slot availability
- Patient details form with validation
- Booking confirmation with unique ID

### 👨‍⚕️ Doctor Dashboard
- Real-time statistics cards
- Appointment management (confirm/cancel/complete)
- Patient records with visit history
- Responsive sidebar navigation

### 🚀 Doctor/Patient Onboarding
- Role selection (Doctor vs Patient)
- Multi-step registration forms
- Professional details for doctors
- Medical history for patients

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16+** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling |
| **GSAP** | Professional animations |
| **Server Actions** | Backend API routes |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/medic-clinic.git
cd medic-clinic

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage
│   ├── appointment/          # Booking flow
│   ├── dashboard/            # Doctor dashboard
│   │   ├── appointments/     # Manage appointments
│   │   └── patients/         # Patient records
│   └── onboarding/           # Registration flows
│       ├── doctor/           # Doctor signup
│       └── patient/          # Patient signup
├── components/
│   ├── layout/               # Header, Footer
│   └── motion/               # Animation components
│       ├── FloatingShapes    # 3D parallax shapes
│       ├── Card3D            # Tilt effect cards
│       └── MagneticButton    # Magnetic hover effect
├── lib/
│   ├── gsap/                 # GSAP configuration
│   ├── db/                   # Database queries
│   └── email/                # Email templates
└── types/                    # TypeScript definitions
```

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with scroll animations |
| `/appointment` | Book an appointment |
| `/dashboard` | Doctor dashboard overview |
| `/dashboard/appointments` | Manage appointments |
| `/dashboard/patients` | View patient records |
| `/onboarding` | Role selection |
| `/onboarding/doctor` | Doctor registration |
| `/onboarding/patient` | Patient registration |

---

## 🎨 Design System

### Color Palette
- **Primary**: Medical Blue `#0062d6`
- **Secondary**: Medical Green `#22c55e`
- **Background**: Neutral `#fafafa`

### Typography
- Font: Geist Sans (system fallback)
- Headings: 600-700 weight
- Body: 400-500 weight

### Animations
- Scroll-triggered reveals
- 3D transforms with mouse parallax
- Magnetic hover effects
- Smooth spring easings

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to [Vercel](https://vercel.com) for automatic deployments.

### Environment Variables

No environment variables required for MVP. For production:

```env
# Optional - for email notifications
SMTP_HOST=smtp.example.com
SMTP_USER=your-email
SMTP_PASS=your-password
```

---

## 📝 License

MIT License - feel free to use for personal or commercial projects.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

**Built with ❤️ for modern healthcare**
