// src/app/upload/page.tsx
"use client";

import { UploadZone } from "@/components/UploadZone";
import { Card } from "@/components/ui/card";

export default function UploadPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Upload Legal Case for Analysis
      </h1>
      
      <Card className="p-8 md:p-12 shadow-xl">
        <UploadZone />
        <p className="text-sm text-center text-muted-foreground mt-8">
          Supported: PDF, TXT • Max 10MB • Data processed securely and not stored permanently
        </p>
      </Card>
    </div>
  );
}