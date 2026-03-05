"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  AtSign,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileText,
  Loader2,
  Send,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSubmitApplicationMutation } from "@/redux/api/jobBoardApi";

// ─── Shared input class builders ─────────────────────────────────────────────

function inputCls(hasError: boolean) {
  return [
    // Layout & sizing
    "w-full h-12 rounded-xl px-4",
    // Typography — explicit dark text so it's always readable
    "text-[15px] font-medium text-[#25324B] font-['Epilogue',sans-serif]",
    "placeholder:text-[#B0BAC9] placeholder:font-normal",
    // Border & bg
    "border bg-white outline-none",
    "transition-all duration-200",
    // Focus
    "focus:ring-2 focus:ring-offset-0",
    hasError
      ? "border-[#D4183D] bg-red-50/30 focus:ring-[#D4183D]/20 focus:border-[#D4183D]"
      : "border-[#D6DDEB] hover:border-[#AAAFBC] focus:ring-[#4640DE]/20 focus:border-[#4640DE]",
  ].join(" ");
}

function textareaCls(hasError: boolean) {
  return [
    "w-full rounded-xl px-4 py-3",
    "text-[15px] font-medium text-[#25324B] font-['Epilogue',sans-serif] leading-relaxed",
    "placeholder:text-[#B0BAC9] placeholder:font-normal",
    "border bg-white outline-none resize-none",
    "transition-all duration-200",
    "focus:ring-2 focus:ring-offset-0",
    hasError
      ? "border-[#D4183D] bg-red-50/30 focus:ring-[#D4183D]/20 focus:border-[#D4183D]"
      : "border-[#D6DDEB] hover:border-[#AAAFBC] focus:ring-[#4640DE]/20 focus:border-[#4640DE]",
  ].join(" ");
}

