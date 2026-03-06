import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaSecondaryText: string;
  aboutHref: string;
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaSecondaryText,
  aboutHref,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-surface to-blue-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-secondary"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-6 text-lg sm:text-xl text-muted leading-relaxed"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="primary">{ctaText}</Button>
            <Button variant="secondary" href={aboutHref}>
              {ctaSecondaryText}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
