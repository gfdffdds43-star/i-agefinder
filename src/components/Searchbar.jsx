import React, { useState } from 'react'
import SelectCategory from './SeleckCategory';
import { Link } from 'react-router-dom';

const Searchbar = ({ onSubmit, videoSrc, styles }) => {
  const [value, setValue] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(value);
    setValue("");
  }


  
  return (
    <header style={styles} className="Searchbar">
      
      {/* Фоновое видео */}
      {videoSrc && (
        <video 
          className="header-bg-video"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
        />
      )}

      {/* Затемнение поверх видео */}
      <div className="overlay"></div>

      <div className='lists'>
        <Link to={"/"}>Photos</Link>
        <Link to={"/video"}>Videos</Link>
      </div>

      <form onSubmit={handleSubmit} className="SearchForm">
        <button type="submit" className="SearchForm-button">
          <span className="SearchForm-button-label">Search</span>
        </button>

        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="SearchForm-input"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
        />
      </form>

      <SelectCategory onSubmit={onSubmit}/>
    </header>
  )
}

export default Searchbar