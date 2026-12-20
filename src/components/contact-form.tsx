import { useState } from "react";
import { z } from "zod";
import { Loader2, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { whatsappLink } from "@/lib/site";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(5, "Please enter a valid phone number")
    .max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(255)
    .or(z.literal("")),
  message: z.string().trim().min(1, "Please tell us about your project").max(2000),
});

type FieldName = "name" | "phone" | "email" | "message";

const INITIAL = { name: "", phone: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (field: FieldName, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as FieldName;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      message: parsed.data.message,
    });
    setSubmitting(false);

    if (error) {
      toast.error("Message could not be sent. Please try WhatsApp instead.");
      return;
    }

    setValues(INITIAL);
    toast.success("Message sent! We'll get back to you shortly.");
  };

  const inputClass =
    "w-full rounded-xl border border-input bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-all duration-300 focus:border-primary/70 focus:ring-2 focus:ring-ring/40";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="contact-name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Your name"
            maxLength={100}
            className={inputClass}
          />
          {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-foreground">
            Phone number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setField("phone", e.target.value)}
            placeholder="07xx xxx xxx"
            maxLength={30}
            className={inputClass}
          />
          {errors.phone && <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-foreground">
          Email <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          placeholder="you@example.com"
          maxLength={255}
          className={inputClass}
        />
        {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          value={values.message}
          onChange={(e) => setField("message", e.target.value)}
          placeholder="Tell us about your project — what do you need designed?"
          rows={5}
          maxLength={2000}
          className={inputClass + " resize-none"}
        />
        {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {submitting ? "Sending…" : "Send Message"}
      </button>

      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        Prefer to chat?
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-primary-glow transition-colors hover:text-primary"
        >
          <MessageCircle className="h-4 w-4" />
          Message us on WhatsApp
        </a>
      </p>
    </form>
  );
}
