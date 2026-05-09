# Bangalore Pincode Explorer

MERN stack app to explore Bangalore pincodes using the India Post API.

## Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB (search history)
- **External API**: https://api.postalpincode.in

## Project Structure
```
bangalore-pincode-explorer/
├── server/
│   ├── index.js
│   ├── .env.example
│   ├── models/
│   │   └── SearchHistory.js
│   └── routes/
│       └── pincode.js
└── client/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        └── components/
            ├── PincodeResult.jsx
            └── SearchHistory.jsx
```

## Setup

### 1. Server
```bash
cd server
npm install
cp .env.example .env
# Add your MongoDB URI to .env
npm run dev
```

### 2. Client
```bash
cd client
npm install
npm run dev
```

Client runs on http://localhost:5173  
Server runs on http://localhost:5000

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/pincode/:code | Fetch pincode details |
| GET | /api/pincode/history/all | Get last 10 searches |
| DELETE | /api/pincode/history/:id | Delete a history entry |

## Notes
- Only Karnataka pincodes are accepted
- Search history is stored in MongoDB (upserted by pincode)
- Last 10 unique searches shown in UI
