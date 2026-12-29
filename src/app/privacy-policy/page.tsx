import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how PixelMart collects, uses, and protects your information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you use PixelMart, we may collect information such as your name, email address, account details, and information you provide when purchasing or selling digital products.",
  },
  {
    title: "2. How We Use Your Information",
    content:
      "We use collected information to provide and improve our services, manage accounts, process orders, communicate with users, and maintain marketplace security.",
  },
  {
    title: "3. Payments and Transactions",
    content:
      "Payments may be processed through third-party payment providers. PixelMart does not intend to store your complete payment card details on its own servers.",
  },
  {
    title: "4. Cookies and Technologies",
    content:
      "PixelMart may use cookies and similar technologies to remember preferences, improve website functionality, and understand how visitors use the platform.",
  },
  {
    title: "5. Information Sharing",
    content:
      "We do not sell personal information. Information may be shared with service providers when necessary to operate the marketplace, process transactions, or comply with legal obligations.",
  },
  {
    title: "6. Data Security",
    content:
      "We take reasonable measures to protect information from unauthorized access, alteration, disclosure, or destruction. However, no online service can guarantee absolute security.",
  },
  {
    title: "7. Your Choices",
    content:
      "You may review or update certain account information through your profile. You can also contact our support team regarding privacy-related questions or requests.",
  },
  {
    title: "8. Third-Party Services",
    content:
      "Our platform may contain links to third-party websites or services. Their privacy practices are governed by their own policies, not this Privacy Policy.",
  },
  {
    title: "9. Changes to This Policy",
    content:
      "We may update this Privacy Policy when our services or practices change. Any updated version will be published on this page with a revised update date.",
  },
  {
    title: "10. Contact Us",
    content:
      "If you have questions about this Privacy Policy, please contact the PixelMart support team through our Contact page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <span className="mb-4 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700 dark:bg-purple-500/10 dark:text-purple-300">
            Legal Information
          </span>

          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Privacy <span className="text-purple-600">Policy</span>
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Your privacy matters to us. Learn how PixelMart handles your
            information.
          </p>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500">
            Last updated: December 20, 2026
          </p>
        </header>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 dark:border-gray-700 dark:bg-slate-900">
          <p className="mb-8 leading-7 text-gray-600 dark:text-gray-300">
            This Privacy Policy explains how PixelMart collects, uses,
            stores, and protects information when you visit or use our digital
            product marketplace. By using our platform, you acknowledge this
            policy.
          </p>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                  {section.title}
                </h2>

                <p className="leading-7 text-gray-600 dark:text-gray-400">
                  {section.content}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}