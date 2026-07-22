# BreathSafe AI

BreathSafe AI is a comprehensive full-stack web application designed to monitor, analyze, and visualize air quality and related data. The platform features an interactive map for geographical data representation, dynamic charts for trends, and a secure backend for data management.

## 🚀 Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + Framer Motion (Animations)
- **Routing:** React Router v7
- **State/Data Fetching:** React Query
- **Maps:** Leaflet & React-Leaflet
- **Data Visualization:** Recharts
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js + TypeScript
- **Database ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens) & bcrypt for password hashing
- **Development Tool:** TSX

## 🛠️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/YOUR_USERNAME/breathsafe-ai.git
   cd breathsafe-ai
   ```

2. **Install dependencies for the root and frontend:**
   ```bash
   npm install
   ```

3. **Install dependencies for the backend:**
   ```bash
   cd backend
   npm install
   ```

### Environment Variables
You will need to set up environment variables for the backend. Create a `.env` file inside the `backend` directory:
```env
# Example .env variables
DATABASE_URL="file:./dev.db" # If using SQLite
JWT_SECRET="your_super_secret_key"
PORT=5000
```

### Database Setup
Run the Prisma migrations to set up your database schema:
```bash
cd backend
npx prisma db push
# or npx prisma migrate dev
```

## 🏃‍♂️ Running the Application

You can run both the frontend and backend simultaneously from the root directory using concurrently:

```bash
# Make sure you are in the root directory (d:\Downloads\BreathSafe AI)
npm run dev
```

This command will start:
- **Frontend** at `http://localhost:5173`
- **Backend server** at your specified backend port (e.g., `http://localhost:5000`)

## 📝 License
This project is licensed under the ISC License.
