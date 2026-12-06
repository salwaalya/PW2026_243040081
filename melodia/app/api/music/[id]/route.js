
import { NextResponse } from 'next/server';
import {
  getSemuaMusik,
  setSemuaMusik,
} from '@/lib/musicStore';

// PATCH: Mengubah data musik
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const idMusik = Number(id);

    if (!Number.isInteger(idMusik) || idMusik <= 0) {
      return NextResponse.json(
        { success: false, message: 'ID musik tidak valid' },
        { status: 400 }
      );
    }

    const daftarMusik = getSemuaMusik();
    const musikLama = daftarMusik.find(
      (musik) => musik.id === idMusik
    );

    if (!musikLama) {
      return NextResponse.json(
        { success: false, message: 'Musik tidak ditemukan' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const fieldDiizinkan = [
      'judul',
      'artis',
      'album',
      'genre',
      'mood',
      'tahun',
      'cover',
    ];

    const fieldDikirim = Object.keys(body);

    if (
      fieldDikirim.length === 0 ||
      fieldDikirim.some((field) => !fieldDiizinkan.includes(field))
    ) {
      return NextResponse.json(
        { success: false, message: 'Data perubahan tidak valid' },
        { status: 400 }
      );
    }

    const hasil = { ...musikLama };

    for (const field of fieldDikirim) {
      const nilai = body[field];

      if (field === 'tahun') {
        if (
          !Number.isInteger(nilai) ||
          nilai < 1900 ||
          nilai > new Date().getFullYear()
        ) {
          return NextResponse.json(
            { success: false, message: 'Tahun musik tidak valid' },
            { status: 400 }
          );
        }
        hasil.tahun = nilai;
      } else if (field === 'cover') {
        if (typeof nilai !== 'string') {
          return NextResponse.json(
            { success: false, message: 'Cover harus berupa teks' },
            { status: 400 }
          );
        }
        hasil.cover = nilai.trim();
      } else {
        if (typeof nilai !== 'string' || !nilai.trim()) {
          return NextResponse.json(
            { success: false, message: `${field} tidak boleh kosong` },
            { status: 400 }
          );
        }
        hasil[field] = nilai.trim();
      }
    }

    const daftarBaru = daftarMusik.map((musik) =>
      musik.id === idMusik ? hasil : musik
    );

    setSemuaMusik(daftarBaru);

    return NextResponse.json({
      success: true,
      message: 'Musik berhasil diperbarui',
      data: hasil,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Format JSON tidak valid' },
      { status: 400 }
    );
  }
}

// DELETE: Menghapus musik
export async function DELETE(request, { params }) {
  const { id } = await params;
  const idMusik = Number(id);

  if (!Number.isInteger(idMusik) || idMusik <= 0) {
    return NextResponse.json(
      { success: false, message: 'ID musik tidak valid' },
      { status: 400 }
    );
  }

  const daftarMusik = getSemuaMusik();
  const musikAda = daftarMusik.some(
    (musik) => musik.id === idMusik
  );

  if (!musikAda) {
    return NextResponse.json(
      { success: false, message: 'Musik tidak ditemukan' },
      { status: 404 }
    );
  }

  setSemuaMusik(
    daftarMusik.filter((musik) => musik.id !== idMusik)
  );

  return NextResponse.json({
    success: true,
    message: 'Musik berhasil dihapus',
  });
}
    