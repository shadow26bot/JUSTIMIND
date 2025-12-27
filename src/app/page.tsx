// src/app/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <section className="text-center py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          JustiMind
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-4xl mx-auto">
          Intelligent Legal Judgment Prediction & Case Summarization System powered by Hybrid AI
        </p>
        <Link href="/upload">
          <Button size="lg" className="text-lg px-10 py-7">
            Start Analysis – Upload Case
          </Button>
        </Link>
      </section>

      <section className="grid md:grid-cols-3 gap-8 my-20">
        <Card className="p-8 text-center hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-4">Outcome Prediction</h3>
          <p className="text-muted-foreground">
            Predict judgment results with confidence scores using GNNs and LLMs
          </p>
        </Card>
        <Card className="p-8 text-center hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-4">Case Summarization</h3>
          <p className="text-muted-foreground">
            Generate concise, accurate summaries of lengthy judgments instantly
          </p>
        </Card>
        <Card className="p-8 text-center hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-4">Explainable Reasoning</h3>
          <p className="text-muted-foreground">
            Transparent insights with law citations, attention maps, and knowledge graphs
          </p>
        </Card>
      </section>
    </>
  );
}