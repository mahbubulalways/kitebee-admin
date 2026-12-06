import { LuShieldCheck, LuUserCog } from "react-icons/lu";

function RoleTypeBadge({ system }: { system: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${
        system
          ? "bg-brand-primary/10 text-brand-primary"
          : "bg-hover text-text-secondary"
      }`}
    >
      {system ? <LuShieldCheck size={13} /> : <LuUserCog size={13} />}
      {system ? "System" : "Custom"}
    </span>
  );
}

export default RoleTypeBadge;
