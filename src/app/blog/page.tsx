import Link from 'next/link'
import { posts } from '@/data/posts'

export default function BlogPage() {
  return (
    <main className="space-y-24 px-6 py-20">

      
      <section className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-white/80 backdrop-blur-md shadow-xl p-10 md:p-14 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">
            Artikel Musik & Mood
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
            Kumpulan tulisan ringan tentang musik, suasana hati,
            dan kebiasaan mendengarkan lagu yang sering menemani
            aktivitas sehari-hari.
          </p>
        </div>
      </section>

      
      <section className="max-w-3xl mx-auto">
        <div className="rounded-2xl bg-white/70 backdrop-blur-sm p-6 text-center shadow-sm">
          <p className="text-sm text-pink-700 font-medium mb-2">
            📖 Catatan
          </p>
          <p className="text-gray-700 leading-relaxed">
            Setiap artikel ditulis secara singkat dan reflektif.
            Tidak ada pembahasan teknis yang berat, hanya cerita
            ringan yang dekat dengan keseharian.
          </p>
        </div>
      </section>

     
      <section className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-3xl bg-white/80 backdrop-blur-md shadow-md p-8 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="inline-block text-xs font-semibold bg-pink-50 text-pink-700 px-3 py-1 rounded-full mb-4">
              🎵 Musik
            </span>

            <h2 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-pink-700 transition">
              {post.title}
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              {post.author} • {post.date}
            </p>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {post.excerpt}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 font-semibold text-pink-700 hover:text-pink-800"
            >
              Baca artikel
              <span className="transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          </article>
        ))}
      </section>

    </main>
  )
}
