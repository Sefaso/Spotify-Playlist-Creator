# 🎧 Spotify Playlist Creator

A React application that lets you search for tracks on Spotify, build a custom playlist, and save it directly to your Spotify account.

This project was built as a hands‑on exercise in working with third‑party APIs, OAuth authentication, and clean component‑based architecture without Redux.

**IMPORTANT**
**(Unfortunately, it has to be ran locally due to the now restrictive nature of Spotify's new API.)**

---

## 🚀 Live Demo  
**https://sefasospotifyplaylistmaker.netlify.app/**

---

## ✅ Features

- 🔐 **Spotify OAuth login** (Implicit Grant Flow)  
- 🔎 **Search for tracks** using the Spotify Web API  
- ➕ **Add/remove songs** from a custom playlist  
- ✏️ **Rename your playlist** before saving  
- 💾 **Save playlist directly to your Spotify account**  
- ⚛️ Built entirely with **React Hooks** (no Redux)

---

## 🛠️ Tech Stack

- **React** (Hooks, functional components)  
- **Spotify Web API**  
- **CSS** for styling  
- **Netlify** for deployment  

---

## 📦 Installation & Setup

Clone the repo:

```bash
git clone https://github.com/Sefaso/Spotify-Playlist-Creator.git
cd Spotify-Playlist-Creator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```
---

## 🔑 Tech StackTech Stack

To run this project locally, you need a Spotify Developer account.
- Go to https://developer.spotify.com/dashboard
- Create an app
- Add your redirect URI (example):
http://localhost:3000
- Copy your Client ID
- Create a .env file in the project root
REACT_APP_SPOTIFY_CLIENT_ID=your_client_id_here

---

## 🧠 What I Learned

- How to authenticate users with Spotify using OAuth
- How to structure API calls cleanly without Redux
- Managing state with React Hooks
- Handling async flows like search → select → save
- Building a smooth UX around an external API

---

## ✅ Future Improvements
- Add loading skeletons
- Add playlist cover image selection
- Add dark/light theme toggle
- Improve mobile layout

---

## 📄 License
MIT License

If you want, I can help you add:

- a screenshot section  
- a GIF demo  
- badges (React, Netlify, Spotify API)  
- a more personal intro for recruiters  

Just tell me what direction you want to take it.
