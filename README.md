# Aanchal – Voice-First Personal Safety Companion

**Your journey. Your voice. Your support.**

Aanchal is a voice-first personal safety companion designed to help users navigate unfamiliar places, stay aware of their journeys, and access assistance more easily.

The idea behind the name *Aanchal* comes from the warmth, love, and protection of a mother's embrace. It represents the feeling of being cared for and supported wherever you go.

## The Problem

Travelling alone, especially in unfamiliar areas or at night, can make people feel uncomfortable or unsafe.

During stressful situations, using a phone, typing messages, searching for help, or contacting someone can become difficult.

Aanchal aims to make basic safety assistance easier to access through voice interaction and location-based features.

## Features

### 1. Voice Assistant
- Interact with Aanchal using voice.
- Ask questions and request assistance.
- Supports English, Hindi and Hinglish where configured.
- Uses AI-powered responses.

### 2. Location Assistance
- Detect and display the user's current location.
- Explore different locations on the map.
- Find nearby potential help locations, including:
  - Police stations
  - Hospitals
  - Pharmacies
  - Petrol pumps

### 3. Journey Tracking
- Start and stop journey tracking.
- View location updates on the map.
- Follow your movement during a journey.

### 4. Trusted Contacts
- Add trusted people through Settings.
- Save their names, relationships and phone numbers.
- Configure location-sharing preferences.
- Request contact assistance using a contact's name, relationship or phone number where supported.

### 5. Personalisation
- Set your preferred language.
- Configure personal preferences.
- Set a personal activation phrase.

### 6. Quick Help Guide
- Learn how to interact with Aanchal.
- Explore available voice commands.
- Understand how to use its safety features.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Development and build tool |
| Tailwind CSS | Styling |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Google Gemini API | AI-powered responses |
| Mapbox | Maps and nearby places |
| Browser Geolocation API | Location detection |
| GitHub | Version control |
| Vercel | Frontend deployment |
| Render | Backend deployment |

## Application Architecture

```text
             User
              |
              v
       React Frontend
              |
       ----------------
       |              |
       v              v
   Voice Input     Journey Map
       |              |
       v              v
   Express API    Mapbox API
       |
       v
   Gemini API
       |
       v
   AI Response
       |
       v
   Voice Output
```

## Getting Started

### Prerequisites

Install:
- Node.js and npm
- Git
- A Mapbox account and access token
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Raginipatel17/Aanchal-safety-agent.git
```

### 2. Navigate to the project

```bash
cd Aanchal-safety-agent
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure frontend environment variables

Create a `.env` file in the frontend root:

```env
VITE_MAPBOX_TOKEN=your_mapbox_public_token
VITE_API_URL=http://localhost:5000
```

### 5. Install backend dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

### 6. Start the backend

```bash
npm start
```

### 7. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Deployment

The application uses:

- **Frontend:** Vercel
- **Backend:** Render

Configure the following environment variables in the respective hosting platforms:

**Vercel**
- `VITE_MAPBOX_TOKEN`
- `VITE_API_URL`

**Render**
- `GEMINI_API_KEY`

Never commit `.env` files or expose API keys in your GitHub repository.

## Future Improvements

Some planned improvements include:

- Automatic emergency notifications to trusted contacts.
- Live location sharing.
- Journey deviation detection.
- Offline access to essential safety information.
- Support for more Indian regional languages.
- Reliable hands-free activation phrase detection.
- Improved emergency assistance workflows.

These are planned improvements and may not be available in the current version.

## Important Safety Note

Aanchal is a personal safety support tool and does not guarantee physical safety or replace emergency services.

Nearby locations are potential help locations and are not independently verified as safe or operational.

In India, the national emergency response number is **112**.

Users should not rely on Aanchal as their only source of emergency assistance.

## Project Links

- **Live Demo:**https://aanchal-safety-agent-kokb.vercel.app/
- **GitHub Repository:** https://github.com/Raginipatel17/Aanchal-safety-agent

---

**Aanchal – A little voice of protection, wherever you go.**
