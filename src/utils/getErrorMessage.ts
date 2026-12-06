export function getErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const apiError = error as {
      data?: {
        message?: string;
        errorSources?: { message?: string }[];
      };
      message?: string;
    };

    return (
      apiError.data?.message ||
      apiError.data?.errorSources?.[0]?.message ||
      apiError.message ||
      "Something went wrong. Please try again."
    );
  }

  return "Something went wrong. Please try again.";
}
