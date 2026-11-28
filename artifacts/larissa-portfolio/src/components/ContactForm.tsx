import { useState, type FormEvent } from 'react';
import type { Language } from '../data/config';

const text = {
  pt: { title: 'Entre em contato', name: 'Nome', email: 'E-mail', message: 'Mensagem', send: 'Enviar mensagem', sending: 'Enviando...', success: 'Mensagem enviada. Obrigada pelo contato!', error: 'Não foi possível enviar sua mensagem. Tente novamente.' },
  en: { title: 'Send me a message', name: 'Name', email: 'Email', message: 'Message', send: 'Send message', sending: 'Sending...', success: 'Message sent. Thanks for reaching out!', error: 'Your message could not be sent. Please try again.' },
} satisfies Record<Language, Record<string, string>>;

export function ContactForm({ language }: { language: Language }) {
  const labels = text[language];
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.get('name'), email: data.get('email'), message: data.get('message'), website: data.get('website') }),
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="contact-form-card">
      <h2>{labels.title}</h2>
      <form onSubmit={submit}>
        <label>{labels.name}<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>
        <label>{labels.email}<input name="email" type="email" autoComplete="email" required /></label>
        <label>{labels.message}<textarea name="message" rows={5} maxLength={2000} required /></label>
        <div className="honeypot" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="btn btn-yellow" type="submit" disabled={status === 'sending'}>{status === 'sending' ? labels.sending : labels.send}</button>
        {status === 'success' && <p className="form-success" role="status">{labels.success}</p>}
        {status === 'error' && <p className="form-error" role="alert">{labels.error}</p>}
      </form>
    </div>
  );
}
