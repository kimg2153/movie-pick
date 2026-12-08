import type { Movie } from "../types";
import type { CastMember } from "../types";
import type { Review } from "../types";

export const movies: Movie[] = [
    {
        movieId: 1,
        movieName: "파묘",
        director: "장재현",
        genre: "공포",
        ageRating: "19세",
        showStatus: "상영종료",
        imgSrc: `./img/im01.png`,
        openDate: 2024,
        synopsis:
            "미국에 거주하는 부유한 집안에서 원인을 알 수 없는 기이한 병이 대물림되자 무당 화림과 봉길은 거액의 의뢰를 받는다. 조상의 묘에 문제가 있음을 알아낸 두 사람은 풍수사 상덕과 장의사 영근을 불러 묘를 옮기기로 한다. 그러나 불길한 기운이 감도는 묘를 파헤치면서 예상하지 못한 존재가 세상에 모습을 드러낸다. 네 사람은 점차 감당하기 어려운 초자연적 사건과 숨겨진 과거의 비밀을 마주하게 된다.",
        recommended: true,
        runtime: 134,
    },
    {
        movieId: 2,
        movieName: "기생충",
        director: "봉준호",
        genre: "스릴러",
        ageRating: "19세",
        showStatus: "상영종료",
        imgSrc: `./img/im02.jpg`,
        openDate: 2019,
        synopsis:
            "반지하에서 생활하며 어려운 생계를 이어가던 기택의 가족은 장남 기우가 친구의 소개로 부유한 박 사장 집안의 과외 교사로 일하게 되면서 새로운 기회를 얻는다. 기우를 시작으로 가족들은 서로의 관계를 숨긴 채 하나둘씩 박 사장 가족의 집에 취업한다. 안정적인 삶을 얻었다고 생각한 순간, 저택에 감춰진 예상치 못한 비밀이 드러난다. 서로 다른 계층의 두 가족은 걷잡을 수 없는 사건에 휘말리게 된다.",
        recommended: true,
        runtime: 131,
    },
    {
        movieId: 3,
        movieName: "업",
        director: "피트 닥터",
        genre: "애니메이션",
        ageRating: "전체",
        showStatus: "상영종료",
        imgSrc: `./img/im03.jpg`,
        openDate: 2009,
        synopsis:
            "평생 모험을 꿈꾸었던 78세 노인 칼은 세상을 떠난 아내 엘리와의 약속을 지키기 위해 수천 개의 풍선을 집에 매달고 남아메리카의 파라다이스 폭포로 떠난다. 그러나 우연히 집에 올라탄 어린 탐험가 러셀과 뜻밖의 동행을 시작하게 된다. 신비로운 자연 속에서 희귀한 새와 말하는 강아지를 만나고 여러 위험에 맞서면서, 칼은 과거의 추억에 머무르던 삶에서 벗어나 새로운 인연과 행복의 의미를 발견한다.",
        recommended: true,
        runtime: 96,
    },
    {
        movieId: 4,
        movieName: "핸섬가이즈",
        director: "남동협",
        genre: "코미디",
        ageRating: "19세",
        showStatus: "상영종료",
        imgSrc: `./img/im04.png`,
        openDate: 2024,
        synopsis:
            "평화로운 전원생활을 꿈꾸는 재필과 상구는 오랜 꿈을 이루기 위해 한적한 시골에 위치한 낡은 목조 주택으로 이사한다. 하지만 근처로 여행을 온 대학생들과 우연히 마주치면서 험상궂은 외모 때문에 위험한 인물로 오해받는다. 서로의 오해가 쌓이며 황당한 사고가 연이어 발생하고, 설상가상으로 집의 지하실에 봉인되어 있던 악령까지 깨어난다. 평범한 일상을 원했던 두 남자의 하루는 공포와 웃음이 뒤섞인 소동으로 변한다.",
        recommended: true,
        runtime: 101,
    },
];

