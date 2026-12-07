///types.ts 파일을 생성하고 영화 소개 페이지에 필요한 타입을 정의하세요.

/// Union 타입 (3개)  Genre/영화 장르   AgeRating/영화 관람 등급 ShowStatus/영화 상영 상태
export type Genre = "action" | "adventure" | "drama" | "horror" | "mystery";
export type AgeRating = "all" | "12+" | "15+" | "19+";
export type ShowStatus = "coming_soon" | "now_showing" | "re_release" | "ended";

// 객체 타입 (3개)  Movie/영화 정보  CastMember/출연진 정보   Review/관람객 리뷰 정보

// 영화 정보
export type Movie = {
    movieId: number;
    movieName: string;
    price: number;
    genre: Genre;
    ageRating: AgeRating;
    showStatus: ShowStatus;
};

// 출연진 정보
export type CastMember = {
    id: number;
    movieId: number;
    actorName: string;
    roleName: string;
};

// 관람객 리뷰 정보
export type Review = {
    id: number;
    movieId: number;
    comment: string;
    rating: number;
};
