import type { CastMember } from "../types";

type Props = {
    casting: CastMember[];
};

export default function CastList({ casting }: Props) {
    return (
        <div>
            <p className="text-xl">출연진</p>
            {casting.length === 0 ? (
                <p>등록된 출연진 정보가 없습니다.</p>
            ) : (
                <div className="flex flex-wrap gap-3 pb-3 mt-2">
                    {casting.map((member) => (
                        <div className="cursor-pointer w-25 shrink-0 rounded-xl bg-slate-800/60 border border-slate-700 py-2 text-center" key={member.id}>
                            <p className="text-sm font-bold text-white truncate">{member.actorName}</p>
                            <p className="mt-1 text-xs text-slate-400 truncate">{member.roleName}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
