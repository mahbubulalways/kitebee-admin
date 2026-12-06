"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { LuShieldCheck, LuX } from "react-icons/lu";

import ReusableModal from "@/components/Reusable/ReusableModal";
import { Button, Input, Textarea } from "@/components/Reusable";
import ToggleSwitch from "@/components/Reusable/ToggleSwitch";

import { useUpdateRoleMutation } from "@/redux/service/role/roleApi";
import { useAppDispatch } from "@/redux/hooks";
import { showFeedback } from "@/redux/features/feedback/feedbackSlice";
import { IRole } from "@/redux/service/role/roleTypes";
import { FiAlertCircle } from "react-icons/fi";

export interface UpdateRolePayload {
  name: string;
  description: string | null;
  isActive: boolean;
  isSystem: boolean;
}

interface UpdateRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: IRole | null;
}

interface RoleFormValues {
  name: string;
  description: string;
  isActive: boolean;
  isSystem: boolean;
}

const defaultValues: RoleFormValues = {
  name: "",
  description: "",
  isActive: false,
  isSystem: false,
};

export default function UpdateRoleModal({
  isOpen,
  onClose,
  role,
}: UpdateRoleModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RoleFormValues>({
    defaultValues,
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [updateRole, { isLoading }] = useUpdateRoleMutation();
  const dispatch = useAppDispatch();

  const isBusy = isSubmitting || isLoading;

  // Populate form when selected role changes
  useEffect(() => {
    if (isOpen && role) {
      reset({
        name: role.name,
        description: role.description ?? "",
        isActive: role.isActive,
        isSystem: role.isSystem,
      });
    }
  }, [isOpen, role, reset]);

  const handleClose = () => {
    if (isBusy) return;
    reset(defaultValues);
    onClose();
  };

  const onSubmit = async (values: RoleFormValues) => {
    if (!role) return;
    const payload: UpdateRolePayload = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      isActive: values.isActive,
      isSystem: values.isSystem,
    };
    setErrorMessage("");
    try {
      await updateRole({
        id: role.id,
        body: payload,
      }).unwrap();

      reset(defaultValues);
      onClose();
      dispatch(
        showFeedback({
          type: "success",
          title: "Role Updated!",
          message: "Role information has been updated successfully.",
        }),
      );
    } catch (error: any) {
      setErrorMessage(error?.data?.message);
    }
  };

  if (!role) return null;

  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Update Role"
      description={`Update information for ${role.name}.`}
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
            form="update-role-form"
            variant="accent"
            disabled={isBusy}
          >
            {isBusy ? "Updating..." : "Save Changes"}
          </Button>
        </>
      }
    >
      <form
        id="update-role-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border p-4  bg-danger/30"
          >
            <FiAlertCircle size={19} className="mt-0.5 shrink-0 text-danger" />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-danger ">
                Unable to update role
              </p>

              <p className="mt-1 text-xs leading-relaxed text-danger">
                {errorMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setErrorMessage("")}
              aria-label="Dismiss error"
              className="shrink-0 rounded-md p-1 text-red-500 transition-colors hover:bg-red-100 dark:hover:bg-red-900/40"
            >
              <LuX size={16} />
            </button>
          </div>
        )}

        {/* Role Name */}
        <Input<RoleFormValues>
          name="name"
          register={register}
          rules={{
            required: "Role name is required",
            minLength: {
              value: 2,
              message: "Role name must be at least 2 characters",
            },
            maxLength: {
              value: 50,
              message: "Role name cannot exceed 50 characters",
            },
          }}
          label="Role Name"
          placeholder="e.g. Manager"
          leftIcon={<LuShieldCheck />}
          error={errors.name}
          size="lg"
        />

        {/* Description */}
        <Textarea<RoleFormValues>
          name="description"
          register={register}
          rules={{
            maxLength: {
              value: 100,
              message: "Description cannot exceed 100 characters",
            },
          }}
          label="Description"
          placeholder="Describe the responsibilities of this role..."
          rows={4}
          maxLength={100}
          showCount
          autoResize
          error={errors.description?.message}
        />

        {/* Role Status */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-secondary p-4">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Role Status
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Enable or disable this role for assignment.
            </p>
          </div>

          <ToggleSwitch<RoleFormValues>
            name="isActive"
            register={register}
            label="Active role status"
            size="sm"
          />
        </div>

        {/* System Role */}
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-secondary p-4">
          <div>
            <p className="text-sm font-semibold text-text-primary">
              System Role
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Mark this role as a system-managed role.
            </p>
          </div>

          <ToggleSwitch<RoleFormValues>
            name="isSystem"
            register={register}
            label="System role status"
            size="sm"
          />
        </div>
      </form>
    </ReusableModal>
  );
}
