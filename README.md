# 🛡️ SafeHer — Women Safety & Emergency Assistance Platform

An emergency-first safety platform where **zero login is required**. Your device IS your identity.

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
# Create .env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

### 3. Open the app
Visit: http://localhost:3000

---

## 🌐 Deployment (Render.com)

### Backend Service
- **Build Command:** `cd backend && npm install`
- **Start Command:** `cd backend && npm start`
- **Environment Variables:** `MONGODB_URI`, `PORT=5000`, `NODE_ENV=production`

### Frontend Service  
- **Build Command:** `cd frontend && npm install && npm run build`
- **Start Command:** `cd frontend && npm start`
- **Environment Variables:** `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com`

---

## 📡 API Endpoints

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/identify` | Device-based user identification |
| GET | `/api/users/:deviceId` | Get user profile |
| PUT | `/api/users/profile` | Update profile |
| POST | `/api/users/emergency-contact` | Add emergency contact |
| DELETE | `/api/users/emergency-contact/:deviceId/:contactId` | Remove contact |

### SOS Alerts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sos/trigger` | 🚨 Trigger SOS alert |
| POST | `/api/sos/location-update` | Update live location |
| POST | `/api/sos/cancel` | Cancel alert |
| POST | `/api/sos/resolve` | Mark as safe |
| GET | `/api/sos/active/:deviceId` | Get active alert |
| GET | `/api/sos/history/:deviceId` | Alert history |
| GET | `/api/sos/alert/:alertId` | Get specific alert |
| GET | `/api/sos/active-all` | All active alerts (admin) |

### Safe Zones
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/safezones` | Add safe zone |
| GET | `/api/safezones/:deviceId` | Get zones |
| DELETE | `/api/safezones/:zoneId` | Delete zone |

---

## 🏗️ Architecture

```
User (Browser) → Device ID Generated
       ↓
Hold SOS Button 1.5s → GPS Location Fetched
       ↓
POST /api/sos/trigger → Express Backend
       ↓
Save to MongoDB → Alert ID Generated
       ↓
Location Updates Stream → Alert History Logged
       ↓
User presses "I'm Safe" → Alert Resolved
```

## 🛠️ Tech Stack
- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **API:** RESTful Architecture
- **Deployment:** Render.com (or any Node.js host)
