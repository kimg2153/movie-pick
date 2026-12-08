import type { Movie } from "../types";

type Props = {
    movies: Movie[];
    onSelect: (movie: Movie) => void;
};

export default function RecommendedMovies({ movies, onSelect }: Props) {
    function runtime(runtime: number): string {
        // 시간
        const hour = Math.floor(runtime / 60);
        const min = Math.floor(runtime % 60);

        return `${hour}시간 ${min}분`;
    }

    return (
        <div>
            <p>함께 보면 좋은 영화</p>
            <div className="flex flex-wrap gap-3 pb-3 mt-2 text-xs">
                {movies.map((movie) => (
                    <div key={movie.movieId}>
                        <button type="button" onClick={() => onSelect(movie)}>
                            <div className="relative w-40 h-20 overflow-hidden text-left cursor-pointer">
                                <img className="object-contain rounded-lg" src={movie.imgSrc} alt="" />
                                <div className="absolute bottom-0 left-0 w-full bg-black/70 text-white p-1 text-xs">
                                    <p>{movie.movieName}</p>
                                    <p>
                                        {movie.genre} · {runtime(movie.runtime)}
                                    </p>
                                </div>
                            </div>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