// ─── Field wrapper ────────────────────────────────────────────────────────────

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  icon: Icon,
  children,
}: FieldProps) {
  return (
    <div className="space-y-1.5">
      {/* Label row */}
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="flex items-center gap-1.5 text-[13px] font-semibold text-[#25324B] font-['Epilogue',sans-serif] select-none"
        >
          {Icon && (
            <Icon className="w-3.5 h-3.5 text-[#4640DE]" aria-hidden="true" />
          )}
          {label}
          {required && (
            <span className="text-[#D4183D]" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {hint && (
          <span className="text-[11px] text-[#8C96AC] font-['Epilogue',sans-serif]">
            {hint}
          </span>
        )}
      </div>

      {/* Input slot */}
      {children}

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.15 }}
            role="alert"
            id={`${id}-error`}
            className="text-[12px] text-[#D4183D] font-['Epilogue',sans-serif] flex items-center gap-1"
          >
            <span aria-hidden="true">⚠</span> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Section divider ─────────────────────────────────────────────────────────

function SectionLabel({ step, label }: { step: number; label: string }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className="w-6 h-6 rounded-full bg-[#4640DE] flex items-center justify-center shrink-0">
        <span className="text-[11px] font-bold text-white font-['Epilogue',sans-serif]">
          {step}
        </span>
      </div>
      <span className="text-[12px] font-semibold text-[#515B6F] uppercase tracking-widest font-['Epilogue',sans-serif]">
        {label}
      </span>
      <div className="flex-1 h-px bg-[#E9EBEE]" />
    </div>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────

export interface ApplicationFormProps {
  jobId: string;
  jobTitle: string;
  jobCompany: string;
  showForm: boolean;
  submitted: boolean;
  onSubmitSuccess: () => void;
  onHideForm: () => void;
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ApplicationForm({
  jobId,
  jobTitle,
  jobCompany,
  showForm,
  submitted,
  onSubmitSuccess,
  onHideForm,
}: ApplicationFormProps) {
  const [submitApplication, { isLoading: isSubmitting }] =
    useSubmitApplicationMutation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resumeLink: "",
    coverNote: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const set =
    (key: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData((d) => ({ ...d, [key]: e.target.value }));

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2)
      errors.name = "At least 2 characters required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.email = "Enter a valid email address";
    try {
      new URL(formData.resumeLink);
    } catch {
      errors.resumeLink = "Enter a valid URL (https://...)";
    }
    if (!formData.coverNote.trim() || formData.coverNote.trim().length < 10)
      errors.coverNote = "At least 10 characters required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await submitApplication({ jobId, ...formData }).unwrap();
      onSubmitSuccess();
      toast.success("Application submitted successfully!");
    } catch (err: unknown) {
      const apiError = err as { data?: { message?: string } };
      toast.error(
        apiError?.data?.message ?? "Failed to submit. Please try again.",
      );
    }
  };

  const coverNoteLen = formData.coverNote.length;

  return (
    <div id="apply-form">
      <AnimatePresence mode="wait">
        {/* ── Success ────────────────────────────────────────────────────────── */}
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl border border-emerald-100 p-10 text-center shadow-sm"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: "spring", bounce: 0.45 }}
              aria-hidden="true"
              className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </motion.div>

            <h3 className="text-2xl font-bold text-[#25324B] mb-2 font-['Epilogue',sans-serif]">
              Application Submitted!
            </h3>
            <p className="text-[#515B6F] text-[14.5px] font-['Epilogue',sans-serif] max-w-sm mx-auto leading-[1.75] mb-8">
              Thank you for applying to{" "}
              <strong className="text-[#25324B]">{jobTitle}</strong> at{" "}
              <strong className="text-[#25324B]">{jobCompany}</strong>.<br />
              The hiring team will review your application and reach out soon.
            </p>

            <Link href="/jobs">
              <Button
                variant="outline"
                className="font-['Epilogue',sans-serif] font-semibold border-[#D6DDEB] text-[#515B6F] hover:bg-[#F8F8FD] hover:text-[#25324B] hover:border-[#AAAFBC] rounded-xl h-11 px-6 transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
                Browse more jobs
              </Button>
            </Link>
          </motion.div>
        ) : showForm ? (
          /* ── Form ─────────────────────────────────────────────────────────── */
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl border border-[#D6DDEB] shadow-sm overflow-hidden"
          >
            {/* ── Form top band ── */}
            <div className="bg-[#25324B] px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8C96AC] font-['Epilogue',sans-serif] mb-1">
                    Applying for
                  </p>
                  <h3 className="text-[17px] font-bold text-white font-['Epilogue',sans-serif] leading-snug">
                    {jobTitle}
                  </h3>
                  <p className="text-[13px] text-[#8C96AC] font-['Epilogue',sans-serif] mt-0.5">
                    {jobCompany}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onHideForm}
                  className="shrink-0 text-[#8C96AC] hover:text-white transition-colors duration-200 p-1 rounded-lg hover:bg-white/10 mt-0.5"
                  aria-label="Close application form"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Step breadcrumb */}
              <div className="flex items-center gap-1.5 mt-4 text-[12px] font-['Epilogue',sans-serif]">
                <span className="text-[#8C96AC]">Job Details</span>
                <ChevronRight
                  className="w-3 h-3 text-[#8C96AC]"
                  aria-hidden="true"
                />
                <span className="text-white font-semibold">
                  Your Application
                </span>
              </div>
            </div>

            {/* ── Form body ── */}
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Job application form"
              className="p-6 md:p-8 space-y-7"
            >
              {/* Section 1 — Personal info */}
              <div className="space-y-5">
                <SectionLabel step={1} label="Personal Information" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full name */}
                  <Field
                    id="applicant-name"
                    label="Full Name"
                    required
                    icon={User}
                    error={formErrors.name}
                  >
                    <input
                      id="applicant-name"
                      placeholder="e.g. Jane Smith"
                      value={formData.name}
                      onChange={set("name")}
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={!!formErrors.name}
                      aria-describedby={
                        formErrors.name ? "applicant-name-error" : undefined
                      }
                      className={inputCls(!!formErrors.name)}
                    />
                  </Field>

                  {/* Email */}
                  <Field
                    id="applicant-email"
                    label="Email Address"
                    required
                    icon={AtSign}
                    error={formErrors.email}
                  >
                    <input
                      id="applicant-email"
                      type="email"
                      placeholder="e.g. jane@example.com"
                      value={formData.email}
                      onChange={set("email")}
                      autoComplete="email"
                      aria-required="true"
                      aria-invalid={!!formErrors.email}
                      aria-describedby={
                        formErrors.email ? "applicant-email-error" : undefined
                      }
                      className={inputCls(!!formErrors.email)}
                    />
                  </Field>
                </div>
              </div>

              {/* Section 2 — Documents */}
              <div className="space-y-5">
                <SectionLabel step={2} label="Documents" />

                {/* Resume link */}
                <Field
                  id="resume-link"
                  label="Resume Link"
                  required
                  hint="Google Drive · Dropbox · OneDrive"
                  icon={FileText}
                  error={formErrors.resumeLink}
                >
                  <div className="relative">
                    <ExternalLink
                      aria-hidden="true"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C96AC] pointer-events-none"
                    />
                    <input
                      id="resume-link"
                      type="url"
                      placeholder="https://drive.google.com/file/..."
                      value={formData.resumeLink}
                      onChange={set("resumeLink")}
                      aria-required="true"
                      aria-invalid={!!formErrors.resumeLink}
                      aria-describedby={
                        formErrors.resumeLink ? "resume-link-error" : undefined
                      }
                      className={`${inputCls(!!formErrors.resumeLink)} pl-10`}
                    />
                  </div>
                </Field>
              </div>

              {/* Section 3 — Cover note */}
              <div className="space-y-5">
                <SectionLabel step={3} label="Cover Note" />

                <Field
                  id="cover-note"
                  label="Why are you a great fit?"
                  required
                  error={formErrors.coverNote}
                >
                  <div className="relative">
                    <textarea
                      id="cover-note"
                      placeholder="Briefly introduce yourself and explain why you're excited about this role. Mention any relevant experience, skills, or achievements that make you stand out."
                      value={formData.coverNote}
                      onChange={set("coverNote")}
                      rows={6}
                      maxLength={1000}
                      aria-required="true"
                      aria-invalid={!!formErrors.coverNote}
                      aria-describedby={
                        formErrors.coverNote ? "cover-note-error" : undefined
                      }
                      className={textareaCls(!!formErrors.coverNote)}
                    />
                    {/* Character counter */}
                    <span
                      className={`absolute bottom-3 right-3.5 text-[11px] tabular-nums font-['Epilogue',sans-serif] pointer-events-none transition-colors duration-200 ${
                        coverNoteLen > 900
                          ? "text-[#D4183D]"
                          : coverNoteLen > 700
                            ? "text-amber-500"
                            : "text-[#B0BAC9]"
                      }`}
                    >
                      {coverNoteLen}/1000
                    </span>
                  </div>
                </Field>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#E9EBEE]" />

              {/* Action row */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 sm:flex-none sm:px-8 h-12 bg-[#4640DE] hover:bg-[#3530C9] text-white rounded-xl font-['Epilogue',sans-serif] font-bold text-[15px] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.35)] disabled:opacity-60 active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="w-4 h-4 animate-spin mr-2"
                        aria-hidden="true"
                      />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                      Submit Application
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={onHideForm}
                  className="h-12 sm:px-6 rounded-xl font-['Epilogue',sans-serif] font-semibold text-[15px] border-[#D6DDEB] text-[#515B6F] hover:bg-[#F8F8FD] hover:text-[#25324B] hover:border-[#AAAFBC] transition-all duration-200"
                >
                  Cancel
                </Button>

                <p className="text-[12px] text-[#8C96AC] font-['Epilogue',sans-serif] sm:ml-auto text-center sm:text-right leading-relaxed">
                  Fields marked <span className="text-[#D4183D]">*</span> are
                  required
                </p>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
