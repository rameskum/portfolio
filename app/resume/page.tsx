import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/content';
import { resumeText } from '@/lib/resume';

export default function ResumePage() {
  const blocks = resumeText();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-14 pb-12">
        <header className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-sm font-medium tracking-tight hover:text-primary transition-colors">
            ← Back
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <a href={site.resumePath} download="Ramesh-Kumar-Resume.pdf">
              Download PDF
            </a>
          </Button>
        </header>

        <main>
          <div className="max-w-3xl">
            {blocks.map((block, i) => {
              switch (block.type) {
                case 'h1':
                  return <h1 key={i} className="text-3xl font-bold">{block.text}</h1>;
                case 'h2':
                  return <h2 key={i} className="mt-8 mb-3 text-xl font-semibold">{block.text}</h2>;
                case 'h3':
                  return <h3 key={i} className="mt-5 text-base font-semibold">{block.text}</h3>;
                case 'list':
                  return (
                    <ul key={i} className="mt-2 list-disc pl-5 space-y-1.5 text-sm">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                case 'p':
                  return (
                    <p key={i} className="mt-2 text-sm text-muted-foreground">
                      {block.label && <strong className="text-foreground">{block.label} </strong>}
                      {block.text}
                    </p>
                  );
              }
            })}
          </div>

          {/* Phones and tablets do not show an embedded PDF properly, so the
              viewer is for desktop widths. Lazy, so a hidden one is not fetched. */}
          <section className="mt-12 hidden min-[1100px]:block">
            <h2 className="text-xl font-semibold mb-3">PDF version</h2>
            <div className="border border-border bg-card rounded-sm overflow-hidden">
              <iframe
                src={site.resumePath}
                className="w-full h-[calc(100vh-12rem)] min-h-[800px]"
                title="Resume PDF"
                loading="lazy"
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
