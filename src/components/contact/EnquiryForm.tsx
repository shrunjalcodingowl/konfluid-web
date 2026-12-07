import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Container, SectionHeading } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { COMPANY, ENQUIRY_AREAS } from "@/lib/site";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  area: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", company: "", email: "", phone: "", area: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-\s\d]{8,20}$/;

function validate(values: Fields): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  else if (values.name.trim().length > 100) errors.name = "Name must be under 100 characters.";
  if (values.company.trim().length > 120) errors.company = "Company must be under 120 characters.";
  if (!values.email.trim()) errors.email = "Enter a work email address.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "Enter a valid email address, e.g. name@company.com.";
  if (!values.phone.trim()) errors.phone = "Enter a phone number we can reach you on.";
  else if (!PHONE_RE.test(values.phone.trim()))
    errors.phone = "Enter a valid phone number using digits, spaces or +.";
  if (values.message.trim().length < 15)
    errors.message = "Add at least a line or two about your application.";
  else if (values.message.trim().length > 2000) errors.message = "Message must be under 2000 characters.";
  return errors;
}

const fieldClass =
  "w-full rounded-sm border bg-background px-4 py-3 text-sm text-foreground transition-colors duration-200 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function EnquiryForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "opened">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof Fields) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const subject = `Enquiry${values.area ? ` — ${values.area}` : ""} — ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.area ? `Requirement area: ${values.area}` : null,
      "",
      "Application details:",
      values.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => setStatus("opened"), 700);
  };

  const sending = status === "sending";

  return (
    <section id="enquiry" className="bg-secondary py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Enquiry"
              title="Tell Us What You Need"
              description="Share a few details about your requirement and the KonFluid team can understand your application and enquiry more clearly."
            />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              This form prepares the enquiry in your own email application and addresses it to{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {COMPANY.email}
              </a>
              . You send it from there, so nothing leaves your device until you do.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <form
              ref={formRef}
              noValidate
              onSubmit={onSubmit}
              className="relative border border-border bg-background p-6 shadow-card sm:p-8 lg:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Full name"
                  required
                  value={values.name}
                  onChange={set("name")}
                  error={errors.name}
                  autoComplete="name"
                  placeholder="Your name"
                />
                <Field
                  id="company"
                  label="Company name"
                  value={values.company}
                  onChange={set("company")}
                  error={errors.company}
                  autoComplete="organization"
                  placeholder="Company"
                />
                <Field
                  id="email"
                  label="Work email"
                  required
                  type="email"
                  inputMode="email"
                  value={values.email}
                  onChange={set("email")}
                  error={errors.email}
                  autoComplete="email"
                  placeholder="name@company.com"
                />
                <Field
                  id="phone"
                  label="Phone number"
                  required
                  type="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={set("phone")}
                  error={errors.phone}
                  autoComplete="tel"
                  placeholder="+91 …"
                />

                <div className="sm:col-span-2">
                  <label htmlFor="area" className="block text-sm font-semibold text-foreground">
                    Requirement area
                  </label>
                  <select
                    id="area"
                    name="area"
                    value={values.area}
                    onChange={(e) => set("area")(e.target.value)}
                    className={cn(fieldClass, "mt-2 min-h-12 cursor-pointer border-border")}
                  >
                    <option value="">Select an area (optional)</option>
                    {ENQUIRY_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground">
                    Message / application details{" "}
                    <span className="text-primary" aria-hidden="true">
                      *
                    </span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => set("message")(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder="Tell us about your process, application or instrumentation requirement."
                    className={cn(
                      fieldClass,
                      "mt-2 min-h-32 resize-y",
                      errors.message ? "border-destructive" : "border-border",
                    )}
                  />
                  {errors.message ? <FieldError id="message-error">{errors.message}</FieldError> : null}
                </div>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="mt-8 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-primary px-7 py-4 text-[0.95rem] font-semibold text-primary-foreground shadow-card transition-all duration-200 hover:bg-primary-dark active:translate-y-px disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {sending ? "Preparing enquiry…" : "Send Enquiry"}
              </button>

              <p aria-live="polite" className="mt-5">
                {status === "opened" ? (
                  <span className="flex items-start gap-2.5 border border-primary/25 bg-primary/5 p-4 text-sm leading-relaxed text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Your enquiry has been prepared in your email application. Press send there to
                      deliver it to {COMPANY.email}. If nothing opened, email or call us directly.
                    </span>
                  </span>
                ) : null}
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  ...rest
}: {
  id: keyof Fields;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  required?: boolean | undefined;
  type?: string | undefined;
  inputMode?: "email" | "tel" | undefined;
  autoComplete?: string | undefined;
  placeholder?: string | undefined;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-foreground">
        {label}
        {required ? (
          <>
            {" "}
            <span className="text-primary" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        ) : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldClass, "mt-2 min-h-12", error ? "border-destructive" : "border-border")}
        {...rest}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <span id={id} className="mt-2 flex items-center gap-1.5 text-xs font-medium text-destructive">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}
