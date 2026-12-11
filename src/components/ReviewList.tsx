import type { Review } from "../types";
import type { SubmitEvent } from "react";
import { useState } from "react";

type Props = {
    reviews: Review[];
    rating: number | null;
    addReview: (review: Review) => void;
};

export default function ReviewList({ reviews, rating, addReview }: Props) {
    const [userName, setUserName] = useState("");
    const [userRating, setUserRating] = useState("5");
    const [userMsg, setUserMsg] = useState("");
    function revRating(num: number): string {
        const starF = "★",
            starN = "☆";
        return `${starF.repeat(num) + starN.repeat(5 - num)}`;
    }

    function submitComment(evt: SubmitEvent<HTMLFormElement>) {
        //화면 갱신 동작 금지
        evt.preventDefault();
        evt.stopPropagation();
        const newReview: Review = {
            idNum: Date.now(),
            movieId: reviews[0].movieId,
            id: userName,
            comment: userMsg,
            rating: Number(userRating),
        };
        addReview(newReview);
        setUserName("");
        setUserRating("5");
        setUserMsg("");
        // console.log(userName, userRating, userMsg);
    }

    return (
        <div>
            <div className="flex">
                <p className="text-xl">관객 리뷰</p>
                {rating !== null && <p className="text-amber-500 ml-1 text-xs translate-y-1.5">평균 {rating} / 5</p>}
            </div>

            {reviews.length === 0 ? (
                <p>등록된 리뷰가 없습니다.</p>
            ) : (
                <div className="flex flex-wrap gap-3 pb-3 mt-2 text-xs">
                    {reviews.map((review) => (
                        <div className="cursor-pointer rounded-xl bg-slate-800/60 border border-slate-700 py-2 pl-2" key={review.idNum}>
                            <p className="text-amber-500">{revRating(review.rating)}</p>
                            <p className="min-w-25 max-w-50 truncate">{review.comment}</p>
                            <p className="text-gray-500">{review.id}</p>
                        </div>
                    ))}
                </div>
            )}
            <div className="mt-2 rounded-2xl bg-slate-800/60 border border-slate-700">
                <form onSubmit={submitComment}>
                    <div className="p-2 text-xs">
                        <div className="flex-wrap">
                            <input
                                type="text"
                                placeholder="닉네임"
                                className=" bg-gray-900 py-2 pl-2 rounded-xl"
                                required
                                value={userName}
                                onChange={(evt) => {
                                    setUserName(evt.target.value);
                                }}
                            />
                            <select className="bg-gray-900 py-2 pl-2 ml-2 rounded-xl" value={userRating} onChange={(evt) => setUserRating(evt.target.value)}>
                                <option value="5">별점 5점</option>
                                <option value="4">별점 4점</option>
                                <option value="3">별점 3점</option>
                                <option value="2">별점 2점</option>
                                <option value="1">별점 1점</option>
                            </select>
                        </div>
                        <textarea
                            placeholder="리뷰 내용을 입력하세요"
                            className="rounded-xl bg-gray-900 py-2 pl-2 w-full mt-2"
                            value={userMsg}
                            onChange={(evt) => setUserMsg(evt.target.value)}></textarea>
                        <div className="mt-2">
                            <button type="submit" className="w-20 h-7 border-amber-500 bg-amber-500 rounded-xl font-bold text-black">
                                리뷰등록
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
