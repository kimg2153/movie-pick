import { useState } from "react";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Synopsis from "./components/Synopsis";
import { castMember, movies, review } from "./data/movies";

const featuredMovie = movies[0];

function App() {
    const [movie, setMovie] = useState(featuredMovie); // 추천 영화 클릭 해서 다시 세팅 가능하도록
    const casting = castMember.filter((member) => member.movieId === movie.movieId); // 영화아이디기준으로 배우들찾기
    const reviews = review.filter((entry) => entry.movieId === movie.movieId); // 영화 기준으로 리뷰들 모으기
    const rating = reviews.length ? reviews.reduce((total, entry) => total + entry.rating, 0) / reviews.length : 0; // 평점계산 /리뷰 없으면 0
    const recommendations = movies.filter((entry) => entry.recommended && entry.movieId !== movie.movieId); // 현재 영화를 제외한 추천영화

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 border-0  bg-linear-to-b from-[#0b1024] via-[#070b18] to-[#050811] text-white pt-5 ">
                <section className="mx-auto max-w-5xl px-5">
                    <MovieInfo movie={movie} rating={rating} reviewCount={reviews.length} />
                </section>
                <section className="mx-auto max-w-5xl px-5 mt-5">
                    <Synopsis synopsis={movie.synopsis} />
                </section>
                <section className="mx-auto max-w-5xl px-5 mt-5">
                    <CastList casting={casting} />
                </section>
                <section className="mx-auto max-w-5xl px-5 mt-5">
                    <ReviewList reviews={reviews} rating={rating} />
                </section>
                <section className="mx-auto max-w-5xl px-5 mt-5">
                    <RecommendedMovies movies={recommendations} onSelect={setMovie} />
                </section>
            </main>
            <footer>
                <div className="bg-slate-950 text-center text-gray-400 text-xs py-4 border-t">
                    <p>&copy; {new Date().getFullYear()} MOVIE PICK. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
export default App;
