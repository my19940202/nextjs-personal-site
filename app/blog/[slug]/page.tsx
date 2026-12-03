import Link from 'next/link';
import { notFound } from 'next/navigation';
import ThemeToggle from '@/components/personal/ThemeToggle';
import BlogMarkdown from '@/components/personal/BlogMarkdown';
import { getPost, getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() { return getPosts().map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMetadata(`${post.title}｜渣渣奚 xibobo`, post.summary, `/blog/${post.slug}`);
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  return <main className="ps-page min-h-screen px-5 py-8 sm:px-8"><article className="mx-auto max-w-3xl">
    <header className="mb-12 flex items-center justify-between"><Link href="/blog" className="underline underline-offset-4">← 博客</Link><ThemeToggle /></header>
    <div className="ps-text-muted mb-4 flex gap-3 text-sm"><time dateTime={post.date}>{post.date}</time><span>{post.category}</span></div>
    <h1 className="ps-text-title text-3xl font-bold leading-tight sm:text-4xl">{post.title}</h1><p className="ps-text-body my-6 text-lg leading-relaxed">{post.summary}</p>
    <BlogMarkdown content={post.content} />
    <footer className="ps-card mt-14"><Link href="/blog" className="underline underline-offset-4">返回博客文章列表 →</Link></footer>
  </article></main>;
}
