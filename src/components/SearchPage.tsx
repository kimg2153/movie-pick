import { useState } from "react";
import { GENRES } from "../types";
import { runtime } from "./RecommendedMovies";
import type { Movie, Review, ViewModeUnion } from "../types";
type Props = {
    movieData: Movie[];
    reviewData: Review[];
    setMovie: (movie: Movie) => void;
    setViewMode: (value: ViewModeUnion) => void;
    setFavorites: (value: Record<number, boolean>) => void;
    favorites: Record<number, boolean>;
};
export default function SearchPage({ movieData, reviewData, setMovie, setViewMode, setFavorites, favorites }: Props) {
    const [query, setQuery] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("전체");
    const [searchText, setSearchText] = useState("");
    const movieFilter = movieData.filter((movie) => {
        if (selectedGenre === "전체") return [];
        if (selectedGenre !== "") return movie.genre === selectedGenre;
        return movie.movieName.includes(query.trim());
    });

    function reviwRatingVal(rData: Review[]) {
        const reviews: any = {};
        for (const entry of rData) {
            const key = `review_${entry.movieId}`;

            if (reviews[key] === undefined) {
                reviews[key] = { total: 0, count: 0, avg: 0 };
            }

            reviews[key].total += entry.rating;
            reviews[key].count += 1;
            reviews[key].avg = reviews[key].total / reviews[key].count;
        }
        return reviews;
    }
    const review = reviwRatingVal(reviewData);
    return (
        <div>
            <div className="flex items-center">
                <div>
                    <form
                        className="flex"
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
                <div className="flex flex-wrap ml-1 text-[10px] gap-1">
                    {["전체", ...GENRES].map((item) => {
                        return (
                            <button
                                type="button"
                                key={item}
                                className={`rounded-2xl border w-15 h-10 text-center leading-10 cursor-pointer transition-all duration-200 ${
                                    selectedGenre === item ? "bg-blue-600 border-blue-400" : "bg-gray-800 border-transparent"
                                }`}
                                onClick={(evt) => {
                                    evt.preventDefault();
                                    setSelectedGenre(item);
                                    setSearchText("");
                                    setQuery("");
                                }}>
                                {item}
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="flex flex-wrap gap-3 pb-3 mt-5 text-xs">
                {movieFilter.length === 0 ? (
                    <p className="text-gray-400">검색 결과가 없습니다.</p>
                ) : (
                    movieFilter.map((movie) => (
                        <div key={movie.movieId}>
                            <button
                                type="button"
                                onClick={(evt) => {
                                    evt.stopPropagation();
                                    if ((evt.target as HTMLElement).tagName !== "IMG") return;
                                    setViewMode("detail");
                                    setMovie(movie);
                                }}>
                                <div className="relative w-40 h-60 overflow-hidden text-left">
                                    <img className="object-contain rounded-lg cursor-pointer" src={movie.imgSrc} alt={movie.movieName} />
                                    <div className="absolute bottom-0 left-0 w-full h-20 bg-black/70 text-white p-1 text-xs">
                                        <div className="ml-1 mt-1">
                                            <p>{movie.movieName}</p>
                                            <p>
                                                {movie.genre} · {runtime(movie.runtime)}
                                            </p>
                                            <div className="flex justify-between">
                                                <p className="text-amber-500">★ {review[`review_${movie.movieId}`].avg}</p>
                                                <div
                                                    className="cursor-pointer ml-5"
                                                    onClick={() => {
                                                        setFavorites({
                                                            ...favorites,
                                                            [movie.movieId]: !favorites[movie.movieId],
                                                        });
                                                    }}>
                                                    <p className="ml-auto w-5">{favorites[movie.movieId] ? "♥️" : "🤍"}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
