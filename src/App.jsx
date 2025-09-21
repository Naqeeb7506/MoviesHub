import { useEffect, useState } from 'react'
import { useDebounce } from 'react-use'

import './App.css'
import Header from './components/Header'
import Search from './components/Search'
import MovieCard from './components/MovieCard'

const API_BASE_URL = "https://api.themoviedb.org/3"
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTION = {
  method : "GET",
  headers : {
    accept: "application/json",
    Authorization : `Bearer ${API_KEY}`
  }
}



function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [movieList, setMovieList] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [debounceSearchTerm, setDebounceSearchTerm] = useState("")

  useDebounce(()=> setDebounceSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = '') =>{
    setIsLoading(true)
    setErrorMsg("")
  try {
      const endpoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}` : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`

      const response = await fetch(endpoint, API_OPTION)

      if(!response.ok){
        throw new Error('Failed to load movies')
      }

      const data = await response.json()
      console.log(data)

      if(data.Response === 'False'){
        setErrorMsg(data.Error || 'Failed to fetch movies')
        setMovieList([])
        return
      }
      setMovieList(data.results || [])
  } catch (error) {
      console.log(`Error fetching movies : ${error}`)
      setErrorMsg("Error while fetching movies. Please try again later.")
  } finally{
    setIsLoading(false)
  }
}

useEffect(()=>{
  fetchMovies(debounceSearchTerm)
}, [debounceSearchTerm])

  return (
    <>
      <div className="wrapper d-flex flex-column justify-content-center align-items-center pb-5">
        <Header/>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

        
        </div>
        <div className="all-movies text-center bg-black">
          <div className="container">
          <h2 className='text-white'>All Movies</h2>
          {isLoading ? 
          (<span className="loader my-3"></span>) 
          : errorMsg ? (<p className='text-red-500'>{errorMsg}</p>)
          : (<div class="card-container my-4">
            {movieList.map((movie)=> (
              
                <MovieCard key={movie.id} movie={movie}/>
      
            ))}
          </div>)  
        }
        </div>
      </div>
    </>
  )
}

export default App
