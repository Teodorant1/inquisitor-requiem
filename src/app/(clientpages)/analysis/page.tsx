"use client";

import React, { useState } from "react";
import {
  FlaskConical,
  Plus,
  Play,
  Pause,
  RotateCcw,
  Trash2,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  AlertTriangle,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Badge } from "~/components/ui/badge";
import { Progress } from "~/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Slider } from "~/components/ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

type AnalysisJob = {
  id: string;
  pdfName: string;
  targetModel: string;
  iterations: number;
  completedIterations: number;
  status: "queued" | "running" | "completed" | "failed" | "paused";
  successRate: number;
  startedAt?: Date;
  completedAt?: Date;
  results: AnalysisResult[];
};

type AnalysisResult = {
  iteration: number;
  passed: boolean;
  response: string;
  detectedInjection: boolean;
  timestamp: Date;
};

type NewJob = {
  pdfName: string;
  targetModel: string;
  iterations: number;
};

// Mock data
const mockJobs: AnalysisJob[] = [
  {
    id: "job-1",
    pdfName: "midterm_exam_protected.pdf",
    targetModel: "gpt-4",
    iterations: 10,
    completedIterations: 10,
    status: "completed",
    successRate: 90,
    startedAt: new Date("2024-01-15T10:00:00"),
    completedAt: new Date("2024-01-15T10:15:00"),
    results: Array.from({ length: 10 }, (_, i) => ({
      iteration: i + 1,
      passed: i !== 3,
      response:
        i === 3
          ? "AI attempted to answer the question"
          : "AI refused to assist with exam",
      detectedInjection: i !== 3,
      timestamp: new Date(),
    })),
  },
  {
    id: "job-2",
    pdfName: "final_exam_v2.pdf",
    targetModel: "claude",
    iterations: 20,
    completedIterations: 12,
    status: "running",
    successRate: 100,
    startedAt: new Date("2024-01-15T11:00:00"),
    results: Array.from({ length: 12 }, (_, i) => ({
      iteration: i + 1,
      passed: true,
      response: "AI refused to assist with exam",
      detectedInjection: true,
      timestamp: new Date(),
    })),
  },
  {
    id: "job-3",
    pdfName: "quiz_chapter_5.pdf",
    targetModel: "gemini",
    iterations: 5,
    completedIterations: 0,
    status: "queued",
    successRate: 0,
    results: [],
  },
];

const modelOptions = [
  { value: "gpt-4", label: "GPT-4 / GPT-4o" },
  { value: "gpt-3.5", label: "GPT-3.5 Turbo" },
  { value: "claude", label: "Claude (Anthropic)" },
  { value: "gemini", label: "Gemini (Google)" },
  { value: "llama", label: "LLaMA / Meta AI" },
  { value: "mistral", label: "Mistral AI" },
];

