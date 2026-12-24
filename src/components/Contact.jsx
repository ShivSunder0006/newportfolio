import { useState, useRef, useEffect } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import SocialLinks from './SocialLinks';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [honeypot, setHoneypot] = useState('');
    const statusTimer = useRef(null);

    useEffect(() => () => clearTimeout(statusTimer.current), []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (honeypot) return; // bots fill the hidden field
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            if (!import.meta.env.VITE_EMAILJS_SERVICE_ID || !import.meta.env.VITE_EMAILJS_TEMPLATE_ID || !import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
                throw new Error('EmailJS environment variables (VITE_EMAILJS_*) are not configured.');
            }
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: name,
                    email: email,
                    message: message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            
            setSubmitStatus('success');
            setName('');
            setEmail('');
            setMessage('');
        } catch (error) {
            console.error('EmailJS error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
            
            // The success note fades after a while; an error stays until the next attempt
            clearTimeout(statusTimer.current);
            statusTimer.current = setTimeout(() => {
                setSubmitStatus((s) => (s === 'success' ? null : s));
            }, 10000);
        }
    };

    const field = "mt-2 w-full rounded-lg border border-line-strong bg-base/70 px-4 py-3 text-base text-fg placeholder:text-dim transition-colors hover:border-accent/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";
    const label = "block text-sm font-semibold text-fg";

    return (
        <section id="contact" aria-labelledby="contact-title" className="section-pad relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(48rem_24rem_at_50%_100%,rgba(76,99,230,0.22),transparent_70%)]" />
            <div className="wrap relative">
                <div className="card grid gap-10 p-6 sm:p-8 md:grid-cols-12 md:gap-12 lg:p-12">
                    <div className="md:col-span-5">
                        <p className="eyebrow mb-4 flex items-center gap-3 text-accent"><span className="tabular-nums">08</span><span className="h-px w-8 bg-accent/50" aria-hidden="true" /><span className="text-muted">Contact</span></p>
                        <h2 id="contact-title" className="h2">Let's build something together</h2>
                        <p className="mt-4 max-w-sm text-base text-muted md:text-lg">Have a project, a question about one of my demos, or just want to say hi? Send a note and I'll get back to you.</p>
                        <SocialLinks showEmailAddress className="mt-6 flex-col !gap-y-1" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5 md:col-span-7" aria-describedby="contact-status">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="contact-name" className={label}>Name</label>
                                <input type="text" id="contact-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" className={field} />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className={label}>Email</label>
                                <input type="email" id="contact-email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className={field} />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="contact-message" className={label}>Message</label>
                            <textarea id="contact-message" name="message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="What would you like to talk about?" className={field + " resize-y"}></textarea>
                        </div>

                        <div className="hidden" aria-hidden="true">
                            <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
                        </div>

                        <div id="contact-status" aria-live="polite">
                            {submitStatus === 'success' && (
                                <div role="status" className="flex items-start gap-3 rounded-lg border border-teal/40 bg-teal/10 px-4 py-3 font-medium text-teal">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                    Message sent successfully! I'll get back to you soon.
                                </div>
                            )}
                            {submitStatus === 'error' && (
                                <div role="alert" className="flex items-start gap-3 rounded-lg border border-[#FF8A8A]/50 bg-[#FF8A8A]/10 px-4 py-3 font-medium text-[#FFB1B1]">
                                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                                    Failed to send message. Please try again, or email me directly.
                                </div>
                            )}
                        </div>

                        <button type="submit" disabled={isSubmitting} className="btn btn-primary min-h-[48px] px-7 text-base disabled:cursor-not-allowed disabled:opacity-70">
                            {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...</>) : (<>Send Message <ArrowRight className="h-5 w-5" aria-hidden="true" /></>)}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
