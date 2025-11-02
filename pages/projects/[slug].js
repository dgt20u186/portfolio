import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemote } from 'next-mdx-remote';

export default function Project({ source, meta }) {
  return (
    <main style={{padding:20}}>
      <h1>{meta.title}</h1>
      <p>{meta.date}</p>
      <MDXRemote {...source} />
    </main>
  );
}

export async function getStaticPaths() {
  const dir = path.join(process.cwd(), 'data/projects');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const paths = files.map(f => ({ params: { slug: f.replace('.mdx','') } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), 'data/projects', `${params.slug}.mdx`);
  const source = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(source);
  const mdxSource = await serialize(content);
  return { props: { source: mdxSource, meta: data } };
}
