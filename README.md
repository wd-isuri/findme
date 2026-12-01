
# FindMe 🔍

### AI-Powered Smart Item Recovery System

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-8E75B2?logo=googlegemini&logoColor=white)

## 📖 Project Overview

FindMe is an AI-powered web application designed to help university and hostel students report, search, and recover lost belongings.

The platform addresses the challenges of traditional lost and found processes by providing a centralized system with intelligent item matching, advanced search filters, and a user-friendly interface.

By integrating Google Gemini AI, FindMe identifies potential matches between lost and found items based on their descriptions, categories, locations, and other relevant information.

## 🎯 Project Objectives

- Simplify the process of reporting lost and found items.
- Reduce the time required to locate missing belongings.
- Improve item recovery through intelligent AI matching.
- Provide a centralized and accessible platform for students.
- Support secure ownership verification.

## ✨ Key Features

### Completed Features

- Responsive and user-friendly landing page.
- Browse lost and found items.
- Search items using keywords.
- Filter items by category, type, and location.
- Sort and paginate item listings.
- Detailed item information pages.
- AI-powered semantic item matching.
- AI-generated similarity scores and explanations.
- Automatic AI model fallback mechanism.
- Loading and error handling.
- MongoDB database integration.

### In Progress

- Lost item reporting.
- Found item reporting.
- User authentication and account management.
- User profile and personal item reports.
- Secure ownership verification.
- Notifications for potential matches.
- Item recovery status management.

## 🤖 AI-Powered Matching

FindMe integrates Google Gemini AI to identify potential matches between lost and found item reports.

The matching process considers:

- Item name
- Item description
- Category
- Brand
- Color
- Location
- Date, when available

### Matching Workflow

1. The user selects a reported item.
2. The backend retrieves potential matching items.
3. Gemini AI analyzes the relevant item information.
4. The system generates similarity scores and matching explanations.
5. Potential matches are displayed in the user interface.

Similarity scores range from 0 to 100 and help users identify potential matches. These scores do not guarantee item ownership.

An automatic model fallback mechanism is implemented to improve availability when an AI model encounters temporary service errors.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini API |
| Routing | React Router |
| API Communication | Axios |
| UI Icons | Lucide React |
| Version Control | Git, GitHub |
| Development Tools | VS Code |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express.js REST API]
    C --> D[(MongoDB Database)]
    C --> E[AI Matching Service]
    E --> F[Google Gemini API]
    F --> E
    E --> C
    C --> B
```

## 📂 Project Structure

```text
findme/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       └── pages/
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB connection
- Google Gemini API key

### Clone the Repository

```bash
git clone https://github.com/wd-isuri/findme.git
cd findme
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your actual environment variables or API keys to GitHub.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd client
npm install
npm run dev
```

### Local Development

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📸 Application Screenshots

Application screenshots will be added as development progresses.

## 🔮 Future Enhancements

- AI-powered image similarity matching.
- Automated match notifications.
- Enhanced ownership verification.
- Improved security and privacy protection.
- Advanced item recovery tracking.
- Cloud deployment.

## 🚧 Project Status

- ✅ AI-powered item matching — Completed
- ✅ Frontend and backend AI integration — Completed
- 🚧 Overall system — Under Development
  
## 👩‍💻 Developer
**Isuri Wickramarachchi**

BSc (Hons) in Information Systems Undergraduate  
Sabaragamuwa University of Sri Lanka

- [GitHub](https://github.com/wd-isuri)
- [LinkedIn](https://www.linkedin.com/in/wd-isuri/)

---

Developed as an individual project to explore full-stack development and artificial intelligence integration.
