
import { NextResponse } from 'next/server';
import {
  getSemuaMusik,
  setSemuaMusik,
} from '@/lib/musicStore';

// GET: Menampilkan seluruh koleksi musik
export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Berhasil mengambil koleksi musik',
    data: getSemuaMusik(),
  });
}

// POST: Menambahkan musik baru
export async function POST(request) {
  try {
    const body = await request.json();

    const {
      judul,
      artis,
      album,
      genre,
      mood,
      tahun,
      cover,
    } = body;

    if (
      !judul?.trim() ||
      !artis?.trim() ||
      !album?.trim() ||
      !genre?.trim() ||
      !mood?.trim() ||
      !Number.isInteger(tahun) ||
      tahun < 1900 ||
      tahun > new Date().getFullYear()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Data musik tidak valid atau belum lengkap',
        },
        { status: 400 }
      );
    }

    const daftarMusik = getSemuaMusik();

    const musikBaru = {
      id: daftarMusik.length
        ? Math.max(...daftarMusik.map((musik) => musik.id)) + 1
        : 1,
      judul: judul.trim(),
      artis: artis.trim(),
      album: album.trim(),
      genre: genre.trim(),
      mood: mood.trim(),
      tahun,
      cover: typeof cover === 'string' ? cover.trim() : '',
    };

    setSemuaMusik([...daftarMusik, musikBaru]);

    return NextResponse.json(
      {
        success: true,
        message: 'Musik berhasil ditambahkan',
        data: musikBaru,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Format data JSON tidak valid',
      },
      { status: 400 }
    );
  }
}
