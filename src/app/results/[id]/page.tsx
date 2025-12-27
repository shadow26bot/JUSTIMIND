// src/app/results/[id]/page.tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PredictionChart } from "@/components/PredictionChart";
import { KnowledgeGraph } from "@/components/KnowledgeGraph";
import { SummaryViewer } from "@/components/SummaryViewer";
import { Card } from "@/components/ui/card";

export default function ResultsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Case Analysis Results</h1>
        <p className="text-muted-foreground text-lg">Mock Case ID: mock-123</p>
      </div>

      <Card className="p-2">
        <Tabs defaultValue="prediction" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-14">
            <TabsTrigger value="prediction" className="text-base">Judgment Prediction</TabsTrigger>
            <TabsTrigger value="summary" className="text-base">Case Summary</TabsTrigger>
            <TabsTrigger value="explanation" className="text-base">Explainability</TabsTrigger>
          </TabsList>

          <TabsContent value="prediction" className="mt-8">
            <PredictionChart />
          </TabsContent>

          <TabsContent value="summary" className="mt-8">
            <SummaryViewer />
          </TabsContent>

          <TabsContent value="explanation" className="mt-8">
            <KnowledgeGraph />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}