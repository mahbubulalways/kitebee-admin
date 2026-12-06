"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  LuImagePlus,
  LuUpload,
  LuX,
  LuImage,
  LuRefreshCw,
} from "react-icons/lu";

import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import { FiUploadCloud } from "react-icons/fi";

interface ImageUploadProps<T extends FieldValues = FieldValues> {
  name: Path<T>;
  register: UseFormRegister<T>;
  rules?: RegisterOptions<T, Path<T>>;

  label?: string;
  helperText?: string;
  error?: string;

  accept?: string;
  maxSizeMB?: number;
  required?: boolean;
  disabled?: boolean;

  previewUrl?: string;
  containerClassName?: string;
}

export default function ImageUpload<T extends FieldValues>({
  name,
  register,
  rules,
  label = "Upload Image",
  helperText = "PNG, JPG or WEBP",
  error,
  accept = "image/png,image/jpeg,image/webp",
  maxSizeMB = 5,
  required = false,
  disabled = false,
  previewUrl,
  containerClassName = "",
}: ImageUploadProps<T>) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [preview, setPreview] = useState<string | null>(previewUrl ?? null);

  const [localError, setLocalError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const registration = register(name, {
    ...rules,
    validate: {
      ...(typeof rules?.validate === "object" ? rules.validate : {}),

      fileSize: (files) => {
        const fileList = files as FileList;

        if (!fileList?.length) return true;

        return (
          fileList[0].size <= maxSizeMB * 1024 * 1024 ||
          `Image must be smaller than ${maxSizeMB} MB`
        );
      },

      fileType: (files) => {
        const fileList = files as FileList;

        if (!fileList?.length) return true;

        const acceptedTypes = accept.split(",").map((type) => type.trim());

        const isAccepted = acceptedTypes.some((type) =>
          type.endsWith("/*")
            ? fileList[0].type.startsWith(type.replace("/*", "/"))
            : fileList[0].type === type,
        );

        return isAccepted || "Please select a valid image file";
      },
    },
  });

  useEffect(() => {
    setPreview(previewUrl ?? null);
  }, [previewUrl]);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const updatePreview = (file: File | null) => {
    setPreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return file ? URL.createObjectURL(file) : null;
    });
  };

  const validateFile = (file: File): string | null => {
    const acceptedTypes = accept.split(",").map((type) => type.trim());

    const isAccepted = acceptedTypes.some((type) =>
      type.endsWith("/*")
        ? file.type.startsWith(type.replace("/*", "/"))
        : file.type === type,
    );

    if (!isAccepted) {
      return "Please select a valid image file.";
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      return `Image must be smaller than ${maxSizeMB} MB.`;
    }

    return null;
  };

  const handleFile = (file: File | null) => {
    if (!file || !inputRef.current || disabled) return;

    const validationError = validateFile(file);

    if (validationError) {
      setLocalError(validationError);
      return;
    }

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);

    inputRef.current.files = dataTransfer.files;

    updatePreview(file);
    setLocalError("");

    registration.onChange({
      target: inputRef.current,
      type: "change",
    });
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) return;

    const validationError = validateFile(file);

    if (validationError) {
      setLocalError(validationError);
      event.target.value = "";
      return;
    }

    setLocalError("");
    updatePreview(file);

    registration.onChange(event);
  };

  const handleRemove = () => {
    if (!inputRef.current || disabled) return;

    inputRef.current.value = "";

    updatePreview(null);
    setLocalError("");

    registration.onChange({
      target: inputRef.current,
      type: "change",
    });
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    handleFile(event.dataTransfer.files?.[0] ?? null);
  };

  const displayedError = error || localError;

  return (
    <div className={["flex flex-col gap-1.5", containerClassName].join(" ")}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text-secondary">
          {label}

          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}

      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={[
          "overflow-hidden rounded-lg border transition-all duration-200",
          isDragging
            ? "border-brand-accent bg-brand-accent/5"
            : displayedError
              ? "border-danger/60"
              : "border-border hover:border-brand-accent/50",
          disabled ? "cursor-not-allowed opacity-50" : "",
        ].join(" ")}
      >
        <input
          id={id}
          type="file"
          name={registration.name}
          accept={accept}
          disabled={disabled}
          required={required}
          ref={(node) => {
            inputRef.current = node;
            registration.ref(node);
          }}
          onBlur={registration.onBlur}
          onChange={handleInputChange}
          className="sr-only"
          tabIndex={-1}
        />

        {preview ? (
          <div className="flex items-center gap-3 p-3">
            {/* Image Preview */}
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-hover">
              <img
                src={preview}
                alt="Image preview"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Image Actions */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-sm font-medium text-text-primary">
                <LuImage className="h-4 w-4 shrink-0 text-brand-accent" />
                Image selected
              </div>

              <p className="mt-1 text-xs text-text-muted">
                Your image is ready to upload.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary disabled:opacity-50"
                >
                  <LuRefreshCw className="h-3 w-3" />
                  Replace
                </button>

                <button
                  type="button"
                  disabled={disabled}
                  onClick={handleRemove}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-danger transition-colors hover:bg-danger/10 disabled:opacity-50"
                >
                  <LuX className="h-3 w-3" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="flex min-h-28 w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-hover/50 disabled:cursor-not-allowed"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-accent/10 text-brand-accent">
              {isDragging ? (
                <LuUpload className="h-5 w-5" />
              ) : (
                <LuImagePlus className="h-5 w-5" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text-primary">
                {isDragging ? "Drop image here" : "Upload an image"}
              </p>

              <p className="mt-1 text-xs text-text-muted">
                Drag and drop or{" "}
                <span className="font-medium text-brand-accent">
                  browse files
                </span>
              </p>

              <p className="mt-1 text-[11px] text-text-muted">
                PNG, JPG, WEBP · Max {maxSizeMB} MB
              </p>
            </div>

            <FiUploadCloud className="h-10 w-10 cursor-pointer shrink-0 text-text-muted" />
          </button>
        )}
      </div>

      {displayedError ? (
        <p className="text-xs font-medium text-danger">{displayedError}</p>
      ) : (
        helperText && <p className="text-xs text-text-muted">{helperText}</p>
      )}
    </div>
  );
}
