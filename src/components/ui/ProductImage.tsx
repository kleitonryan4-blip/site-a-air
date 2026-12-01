import Image from "next/image";
import { AcaiIllustration } from "@/components/illustrations/AcaiIllustration";
import type { IllustrationVariant } from "@/components/illustrations/variants";

/**
 * Exibe a foto real quando houver (`src`), caso contrário
 * renderiza a ilustração vetorial da marca.
 *
 * Assim você pode adicionar as fotos aos poucos: basta soltar o
 * arquivo em /public/produtos/ e informar o caminho no catálogo.
 */
export function ProductImage({
  src,
  alt,
  variant,
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: {
  src?: string | null;
  alt: string;
  variant: IllustrationVariant;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AcaiIllustration variant={variant} />
    </div>
  );
}
