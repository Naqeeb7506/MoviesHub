import React from 'react'
import "./header.css"

const Header = () => {
  return (
      <div className='header '>
        <div className="container d-flex justify-content-center align-items-center flex-column py-5">
        <div className="logo">
            <img src="logo.svg" alt="logo" />
        </div>
        <div className="banner">
            <img src="hero-img.png" alt="hero img" />
        </div>
        <div className="heading">
            <h1 className='text-white'>Find <span>Movies</span> You’ll Love Without the Hassle</h1>
        </div>
    </div>
    </div>
  )
}

export default Header