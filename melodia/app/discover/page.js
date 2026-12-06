
export default async function DiscoverPage() {
  const response = await fetch(
    'https://itunes.apple.com/search?term=pop&entity=song&limit=12',
    {
      cache: 'force-cache',
    }
  );

  if (!response.ok) {
    throw new Error('Gagal mengambil data musik dari iTunes API.');
  }

  const data = await response.json();
  const songs = data.results || [];

  return (
    <main className="min-h-screen bg-[#FBF8F7] px-6 py-8 text-[#393039] md:px-12">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C18A9B]">
          EXPLORE YOUR SOUND
        </p>

        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          Discover Music ♡
        </h1>

        <p className="mt-3 text-sm text-[#A58D97]">
          Find something new to fall in love with.
        </p>
      </div>

      <section className="mt-9">
        <h2 className="text-xl font-bold">Popular Songs</h2>

        {songs.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-sm text-[#A58D97]">
            Belum ada musik yang ditemukan.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {songs.map((song) => (
              <article
                key={song.trackId}
                className="rounded-2xl border border-[#F0E6E8] bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={song.artworkUrl100?.replace(
                    '100x100',
                    '400x400'
                  )}
                  alt={song.trackName || 'Music cover'}
                  className="aspect-square w-full rounded-xl object-cover"
                />

                <h3 className="mt-3 line-clamp-1 font-semibold">
                  {song.trackName}
                </h3>

                <p className="mt-1 line-clamp-1 text-sm text-[#A58D97]">
                  {song.artistName}
                </p>

                <p className="mt-2 text-xs text-[#C18A9B]">
                  {song.primaryGenreName || 'Music'}
                </p>

                {song.previewUrl && (
                  <a
                    href={song.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-xs font-semibold text-[#C17890] hover:underline"
                  >
                    Listen Preview ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-14 border-t border-[#EEE4E7] py-6 text-center text-xs text-[#AD9CA4]">
        MELODIA · Discover Your Sound ♡
      </footer>
    </main>
  );
}
