import Link from "next/link";

const demoResponses = [
  {
    model: "Claude Sonnet",
    color: "#8b5cf6",
    time: "1.2s",
    tokens: 847,
    text: "To implement a binary search in Python, you can use a recursive or iterative approach. Here's a clean iterative implementation:\n\n```python\ndef binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n```\n\nThis runs in O(log n) time complexity.",
  },
  {
    model: "GPT-4.1",
    color: "#10b981",
    time: "1.8s",
    tokens: 923,
    text: "Binary search is an efficient algorithm for finding an element in a sorted array. Here's how you can implement it:\n\n```python\ndef binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = left + (right - left) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n```\n\nNote: I use `left + (right - left) // 2` to prevent potential integer overflow.",
  },
  {
    model: "Grok",
    color: "#f59e0b",
    time: "0.9s",
    tokens: 712,
    text: "Here's a binary search — dead simple:\n\n```python\ndef binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) >> 1\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n```\n\nUses bit shift for the division. O(log n). Gets the job done.",
  },
];

const useCases = [
  {
    title: "Developers",
    description:
      "Compare code generation, debugging, and architectural advice across models to pick the best coding assistant.",
    icon: "{ }",
  },
  {
    title: "Marketers",
    description:
      "Test ad copy, email subject lines, and social posts across models to find the most compelling output.",
    icon: "M",
  },
  {
    title: "Researchers",
    description:
      "Evaluate factual accuracy, citation quality, and depth of analysis from different AI models side by side.",
    icon: "R",
  },
  {
    title: "Writers",
    description:
      "Compare creative writing, tone matching, and editorial suggestions to find your ideal writing partner.",
    icon: "W",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Senior Engineer @ Stripe",
    text: "PromptLab saved me hours of switching between tabs. I found that Claude handles my refactoring prompts best, but GPT wins for regex. Now I know which to use.",
  },
  {
    name: "Marcus Johnson",
    role: "Content Lead @ HubSpot",
    text: "We tested 200+ marketing prompts across all three models. The side-by-side comparison made it obvious which model nails our brand voice. Worth every penny.",
  },
  {
    name: "Dr. Priya Patel",
    role: "AI Researcher @ MIT",
    text: "For my research on LLM behavior, PromptLab is indispensable. Running identical prompts across models and comparing outputs in one view is a game-changer.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        <div className="text-xl font-bold tracking-tight">
          <span className="text-accent">Prompt</span>Lab
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/app"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            App
          </Link>
          <Link href="/signup" className="btn-primary text-sm !py-2 !px-5">
            Try Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 pt-20 pb-16 max-w-4xl mx-auto">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
          Test prompts across 3 AI models simultaneously
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-6">
          Which AI Model Actually
          <br />
          <span className="text-accent">Works Best</span> for You?
        </h1>
        <p className="text-lg text-foreground/60 max-w-2xl mb-10 leading-relaxed">
          Stop guessing. PromptLab runs your prompt across Claude, Grok, and GPT
          at the same time so you can see the difference instantly.
        </p>
        <div className="flex gap-4 mb-4">
          <Link href="/signup" className="btn-primary text-base">
            Try Free for 7 Days
          </Link>
          <Link
            href="/app"
            className="px-8 py-3 rounded-xl border border-foreground/10 text-foreground/70 hover:text-foreground hover:border-foreground/20 transition-all font-medium"
          >
            View Demo
          </Link>
        </div>
        <p className="text-sm text-foreground/40">
          $15/month after trial &middot; Cancel anytime
        </p>
      </section>

      {/* Demo Mockup */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="glass-card glow p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="glass-surface px-4 py-2.5 flex-1 text-sm text-foreground/50 font-mono">
              &quot;Write a binary search function in Python&quot;
            </div>
            <button className="btn-primary text-sm !py-2.5">Run All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {demoResponses.map((r) => (
              <div key={r.model} className="glass-surface p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: r.color }}
                    />
                    <span className="font-semibold text-sm">{r.model}</span>
                  </div>
                  <span className="text-xs text-foreground/40">{r.time}</span>
                </div>
                <pre className="text-xs text-foreground/70 whitespace-pre-wrap leading-relaxed mb-3 max-h-48 overflow-hidden">
                  {r.text}
                </pre>
                <div className="flex items-center justify-between text-xs text-foreground/40 pt-2 border-t border-foreground/5">
                  <span>{r.tokens} tokens</span>
                  <span className="text-accent cursor-pointer hover:text-accent-hover">
                    Copy
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="px-6 py-24 max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center mb-4">
          Built for Every Use Case
        </h2>
        <p className="text-center text-foreground/50 mb-14 max-w-xl mx-auto">
          Whether you&apos;re writing code, crafting copy, or conducting
          research — see which model delivers the best results.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases.map((uc) => (
            <div key={uc.title} className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-accent/15 text-accent flex items-center justify-center font-mono font-bold text-sm mb-4">
                {uc.icon}
              </div>
              <h3 className="font-semibold mb-2">{uc.title}</h3>
              <p className="text-sm text-foreground/50 leading-relaxed">
                {uc.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-24 max-w-3xl mx-auto w-full text-center">
        <h2 className="text-3xl font-bold mb-4">Simple, Fair Pricing</h2>
        <p className="text-foreground/50 mb-12">
          One plan. Everything included. No surprises.
        </p>
        <div className="glass-card glow p-10 max-w-md mx-auto">
          <div className="text-sm text-accent font-medium mb-2">Pro Plan</div>
          <div className="flex items-baseline justify-center gap-1 mb-2">
            <span className="text-5xl font-bold">$15</span>
            <span className="text-foreground/50">/month</span>
          </div>
          <p className="text-sm text-foreground/40 mb-8">
            7-day free trial included
          </p>
          <ul className="text-left space-y-3 mb-10 text-sm">
            {[
              "Unlimited prompt comparisons",
              "All models: Claude, GPT-4.1, Grok",
              "Response time & token analytics",
              "Prompt history & saved results",
              "Priority support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-accent text-base">&#10003;</span>
                <span className="text-foreground/70">{f}</span>
              </li>
            ))}
          </ul>
          <Link href="/signup" className="btn-primary w-full block text-center">
            Start Free Trial
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-bold text-center mb-14">
          Loved by Power Users
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card p-6">
              <p className="text-sm text-foreground/70 leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-foreground/40">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Find Your Best AI?
        </h2>
        <p className="text-foreground/50 mb-8 max-w-lg mx-auto">
          Join thousands of developers, marketers, and researchers who use
          PromptLab to make smarter model choices.
        </p>
        <Link href="/signup" className="btn-primary text-lg">
          Try Free for 7 Days
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-foreground/5 mt-auto py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-foreground/30">
          <div>
            <span className="text-accent font-semibold">Prompt</span>Lab
            &copy; 2026
          </div>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
