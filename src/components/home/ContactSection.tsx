import { useRef, useState, type FormEvent } from "react";
import { useInView } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CodeXml,
  Copy,
  Loader2,
  MessageCircle,
  Send,
  UsersRound,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { email, socials } from "@/lib/profile";
import "./contact.css";

const topics = [
  { value: "job-opportunity", label: "Hiring", icon: BriefcaseBusiness },
  { value: "freelance", label: "Freelance", icon: CodeXml },
  { value: "collaboration", label: "Collaboration", icon: UsersRound },
  { value: "general", label: "Other", icon: MessageCircle },
];

function ContactIntro() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Couldn’t copy the address", description: email });
    }
  }

  return (
    <div className="contact-intro">
      <div className="contact-title">
        <img src="/art/mail-cat.svg" alt="" width={180} height={138} loading="lazy" />
        <h2 id="contact-heading">
          Let’s talk<span>.</span>
        </h2>
      </div>
      <p>
        I'm currently open to new opportunities, freelance projects, and collaborations in
        the DevOps, SRE, and cloud-native space.
      </p>
      <div className="contact-email">
        <a href={`mailto:${email}`}>{email}</a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          title={copied ? "Copied" : "Copy email address"}
        >
          {copied ? <Check size={17} /> : <Copy size={17} />}
        </button>
        <span role="status" className="sr-only">{copied && "Email copied"}</span>
      </div>
      <div className="contact-socials">
        {socials.filter(({ href }) => href.startsWith("https")).map(({ label, icon: Icon, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">
            <Icon size={17} /> {label} <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </div>
  );
}

export function ContactSection() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const [isLoading, setIsLoading] = useState(false);
  const [purpose, setPurpose] = useState("");
  const { toast } = useToast();
  const isRecruiter = purpose === "job-opportunity";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey) {
      toast({ title: "Form unavailable", description: `Please email me at ${email}.` });
      return;
    }

    data.set("access_key", accessKey);
    setIsLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok || !(await response.json()).success) throw new Error("Submission failed");

      form.reset();
      setPurpose("");
      toast({ title: "Message sent!", description: "Thanks for reaching out. I’ll be in touch." });
    } catch {
      toast({
        title: "Couldn’t send your message",
        description: `Try again or email me at ${email}.`,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      id="contact"
      ref={section}
      data-in-view={inView || undefined}
      className="shell portfolio-section contact-section"
      aria-labelledby="contact-heading"
    >
      <ContactIntro />
      <form className="contact-form" onSubmit={handleSubmit} aria-busy={isLoading}>
        <fieldset disabled={isLoading} className="contact-fields">
          <fieldset className="contact-topics">
            <legend>Topic</legend>
            <div>
              {topics.map(({ value, label, icon: Icon }) => (
                <label key={value}>
                  <input
                    type="radio"
                    className="sr-only"
                    name="purpose"
                    value={value}
                    checked={purpose === value}
                    onChange={() => setPurpose(value)}
                    required
                  />
                  <Icon size={16} /> {label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="contact-row">
            <label>
              Name
              <input id="name" name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input id="email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
          </div>

          {isRecruiter && (
            <div className="contact-row">
              <label>
                Company <span>(optional)</span>
                <input id="company" name="company" autoComplete="organization" placeholder="Company name" />
              </label>
              <label>
                Role <span>(optional)</span>
                <input id="role" name="role" placeholder="e.g. DevOps Engineer" />
              </label>
            </div>
          )}

          <label>
            Subject
            <input id="subject" name="subject" placeholder="A short summary" required />
          </label>

          <label>
            Message
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder={isRecruiter ? "Tell me about the role and the team…" : "Write your message here…"}
              required
            />
          </label>
          <button className="action action-primary send-message" type="submit">
            {isLoading ? (
              <><Loader2 className="animate-spin" size={18} /> Sending…</>
            ) : (
              <>Send Message <Send size={18} /></>
            )}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
