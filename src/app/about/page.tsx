export default function AboutPage() {
  return (
    <main className="space-y-24 px-6 py-16">

      
<section className="max-w-4xl mx-auto">
  <div className="bg-white/60 rounded-2xl shadow p-10 text-center">
    <h1 className="text-4xl font-extrabold mb-6">
      Tentang MoodTunes
    </h1>
    <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
      MoodTunes adalah blog sederhana yang membahas hubungan
      antara musik, suasana hati, dan aktivitas sehari-hari.
      Blog ini tidak dibuat untuk membahas musik secara teknis,
      melainkan dari sudut pandang pengalaman yang dekat dengan
      kehidupan mahasiswa dan anak muda.
    </p>
  </div>
</section>


<section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
  <div className="bg-white/60 rounded-2xl shadow p-8">
    <h2 className="text-2xl font-bold mb-4">
      Kenapa blog ini dibuat?
    </h2>
    <p className="text-gray-700 leading-relaxed">
      Banyak orang mendengarkan musik hampir di setiap aktivitas,
      mulai dari belajar, bekerja, hingga bersantai. Dari kebiasaan
      sederhana tersebut, muncul ketertarikan untuk membahas bagaimana
      musik sering memengaruhi mood, fokus, dan produktivitas,
      tanpa harus masuk ke teori yang rumit.
    </p>
  </div>

  <div className="bg-white/60 rounded-2xl shadow p-8">
    <h2 className="text-2xl font-bold mb-4">
      Apa yang dibahas di sini?
    </h2>
    <p className="text-gray-700 leading-relaxed">
      Artikel di MoodTunes berisi tulisan ringan seputar musik,
      playlist, dan kebiasaan mendengarkan lagu dalam aktivitas
      sehari-hari. Kontennya dirancang singkat dan reflektif,
      sehingga bisa dibaca kapan saja tanpa membutuhkan waktu lama.
    </p>
  </div>
</section>


      
      <section className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Teknologi yang Digunakan
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 rounded-xl bg-white/60 shadow">
            <p className="font-semibold">Next.js</p>
            <span className="text-sm text-gray-500">
              App Router
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white/60 shadow">
            <p className="font-semibold">React</p>
            <span className="text-sm text-gray-500">
              Component-based UI
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white/60 shadow">
            <p className="font-semibold">TypeScript</p>
            <span className="text-sm text-gray-500">
              Type safety
            </span>
          </div>

          <div className="p-6 rounded-xl bg-white/60 shadow">
            <p className="font-semibold">Tailwind CSS</p>
            <span className="text-sm text-gray-500">
              Utility-first styling
            </span>
          </div>
        </div>
      </section>

    
      <section className="max-w-3xl mx-auto text-center text-sm text-gray-500">
        Blog ini dikembangkan sebagai bagian dari praktikum
        Teknologi Web dan bertujuan untuk memahami konsep
        pengembangan aplikasi web modern menggunakan Next.js.
      </section>

    </main>
  )
}