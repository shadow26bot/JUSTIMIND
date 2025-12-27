// src/components/SummaryViewer.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"; // Optional: for tables, strikethrough, etc.

const mockSummary = `
### Case Summary

**Parties**: State of Maharashtra vs. Accused X

**Facts**: The appellant was convicted under IPC Sections 302 and 34 for murder with common intention. The incident occurred on 15 Jan 2024 involving a dispute over property.

**Key Arguments**:
- **Prosecution**: Eyewitness testimony and forensic evidence establish guilt beyond reasonable doubt.
- **Defense**: Alibi supported by digital records; circumstantial evidence insufficient.

**Court Holding**: Appeal allowed in part. Conviction under §302 set aside due to lack of direct evidence, converted to §304 Part I.

**Outcome**: Sentence reduced from life imprisonment to 10 years rigorous imprisonment.
`;

export function SummaryViewer() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">AI-Generated Case Summary</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Wrapper div with Tailwind prose classes instead of passing className to ReactMarkdown */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {mockSummary}
          </ReactMarkdown>
        </div>
      </CardContent>
    </Card>
  );
}