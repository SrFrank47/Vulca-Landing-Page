import { whatsappHref } from "@/lib/utils";
import Button from "@/components/ui/Button";

type WhatsAppButtonProps = {
  message?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
};

export default function WhatsAppButton({
  message,
  className,
  size = "md",
  label = "WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <Button
      href={whatsappHref(message)}
      variant="whatsapp"
      size={size}
      className={className}
      iconLeft={
        <img
          src="/icons/Digital_Glyph_White.svg"
          alt="WhatsApp"
          width={18}
          height={18}
        />
      }
    >
      {label}
    </Button>
  );
}
