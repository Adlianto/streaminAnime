import React, { useState, useEffect } from 'react';

// NOTE UNTUK PRODUCTION (LARAVEL): 
// Silakan UNCOMMENT baris import di bawah ini saat menyalin ke project Laravel asli Anda:
// import { Head, Link, usePage } from '@inertiajs/react';

const Head = ({ title }: { title: string }) => {
    useEffect(() => {
        document.title = title;
    }, [title]);
    return null;
};

const Link = ({ href, children, className, ...props }: any) => {
    return (
        <a href={href} className={className} {...props}>
            {children}
        </a>
    );
};

const usePage = () => {
    return {
        props: {
            auth: null,
            trendingAnime: [],
            recommendAnime: []
        }
    };
};

interface Anime {
    mal_id: number;
    title: string;
    images: { 
        jpg: { 
            large_image_url: string; 
        } 
    };
    genres: { name: string }[];
    synopsis: string;
}

// Fallback Terpisah untuk Banner Atas
const FALLBACK_BANNER: Anime[] = [
    {
        mal_id: 52991,
        title: "Frieren: Beyond Journey's End",
        images: { jpg: { large_image_url: "https://cdn.myanimelist.net/images/anime/1015/138075l.jpg" } },
        genres: [{ name: "Adventure" }, { name: "Drama" }, { name: "Fantasy" }],
        synopsis: "Setelah mengalahkan Raja Iblis bersama kelompok pahlawan, penyihir elf abadi Frieren memulai pengembaraan baru untuk lebih memahami esensi waktu."
    },
    {
        mal_id: 4181,
        title: "Clannad: After Story",
        images: { jpg: { large_image_url: "https://cdn.myanimelist.net/images/anime/13/24647l.jpg" } },
        genres: [{ name: "Drama" }, { name: "Romance" }],
        synopsis: "Kelanjutan kisah kehidupan Tomoya Okazaki dan Nagisa Furukawa setelah lulus sekolah menghadapi realita dewasa."
    }
];

