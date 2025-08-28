import React, {useState} from "react";
import "./SearchBar.css";
import { click } from "@testing-library/user-event/dist/click";

function SearchBar (props) {
  const [term, setTerm] = useState('');

  // const submitTerm = (term) => {
  //   props.toSearch(term);
  // };

  const submitTerm = (term) => {
    props.toSearch(term);
  };

  const handleClick = () => {
    submitTerm(term);
  };

  const newSearch = (event) => {
    setTerm(event.target.value);
  };

  const handleEnter = (entry) => {
    if (entry.key === 'Enter') {
      submitTerm(term);
    }
  };

    return (
        <div className='SearchBar'>
        <input placeholder="Enter A Song, Album, or Artist" 
          onFocus={(click) => click.target.placeholder=''}
          onBlur={(clickOff) => clickOff.target.placeholder='Enter A Song, Album, or Artist'}
          onKeyDown={handleEnter}
          onChange={newSearch}
        />
        <button className="SearchButton" onClick={handleClick}>
          SEARCH
        </button>
      </div>
        );
};

export default SearchBar;