// 출연진 정보
export const castMember: CastMember[] = [
    // 파묘
    { id: 1, movieId: 1, actorName: "최민식", roleName: "김상덕" },
    { id: 2, movieId: 1, actorName: "김고은", roleName: "이화림" },
    { id: 3, movieId: 1, actorName: "유해진", roleName: "고영근" },
    { id: 4, movieId: 1, actorName: "이도현", roleName: "윤봉길" },

    // 기생충
    { id: 5, movieId: 2, actorName: "송강호", roleName: "김기택" },
    { id: 6, movieId: 2, actorName: "이선균", roleName: "박동익" },
    { id: 7, movieId: 2, actorName: "조여정", roleName: "연교" },
    { id: 8, movieId: 2, actorName: "최우식", roleName: "김기우" },
    { id: 9, movieId: 2, actorName: "박소담", roleName: "김기정" },
    { id: 10, movieId: 2, actorName: "장혜진", roleName: "충숙" },
    { id: 11, movieId: 2, actorName: "이정은", roleName: "문광" },
    { id: 12, movieId: 2, actorName: "박명훈", roleName: "근세" },

    // 업 (영어 원판 목소리 출연진)
    { id: 13, movieId: 3, actorName: "에드워드 애스너", roleName: "칼 프레드릭슨" },
    { id: 14, movieId: 3, actorName: "조던 나가이", roleName: "러셀" },
    { id: 15, movieId: 3, actorName: "크리스토퍼 플러머", roleName: "찰스 먼츠" },
    { id: 16, movieId: 3, actorName: "밥 피터슨", roleName: "더그" },

    // 핸섬가이즈
    { id: 17, movieId: 4, actorName: "이성민", roleName: "재필" },
    { id: 18, movieId: 4, actorName: "이희준", roleName: "상구" },
    { id: 19, movieId: 4, actorName: "공승연", roleName: "미나" },
    { id: 20, movieId: 4, actorName: "박지환", roleName: "최 소장" },
    { id: 21, movieId: 4, actorName: "이규형", roleName: "남 순경" },
    { id: 22, movieId: 4, actorName: "우현", roleName: "김 신부" },
];

// // 관람객 리뷰 정보
// 관람객 리뷰 정보
export const review: Review[] = [
    // 파묘
    { idNum: 1, id: "개돌이", movieId: 1, comment: "한국적인 오컬트 분위기와 배우들의 연기가 정말 좋았다.", rating: 5 },
    { idNum: 2, id: "철수", movieId: 1, comment: "초반의 긴장감과 몰입도가 상당히 뛰어났다.", rating: 5 },
    { idNum: 3, id: "영화광", movieId: 1, comment: "소재는 신선했지만 후반부 전개가 조금 아쉬웠다.", rating: 3 },
    { idNum: 4, id: "김칸트", movieId: 1, comment: "최민식과 김고은의 연기만으로도 볼 가치가 있다.", rating: 4 },
    { idNum: 5, id: "공포매니아", movieId: 1, comment: "기대했던 것보다 무섭지 않고 전개가 다소 느렸다.", rating: 2 },

    // 기생충
    { idNum: 6, id: "영화사랑", movieId: 2, comment: "사회적 메시지와 영화적 재미를 모두 잡은 작품이다.", rating: 5 },
    { idNum: 7, id: "개돌이", movieId: 2, comment: "예상할 수 없는 전개와 결말이 인상적이었다.", rating: 5 },
    { idNum: 8, id: "봉봉이", movieId: 2, comment: "배우들의 연기와 감독의 섬세한 연출이 훌륭하다.", rating: 5 },
    { idNum: 9, id: "팝콘중독", movieId: 2, comment: "재미있었지만 보고 나니 마음이 너무 무거웠다.", rating: 4 },
    { idNum: 10, id: "철수", movieId: 2, comment: "작품성은 좋지만 개인적으로 취향에 맞지 않았다.", rating: 3 },

    // 업
    { idNum: 11, id: "감성토끼", movieId: 3, comment: "영화 초반부터 눈물이 나오는 감동적인 이야기였다.", rating: 5 },
    { idNum: 12, id: "픽사팬", movieId: 3, comment: "어린이와 어른 모두 즐길 수 있는 따뜻한 영화다.", rating: 5 },
    { idNum: 13, id: "하늘바라기", movieId: 3, comment: "아름다운 영상과 음악이 오랫동안 기억에 남는다.", rating: 5 },
    { idNum: 14, id: "김칸트", movieId: 3, comment: "감동과 모험이 적절하게 어우러진 작품이었다.", rating: 4 },
    { idNum: 15, id: "영화광", movieId: 3, comment: "초반에 비해 후반부 이야기가 조금 평범했다.", rating: 3 },

    // 핸섬가이즈
    { idNum: 16, id: "웃음부자", movieId: 4, comment: "아무 생각 없이 신나게 웃을 수 있는 영화였다.", rating: 5 },
    { idNum: 17, id: "개돌이", movieId: 4, comment: "이성민과 이희준의 코믹한 호흡이 정말 좋았다.", rating: 5 },
    { idNum: 18, id: "팝콘중독", movieId: 4, comment: "공포와 코미디의 조합이 생각보다 재미있었다.", rating: 4 },
    { idNum: 19, id: "주말극장", movieId: 4, comment: "가볍게 즐기기 좋지만 이야기는 조금 산만했다.", rating: 3 },
    { idNum: 20, id: "철수", movieId: 4, comment: "과장된 개그가 많아서 개인적으로는 아쉬웠다.", rating: 2 },
];
