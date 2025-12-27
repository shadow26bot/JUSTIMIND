// src/app/about/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 py-12">
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">About JustiMind</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          An Intelligent Legal Judgment Prediction and Case Summarization System built with cutting-edge AI
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            JustiMind aims to assist legal professionals by leveraging hybrid artificial intelligence — combining Graph Neural Networks (GNNs), Large Language Models (LLMs), and symbolic reasoning — to provide accurate, explainable, and transparent predictions and summaries of legal judgments.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mt-4">
            We believe AI should augment human expertise, promote fairness, and enhance accessibility in the judicial process — never replace human judgment.
          </p>
        </div>
        <div className="bg-muted border-2 border-dashed rounded-xl h-96 flex items-center justify-center">
          <p className="text-2xl text-muted-foreground text-center px-8">
            Project Architecture Diagram<br />
            <span className="text-sm">(Coming soon)</span>
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-semibold text-center mb-10">Meet the Team</h2>
        <div className="grid sm:grid-cols-3 gap-8">
          <Card className="text-center hover:shadow-lg transition">
            <CardHeader>
              <div className="w-32 h-32 mx-auto bg-gray-200 border-2 border-dashed rounded-full mb-4" />
              <CardTitle>Sakshi Rathod</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Frontend & UI/UX Lead</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition">
            <CardHeader>
              <div className="w-32 h-32 mx-auto bg-gray-200 border-2 border-dashed rounded-full mb-4" />
              <CardTitle>Sahil Solanki</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">AI & Model Development</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition">
            <CardHeader>
              <div className="w-32 h-32 mx-auto bg-gray-200 border-2 border-dashed rounded-full mb-4" />
              <CardTitle>Vaishnavi Omkarkar</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Execution & Planning</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="text-center">
        <Card className="inline-block">
          <CardHeader>
            <CardTitle className="text-2xl">Academic Project</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              B.Tech Final Year Project (2025–2027)
            </p>
            <p className="text-muted-foreground">
              J D College of Engineering & Management, Nagpur<br />
              Affiliated to Dr. Babasaheb Ambedkar Technological University, Lonere
            </p>
            <p className="text-sm italic mt-6">
              This system is for research and educational purposes only.<br />
              All predictions are AI-generated and should not be considered legal advice.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="text-center">
        <Link href="/upload">
          <Button size="lg" className="text-lg px-10 py-7">
            Try JustiMind Now
          </Button>
        </Link>
      </section>
    </div>
  );
}