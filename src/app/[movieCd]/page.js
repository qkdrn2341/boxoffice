'use client';
import Link from "next/link";
import { getMovieByMovieCode } from "../api/MovieAPI";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function MovieDetail()
{
    const {movieCd} = useParams();
    console.log('movieCd : ', movieCd);

    const [movie, setMovie] = useState();

    useEffect(()=>{
        getMovieByMovieCode(movieCd).then(data => setMovie(data));
    }, []);
    
        console.log(movie);

        return(
            movie &&
            <>
            <div  style={{ textAlign: "center" }}>
            <h1>{movie.movieNm} {movie.movieNmEn}</h1>
            <h3>러닝 타임: {movie.showTm}</h3>
            <h3>국가: {movie.nations[0].nationNm}</h3>
            <h3>출연</h3>
            <h3>
  {movie.actors.map((actor, index) => (
    <span key={index}>
      {actor.peopleNm} {actor.cast && `- ${actor.cast}`}
    </span>
  ))}
</h3>
          <Link href="/movieRank">목록으로</Link>

</div>
             
            </>
        )
}