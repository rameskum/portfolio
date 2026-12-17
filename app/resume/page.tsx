import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/content';
import { resumeText, type ResumeBlock } from '@/lib/resume';

type Heading = Extract<ResumeBlock, { type: 'h1' | 'h2' | 'h3' }>;

// Grouped so a job's title line, dates and bullets sit in one section.
function sections(blocks: ResumeBlock[]) {
  const out: { heading?: Heading; body: ResumeBlock[] }[] = [];
  for (const block of blocks) {
    if (block.type === 'h2' || block.type === 'h3') out.push({ heading: block, body: [] });
    else if (out.length === 0) out.push({ body: [block] });
    else out[out.length - 1].body.push(block);
  }
  return out;
}

export default function ResumePage() {
  const blocks = resumeText();
  const title = blocks.find((block) => block.type === 'h1');
  const rest = blocks.filter((block) => block !== title);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-12 pt-14 pb-12">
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
          <h1 className="text-3xl font-bold mb-2">{title?.type === 'h1' ? title.text : 'Resume'}</h1>
          {sections(rest).map((section, i) => (
            <section key={i} className="mt-8">
              {section.heading &&
                (section.heading.type === 'h2' ? (
                  <h2 className="text-xl font-semibold mb-3">{section.heading.text}</h2>
                ) : (
                  <h3 className="text-base font-semibold">{section.heading.text}</h3>
                ))}
              {section.body.map((block, j) => {
                if (block.type === 'list') {
                  return (
                    <ul key={j} className="mt-2 list-disc pl-5 space-y-1.5 text-sm">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'p') {
                  return (
                    <p key={j} className="mt-2 text-sm text-muted-foreground">
                      {block.label && <strong className="text-foreground">{block.label} </strong>}
                      {block.text}
                    </p>
                  );
                }
                return null;
              })}
            </section>
          ))}

          <section className="mt-12">
            <h2 className="text-xl font-semibold mb-3">PDF version</h2>
            <div className="border border-border bg-card rounded-sm overflow-hidden">
              <iframe
                src={site.resumePath}
                className="w-full h-[calc(100vh-12rem)] min-h-[800px]"
                title="Resume PDF"
              />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              The PDF may not display on a phone. Use Download PDF above to open it.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
