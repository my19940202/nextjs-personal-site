import type { ReactNode } from 'react';
import Image from 'next/image';

function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith('`')) return <code key={index} className="rounded bg-zinc-100 px-1 py-0.5 text-sm dark:bg-white/10">{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={index} href={link[2]} className="underline underline-offset-4" rel={link[2].startsWith('http') ? 'noreferrer' : undefined}>{link[1]}</a>;
    return part;
  });
}

export default function BlogMarkdown({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let code: string[] = [];
  let inCode = false;
  const flushParagraph = () => { if (paragraph.length) { blocks.push(<p key={`p-${blocks.length}`}>{inline(paragraph.join(' '))}</p>); paragraph = []; } };
  const flushList = () => { if (list.length) { blocks.push(<ul key={`ul-${blocks.length}`}>{list.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>); list = []; } };
  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushParagraph(); flushList();
      if (inCode) { blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>); code = []; }
      inCode = !inCode; continue;
    }
    if (inCode) { code.push(line); continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const item = line.match(/^\s*[-*]\s+(.+)$/);
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (heading || item || image || !line.trim()) { flushParagraph(); flushList(); }
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      blocks.push(level === 1 ? <h2 key={`h-${blocks.length}`}>{inline(text)}</h2> : level === 2 ? <h3 key={`h-${blocks.length}`}>{inline(text)}</h3> : <h4 key={`h-${blocks.length}`}>{inline(text)}</h4>);
    } else if (item) list.push(item[1]);
    else if (image) blocks.push(<figure key={`image-${blocks.length}`} className="my-8"><Image src={image[2]} alt={image[1]} width={1400} height={900} className="h-auto w-full rounded-xl"/><figcaption className="ps-text-muted mt-2 text-center text-sm">{image[1]}</figcaption></figure>);
    else if (line.trim()) paragraph.push(line.trim());
  }
  flushParagraph(); flushList();
  if (inCode && code.length) blocks.push(<pre key={`code-${blocks.length}`}><code>{code.join('\n')}</code></pre>);
  return <div className="blog-prose">{blocks}</div>;
}
