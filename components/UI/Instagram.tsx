import * as React from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from "lucide-react";
import { cn } from "@/lib/utils";

interface InstagramPostProps {
  user?: {
    username?: string;
    avatar?: string;
    verified?: boolean;
  };
  image?: string;
  caption?: string;
  likes?: number;
  comments?: number;
  timeAgo?: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onBookmark?: () => void;
  onMore?: () => void;
}

const InstagramPost: React.FC<InstagramPostProps> = ({
  user = {
    username: "johndoe",
    avatar: "https://github.com/shadcn.png",
    verified: true,
  },
  image = "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba",
  caption = "Beautiful sunset at the beach 🌅 #nature #photography",
  likes = 1234,
  comments = 89,
  timeAgo = "2 HOURS AGO",
  isLiked = false,
  isBookmarked = false,
  onLike,
  onComment,
  onShare,
  onBookmark,
  onMore,
}) => {
  const [liked, setLiked] = React.useState(isLiked);
  const [bookmarked, setBookmarked] = React.useState(isBookmarked);
  const [likesCount, setLikesCount] = React.useState(likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
    onLike?.();
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark?.();
  };

  return (
    <div className="w-full max-w-md mx-auto bg-background border border-border rounded-lg overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.username}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500"
            />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-foreground">
              {user.username}
            </span>
            {user.verified && (
              <svg
                className="w-3.5 h-3.5 text-blue-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        </div>
        <button
          onClick={onMore}
          className="text-foreground hover:text-foreground/70 transition-colors"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <div className="relative w-full aspect-square bg-muted">
        <img
          src={image}
          alt="Post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={cn(
                "transition-all transform active:scale-90",
                liked ? "text-red-500" : "text-foreground hover:text-foreground/70"
              )}
            >
              <Heart
                className={cn("w-6 h-6", liked && "fill-current")}
              />
            </button>
            <button
              onClick={onComment}
              className="text-foreground hover:text-foreground/70 transition-colors transform active:scale-90"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button
              onClick={onShare}
              className="text-foreground hover:text-foreground/70 transition-colors transform active:scale-90"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button
            onClick={handleBookmark}
            className={cn(
              "transition-all transform active:scale-90",
              bookmarked ? "text-foreground" : "text-foreground hover:text-foreground/70"
            )}
          >
            <Bookmark
              className={cn("w-6 h-6", bookmarked && "fill-current")}
            />
          </button>
        </div>

        {/* Likes */}
        <div className="mb-2">
          <span className="text-sm font-semibold text-foreground">
            {likesCount.toLocaleString()} likes
          </span>
        </div>

        {/* Caption */}
        <div className="mb-2">
          <span className="text-sm">
            <span className="font-semibold text-foreground mr-2">
              {user.username}
            </span>
            <span className="text-foreground">{caption}</span>
          </span>
        </div>

        {/* View Comments */}
        {comments > 0 && (
          <button
            onClick={onComment}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
          >
            View all {comments} comments
          </button>
        )}

        {/* Time */}
        <div className="text-xs text-muted-foreground uppercase">
          {timeAgo}
        </div>
      </div>

      {/* Add Comment */}
      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button className="text-foreground hover:text-foreground/70 transition-colors">
            <Smile className="w-6 h-6" />
          </button>
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          <button className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default function InstagramPostDemo() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <InstagramPost
        user={{
          username: "travel_explorer",
          avatar: "https://github.com/shadcn.png",
          verified: true,
        }}
        image="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba"
        caption="Exploring the beautiful landscapes 🌄 #travel #adventure #nature"
        likes={2847}
        comments={156}
        timeAgo="3 HOURS AGO"
        onLike={() => console.log("Liked")}
        onComment={() => console.log("Comment")}
        onShare={() => console.log("Share")}
        onBookmark={() => console.log("Bookmark")}
        onMore={() => console.log("More options")}
      />
    </div>
  );
}

Copy Prompt
