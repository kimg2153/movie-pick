import type { AgeRating, Movie, ShowStatus, ViewModeUnion } from "../types";

type Props = {
    movie: Movie;
    rating: number;
    reviewCount: number;
    setFavorites: (value: Record<number, boolean>) => void;
    favorites: Record<number, boolean>;
    setViewMode: (value: ViewModeUnion) => void;
    viewMode: ViewModeUnion;
};

export default function MovieInfo({ movie, rating, reviewCount, setFavorites, favorites, setViewMode, viewMode }: Props) {
    function ageRating(ageRating: AgeRating): string {
        switch (ageRating) {
            case "전체":
                return "bg-green-500";
            case "12세":
                return "bg-blue-500";
            case "15세":
                return "bg-amber-500";
            case "19세":
                return "bg-red-500";
        }
    }

    function showStatus(showStatus: ShowStatus): string {
        switch (showStatus) {
            case "개봉예정":
                return "bg-amber-500";
            case "상영중":
                return "bg-green-500";
            case "재개봉":
                return "bg-blue-500";
            case "상영종료":
                return "bg-red-500";
        }
    }
    function runtime(runtime: number): string {
        const hour = Math.floor(runtime / 60);
        const min = Math.floor(runtime % 60);
        return `${hour}시간 ${min}분`;
    }

    return (
        <div className="flex text-xl items-end">
            <div className="w-40">
                <button
                    className="mb-2 border bg-slate-800/60 border-slate-700 text-xs w-20 h-8 rounded-xl cursor-pointer"
                    onClick={(evt) => {
                        evt.stopPropagation();
                        evt.preventDefault();
                        setViewMode("list");
                    }}>
                    ←목록으로
                </button>
                <img className="object-contain rounded-2xl border bg-black border-black" src={movie.imgSrc} />
            </div>
            <div className="ml-5">
                <div className="flex gap-2 text-xs font-bold">
                    <p className={`border rounded-2xl w-10 text-center ${ageRating(movie.ageRating)}`}>{movie.ageRating}</p>
                    <p className={`border rounded-2xl w-15 text-center ${showStatus(movie.showStatus)}`}>{movie.showStatus}</p>
                </div>
                <p className="text-2xl mt-2">{movie.movieName}</p>
                <p className="text-xs">
                    {movie.openDate} · {movie.genre} · {runtime(movie.runtime)}
                </p>
                <p className="text-xs text-gray-400">감독 {movie.director}</p>
                <div className="flex items-center gap-2 ">
                    <p className="text-xl text-amber-300">★ {rating}</p>
                    <p className="text-xs translate-y-0.5">/ 5 (리뷰 {reviewCount}개)</p>
                </div>

                <button
                    className={`border border-red-500 rounded-xl w-20 h-8 mt-2 text-xs ${favorites[movie.movieId] ? "bg-red-500 text-white" : "bg-white text-red-500 cursor-pointer"}`}
                    onClick={(evt) => {
                        evt.preventDefault();
                        evt.stopPropagation();
                        setFavorites({
                            ...favorites,
                            [movie.movieId]: !favorites[movie.movieId],
                        });
                    }}>
                    {favorites[movie.movieId] ? "🤍찜 해제" : "♥️찜 하기"}
                </button>
            </div>
        </div>
    );
}
