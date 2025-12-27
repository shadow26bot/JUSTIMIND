// src/components/KnowledgeGraph.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function KnowledgeGraph() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Knowledge Graph Reasoning</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-muted border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-medium mb-4">Graph Neural Network Visualization</p>
            <p className="text-muted-foreground">
              Nodes: Current Case • Precedents • Statutes • Entities<br />
              Edges: Citations, Similarity, Legal Relations
            </p>
            <p className="mt-6 text-sm italic">Coming soon with Cytoscape.js integration</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}