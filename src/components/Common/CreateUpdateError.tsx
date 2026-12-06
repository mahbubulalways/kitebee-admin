import { Dispatch, SetStateAction } from "react";
import { FiAlertCircle } from "react-icons/fi";
import { LuX } from "react-icons/lu";

type TCreateUopdateError = {
  errorMessage: string;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  title: string;
};
export const CreateUpdateError = ({
  errorMessage,
  setErrorMessage,
  title,
}: TCreateUopdateError) => {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-white p-4 shadow-sm"
    >
      <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
        <FiAlertCircle size={18} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-red-700">{title}</p>

        <p className="mt-1 text-sm leading-relaxed text-red-600">
          {errorMessage}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setErrorMessage("")}
        aria-label="Dismiss error"
        className="flex size-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
      >
        <LuX size={16} />
      </button>
    </div>
  );
};
