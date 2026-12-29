import { useState, type FormEvent } from "react";
import type { FooterNewsletterConfig } from "../../../types/layout/footer.types";
import { useSubscribeFooterNewsletterMutation } from "../../../services/api/homeApi";

type FooterNewsletterProps = { newsletter: FooterNewsletterConfig };

function FooterNewsletter({ newsletter }: FooterNewsletterProps) {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [subscribe, { isLoading }] = useSubscribeFooterNewsletterMutation();

  if (!newsletter.isEnabled) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setIsSuccess(false);
      setFeedback(newsletter.invalidEmailMessage);
      return;
    }

    try {
      const result = await subscribe({ email: normalizedEmail }).unwrap();
      setIsSuccess(result.success);
      setFeedback(result.message || newsletter.successMessage);
      if (result.success) setEmail("");
    } catch {
      setIsSuccess(false);
      setFeedback(newsletter.errorMessage);
    }
  };

  return (
    <>
      <h2 className="footer-col-title" id="footer-newsletter-title">
        {newsletter.title}
      </h2>
      <p className="footer-newsletter-description">{newsletter.description}</p>
      <form className="newsletter-box" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="footer-newsletter-email">
          آدرس ایمیل
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          autoComplete="email"
          placeholder={newsletter.emailPlaceholder}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "در حال ارسال…" : newsletter.submitLabel}
        </button>
      </form>
      {feedback && (
        <p className={`footer-newsletter-feedback${isSuccess ? " is-success" : " is-error"}`} role="status">
          {feedback}
        </p>
      )}
    </>
  );
}

export default FooterNewsletter;
