import type { ViewModeUnion } from "../types";

type Props = {
    setViewMode: (value: ViewModeUnion) => void;
    viewMode: ViewModeUnion;
    favorites: Record<number, boolean>;
};

export default function HeaderNav({ setViewMode, viewMode, favorites }: Props) {
    return (
        <header className="border-0 border-slate-800 bg-slate-950 text-white items-center flex px-10 py-2 ">
            <div>
                <p className="text-2xl font-semibold tracking-widest text-amber-300">MOVIE PICK</p>
            </div>
            <nav className="flex gap-4 ml-auto text-[14px]">
                <button
                    className={`border-black rounded-2xl bg-amber-500 text-black font-bold w-10 h-5 text-center leading-5 cursor-pointer disabled:opacity-50 ${viewMode === "list" ? "pointer-events-none" : ""}`}
                    disabled={viewMode === "list" ? true : false}
                    onClick={() => {
                        setViewMode("list");
                    }}>
                    목록
                </button>
                <p className="">찜 ({Object.values(favorites).filter((value) => value === true).length})</p>
            </nav>
        </header>
    );
}
