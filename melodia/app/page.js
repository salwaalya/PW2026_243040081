
const albums = [
  {
    title: 'Midnight Memories',
    artist: 'The Dreamers',
    color: 'from-[#D9B7C7] to-[#8F637E]',
    label: 'MIDNIGHT',
  },
  {
    title: 'Golden Hour',
    artist: 'Sofia Rose',
    color: 'from-[#E8C9A7] to-[#B77C72]',
    label: 'GOLDEN',
  },
  {
    title: 'Softly',
    artist: 'Luna Belle',
    color: 'from-[#D6C7E9] to-[#9B87B9]',
    label: 'SOFTLY',
  },
  {
    title: 'Blue Skies',
    artist: 'Oliver June',
    color: 'from-[#B8D4DF] to-[#728DA6]',
    label: 'BLUE',
  },
];

const moods = ['Dreamy', 'Happy', 'Romantic', 'Chill'];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FBF8F7] text-[#393039] md:flex">
      <aside className="border-b border-[#EEE4E7] bg-white px-7 py-6 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <h1 className="text-3xl font-bold tracking-tight text-[#D47791]">
          melod ia
        </h1>
        <p className="mt-1 text-xs tracking-[0.2em] text-[#A58D97]">
          MUSIC FOR EVERY MOMENT
        </p>

        <nav className="mt-10 space-y-3 text-sm">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#B6A6AD]">
            Menu
          </p>
          <a href="/" className="block rounded-xl bg-[#F9E9ED] px-4 py-3 font-semibold text-[#C66F88]">
            ♡ Listen Now
          </a>
          <a href="/discover" className="block rounded-xl px-4 py-3 text-[#786C73] hover:bg-[#FBF1F3]">
            ◇ Discover
          </a>
          <a href="/library" className="block rounded-xl px-4 py-3 text-[#786C73] hover:bg-[#FBF1F3]">
            ♧ My Library
          </a>
        </nav>

        <div className="mt-10 hidden md:block">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B6A6AD]">
            Your Space
          </p>
          <p className="mt-4 text-sm text-[#786C73]">
            Your favorite sounds, all in one place.
          </p>
        </div>
      </aside>

      <section className="min-w-0 flex-1 px-6 py-8 md:px-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#A58D97]">Friday, your music day</p>
            <h2 className="mt-1 text-2xl font-bold">
              Good afternoon ♡
            </h2>
          </div>
          <div className="rounded-full border border-[#EEE4E7] bg-white px-5 py-3 text-sm text-[#9A8991]">
            Search your favorite music...
          </div>
        </header>

        <div className="relative mt-9 overflow-hidden rounded-[28px] bg-gradient-to-r from-[#EED5DD] via-[#E7C8D3] to-[#D6C6DB] p-8 md:p-12">
          <div className="relative z-10 max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#936A7B]">
              YOUR DAILY SOUNDTRACK
            </p>
            <h3 className="mt-4 text-4xl font-bold leading-tight text-[#493743] md:text-5xl">
              Find the music that feels like you.
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#755C6B]">
              Discover new sounds, explore your mood, and
              collect the songs you love.
            </p>
            <a href="/discover" className="mt-7 inline-block rounded-full bg-[#493743] px-6 py-3 text-sm font-semibold text-white hover:bg-[#68495C]">
              Explore Music →
            </a>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-16 h-72 w-72 rounded-full border-[35px] border-white/20" />
          <div className="pointer-events-none absolute -bottom-28 right-20 h-64 w-64 rounded-full bg-white/20 blur-2xl" />
        </div>

        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C18A9B]">
                Curated for you
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                Made for your mood
              </h3>
            </div>
            <span className="text-sm text-[#C17890]">See all →</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
            {moods.map((mood, index) => (
              <div key={mood} className="rounded-2xl border border-[#F0E6E8] bg-white p-5 shadow-sm">
                <span className="text-2xl">
                  {['☁', '☀', '♡', '☾'][index]}
                </span>
                <h4 className="mt-4 font-semibold">{mood}</h4>
                <p className="mt-1 text-xs text-[#A58D97]">
                  Explore the feeling
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-11">
          <p className="text-xs font-bold uppercase tracking-widest text-[#C18A9B]">
            Handpicked collection
          </p>
          <h3 className="mt-2 text-2xl font-bold">
            Albums you may love
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
            {albums.map((album) => (
              <article key={album.title} className="group">
                <div className={`flex aspect-square items-end overflow-hidden rounded-2xl bg-gradient-to-br ${album.color} p-5 shadow-sm transition duration-300 group-hover:-translate-y-1`}>
                  <span className="text-sm font-bold tracking-[0.2em] text-white/90">
                    {album.label}
                  </span>
                </div>
                <h4 className="mt-3 font-semibold">{album.title}</h4>
                <p className="mt-1 text-sm text-[#A58D97]">
                  {album.artist}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-14 border-t border-[#EEE4E7] py-6 text-center text-xs text-[#AD9CA4]">
          MELODIA · Discover Your Sound ♡
        </footer>
      </section>
    </main>
  );
}
