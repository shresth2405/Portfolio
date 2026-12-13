import { blogs } from '@/utils/blogData';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) return {};
  return { title: blog.title, description: `Blog post: ${blog.title}` };
}

export default async function BlogPage({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) notFound();

  const renderContent = (raw) => {
    const lines = raw.trim().split('\n');
    const elements = [];
    let i = 0;

    const parseLine = (line) => {
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
      return parts.map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={j} className="text-zinc-100 font-semibold">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={j}
              className="bg-white/[0.06] text-[#D4AF37] px-1.5 py-0.5 rounded text-sm font-mono"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          return (
            <a
              key={j}
              href={linkMatch[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4AF37] underline underline-offset-4 hover:text-zinc-100 transition-colors"
            >
              {linkMatch[1]}
            </a>
          );
        }
        return part;
      });
    };

    while (i < lines.length) {
      const line = lines[i];
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={i} className="font-display text-2xl md:text-3xl font-semibold text-zinc-100 mb-4 mt-8">
            {line.slice(2)}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={i} className="font-display text-xl md:text-2xl font-semibold text-[#D4AF37] mb-2 mt-6">
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={i} className="ml-5 list-disc text-zinc-300">
            {parseLine(line.slice(2))}
          </li>
        );
      } else if (/^\d+\. /.test(line)) {
        elements.push(
          <li key={i} className="ml-5 list-decimal text-zinc-300">
            {parseLine(line.replace(/^\d+\. /, ''))}
          </li>
        );
      } else if (line.trim() === '') {
        elements.push(<div key={i} className="h-3" />);
      } else {
        elements.push(
          <p key={i} className="mb-3 text-zinc-300 leading-relaxed">
            {parseLine(line)}
          </p>
        );
      }
      i++;
    }
    return elements;
  };

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-300 font-genesix px-6 py-12 md:px-16">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-10 text-xs text-zinc-500 font-ethnocentric">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">
            ← Back to Batcomputer
          </Link>
          <span aria-hidden="true">/</span>
          <span>Dispatches</span>
        </div>

        <header className="border-b border-white/[0.08] pb-8 mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>{blog.date}</span>
            {blog.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-2">
                <span aria-hidden="true">·</span>
                <span>{tag}</span>
              </span>
            ))}
          </div>
          <h1 className="font-ethnocentric text-2xl md:text-4xl text-zinc-100 tracking-tight text-balance">
            {blog.title}
          </h1>
        </header>

        <article className="text-base leading-relaxed space-y-1">
          {renderContent(blog.content)}
        </article>

        <footer className="mt-16 pt-8 border-t border-white/[0.08] text-zinc-500 text-xs flex items-center justify-between">
          <span>Shresth Maheshwari</span>
          <Link href="/" className="hover:text-[#D4AF37] transition-colors font-ethnocentric">
            Return to Terminal
          </Link>
        </footer>
      </div>
    </div>
  );
}
