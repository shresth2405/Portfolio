"use client";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [dismissed, setDismissed] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "pending", text: "Transmitting message..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({
          type: "success",
          text: "Transmission confirmed. I will respond shortly.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text: "Delivery failed. Please verify your details or try again later.",
        });
      }
    } catch (error) {
      console.error("Send error:", error);
      setStatus({
        type: "error",
        text: "Network error occurred while transmitting.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (dismissed) {
    return (
      <p className="text-xs font-genesix text-zinc-500">
        Transmission form closed.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
      className="space-y-4 p-5 border border-white/[0.08] rounded-lg bg-[#090B10] font-genesix"
    >
      <div className="space-y-1">
        <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
          Direct Channel
        </p>
        <p className="text-sm text-zinc-400">
          Send a message directly to Shresth Maheshwari.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-ethnocentric text-zinc-400">Name</span>
          <input
            name="name"
            autoComplete="off"
            disabled={submitting}
            value={formData.name}
            onChange={handleChange}
            placeholder="Bruce Wayne"
            className="w-full px-3.5 py-2.5 text-sm text-zinc-100 bg-[#050608] border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
            required
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-ethnocentric text-zinc-400">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="off"
            disabled={submitting}
            value={formData.email}
            onChange={handleChange}
            placeholder="bruce@wayne.com"
            className="w-full px-3.5 py-2.5 text-sm text-zinc-100 bg-[#050608] border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
            required
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-ethnocentric text-zinc-400">Message</span>
        <textarea
          name="message"
          rows={3}
          autoComplete="off"
          disabled={submitting}
          value={formData.message}
          onChange={handleChange}
          placeholder="Outline your inquiry or project scope..."
          className="w-full px-3.5 py-2.5 text-sm text-zinc-100 bg-[#050608] border border-white/10 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors resize-y"
          required
        />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 font-ethnocentric text-[11px] text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {submitting ? "Sending..." : "Send Message"}
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          disabled={submitting}
          className="px-4 py-2.5 text-sm text-zinc-400 hover:text-zinc-200 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Cancel
        </button>
      </div>

      {status.text && (
        <p
          className={`text-xs font-genesix ${
            status.type === "success"
              ? "text-emerald-400"
              : status.type === "error"
              ? "text-red-400"
              : "text-zinc-400"
          }`}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}

export default Contact;
