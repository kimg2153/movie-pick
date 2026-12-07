import type { Movie } from "../types";
import type { CastMember } from "../types";
import type { Review } from "../types";

export const movies: Movie[] = [
    { movieId: 1, movieName: "파묘", price: 8000, genre: "horror", ageRating: "19+", showStatus: "ended" },
    { movieId: 2, movieName: "기생충", price: 8000, genre: "mystery", ageRating: "19+", showStatus: "ended" },
    { movieId: 3, movieName: "업", price: 8000, genre: "adventure", ageRating: "all", showStatus: "ended" },
    { movieId: 4, movieName: "핸섬가이즈", price: 8000, genre: "action", ageRating: "19+", showStatus: "ended" },
];

// // 출연진 정보
export const castMember: CastMember[] = [
    { id: 1, movieId: 1, actorName: "최민식", roleName: "김상덕" },
    { id: 2, movieId: 1, actorName: "김고은", roleName: "이화림" },
];

// // 관람객 리뷰 정보
export const review: Review[] = [
    { id: 1, movieId: 1, comment: "13", rating: 5 },
    { id: 2, movieId: 1, comment: "13", rating: 5 },
];
