"use client";

import { useEffect, useState } from "react";
import MovieItem from "../../item/MovieItem";
import { useRouter } from "next/navigation";
import { getMovieList } from "../api/MovieAPI";

export default function Movie()
{
    const [movieList, setMovieList] = useState();

    useEffect(() => {
        getMovieList().then(data => setMovieList(data));
    }, []);



    return (
        movieList &&
        <>
            <div style={{ textAlign: "center" }}>
                {movieList.map(movie => <MovieItem key={movie.movieCd} movie={movie}/>)}
            </div>
        </>
     )

   // const [movieList, setMovieList] = useState([]);
    
   // const router = useRouter();

    /*useEffect(() => {
        setMovieList(getMovieList());
    }, [])

    console.log(movieList);

     return (
        <>
            
            <div>
                {movieList.map(menu => <MovieItem key={movie.movieCd} movie={movie}/>)}
            </div>
        </>
     )
        */
}