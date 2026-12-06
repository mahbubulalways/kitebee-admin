"use client";

import { useEffect } from "react";
import { LuCheck, LuX } from "react-icons/lu";
import { FiAlertTriangle } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { hideFeedback } from "@/redux/features/feedback/feedbackSlice";

const feedbackStyles = {
  success: {
    icon: LuCheck,
    iconClass:
      "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-500/25",
    titleClass: "text-emerald-600 dark:text-emerald-400",
    progressClass: "bg-emerald-500",
    label: "SUCCESS",
  },
  warning: {
    icon: FiAlertTriangle,
    iconClass:
      "bg-gradient-to-br from-amber-300 to-amber-500 text-white shadow-lg shadow-amber-500/25",
    titleClass: "text-amber-600 dark:text-amber-400",
    progressClass: "bg-amber-500",
    label: "WARNING",
  },
  error: {
    icon: LuX,
    iconClass:
      "bg-gradient-to-br from-red-400 to-red-600 text-white shadow-lg shadow-red-500/25",
    titleClass: "text-red-600 dark:text-red-400",
    progressClass: "bg-red-500",
    label: "ERROR",
  },
};

export default function FeedbackModal() {
  const dispatch = useAppDispatch();
  const feedback = useAppSelector((state) => state.feedback);

  useEffect(() => {
    if (!feedback.isOpen || feedback.duration <= 0) return;

    const timer = window.setTimeout(() => {
      dispatch(hideFeedback());
    }, feedback.duration);

    return () => window.clearTimeout(timer);
  }, [feedback.isOpen, feedback.duration, dispatch]);

  if (!feedback.isOpen) return null;

  const style = feedbackStyles[feedback.type];
  const Icon = style.icon;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm animate-[feedback-fade-in_250ms_ease-out]"
      role="presentation"
      onClick={() => dispatch(hideFeedback())}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="feedback-title"
        aria-describedby="feedback-message"
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface px-7 pb-7 pt-9 text-center shadow-[0_25px_80px_-15px_rgba(0,0,0,0.3)] animate-[feedback-popup-in_400ms_cubic-bezier(0.16,1,0.3,1)] sm:px-10 sm:pb-9 sm:pt-11"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => dispatch(hideFeedback())}
          aria-label="Close feedback"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-all duration-200 hover:rotate-90 hover:bg-surface-secondary hover:text-text-primary"
        >
          <LuX size={19} />
        </button>

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-current opacity-[0.025] blur-3xl" />

        {/* Icon */}
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-surface-secondary">
          <div
            className={`flex h-[68px] w-[68px] items-center justify-center rounded-full ${style.iconClass} animate-[feedback-icon-in_500ms_cubic-bezier(0.16,1,0.3,1)]`}
          >
            {feedback.type === "success" ? (
              <svg viewBox="0 0 52 52" className="h-11 w-11" fill="none">
                <path
                  d="M14 27L22 35L39 17"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-[feedback-check-draw_600ms_ease-out_200ms_both]"
                  strokeDasharray="40"
                  strokeDashoffset="40"
                />
              </svg>
            ) : (
              <Icon size={34} strokeWidth={2.5} />
            )}
          </div>
        </div>

        {/* Status Label */}
        <div className="mt-6">
          <span
            className={`text-[10px] font-bold tracking-[0.2em] ${style.titleClass}`}
          >
            {style.label}
          </span>

          <h2
            id="feedback-title"
            className="mt-2 text-2xl font-bold tracking-tight text-text-primary"
          >
            {feedback.title}
          </h2>

          <p
            id="feedback-message"
            className="mx-auto mt-3 max-w-[300px] text-sm leading-7 text-text-muted"
          >
            {feedback.message}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => dispatch(hideFeedback())}
          className="mt-8 w-full rounded-xl bg-surface-secondary px-6 py-3.5 text-sm font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        >
          Got it
        </button>

        {/* Auto Close Progress */}
        {feedback.duration > 0 && (
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-surface-secondary">
            <div
              className={`h-full ${style.progressClass} animate-[feedback-progress_linear_forwards]`}
              style={{
                animationDuration: `${feedback.duration}ms`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
