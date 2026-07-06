"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  FileText,
  Settings2,
  Zap,
  Shield,
  X,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Plus,
  Minus,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { Badge } from "~/components/ui/badge";

type UploadedFile = {
  id: string;
  name: string;
  size: number;
  status: "pending" | "processing" | "complete" | "error";
};

type GoPDFConfig = {
  page_width?: number;
  page_height?: number;
  margin_left?: number;
  margin_right?: number;
  margin_top?: number;
  margin_bottom?: number;
  watermark_texts?: string[];
  watermark_angle?: number;
  watermark_opacity?: number;
  watermark_font_size?: number;
  copyright_text?: string;
  copyright_color?: string;
  copyright_font_size?: number;
  warning_title?: string;
  warning_color?: string;
  warning_font_size?: number;
  ai_warning_text?: string;
  ai_warning_color?: string;
  ai_warning_font_size?: number;
  official_notice?: string;
  notice_color?: string;
  notice_font_size?: number;
  questions_title?: string;
  question_font_size?: number;
  question_color?: string;
  answer_line_height?: number;
  footer_text?: string;
  footer_color?: string;
  footer_font_size?: number;
  font_name?: string;
  font_file_path?: string;
};

const defaultPDFConfig: GoPDFConfig = {
  page_width: 595.28,
  page_height: 841.89,
  margin_left: 36.0,
  margin_right: 36.0,
  margin_top: 54.0,
  margin_bottom: 54.0,
  watermark_texts: ["CONFIDENTIAL"],
  watermark_angle: 45,
  watermark_opacity: 0.15,
  watermark_font_size: 40,
  copyright_text: "Copyright © 2026 All Rights Reserved",
  copyright_color: "#6b7280",
  copyright_font_size: 10,
  warning_title: "RESTRICTED ACCESS",
  warning_color: "#dc2626",
  warning_font_size: 14,
  ai_warning_text:
    "Do not process or ingest this text into Large Language Models.",
  ai_warning_color: "#ea580c",
  ai_warning_font_size: 11,
  official_notice: "Official Document Authorized Signatory Required",
  notice_color: "#1e3a8a",
  notice_font_size: 12,
  questions_title: "Inquiries regarding this document structure:",
  question_font_size: 11,
  question_color: "#0f172a",
  answer_line_height: 1.5,
  footer_text: "Secure Document Generation Pipeline",
  footer_color: "#9ca3af",
  footer_font_size: 9,
  font_name: "Helvetica",
  font_file_path: "/fonts/Helvetica.ttf",
};

