export default function PrivacyPage() {
  return (
    <div className="bg-[#fafafa] dark:bg-zinc-950 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">
          Privacy Policy
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-12">
          Last updated: December 29, 2024
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              1. Introduction
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              MessageIQ AI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your 
              information when you use our AI-powered communication analysis service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              2. Information We Collect
            </h2>
            <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
              Information You Provide
            </h3>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 mb-4 space-y-2">
              <li>Messages you submit for analysis (processed in real-time, not stored)</li>
              <li>Account information if you create an account (email, name)</li>
              <li>Feedback and correspondence you send to us</li>
            </ul>
            <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">
              Automatically Collected Information
            </h3>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>Device and browser information</li>
              <li>IP address and location data</li>
              <li>Usage patterns and analytics</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>To provide and improve our message analysis service</li>
              <li>To respond to your inquiries and support requests</li>
              <li>To send service-related communications</li>
              <li>To detect and prevent fraud or abuse</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              4. Data Retention
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Messages submitted for analysis are processed in real-time and are NOT stored 
              on our servers. We do not retain the content of your messages. Account data 
              is retained until you request deletion.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              5. Data Sharing
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              We do not sell your personal information. We may share data with:
            </p>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>Service providers (Google Cloud for AI processing)</li>
              <li>Legal authorities when required by law</li>
              <li>Business partners with your consent</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              6. Your Rights
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-slate-600 dark:text-slate-400 space-y-2">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              7. Contact Us
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              For privacy-related inquiries, please contact us at privacy@messageiq.ai
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
