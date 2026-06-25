import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const IS_READY = EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY;

const fieldVariants = {
  initial: { opacity: 0, y: 10 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4 },
  }),
};

export default function ContactForm() {
  const { t } = useTranslation();
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    if (IS_READY) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            to_name: 'Milagros',
          },
          EMAILJS_PUBLIC_KEY
        );
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } catch {
        setStatus('error');
      }
    } else {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }

    setTimeout(() => {
      if (status === 'success' || status === 'error') {
        setStatus('idle');
      }
    }, 5000);
  };

  const fields = [
    {
      name: 'name',
      type: 'text',
      label: t('contact.form.name'),
      placeholder: t('contact.form.placeholder_name'),
      required: true,
      autoComplete: 'name',
    },
    {
      name: 'email',
      type: 'email',
      label: t('contact.form.email'),
      placeholder: t('contact.form.placeholder_email'),
      required: true,
      autoComplete: 'email',
    },
    {
      name: 'message',
      type: 'textarea',
      label: t('contact.form.message'),
      placeholder: t('contact.form.placeholder_message'),
      required: true,
      autoComplete: 'off',
    },
  ];

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {fields.map((field, i) => (
        <motion.div
          key={field.name}
          custom={i}
          variants={fieldVariants}
          initial="initial"
          animate="animate"
        >
          <label
            htmlFor={`field-${field.name}`}
            className="block text-dim text-xs tracking-wide uppercase mb-2"
          >
            {field.label}
            {field.required && (
              <span className="text-accent ml-0.5" aria-hidden="true">*</span>
            )}
          </label>
          {field.type === 'textarea' ? (
            <textarea
              id={`field-${field.name}`}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              onFocus={() => setFocused(field.name)}
              onBlur={() => setFocused(null)}
              placeholder={field.placeholder}
              required={field.required}
              autoComplete={field.autoComplete}
              rows={5}
              className={`w-full px-4 py-3 bg-card border rounded-xl text-text placeholder:text-dim/50 transition-all duration-300 resize-none ${
                focused === field.name
                  ? 'border-accent/50 ring-1 ring-accent/20'
                  : 'border-line hover:border-line/80'
              }`}
            />
          ) : (
            <input
              id={`field-${field.name}`}
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              onFocus={() => setFocused(field.name)}
              onBlur={() => setFocused(null)}
              placeholder={field.placeholder}
              required={field.required}
              autoComplete={field.autoComplete}
              className={`w-full px-4 py-3 bg-card border rounded-xl text-text placeholder:text-dim/50 transition-all duration-300 ${
                focused === field.name
                  ? 'border-accent/50 ring-1 ring-accent/20'
                  : 'border-line hover:border-line/80'
              }`}
            />
          )}
        </motion.div>
      ))}

      <motion.button
        type="submit"
        disabled={status === 'sending'}
        whileHover={status === 'idle' ? { scale: 1.02 } : {}}
        whileTap={status === 'idle' ? { scale: 0.97 } : {}}
        className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-accent text-bg font-medium text-sm tracking-wider rounded-xl transition-all duration-500 hover:shadow-[0_0_30px_-5px_rgba(201,169,110,0.4)] disabled:opacity-60 disabled:cursor-not-allowed"
        aria-label={status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            {t('contact.form.sending')}
          </>
        ) : (
          <>
            {t('contact.form.send')}
            <Send className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex items-center gap-2 text-green-400 text-sm"
          >
            <CheckCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {t('contact.form.success')}
          </motion.p>
        )}

        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="flex items-center gap-2 text-red-400 text-sm"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {t('contact.form.error')}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
