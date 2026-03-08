# 🌍 Real-Time Location Tracker using Leaflet & Socket.IO

A real-time location tracking web application built using **Node.js, Express, Leaflet, and Socket.IO**.
The application displays users on a map and updates their locations live as they move.

## 🚀 Live Demo

https://leaflet-map-p4nz.onrender.com

## 📌 Features

* 📍 Real-time location tracking
* 🗺 Interactive map using Leaflet
* 🔄 Live updates using WebSockets (Socket.IO)
* 📡 Automatic location updates when users move
* 🌐 Deployed online for public access

## 🛠 Tech Stack

* **Frontend**

  * HTML
  * CSS
  * JavaScript
  * Leaflet.js

* **Backend**

  * Node.js
  * Express.js
  * Socket.IO

* **Deployment**

  * GitHub
  * Render

## 📂 Project Structure

```
project
│
├── public
│   ├── css
│   │   └── style.css
│   └── js
│       └── script.js
│
├── views
│   └── index.ejs
│
├── app.js
├── package.json
└── .gitignore
```

## ⚙️ Installation & Setup

1️⃣ Clone the repository

```
git clone https://github.com/yourusername/leaflet-map.git
```

2️⃣ Navigate to the project directory

```
cd leaflet-map
```

3️⃣ Install dependencies

```
npm install
```

4️⃣ Start the server

```
npm start
```

5️⃣ Open your browser

```
http://localhost:3000
```

## 🧠 How It Works

1. The browser retrieves the user's location using the **Geolocation API**.
2. The location coordinates are sent to the server using **Socket.IO**.
3. The server broadcasts the location to all connected users.


