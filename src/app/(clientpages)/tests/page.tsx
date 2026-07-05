"use client";

import { useState } from "react";
import {
  ClipboardList,
  Plus,
  Search,
  Pencil,
  Trash2,
  Copy,
  Share2,
  Shuffle,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderOpen,
  MoreHorizontal,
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
import { Textarea } from "~/components/ui/textarea";
import { Badge } from "~/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Slider } from "~/components/ui/slider";

type Question = {
  id: string;
  text: string;
  type: "multiple-choice" | "short-answer" | "essay" | "true-false";
  options?: string[];
  correctAnswer?: string;
  points: number;
  tags: string[];
};

type Test = {
  id: string;
  name: string;
  description: string;
  questions: Question[];
  createdAt: Date;
  updatedAt: Date;
};

// Mock data
const mockQuestions: Question[] = [
  {
    id: "q1",
    text: "What is the primary function of the Adeptus Mechanicus?",
    type: "multiple-choice",
    options: [
      "Machine worship",
      "Military conquest",
      "Diplomatic relations",
      "Agricultural development",
    ],
    correctAnswer: "Machine worship",
    points: 10,
    tags: ["history", "mechanicus"],
  },
  {
    id: "q2",
    text: "Explain the concept of the Machine Spirit in technical terms.",
    type: "essay",
    points: 25,
    tags: ["theory", "advanced"],
  },
  {
    id: "q3",
    text: "The Omnissiah is believed to be an aspect of the Emperor.",
    type: "true-false",
    correctAnswer: "true",
    points: 5,
    tags: ["doctrine", "basic"],
  },
];

const mockTests: Test[] = [
  {
    id: "t1",
    name: "Mechanicus Fundamentals",
    description: "Basic principles of machine worship and tech-doctrine",
    questions: mockQuestions,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-20"),
  },
];

export default function TestsPage() {
  const [tests, setTests] = useState<Test[]>(mockTests);
  const [questions, setQuestions] = useState<Question[]>(mockQuestions);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [isCreateTestOpen, setIsCreateTestOpen] = useState(false);
  const [isCreateQuestionOpen, setIsCreateQuestionOpen] = useState(false);
  const [isGenerateGroupsOpen, setIsGenerateGroupsOpen] = useState(false);
  const [expandedTests, setExpandedTests] = useState<Set<string>>(new Set());

  // New question form state
  const [newQuestion, setNewQuestion] = useState<Partial<Question>>({
    type: "multiple-choice",
    points: 10,
    tags: [],
    options: ["", "", "", ""],
  });

  // New test form state
  const [newTest, setNewTest] = useState<Partial<Test>>({
    name: "",
    description: "",
    questions: [],
  });

  // Group generation state
  const [groupConfig, setGroupConfig] = useState({
    testId: "",
    numberOfGroups: 4,
    questionsPerGroup: 10,
    shuffleOrder: true,
  });

  const toggleTestExpand = (testId: string) => {
    setExpandedTests((prev) => {
      const next = new Set(prev);
      if (next.has(testId)) {
        next.delete(testId);
      } else {
        next.add(testId);
      }
      return next;
    });
  };

  const handleCreateQuestion = () => {
    if (!newQuestion.text) return;

    const question: Question = {
      id: crypto.randomUUID(),
      text: newQuestion.text || "",
      type: newQuestion.type ?? "multiple-choice",
      options:
        newQuestion.type === "multiple-choice"
          ? newQuestion.options?.filter(Boolean)
          : undefined,
      correctAnswer: newQuestion.correctAnswer,
      points: newQuestion.points ?? 10,
      tags: newQuestion.tags ?? [],
    };

    setQuestions((prev) => [...prev, question]);
    setNewQuestion({
      type: "multiple-choice",
      points: 10,
      tags: [],
      options: ["", "", "", ""],
    });
    setIsCreateQuestionOpen(false);
  };

  const handleCreateTest = () => {
    if (!newTest.name) return;

    const test: Test = {
      id: crypto.randomUUID(),
      name: newTest.name ?? "",
      description: newTest.description ?? "",
      questions: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTests((prev) => [...prev, test]);
    setNewTest({ name: "", description: "", questions: [] });
    setIsCreateTestOpen(false);
  };

  const handleGenerateGroups = () => {
    // This would generate randomized exam groups
    console.log("[v0] Generating groups with config:", groupConfig);
    // In real implementation, this would call the backend
    setIsGenerateGroupsOpen(false);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleDeleteTest = (id: string) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredQuestions = questions.filter(
    (q) =>
      q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const getTypeColor = (type: Question["type"]) => {
    switch (type) {
      case "multiple-choice":
        return "bg-blue-600/20 text-blue-400 border-blue-600/30";
      case "essay":
        return "bg-purple-600/20 text-purple-400 border-purple-600/30";
      case "short-answer":
        return "bg-green-600/20 text-green-400 border-green-600/30";
      case "true-false":
        return "bg-amber-600/20 text-amber-400 border-amber-600/30";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider">
            <ClipboardList className="text-primary h-7 w-7" />
            TEST MANAGEMENT
          </h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm">
            Create, organize, and generate randomized exam groups
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog
            open={isGenerateGroupsOpen}
            onOpenChange={setIsGenerateGroupsOpen}
          >
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="font-mono text-xs tracking-wider uppercase"
              >
                <Shuffle className="mr-2 h-4 w-4" />
                Generate Groups
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="font-sans tracking-wider">
                  Generate Exam Groups
                </DialogTitle>
                <DialogDescription className="font-mono text-xs">
                  Create N unique exam variants from your question pool
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Select Test
                  </Label>
                  <Select
                    value={groupConfig.testId}
                    // onValueChange={(value) =>
                    //   setGroupConfig({ ...groupConfig, testId: value })
                    // }
                  >
                    <SelectTrigger className="font-mono">
                      <SelectValue placeholder="Choose a test..." />
                    </SelectTrigger>
                    <SelectContent>
                      {tests.map((test) => (
                        <SelectItem key={test.id} value={test.id}>
                          {test.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Number of Groups
                    </Label>
                    <span className="text-muted-foreground font-mono text-xs">
                      {groupConfig.numberOfGroups}
                    </span>
                  </div>
                  <Slider
                    value={[groupConfig.numberOfGroups]}
                    // onValueChange={
                    //   ([value]) =>
                    //   setGroupConfig({ ...groupConfig, numberOfGroups: value ?? null })
                    // }
                    min={2}
                    max={20}
                    step={1}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Questions per Group
                    </Label>
                    <span className="text-muted-foreground font-mono text-xs">
                      {groupConfig.questionsPerGroup}
                    </span>
                  </div>
                  <Slider
                    value={[groupConfig.questionsPerGroup]}
                    // onValueChange={([value]) =>
                    //   setGroupConfig({
                    //     ...groupConfig,
                    //     questionsPerGroup: value,
                    //   })
                    // }
                    min={5}
                    max={50}
                    step={5}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsGenerateGroupsOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleGenerateGroups}
                  className="font-mono text-xs uppercase"
                >
                  <Shuffle className="mr-2 h-4 w-4" />
                  Generate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="tests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tests" className="font-mono text-xs uppercase">
            <FolderOpen className="mr-2 h-4 w-4" />
            Tests
          </TabsTrigger>
          <TabsTrigger
            value="questions"
            className="font-mono text-xs uppercase"
          >
            <FileText className="mr-2 h-4 w-4" />
            Question Pool
          </TabsTrigger>
        </TabsList>

        {/* Tests Tab */}
        <TabsContent value="tests" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                placeholder="Search tests..."
                className="pl-9 font-mono text-sm"
              />
            </div>
            <Dialog open={isCreateTestOpen} onOpenChange={setIsCreateTestOpen}>
              <DialogTrigger asChild>
                <Button className="font-mono text-xs tracking-wider uppercase">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Test
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-sans tracking-wider">
                    Create New Test
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs">
                    Define a new test to organize your questions
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Test Name
                    </Label>
                    <Input
                      value={newTest.name}
                      onChange={(e) =>
                        setNewTest({ ...newTest, name: e.target.value })
                      }
                      placeholder="e.g., Midterm Examination"
                      className="font-mono"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Description
                    </Label>
                    <Textarea
                      value={newTest.description}
                      onChange={(e) =>
                        setNewTest({ ...newTest, description: e.target.value })
                      }
                      placeholder="Brief description of the test..."
                      className="font-mono text-sm"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateTestOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleCreateTest}>Create Test</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-3">
            {tests.map((test) => (
              <Card
                key={test.id}
                className="bg-card/50 border-border backdrop-blur-sm"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex cursor-pointer items-center gap-3"
                      onClick={() => toggleTestExpand(test.id)}
                    >
                      {expandedTests.has(test.id) ? (
                        <ChevronDown className="text-muted-foreground h-4 w-4" />
                      ) : (
                        <ChevronRight className="text-muted-foreground h-4 w-4" />
                      )}
                      <CardTitle className="font-sans text-base">
                        {test.name}
                      </CardTitle>
                      <Badge variant="outline" className="font-mono text-xs">
                        {test.questions.length} questions
                      </Badge>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="font-mono text-xs">
                          <Pencil className="mr-2 h-3 w-3" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="font-mono text-xs">
                          <Copy className="mr-2 h-3 w-3" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="font-mono text-xs">
                          <Share2 className="mr-2 h-3 w-3" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive font-mono text-xs"
                          onClick={() => handleDeleteTest(test.id)}
                        >
                          <Trash2 className="mr-2 h-3 w-3" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardDescription className="pl-7 font-mono text-xs">
                    {test.description}
                  </CardDescription>
                </CardHeader>
                {expandedTests.has(test.id) && (
                  <CardContent className="pt-0">
                    <div className="border-border ml-2 space-y-2 border-l pl-7">
                      {test.questions.map((question, index) => (
                        <div
                          key={question.id}
                          className="bg-secondary/30 flex items-center justify-between rounded-md p-2"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-muted-foreground font-mono text-xs">
                              {index + 1}.
                            </span>
                            <span className="max-w-md truncate font-mono text-sm">
                              {question.text}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className={`font-mono text-xs ${getTypeColor(question.type)}`}
                            >
                              {question.type}
                            </Badge>
                            <span className="text-muted-foreground font-mono text-xs">
                              {question.points} pts
                            </span>
                          </div>
                        </div>
                      ))}
                      {test.questions.length === 0 && (
                        <p className="text-muted-foreground py-4 text-center font-mono text-xs">
                          No questions added yet
                        </p>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Question Pool Tab */}
        <TabsContent value="questions" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                className="pl-9 font-mono text-sm"
              />
            </div>
            <Dialog
              open={isCreateQuestionOpen}
              onOpenChange={setIsCreateQuestionOpen}
            >
              <DialogTrigger asChild>
                <Button className="font-mono text-xs tracking-wider uppercase">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Question
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-sans tracking-wider">
                    Add New Question
                  </DialogTitle>
                  <DialogDescription className="font-mono text-xs">
                    Create a question for your pool
                  </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] space-y-4 overflow-auto py-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Question Type
                    </Label>
                    <Select
                      value={newQuestion.type}
                      onValueChange={(value) =>
                        setNewQuestion({
                          ...newQuestion,
                          type: value as Question["type"],
                        })
                      }
                    >
                      <SelectTrigger className="font-mono">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="multiple-choice">
                          Multiple Choice
                        </SelectItem>
                        <SelectItem value="true-false">True/False</SelectItem>
                        <SelectItem value="short-answer">
                          Short Answer
                        </SelectItem>
                        <SelectItem value="essay">Essay</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Question Text
                    </Label>
                    <Textarea
                      value={newQuestion.text ?? ""}
                      onChange={(e) =>
                        setNewQuestion({ ...newQuestion, text: e.target.value })
                      }
                      placeholder="Enter your question..."
                      className="min-h-20 font-mono text-sm"
                    />
                  </div>

                  {newQuestion.type === "multiple-choice" && (
                    <div className="space-y-2">
                      <Label className="font-mono text-xs tracking-wider uppercase">
                        Answer Options
                      </Label>
                      {newQuestion.options?.map((option, index) => (
                        <Input
                          key={index}
                          value={option}
                          onChange={(e) => {
                            const newOptions = [...(newQuestion.options ?? [])];
                            newOptions[index] = e.target.value;
                            setNewQuestion({
                              ...newQuestion,
                              options: newOptions,
                            });
                          }}
                          placeholder={`Option ${index + 1}`}
                          className="font-mono text-sm"
                        />
                      ))}
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="font-mono text-xs tracking-wider uppercase">
                        Points
                      </Label>
                      <span className="text-muted-foreground font-mono text-xs">
                        {newQuestion.points}
                      </span>
                    </div>
                    <Slider
                      value={[newQuestion.points ?? 10]}
                      // onValueChange={([value]) =>
                      //   setNewQuestion({ ...newQuestion, points: value })
                      // }
                      min={1}
                      max={100}
                      step={1}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Tags (comma separated)
                    </Label>
                    <Input
                      value={newQuestion.tags?.join(", ") ?? ""}
                      onChange={(e) =>
                        setNewQuestion({
                          ...newQuestion,
                          tags: e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="e.g., calculus, advanced, chapter-3"
                      className="font-mono text-sm"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsCreateQuestionOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleCreateQuestion}>Add Question</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-2">
            {filteredQuestions.map((question) => (
              <Card
                key={question.id}
                className="bg-card/50 border-border hover:border-primary/30 backdrop-blur-sm transition-colors"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-sm">{question.text}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className={`font-mono text-xs ${getTypeColor(question.type)}`}
                        >
                          {question.type}
                        </Badge>
                        <span className="text-muted-foreground font-mono text-xs">
                          {question.points} pts
                        </span>
                        {question.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive h-8 w-8 p-0"
                        onClick={() => handleDeleteQuestion(question.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredQuestions.length === 0 && (
            <Card className="bg-card/50 border-border backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <FileText className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                <p className="text-muted-foreground font-mono text-sm">
                  No questions found. Create your first question to get started.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
