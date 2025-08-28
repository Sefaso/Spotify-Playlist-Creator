import React, {useState} from "react";
import "./Playlist.css";
import Tracklist from './Tracklist';

function Playlist(props) {
  const nameEdition = (event) => {
    props.nameChange(event.target.value);
  };

  return (
    <div className="Playlist">
      <input defaultValue={"New Playlist"} onChange={nameEdition}/>
      {/* <!-- Add a TrackList component --> */}
      <Tracklist tracks={props.tracks} added={true} toRemove={props.toRemove}/>
      <button className="Playlist-save" onClick={props.toSave}>SAVE TO SPOTIFY</button>
    </div>
  );
}

export default Playlist;