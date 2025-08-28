// #region: Spotify-provided "Authorization Code with PKCE Flow" code

// Needed variables
const clientID = 'e0180b86488247bb968bad141578c9e6';
const redirectURI = 'http://127.0.0.1:3000/';
let accessToken;

// Generates a secure random string for the code verifier
const generateCodeVerifier = () => {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const values = crypto.getRandomValues(new Uint8Array(64));
  return values.reduce((acc, x) => acc + possible[x % possible.length], '');
};

// Hashes the verifier using SHA-256
const sha256 = async (plain) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return await crypto.subtle.digest('SHA-256', data);
};

// Encodes the hash to base64 URL format
const base64encode = (input) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
};

// Combines the hashing and encoding to produce the code challenge
const generateCodeChallenge = async (verifier) => {
  const hashed = await sha256(verifier);
  return base64encode(hashed);
};

// 🔹 Authorization trigger
const initiateSpotifyLogin = async () => {
  const codeVerifier = generateCodeVerifier();
  const codeChallenge = await generateCodeChallenge(codeVerifier);

  localStorage.setItem('code_verifier', codeVerifier);

  const authUrl = `https://accounts.spotify.com/authorize?client_id=${clientID}&response_type=code&redirect_uri=${redirectURI}&scope=playlist-modify-public playlist-modify-private&code_challenge_method=S256&code_challenge=${codeChallenge}`;
  window.location.href = authUrl;
};

// Access token request
const getToken = async (code) => {
  const storedVerifier = localStorage.getItem('code_verifier');

  const url = "https://accounts.spotify.com/api/token";
  const payload = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientID,
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectURI,
      code_verifier: storedVerifier,
    }),
  };

  const body = await fetch(url, payload);
  const response = await body.json();

  if (response.access_token) {
    localStorage.setItem('access_token', response.access_token);
    accessToken = response.access_token;
  } else {
    console.error('Token exchange failed:', response);
  }
};

// Response handling
const urlParams = new URLSearchParams(window.location.search);
const code = urlParams.get('code');

if (code) {
  getToken(code);
}

// #endregion

const Spotify = {
  async getAccessToken() {
    if (!accessToken) {
      accessToken = localStorage.getItem('access_token');
    }
    return accessToken;
  },

  async search(term) {
    const accessToken = await Spotify.getAccessToken();
    // console.log("🔍 Raw search term:", term);
    // console.log("🧠 Type of term:", typeof term);
    //These 2 commented lines were already placed in App.js' search method, kept for future throubleshooting


    console.log("🔍 Searching for:", term);
    const searchTerm = encodeURIComponent(term);
    return fetch(`https://api.spotify.com/v1/search?type=track&q=${searchTerm}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then(response => response.json())
      .then(jsonResponse => {
        if (!jsonResponse || !jsonResponse.tracks) {
          console.log('Response error');
          return [];
        }
        return jsonResponse.tracks.items.map(song => ({
          id: song.id,
          name: song.name,
          artist: song.artists[0].name,
          album: song.album.name,
          image: song.album.images[0]?.url,
          uri: song.uri
        }));
      })
      .catch(error => {
        console.error('Search failed:', error);
        return [];
      });
  },

  async savePlaylist(name, tracksURIs) {
    if (!name || !tracksURIs.length) return;

    const token = await this.getAccessToken(); // ✅ Await here
    const header = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    try {
      const userResponse = await fetch(`https://api.spotify.com/v1/me`, { headers: header });
      const userData = await userResponse.json();
      const userID = userData.id;

      const playlistResponse = await fetch(`https://api.spotify.com/v1/users/${userID}/playlists`, {
        headers: header,
        method: 'POST',
        body: JSON.stringify({ name, public: false })
      });
      const playlistData = await playlistResponse.json();
      const playlistID = playlistData.id;

      const trackResponse = await fetch(`https://api.spotify.com/v1/playlists/${playlistID}/tracks`, {
        headers: header,
        method: 'POST',
        body: JSON.stringify({ uris: tracksURIs })
      });

      return trackResponse;
    } catch (error) {
      console.error("❌ Error saving playlist:", error);
    }
  }
};

export default Spotify;
export { initiateSpotifyLogin };