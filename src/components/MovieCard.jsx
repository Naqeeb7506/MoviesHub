import React from 'react'

const MovieCard = ({ movie: { title, vote_average, poster_path, release_date, original_language } }) => {
    return (


        <div class="card">
            <div className="card-img">
            <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : "/No-Poster.png"} class="card-img-top" alt="..." />
            </div>
            <div class="card-body">
                <h5 class="card-title">{title}</h5>
                <div className="content d-flex align-items-center gap-4">
                    <div className="rating">
                        <img src="/Rating.svg" alt="" />
                        <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
                    </div>
                    <span>•</span>
                    <p>{original_language}</p>
                    <span>•</span>
                    <p>{release_date ? release_date.split("-")[0] : "N/A"}</p>
                </div>
            </div>
        </div>



    )
}

export default MovieCard