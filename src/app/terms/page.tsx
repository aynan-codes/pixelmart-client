import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Read the terms and conditions for using PixelMart.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using PixelMart, you agree to follow these Terms & Conditions. If you do not agree with these terms, please do not use the platform.",
  },
  {
    title: "2. User Accounts",
    content:
      "Users are responsible for providing accurate account information and keeping their login credentials secure. You are responsible for activities performed through your account.",
  },
  {
    title: "3. Buyer Responsibilities",
    content:
      "Buyers should review product descriptions, features, compatibility, and licensing information before making a purchase. Purchased digital products must be used according to the license provided by the seller.",
  },
  {
    title: "4. Seller Responsibilities",
    content:
      "Sellers must provide accurate product information and have the necessary rights to distribute their uploaded content. Sellers must not upload stolen, misleading, illegal, or infringing materials.",
  },
  {
    title: "5. Products and Intellectual Property",
    content:
      "Digital products remain the intellectual property of their respective owners. Purchasing a product does not automatically transfer copyright or ownership unless explicitly stated in its license.",
  },
  {
    title: "6. Payments and Refunds",
    content:
      "Payments may be processed through supported third-party payment providers. Refund eligibility may depend on the product license, applicable law, and the marketplace refund policy.",
  },
  {
    title: "7. Prohibited Activities",
    content:
      "Users must not attempt unauthorized access, distribute malicious software, manipulate reviews, engage in fraudulent transactions, or misuse the marketplace.",
  },
  {
    title: "8. Account Suspension",
    content:
      "PixelMart may restrict or suspend accounts that violate these terms, misuse the platform, or create security risks, subject to applicable laws and policies.",
  },
  {
    title: "9. Limitation of Liability",
    content:
      "PixelMart is provided on an as-available basis. To the extent permitted by applicable law, we are not responsible for indirect losses resulting from the use of third-party products or services.",
  },
  {
    title: "10. Changes to These Terms",
    content:
      "We may revise these terms as the platform evolves. Updated terms will be published on this page, and continued use of the platform after changes means you accept the revised terms.",
  },
  {
    title: "11. Contact Information",
    content:
      "If you have questions about these Terms & Conditions, please contact our support team through the PixelMart Contact page.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <span className="mb-4 inline-block rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
            Legal Information
          </span>

          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Terms & <span className="text-purple-600">Conditions</span>
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Please read these terms carefully before using PixelMart.
          </p>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500">
            Last updated: December 20, 2026
          </p>
        </header>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10 dark:border-gray-700 dark:bg-slate-900">
          <p className="mb-8 leading-7 text-gray-600 dark:text-gray-300">
            These Terms & Conditions govern your access to and use of PixelMart,
            a digital product marketplace where buyers can discover products
            and creators can offer their digital work.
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