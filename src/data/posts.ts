export type Post = {
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
}

export const posts: Post[] = [
  {
    slug: 'musik-dan-mood',
    title: 'Bagaimana Musik Mempengaruhi Mood Kita?',
    excerpt:
      'Musik sering jadi teman sehari-hari. Tapi, seberapa besar sih pengaruhnya ke mood?',
    content:
      'Musik memiliki kemampuan untuk memengaruhi emosi dan suasana hati seseorang. Lagu dengan tempo cepat cenderung meningkatkan energi dan semangat, sementara musik dengan tempo lambat dapat membantu tubuh dan pikiran menjadi lebih rileks. Karena itu, banyak orang menggunakan musik sebagai alat untuk mengatur mood, baik saat belajar, bekerja, maupun beristirahat.',
    author: 'Citra',
    date: '2025-12-18',
  },
  {
    slug: 'musik-untuk-fokus',
    title: 'Musik yang Cocok untuk Fokus dan Konsentrasi',
    excerpt:
      'Belajar atau kerja sambil dengerin musik? Ini jenis musik yang paling cocok.',
    content:
      'Musik instrumental, lo-fi, atau ambient sering digunakan untuk meningkatkan fokus. Jenis musik ini minim lirik sehingga tidak terlalu mengganggu konsentrasi. Banyak mahasiswa dan pekerja memilih playlist ini agar tetap produktif tanpa merasa bosan saat menjalani aktivitas yang membutuhkan fokus tinggi.',
    author: 'Citra',
    date: '2025-12-19',
  },
  {
    slug: 'musik-dan-aktivitas',
    title: 'Peran Musik dalam Aktivitas Sehari-hari',
    excerpt:
      'Dari bangun tidur sampai tidur lagi, musik selalu hadir menemani aktivitas.',
    content:
      'Musik sering menjadi bagian dari rutinitas harian, seperti saat berolahraga, berkendara, atau bersantai di rumah. Beat yang cepat dapat meningkatkan motivasi saat olahraga, sementara musik santai membantu menciptakan suasana tenang setelah hari yang melelahkan. Tanpa disadari, musik membantu membentuk ritme aktivitas sehari-hari.',
    author: 'Citra',
    date: '2025-12-20',
  },
]
