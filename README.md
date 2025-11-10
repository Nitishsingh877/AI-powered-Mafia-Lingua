# 🌍 MafiaLingua – Real-Time AI Language Translator

MafiaLingua is a lightweight, real-time language translation assistant designed to instantly translate between English and Spanish using Google's Gemini 2.0 Flash model. Built on the same robust architecture as MediAssist, it offers seamless, bidirectional translation with a clean and responsive UI.

## 🎯 Features

### Core Modules
- **Live Text Translator**: Real-time translation between English and Spanish
- **Language Detection**: Automatically detect input language
- **Conversation Mode**: Simulate bilingual chat between two users
- **Copy & Share**: Easily copy or share translated text

### Technology Stack
- **Backend**: Java Spring Boot 3.2.0
- **Frontend**: React 18 + Vite + Framer Motion
- **AI Integration**: Google Gemini 2.0 Flash API
- **Database**: Not required (stateless, open access)

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Maven 3.6+
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Set your Gemini API key:
```bash
# Windows
set GEMINI_API_KEY=your-actual-gemini-api-key

# Linux/Mac
export GEMINI_API_KEY=your-actual-gemini-api-key
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📋 API Endpoints

### Translation
- `POST /api/translate` - Translate text between languages
- `POST /api/translate/detect` - Detect language of input text

## 🔧 Configuration

### Backend Configuration (application.yml)
```yaml
spring:
  ai:
    vertex:
      ai:
        gemini:
          project-id: your-project-id
          location: us-central1
          chat:
            options:
              model: gemini-2.0-flash
```

### Frontend Configuration
The frontend is configured to connect to the backend at `http://localhost:8080/api`

## 🌐 Usage Guide

### 1. Text Translation
- Enter text in the input area
- Select source and target languages
- Get instant AI-powered translation
- Copy or share results easily

### 2. Language Detection
- Use auto-detect feature for unknown languages
- Automatic language pair suggestions
- Smart language swapping

### 3. Conversation Mode
- Real-time bidirectional translation
- Perfect for live conversations
- Smooth language switching

## ⚠️ Notes

- No database or user authentication required
- Open to all users
- No input validation or security enforcement needed
- Stateless architecture for maximum simplicity

## 🛠️ Development

### Project Structure
```
MafiaLingua/
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   └── com/mafialingua/
│   │       ├── controller/  # REST controllers
│   │       ├── service/     # Business logic
│   │       └── config/      # Configuration classes
│   └── pom.xml             # Maven dependencies
└── frontend/               # React application
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   └── services/       # API services
    └── package.json        # NPM dependencies
```

### Key Features
- **Framer Motion**: Smooth animations and transitions
- **Responsive Design**: Works on all devices
- **Real-time Translation**: Instant results
- **Language Detection**: Smart auto-detection
- **Copy/Share**: Easy result sharing

## 📝 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

This is a  project showcasing AI-powered translation capabilities using Google's Gemini 2.0 Flash model.