import React from "react";
import "./Track.css";

function Track (props) {
  const insertTrack = () => {
    props.toAdd(props.track);
  };

  const extractTrack = () => {
    props.toRemove(props.track);
  };

  const renderButton = () => {
    if (props.added) {
      return <button className='Track-action' onClick={extractTrack}>-</button>;
    } else {
      return <button className='Track-action' onClick={insertTrack}>+</button>;
    };
  };

  return (
    <div className="Track">
      <img src={props.track.image} alt="Cover art"/>
      <div className="Track-information">
        {/* <h3><!-- track name will go here --></h3> */}
        <h3>{props.track.name}</h3><br/>
        {/* <p><!-- track artist will go here--> | <!-- track album will go here --></p> */}
        <p>{props.track.artist}<br/>
        <br/>
          {props.track.album}</p>
      </div>
      {/* <button class="Track-action"><!-- + or - will go here --></button> */}
      {renderButton()}
    </div>
  );
}

export default Track;