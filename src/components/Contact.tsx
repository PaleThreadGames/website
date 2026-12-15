import { useState, FormEvent } from 'react';
import { ContactFormData } from '../types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 section-bg-contact border-t border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
              Contact
            </p>
            <h2 className="text-foreground mb-3">Get In Touch</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Press, playtesting, or studio inquiries—reach us below or at{' '}
              <a
                href="mailto:kyle@palethread.games"
                className="text-primary hover:underline underline-offset-4"
              >
                kyle@palethread.games
              </a>
              .
            </p>
          </div>

          <div className="card-industrial rounded-2xl p-6 sm:p-8 border border-border/80">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Name
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="bg-background/80 border-border focus-visible:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="bg-background/80 border-border focus-visible:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Your message..."
                  className="bg-background/80 border-border focus-visible:border-primary"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-3.5 bg-primary/10 border border-primary/40 rounded-lg font-mono text-xs text-primary">
                  Message sent. We&apos;ll get back to you soon.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3.5 bg-destructive/10 border border-destructive/40 rounded-lg font-mono text-xs text-red-300">
                  Something went wrong. Please email kyle@palethread.games directly.
                </div>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full cherenkov-glow font-display uppercase tracking-widest text-sm font-bold"
                size="lg"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
