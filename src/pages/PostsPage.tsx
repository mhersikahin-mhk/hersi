import React, { useEffect, useState } from 'react';
import { db, collection, query, where, getDocs, orderBy } from '@/src/lib/firebase';
import { PostCard } from '@/src/components/PostCard';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { Skeleton } from '@/components/ui/skeleton';

export function PostsPage({ type }: { type?: string }) {
  const { t, lang } = useLanguage();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        let q = query(
          collection(db, 'posts'),
          where('published', '==', true),
          where('language', '==', lang),
          orderBy('createdAt', 'desc')
        );
        
        if (type) {
          q = query(q, where('type', '==', type));
        }

        const querySnapshot = await getDocs(q);
        const fetchedPosts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(fetchedPosts);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [lang, type]);

  const titles: any = {
    'book-summary': t('nav.summaries'),
    'article': t('nav.articles'),
    'finance': 'Finance Insights',
    'politics': 'Politics Analysis'
  };

  return (
    <div className="container mx-auto px-6 py-16 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight">{type ? titles[type] || t('nav.articles') : t('nav.articles')}</h1>
        <p className="mt-2 text-muted-foreground italic">Deep dives and analytical perspectives.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-video w-full rounded-xl" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-20 w-full" />
            </div>
          ))
        ) : posts.length > 0 ? (
          posts.map(post => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="col-span-full py-20 text-center text-muted-foreground italic border rounded-xl border-dashed">
            No insights published in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
