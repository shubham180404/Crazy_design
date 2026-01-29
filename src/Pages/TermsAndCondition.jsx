import { motion } from "framer-motion";

export default function TermsAndConditions() {
  return (
    <section className="min-h-screen bg-black text-white px-6 pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto">
        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest mb-6">
          TERMS & <span className="text-rose-500">CONDITIONS</span>
        </h1>

        <p className="text-gray-400 mb-10">Last updated: January 2026</p>

        {/* CONTENT */}
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p>
            Welcome to{" "}
            <span className="text-white font-semibold">Crazy Design</span>. By
            accessing or using our website, you agree to be bound by the
            following Terms and Conditions. If you do not agree, please do not
            use our services.
          </p>

          {/* SECTION */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              1. Use of Website
            </h2>
            <p>
              You agree to use this website only for lawful purposes and in a
              way that does not infringe on the rights of others or restrict
              their use of the website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              2. Intellectual Property
            </h2>
            <p>
              All content, designs, logos, images, and graphics on this website
              are the property of Crazy Design and may not be copied,
              reproduced, or distributed without prior written permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              3. Product Information
            </h2>
            <p>
              We make every effort to display accurate product information.
              However, we do not guarantee that product descriptions, images,
              pricing, or availability are error-free.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              4. Orders & Payments
            </h2>
            <p>
              By placing an order, you agree to provide accurate and complete
              information. We reserve the right to cancel or refuse any order
              for any reason, including suspected fraud or unauthorized
              activity.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              5. Limitation of Liability
            </h2>
            <p>
              Crazy Design shall not be liable for any direct, indirect,
              incidental, or consequential damages resulting from the use or
              inability to use our website or products.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              6. User Content
            </h2>
            <p>
              If you submit any content or feedback to us, you grant Crazy
              Design the right to use, reproduce, and publish it without
              compensation.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              7. Changes to Terms
            </h2>
            <p>
              We may update these Terms and Conditions at any time. Continued
              use of the website after changes are posted constitutes your
              acceptance of the revised terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              8. Governing Law
            </h2>
            <p>
              These Terms and Conditions are governed by and interpreted in
              accordance with the laws of India.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              9. Contact Information
            </h2>
            <p>
              If you have any questions regarding these Terms and Conditions,
              please contact us at:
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
