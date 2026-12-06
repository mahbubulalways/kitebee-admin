interface LoadingStateProps {
  count?: number;
  skeleton: React.ComponentType;
  className?: string;
}

const LoadingState = ({
  count = 6,
  skeleton: Skeleton,
  className = "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3",
}: LoadingStateProps) => {
  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} />
      ))}
    </div>
  );
};

export default LoadingState;
