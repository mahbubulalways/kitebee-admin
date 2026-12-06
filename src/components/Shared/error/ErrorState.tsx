import { Button } from "@/components/Reusable";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({
  message = "Something went wrong. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="rounded-xl border border-border bg-surface px-5 py-12 text-center">
      <p className="text-sm text-text-muted">{message}</p>

      {onRetry && (
        <Button onClick={onRetry} variant="accent" className="mt-4">
          Try again
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
