import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | SignalRoom",
  description: "Get in touch with the SignalRoom team",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#000000" }}>
      {/* Header */}
      <header
        className="border-b px-6 py-4"
        style={{ borderColor: "#222222", background: "#0a0a0a" }}
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-medium transition-colors"
            style={{ color: "#888888" }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to SignalRoom
          </Link>
          {/* SignalRoom Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-end" style={{ gap: "3px" }}>
              <div
                className="rounded-sm"
                style={{ width: "8px", height: "20px", background: "#FFFFFF" }}
              />
              <div
                className="rounded-sm"
                style={{ width: "8px", height: "28px", background: "#3B9DDD" }}
              />
              <div
                className="rounded-sm"
                style={{ width: "8px", height: "24px", background: "#FFFFFF" }}
              />
            </div>
            <span
              className="text-sm font-semibold tracking-tight"
              style={{ color: "#FFFFFF" }}
            >
              SignalRoom
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">
          {/* Heading */}
          <div className="text-center mb-10">
            <h1
              className="text-3xl font-bold tracking-tight mb-3"
              style={{
                color: "#FFFFFF",
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Get in Touch
            </h1>
            <p
              className="text-base leading-relaxed"
              style={{ color: "#888888" }}
            >
              Have a question or want to work together? Drop me a line.
            </p>
          </div>

          {/* Contact Form */}
          <form
            action="https://formspree.io/f/xnjbjvng"
            method="POST"
            className="space-y-5"
          >
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-2"
                style={{ color: "#FFFFFF" }}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{
                  background: "#111111",
                  border: "1px solid #222222",
                  color: "#FFFFFF",
                }}
              />
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2"
                style={{ color: "#FFFFFF" }}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{
                  background: "#111111",
                  border: "1px solid #222222",
                  color: "#FFFFFF",
                }}
              />
            </div>

            {/* Phone Field */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium mb-2"
                style={{ color: "#FFFFFF" }}
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{
                  background: "#111111",
                  border: "1px solid #222222",
                  color: "#FFFFFF",
                }}
              />
            </div>

            {/* Message Field */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
                style={{ color: "#FFFFFF" }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project or question..."
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all resize-vertical"
                style={{
                  background: "#111111",
                  border: "1px solid #222222",
                  color: "#FFFFFF",
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-sm font-semibold tracking-wide transition-all"
              style={{
                background: "#3B9DDD",
                color: "#FFFFFF",
              }}
            >
              Send Message
            </button>
          </form>

          {/* Footer Credit */}
          <p
            className="text-center text-xs mt-10"
            style={{ color: "#555555" }}
          >
            Built by mithunsnottechnical
          </p>
        </div>
      </main>
    </div>
  );
}
