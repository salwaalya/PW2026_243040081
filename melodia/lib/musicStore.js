
const dataAwal = [
  {
    id: 1,
    judul: 'Until I Found You',
    artis: 'Stephen Sanchez',
    album: 'Easy On My Eyes',
    genre: 'Pop',
    mood: 'Romantic',
    tahun: 2022,
    cover: 'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/7a/0b/7c/7a0b7c4d-5e1e-9e2a-8b0b-4c1f5e8e5e5e/cover.jpg/400x400bb.jpg',
  },
  {
    id: 2,
    judul: 'Those Eyes',
    artis: 'New West',
    album: 'Those Eyes',
    genre: 'Indie',
    mood: 'Dreamy',
    tahun: 2019,
    cover: '',
  },
  {
    id: 3,
    judul: 'Golden Hour',
    artis: 'JVKE',
    album: 'this is what ____ feels like',
    genre: 'Pop',
    mood: 'Happy',
    tahun: 2022,
    cover: '',
  },
];

if (!globalThis.melodiaMusicStore) {
  globalThis.melodiaMusicStore = [...dataAwal];
}

export function getSemuaMusik() {
  return globalThis.melodiaMusicStore;
}

export function setSemuaMusik(dataBaru) {
  globalThis.melodiaMusicStore = dataBaru;
}
