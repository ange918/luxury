import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BLOG_POSTS from '@/data/blog';

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header />
      
      <main className="bg-luxury-cream min-h-screen">
        <article>
          <div className="relative h-[50vh]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="max-w-4xl mx-auto text-white">
                <span className="inline-block bg-luxury-gold px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  {post.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{post.title}</h1>
                <div className="flex items-center text-sm">
                  <span>{post.author}</span>
                  <span className="mx-3">•</span>
                  <span>{new Date(post.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            <div className="mt-12 flex flex-wrap gap-4 justify-between items-center">
              <Link
                href="/blog"
                className="inline-flex items-center text-luxury-navy hover:text-luxury-gold transition-colors font-semibold"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                Retour au blog
              </Link>

              <Link
                href="/#yachts"
                className="bg-luxury-gold hover:bg-opacity-90 text-white px-6 py-3 rounded-md font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Découvrir nos yachts
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
