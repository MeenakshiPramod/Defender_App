# Defender - Wildlife Detection & Deterrent System

Defender is an advanced, full-stack AI system designed to protect farms and properties from wildlife intrusions. It uses computer vision (YOLOv8) and audio classification (Audio Spectrogram Transformer) to detect animals in real-time, alert users, and optionally trigger deterrents.

## 🌟 Key Features
- **Real-Time Video Detection:** Streams and analyzes feed from edge devices (e.g., Raspberry Pi) using YOLOv8 to identify large wildlife like Elephants, Rhinos, Zebras, and Buffalos.
- **Audio Classification:** Upload audio clips to detect animal sounds (e.g., wolves howling, lions roaring) with precise confidence scoring.
- **Mobile Companion App:** A React Native (Expo) app providing an analytics dashboard, live alerts, manual image/audio upload capabilities, and configuration settings.
- **Automated Deterrents & Alerts:** Classifies threats by severity and suggests specific physical deterrents (Sirens, Strobe Lights). Sends automatic text message alerts (via Textbelt) for medium and high-severity intrusions.

---

## 🏗️ Project Architecture

This repository is structured as a monorepo containing three main components:

1. **`defender-app/`** - Expo React Native Mobile App
2. **`DEFENDER-WEBSITE/`** - Frontend Web Dashboard (React)
3. **`DEFENDER-WEBSITE/backend/`** - Python API Server (Flask + AI Models)

---

## 🚀 Getting Started

### 1. Starting the AI Backend (Flask)
The backend powers all the detection algorithms and database events.

**Requirements:** Python 3.9+
```bash
cd "DEFENDER-WEBSITE/backend"

# (Optional) Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate  # On Windows

# Install dependencies
pip install -r requirements.txt

# Run the server (runs on port 5000)
start.bat  # Or run: python app.py
```
*Note: On the first run, the system will automatically download the YOLOv8 and AST audio classification AI models (approx. 400MB).*

### 2. Starting the Mobile App (Expo)
The mobile app provides a rich interface to monitor the system on the go.

**Requirements:** Node.js v18+
```bash
cd "defender-app"

# Install Node modules
npm install

# Start the Expo development server
npm start
```
- Press `a` in the terminal to run on an Android Emulator.
- Press `w` to run in a web browser.
- Scan the QR code with the **Expo Go** app on your physical device.

**Important:** To build a standalone APK for Android, make sure the backend IP address is properly configured in the app settings, and run:
```bash
eas build -p android --profile preview
```

### 3. Starting the Web Dashboard
```bash
cd "DEFENDER-WEBSITE"

# Install Node modules
npm install

# Start the React development server
npm run dev
```

---

## ⚙️ Configuration
**Mobile App Network Requirements:**
For the mobile app or web dashboard to successfully communicate with the AI models, your device must be on the **same local Wi-Fi network** as the host machine running the Flask server. 
You can update the backend IP address directly inside the Expo app under the **Settings** tab.

**Edge IP Stream:**
The backend is hardcoded to poll Raspberry Pi JSON detection data at `http://100.122.74.118:5000/data`. This can be modified inside `app.py`.

## ⚠️ Important Note regarding Git
Since `defender-app` and `DEFENDER-WEBSITE` were initialized as independent Git repositories, they were tracked as "embedded repositories" (submodules) when pushed from the root folder. If you clone this repository on a new machine and find the folders empty, you will need to initialize the submodules or merge their Git histories.
