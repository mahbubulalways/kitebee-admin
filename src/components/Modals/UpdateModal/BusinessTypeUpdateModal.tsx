"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { LuBriefcaseBusiness } from "react-icons/lu";

import ReusableModal from "@/components/Reusable/ReusableModal";
import { Button, Input, Textarea } from "@/components/Reusable";
import ImageUpload from "@/components/Reusable/ImageUpload";
import ToggleSwitch from "@/components/Reusable/ToggleSwitch";
import TagInput from "@/components/Reusable/TagInput";

import { useUpdateBusinessMutation } from "@/redux/service/business-type/business-type.api";
import { useGetRolesOptionsQuery } from "@/redux/service/role/roleApi";

import { formatLabelValueArray } from "@/utils/formatLabelValueArray";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { CreateUpdateError } from "@/components/Common/CreateUpdateError";
import { showFeedback } from "@/redux/features/feedback/feedbackSlice";
import { useAppDispatch } from "@/redux/hooks";
import modifyPayload from "@/utils/modifyPayload";

import type { BusinessTypeCreateModalProps } from "@/components/Shared/modal/modal";
import { CreateBusinessTypePayload } from "@/redux/service/business-type/business-type.type";

interface BusinessType {
  id: string;
  name: string;
  description: string;
  image: string;
  isActive: boolean;
  roles: string[];
}

interface BusinessTypeUpdateModalProps extends BusinessTypeCreateModalProps {
  business: BusinessType | null;
}

const defaultValues: CreateBusinessTypePayload = {
  name: "",
  description: "",
  image: null,
  isActive: true,
  roles: [],
};

export default function BusinessTypeUpdateModal({
  isOpen,
  onClose,
  business,
}: BusinessTypeUpdateModalProps) {
  const [errorMessage, setErrorMessage] = useState("");

  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    control,
    reset,

    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<CreateBusinessTypePayload>({
    defaultValues,
    mode: "onSubmit",
  });

  const [updateBusiness, { isLoading: isUpdating }] =
    useUpdateBusinessMutation();

  const {
    data: rolesResponse,
    isLoading: isRolesLoading,
    isError: isRolesError,
  } = useGetRolesOptionsQuery(
    {},
    {
      refetchOnMountOrArgChange: true,
    },
  );

  const roles = formatLabelValueArray({
    data: rolesResponse?.data ?? [],
    label: "name",
    value: "id",
  });

  const isBusy = isSubmitting || isUpdating;

  // Populate form when business changes
  useEffect(() => {
    if (isOpen && business) {
      reset({
        name: business.name ?? "",
        description: business.description ?? "",
        image: business.image ?? "",
        isActive: business.isActive ?? true,
        roles: business.roles ?? [],
      });

      setErrorMessage("");
    }
  }, [isOpen, business, reset]);

  const handleClose = () => {
    if (isBusy) return;

    reset(defaultValues);
    setErrorMessage("");
    onClose();
  };

  const onSubmit = async (values: CreateBusinessTypePayload) => {
    if (!business?.id) return;
    setErrorMessage("");
    const changedData = Object.fromEntries(
      Object.entries(dirtyFields)
        .filter(([_, isDirty]) => isDirty === true)
        .map(([key]) => [key, values[key as keyof CreateBusinessTypePayload]]),
    );
    // if (Object.keys(changedData).length === 0) {
    //   handleClose();
    //   return;
    // }

    try {
      const formData = modifyPayload(changedData);

      const response = await updateBusiness({
        id: business.id,
        body: formData,
      }).unwrap();

      if (response?.success) {
        handleClose();

        dispatch(
          showFeedback({
            type: "success",
            title: "Business Updated!",
            message: response.message,
          }),
        );
      } else {
        dispatch(
          showFeedback({
            type: "error",
            title: "Business Update Failed!",
            message: response.message,
          }),
        );
      }
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Update Business Type"
      description="Update your business category information."
      size="md"
      hasError={!!errorMessage}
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
            form="update-business-type-form"
            variant="accent"
            disabled={isBusy || isRolesError || !business}
          >
            {isBusy ? "Updating..." : "Update Business Type"}
          </Button>
        </>
      }
    >
      <form
        id="update-business-type-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        {/* API Error */}
        {errorMessage && (
          <CreateUpdateError
            errorMessage={errorMessage}
            setErrorMessage={setErrorMessage}
            title="Unable to update business type"
          />
        )}

        {/* Business Name */}
        <Input<CreateBusinessTypePayload>
          name="name"
          register={register}
          rules={{
            required: "Business name is required",
          }}
          label="Business Name"
          placeholder="e.g. Restaurant"
          leftIcon={<LuBriefcaseBusiness />}
          error={errors.name}
          size="lg"
        />

        {/* Description */}
        <Textarea<CreateBusinessTypePayload>
          name="description"
          register={register}
          rules={{
            required: "Description is required",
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
        <TagInput<CreateBusinessTypePayload>
          name="roles"
          control={control}
          options={roles}
          label="Roles"
          placeholder={
            isRolesLoading
              ? "Loading roles..."
              : isRolesError
                ? "Roles error occurred"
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

          <ToggleSwitch<CreateBusinessTypePayload>
            name="isActive"
            register={register}
            label="Business type status"
            size="sm"
          />
        </div>

        {/* Image */}
        <ImageUpload<CreateBusinessTypePayload>
          name="image"
          register={register}
          label="Image"
          helperText="Upload a new image to replace the existing one."
          maxSizeMB={5}
          error={errors.image?.message}
          previewUrl={business?.image}
        />
      </form>
    </ReusableModal>
  );
}
