export interface AvatarProps {
  initials: string;
  tone?: string;
  small?: boolean;
}

export function Avatar({
  initials,
  tone = "blue",
  small = false,
}: AvatarProps) {
  return (
    <span
      className={`avatar avatar-${tone}${small ? " avatar-small" : ""}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
