"use client";

import { useState } from "react";
import {
  ClipboardList,
  Search,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderOpen,
  Calendar,
  Cpu,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Badge } from "~/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { api } from "~/trpc/react";

export default function TestsPage() {
  // Fetch real data from your tRPC endpoint
  const {
    data: exams_struct,
    isLoading,
    isError,
  } = api.post.getAllExams.useQuery();

  const [searchQuery, setSearchQuery] = useState("");
  // Track open/focused exam item IDs
  const [expandedExams, setExpandedExams] = useState<Set<string>>(new Set());

  const toggleExamExpand = (examId: string) => {
    setExpandedExams((prev) => {
      const next = new Set(prev);
      if (next.has(examId)) {
        next.delete(examId);
      } else {
        next.add(examId);
      }
      return next;
    });
  };

  // Safe accessor for your exam array nested data
  const examList = exams_struct?.examlist ?? [];

  // Filter exams based on ID, status, or original file name matches
  const filteredExams = examList.filter(
    (exam) =>
      exam.id.toLowerCase().includes(searchQuery.toLowerCase()) ??
      exam.status?.toLowerCase().includes(searchQuery.toLowerCase()) ??
      exam.originalFile?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getStatusColor = (status: string | null) => {
    if (!status) return "bg-zinc-600/20 text-zinc-400 border-zinc-600/30";
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-600/20 text-green-400 border-green-600/30";
      case "pending":
      case "processing":
        return "bg-amber-600/20 text-amber-400 border-amber-600/30";
      case "failed":
        return "bg-destructive/20 text-destructive border-destructive/30";
      default:
        return "bg-blue-600/20 text-blue-400 border-blue-600/30";
    }
  };

  if (isLoading) {
    return (
      <div className="text-muted-foreground flex h-64 items-center justify-center font-mono text-sm tracking-wider">
        LOADING EXAM MATRIX DATA...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-destructive flex h-64 items-center justify-center font-mono text-sm tracking-wider">
        CRITICAL ERROR RETRIEVING EXAM TELEMETRY.
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider">
            <ClipboardList className="text-primary h-7 w-7" />
            EXAM AUDIT ENGINE
          </h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm">
            Monitor, inspect, and analyze submitted academic evaluations
          </p>
        </div>
      </div>

      <Tabs defaultValue="exams" className="space-y-4">
        <TabsList>
          <TabsTrigger value="exams" className="font-mono text-xs uppercase">
            <FolderOpen className="mr-2 h-4 w-4" />
            Exams ({examList.length})
          </TabsTrigger>
        </TabsList>

        {/* Exams Content Tab */}
        <TabsContent value="exams" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                placeholder="Search exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredExams.map((exam) => {
              const isExpanded = expandedExams.has(exam.id);
              return (
                <Card
                  key={exam.id}
                  className={`bg-card/50 border-border backdrop-blur-sm transition-all duration-200 ${
                    isExpanded ? "ring-primary/30 border-primary/20 ring-1" : ""
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex cursor-pointer items-center gap-3 select-none"
                        onClick={() => toggleExamExpand(exam.id)}
                      >
                        {isExpanded ? (
                          <ChevronDown className="text-muted-foreground h-4 w-4" />
                        ) : (
                          <ChevronRight className="text-muted-foreground h-4 w-4" />
                        )}
                        <CardTitle className="text-foreground/90 font-sans text-base tracking-wide">
                          {exam.originalFile ??
                            `Exam Asset ID: ${exam.id.substring(0, 8)}...`}
                        </CardTitle>
                        <Badge
                          variant="outline"
                          className={`font-mono text-xs tracking-wider uppercase ${getStatusColor(
                            exam.status,
                          )}`}
                        >
                          {exam.status ?? "unknown"}
                        </Badge>
                      </div>

                      <div className="text-muted-foreground flex items-center gap-4 font-mono text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {exam.createdAt
                            ? new Date(exam.createdAt).toLocaleDateString()
                            : "N/A"}
                        </span>
                        <Badge
                          variant="secondary"
                          className="font-mono text-xs"
                        >
                          {exam.analyzeResults.length} Runs
                        </Badge>
                      </div>
                    </div>
                    <CardDescription className="text-muted-foreground/70 pl-7 font-mono text-xs">
                      System UUID: {exam.id}{" "}
                      {exam.userId ? `• Operator: ${exam.userId}` : ""}
                    </CardDescription>
                  </CardHeader>

                  {/* Inner expanded analytics items panel */}
                  {isExpanded && (
                    <CardContent className="pt-2">
                      <div className="border-border/60 ml-2 space-y-3 border-l pl-7">
                        <div className="text-muted-foreground mb-1 font-mono text-[11px] tracking-wider uppercase">
                          Inference Telemetry / Analyze Runs:
                        </div>

                        {exam.analyzeResults.map((result) => (
                          <div
                            key={result.id}
                            className="border-border/40 bg-secondary/20 space-y-2 rounded-md border p-3"
                          >
                            <div className="border-border/40 flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                              <div className="text-primary flex items-center gap-2 font-mono text-xs">
                                <Cpu className="h-3 w-3" />
                                <span>{result.modelUsed}</span>
                                <span className="text-muted-foreground/40">
                                  |
                                </span>
                                <span className="text-muted-foreground">
                                  Sample #{result.sampleId ?? 0}
                                </span>
                              </div>
                              <div className="text-muted-foreground flex items-center gap-3 font-mono text-[11px]">
                                <span>
                                  Prompt:{" "}
                                  <strong className="text-foreground">
                                    {result.promptTokens ?? 0}
                                  </strong>
                                  t
                                </span>
                                <span>
                                  Completion:{" "}
                                  <strong className="text-foreground">
                                    {result.completionTokens ?? 0}
                                  </strong>
                                  t
                                </span>
                              </div>
                            </div>

                            {result.response ? (
                              <div className="text-foreground/80 bg-background/40 border-border/20 mt-1 rounded border p-2.5 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                                {result.response}
                              </div>
                            ) : (
                              <p className="text-muted-foreground/60 p-1 font-mono text-xs italic">
                                No raw output payloads captured for this model
                                run.
                              </p>
                            )}
                          </div>
                        ))}

                        {exam.analyzeResults.length === 0 && (
                          <div className="border-border/40 bg-secondary/10 flex flex-col items-center justify-center rounded-lg border border-dashed py-6 text-center">
                            <FileText className="text-muted-foreground/40 mb-2 h-8 w-8" />
                            <p className="text-muted-foreground font-mono text-xs">
                              No diagnostic analysis profiles map to this asset.
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  )}
                </Card>
              );
            })}

            {filteredExams.length === 0 && (
              <Card className="bg-card/50 border-border border-dashed backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <FileText className="text-muted-foreground/30 mx-auto mb-4 h-12 w-12" />
                  <p className="text-muted-foreground font-mono text-sm">
                    No matching exams registered in telemetry index.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
