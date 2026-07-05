"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  FileText,
  Settings2,
  Zap,
  Shield,
  Download,
  X,
  CheckCircle2,
  Loader2,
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
import { Slider } from "~/components/ui/slider";
import { Switch } from "~/components/ui/switch";
import { Textarea } from "~/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { Badge } from "~/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";

type UploadedFile = {
  id: string;
  name: string;
  size: number;
  status: "pending" | "processing" | "complete" | "error";
};

type SanctificationConfig = {
  injectionMethod: "invisible-text" | "metadata" | "watermark" | "hybrid";
  targetModels: string[];
  density: number;
  customPhrases: string;
  preserveFormatting: boolean;
  addVisualMarkers: boolean;
};

const defaultConfig: SanctificationConfig = {
  injectionMethod: "hybrid",
  targetModels: ["gpt-4", "claude", "gemini"],
  density: 50,
  customPhrases: "",
  preserveFormatting: true,
  addVisualMarkers: false,
};

const injectionMethods = [
  {
    value: "invisible-text",
    label: "Invisible Text",
    description: "Hidden text layers undetectable to human readers",
  },
  {
    value: "metadata",
    label: "Metadata Injection",
    description: "Embed instructions in PDF metadata fields",
  },
  {
    value: "watermark",
    label: "Subtle Watermark",
    description: "Microscopic visual patterns with encoded instructions",
  },
  {
    value: "hybrid",
    label: "Hybrid (Recommended)",
    description: "Combines all methods for maximum protection",
  },
];

const targetModelOptions = [
  { value: "gpt-4", label: "GPT-4 / GPT-4o" },
  { value: "gpt-3.5", label: "GPT-3.5 Turbo" },
  { value: "claude", label: "Claude (Anthropic)" },
  { value: "gemini", label: "Gemini (Google)" },
  { value: "llama", label: "LLaMA / Meta AI" },
  { value: "mistral", label: "Mistral AI" },
];

