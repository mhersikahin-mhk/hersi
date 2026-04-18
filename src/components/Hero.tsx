import React, { useState } from 'react';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { db, collection, addDoc, serverTimestamp } from '@/src/lib/firebase';
import { Search, ArrowRight, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/src/contexts/AuthContext';
import { Link } from 'react-router-dom';

export function Hero() {
  const { t } = useLanguage();
  const { isAdmin } = useAuth();
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await addDoc(collection(db, 'subscribers'), {
        email,
        createdAt: serverTimestamp()
      });
      toast.success('Successfully subscribed!');
      setEmail('');
    } catch (e) {
      toast.error('Subscription failed. Please try again.');
    }
  };

  return (
    <div className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {t('hero.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-x-6 gap-y-4"
          >
            {isAdmin && (
               <Link to="/admin">
                <Button variant="secondary" className="mb-4 border-accent-gold border text-accent-foreground font-bold shadow-lg shadow-accent-gold/10">
                  <LayoutDashboard className="mr-2 h-4 w-4" /> Manage Platform (Admin Dashboard)
                </Button>
               </Link>
            )}

            <form onSubmit={handleSubscribe} className="flex w-full max-w-md items-center space-x-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background/50 backdrop-blur-sm"
              />
              <Button type="submit">
                {t('cta.subscribe')} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
            
            <div className="relative mt-8 flex w-full max-w-lg items-center rounded-full border bg-muted/50 px-4 focus-within:ring-2 focus-within:ring-primary lg:px-6">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles, reports, summaries..."
                className="w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background accents */}
      <div className="absolute top-0 -z-10 h-full w-full opacity-20 pointer-events-none">
        <div className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-[#c7a17a] blur-[120px]" />
        <div className="absolute right-[10%] bottom-[20%] h-96 w-96 rounded-full bg-[#1e40af] blur-[150px]" />
        <div className="absolute left-[40%] top-[50%] h-48 w-48 rounded-full bg-[#4338ca] blur-[100px]" />
      </div>
    </div>
  );
}
