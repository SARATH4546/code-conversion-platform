import { useState } from "react";
import { Copy, Check, Trash2, ArrowRightLeft, Info } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ConversionModeSelector } from "@/components/ConversionModeSelector";
import { CodeEditor } from "@/components/CodeEditor";
import { ConvertButton } from "@/components/ConvertButton";
import { convertCode } from "@/lib/codeConverter";
import { toast } from "sonner";

const sampleCode = `def greet(name):
    print(f"Hello, {name}!")
    return True

for i in range(5):
    if i % 2 == 0:
        print(f"{i} is even")
    else:
        print(f"{i} is odd")

greet("World")`;

export default function Index() {
  const [sourceLanguage, setSourceLanguage] = useState("python");
  const [targetLanguage, setTargetLanguage] = useState("javascript");
  const [conversionMode, setConversionMode] = useState("idiomatic");
  const [sourceCode, setSourceCode] = useState(sampleCode);
  const [convertedCode, setConvertedCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [warnings, setWarnings] = useState<string[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleConvert = async () => {
    if (!sourceCode.trim()) {
      toast.error("Please enter some code to convert");
      return;
    }

    setIsConverting(true);
    
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 800));

    const result = convertCode(sourceCode, sourceLanguage, targetLanguage, conversionMode);
    setConvertedCode(result.code);
    setExplanation(result.explanation);
    setWarnings(result.warnings);
    setIsConverting(false);
    
    toast.success("Code converted successfully!");
  };

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    if (convertedCode) {
      setSourceCode(convertedCode);
      setConvertedCode("");
      setExplanation("");
      setWarnings([]);
    }
  };

  const handleCopy = async () => {
    if (!convertedCode) return;
    await navigator.clipboard.writeText(convertedCode);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setSourceCode("");
    setConvertedCode("");
    setExplanation("");
    setWarnings([]);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border header-gradient">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center glow-primary-sm">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  Code<span className="text-primary">Polyglot</span>
                </h1>
                <p className="text-sm text-muted-foreground">
                  Offline Code Translation Engine
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 px-3 py-2 rounded-lg border border-border">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Offline Mode Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <LanguageSelector
              value={sourceLanguage}
              onChange={setSourceLanguage}
              label="Source Language"
            />
            <div className="flex justify-center">
              <button
                onClick={handleSwapLanguages}
                className="p-3 rounded-lg border border-border bg-secondary/30 hover:bg-secondary hover:border-primary/50 transition-all"
                title="Swap languages"
              >
                <ArrowRightLeft className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <LanguageSelector
              value={targetLanguage}
              onChange={setTargetLanguage}
              label="Target Language"
            />
          </div>
          <ConversionModeSelector
            value={conversionMode}
            onChange={setConversionMode}
          />
        </div>

        {/* Code Editors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Source Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Source Code
              </h2>
              <button
                onClick={handleClear}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
            </div>
            <div className="h-[400px] animate-fade-in">
              <CodeEditor
                value={sourceCode}
                onChange={setSourceCode}
                language={sourceLanguage}
                placeholder="Paste your source code here..."
              />
            </div>
          </div>

          {/* Target Editor */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Converted Code
              </h2>
              <button
                onClick={handleCopy}
                disabled={!convertedCode}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <div className="h-[400px] animate-fade-in">
              <CodeEditor
                value={convertedCode}
                language={targetLanguage}
                readOnly
                placeholder="Converted code will appear here..."
              />
            </div>
          </div>
        </div>

        {/* Convert Button */}
        <div className="max-w-md mx-auto mb-8">
          <ConvertButton
            onClick={handleConvert}
            isLoading={isConverting}
            disabled={!sourceCode.trim()}
          />
        </div>

        {/* Explanation & Warnings */}
        {(explanation || warnings.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
            {explanation && (
              <div className="p-4 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-4 h-4 text-primary" />
                  <h3 className="font-medium text-foreground">Explanation</h3>
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {explanation}
                </p>
              </div>
            )}
            {warnings.length > 0 && (
              <div className="p-4 rounded-lg border border-yellow-500/30 bg-yellow-500/5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-yellow-500">⚠️</span>
                  <h3 className="font-medium text-yellow-500">Warnings</h3>
                </div>
                <ul className="space-y-1">
                  {warnings.map((warning, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      • {warning}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-muted-foreground">
            🔒 100% Offline • No API Keys Required • AST-Based Translation
          </p>
        </div>
      </footer>
    </div>
  );
}