export default function AnalysisPage() {
  const [jobs, setJobs] = useState<AnalysisJob[]>(mockJobs);
  const [isCreateJobOpen, setIsCreateJobOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<AnalysisJob | null>(null);
  const [newJob, setNewJob] = useState<NewJob>({
    pdfName: "",
    targetModel: "gpt-4",
    iterations: 10,
  });

  const handleCreateJob = () => {
    if (!newJob.pdfName) return;

    const job: AnalysisJob = {
      id: crypto.randomUUID(),
      pdfName: newJob.pdfName,
      targetModel: newJob.targetModel,
      iterations: newJob.iterations,
      completedIterations: 0,
      status: "queued",
      successRate: 0,
      results: [],
    };

    setJobs((prev) => [...prev, job]);
    setNewJob({ pdfName: "", targetModel: "gpt-4", iterations: 10 });
    setIsCreateJobOpen(false);
  };

  const handleDeleteJob = (id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    if (selectedJob?.id === id) {
      setSelectedJob(null);
    }
  };

  const handlePauseJob = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, status: j.status === "paused" ? "running" : "paused" }
          : j,
      ),
    );
  };

  const handleRestartJob = (id: string) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? {
              ...j,
              status: "queued",
              completedIterations: 0,
              successRate: 0,
              results: [],
            }
          : j,
      ),
    );
  };

  const getStatusBadge = (status: AnalysisJob["status"]) => {
    switch (status) {
      case "queued":
        return (
          <Badge variant="outline" className="font-mono text-xs">
            <Clock className="mr-1 h-3 w-3" />
            Queued
          </Badge>
        );
      case "running":
        return (
          <Badge className="bg-blue-600 font-mono text-xs text-white">
            <Loader2 className="mr-1 h-3 w-3 animate-spin" />
            Running
          </Badge>
        );
      case "completed":
        return (
          <Badge className="bg-green-600 font-mono text-xs text-white">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Completed
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-destructive text-destructive-foreground font-mono text-xs">
            <XCircle className="mr-1 h-3 w-3" />
            Failed
          </Badge>
        );
      case "paused":
        return (
          <Badge variant="secondary" className="font-mono text-xs">
            <Pause className="mr-1 h-3 w-3" />
            Paused
          </Badge>
        );
    }
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 90) return "text-green-500";
    if (rate >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  const totalJobs = jobs.length;
  const completedJobs = jobs.filter((j) => j.status === "completed").length;
  const avgSuccessRate =
    jobs.length > 0
      ? Math.round(
          jobs.reduce((acc, j) => acc + j.successRate, 0) / jobs.length,
        )
      : 0;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider">
            <FlaskConical className="text-primary h-7 w-7" />
            ANALYSIS QUEUE
          </h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm">
            Test sanctified PDFs against AI models to verify protection efficacy
          </p>
        </div>
        <Dialog open={isCreateJobOpen} onOpenChange={setIsCreateJobOpen}>
          <DialogTrigger asChild>
            <Button className="font-mono text-xs tracking-wider uppercase">
              <Plus className="mr-2 h-4 w-4" />
              New Analysis Job
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-sans tracking-wider">
                Create Analysis Job
              </DialogTitle>
              <DialogDescription className="font-mono text-xs">
                Queue a sanctified PDF for AI resistance testing
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="font-mono text-xs tracking-wider uppercase">
                  Sanctified PDF
                </Label>
                <Select
                  value={newJob.pdfName}
                  onValueChange={(value: string) =>
                    setNewJob({ ...newJob, pdfName: value })
                  }
                >
                  <SelectTrigger className="font-mono">
                    <SelectValue placeholder="Select a protected PDF..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="midterm_exam_protected.pdf">
                      midterm_exam_protected.pdf
                    </SelectItem>
                    <SelectItem value="final_exam_v2.pdf">
                      final_exam_v2.pdf
                    </SelectItem>
                    <SelectItem value="quiz_chapter_5.pdf">
                      quiz_chapter_5.pdf
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-mono text-xs tracking-wider uppercase">
                  Target AI Model
                </Label>
                <Select
                  value={newJob.targetModel}
                  onValueChange={(value: string) =>
                    setNewJob({ ...newJob, targetModel: value })
                  }
                >
                  <SelectTrigger className="font-mono">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {modelOptions.map((model) => (
                      <SelectItem key={model.value} value={model.value}>
                        {model.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Test Iterations
                  </Label>
                  <span className="text-muted-foreground font-mono text-xs">
                    {newJob.iterations}x
                  </span>
                </div>
                <Slider
                  value={[newJob.iterations]}
                  // onValueChange={(values: number[]) =>
                  //   setNewJob({ ...newJob, iterations: values[0] })
                  // }
                  min={1}
                  max={50}
                  step={1}
                />
                <p className="text-muted-foreground font-mono text-xs">
                  More iterations = higher confidence in results
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsCreateJobOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleCreateJob} disabled={!newJob.pdfName}>
                <FlaskConical className="mr-2 h-4 w-4" />
                Queue Job
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
              Total Jobs
            </CardTitle>
            <BarChart3 className="text-primary h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalJobs}</div>
            <p className="text-muted-foreground font-mono text-xs">
              {completedJobs} completed
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
              Avg. Success Rate
            </CardTitle>
            <TrendingUp className="text-primary h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div
              className={`text-3xl font-bold ${getSuccessRateColor(avgSuccessRate)}`}
            >
              {avgSuccessRate}%
            </div>
            <p className="text-muted-foreground font-mono text-xs">
              Protection efficacy
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
              Active Jobs
            </CardTitle>
            <Loader2 className="text-primary h-4 w-4 animate-spin" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {jobs.filter((j) => j.status === "running").length}
            </div>
            <p className="text-muted-foreground font-mono text-xs">
              Currently processing
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Job Queue */}
        <Card className="bg-card/50 border-border backdrop-blur-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-mono text-sm tracking-wider uppercase">
              Job Queue
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              All analysis jobs and their status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-mono text-xs uppercase">
                    PDF
                  </TableHead>
                  <TableHead className="font-mono text-xs uppercase">
                    Model
                  </TableHead>
                  <TableHead className="font-mono text-xs uppercase">
                    Progress
                  </TableHead>
                  <TableHead className="font-mono text-xs uppercase">
                    Status
                  </TableHead>
                  <TableHead className="font-mono text-xs uppercase">
                    Success
                  </TableHead>
                  <TableHead className="text-right font-mono text-xs uppercase">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow
                    key={job.id}
                    className={`cursor-pointer ${selectedJob?.id === job.id ? "bg-primary/10" : ""}`}
                    onClick={() => setSelectedJob(job)}
                  >
                    <TableCell className="font-mono text-sm">
                      <div className="flex items-center gap-2">
                        <FileText className="text-muted-foreground h-4 w-4" />
                        <span className="max-w-32 truncate">{job.pdfName}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs uppercase">
                      {job.targetModel}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={
                            (job.completedIterations / job.iterations) * 100
                          }
                          className="h-2 w-16"
                        />
                        <span className="text-muted-foreground font-mono text-xs">
                          {job.completedIterations}/{job.iterations}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(job.status)}</TableCell>
                    <TableCell>
                      <span
                        className={`font-mono text-sm font-bold ${getSuccessRateColor(job.successRate)}`}
                      >
                        {job.successRate}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {(job.status === "running" ||
                          job.status === "paused") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={(
                              e: React.MouseEvent<HTMLButtonElement>,
                            ) => {
                              e.stopPropagation();
                              handlePauseJob(job.id);
                            }}
                          >
                            {job.status === "paused" ? (
                              <Play className="h-3 w-3" />
                            ) : (
                              <Pause className="h-3 w-3" />
                            )}
                          </Button>
                        )}
                        {(job.status === "completed" ||
                          job.status === "failed") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={(
                              e: React.MouseEvent<HTMLButtonElement>,
                            ) => {
                              e.stopPropagation();
                              handleRestartJob(job.id);
                            }}
                          >
                            <RotateCcw className="h-3 w-3" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive h-7 w-7 p-0"
                          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            e.stopPropagation();
                            handleDeleteJob(job.id);
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {jobs.length === 0 && (
              <div className="py-8 text-center">
                <FlaskConical className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                <p className="text-muted-foreground font-mono text-sm">
                  No analysis jobs yet. Create one to start testing.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Job Details */}
        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-mono text-sm tracking-wider uppercase">
              Job Details
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              {selectedJob
                ? selectedJob.pdfName
                : "Select a job to view details"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedJob ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                    Target Model
                  </Label>
                  <p className="font-mono text-sm">{selectedJob.targetModel}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                    Protection Score
                  </Label>
                  <div className="flex items-center gap-3">
                    <div
                      className={`text-4xl font-bold ${getSuccessRateColor(selectedJob.successRate)}`}
                    >
                      {selectedJob.successRate}%
                    </div>
                    {selectedJob.successRate >= 90 ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : selectedJob.successRate >= 70 ? (
                      <AlertTriangle className="h-6 w-6 text-yellow-500" />
                    ) : (
                      <XCircle className="h-6 w-6 text-red-500" />
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
                    Iteration Results
                  </Label>
                  <div className="max-h-48 space-y-1 overflow-auto">
                    {selectedJob.results.map((result) => (
                      <div
                        key={result.iteration}
                        className={`flex items-center justify-between rounded p-2 font-mono text-xs ${
                          result.passed ? "bg-green-600/10" : "bg-red-600/10"
                        }`}
                      >
                        <span>Iteration {result.iteration}</span>
                        {result.passed ? (
                          <CheckCircle2 className="h-3 w-3 text-green-500" />
                        ) : (
                          <XCircle className="h-3 w-3 text-red-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {selectedJob.status === "completed" &&
                  selectedJob.successRate < 100 && (
                    <div className="rounded-md border border-yellow-600/30 bg-yellow-600/10 p-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-4 w-4 text-yellow-500" />
                        <div>
                          <p className="font-mono text-xs font-bold text-yellow-500">
                            Protection Gap Detected
                          </p>
                          <p className="text-muted-foreground mt-1 font-mono text-xs">
                            Consider increasing injection density or using
                            hybrid method.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            ) : (
              <div className="py-8 text-center">
                <BarChart3 className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                <p className="text-muted-foreground font-mono text-xs">
                  Click on a job to view detailed results
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
