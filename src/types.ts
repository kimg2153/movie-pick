///types.ts 파일을 생성하고 영화 소개 페이지에 필요한 타입을 정의하세요.

/// Union 타입 (3개)  Genre/영화 장르   AgeRating/영화 관람 등급 ShowStatus/영화 상영 상태
export const GENRES = ["액션", "모험", "코미디", "드라마", "스릴러", "공포", "미스터리", "범죄", "공상과학(SF)", "판타지", "애니메이션"] as const;

export type Genre = (typeof GENRES)[number];
// export type Genre = "액션" | "모험" | "코미디" | "드라마" | "스릴러" | "공포" | "미스터리" | "범죄" | "공상과학(SF)" | "판타지" | "애니메이션";
export type AgeRating = "전체" | "12세" | "15세" | "19세";
export type ShowStatus = "개봉예정" | "상영중" | "재개봉" | "상영종료";

export type LoadStatusUnion = "loading" | "success" | "error";
export type ViewModeUnion = "list" | "detail";
export type ReviewInput = [string];

// 객체 타입 (3개)  Movie/영화 정보  CastMember/출연진 정보   Review/관람객 리뷰 정보

// 영화 정보
export type Movie = {
    movieId: number;
    movieName: string;
    director: string;
    genre: Genre;
    ageRating: AgeRating;
    showStatus: ShowStatus;
    imgSrc: string;
    openDate: number;
    synopsis: string;
    recommended: boolean;
    runtime: number;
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
    idNum: number;
    id: string;
    movieId: number;
    comment: string;
    rating: number;
};
