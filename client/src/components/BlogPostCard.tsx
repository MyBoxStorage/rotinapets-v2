import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, User } from "lucide-react";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar?: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl?: string;
  featured?: boolean;
}

interface BlogPostCardProps {
  post: BlogPost;
  onClick?: () => void;
}

export function BlogPostCard({ post, onClick }: BlogPostCardProps) {
  if (post.featured) {
    return (
      <Card
        className="hover-elevate cursor-pointer overflow-hidden"
        onClick={onClick}
        data-testid={`card-blog-${post.id}`}
      >
        <div className="grid md:grid-cols-2 gap-0">
          {post.imageUrl && (
            <div className="aspect-video md:aspect-auto md:h-full overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="p-6 flex flex-col justify-center">
            <Badge variant="secondary" className="w-fit mb-3">
              {post.category}
            </Badge>
            <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
            <p className="text-muted-foreground mb-4 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  {post.authorAvatar && (
                    <AvatarImage src={post.authorAvatar} alt={post.author} />
                  )}
                  <AvatarFallback>
                    <User className="h-3 w-3" />
                  </AvatarFallback>
                </Avatar>
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className="hover-elevate cursor-pointer"
      onClick={onClick}
      data-testid={`card-blog-${post.id}`}
    >
      {post.imageUrl && (
        <div className="aspect-video overflow-hidden rounded-t-md">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <Badge variant="secondary" className="w-fit mb-2">
          {post.category}
        </Badge>
        <h3 className="text-lg font-semibold leading-tight">{post.title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {post.author}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
