interface ImagePlaceholderProps {
  className?: string;
  label?: string;
  aspectRatio?: "square" | "video" | "portrait" | "auto";
}

const ImagePlaceholder = ({ 
  className = "", 
  label = "Click to edit image",
  aspectRatio = "auto"
}: ImagePlaceholderProps) => {
  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    auto: ""
  };

  return (
    <div 
      className={`bg-muted/50 border-2 border-dashed border-border flex items-center justify-center rounded-lg ${aspectClasses[aspectRatio]} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5"
          className="opacity-50"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <span className="text-xs font-medium opacity-70">
          {label}
        </span>
      </div>
    </div>
  );
};

export default ImagePlaceholder;
