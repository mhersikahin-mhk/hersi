import React from 'react';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { useTheme } from '@/src/contexts/ThemeContext';
import { useAuth } from '@/src/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Sun, Moon, Globe, LogIn, LogOut, Menu, X, User, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { signInWithPopup, googleProvider, auth } from '@/src/lib/firebase';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, isAdmin } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.summaries'), path: '/summaries' },
    { name: t('nav.reports'), path: '/reports' },
    { name: t('nav.articles'), path: '/articles' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  if (isAdmin) {
    navItems.push({ name: t('nav.admin'), path: '/admin' });
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-2">
          <a href="/" className="text-xl font-bold tracking-tighter">
            HERSI <span className="text-accent font-light">INSIGHTS</span>
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Lang Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLang(lang === 'en' ? 'so' : 'en')}
            title="Toggle Language"
          >
            <Globe className="h-4 w-4" />
            <span className="ml-1 text-xs font-bold uppercase">{lang}</span>
          </Button>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <a href="/admin">
                  <Button variant="default" size="sm" className="hidden sm:flex bg-blue-600 hover:bg-blue-700">
                    <PlusCircle className="mr-2 h-4 w-4" /> New Insight
                  </Button>
                </a>
              )}
              <Button variant="ghost" size="icon" className="rounded-full overflow-hidden border">
                 {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                 ) : (
                    <User className="h-4 w-4" />
                 )}
              </Button>
              <Button variant="outline" size="sm" className="hidden lg:flex" onClick={() => auth.signOut()}>
                <LogOut className="mr-2 h-4 w-4" /> {t('auth.logout')}
              </Button>
            </div>
          ) : (
            <Button size="sm" onClick={handleLogin}>
              <LogIn className="mr-2 h-4 w-4" /> {t('auth.login')}
            </Button>
          )}

          {/* Mobile Menu Toggle */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b md:hidden"
          >
            <div className="flex flex-col gap-4 p-4">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className="text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              {user && (
                <Button variant="outline" size="sm" className="w-full justify-start" onClick={() => auth.signOut()}>
                  <LogOut className="mr-2 h-4 w-4" /> {t('auth.logout')}
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
