import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <section className="min-h-screen bg-black text-white px-6 pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-6">
          PRIVACY <span className="text-rose-500">POLICY</span>
        </h1>

        <p className="text-gray-400 mb-10">Last updated: January 2026</p>

        {/* CONTENT */}
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            At <span className="text-white font-semibold">Crazy Design</span>,
            we respect your privacy and are committed to protecting your
            personal information. This Privacy Policy explains how we collect,
            use, and safeguard your data when you visit our website.
          </p>

          {/* SECTION */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              1. Information We Collect
            </h2>
            <p>
              We may collect personal information such as your name, email
              address, phone number, and any message you submit through our
              contact forms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>To respond to your inquiries</li>
              <li>To improve our services and website experience</li>
              <li>To communicate updates, offers, or important notices</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              3. Data Protection
            </h2>
            <p>
              We implement appropriate security measures to protect your
              personal data. However, no method of transmission over the
              internet is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              4. Cookies
            </h2>
            <p>
              Our website may use cookies to enhance user experience. You can
              choose to disable cookies through your browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              5. Third-Party Services
            </h2>
            <p>
              We do not sell, trade, or rent your personal information to third
              parties. Some third-party tools (like analytics or hosting
              services) may have access to limited data as required to operate.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              6. Your Rights
            </h2>
            <p>
              You have the right to request access, correction, or deletion of
              your personal data. To do so, please contact us directly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              7. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page with an updated revision date.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              8. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, you can
              contact us at:
            </p>
            <p className="mt-2 text-rose-500 font-medium">
              shubhamshah1844@gmail.com
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
