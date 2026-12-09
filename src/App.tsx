import { useState, useEffect } from "react";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Synopsis from "./components/Synopsis";
// import { castMember, movies, review } from "./data/movies";
import type { CastMember, Movie, Review } from "./types";
import { GENRES } from "./types";
import { runtime } from "./components/RecommendedMovies";

function App() {
    const [query, setQuery] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("전체");
    const [searchText, setSearchText] = useState("");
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
                // 파이썬 서버에  요청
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
                setMovie(movies[0] ?? null);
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

    //  서버 데이터가 준비될 때까지 아래 코드 실행 방지
    if (loading) return <p>데이터 불러오는 중...</p>;
    if (error) return <p>{error}</p>;
    if (!movie) return <p>영화 정보가 없습니다.</p>;

    const casting = remoteData.castMember.filter((member) => member.movieId === movie.movieId); // 영화아이디기준으로 배우들찾기
    const reviews = remoteData.review.filter((entry) => entry.movieId === movie.movieId); // 영화 기준으로 리뷰들 모으기
    const rating = reviews.length ? reviews.reduce((total, entry) => total + entry.rating, 0) / reviews.length : 0; // 평점계산 /리뷰 없으면 0
    const recommendations = remoteData.movies.filter((entry) => entry.recommended && entry.movieId !== movie.movieId); // 현재 영화를 제외한 추천영화

    // const movieFilterF = remoteData.movies.filter((menu) => menu.movieName.includes(query.trim()));
    const movieFilter = remoteData.movies.filter((movie) => {
        if (selectedGenre === "전체") {
            return true;
        }

        if (selectedGenre !== "") {
            return movie.genre === selectedGenre;
        }

        return movie.movieName.includes(query.trim());
    });
    console.log(movieFilter);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 border-0  bg-linear-to-b from-[#0b1024] via-[#070b18] to-[#050811] text-white pt-5">
                <section className="mx-auto max-w-5xl px-5 flex pb-5 text-xl">
                    <div className="flex items-center">
                        <form
                            className="flex items-center"
                            onSubmit={(evt) => {
                                evt.preventDefault();
                                setQuery(searchText);
                                setSelectedGenre("");
                            }}>
                            <input placeholder="영화 제목 검색" className="border-black rounded-2xl bg-gray-800 pl-3" value={searchText} onChange={(evt) => setSearchText(evt.target.value)} />

                            <button type="submit" className="cursor-pointer">
                                🔍
                            </button>
                        </form>
                    </div>
                    <div className="flex flex-wrap ml-1 text-[10px] gap-2">
                        {["전체", ...GENRES].map((item) => {
                            return (
                                <button
                                    type="button"
                                    key={item}
                                    className={`rounded-2xl border w-15 h-10 text-center leading-10 cursor-pointer transition-all duration-200 ${
                                        selectedGenre === item ? "bg-blue-600 border-blue-400" : "bg-gray-800 border-transparent"
                                    }`}
                                    onClick={() => {
                                        setSelectedGenre(item);
                                        setSearchText("");
                                        setQuery("");
                                    }}>
                                    {item}
                                </button>
                            );
                        })}
                    </div>
                </section>
                <section>
                    <div className="flex flex-wrap gap-3 pb-3 mt-2 text-xs">
                        {movieFilter.length === 0 ? (
                            <p className="text-gray-400">검색 결과가 없습니다.</p>
                        ) : (
                            movieFilter.map((movie) => (
                                <div key={movie.movieId}>
                                    <button type="button" onClick={() => setMovie(movie)}>
                                        <div className="relative w-40 h-20 overflow-hidden text-left cursor-pointer">
                                            <img className="object-contain rounded-lg" src={movie.imgSrc} alt={movie.movieName} />
                                            <div className="absolute bottom-0 left-0 w-full bg-black/70 text-white p-1 text-xs">
                                                <p>{movie.movieName}</p>
                                                <p>
                                                    {movie.genre} · {runtime(movie.runtime)}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </section>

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
