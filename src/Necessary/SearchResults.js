import React from "react";
import "./SearchResults.css";
import Tracklist from './Tracklist';

function SearchResults (props) {
    return (
        <div className="SearchResults">
        {/* <!-- Add a TrackList component --> */}
        <Tracklist tracks={props.tracks} toAdd={props.toAdd} added={false}/>
      </div>
        );
}

export default SearchResults;