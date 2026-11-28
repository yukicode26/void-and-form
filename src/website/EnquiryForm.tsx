import { useId, useState, type FormEvent } from 'react';
import { Alert, Button, FormField, Select, Textarea } from '../components';

type Field = 'name' | 'email' | 'topic' | 'message';
type Errors = Partial<Record<Field, string>>;
const topics = ['Architecture', 'Interiors', 'Design consultation'];

export function EnquiryForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const hintId = `${id}-hint`;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? '').trim();
    const next: Errors = {};
    if (!value('name')) next.name = 'Enter your name.';
    const email = form.elements.namedItem('email') as HTMLInputElement;
    if (!value('email') || !email.validity.valid) next.email = 'Enter a valid email address.';
    if (!topics.includes(value('topic'))) next.topic = 'Choose what you would like to discuss.';
    if (!value('message')) next.message = 'Tell us a little about your space.';
    setErrors(next);
    setSubmitted(false);
    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    form.reset();
    setSubmitted(true);
  }

  return <form noValidate onSubmit={submit} aria-label="Demo enquiry" aria-describedby={hintId} className="vf-enquiry" onChange={event => {
    setSubmitted(false);
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return;
    const field = target.name as Field;
    if (errors[field]) setErrors(previous => ({ ...previous, [field]: undefined }));
  }}>
    <p id={hintId} className="vf-form-note">Demo only. Use sample details. Nothing is sent or stored.</p>
    <div className="grid gap-7 sm:grid-cols-2">
      <FormField id={`${id}-name`} label="Name" name="name" autoComplete="name" required maxLength={100} errorMessage={errors.name} />
      <FormField id={`${id}-email`} label="Email address" type="email" name="email" autoComplete="email" required maxLength={254} errorMessage={errors.email} />
    </div>
    <div className="grid gap-2"><label htmlFor={`${id}-topic`}>What would you like to discuss?</label><Select id={`${id}-topic`} name="topic" defaultValue="" required error={!!errors.topic} aria-describedby={errors.topic ? `${id}-topic-error` : undefined}><option value="" disabled>Choose a service</option>{topics.map(topic => <option key={topic}>{topic}</option>)}</Select>{errors.topic && <p id={`${id}-topic-error`} className="text-sm text-error">{errors.topic}</p>}</div>
    <div className="grid gap-2"><label htmlFor={`${id}-message`}>Tell us about your space</label><Textarea id={`${id}-message`} name="message" rows={5} required maxLength={2000} error={!!errors.message} aria-describedby={`${id}-message-hint${errors.message ? ` ${id}-message-error` : ''}`} /><p id={`${id}-message-hint`} className="text-sm text-muted">A few lines about the place and what you have in mind. Up to 2,000 characters.</p>{errors.message && <p id={`${id}-message-error`} className="text-sm text-error">{errors.message}</p>}</div>
    {Object.values(errors).some(Boolean) && <Alert variant="error">Check the highlighted fields and try again.</Alert>}
    <div className="flex flex-wrap items-center justify-between gap-5"><p className="text-sm text-muted">A local demo, from start to finish.</p><Button type="submit" className="vf-submit">Try demo enquiry</Button></div>
    {submitted && <Alert>Demo complete. No message was sent.</Alert>}
  </form>;
}
