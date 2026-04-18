import React, { useEffect, useState } from 'react';
import { Hero } from '@/src/components/Hero';
import { PostCard } from '@/src/components/PostCard';
import { db, collection, query, where, limit, getDocs, orderBy } from '@/src/lib/firebase';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { Skeleton } from '@/components/ui/skeleton';

export function HomePage() {
  const { t, lang } = useLanguage();
  const [latestPosts, setLatestPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(
          collection(db, 'posts'),
          where('published', '==', true),
          where('language', '==', lang),
          orderBy('createdAt', 'desc'),
          limit(6)
        );
        const querySnapshot = await getDocs(q);
        const posts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLatestPosts(posts);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [lang]);

  return (
    <>
      <Hero />
      <section className="container mx-auto px-6 py-16 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t('home.latest')}</h2>
            <p className="mt-2 text-muted-foreground italic">Insights curated for the intellectual mind.</p>
          </div>
          <a href="/articles" className="text-sm font-semibold text-primary hover:underline">View all insights →</a>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
             Array(3).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-video w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-20 w-full" />
                </div>
             ))
          ) : latestPosts.length > 0 ? (
            latestPosts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No insights published yet in this language. Check back soon!
            </div>
          )}
        </div>
      </section>
      
      {/* Categories / Topics section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-6 lg:px-8">
           <h2 className="mb-12 text-center text-2xl font-bold tracking-tight uppercase text-muted-foreground">Topics of Expertise</h2>
           <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Finance', color: 'bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-600' },
                { name: 'Politics', color: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-600' },
                { name: 'Self Development', color: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-600' },
                { name: 'Book Summaries', color: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-600' },
                { name: 'Productivity', color: 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-600' },
                { name: 'Research', color: 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-600' }
              ].map(topic => (
                 <a 
                   key={topic.name} 
                   href={`/articles?topic=${topic.name.toLowerCase().replace(' ', '-')}`}
                   className={`rounded-full border px-6 py-2 text-sm font-semibold transition-all hover:text-white hover:shadow-lg ${topic.color}`}
                 >
                   {topic.name}
                 </a>
              ))}
           </div>
        </div>
      </section>
    </>
  );
}
