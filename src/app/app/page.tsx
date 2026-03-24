"use client";

import { useState } from "react";
import Link from "next/link";

interface ModelResult {
  model: string;
  color: string;
  text: string;
  time: number;
  tokens: number;
  rating: number;
}

interface HistoryEntry {
  prompt: string;
  timestamp: number;
}

const MODELS = [
  { id: "claude", name: "Claude Sonnet", color: "#8b5cf6" },
  { id: "gpt", name: "GPT-4.1", color: "#10b981" },
  { id: "grok", name: "Grok", color: "#f59e0b" },
];

const mockResponses: Record<string, { text: string; time: number; tokens: number }> = {
  claude: {
    text: `Here's a well-structured approach to solving this:

First, let me break down the key concepts involved. The solution requires careful consideration of edge cases and performance characteristics.

**Implementation:**
\`\`\`
function solve(input) {
  // Parse and validate input
  const data = parseInput(input);

  // Core algorithm with O(n log n) complexity
  const result = processData(data);

  // Format and return results
  return formatOutput(result);
}
\`\`\`

**Key considerations:**
- Time complexity: O(n log n) due to the sorting step
- Space complexity: O(n) for the auxiliary data structure
- Edge cases: empty input, single element, duplicates

This approach balances readability with performance. The modular structure makes it easy to test each component independently.`,
    time: 1.2,
    tokens: 847,
  },
  gpt: {
    text: `Great question! Let me walk you through a comprehensive solution.

**Step 1: Understanding the Problem**
We need to efficiently process the input while maintaining correctness across all edge cases.

**Step 2: Solution Design**
\`\`\`
function solve(input) {
  // Validate input parameters
  if (!input || input.length === 0) {
    return { error: "Invalid input" };
  }

  // Apply transformation with memoization
  const cache = new Map();
  const result = transform(input, cache);

  return { data: result, cached: cache.size };
}
\`\`\`

**Step 3: Optimization**
I've added memoization to avoid redundant computations. This reduces worst-case time complexity from O(n²) to O(n).

**Additional Notes:**
- Consider using TypeScript for type safety
- Add unit tests for edge cases
- The memoization cache should be bounded in production`,
    time: 1.8,
    tokens: 923,
  },
  grok: {
    text: `Here's the deal — this is simpler than it looks:

\`\`\`
function solve(input) {
  // Skip the ceremony, get to the point
  const result = input
    .filter(Boolean)
    .map(item => process(item))
    .reduce((acc, val) => merge(acc, val), {});

  return result;
}
\`\`\`

That's it. Functional pipeline, clean and composable.

**Why this works:**
- filter(Boolean) strips nulls/undefs in one shot
- map + reduce is your bread and butter for transforms
- No mutation, no side effects, no drama

**Performance:** Linear time O(n), single pass through the data. If you need it faster, you're probably solving the wrong problem.

Ship it.`,
    time: 0.9,
    tokens: 712,
  },
};

function StarRating({
  rating,
  onRate,
}: {
  rating: number;
  onRate: (n: number) => void;
}) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          onClick={() => onRate(n)}
          className={`text-sm transition-colors ${
            n <= rating ? "text-accent" : "text-foreground/20"
          } hover:text-accent`}
        >
          &#9733;
        </button>
      ))}
    </div>
  );
}

