import { useState } from "react";
import Header from "./components/Header";

function App() {
    const [count, setCount] = useState(0);

    return (
        <>
            <Header />
            <main className="border-0 min-h-screen bg-linear-to-b from-[#0b1024] via-[#070b18] to-[#050811] text-white">
                <div className="w-40">
                    <img className="object-contain" src="./img/im01.png" />
                </div>
            </main>
            <footer></footer>
        </>
    );
}

export default App;
