# 🔍 CityFind — Smart City Lost & Found Portal

> A full-stack web application that helps citizens report lost items, discover found items, and reunite belongings with their owners.

![CityFind Banner](https://img.shields.io/badge/CityFind-Lost%20%26%20Found%20Portal-2563EB?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb)
![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat-square&logo=redux)

---

## 📌 Project Description

CityFind is a **three-tier web application** solving a real civic problem — the lack of a centralized platform to report and discover lost & found items in Pakistani cities. Citizens can submit detailed reports, get a unique **Reference ID** for tracking, browse or filter listings, submit ownership claims, and manage cases through a full claim review workflow.

---

## ✨ Features

### Core Features
- 📋 **Report Lost or Found Items** — Detailed form with category, location, date, contact info, and optional image URL
- 🔍 **Browse & Search** — Filter by type (lost/found), status (active/resolved), category, city, or keyword
- 📄 **Item Detail Page** — Full info, contact details, view counter, resolve/edit/delete controls
- ✏️ **Edit Reports** — Update any field including status (active → resolved → expired)
- 🗑️ **Delete Reports** — Remove a report permanently
- ✅ **Mark as Resolved** — Close a case once the item is reunited
- 🎯 **Track by Reference ID** — Look up any report using its unique ID (e.g. `LOST-2026-ABC12`)
- 📊 **Dashboard** — Live stats, category & city bar charts, status overview, recent activity feed
- 🤝 **Claim Workflow** — Submit ownership claims with proof; reporter can approve/reject/delete each claim
- 🏙️ **Live Hero Section** — Homepage shows real recent reports dynamically

### Technical Highlights
- Auto-generated unique **Reference IDs** per report (`LOST-2026-XXXXX`)
- Full **REST API** with GET, POST, PUT, PATCH, DELETE
- **Input validation** on both frontend and backend
- **Pagination** on item listings
- **Text search** using MongoDB text index
- **Redux Toolkit** for global state management
- **React Router v7** for client-side routing
- Fonts bundled locally via `@fontsource` (no CDN dependency)
- Responsive design (mobile-friendly)

---

## 🛠️ Technologies Used

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Redux Toolkit | 2 | State management |
| React Router | 7 | Client-side routing |
| Axios | 1 | HTTP requests |
| React Hot Toast | 2 | Notifications |
| React Icons | 5 | Icon library |
| date-fns | 4 | Date formatting |
| @fontsource/inter | 5 | Body font (bundled) |
| @fontsource/syne | 5 | Heading font (bundled) |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 16+ | Runtime |
| Express.js | 5 | Web framework |
| Mongoose | 9 | MongoDB ODM |
| express-validator | 7 | Input validation |
| cors | 2 | Cross-origin requests |
| dotenv | 17 | Environment variables |
| nodemon | 3 | Dev auto-restart |

### Database
| Technology | Purpose |
|---|---|
| MongoDB | Primary database |
| Mongoose | Schema modeling & validation |

---

## 📁 Project Structure

```
lostandfound/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── itemController.js     # Item CRUD logic
│   │   ├── claimController.js    # Claim workflow logic
│   │   └── statsController.js   # Dashboard stats
│   ├── middleware/
│   │   └── validators.js         # express-validator rules
│   ├── models/
│   │   ├── Item.js               # Item schema + referenceId hook
│   │   └── Claim.js              # Claim schema
│   ├── routes/
│   │   ├── itemRoutes.js         # /api/items
│   │   ├── claimRoutes.js        # /api/claims
│   │   └── statsRoutes.js        # /api/stats
│   ├── .env                      # Your environment config (not committed)
│   ├── .env.example              # Template
│   ├── package.json
│   ├── seed.js                   # Sample data loader
│   └── server.js                 # App entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.js / .css
        │   │   └── Footer.js / .css
        │   └── ui/
        │       ├── ItemCard.js / .css
        │       └── ItemForm.js       # Shared create/edit form
        ├── pages/
        │   ├── Home.js / .css
        │   ├── ItemsPage.js / .css
        │   ├── ItemDetailPage.js / .css
        │   ├── ReportItemPage.js
        │   ├── EditItemPage.js
        │   ├── TrackPage.js / .css
        │   ├── DashboardPage.js / .css
        │   └── NotFoundPage.js
        ├── services/
        │   └── api.js              # Axios API calls
        ├── store/
        │   ├── store.js            # Redux store
        │   └── itemsSlice.js       # Items slice (state + thunks)
        ├── App.js / App.css
        ├── index.js
        └── index.css
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16 or higher
- MongoDB (local installation)
- npm

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/cityfind.git
cd cityfind/lostandfound
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```bash
cp .env.example .env
```

The default `.env` contents:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/cityfind
NODE_ENV=development
```

> **Using MongoDB Atlas?** Replace `MONGO_URI` with your Atlas connection string:
> `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/cityfind`

Start the backend (development mode with auto-restart):

```bash
npm run dev
```

Or for production:

```bash
npm start
```

The API will run on **http://localhost:5000**

---

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

> The frontend `.env` defaults to `REACT_APP_API_URL=http://localhost:5000/api`.
> Copy `.env.example` → `.env` if the file is missing.

---

### 4. (Optional) Seed Sample Data

```bash
cd backend
node seed.js
```

This loads 8 sample items (lost/found across Karachi, Lahore, Islamabad) with proper reference IDs.

---

## 🔗 API Endpoints

### Items — `/api/items`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (filtering + pagination) |
| GET | `/api/items/:id` | Get single item by MongoDB ID |
| GET | `/api/items/ref/:refId` | Get item by Reference ID |
| POST | `/api/items` | Create new item report |
| PUT | `/api/items/:id` | Full update of item |
| PATCH | `/api/items/:id` | Partial update (e.g. status) |
| DELETE | `/api/items/:id` | Delete item |

#### Query Parameters for `GET /api/items`
| Param | Type | Example | Description |
|-------|------|---------|-------------|
| `type` | string | `lost` or `found` | Filter by type |
| `category` | string | `Electronics` | Filter by category |
| `city` | string | `Karachi` | Filter by city |
| `search` | string | `iphone` | Full-text search |
| `status` | string | `active` or `resolved` | Filter by status |
| `page` | number | `2` | Page number |
| `limit` | number | `12` | Results per page |

#### Example Request
```bash
GET http://localhost:5000/api/items?type=lost&category=Electronics&city=Karachi&page=1
```

#### Example Response
```json
{
  "success": true,
  "count": 3,
  "total": 3,
  "totalPages": 1,
  "currentPage": 1,
  "data": [...]
}
```

---

### Claims — `/api/claims`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/claims` | Submit ownership claim |
| GET | `/api/claims/item/:itemId` | Get all claims for an item |
| PATCH | `/api/claims/:id` | Update claim status (approved/rejected) |
| DELETE | `/api/claims/:id` | Delete claim |

---

### Stats — `/api/stats`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Platform-wide statistics |

Response includes: `totalLost`, `totalFound`, `totalResolved`, `totalActive`, `successRate`, `categoryBreakdown`, `cityBreakdown`, `recentItems`.

---

## 📱 Application Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero with live recent reports, stats, how-it-works |
| Browse Items | `/items` | Filterable listings (type, status, category, city) |
| Item Detail | `/items/:id` | Full detail, claims review panel, actions |
| Report Item | `/report` | Create lost or found report |
| Edit Item | `/edit/:id` | Edit report (including status update) |
| Track Report | `/track` | Look up status by Reference ID |
| Dashboard | `/dashboard` | Stats, category/city charts, activity feed |
| Not Found | `*` | 404 page with quick navigation links |

---

## 🧪 API Testing

**Create a Lost Item:**
```
POST http://localhost:5000/api/items
Content-Type: application/json

{
  "type": "lost",
  "title": "Black Samsung Galaxy S23",
  "description": "Lost my phone near the bus stop. Black color, cracked screen protector.",
  "category": "Electronics",
  "location": { "area": "Saddar", "city": "Karachi", "landmark": "Near City Station" },
  "date": "2026-01-15",
  "contactName": "Ahmed Khan",
  "contactEmail": "ahmed@example.com",
  "contactPhone": "+92 300 1234567",
  "reward": "PKR 5,000"
}
```

**Get Items with Filters:**
```
GET http://localhost:5000/api/items?type=lost&city=Karachi&status=active&page=1
```

**Update Status to Resolved:**
```
PATCH http://localhost:5000/api/items/ITEM_ID_HERE
Content-Type: application/json

{ "status": "resolved" }
```

---

## 🔒 Environment Variables

### Backend `.env`
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/cityfind` |
| `NODE_ENV` | Environment | `development` |

### Frontend `.env`
| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## 📄 License

This project is submitted as academic coursework. All rights reserved.
