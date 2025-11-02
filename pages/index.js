import Link from 'next/link';
import fs from 'fs';
import path from 'path';

export default function Home({projects}) {
  return (
    <main style={{padding:20}}>
      <h1>Portfolio</h1>
      <ul>
        {projects.map(p=>(
          <li key={p.slug}><Link href={'/projects/'+p.slug}><a>{p.title}</a></Link></li>
        ))}
      </ul>
    </main>
  );
}

export async function getStaticProps(){
  const dir = path.join(process.cwd(), 'data/projects');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  const projects = files.map(f=>{
    const slug = f.replace('.mdx','');
    const raw = fs.readFileSync(path.join(dir,f),'utf8');
    const matter = require('gray-matter')(raw);
    return { slug, title: matter.data.title || slug };
  });
  return { props: { projects } };
}