// Fallback Terpisah untuk Rekomendasi Bawah (Biar tidak sama dengan banner)
const FALLBACK_RECOMMEND: Anime[] = [
    {
        mal_id: 21,
        title: "One Piece",
        images: { jpg: { large_image_url: "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg" } },
        genres: [{ name: "Action" }],
        synopsis: ""
    },
    {
        mal_id: 5114,
        title: "Fullmetal Alchemist: Brotherhood",
        images: { jpg: { large_image_url: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg" } },
        genres: [{ name: "Action" }],
        synopsis: ""
    },
    {
        mal_id: 30276,
        title: "One Punch Man",
        images: { jpg: { large_image_url: "https://cdn.myanimelist.net/images/anime/12/76049l.jpg" } },
        genres: [{ name: "Action" }],
        synopsis: ""
    }
];

export default function Welcome() {
    const pageProps = usePage().props as { auth?: any, trendingAnime?: Anime[], recommendAnime?: Anime[] };
    const auth = pageProps?.auth || null;
    
    // PEMISAHAN DATA DATA BANNER vs REKOMENDASI
    const bannerList = pageProps?.trendingAnime && pageProps.trendingAnime.length > 0 
        ? pageProps.trendingAnime 
        : FALLBACK_BANNER;

    const recommendList = pageProps?.recommendAnime && pageProps.recommendAnime.length > 0 
        ? pageProps.recommendAnime 
        : FALLBACK_RECOMMEND;

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            handleNextSlide();
        }, 5000); 
        return () => clearInterval(interval);
    }, [activeIndex, bannerList.length]);

    const handleNextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % bannerList.length);
    };

    const handlePrevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + bannerList.length) % bannerList.length);
    };

    return (
        <>
            <Head title="Project Anime" />

            <div className="relative w-full h-screen font-sans text-white bg-[#0a0a0f] selection:bg-white/30 overflow-hidden">
                
                {/* Ambient Background Light (Mengikuti slide banner aktif) */}
                <div 
                    className="absolute inset-0 z-0 opacity-10 pointer-events-none filter blur-[60px] transition-all duration-500"
                    style={{ 
                        backgroundImage: `url('${bannerList[activeIndex]?.images.jpg.large_image_url}')`,
                        backgroundPosition: 'center',
                        backgroundSize: 'cover'
                    }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-[#0a0a0f]/80 z-0 pointer-events-none" />

                {/* SIDEBAR */}
                <aside className="fixed left-8 top-1/2 -translate-y-1/2 w-[72px] py-8 bg-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-[2.5rem] flex flex-col items-center gap-7 z-50">
                    <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg mb-2 cursor-pointer">
                        <span className="font-black text-xl tracking-tighter">N</span>
                    </div>
                    <button className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                    </button>
                    <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>
                    <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                    </button>
                    <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </button>
                </aside>

                {/* NAVBAR TOP */}
                <header className="fixed top-8 left-[136px] right-8 h-16 bg-[#16161a]/30 backdrop-blur-xl border border-white/[0.08] rounded-full flex items-center justify-between px-6 z-50">
                    <div className="relative w-80">
                        <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search anime..."
                            className="w-full bg-black/30 border border-white/5 rounded-full py-2.5 pl-11 pr-4 text-sm text-white focus:outline-none"
                        />
                    </div>
                    <div className="hidden lg:flex items-center gap-1 bg-black/25 p-1 rounded-full border border-white/5">
                        <button className="px-5 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/10">TV Series</button>
                        <button className="px-5 py-1.5 rounded-full text-gray-400 hover:text-white text-sm font-medium">Movies</button>
                        <button className="px-5 py-1.5 rounded-full text-gray-400 hover:text-white text-sm font-medium">OVAs</button>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex gap-2.5">
                            <Link href="#" className="text-sm font-medium text-gray-300 hover:text-white px-3 py-2">Login</Link>
                            <Link href="#" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-full">Sign Up</Link>
                        </div>
                    </div>
                </header>

                {/* MAIN CONTAINER */}
                <main className="relative z-10 w-full h-full overflow-y-auto pl-[136px] pr-8 pt-[120px] pb-16 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                    {/* HERO BANNER CAROUSEL */}
                    <div className="w-full h-[460px] rounded-[2.5rem] bg-[#121217] overflow-hidden relative border border-white/[0.08] flex flex-col justify-end shadow-2xl">
                        <div 
                            className="absolute inset-0 flex transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {bannerList.map((anime) => (
                                <div key={anime.mal_id} className="relative w-full h-full flex-shrink-0 flex flex-col justify-end p-12">
                                    <div 
                                        className="absolute inset-0 z-0 bg-center bg-cover"
                                        style={{ backgroundImage: `url('${anime.images.jpg.large_image_url}')` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/60 via-transparent to-transparent z-10" />

                                    <div className="relative z-20 max-w-2xl space-y-4">
                                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                            {anime.title}
                                        </h1>
                                        <div className="flex flex-wrap gap-2">
                                            {anime.genres?.map((genre, idx) => (
                                                <span key={idx} className="px-3 py-1 rounded-full bg-black/40 border border-white/10 text-[10px] font-bold text-gray-200">
                                                    {genre.name}
                                                </span>
                                            ))}
                                        </div>
                                        <p className="text-xs md:text-sm text-gray-300 leading-relaxed line-clamp-2">
                                            {anime.synopsis || "No synopsis available."}
                                        </p>
                                        <div className="flex items-center gap-4 pt-2">
                                            <button className="bg-white text-black font-bold text-xs px-8 py-3.5 rounded-full flex items-center gap-2 hover:bg-gray-100 transition-all">
                                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                                Watch Now
                                            </button>
                                            <button className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/10 text-white font-bold text-xs px-6 py-3.5 rounded-full flex items-center gap-2 transition-all">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                                </svg>
                                                Watchlist
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination Indicators */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                            {bannerList.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveIndex(idx)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* GRID LIST - "YOU MIGHT LIKE" (FIX DATA INDEPENDEN & REKOMENDASI TERPISAH) */}
                    <div className="space-y-5 mt-12 relative z-20">
                        <div className="flex items-center justify-between px-2">
                            <div>
                                <h3 className="text-xl font-black text-white tracking-wide">You Might Like</h3>
                                <p className="text-[11px] text-gray-400">Handpicked top airing ONA recommendations for you</p>
                            </div>
                            <button className="text-[11px] font-bold text-gray-400 hover:text-white bg-white/5 border border-white/5 rounded-full px-3 py-1.5 transition-all">
                                See All
                            </button>
                        </div>

                        {/* Grid Card List menggunakan recommendList (bukan bannerList) */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                            {recommendList.map((anime) => (
                                <div 
                                    key={anime.mal_id} 
                                    className="relative desert-card aspect-[10/14] rounded-[1.8rem] overflow-hidden group cursor-pointer border border-white/[0.05] hover:border-white/20 transition-all duration-300"
                                >
                                    {/* Poster Gambar */}
                                    <div className="absolute inset-0 z-0">
                                        <img
                                            src={anime.images?.jpg?.large_image_url}
                                            alt={anime.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            loading="lazy"
                                        />
                                    </div>
                                    
                                    {/* Shadow Gradient Card Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/30 to-transparent z-10" />

                                    {/* Text Title Area */}
                                    <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col z-20">
                                        {anime.genres && anime.genres[0] && (
                                            <span className="px-2 py-0.5 rounded-full bg-black/50 border border-white/10 text-[8px] font-extrabold text-white w-max mb-1.5 uppercase">
                                                {anime.genres[0].name}
                                            </span>
                                        )}
                                        <h4 className="font-bold text-white text-xs leading-tight line-clamp-2">
                                            {anime.title}
                                        </h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}