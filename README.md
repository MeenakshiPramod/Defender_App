# Defender - Wildlife Detection & Deterrent System

Defender is an advanced, full-stack AI system designed to protect farms and properties from wildlife intrusions. It uses computer vision (YOLOv26) and audio classification (Audio Spectrogram Transformer) to detect animals in real-time, alert users, and optionally trigger deterrents.
![WhatsApp Image 2026-03-16 at 16 16 29](https://github.com/user-attachments/assets/96bcd9a2-c24d-4437-ad5a-3298cbf3056d)
<img width="338" height="1000" alt="image" src="https://github.com/user-attachments/assets/ec71dfb4-225d-4fb0-93ef-beb24488c1df" />
<img width="338" height="1000" alt="image" src="https://github.com/user-attachments/assets/db59e51d-e096-4029-ae7e-c633b93de2d6" />
<img width="338" height="1000" alt="image" src="https://github.com/user-attachments/assets/f08662ae-489a-4620-9735-150d6e9d3044" />
<img width="338" height="1000" alt="image" src="https://github.com/user-attachments/assets/2fe4198e-1017-4059-b162-4ab59ed7db5b" />
<img width="1600" height="893" alt="image" src="https://github.com/user-attachments/assets/bf9b0779-18b2-4a2f-a1f9-2cdcd57bddac" />


## 🌟 Key Features

### 💻 Web Dashboard (React)
- **Comprehensive Analytics:** View detailed graphs, charts, and statistics on recent detections.
- **Live Video Feed:** Monitor edge camera streams in real-time right from the browser.
- **Media Upload Analysis:** Upload images, videos, or audio files for instant AI classification.
- **System Configuration:** Manage system settings, detection confidence thresholds, and connected edge devices.
- **Modern UI:** Features a sleek white and green aesthetic synced with the mobile app experience.

### 📱 Mobile Companion App (React Native / Expo)
- **On-the-Go Monitoring:** Accessible analytics dashboard resembling the web interface.
- **Real-Time Alerts & Live Stream:** View live camera feeds directly. Receives instant visual and sound alerts (buzzer/alarm sounds) when animals are detected.
- **Manual Uploads:** Upload images from your camera roll or audio files to get confident AI analysis on the move.
- **In-App Configuration:** Easily update backend network IP and settings without recompiling the app.

### 🧠 Core AI & Backend (Python / Flask)
- **Real-Time Video Detection:** Streams and analyzes feed from edge devices (e.g., Raspberry Pi) using a trained YOLOv26 model to identify large wildlife like Elephants, Rhinos, Zebras, and Buffalos.
- **Audio Classification:** Processes audio clips using AST (Audio Spectrogram Transformer) to detect animal sounds (e.g., wolves howling, lions roaring) with precise confidence scoring.
- **Automated Deterrents & Alerts:** Classifies threats by severity and suggests specific physical deterrents (Sirens, Strobe Lights). Automatically fires SMS text alerts via Textbelt for medium and high-severity intrusions.

---

## 🏗️ Project Architecture

This repository is structured as a monorepo containing three main components:

1. **`defender-app/`** - Expo React Native Mobile App
2. **`DEFENDER-WEBSITE/`** - Frontend Web Dashboard (React)
3. **`DEFENDER-WEBSITE/backend/`** - Python API Server (Flask + AI Models)

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.9+** (For the backend AI server)
- **Node.js v18+** (For the web frontend and mobile app)
- **Expo Go** app installed on your physical mobile device (if testing without an emulator)

### 1. Starting the AI Backend (Flask)
The backend powers all the detection algorithms and database events.

```bash
cd "DEFENDER-WEBSITE/backend"

# (Optional) Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate # On macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Run the server (runs on port 5000)
start.bat  # Or run: python app.py
```
*Note: On the first run, the system will automatically download the YOLOv26 and AST audio classification AI models (approx. 400MB).*

### 2. Starting the Web Dashboard
Provides the primary control center and analytics view.

```bash
cd "DEFENDER-WEBSITE"

# Install Node modules
npm install

# Start the React development server
npm run dev
```

### 3. Starting the Mobile App (Expo)
Provides a rich mobile interface to monitor the system on the go.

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

---

## ⚙️ Configuration

### Mobile App Network Requirements
For the mobile app or web dashboard to successfully communicate with the AI models, your device must be on the **same local Wi-Fi network** as the host machine running the Flask server (unless the backend is deployed to a public cloud). 
- **Updating Backend IP:** You can update the backend IP address directly inside the Expo app under the **Settings** tab. Make sure to enter the IPv4 address of the host machine running the Flask server (e.g., `http://192.168.1.5:5000`).

### Edge IP Stream
The backend is configured to poll Raspberry Pi JSON detection data at `http://100.122.74.118:5000/data`. This can be modified inside `app.py` depending on your local edge device's IP.

---

## ⚠️ Important Note regarding Git
Since `defender-app` and `DEFENDER-WEBSITE` were initially independent Git repositories, they might be tracked as "embedded repositories" (submodules) when pushed from the root folder. If you clone this repository on a new machine and find the folders empty, you will need to initialize the submodules or merge their Git histories.
