import React, { useState } from 'react';
import useGif from './hooks/useGif';
import './Gif.css';

const GifTemp = () => {
  const [tag, setTag] = useState('bike');
  const { gif, loading, fetchData } = useGif();

  function clickHandler() {
    fetchData(tag);  // Fetch gif based on tag input
  }

  function changeHandler(event) {
    setTag(event.target.value);
  }

  return (
    
    <div className="container">
  
      <div className="gif-section">
        <h1 className="title">Random Gif by Tag</h1>
        <img src={gif} width="450" alt="Generated gif" />
        <input
          className="input"
          type="text"
          onChange={changeHandler}
          value={tag}
          placeholder="Enter a tag"
        />
        <button className="button" onClick={clickHandler}>Generate</button>
      </div>
    </div>
  );
};

export default GifTemp;
