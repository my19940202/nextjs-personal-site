import fs from 'node:fs';
import path from 'node:path';

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  cover?: string;
  content: string;
};

const directory = path.join(process.cwd(), 'content/blog');

export function getPosts(): BlogPost[] {
  return fs.readdirSync(directory)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_') && file !== 'README.md')
    .map((file) => {
      const source = fs.readFileSync(path.join(directory, file), 'utf8');
      const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
      if (!match) throw new Error(`Missing frontmatter in ${file}`);
      const fields: Record<string, string> = {};
      const fieldPattern = /^(\w+):\s*"(.*)"\s*$/gm;
      let field: RegExpExecArray | null;
      while ((field = fieldPattern.exec(match[1])) !== null) fields[field[1]] = field[2];
      const { title, date, category, summary, cover } = fields;
      if (!title || !date || !category || !summary) throw new Error(`Incomplete blog frontmatter in ${file}`);
      return { slug: file.replace(/\.md$/, ''), title, date, category, summary, ...(cover ? { cover } : {}), content: match[2].trim() };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}
