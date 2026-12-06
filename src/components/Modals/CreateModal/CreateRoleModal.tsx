"use client";

import { useForm } from "react-hook-form";
import { LuShieldCheck } from "react-icons/lu";

import ReusableModal from "@/components/Reusable/ReusableModal";
import { Button, Input, Textarea } from "@/components/Reusable";
import ToggleSwitch from "@/components/Reusable/ToggleSwitch";
import { useCreateRoleMutation } from "@/redux/service/role/roleApi";
import { useAppDispatch } from "@/redux/hooks";
import { showFeedback } from "@/redux/features/feedback/feedbackSlice";

export interface CreateRolePayload {
  name: string;
  description: string | null;
  isSystem: boolean;
}

interface CreateRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RoleFormValues {
  name: string;
  description: string;
  isSystem: boolean;
}

const defaultValues: RoleFormValues = {
  name: "",
  description: "",
  isSystem: false,
};

export default function CreateRoleModal({
  isOpen,
  onClose,
}: CreateRoleModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RoleFormValues>({
    defaultValues,
  });

  const [createRole, { isLoading }] = useCreateRoleMutation();
  const dispatch = useAppDispatch();
  const isBusy = isSubmitting || isLoading;

  const handleClose = () => {
    if (isBusy) return;

    reset(defaultValues);
    onClose();
  };

  const onSubmit = async (values: RoleFormValues) => {
    const payload: CreateRolePayload = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      isSystem: values.isSystem,
    };

    try {
      const response = await createRole(payload).unwrap();
      if (response) {
        reset(defaultValues);
        onClose();

        dispatch(
          showFeedback({
            type: "success",
            title: "Role Created!",
            message: "Your new role has been created successfully.",
          }),
        );
      }
    } catch (error) {
      console.error("Failed to create role:", error);

      dispatch(
        showFeedback({
          type: "error",
          title: "Creation Failed!",
          message: "Something went wrong while creating the role.",
        }),
      );
    }
  };

  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Role"
      description="Create a new role and define its basic information."
      size="md"
      footer={
        <>
          <Button
            type="button"
            form="create-role-form"
            variant="outline"
            onClick={handleClose}
            disabled={isBusy}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="create-role-form"
            variant="accent"
            disabled={isBusy}
          >
            {isBusy ? "Creating..." : "Create Role"}
          </Button>
        </>
      }
    >
      <form
        id="create-role-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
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
