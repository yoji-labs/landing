import Image from "next/image";
import styles from "@/components/brand/yojilabs-loader.module.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

interface YojiLabsLoaderProps {
  size?: "sm" | "md" | "lg";
  variant?: "mark" | "full";
  className?: string;
}

/** The brand mark and wordmark easing in. It plays once; it has no looping state. */
export function YojiLabsLoader({ size = "md", variant = "full", className }: YojiLabsLoaderProps) {
  return (
    <div className={cn(styles.root, styles[size], className)}>
      <div className={cn(styles.frame, variant === "mark" && styles.markOnly)}>
        <span className={styles.markWrap}>
          <Image
            src={siteConfig.brand.symbol}
            alt=""
            width={116}
            height={114}
            sizes="72px"
            loading="eager"
            className={styles.mark}
          />
        </span>

        {variant === "full" ? <span className={styles.wordmark}>YOJI LABS</span> : null}
      </div>
    </div>
  );
}
