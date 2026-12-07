export default function HeaderNav() {
    return (
        <header className="border-0 border-slate-800 bg-slate-950 text-white items-center flex px-10 py-2 ">
            <div>
                <p className="text-2xl font-semibold tracking-widest text-amber-300">MOVIE PICK</p>
            </div>
            <nav className="flex gap-4 ml-auto text-[12px]">
                <p className="">소개</p>
                <p className="">출현진</p>
                <p className="">리뷰</p>
            </nav>
        </header>
    );
}
