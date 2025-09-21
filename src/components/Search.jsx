import React from 'react'
import "./search.css"

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <>
    <div className='input-container'>
        <img src="search.svg" alt="" />
        <input type="text" placeholder='Search through 300+ movies online' className='inputField' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
    </div>
        
    </>
  )
}

export default Search