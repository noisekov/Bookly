import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import type { NewEmployeeInput } from "../../../../shared/types/employee";
import styles from "./AddEmployeeModal.module.css";

interface AddEmployeeModalProps {
  onClose: () => void;
  onSubmit: (employee: NewEmployeeInput) => Promise<void>;
}

const AddEmployeeModal = ({ onClose, onSubmit }: AddEmployeeModalProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const isValid = name.trim().length > 1 && role.trim().length > 1;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(false);

    try {
      await onSubmit({ name: name.trim(), role: role.trim() });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-employee-title"
      >
        <button
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label={t("bookingWizard.close")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <header className={styles.header}>
          <p className={styles.eyebrow}>{t("teamPage.modalEyebrow")}</p>
          <h2 className={styles.title} id="add-employee-title">
            {t("teamPage.modalTitle")}
          </h2>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="employee-name">
              {t("teamPage.nameLabel")}
            </label>
            <input
              className={styles.input}
              id="employee-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoFocus
              autoComplete="name"
              maxLength={80}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="employee-role">
              {t("teamPage.roleLabel")}
            </label>
            <input
              className={styles.input}
              id="employee-role"
              type="text"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              maxLength={80}
              required
            />
          </div>

          {submitError && (
            <p className={styles.error} role="alert">
              {t("teamPage.saveError")}
            </p>
          )}

          <button
            className={styles.submitButton}
            type="submit"
            disabled={!isValid || isSubmitting}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>{t("teamPage.add")}</span>
          </button>
        </form>
      </section>
    </div>,
    document.body,
  );
};

export default AddEmployeeModal;
