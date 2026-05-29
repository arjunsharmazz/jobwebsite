import { useState } from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Send, MessageSquare, ChevronDown, ChevronUp, Check, Mail } from 'lucide-react';

export function SupportPage() {
  const [ticket, setTicket] = useState({ name: '', email: '', subject: '', msg: '' });
  const [success, setSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: 'How do I edit or parse my resume details?',
      a: 'Log into your Candidate Dashboard and utilize the upload drag-and-drop assets widget to overwrite or update your parsed PDF profile details.'
    },
    {
      q: 'How long does company employer verification take?',
      a: 'Admin accounts typically audit and approve new employer/recruiter profiles within 12 to 24 hours of cluster submission.'
    },
    {
      q: 'Are application logs secure on the platform?',
      a: 'Yes, all application histories, ATS profiles, and shared recruiter notes are strictly encrypted using standard security guidelines.'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ticket.name || !ticket.email || !ticket.msg) return;
    setSuccess(true);
    setTicket({ name: '', email: '', subject: '', msg: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div className="border-b border-slate-100 pb-5 space-y-1">
        <Badge tone="brand" className="px-2.5 py-0.5 text-[10px] font-bold">HELP & ASSISTANCE</Badge>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight sm:text-2xl md:text-3xl flex items-center gap-2">
          <MessageSquare size={26} className="text-brand-600" /> Contact Support
        </h1>
        <p className="text-xs text-slate-450 font-semibold">Submit a ticket or browse commonly asked platform questions.</p>
      </div>

      <div className="grid gap-5 sm:gap-6 grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Support Ticket Form */}
        <Card className="p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Submit a Support Ticket</h3>
            <p className="text-[11px] text-slate-400 font-semibold">Our platform agents resolve tickets within 4 hours.</p>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100 text-center space-y-2.5"
              >
                <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center mx-auto">
                  <Check size={18} />
                </div>
                <div className="text-xs font-bold text-slate-800">Support Ticket Received!</div>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  Thank you. We have recorded your query and sent a confirmation log to your email.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Your name</label>
                    <Input
                      value={ticket.name}
                      onChange={(e) => setTicket({ ...ticket, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full rounded-xl border-slate-200"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Email address</label>
                    <Input
                      type="email"
                      value={ticket.email}
                      onChange={(e) => setTicket({ ...ticket, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border-slate-200"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Subject (Optional)</label>
                  <Input
                    value={ticket.subject}
                    onChange={(e) => setTicket({ ...ticket, subject: e.target.value })}
                    placeholder="Billing queries, account access, etc."
                    className="w-full rounded-xl border-slate-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Message details</label>
                  <textarea
                    rows={4}
                    value={ticket.msg}
                    onChange={(e) => setTicket({ ...ticket, msg: e.target.value })}
                    placeholder="Type details of the issues you are facing..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-hidden ring-brand-100 focus:border-brand-300 focus:ring-4 transition-all"
                    required
                  />
                </div>

                <Button type="submit" variant="glow" className="w-full font-bold flex items-center justify-center gap-1.5 rounded-xl">
                  <Send size={14} /> Send Message
                </Button>
              </form>
            )}
          </AnimatePresence>
        </Card>

        {/* FAQs collapse */}
        <div className="space-y-6">
          <Card className="p-6 space-y-5">
            <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
              <HelpCircle size={16} className="text-slate-400" />
              <h3 className="text-sm font-bold text-slate-900">Common FAQs</h3>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border-b border-slate-100/60 pb-3 space-y-2">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full text-left flex justify-between gap-3 text-xs font-bold text-slate-750 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {activeFaq === idx ? <ChevronUp size={14} className="shrink-0 text-slate-400" /> : <ChevronDown size={14} className="shrink-0 text-slate-400" />}
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-[11px] leading-relaxed text-slate-500 font-semibold overflow-hidden"
                      >
                        {faq.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick email */}
          <Card className="p-5 border border-brand-100 bg-brand-50/15 backdrop-blur-md flex gap-2.5">
            <Mail size={16} className="text-brand-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-900">Direct Contact</div>
              <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                For corporate contracts or billing support, email us directly at support@jobportalpro.com.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
