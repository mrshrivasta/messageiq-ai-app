export default function DataUsagePage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Data Usage Policy
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-12">
          Last updated: December 29, 2024
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              How We Handle Your Messages
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              When you submit a message for analysis, it is processed in real-time by our 
              AI system. Your message content is NOT stored on our servers after processing. 
              We do not retain, archive, or use your messages for any purpose beyond providing 
              immediate analysis.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Data Processing Flow
            </h2>
            <ol className="list-decimal pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>You submit your message through our secure interface</li>
              <li>The message is encrypted and sent to Google Gemini AI for analysis</li>
              <li>Analysis results are returned to you immediately</li>
              <li>Your original message is discarded—no copies are retained</li>
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              What We Do NOT Do
            </h2>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>Store your messages in any database</li>
              <li>Use your messages to train AI models</li>
              <li>Share your messages with third parties (except for processing)</li>
              <li>Create profiles based on your message content</li>
              <li>Sell or monetize your message data</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Analytics Data
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              We collect anonymous usage analytics to improve our service. This includes:
            </p>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2 mt-4">
              <li>Number of analyses performed (no content)</li>
              <li>Average message length (aggregated)</li>
              <li>Feature usage patterns</li>
              <li>Error rates and performance metrics</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Third-Party Processing
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Your messages are processed by Google Gemini AI. Google&apos;s data handling for 
              Gemini API is governed by their terms of service and privacy policy. Google 
              states they do not use API data to train their models without explicit consent.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Your Control
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Since we don&apos;t store your messages, there&apos;s nothing to delete. You have 
              complete control over what you submit for analysis. For account-related data, 
              you can request deletion at any time by contacting us.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
