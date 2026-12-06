"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { LuBriefcaseBusiness, LuX } from "react-icons/lu";

import ReusableModal from "@/components/Reusable/ReusableModal";
import { Button, Input, Textarea } from "@/components/Reusable";
import ImageUpload from "@/components/Reusable/ImageUpload";
import ToggleSwitch from "@/components/Reusable/ToggleSwitch";
import TagInput from "@/components/Reusable/TagInput";

import { useCreateBusinessMutation } from "@/redux/service/business-type/business-type.api";
import { useGetRolesOptionsQuery } from "@/redux/service/role/roleApi";

import { formatLabelValueArray } from "@/utils/formatLabelValueArray";
import type { CreateBusinessTypePayload } from "@/redux/service/business-type/business-type.type";
import { FiAlertCircle } from "react-icons/fi";
import { CreateUpdateError } from "@/components/Common/CreateUpdateError";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { BusinessTypeCreateModalProps } from "@/components/Shared/modal/modal";
import { showFeedback } from "@/redux/features/feedback/feedbackSlice";
import { useAppDispatch } from "@/redux/hooks";
import modifyPayload from "@/utils/modifyPayload";

interface BusinessTypeFormValues {
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  roles: string[];
}

const defaultValues: BusinessTypeFormValues = {
  name: "",
  description: "",
  image: "",
  isActive: true,
  roles: [],
};

export default function BusinessTypeCreateModal({
  isOpen,
  onClose,
}: BusinessTypeCreateModalProps) {
  const [errorMessage, setErrorMessage] = useState("");
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BusinessTypeFormValues>({
    defaultValues,
    mode: "onSubmit",
  });

  const [createBusiness, { isLoading: isCreating }] =
    useCreateBusinessMutation();

  const {
    data: rolesResponse,
    isLoading: isRolesLoading,
    isError: isRolesError,
  } = useGetRolesOptionsQuery({}, { refetchOnMountOrArgChange: true });

  const roles = formatLabelValueArray({
    data: rolesResponse?.data ?? [],
    label: "name",
    value: "id",
  });

  const isBusy = isSubmitting || isCreating;

  const handleClose = () => {
    if (isBusy) return;
    reset(defaultValues);
    setErrorMessage("");
    onClose();
  };

  const onSubmit = async (values: BusinessTypeFormValues) => {
    setErrorMessage("");
    try {
      const formData = modifyPayload(values);
      const response = await createBusiness(formData).unwrap();

      if (response?.success) {
        handleClose();
        dispatch(
          showFeedback({
            type: "success",
            title: "Business Created!",
            message: response?.message,
          }),
        );
      } else {
        dispatch(
          showFeedback({
            type: "error",
            title: "Business Creation failed!",
            message: response?.message,
          }),
        );
      }
    } catch (error: unknown) {
      console.log(error);
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Business Type"
      description="Add a new business category to your KiteBee platform."
      size="md"
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isBusy}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="create-business-type-form"
            variant="accent"
            disabled={isBusy || isRolesError}
          >
            {isBusy ? "Creating..." : "Create Business Type"}
          </Button>
        </>
      }
    >
      <form
        id="create-business-type-form"
        onSubmit={handleSubmit(onSubmit)}
        onChange={() => {
          if (errorMessage) setErrorMessage("");
        }}
        className="space-y-5"
        noValidate
      >
        {/* API Error */}
        {errorMessage && (
          <CreateUpdateError
            errorMessage={errorMessage}
            setErrorMessage={setErrorMessage}
            title="Unable to create business type"
          />
        )}

        {/* Business Name */}
        <Input<BusinessTypeFormValues>
          name="name"
          register={register}
          rules={{
            required: "Business name is required",
            validate: (value) =>
              value.toString().length > 0 || "Business name cannot be empty",
          }}
          label="Business Name"
          placeholder="e.g. Restaurant"
          leftIcon={<LuBriefcaseBusiness />}
          error={errors.name}
          size="lg"
        />

        {/* Description */}
        <Textarea<BusinessTypeFormValues>
          name="description"
          register={register}
          rules={{
            required: "Description is required",
            validate: (value) => {
              const trimmed = value.toString();

              if (!trimmed) {
                return "Description is required";
              }

              if (trimmed.length < 10) {
                return "Description must be at least 10 characters";
              }

              return true;
            },
          }}
          label="Description"
          placeholder="Write your business description..."
          rows={4}
          maxLength={100}
          showCount
          autoResize
          error={errors.description?.message}
        />

        {/* Roles */}
        <TagInput<BusinessTypeFormValues>
          name="roles"
          control={control}
          options={roles || []}
          label="Roles"
          placeholder={
            isRolesLoading
              ? "Loading roles..."
              : isRolesError
                ? "Roles error occured"
                : "Select roles"
          }
          disabled={isRolesLoading || isRolesError}
          rules={{
            validate: (value) =>
              (Array.isArray(value) && value.length > 0) ||
              "Select at least one role",
          }}
          error={errors.roles?.message}
        />

        {isRolesError && (
          <p className="text-sm text-red-500">
            Failed to load roles. Please try again.
          </p>
        )}

        {/* Active Status */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-secondary p-4">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Active Status
            </p>

            <p className="mt-1 text-xs text-text-muted">
              Make this business type available on your platform.
            </p>
          </div>

          <ToggleSwitch<BusinessTypeFormValues>
            name="isActive"
            register={register}
            label="Business type status"
            size="sm"
          />
        </div>

        {/* Image */}
        <ImageUpload<BusinessTypeFormValues>
          name="image"
          register={register}
          label="Image"
          helperText="Upload a cover image for your business type."
          maxSizeMB={5}
          rules={{
            required: "Please upload an image",
          }}
          error={errors.image?.message}
        />
      </form>
    </ReusableModal>
  );
}
