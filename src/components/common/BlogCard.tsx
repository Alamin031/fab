import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, User } from 'lucide-react';
import { BlogPost } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group bg-white rounded-xl border border-border shadow-soft hover:shadow-medium transition-all duration-300 card-hover overflow-hidden">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-50">
        <Link href={`/blog/${post.slug}`}>
          <Image
            src={post.image.url}
            alt={post.image.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
        
        {/* Featured Badge */}
        {post.featured && (
          <div className="absolute top-3 left-3">
            <Badge variant="default" className="text-xs">
              Featured
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Meta Information */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>

        {/* Title */}
        <div>
          <Link href={`/blog/${post.slug}`}>
            <h3 className="font-semibold text-lg leading-tight text-foreground hover:text-primary transition-colors line-clamp-2 group-hover:text-primary">
              {post.title}
            </h3>
          </Link>
        </div>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${tag}`}
                className="inline-block text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
              >
                #{tag}
              </Link>
            ))}
            {post.tags.length > 3 && (
              <span className="text-xs text-muted-foreground self-center">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Author */}
        <div className="flex items-center gap-3 pt-2 border-t border-border">
          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-neutral-200">
            <Image
              src={post.author.avatar}
              alt={`${post.author.name} avatar`}
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs font-medium text-foreground">
                {post.author.name}
              </span>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {post.author.bio}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
