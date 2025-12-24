import { posts } from '@/data/posts'
import Link from 'next/link'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export default async function BlogDetail({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <main className="min-h-[50vh] flex flex-col items-center justify-center text-center px-6">
        <p className="text-lg font-medium text-red-500 mb-4">
          Artikel tidak ditemukan
        </p>
        <Link
          href="/blog"
          className="text-pink-700 hover:text-pink-800 hover:underline"
        >
          ← Kembali ke Blog
        </Link>
      </main>
    )
  }

  return (
    <main className="px-6 py-20 space-y-20">

     
      <section className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-white/80 backdrop-blur-md shadow-xl p-10 md:p-14 text-center">

          <span className="inline-block mb-5 text-xs font-semibold bg-pink-50 text-pink-700 px-4 py-1 rounded-full">
            🎧 Musik & Mood
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-gray-900">
            {post.title}
          </h1>

          <p className="text-sm text-gray-600">
            Ditulis oleh <span className="font-medium text-gray-800">{post.author}</span> • {post.date}
          </p>

        </div>
      </section>

      
<section className="max-w-3xl mx-auto">
  <article className="rounded-3xl bg-white/80 backdrop-blur-md shadow-md p-8 md:p-12">
    <div className="prose prose-gray max-w-none">
      <p>{post.content}</p>
    </div>
  </article>
</section>


      
      <section className="max-w-4xl mx-auto flex justify-between items-center text-sm">
  <Link
    href="/blog"
    className="px-4 py-2 rounded-lg bg-white/70 backdrop-blur-sm text-pink-700 font-medium hover:bg-white transition"
  >
    ← Semua Artikel
  </Link>

  <span className="text-white/80 font-medium">
    
  </span>
</section>

    </main>
  )
}
