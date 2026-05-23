    import { Head, Link, usePage } from '@inertiajs/react';
    import { dashboard, login, register } from '@/routes';

    // Tambahkan interface untuk tipe data anime agar lebih rapi
    interface Anime {
        mal_id: number;
        title: string;
        images: { jpg: { large_image_url: string } };
        genres: { name: string }[];
        synopsis: string;
    }

    export default function Welcome() {
        // Tangkap props 'trendingAnime' dari controller
        const { auth, trendingAnime } = usePage<{ auth: any, trendingAnime: Anime[] }>().props;

        return (
            <>
                <Head title="project ngawur" />

                {/* 1. BACKGROUND ENVIRONMENT FULL SCREEN */}
                <div
                    className="relative w-full h-screen font-sans text-white bg-cover bg-center bg-no-repeat selection:bg-white/30 overflow-hidden"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2560&auto=format&fit=crop')" }}
                >
                    {/* Base Glass Overlay Full Screen */}
                    <div className="absolute inset-0 bg-[#121217]/60 backdrop-blur-[40px] z-0" />

                    {/* 2. FLOATING SIDEBAR (Kiri - Melayang Bebas) */}
                    <aside className="fixed left-8 top-1/2 -translate-y-1/2 w-[72px] py-8 bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2.5rem] flex flex-col items-center gap-7 shadow-2xl z-50">
                        {/* Logo / Home Active */}
                        <div className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg shadow-white/10 mb-2 cursor-pointer transition hover:scale-110">
                            <span className="font-black text-xl tracking-tighter">N</span>
                        </div>

                        {/* Nav Icons */}
                        <button className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white shadow-sm border border-white/10 transition hover:bg-white/20 active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                        </button>
                        <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </button>
                        <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        </button>
                        <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </button>

                        {/* Settings Bottom */}
                        <div className="mt-12">
                            <button className="w-11 h-11 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition active:scale-95">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </button>
                        </div>
                    </aside>

                    {/* 3. FLOATING TOP NAVBAR (Atas - Melayang Bebas) */}
                    <header className="fixed top-8 left-[136px] right-8 h-16 bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-full flex items-center justify-between px-6 z-50 shadow-2xl">

                        {/* Search Pill */}
                        <div className="relative w-80">
                            <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            <input
                                type="text"
                                placeholder="Search anime..."
                                className="w-full bg-black/20 border border-white/5 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:bg-black/40 focus:border-white/20 transition-all placeholder-gray-500 text-white shadow-inner"
                            />
                        </div>

                        {/* Category Tabs */}
                        <div className="hidden lg:flex items-center gap-1 bg-black/20 p-1 rounded-full border border-white/5 shadow-inner">
                            <button className="px-5 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold shadow-sm border border-white/10">TV Series</button>
                            <button className="px-5 py-1.5 rounded-full text-gray-400 hover:text-white text-sm font-medium transition">Movies</button>
                            <button className="px-5 py-1.5 rounded-full text-gray-400 hover:text-white text-sm font-medium transition">OVAs</button>
                            <button className="px-5 py-1.5 rounded-full text-gray-400 hover:text-white text-sm font-medium transition">Seasons</button>
                        </div>

                        {/* Auth / Profile */}
                        <div className="flex items-center gap-3">
                            <button className="w-10 h-10 rounded-full bg-black/20 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition relative active:scale-95">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-[#1a1a24]" />
                            </button>

                            {auth?.user ? (
                                <Link href={dashboard()} className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-full pl-2 pr-4 py-1.5 hover:bg-white/10 transition">
                                    <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs font-bold text-black shadow-sm">
                                        {auth.user.name.charAt(0)}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-white leading-none">{auth.user.name}</span>
                                        <span className="text-[10px] text-gray-400">Premium</span>
                                    </div>
                                </Link>
                            ) : (
                                <div className="flex gap-2.5">
                                    <Link href={login()} className="text-sm font-medium text-gray-300 hover:text-white px-3 py-2 transition">Login</Link>
                                    <Link href={register()} className="text-sm font-bold bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition shadow-lg shadow-white/10 active:scale-95">Sign Up</Link>
                                </div>
                            )}
                        </div>
                    </header>

                    {/* 4. MAIN CONTENT (Ultra-Wide, Padded untuk menghindari elemen floating) */}
                    <main className="relative z-10 w-full h-screen overflow-y-auto pl-[136px] pr-8 pt-[120px] pb-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

                        {/* Hero Banner (Mega Size layaknya versi Ultra-Wide) */}
                        <div className="w-full h-[480px] rounded-[2.5rem] bg-black/40 overflow-hidden relative border border-white/10 shadow-2xl flex flex-col justify-end p-12 group transition hover:border-white/20">

                            {/* Dummy Poster Background */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/60 to-transparent z-10" />
                            <div className="absolute inset-0 z-0 bg-[#1e1f25]">
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-transparent animate-pulse" />
                            </div>

                            {/* Content */}
                            <div className="relative z-20 max-w-3xl space-y-5">

                                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
                                    Frieren: Beyond Journey's End
                                </h1>

                                <div className="flex gap-2.5 mb-2">
                                    <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300 backdrop-blur-sm">Action</span>
                                    <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300 backdrop-blur-sm">Fantasy</span>
                                    <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300 backdrop-blur-sm">Adventure</span>
                                </div>

                                <p className="text-sm md:text-base text-gray-400 font-medium leading-relaxed max-w-2xl">
                                    Setelah mengalahkan Raja Iblis, party pahlawan berpisah. Frieren, seorang elf penyihir, menyadari betapa singkatnya umur manusia dan memulai perjalanan baru untuk memahami mereka.
                                </p>

                                <div className="flex items-center gap-5 pt-5">
                                    <button className="bg-white text-black font-bold text-sm px-10 py-4 rounded-full flex items-center gap-2 hover:bg-gray-200 transition transform active:scale-95 shadow-xl shadow-white/10">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                        Watch Now
                                    </button>
                                    <button className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white font-bold text-sm px-7 py-4 rounded-full flex items-center gap-2 transition active:scale-95">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                        Download
                                    </button>
                                    <button className="w-14 h-14 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition active:scale-95">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
                                    </button>
                                </div>
                            </div>

                            {/* Banner Nav controls */}
                            <div className="absolute bottom-10 right-12 flex gap-2.5 z-20">
                                <button className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition active:scale-95">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <button className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition active:scale-95">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6 mt-10">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-xl font-black text-white tracking-wide">You might like</h3>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                                {trendingAnime && trendingAnime.length > 0 ? (
                                    trendingAnime.map((anime) => (
                                        <div key={anime.mal_id} className="relative aspect-[10/14] rounded-[2rem] bg-white/5 border border-white/10 overflow-hidden group cursor-pointer shadow-lg shadow-black/20 transition hover:border-white/20 hover:-translate-y-1">

                                            <div className="absolute inset-0 z-0">
                                                <img
                                                    src={anime.images.jpg.large_image_url}
                                                    alt={anime.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/40 to-transparent z-10" />

                                            <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col z-20">
                                                {/* <span className="px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-[9px] font-bold text-gray-300 w-max mb-2.5">
                                                    {anime.genres[0]?.name || 'Anime'}
                                                </span> */}
                                                <h4 className="font-bold text-white text-sm mb-1.5 line-clamp-1">{anime.title}</h4>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-400">Gagal memuat data anime atau sedang kosong.</p>
                                )}
                            </div>
                        </div>
                    </main>
                </div>
            </>
        );
    }