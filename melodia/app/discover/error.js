
'use client';

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FBF8F7] px-6">
      <div className="text-center">
        <p className="text-4xl text-[#C17890]">♫</p>

        <h2 className="mt-4 text-2xl font-bold text-[#393039]">
          Oops! Something went wrong.
        </h2>

        <p className="mt-3 text-sm text-[#A58D97]">
          We couldn't load the music. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-full bg-[#D47791] px-6 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
