import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';
import { subscribeNewsletter } from '@/utils/fetchers';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) return;

    setStatus('loading');

    try {
      const result = await subscribeNewsletter(email.trim());
      setStatus('success');
      setMessage(result.message);
      setEmail('');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  };

  return (
    <div className="bg-gradient-to-br from-citrus/10 to-fresh/5 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-citrus/20 flex items-center justify-center">
          <Mail className="text-citrus" size={20} />
        </div>
        <h3 className="font-display font-semibold text-lg">Stay Fresh</h3>
      </div>
      <p className="text-muted-foreground text-sm mb-4">
        Get weekly specials, new menu drops, and exclusive offers straight to your inbox.
      </p>

      {status === 'success' ? (
        <motion.div
          className="flex items-center gap-2 text-fresh"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CheckCircle size={20} />
          <span className="font-medium">{message}</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-4 py-2.5 rounded-xl bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-citrus/30 focus:border-citrus transition-all"
            disabled={status === 'loading'}
            aria-label="Email address for newsletter"
          />
          <motion.button
            type="submit"
            className="btn-citrus px-5"
            disabled={status === 'loading' || !email.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {status === 'loading' ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              'Join'
            )}
          </motion.button>
        </form>
      )}

      {status === 'error' && (
        <p className="mt-2 text-sm text-destructive">{message}</p>
      )}
    </div>
  );
}
