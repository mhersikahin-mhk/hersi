import React, { useEffect, useState } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { useLanguage } from '@/src/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { db, collection, addDoc, getDocs, getDoc, query, orderBy, serverTimestamp, deleteDoc, doc, updateDoc, auth, googleProvider, signInWithPopup, setDoc } from '@/src/lib/firebase';
import { toast } from 'sonner';
import { Plus, Trash, Edit, FileText, BarChart, Users, Settings, BookOpen, Send, LogIn, LayoutDashboard } from 'lucide-react';

export function AdminDashboard() {
  const { isAdmin, user, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const [posts, setPosts] = useState<any[]>([]);
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [siteSettings, setSiteSettings] = useState({
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
    contactEmail: ''
  });

  // New Post State
  const [newPost, setNewPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    type: 'article',
    language: 'en',
    published: false,
    featuredImage: ''
  });

  useEffect(() => {
    if (!isAdmin) return;
    
    const fetchData = async () => {
      try {
        const postsSnap = await getDocs(query(collection(db, 'posts'), orderBy('createdAt', 'desc')));
        setPosts(postsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        
        const subsSnap = await getDocs(collection(db, 'subscribers'));
        setSubscribers(subsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

        const settingsDoc = await getDoc(doc(db, 'settings', 'site'));
        if (settingsDoc.exists()) {
          setSiteSettings(settingsDoc.data() as any);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;
    
    try {
      const slug = newPost.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
      await addDoc(collection(db, 'posts'), {
        ...newPost,
        slug,
        authorId: user?.uid,
        authorName: user?.displayName || 'Mohammed Hersi',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        viewCount: 0
      });
      toast.success('Post created successfully!');
      setNewPost({ title: '', excerpt: '', content: '', type: 'article', language: 'en', published: false, featuredImage: '' });
      // Refresh
      const postsSnap = await getDocs(query(collection(db, 'posts'), orderBy('createdAt', 'desc')));
      setPosts(postsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) {
      toast.error('Failed to create post.');
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
      await deleteDoc(doc(db, 'posts', id));
      setPosts(posts.filter(p => p.id !== id));
      toast.success('Post deleted.');
    } catch (e) {
      toast.error('Deletion failed.');
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'settings', 'site'), siteSettings);
      toast.success('Site settings updated!');
    } catch (e) {
      toast.error('Failed to update settings.');
    }
  };

  if (authLoading) return <div className="container py-20 text-center flex flex-col items-center gap-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    <span className="text-muted-foreground italic">Verifying administrative access...</span>
  </div>;

  if (!isAdmin) return (
    <div className="container py-20 flex flex-col items-center justify-center text-center">
      <div className="mb-6 p-4 rounded-full bg-destructive/10 text-destructive">
        <Users className="h-12 w-12" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
      <p className="text-muted-foreground mb-8 max-w-sm">
        This area is reserved for Mohammed Hersi. Please log in with the authorized administrator account.
      </p>
      {!user && (
        <Button onClick={() => signInWithPopup(auth, googleProvider)}>
          <LogIn className="mr-2 h-4 w-4" /> Log In with Google
        </Button>
      )}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Experience Overview</h1>
        <p className="text-slate-500">Track and manage your insights, audience, and platform performance.</p>
      </div>

      <Tabs defaultValue={posts.length === 0 ? "new-post" : "posts"} className="space-y-6">
        <TabsList className="bg-muted p-1 rounded-lg">
          <TabsTrigger value="posts" className="gap-2"><FileText className="h-4 w-4" /> Content</TabsTrigger>
          <TabsTrigger value="new-post" className="gap-2"><Plus className="h-4 w-4" /> New Post</TabsTrigger>
          <TabsTrigger value="subscribers" className="gap-2"><Users className="h-4 w-4" /> Subscribers</TabsTrigger>
          <TabsTrigger value="analytics" className="gap-2"><BarChart className="h-4 w-4" /> Analytics</TabsTrigger>
          <TabsTrigger value="settings" className="gap-2"><Settings className="h-4 w-4" /> Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {posts.map(post => (
              <Card key={post.id} className="group overflow-hidden border-l-4 border-l-primary">
                <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                  <div className="space-y-1">
                    <CardTitle className="text-lg line-clamp-1">{post.title}</CardTitle>
                    <CardDescription>{post.type} • {post.language.toUpperCase()}</CardDescription>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeletePost(post.id)} className="text-destructive hover:bg-destructive/10"><Trash className="h-4 w-4" /></Button>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-xs text-muted-foreground line-clamp-2 italic">{post.excerpt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="new-post">
          <Card>
            <CardHeader>
              <CardTitle>Create New Insight</CardTitle>
              <CardDescription>Publish a new book summary, report, or article.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreatePost} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={newPost.title} onChange={e => setNewPost({...newPost, title: e.target.value})} placeholder="Professional growth in 2024..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Content Type</Label>
                    <Select value={newPost.type} onValueChange={v => setNewPost({...newPost, type: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="article">Article</SelectItem>
                        <SelectItem value="book-summary">Book Summary</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="politics">Politics</SelectItem>
                        <SelectItem value="self-development">Self Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="lang">Language</Label>
                    <Select value={newPost.language} onValueChange={v => setNewPost({...newPost, language: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English (Professional)</SelectItem>
                        <SelectItem value="so">Somali (Language of Heritage)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">Featured Image URL</Label>
                    <Input id="image" value={newPost.featuredImage} onChange={e => setNewPost({...newPost, featuredImage: e.target.value})} placeholder="https://..." />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt (Short Summary)</Label>
                  <Textarea id="excerpt" value={newPost.excerpt} onChange={e => setNewPost({...newPost, excerpt: e.target.value})} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Full Content (Markdown supported)</Label>
                  <Textarea id="content" className="min-h-[300px] font-mono" value={newPost.content} onChange={e => setNewPost({...newPost, content: e.target.value})} />
                </div>

                <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label className="text-base">Publish Immediately</Label>
                    <div className="text-sm text-muted-foreground">This content will be live on the platform once created.</div>
                  </div>
                  <Switch checked={newPost.published} onCheckedChange={v => setNewPost({...newPost, published: v})} />
                </div>

                <Button type="submit" className="w-full">Publish Insight</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscribers">
           <Card>
            <CardHeader>
              <CardTitle>Newsletter Subscribers ({subscribers.length})</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-2">
                  {subscribers.map(sub => (
                    <div key={sub.id} className="flex items-center justify-between p-2 border rounded hover:bg-muted/50 transition-colors">
                      <span className="text-sm font-medium">{sub.email}</span>
                      <span className="text-xs text-muted-foreground">{sub.createdAt?.toDate()?.toLocaleDateString() || 'Recently'}</span>
                    </div>
                  ))}
               </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
             <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground">Total Views</CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="text-3xl font-bold">1,284</div>
                  <p className="text-xs text-green-500 mt-1">+12% from last week</p>
               </CardContent>
             </Card>
             {/* Add more stats */}
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Platform Configuration</CardTitle>
              <CardDescription>Manage your social media links and contact information.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateSettings} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="facebook">Facebook Link</Label>
                    <Input 
                      id="facebook" 
                      value={siteSettings.facebook} 
                      onChange={e => setSiteSettings({...siteSettings, facebook: e.target.value})} 
                      placeholder="https://facebook.com/your-page"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitter">Twitter Link</Label>
                    <Input 
                      id="twitter" 
                      value={siteSettings.twitter} 
                      onChange={e => setSiteSettings({...siteSettings, twitter: e.target.value})} 
                      placeholder="https://twitter.com/your-handle"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram Link</Label>
                    <Input 
                      id="instagram" 
                      value={siteSettings.instagram} 
                      onChange={e => setSiteSettings({...siteSettings, instagram: e.target.value})} 
                      placeholder="https://instagram.com/your-profile"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn Link</Label>
                    <Input 
                      id="linkedin" 
                      value={siteSettings.linkedin} 
                      onChange={e => setSiteSettings({...siteSettings, linkedin: e.target.value})} 
                      placeholder="https://linkedin.com/in/your-profile"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Public Contact Email</Label>
                  <Input 
                    id="contactEmail" 
                    type="email"
                    value={siteSettings.contactEmail} 
                    onChange={e => setSiteSettings({...siteSettings, contactEmail: e.target.value})} 
                    placeholder="contact@hersiinsights.com"
                  />
                </div>
                <Button type="submit">Save Settings</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
