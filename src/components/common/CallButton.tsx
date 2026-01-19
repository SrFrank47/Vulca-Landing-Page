import { telHref, formatPhoneIntl } from "@/lib/utils";
import Button from "@/components/ui/Button";

type CallButtonProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
};

export default function CallButton({
  className,
  size = "md",
  label,
}: CallButtonProps) {
  return (
    <Button
      href={telHref()}
      variant="primary"
      size={size}
      className={className}
    >
      {label || `Llamar ${formatPhoneIntl()}`}
    </Button>
  );
}
