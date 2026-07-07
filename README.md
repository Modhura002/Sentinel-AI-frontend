# Sentinel AI - Frontend

<div align="center">
  <h3>Enterprise Fraud Intelligence Platform</h3>
  <p>A premium, high-performance landing page and dashboard mockup built for an AI-powered fraud detection SaaS.</p>
</div>

---

## 🚀 Overview

This repository contains the front-end application for **Sentinel AI**. It showcases a modern, "edgy-professional" B2B design optimized for fintech and security platforms. The UI is built with a focus on dark mode aesthetics, glassmorphism, fluid micro-animations, and high-density data visualizations.

### 🌟 Key Features

- **Interactive Graph Intelligence Mockup:** A fully functional, force-directed entity network visualization powered by `d3-force`, complete with pulsing "fraud ring" alerts and hovering tooltips.
- **Dynamic Risk Dashboards:** Data visualizations utilizing `recharts` for network velocity and risk trends.
- **Premium Animations:** Staggered text reveals, parallax tilt effects, and smooth scroll transitions orchestrated with `framer-motion`.
- **Custom UI System:** A heavily customized Tailwind CSS configuration featuring a bespoke dark/orange theme, multi-layered glowing shadows, and subtle SVG noise texturing for a tactile feel.

## 🛠 Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Charting:** Recharts
- **Network Graph:** D3 Force (`d3-force`)
- **Icons:** Lucide React

## 💻 Getting Started

To run this project locally, follow these steps:

### Prerequisites

Ensure you have **Node.js** (v18 or higher recommended) and `npm` installed on your machine.

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd Sentinel_AI_frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the application:**
   Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── Hero.tsx         # Main landing page hero with 3D parallax & mockups
│   ├── NetworkGraph.tsx # D3 force-directed SVG graph component
│   ├── Navbar.tsx       # Floating, animated navigation bar
│   ├── FeatureGrid.tsx  # Bento-box style feature showcase
│   └── ...
├── context/             # React context (e.g., AuthContext)
├── services/            # Mocked API services (authService)
├── index.css            # Global CSS, Tailwind layers, and noise overlay
└── App.tsx              # Main application router and layout
```

## 🧪 Building for Production

To create an optimized production build:

```bash
npm run build
```

You can preview the built files locally using:

```bash
npm run preview
```
