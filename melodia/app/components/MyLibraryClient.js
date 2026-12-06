'use client';

import { useEffect, useState } from 'react';

const formAwal = {
  judul: '',
  artis: '',
  album: '',
  genre: 'Pop',
  mood: 'Dreamy',
  tahun: new Date().getFullYear(),
  cover: '',
};

export default function MyLibraryClient() {
  const [musik, setMusik] = useState([]);
  const [form, setForm] = useState(formAwal);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pesan, setPesan] = useState('');

  async function muatMusik() {
    try {
      setLoading(true);
      const response = await fetch('/api/music');
      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || 'Gagal mengambil musik');
      }

      setMusik(hasil.data);
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatMusik();
  }, []);

  function ubahForm(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function simpanMusik(event) {
    event.preventDefault();
    setPesan('');

    try {
      const response = await fetch(
        editId ? `/api/music/${editId}` : '/api/music',
        {
          method: editId ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            tahun: Number(form.tahun),
          }),
        }
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || 'Gagal menyimpan musik');
      }

      setPesan(hasil.message);
      setForm(formAwal);
      setEditId(null);
      await muatMusik();
    } catch (error) {
      setPesan(error.message);
    }
  }

  function mulaiEdit(lagu) {
    setEditId(lagu.id);
    setForm({
      judul: lagu.judul,
      artis: lagu.artis,
      album: lagu.album,
      genre: lagu.genre,
      mood: lagu.mood,
      tahun: lagu.tahun,
      cover: lagu.cover || '',
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function hapusMusik(id) {
    if (!window.confirm('Yakin ingin menghapus lagu ini?')) return;

    try {
      const response = await fetch(`/api/music/${id}`, {
        method: 'DELETE',
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || 'Gagal menghapus musik');
      }

      setPesan(hasil.message);
      await muatMusik();
    } catch (error) {
      setPesan(error.message);
    }
  }

  function batalEdit() {
    setEditId(null);
    setForm(formAwal);
    setPesan('');
  }

  return (
    <main className="min-h-screen bg-[#FBF8F7] px-6 py-8 text-[#393039] md:px-12">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C18A9B]">
          YOUR PERSONAL SPACE
        </p>

        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          My Library ♡
        </h1>

        <p className="mt-3 text-sm text-[#A58D97]">
          Keep all your favorite sounds in one place.
        </p>
      </div>

      <section className="mt-8 rounded-3xl border border-[#F0E6E8] bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">
          {editId ? 'Edit Your Music' : 'Add New Music'}
        </h2>

        <form onSubmit={simpanMusik} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input
            name="judul"
            value={form.judul}
            onChange={ubahForm}
            placeholder="Judul lagu"
            required
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none focus:border-[#D47791]"
          />

          <input
            name="artis"
            value={form.artis}
            onChange={ubahForm}
            placeholder="Nama artis"
            required
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none focus:border-[#D47791]"
          />

          <input
            name="album"
            value={form.album}
            onChange={ubahForm}
            placeholder="Nama album"
            required
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none focus:border-[#D47791]"
          />

          <select
            name="genre"
            value={form.genre}
            onChange={ubahForm}
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none"
          >
            {['Pop', 'R&B', 'Indie', 'Jazz', 'Rock', 'Classical', 'Other'].map((genre) => (
              <option key={genre}>{genre}</option>
            ))}
          </select>

          <select
            name="mood"
            value={form.mood}
            onChange={ubahForm}
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none"
          >
            {['Dreamy', 'Happy', 'Romantic', 'Chill', 'Energetic', 'Midnight'].map((mood) => (
              <option key={mood}>{mood}</option>
            ))}
          </select>

          <input
            type="number"
            name="tahun"
            value={form.tahun}
            onChange={ubahForm}
            placeholder="Tahun rilis"
            required
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none"
          />

          <input
            name="cover"
            value={form.cover}
            onChange={ubahForm}
            placeholder="URL cover album (opsional)"
            className="rounded-xl border border-[#EEE4E7] p-3 text-sm outline-none sm:col-span-2"
          />

          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button
              type="submit"
              className="rounded-full bg-[#D47791] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BE657F]"
            >
              {editId ? 'Save Changes' : 'Add to Library'}
            </button>

            {editId && (
              <button
                type="button"
                onClick={batalEdit}
                className="rounded-full border border-[#EEE4E7] px-6 py-3 text-sm font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {pesan && (
          <p className="mt-4 rounded-xl bg-[#F9E9ED] p-3 text-sm text-[#A34F6B]">
            {pesan}
          </p>
        )}
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Your Collection</h2>
          <span className="text-sm text-[#C17890]">
            {musik.length} Songs
          </span>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-[#A58D97]">
            Loading your collection...
          </p>
        ) : musik.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-6 text-sm text-[#A58D97]">
            Belum ada musik dalam koleksimu.
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {musik.map((lagu) => (
              <article
                key={lagu.id}
                className="rounded-2xl border border-[#F0E6E8] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  {lagu.cover ? (
                    <img
                      src={lagu.cover}
                      alt={lagu.judul}
                      className="h-20 w-20 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#F6E4EA] text-3xl text-[#C17890]">
                      ♫
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold">{lagu.judul}</h3>
                    <p className="mt-1 truncate text-sm text-[#A58D97]">
                      {lagu.artis}
                    </p>
                    <p className="mt-2 text-xs text-[#C17890]">
                      {lagu.genre} · {lagu.mood}
                    </p>
                    <p className="mt-1 text-xs text-[#A58D97]">
                      {lagu.tahun}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex gap-3 border-t border-[#F0E6E8] pt-4">
                  <button
                    onClick={() => mulaiEdit(lagu)}
                    className="text-sm font-semibold text-[#C17890] hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => hapusMusik(lagu.id)}
                    className="text-sm font-semibold text-[#A85E70] hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
