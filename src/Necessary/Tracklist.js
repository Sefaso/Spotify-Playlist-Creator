import React from "react";
import "./Tracklist.css";
import Track from './Track';

function Tracklist (props) {
    const tracks = props.tracks || []; // fallback to empty array

    return (
        <div className="Tracklist">
            {tracks.map((track) => (
                // Uses map over tracks and render Track components
                <Track key={track.id} track={track} toAdd={props.toAdd} toRemove={props.toRemove} added={props.added}/>
            ))}
        </div>
    );
};

export default Tracklist;