import Link from "next/link";
import itemStyle from "./MovieItem.module.css"

export default function MovieItem({movie}) {
    return(
        <>
            <Link href={`${movie.movieCd}`}>
                <div className={movie.movieNm}>
                    <h3>순위: {movie.rank}</h3>
                    <h3>{movie.movieNm}</h3>
                    <h4>개봉일 : {movie.openDt}</h4>
                    <h4>누적 관객수 : {movie.audiAcc}</h4>
                </div>
            </Link>
        </>
    ) 
}