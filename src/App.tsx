import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchPage from "./components/SearchPage";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Synopsis from "./components/Synopsis";
import type { LoadStatusUnion, ViewModeUnion } from "./types";

import type { CastMember, Movie, Review } from "./types";

const MOVIE_FAVORITES = "movie_favorites";

function App() {
    const [loadStatus, setLoadStatus] = useState<LoadStatusUnion>("loading");
    const [viewMode, setViewMode] = useState<ViewModeUnion>("list");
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

    const [error, setError] = useState("");

    useEffect(() => {
        async function load() {
            try {
                setLoadStatus("loading");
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
                setLoadStatus("success");
            } catch (e) {
                // 오류 메시지 출력
                setLoadStatus("error");
                setError(e instanceof Error ? `${e.message}` : "알 수 없는 오류");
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

    function addReview(newReview: Review) {
        setRemoteData((prev) => ({
            ...prev,
            review: [newReview, ...prev.review],
        }));
    }

    //  서버 데이터가 준비될 때까지 아래 코드 실행 방지

    if (loadStatus === "loading") return <p>데이터 불러오는 중...</p>;
    if (loadStatus === "error")
        return (
            <div className="flex justify-center items-center min-h-screen px-4">
                <button type="button" className="cursor-pointer text-white border bg-red-600 rounded-full p-10 text-4xl" onClick={() => window.location.reload()}>
                    <p>{error}</p>
                    <p>(다시 시도 클릭)</p>
                </button>
            </div>
        );

    if (!movie) return <p>영화 정보가 없습니다.</p>;

    const casting = remoteData.castMember.filter((member) => member.movieId === movie.movieId); // 영화아이디기준으로 배우들찾기
    const reviews = remoteData.review.filter((entry) => entry.movieId === movie.movieId); // 영화 기준으로 리뷰들 모으기
    const total = reviews.reduce((total, entry) => total + entry.rating, 0);
    const avg = reviews.length ? total / reviews.length : 0;
    const rating = Math.round(avg * 10) / 10;
    const recommendations = remoteData.movies.filter((entry) => entry.recommended && entry.movieId !== movie.movieId); // 현재 영화를 제외한 추천영화

    return (
        <div className="min-h-screen flex flex-col select-none">
            <Header setViewMode={setViewMode} viewMode={viewMode} favorites={favorites} />
            <main className="flex-1 bg-gray-900 text-white">
                <div>
                    <section className={`mx-auto max-w-5xl px-5 flex pb-5 text-xl flex-wrap ${viewMode === "list" ? "" : "hidden"}`}>
                        <SearchPage movieData={remoteData.movies} reviewData={remoteData.review} setMovie={setMovie} setViewMode={setViewMode} setFavorites={setFavorites} favorites={favorites} />
                    </section>
                    <section className={`mx-auto max-w-5xl px-5 mt-5 ${viewMode === "list" ? "hidden" : ""}`}>
                        <div>
                            <MovieInfo movie={movie} rating={rating} reviewCount={reviews.length} setFavorites={setFavorites} favorites={favorites} setViewMode={setViewMode} viewMode={viewMode} />
                        </div>
                        <div className="mt-5">
                            <Synopsis synopsis={movie.synopsis} />
                        </div>
                        <div className="mt-5">
                            <CastList casting={casting} />
                        </div>
                        <div className="mt-5">
                            <ReviewList reviews={reviews} rating={rating} addReview={addReview} />
                        </div>
                        {/* <div className="mt-5">
                        <RecommendedMovies movies={recommendations} onSelect={setMovie} />
                        </div> */}
                    </section>
                </div>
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
