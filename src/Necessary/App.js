import React, {useState} from "react";
import './App.css';
import SearchBar from './SearchBar';
import SearchResults from './SearchResults';
import Playlist from './Playlist';
import Spotify, { initiateSpotifyLogin } from './Spotify';

function App () {
  const [searchTracks, setSearchTracks] = useState([
    // #region Hardcode for tests
    // {
    //   name: 'track2',
    //   album: 'album2',
    //   artist: 'artist2',
    //   id: 2,
    // },
    // {
    //   name: 'track3',
    //   album: 'album3',
    //   artist: 'artist3',
    //   id: 3
    // },
    // {
    //   name: 'track4',
    //   album: 'album4',
    //   artist: 'artist4',
    //   id: 4
    // }
    // #endregion
  ]);
  const [playlistName, setPlaylistName] = useState('');
  const [playlistTracks, setPlaylistTracks] = useState([
    // #region Hardcode for tests
    // {
    //   name: 'track1',
    //   album: 'album1',
    //   artist: 'artist1',
    //   id: 1
    // },
    // {
    //   name: 'track2',
    //   album: 'album2',
    //   artist: 'artist2',
    //   id: 2
    // }
    // #endregion
  ]);

  const search = (term) => {
    console.log("🔍 Raw search input:", term);
    console.log("🧠 Type of input:", typeof term);

    const searchTerm = typeof term === 'string' ? term.trim() : '';
    //checks is term is a string, and trims it or makes it an empty string
    if (!searchTerm) {
      console.warn("⚠️ Search term is empty or invalid.");
      return;
    }

    Spotify.search(searchTerm)/*<- Passes term to the searching function*/.then(results => setSearchTracks(results));
  };

  const addTrack = (track) => {
    if (playlistTracks.some(tracks => tracks.id === track.id)) {
      alert('Song already in playlist');
      console.log('Track already in playlist');
    } else {
      setPlaylistTracks(existing => [...existing, track]);
    }
  };

  const removeTrack = (track) => {
    setPlaylistTracks(playlistTracks.filter(tracks => tracks.id !== track.id));
  };

  const editName = (name) => {
    setPlaylistName(name);
  };

  const savePlaylist = () => {
    const tracksURIs = playlistTracks.map((tracks) => tracks.uri);
    console.log("🧪 URIs being sent:", tracksURIs);
    Spotify.savePlaylist(playlistName, tracksURIs).then(() => {
      setPlaylistName("NewPlaylist");
      setPlaylistTracks([]);
    });
  };

  return (
    <div>
      <h1>
        Ja<span className='highlight'>mMm</span>ing
      </h1>

      <div className="App">
        <button onClick={initiateSpotifyLogin} className="LoginButton">
          Log in with Spotify<br/>
          (Necessary for token retrieval)
        </button>
        {/* <!-- Add a SearchBar component --> */}
        <SearchBar toSearch={search}/>
        
        <div className="App-playlist">
          {/* <!-- Add a SearchResults component --> */}
          <SearchResults tracks={searchTracks} toAdd={addTrack}/>

          {/* <!-- Add a Playlist component --> */}
          <Playlist name={playlistName} tracks={playlistTracks} toRemove={removeTrack} nameChange={editName} toSave={savePlaylist} />            
        </div>
      </div>
    </div>
  );
};

export default App;