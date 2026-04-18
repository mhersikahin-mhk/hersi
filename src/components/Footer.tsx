import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { Twitter, Linkedin, Facebook, Instagram, Mail } from 'lucide-react';
import { db, doc, getDoc } from '@/src/lib/firebase';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const [settings, setSettings] = useState<any>({
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#',
    contactEmail: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const settingsDoc = await getDoc(doc(db, 'settings', 'site'));
        if (settingsDoc.exists()) {
          setSettings(settingsDoc.data());
        }
      } catch (e) {
        console.error('Error fetching footer settings:', e);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
             <a href="/" className="text-xl font-bold tracking-tighter">
              HERSI <span className="text-accent font-light">INSIGHTS</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground leading-relaxed">
              Providing deep analytical reports, book summaries, and professional insights into the intersection of politics, finance, and productivity.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Explore</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/summaries" className="text-sm text-muted-foreground hover:text-primary transition-colors">Book Summaries</a></li>
              <li><a href="/reports" className="text-sm text-muted-foreground hover:text-primary transition-colors">Reports</a></li>
              <li><a href="/articles" className="text-sm text-muted-foreground hover:text-primary transition-colors">Articles</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</h3>
            <div className="mt-4 flex space-x-4">
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#1877F2] transition-colors" title="Facebook"><Facebook size={20} /></a>
              <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#1DA1F2] transition-colors" title="Twitter"><Twitter size={20} /></a>
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#E4405F] transition-colors" title="Instagram"><Instagram size={20} /></a>
              <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#0A66C2] transition-colors" title="LinkedIn"><Linkedin size={20} /></a>
              <a href={`mailto:${settings.contactEmail}`} className="text-muted-foreground hover:text-primary transition-colors" title="Email"><Mail size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-xs text-muted-foreground">
          <p>© {year} Hersi Insights. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
