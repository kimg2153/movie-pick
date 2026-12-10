import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchPage from "./components/SearchPage";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Synopsis from "./components/Synopsis";

import type { CastMember, Movie, Review } from "./types";

const MOVIE_FAVORITES = "movie_favorites";

function App() {
    const [selectedId, setSelectedId] = useState(true);
    const [movie, setMovie] = useState<Movie | null>(null);
    const [remoteData, setRemoteData] = useState<{
        castMember: CastMember[];
        movies: Movie[];
        review: Review[];
    }>({
        castMember: [],
        movies: [],
        review: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        async function load() {
            try {
                const [castMemberRes, movieRes, reviewRes] = await Promise.all([
                    fetch("/api/castmember.json", { cache: "no-store" }),
                    fetch("/api/movies.json", { cache: "no-store" }),
                    fetch("/api/review.json", { cache: "no-store" }),
                ]);
                if (!castMemberRes.ok || !movieRes.ok || !reviewRes.ok) throw new Error(`데이터 요청 실패`);

                const castMember: CastMember[] = await castMemberRes.json();
                const movies: Movie[] = await movieRes.json();
                const review: Review[] = await reviewRes.json();

                setRemoteData({
                    castMember,
                    movies,
                    review,
                });
                setMovie(movies[0] ?? null); /// 초기
            } catch (e) {
                // 오류 메시지 출력
                setError(e instanceof Error ? e.message : "알 수 없는 오류");
            } finally {
                setLoading(false);
            }
        }
        // 함수 실행
        load();
    }, []);

    const [favorites, setFavorites] = useState<Record<number, boolean>>(() => {
        try {
            const saved = localStorage.getItem(MOVIE_FAVORITES);

            return saved ? JSON.parse(saved) : {};
        } catch {
            return {};
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(MOVIE_FAVORITES, JSON.stringify(favorites));
        } catch (e) {
            console.warn("저장 실패", e);
        }
    }, [favorites]);

    //  서버 데이터가 준비될 때까지 아래 코드 실행 방지
    if (loading) return <p>데이터 불러오는 중...</p>;
    if (error) return <p>{error}</p>;
    if (!movie) return <p>영화 정보가 없습니다.</p>;

    const casting = remoteData.castMember.filter((member) => member.movieId === movie.movieId); // 영화아이디기준으로 배우들찾기
    const reviews = remoteData.review.filter((entry) => entry.movieId === movie.movieId); // 영화 기준으로 리뷰들 모으기
    const rating = reviews.length ? reviews.reduce((total, entry) => total + entry.rating, 0) / reviews.length : 0; // 평점계산 /리뷰 없으면 0
    const recommendations = remoteData.movies.filter((entry) => entry.recommended && entry.movieId !== movie.movieId); // 현재 영화를 제외한 추천영화

    return (
        <div className="min-h-screen flex flex-col select-none">
            <Header setSelectedId={setSelectedId} selectedId={selectedId} favorites={favorites} />
            <main className="flex-1 border-0  bg-linear-to-b from-[#0b1024] via-[#070b18] to-[#050811] text-white pt-5">
                <section className={`mx-auto max-w-5xl px-5 flex pb-5 text-xl flex-wrap ${!selectedId ? "hidden" : ""}`}>
                    <SearchPage movieData={remoteData.movies} reviewData={remoteData.review} setMovie={setMovie} setSelectedId={setSelectedId} setFavorites={setFavorites} favorites={favorites} />
                </section>
                <section className={`mx-auto max-w-5xl px-5 mt-5 ${selectedId ? "hidden" : ""}`}>
                    <div>
                        <MovieInfo movie={movie} rating={rating} reviewCount={reviews.length} />
                    </div>
                    <div className="mt-5">
                        <Synopsis synopsis={movie.synopsis} />
                    </div>
                    <div className="mt-5">
                        <CastList casting={casting} />
                    </div>
                    <div className="mt-5">
                        <ReviewList reviews={reviews} rating={rating} />
                    </div>
                    <div className="mt-5">
                        <RecommendedMovies movies={recommendations} onSelect={setMovie} />
                    </div>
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