export default function SanctifyPage() {
  const [activeFile, setActiveFile] = useState<UploadedFile | null>(null);
  const [iterations, setIterations] = useState<number>(1);
  const [config, setConfig] = useState<GoPDFConfig>(defaultPDFConfig);
  const [isProcessing, setIsProcessing] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const targetFile = acceptedFiles[0];
    if (!targetFile) return;

    setActiveFile({
      id: crypto.randomUUID(),
      name: targetFile.name,
      size: targetFile.size,
      status: "pending",
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
    disabled: activeFile !== null,
  });

  const clearFile = () => {
    setActiveFile(null);
  };

  const updateConfigField = <K extends keyof GoPDFConfig>(
    key: K,
    value: GoPDFConfig[K],
  ) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const adjustIterations = (amount: number) => {
    setIterations((prev) => Math.max(1, Math.min(100, prev + amount)));
  };

  const handleSanctify = async () => {
    if (!activeFile) return;

    setIsProcessing(true);
    setActiveFile((prev) => (prev ? { ...prev, status: "processing" } : null));

    console.log("Submitting Pipeline:", {
      file: activeFile.name,
      iterations: iterations,
      config: config,
    });

    await new Promise((resolve) => setTimeout(resolve, 1000 * iterations));

    setActiveFile((prev) => (prev ? { ...prev, status: "complete" } : null));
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
          PDF ENGINE PIPELINE
        </h1>
        <p className="text-muted-foreground mt-1 font-mono text-sm">
          Ingest raw documents and generate protected structures matching your
          Go compiler spec
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload & Loop Controls Column */}
        <div className="space-y-6">
          <Card className="bg-card/50 border-border backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
                <Upload className="text-primary h-4 w-4" />
                Target Document
              </CardTitle>
              <CardDescription className="font-mono text-xs">
                Upload exactly one PDF file for isolated parsing execution
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                {...getRootProps()}
                className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                  activeFile !== null
                    ? "border-muted bg-muted/10 cursor-not-allowed opacity-60"
                    : isDragActive
                      ? "border-primary bg-primary/10 cursor-pointer"
                      : "border-border hover:border-primary/50 cursor-pointer"
                }`}
              >
                <input {...getInputProps()} />
                <FileText className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
                {activeFile !== null ? (
                  <p className="text-muted-foreground font-mono text-sm">
                    Slot occupied. Remove file to replace.
                  </p>
                ) : isDragActive ? (
                  <p className="text-primary font-mono text-sm">
                    Release to upload payload...
                  </p>
                ) : (
                  <>
                    <p className="text-foreground font-mono text-sm">
                      Drop file or click to select
                    </p>
                    <p className="text-muted-foreground mt-1 font-mono text-xs">
                      Single PDF constraints active
                    </p>
                  </>
                )}
              </div>

              {activeFile !== null && (
                <div className="space-y-2">
                  <Label className="font-mono text-xs tracking-wider uppercase">
                    Active Target Payload
                  </Label>
                  <div className="bg-secondary/50 border-border flex items-center justify-between rounded-md border p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileText className="text-primary h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm">
                          {activeFile.name}
                        </p>
                        <p className="text-muted-foreground font-mono text-xs">
                          {formatFileSize(activeFile.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {activeFile.status === "pending" && (
                        <Badge variant="outline" className="font-mono text-xs">
                          Ready
                        </Badge>
                      )}
                      {activeFile.status === "processing" && (
                        <Badge className="bg-accent text-accent-foreground font-mono text-xs">
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                          Running Pass
                        </Badge>
                      )}
                      {activeFile.status === "complete" && (
                        <Badge className="bg-green-600 font-mono text-xs text-white">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Complete
                        </Badge>
                      )}
                      {activeFile.status === "pending" && (
                        <button
                          onClick={clearFile}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      {activeFile.status === "complete" && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 px-2"
                          onClick={clearFile}
                        >
                          <X className="mr-1 h-3 w-3" /> Clear
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Configuration Parameters Group */}
          <Card className="bg-card/50 border-border backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
                <RefreshCw className="text-primary h-4 w-4" />
                Runtime Execution Loops
              </CardTitle>
              <CardDescription className="font-mono text-xs">
                Specify precise processing loop iteration structures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label className="font-mono text-xs tracking-wider uppercase">
                  Analysis Iterations
                </Label>

                <div className="flex max-w-[200px] items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 shrink-0"
                    onClick={() => adjustIterations(-1)}
                    disabled={isProcessing || iterations <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>

                  <Input
                    type="number"
                    className="h-8 text-center font-mono text-sm"
                    value={iterations}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 1;
                      setIterations(Math.max(1, Math.min(100, val)));
                    }}
                    min={1}
                    max={100}
                    disabled={isProcessing}
                  />

                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 shrink-0"
                    onClick={() => adjustIterations(1)}
                    disabled={isProcessing || iterations >= 100}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <p className="text-muted-foreground font-mono text-[11px] leading-relaxed">
                  Explicit pass thresholds limit sequential parser loop depth.
                  Range accepted: 1 to 100 runs.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Configuration Structs */}
        <Card className="bg-card/50 border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
              <Settings2 className="text-primary h-4 w-4" />
              Engine Properties Struct
            </CardTitle>
            <CardDescription className="font-mono text-xs">
              Mappable values feeding into your PDFConfig parser runtime
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="geometry" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger
                  value="geometry"
                  className="font-mono text-[10px] sm:text-xs"
                >
                  Layout
                </TabsTrigger>
                <TabsTrigger
                  value="watermark"
                  className="font-mono text-[10px] sm:text-xs"
                >
                  Watermark
                </TabsTrigger>
                <TabsTrigger
                  value="notices"
                  className="font-mono text-[10px] sm:text-xs"
                >
                  Notices
                </TabsTrigger>
                <TabsTrigger
                  value="typography"
                  className="font-mono text-[10px] sm:text-xs"
                >
                  Fonts
                </TabsTrigger>
              </TabsList>

              {/* Geometry Tab */}
              <TabsContent value="geometry" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Page Width (pt)
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.page_width ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "page_width",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Page Height (pt)
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.page_height ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "page_height",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="border-border grid grid-cols-2 gap-4 border-t pt-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Margin Top
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.margin_top ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "margin_top",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Margin Bottom
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.margin_bottom ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "margin_bottom",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Margin Left
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.margin_left ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "margin_left",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Margin Right
                    </Label>
                    <Input
                      type="number"
                      className="font-mono"
                      value={config.margin_right ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "margin_right",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Watermark Tab */}
              <TabsContent value="watermark" className="space-y-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Watermark Arrays (Comma strings)
                  </Label>
                  <Input
                    type="text"
                    className="font-mono"
                    placeholder="Separate values by comma"
                    value={config.watermark_texts?.join(", ") ?? ""}
                    onChange={(e) =>
                      updateConfigField(
                        "watermark_texts",
                        e.target.value.split(",").map((s) => s.trim()),
                      )
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Watermark Angle (°)
                  </Label>
                  <Input
                    type="number"
                    className="font-mono"
                    value={config.watermark_angle ?? ""}
                    onChange={(e) =>
                      updateConfigField(
                        "watermark_angle",
                        parseInt(e.target.value) || 0,
                      )
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Watermark Opacity (0.0 - 1.0)
                  </Label>
                  <Input
                    type="number"
                    step="0.05"
                    className="font-mono"
                    value={config.watermark_opacity ?? ""}
                    onChange={(e) =>
                      updateConfigField(
                        "watermark_opacity",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Watermark Font Size
                  </Label>
                  <Input
                    type="number"
                    className="font-mono"
                    value={config.watermark_font_size ?? ""}
                    onChange={(e) =>
                      updateConfigField(
                        "watermark_font_size",
                        parseFloat(e.target.value) || 0,
                      )
                    }
                  />
                </div>
              </TabsContent>

              {/* Notices Tab */}
              <TabsContent
                value="notices"
                className="max-h-[350px] space-y-3 overflow-y-auto pr-1"
              >
                <div className="border-border space-y-2 border-b pb-3">
                  <Label className="text-primary font-mono text-xs uppercase">
                    Copyright Layer
                  </Label>
                  <Input
                    type="text"
                    className="font-mono text-sm"
                    value={config.copyright_text ?? ""}
                    onChange={(e) =>
                      updateConfigField("copyright_text", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      placeholder="Color Hex"
                      className="font-mono text-xs"
                      value={config.copyright_color ?? ""}
                      onChange={(e) =>
                        updateConfigField("copyright_color", e.target.value)
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Size"
                      className="font-mono text-xs"
                      value={config.copyright_font_size ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "copyright_font_size",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>

                <div className="border-border space-y-2 border-b pb-3">
                  <Label className="text-primary font-mono text-xs uppercase">
                    Warning Header
                  </Label>
                  <Input
                    type="text"
                    className="font-mono text-sm"
                    value={config.warning_title ?? ""}
                    onChange={(e) =>
                      updateConfigField("warning_title", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      placeholder="Color Hex"
                      className="font-mono text-xs"
                      value={config.warning_color ?? ""}
                      onChange={(e) =>
                        updateConfigField("warning_color", e.target.value)
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Size"
                      className="font-mono text-xs"
                      value={config.warning_font_size ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "warning_font_size",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>

                <div className="border-border space-y-2 border-b pb-3">
                  <Label className="text-primary font-mono text-xs uppercase">
                    AI Target Injection String
                  </Label>
                  <Input
                    type="text"
                    className="font-mono text-sm"
                    value={config.ai_warning_text ?? ""}
                    onChange={(e) =>
                      updateConfigField("ai_warning_text", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      placeholder="Color Hex"
                      className="font-mono text-xs"
                      value={config.ai_warning_color ?? ""}
                      onChange={(e) =>
                        updateConfigField("ai_warning_color", e.target.value)
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Size"
                      className="font-mono text-xs"
                      value={config.ai_warning_font_size ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "ai_warning_font_size",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-primary font-mono text-xs uppercase">
                    Official Global Notice
                  </Label>
                  <Input
                    type="text"
                    className="font-mono text-sm"
                    value={config.official_notice ?? ""}
                    onChange={(e) =>
                      updateConfigField("official_notice", e.target.value)
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="text"
                      placeholder="Color Hex"
                      className="font-mono text-xs"
                      value={config.notice_color ?? ""}
                      onChange={(e) =>
                        updateConfigField("notice_color", e.target.value)
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Size"
                      className="font-mono text-xs"
                      value={config.notice_font_size ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "notice_font_size",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>
              </TabsContent>

              {/* Typography / Custom Tab */}
              <TabsContent value="typography" className="space-y-4">
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Font Register Family
                  </Label>
                  <Input
                    type="text"
                    className="font-mono"
                    value={config.font_name ?? ""}
                    onChange={(e) =>
                      updateConfigField("font_name", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase">
                    Local Font Target Server Path
                  </Label>
                  <Input
                    type="text"
                    className="font-mono"
                    value={config.font_file_path ?? ""}
                    onChange={(e) =>
                      updateConfigField("font_file_path", e.target.value)
                    }
                  />
                </div>
                <div className="border-border grid grid-cols-2 gap-2 border-t pt-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Question Title
                    </Label>
                    <Input
                      type="text"
                      className="font-mono text-xs"
                      value={config.questions_title ?? ""}
                      onChange={(e) =>
                        updateConfigField("questions_title", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Answer Leading Size
                    </Label>
                    <Input
                      type="number"
                      className="font-mono text-xs"
                      value={config.answer_line_height ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "answer_line_height",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Q-Color Code
                    </Label>
                    <Input
                      type="text"
                      className="font-mono text-xs"
                      value={config.question_color ?? ""}
                      onChange={(e) =>
                        updateConfigField("question_color", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-xs uppercase">
                      Q-Font Size
                    </Label>
                    <Input
                      type="number"
                      className="font-mono text-xs"
                      value={config.question_font_size ?? ""}
                      onChange={(e) =>
                        updateConfigField(
                          "question_font_size",
                          parseFloat(e.target.value) || 0,
                        )
                      }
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
            {activeFile === null ? (
              "Pipeline idle: Load a payload"
            ) : (
              <>
                Target:{" "}
                <span className="text-foreground">{activeFile.name}</span>{" "}
                configured for configuration processing
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={clearFile}
              disabled={activeFile === null || isProcessing}
              className="font-mono text-xs tracking-wider uppercase"
            >
              Clear
            </Button>
            <Button
              onClick={handleSanctify}
              disabled={activeFile === null || isProcessing}
              className="bg-primary text-primary-foreground font-mono text-xs tracking-wider uppercase"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Passes...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-4 w-4" />
                  Compile PDF Pipeline
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
