import type { MetadataRoute } from 'next';
import { services, cases } from '@/config/content';
import { getPosts } from '@/lib/blog';
import { origin } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap {
 return [{url:origin+'/'},{url:origin+'/blog'},...getPosts().map(post=>({url:`${origin}/blog/${post.slug}`})),...services.map(s=>({url:`${origin}/services/${s.slug}`,...(s.updated?{lastModified:s.updated}:{})})),...cases.map(p=>({url:`${origin}/projects/${p.slug}`}))];
}
