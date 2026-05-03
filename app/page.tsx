export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For remote team leads &amp; product managers
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Never lose context in<br />
          <span className="text-[#58a6ff]">long Slack threads</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          ThreadKeeper automatically summarizes Slack threads and surfaces key decisions and action items the moment you rejoin a conversation — no more scrolling through hundreds of messages.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get instant access — $12/mo
        </a>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#8b949e]">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">AI Summaries</div>
            <div>Catch up on any thread in seconds with GPT-powered digests</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">Action Items</div>
            <div>Automatically extracted tasks and decisions, ready to act on</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">Live Tracking</div>
            <div>Webhooks keep summaries fresh as threads evolve</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 text-sm mb-8">
            {[
              "Unlimited Slack workspace connections",
              "AI summaries for all monitored threads",
              "Action item &amp; decision extraction",
              "Real-time webhook updates",
              "Dashboard with thread history",
              "Email digest of daily highlights",
            ].map((f, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start for $12/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does ThreadKeeper connect to Slack?",
              a: "You install the ThreadKeeper Slack app to your workspace. It uses Slack's Events API and webhooks to monitor threads you choose, with read-only permissions by default.",
            },
            {
              q: "Is my Slack data stored securely?",
              a: "Thread content is processed by OpenAI to generate summaries and then stored encrypted. We never sell your data and you can delete everything at any time from your dashboard.",
            },
            {
              q: "Can I choose which threads to track?",
              a: "Yes. You control exactly which channels and threads ThreadKeeper monitors. You can add or remove threads from your dashboard at any time.",
            },
          ].map(({ q, a }, i) => (
            <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} ThreadKeeper. All rights reserved.
      </footer>
    </main>
  )
}
