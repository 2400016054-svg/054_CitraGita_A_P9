import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="space-y-24 px-6">

      
<section className="min-h-[60vh] flex items-center justify-center px-4">
  <div className="max-w-4xl w-full rounded-3xl bg-white/80 backdrop-blur-md p-10 shadow-xl">
    
    <span className="text-pink-700 font-semibold mb-3 block">
      🎧 MoodTunes
    </span>

    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-gray-900">
      Musik bukan hanya sekadar hiburan,  
      tapi bagian dari keseharian kita
    </h1>

    <p className="text-gray-700 text-lg max-w-2xl mb-8">
      Dari menemani belajar, meningkatkan fokus, sampai
      ngerubah suasana hati kita. Musik selalu hadir di berbagai
      momen hidup. Blog ini membahas musik dari sudut pandang
      yang santai dan dekat dengan aktivitas sehari-hari.
    </p>

    <div className="flex gap-4">
      <Link
        href="/blog"
        className="px-6 py-3 rounded-lg bg-white/60 text-pink-800 font-semibold shadow-lg hover:bg-white transition"
      >
        Baca Artikel
      </Link>

      <Link
        href="/about"
        className="px-6 py-3 rounded-lg bg-white/60 text-pink-800 font-semibold shadow-lg hover:bg-white transition"
      >
        Tentang Blog
      </Link>
    </div>

  </div>
</section>


      
      <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        <div className="max-w-4xl w-full rounded-3xl bg-white/80 backdrop-blur-md p-10 shadow-xl">
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            🎵 Mood
          </h3>
          <p className="text-gray-700">
            Musik bisa mengubah suasana hati, membuat kita lebih
            tenang, bahagia, atau bersemangat.
          </p>
        </div>

        <div className="max-w-4xl w-full rounded-3xl bg-white/80 backdrop-blur-md p-10 shadow-xl">
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            🧠 Fokus
          </h3>
          <p className="text-gray-700">
            Banyak orang menggunakan musik sebagai teman belajar
            agar tetap fokus dan tidak mudah bosan.
          </p>
        </div>

        <div className="max-w-4xl w-full rounded-3xl bg-white/80 backdrop-blur-md p-10 shadow-xl">
          <h3 className="font-bold text-lg mb-2 text-gray-900">
            🏃 Aktivitas
          </h3>
          <p className="text-gray-700">
            Saat olahraga, bekerja, atau santai, musik sering
            menjadi pemicu semangat dan ritme aktivitas.
          </p>
        </div>
      </section>

      
      <section className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-900">
          Cerita musik yang dekat dengan kehidupan
        </h2>
        <p className="text-gray-800 mb-6">
          Artikel di blog ini ditulis secara ringan dan reflektif,
          cocok dibaca kapan saja tanpa perlu mikir berat.
        </p>
        <Link
          href="/blog"
          className="px-6 py-3 rounded-lg bg-white/60 text-pink-800 font-semibold shadow-lg hover:bg-white transition"
        >
          Lihat Semua Artikel
        </Link>
      </section>

    </main>
  )
}