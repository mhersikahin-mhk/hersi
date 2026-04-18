import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

interface PostCardProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    category: string;
    type: string;
    featuredImage?: string;
    createdAt: any;
    authorName: string;
    language: string;
  };
}

export function PostCard({ post }: PostCardProps) {
  const date = post.createdAt?.toDate ? post.createdAt.toDate() : new Date();

  const typeColors: any = {
    'article': 'border-t-slate-500',
    'book-summary': 'border-t-accent',
    'finance': 'border-t-blue-500',
    'politics': 'border-t-red-700',
    'self-development': 'border-t-green-600',
    'productivity': 'border-t-indigo-500'
  };

  return (
    <Card className={`flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-t-4 ${typeColors[post.type] || 'border-t-primary'}`}>
      {post.featuredImage && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={post.featuredImage || 'https://picsum.photos/seed/insight/600/400'}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
      
      <CardHeader className="p-5 pb-2">
        <div className="flex items-center gap-2 mb-2">
           <Badge variant="outline" className="capitalize text-[10px] tracking-wide">
            {post.type.replace('-', ' ')}
          </Badge>
          <Badge variant="secondary" className="text-[10px] tracking-wide uppercase">
            {post.language}
          </Badge>
        </div>
        <h3 className="line-clamp-2 text-xl font-bold leading-tight group-hover:text-primary transition-colors">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
      </CardHeader>
      
      <CardContent className="p-5 pt-2 flex-grow">
        <p className="line-clamp-3 text-sm text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between p-5 pt-0 border-t mt-auto text-[11px] text-muted-foreground pt-4">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {format(date, 'MMM d, yyyy')}
          </span>
          <span className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {post.authorName}
          </span>
        </div>
        <Link to={`/post/${post.id}`} className="text-primary hover:underline flex items-center gap-1 font-semibold">
          Read More <ArrowRight className="h-3 w-3" />
        </Link>
      </CardFooter>
    </Card>
  );
}
