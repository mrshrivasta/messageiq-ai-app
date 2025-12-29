export default function DisclaimerPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Disclaimer
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-12">
          Last updated: December 29, 2024
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              AI-Generated Content
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              MessageIQ AI uses artificial intelligence to analyze text and provide suggestions. 
              While we strive for accuracy, AI-generated content may not always be perfect. 
              Users should review all suggestions before using them in professional or personal 
              communications.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Not Professional Advice
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              The analysis and suggestions provided by MessageIQ AI do not constitute professional 
              communication, legal, or psychological advice. For critical communications, we 
              recommend consulting with appropriate professionals.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Accuracy Limitations
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              While our AI is trained on extensive data, it may not correctly interpret context, 
              cultural nuances, sarcasm, or specialized terminology in all cases. The tone and 
              risk assessments are probabilistic estimates, not guarantees.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              User Responsibility
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Users are solely responsible for the messages they send and any consequences 
              that may arise from their communications. MessageIQ AI provides tools to help, 
              but the final decision on what to communicate rests with the user.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              No Guarantee of Results
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              We do not guarantee that using MessageIQ AI will result in improved communication 
              outcomes. Many factors affect how messages are received, including context, 
              relationships, and individual interpretation.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Third-Party Services
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              MessageIQ AI uses Google Gemini AI for analysis. We are not responsible for any 
              changes, outages, or issues with third-party services that may affect our service.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
