import type { Review } from "../types";

type Props = {
    reviews: Review[];
    rating: number | null;
};

export default function ReviewList({ reviews, rating }: Props) {
    function revRating(num: number): string {
        const starF = "★",
            starN = "☆";
        return `${starF.repeat(num) + starN.repeat(5 - num)}`;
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
        </div>
    );
}