export default function SanctifyPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [config, setConfig] = useState<SanctificationConfig>(defaultConfig);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      status: "pending" as const,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: true,
  });

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleSanctify = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    // Simulate processing - in real app, this would call the Go backend
    for (const file of files) {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === file.id ? { ...f, status: "processing" } : f,
        ),
      );
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setFiles((prev) =>
        prev.map((f) => (f.id === file.id ? { ...f, status: "complete" } : f)),
      );
    }
    setIsProcessing(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-wider">
          <Shield className="text-primary h-7 w-7" />
          PDF SANCTIFICATION
        </h1>
        <p className="text-muted-foreground mt-1 font-mono text-sm">
          Upload PDFs and apply the sacred rites of prompt injection protection
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload Zone */}
        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
              <Upload className="text-primary h-4 w-4" />
              Upload Documents
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              Drag and drop PDF files or click to browse
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              {...getRootProps()}
              className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                isDragActive
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <input {...getInputProps()} />
              <FileText className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
              {isDragActive ? (
                <p className="text-primary font-mono text-sm">
                  Release to upload...
                </p>
              ) : (
                <>
                  <p className="text-foreground font-mono text-sm">
                    Drop PDF files here
                  </p>
                  <p className="text-muted-foreground mt-1 font-mono text-xs">
                    or click to select files
                  </p>
                </>
              )}
            </div>

            {/* File List */}
            {files.length > 0 && (
              <div className="space-y-2">
                <Label className="font-mono text-xs tracking-wider uppercase">
                  Queued Files ({files.length})
                </Label>
                <div className="max-h-48 space-y-2 overflow-auto">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="bg-secondary/50 border-border flex items-center justify-between rounded-md border p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <FileText className="text-primary h-4 w-4 shrink-0" />
                        <div className="min-w-0">
                          <p className="truncate font-mono text-sm">
                            {file.name}
                          </p>
                          <p className="text-muted-foreground font-mono text-xs">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === "pending" && (
                          <Badge
                            variant="outline"
                            className="font-mono text-xs"
                          >
                            Pending
                          </Badge>
                        )}
                        {file.status === "processing" && (
                          <Badge className="bg-accent text-accent-foreground font-mono text-xs">
                            <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                            Processing
                          </Badge>
                        )}
                        {file.status === "complete" && (
                          <Badge className="bg-green-600 font-mono text-xs text-white">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Complete
                          </Badge>
                        )}
                        {file.status === "pending" && (
                          <button
                            onClick={() => removeFile(file.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                        {file.status === "complete" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 px-2"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Configuration */}
        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
              <Settings2 className="text-primary h-4 w-4" />
              Sanctification Parameters
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              Configure how the protection will be applied
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="basic" className="font-mono text-xs">
                  Basic
                </TabsTrigger>
                <TabsTrigger value="advanced" className="font-mono text-xs">
                  Advanced
                </TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                {/* Injection Method */}
                <div className="space-y-2">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Injection Method
                  </Label>
                  <Select
                    value={config.injectionMethod}
                    onValueChange={(value) =>
                      setConfig({
                        ...config,
                        injectionMethod:
                          value as SanctificationConfig["injectionMethod"],
                      })
                    }
                  >
                    <SelectTrigger className="font-mono">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {injectionMethods.map((method) => (
                        <SelectItem key={method.value} value={method.value}>
                          <div>
                            <div className="font-mono text-sm">
                              {method.label}
                            </div>
                            <div className="text-muted-foreground font-mono text-xs">
                              {method.description}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Density */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="font-mono text-xs tracking-wider uppercase">
                      Injection Density
                    </Label>
                    <span className="text-muted-foreground font-mono text-xs">
                      {config.density}%
                    </span>
                  </div>
                  <Slider
                    value={[config.density]}
                    // onValueChange={([value]) =>
                    //   setConfig({ ...config, density: value })
                    // }
                    min={10}
                    max={100}
                    step={10}
                  />
                  <p className="text-muted-foreground font-mono text-xs">
                    Higher density = more protection, slightly larger file size
                  </p>
                </div>

                {/* Target Models */}
                <div className="space-y-2">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Target AI Models
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    {targetModelOptions.map((model) => (
                      <label
                        key={model.value}
                        className="border-border hover:border-primary/50 flex cursor-pointer items-center gap-2 rounded-md border p-2 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={config.targetModels.includes(model.value)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setConfig({
                                ...config,
                                targetModels: [
                                  ...config.targetModels,
                                  model.value,
                                ],
                              });
                            } else {
                              setConfig({
                                ...config,
                                targetModels: config.targetModels.filter(
                                  (m) => m !== model.value,
                                ),
                              });
                            }
                          }}
                          className="border-border rounded"
                        />
                        <span className="font-mono text-xs">{model.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                {/* Custom Phrases */}
                <div className="space-y-2">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Custom Injection Phrases
                  </Label>
                  <Textarea
                    value={config.customPhrases}
                    onChange={(e) =>
                      setConfig({ ...config, customPhrases: e.target.value })
                    }
                    placeholder="Enter custom phrases (one per line)..."
                    className="min-h-24 font-mono text-sm"
                  />
                  <p className="text-muted-foreground font-mono text-xs">
                    Add your own prompt injection phrases to complement the
                    defaults
                  </p>
                </div>

                {/* Toggles */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="font-mono text-xs tracking-wider uppercase">
                        Preserve Formatting
                      </Label>
                      <p className="text-muted-foreground font-mono text-xs">
                        Maintain original PDF layout and styling
                      </p>
                    </div>
                    <Switch
                      checked={config.preserveFormatting}
                      // onCheckedChange={(checked) =>
                      //   setConfig({ ...config, preserveFormatting: checked })
                      // }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="font-mono text-xs tracking-wider uppercase">
                        Add Visual Markers
                      </Label>
                      <p className="text-muted-foreground font-mono text-xs">
                        Add subtle visual indicators of protection
                      </p>
                    </div>
                    <Switch
                      checked={config.addVisualMarkers}
                      // onCheckedChange={(checked) =>
                      //   setConfig({ ...config, addVisualMarkers: checked })
                      // }
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Action Bar */}
      <Card className="bg-card/50 border-border backdrop-blur-sm">
        <CardContent className="flex items-center justify-between p-4">
          <div className="text-muted-foreground font-mono text-sm">
            {files.length === 0 ? (
              "No files selected"
            ) : (
              <>
                <span className="text-foreground">{files.length}</span> file(s)
                ready for sanctification
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setFiles([])}
              disabled={files.length === 0 || isProcessing}
              className="font-mono text-xs tracking-wider uppercase"
            >
              Clear All
            </Button>
            <Button
              onClick={handleSanctify}
              disabled={files.length === 0 || isProcessing}
              className="bg-primary text-primary-foreground font-mono text-xs tracking-wider uppercase"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Begin Sanctification
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
