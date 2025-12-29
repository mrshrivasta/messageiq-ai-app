export default function TermsPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Terms of Service
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-12">
          Last updated: December 29, 2024
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              1. Agreement to Terms
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              By accessing or using MessageIQ AI, you agree to be bound by these Terms of Service. 
              If you disagree with any part of the terms, you may not access the service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              2. Description of Service
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              MessageIQ AI provides AI-powered communication analysis tools that help users 
              understand the tone, clarity, and potential risks in their written messages. 
              The service also offers suggested rewrites for different communication contexts.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              3. User Responsibilities
            </h2>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>You must be at least 13 years old to use this service</li>
              <li>You are responsible for all content you submit for analysis</li>
              <li>You must not use the service for illegal or harmful purposes</li>
              <li>You must not attempt to reverse engineer or exploit the service</li>
              <li>You must not submit content that violates third-party rights</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              4. Intellectual Property
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              The service, its original content, features, and functionality are owned by 
              MessageIQ AI and are protected by international copyright, trademark, patent, 
              and other intellectual property laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              5. Disclaimer of Warranties
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              The service is provided &quot;as is&quot; without warranties of any kind. We do not 
              guarantee that AI analysis will be 100% accurate or suitable for all purposes. 
              The suggestions provided should be reviewed before use.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              6. Limitation of Liability
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              MessageIQ AI shall not be liable for any indirect, incidental, special, 
              consequential, or punitive damages resulting from your use or inability to 
              use the service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              7. Modifications to Service
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              We reserve the right to modify or discontinue the service at any time without 
              notice. We shall not be liable to you or any third party for any modification, 
              suspension, or discontinuance of the service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              8. Governing Law
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              These Terms shall be governed by the laws of the State of California, United 
              States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              9. Contact Information
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              For questions about these Terms, please contact us at legal@messageiq.ai
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
