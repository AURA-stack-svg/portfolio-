import React, { useState, useEffect } from "react";
import { X, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { gsap } from "gsap";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [busy, setBusy] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [emailError, setEmailError] = useState("");

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        ".contact-modal-content",
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power4.out" }
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.target.name === 'email') setEmailError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Trim values to avoid spaces passing the empty check
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      toast.error("Please fill out all fields.");
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a complete email address (e.g. name@domain.com)");
      return;
    }

    setBusy(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "aebe712a-d876-4db7-8ba8-dd917ea1559e",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        toast.success("Message sent successfully! I'll get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
        onClose();
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    } catch (err) {
      toast.error("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md cursor-pointer" 
        onClick={onClose}
      />

      {/* Modal */}
      <div className="contact-modal-content relative w-full max-w-lg bg-[#0a0a0f] border border-white/20 rounded-2xl shadow-[0_0_40px_rgba(0,245,255,0.15)] overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent opacity-50" />
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#00f5ff]/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white tracking-widest">
            DIRECT_MESSAGE <span className="text-[#00f5ff] animate-pulse">_</span>
          </h3>
          <button 
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors cursor-none"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-['Space_Grotesk'] text-[10px] tracking-widest text-[#00f5ff] uppercase">Name</label>
            <input 
              type="text" 
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={busy}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white font-['Space_Grotesk'] text-sm focus:outline-none focus:border-[#00f5ff] transition-colors cursor-none"
              placeholder="John Doe"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-['Space_Grotesk'] text-[10px] tracking-widest text-[#00f5ff] uppercase">Email</label>
            <input 
              type="email" 
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={busy}
              className={`bg-white/5 border ${emailError ? 'border-red-500' : 'border-white/10'} rounded-lg p-3 text-white font-['Space_Grotesk'] text-sm focus:outline-none focus:border-[#00f5ff] transition-colors cursor-none`}
              placeholder="john@example.com"
            />
            {emailError && <span className="text-red-500 text-xs font-['Space_Grotesk']">{emailError}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-['Space_Grotesk'] text-[10px] tracking-widest text-[#00f5ff] uppercase">Subject</label>
            <input 
              type="text" 
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              disabled={busy}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white font-['Space_Grotesk'] text-sm focus:outline-none focus:border-[#00f5ff] transition-colors cursor-none"
              placeholder="Project Inquiry"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-['Space_Grotesk'] text-[10px] tracking-widest text-[#00f5ff] uppercase">Message</label>
            <textarea 
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              disabled={busy}
              rows={4}
              className="bg-white/5 border border-white/10 rounded-lg p-3 text-white font-['Space_Grotesk'] text-sm focus:outline-none focus:border-[#00f5ff] transition-colors resize-none cursor-none"
              placeholder="Tell me about your project..."
            />
          </div>

          <button 
            type="submit"
            disabled={busy}
            className="mt-2 w-full relative flex items-center justify-center gap-3 py-4 rounded-xl bg-white text-black font-['Space_Grotesk'] font-bold tracking-widest uppercase transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 cursor-none"
          >
            {busy ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>SENDING...</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span>INITIATE TRANSMISSION</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
