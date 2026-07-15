"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { voucherSchema, type VoucherFormValues } from "@/lib/schema";
import { isValidVoucher, normalizeVoucher } from "@/lib/vouchers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface VoucherCardProps {
  onUnlock: (code: string) => void;
}

export function VoucherCard({ onUnlock }: VoucherCardProps) {
  const [invalidCode, setInvalidCode] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<VoucherFormValues>({
    resolver: zodResolver(voucherSchema),
    defaultValues: { code: "" },
  });

  const onSubmit = ({ code }: VoucherFormValues) => {
    if (isValidVoucher(code)) {
      setInvalidCode(false);
      onUnlock(normalizeVoucher(code));
    } else {
      setInvalidCode(true);
      setShakeKey((key) => key + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md"
    >
      <motion.div
        key={shakeKey}
        animate={
          shakeKey > 0 ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : undefined
        }
        transition={{ duration: 0.5 }}
        className="glass-dark rounded-3xl p-8 shadow-lifted sm:p-10"
      >
        <div className="mb-6 text-center">
          <p className="text-shimmer font-serif text-sm font-semibold uppercase tracking-[0.35em]">
            Jouw voucher
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Vul de code van je voucher in en ontdek wat er voor jou klaarstaat.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label htmlFor="voucher-code" className="sr-only">
            Vouchercode
          </label>
          <Input
            id="voucher-code"
            placeholder="XXXX-XXXX"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={invalidCode}
            aria-describedby={invalidCode ? "voucher-error" : undefined}
            {...register("code", {
              onChange: () => setInvalidCode(false),
            })}
          />

          <AnimatePresence>
            {invalidCode && (
              <motion.p
                id="voucher-error"
                role="alert"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="overflow-hidden text-center text-sm text-rose"
              >
                Deze code lijkt niet te kloppen. Kijk nog eens goed op je
                voucher, lief ❤️
              </motion.p>
            )}
          </AnimatePresence>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={isSubmitting}
            className="mt-6 w-full"
          >
            <Sparkles className="size-5" aria-hidden />
            Ontgrendel onze reis
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
}
