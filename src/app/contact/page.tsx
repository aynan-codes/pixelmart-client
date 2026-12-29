"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  ArrowRight,
  HelpCircle,
  Globe,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "support@pixelmart.com",
    description: "Send us an email anytime.",
    href: "mailto:support@pixelmart.com",
    card: "bg-[#EDE9FE] dark:bg-[#302448]",
    iconColor: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+880 1700-000000",
    description: "Available during business hours.",
    href: "tel:+8801700000000",
    card: "bg-[#CCFBF1] dark:bg-[#193D37]",
    iconColor: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Chattogram, Bangladesh",
    description: "Serving customers worldwide.",
    href: "https://maps.google.com/?q=Chattogram,Bangladesh",
    card: "bg-[#FED7AA] dark:bg-[#49301F]",
    iconColor: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
  },
];

const faqs = [
  {
    question: "How can I create a PixelMart account?",
    answer:
      "Visit our Register page, enter your details and create your account to get started.",
  },
  {
    question: "How can I become a seller?",
    answer:
      "Visit our Become a Seller page and follow the seller application process.",
  },
  {
    question: "How can I get help with a purchase?",
    answer:
      "Contact our support team with your order details so we can help you.",
  },
  {
    question: "Can I sell digital products on PixelMart?",
    answer:
      "Yes! You can apply to become a seller and showcase your digital products after approval.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    toast.success("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="overflow-hidden text-gray-900 dark:text-white">

      {/* Hero Banner */}
      <section className="bg-[#EDE9FE] px-4 py-8 dark:bg-[#211A35] sm:px-6 lg:px-8">
        <div
          className="relative mx-auto flex min-h-[420px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center px-6 py-16 text-white shadow-xl sm:px-12 lg:min-h-[470px] lg:px-20"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.82) 50%, rgba(15,23,42,0.25) 100%), url('https://images.unsplash.com/photo-1525186402429-b4ff38bedec6?w=1800&auto=format&fit=crop&q=85')",
          }}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-purple-400/30 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
              <MessageCircle size={18} />
              Contact PixelMart
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              We'd Love to{" "}
              <span className="text-cyan-300">Hear From You</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 sm:text-lg">
              Have a question, need assistance or want to share feedback?
              Our team is here to help you with your PixelMart experience.
            </p>

            <Link
              href="#contact-form"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-purple-700"
            >
              Send Us a Message <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="bg-[#CFFAFE] px-6 py-20 dark:bg-[#12343B]">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold tracking-widest text-cyan-800 dark:text-cyan-300">
              GET IN TOUCH
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Contact Information
            </h2>

            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
              Choose your preferred way to connect with the PixelMart team.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.title === "Our Location" ? "_blank" : undefined}
                  rel={item.title === "Our Location" ? "noreferrer" : undefined}
                  className={`rounded-2xl border border-white/70 p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-white/10 ${item.card}`}
                >
                  <div
                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${item.iconColor}`}
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 break-words font-semibold text-purple-700 dark:text-cyan-300">
                    {item.value}
                  </p>

                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                    {item.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="bg-[#FFEDD5] px-6 py-20 dark:bg-[#30251D]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <p className="font-semibold tracking-widest text-orange-700 dark:text-orange-300">
              SEND US A MESSAGE
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Let's Start a Conversation
            </h2>

            <p className="mt-6 leading-8 text-gray-700 dark:text-gray-300">
              We appreciate your interest in PixelMart. Whether you are a
              buyer, seller or visitor, feel free to reach out. We would be
              happy to hear your questions, suggestions and feedback.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300">
                  <Headphones size={24} />
                </div>

                <div>
                  <h3 className="font-bold">Customer Support</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-400">
                    Get assistance with your purchases and account.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  <Clock size={24} />
                </div>

                <div>
                  <h3 className="font-bold">Support Hours</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-400">
                    Saturday – Thursday | 9:00 AM – 6:00 PM (Bangladesh Time)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-100 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300">
                  <Globe size={24} />
                </div>

                <div>
                  <h3 className="font-bold">Worldwide Community</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-700 dark:text-gray-400">
                    Connecting digital creators and customers everywhere.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-orange-200 bg-white p-7 shadow-xl sm:p-10 dark:border-orange-900 dark:bg-[#211B24]">
            <h3 className="text-2xl font-bold">Send a Message</h3>

            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Fill out the form below and let us know how we can help.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-gray-600 dark:bg-slate-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-gray-600 dark:bg-slate-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="What is your message about?"
                  value={formData.subject}
                  onChange={(event) =>
                    setFormData({ ...formData, subject: event.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-gray-600 dark:bg-slate-900"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  rows={5}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({ ...formData, message: event.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 dark:border-gray-600 dark:bg-slate-900"
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                Send Message <Send size={19} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-500 dark:text-gray-400">
                By submitting this form, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-purple-600 underline dark:text-cyan-400"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FCE7F3] px-6 py-20 dark:bg-[#2D1B2B]">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300">
              <HelpCircle size={30} />
            </div>

            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
              Find quick answers to some common questions about PixelMart.
            </p>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-pink-200 bg-[#FFF1F7] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-pink-900 dark:bg-[#3B2537]"
              >
                <h3 className="flex items-start gap-3 font-bold">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-100 text-sm text-pink-600 dark:bg-pink-500/20 dark:text-pink-300">
                    {index + 1}
                  </span>

                  {faq.question}
                </h3>

                <p className="mt-3 pl-11 text-sm leading-7 text-gray-700 dark:text-gray-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#FEF9C3] px-4 py-20 dark:bg-[#302B1A] sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 to-cyan-600 px-7 py-14 text-center text-white shadow-xl sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-pink-400/30 blur-3xl" />

          <div className="relative z-10">
            <MessageCircle size={42} className="mx-auto" />

            <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
              Still Have Questions?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-purple-100">
              We are always happy to help. Explore our marketplace or start
              your journey as a PixelMart seller.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/explore"
                className="rounded-xl bg-white px-7 py-3.5 font-bold text-purple-700 transition hover:-translate-y-1 hover:bg-gray-100"
              >
                Explore Products
              </Link>

              <Link
                href="/become-seller"
                className="rounded-xl border border-white/60 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}