"use client";

import { memo } from "react";
import { motion, AnimatePresence } from "motion/react";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

const FormField = memo(function FormField({
  id,
  label,
  required,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[#25324B] mb-1.5 font-['Epilogue',sans-serif]"
      >
        {label}
        {required && (
          <span className="text-[#D4183D] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
        {hint && (
          <span className="text-[#515B6F] font-normal ml-1.5 text-xs">
            {hint}
          </span>
        )}
      </label>

      {children}

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            id={`${id}-error`}
            role="alert"
            className="text-[#D4183D] text-xs mt-1.5 font-['Epilogue',sans-serif] flex items-center gap-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

export default FormField;