export default function AppPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedModels, setSelectedModels] = useState<string[]>([
    "claude",
    "gpt",
    "grok",
  ]);
  const [results, setResults] = useState<ModelResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  function toggleModel(id: string) {
    setSelectedModels((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  }

  async function handleRun() {
    if (!prompt.trim() || selectedModels.length === 0) return;

    setLoading(true);
    setResults([]);
    setRatings({});

    // Simulate API delay with staggered responses
    await new Promise((r) => setTimeout(r, 800));

    const newResults: ModelResult[] = selectedModels.map((modelId) => {
      const model = MODELS.find((m) => m.id === modelId)!;
      const mock = mockResponses[modelId];
      return {
        model: model.name,
        color: model.color,
        text: mock.text,
        time: mock.time + Math.random() * 0.5,
        tokens: mock.tokens + Math.floor(Math.random() * 50),
        rating: 0,
      };
    });

    setResults(newResults);
    setHistory((prev) =>
      [{ prompt, timestamp: Date.now() }, ...prev].slice(0, 10)
    );
    setLoading(false);
  }

  function handleCopy(text: string, model: string) {
    navigator.clipboard.writeText(text);
    setCopied(model);
    setTimeout(() => setCopied(null), 2000);
  }

  function handleRate(model: string, rating: number) {
    setRatings((prev) => ({ ...prev, [model]: rating }));
  }

  function getBestModel() {
    if (results.length === 0) return null;
    const rated = results.filter((r) => ratings[r.model]);
    if (rated.length === 0) {
      // Default recommendation based on speed + token efficiency
      const sorted = [...results].sort(
        (a, b) => a.time / a.tokens - b.time / b.tokens
      );
      return sorted[0];
    }
    return rated.sort((a, b) => (ratings[b.model] || 0) - (ratings[a.model] || 0))[0];
  }

  const best = getBestModel();

  return (
    <div className="flex min-h-screen">
      {/* History Sidebar */}
      <aside
        className={`${
          showHistory ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-30 w-72 glass-card rounded-none border-l-0 border-t-0 border-b-0 p-5 transition-transform lg:translate-x-0 lg:relative lg:flex lg:flex-col`}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-sm">Prompt History</h2>
          <button
            onClick={() => setShowHistory(false)}
            className="text-foreground/40 hover:text-foreground lg:hidden"
          >
            &#10005;
          </button>
        </div>
        {history.length === 0 ? (
          <p className="text-xs text-foreground/30">No prompts yet</p>
        ) : (
          <div className="space-y-2 overflow-y-auto flex-1">
            {history.map((h, i) => (
              <button
                key={i}
                onClick={() => {
                  setPrompt(h.prompt);
                  setShowHistory(false);
                }}
                className="w-full text-left glass-surface p-3 text-xs text-foreground/60 hover:text-foreground/80 transition-colors truncate"
              >
                {h.prompt}
              </button>
            ))}
          </div>
        )}
      </aside>

      {/* Overlay for mobile sidebar */}
      {showHistory && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setShowHistory(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-foreground/5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowHistory(true)}
              className="text-foreground/50 hover:text-foreground lg:hidden"
            >
              &#9776;
            </button>
            <Link href="/" className="text-lg font-bold tracking-tight">
              <span className="text-accent">Prompt</span>Lab
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-foreground/30 hidden sm:inline">
              Demo Mode
            </span>
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
              U
            </div>
          </div>
        </header>

        {/* Prompt Area */}
        <div className="p-6 max-w-6xl mx-auto w-full flex-1">
          <div className="glass-card p-6 mb-6">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your prompt..."
              rows={4}
              className="w-full bg-transparent border-none outline-none resize-none text-foreground placeholder:text-foreground/30 text-sm leading-relaxed font-mono"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.metaKey) handleRun();
              }}
            />
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-foreground/5">
              <div className="flex items-center gap-4">
                {MODELS.map((m) => (
                  <label
                    key={m.id}
                    className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={selectedModels.includes(m.id)}
                      onChange={() => toggleModel(m.id)}
                      className="accent-[#8b5cf6]"
                    />
                    <span className="flex items-center gap-1.5 text-sm text-foreground/60">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: m.color }}
                      />
                      {m.name}
                    </span>
                  </label>
                ))}
              </div>
              <button
                onClick={handleRun}
                disabled={loading || !prompt.trim() || selectedModels.length === 0}
                className="btn-primary text-sm !py-2.5 !px-8 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? "Running..." : "Run Comparison"}
              </button>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {selectedModels.map((id) => {
                const model = MODELS.find((m) => m.id === id)!;
                return (
                  <div key={id} className="glass-card p-5 animate-pulse">
                    <div className="flex items-center gap-2 mb-4">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: model.color }}
                      />
                      <span className="font-semibold text-sm">
                        {model.name}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-foreground/5 rounded w-full" />
                      <div className="h-3 bg-foreground/5 rounded w-4/5" />
                      <div className="h-3 bg-foreground/5 rounded w-3/5" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Results */}
          {results.length > 0 && !loading && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {results.map((r) => (
                  <div key={r.model} className="glass-card p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: r.color }}
                        />
                        <span className="font-semibold text-sm">
                          {r.model}
                        </span>
                      </div>
                      <span className="text-xs text-foreground/40">
                        {r.time.toFixed(1)}s
                      </span>
                    </div>

                    <pre className="text-xs text-foreground/70 whitespace-pre-wrap leading-relaxed mb-4 flex-1 overflow-y-auto max-h-80 font-mono">
                      {r.text}
                    </pre>

                    <div className="pt-3 border-t border-foreground/5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground/40">
                          {r.tokens} tokens
                        </span>
                        <button
                          onClick={() => handleCopy(r.text, r.model)}
                          className="text-xs text-accent hover:text-accent-hover transition-colors"
                        >
                          {copied === r.model ? "Copied!" : "Copy"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground/40">
                          Rate this response
                        </span>
                        <StarRating
                          rating={ratings[r.model] || 0}
                          onRate={(n) => handleRate(r.model, n)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Best Model Recommendation */}
              {best && (
                <div className="glass-card glow p-5 flex items-center gap-4">
                  <div
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: best.color }}
                  />
                  <div>
                    <div className="text-sm font-semibold">
                      Best for this prompt:{" "}
                      <span className="text-accent">{best.model}</span>
                    </div>
                    <p className="text-xs text-foreground/50 mt-0.5">
                      {ratings[best.model]
                        ? `Highest rated by you (${ratings[best.model]}/5 stars)`
                        : `Fastest response at ${best.time.toFixed(1)}s with ${best.tokens} tokens`}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Empty State */}
          {results.length === 0 && !loading && (
            <div className="text-center py-20 text-foreground/20">
              <div className="text-5xl mb-4">&#9881;</div>
              <p className="text-sm">
                Enter a prompt above and click Run to compare models
              </p>
              <p className="text-xs mt-2 text-foreground/15">
                Press &#8984;+Enter to run
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
