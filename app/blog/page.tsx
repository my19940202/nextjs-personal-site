import Link from 'next/link';
import Image from 'next/image';
import { getPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import ThemeToggle from '@/components/personal/ThemeToggle';

export const metadata = pageMetadata('博客｜渣渣奚 xibobo', '记录案例交付、产品调研、线下活动观察与技术实践。', '/blog');

export default function BlogIndex() {
  const posts = getPosts();
  return <main className="ps-page min-h-screen px-5 py-8 sm:px-8"><div className="mx-auto max-w-3xl">
    <header className="mb-12 flex items-center justify-between"><Link href="/" className="underline underline-offset-4">渣渣奚 xibobo</Link><ThemeToggle /></header>
    <h1 className="ps-text-title text-4xl font-bold">博客</h1><p className="ps-text-body my-5 leading-relaxed">案例总结、产品调研、活动观察与技术实践。</p>
    {posts.length ? <div className="mt-10 space-y-5">{posts.map((post) => <article key={post.slug} className="ps-card ps-card-hover">{post.cover && <Link href={`/blog/${post.slug}`} aria-label={`阅读：${post.title}`} className="mb-5 block overflow-hidden rounded-lg"><Image src={post.cover} alt="" width={1672} height={941} className="aspect-video w-full object-cover transition duration-300 hover:scale-[1.02]" /></Link>}<div className="ps-text-muted mb-3 flex flex-wrap gap-3 text-sm"><time dateTime={post.date}>{post.date}</time><span>{post.category}</span></div><h2 className="ps-text-title text-xl font-semibold"><Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link></h2><p className="ps-text-body mt-3 leading-relaxed">{post.summary}</p></article>)}</div> : <div className="ps-card mt-10"><h2 className="ps-text-title text-lg font-semibold">还没有发布文章</h2><p className="ps-text-body mt-2 leading-relaxed">新文章会从经过审核的 Markdown 发布。写作格式见网站仓库的 content/blog/_template.md。</p></div>}
  </div></main>;
}
