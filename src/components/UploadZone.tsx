// src/components/UploadZone.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { UploadCloud } from "lucide-react";
import { toast } from "sonner";

export function UploadZone() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      toast.success(`${acceptedFiles[0].name} selected successfully`);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const handleSubmit = () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setLoading(true);
    toast.loading("Analyzing case document...");

    // Mock processing delay
    setTimeout(() => {
      toast.dismiss();
      toast.success("Analysis complete!");
      router.push("/results/mock-123");
    }, 3000);
  };

  return (
    <div className="space-y-8">
      <div
        {...getRootProps()}
        className={`border-4 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all
          ${isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/30"} 
          hover:border-primary/50`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
        <p className="text-2xl font-medium">
          {isDragActive ? "Drop your case file here" : "Drag & drop your case file"}
        </p>
        <p className="text-muted-foreground mt-3">or click to browse (PDF or TXT)</p>
      </div>

      {file && (
        <Card className="p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-lg">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        </Card>
      )}

      <Button
        onClick={handleSubmit}
        disabled={!file || loading}
        size="lg"
        className="w-full py-8 text-xl"
      >
        {loading ? "Processing Document..." : "Analyze Case with AI"}
      </Button>

      {loading && <Progress value={75} className="h-3" />}
    </div>
  );
}