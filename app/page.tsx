export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          AI-Powered Hiring Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Unconscious Bias<br />
          <span className="text-[#58a6ff]">in Interview Questions</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste your interview questions or notes and get instant AI analysis — biased phrases flagged, neutral alternatives suggested, and diversity metrics tracked over time.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $15/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No credit card required to try.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {['Real-time bias detection','Neutral language suggestions','Diversity metrics dashboard','OpenAI-powered analysis'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-1.5 rounded-full">{f}</span>
          ))}
        </div>

        {/* Mock UI preview */}
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-left">
          <p className="text-xs text-[#8b949e] mb-3 uppercase tracking-wider">Sample Analysis</p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-red-400 flex-shrink-0"></span>
              <div>
                <p className="text-sm text-white">&ldquo;Are you a culture fit for our young, energetic team?&rdquo;</p>
                <p className="text-xs text-red-400 mt-0.5">Age bias detected — implies preference for younger candidates</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-[#58a6ff] flex-shrink-0"></span>
              <div>
                <p className="text-sm text-[#58a6ff]">Suggestion: &ldquo;How do you align with our team&apos;s collaborative values?&rdquo;</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-red-400 flex-shrink-0"></span>
              <div>
                <p className="text-sm text-white">&ldquo;Do you have a family that might affect your availability?&rdquo;</p>
                <p className="text-xs text-red-400 mt-0.5">Gender/family bias — illegal in many jurisdictions</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-[#58a6ff] flex-shrink-0"></span>
              <div>
                <p className="text-sm text-[#58a6ff]">Suggestion: &ldquo;Are you able to meet the schedule requirements for this role?&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-7 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month per workspace</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-7 text-left">
            {[
              'Unlimited bias analyses',
              'AI-powered neutral suggestions',
              'Diversity metrics dashboard',
              'Export reports as PDF',
              'Team collaboration (up to 5 seats)',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">&#10003;</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">How does the bias detection work?</p>
            <p className="text-sm text-[#8b949e]">We send your interview content to OpenAI&apos;s API with a specialized prompt trained on EEOC guidelines and HR best practices. Results are returned in seconds with specific flags and rewrites.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">Is my interview data kept private?</p>
            <p className="text-sm text-[#8b949e]">Yes. Your data is never stored permanently or used for training. Each analysis is processed in real-time and discarded. We never share your content with third parties.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <p className="font-semibold text-white mb-1">Can I cancel my subscription anytime?</p>
            <p className="text-sm text-[#8b949e]">Absolutely. Cancel from your billing portal at any time with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Interview Bias Detector. Built for fair hiring.
      </footer>
    </main>
  )
}
