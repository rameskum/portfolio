'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/content';

export default function ResumePage() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-14 pb-8">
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
          <h1 className="text-3xl font-bold mb-8">Resume</h1>

          {hasError ? (
            <div className="border border-border bg-card p-8 text-center rounded-sm">
              <div className="text-lg font-semibold mb-4">Unable to load PDF</div>
              <p className="text-sm text-muted-foreground mb-6">
                The resume PDF could not be displayed in your browser.
              </p>
              <Button asChild>
                <a href={site.resumePath} download="Ramesh-Kumar-Resume.pdf">
                  Download Resume
                </a>
              </Button>
            </div>
          ) : (
            <div className="border border-border bg-card rounded-sm overflow-hidden">
              <iframe
                src={site.resumePath}
                className="w-full h-[calc(100vh-12rem)] min-h-[800px]"
                title="Resume PDF"
                onError={() => setHasError(true)}
              />
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              For the best experience, download the PDF or view it in a dedicated PDF reader.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
