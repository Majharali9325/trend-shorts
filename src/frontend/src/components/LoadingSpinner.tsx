interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeClasses = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-3",
  lg: "w-12 h-12 border-4",
};

export function LoadingSpinner({
  size = "md",
  className = "",
  label,
}: LoadingSpinnerProps) {
  return (
    <output
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      aria-label={label ?? "Loading"}
    >
      <div
        className={`${sizeClasses[size]} rounded-full border-transparent animate-spin`}
        style={{
          borderTopColor: "oklch(0.68 0.28 343)",
          borderRightColor: "oklch(0.65 0.20 200)",
          borderStyle: "solid",
        }}
      />
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
    </output>
  );
}

export function PageLoadingState() {
  return (
    <div
      data-ocid="page.loading_state"
      className="flex items-center justify-center flex-1 min-h-[300px]"
    >
      <LoadingSpinner size="lg" label="Loading..." />
    </div>
  );
}
