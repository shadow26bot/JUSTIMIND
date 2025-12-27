// src/components/PredictionChart.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { outcome: "Appeal Allowed", probability: 78 },
  { outcome: "Appeal Rejected", probability: 22 },
];

export function PredictionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Predicted Judgment Outcome</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-8">
          <p className="text-3xl font-bold text-green-600">Appeal Allowed</p>
          <p className="text-xl text-muted-foreground">78% Confidence</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="outcome" />
            <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} />
            <Tooltip />
            <Bar dataKey="probability" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-8 space-y-2">
          <p className="text-lg"><strong>Relevant Laws:</strong> IPC §302, §34 • CrPC §125</p>
          <p className="text-lg"><strong>Precedents Cited:</strong> 5 similar cases (macro F1 ~0.78)</p>
        </div>
      </CardContent>
    </Card>
  );
}