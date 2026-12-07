import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

import type { NewServiceInput } from "../../../../shared/types/service";
import styles from "./AddServiceModal.module.css";

interface AddServiceModalProps {
  onClose: () => void;
  onSubmit: (service: NewServiceInput) => Promise<void>;
}

const AddServiceModal = ({ onClose, onSubmit }: AddServiceModalProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("2000");
  const [durationMinutes, setDurationMinutes] = useState("60");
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

  const numericPrice = Number(price);
  const numericDuration = Number(durationMinutes);
  const isValid = name.trim().length > 0
    && Number.isFinite(numericPrice)
    && numericPrice > 0
    && Number.isInteger(numericDuration)
    && numericDuration > 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(false);

    try {
      await onSubmit({
        name: name.trim(),
        price: numericPrice,
        durationMinutes: numericDuration,
      });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const modal = (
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
        aria-labelledby="add-service-title"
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
          <p className={styles.eyebrow}>{t("servicesPage.modalEyebrow")}</p>
          <h2 className={styles.title} id="add-service-title">
            {t("servicesPage.modalTitle")}
          </h2>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="service-name">
              {t("servicesPage.nameLabel")}
            </label>
            <input
              className={styles.input}
              id="service-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoFocus
              maxLength={80}
              required
            />
          </div>

          <div className={styles.fieldsRow}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="service-price">
                {t("servicesPage.priceLabel")}
              </label>
              <input
                className={styles.input}
                id="service-price"
                type="number"
                min="1"
                step="1"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="service-duration">
                {t("servicesPage.durationLabel")}
              </label>
              <input
                className={styles.input}
                id="service-duration"
                type="number"
                min="1"
                step="1"
                value={durationMinutes}
                onChange={(event) => setDurationMinutes(event.target.value)}
                required
              />
            </div>
          </div>

          {submitError && (
            <p className={styles.error} role="alert">
              {t("servicesPage.saveError")}
            </p>
          )}

          <button className={styles.submitButton} type="submit" disabled={!isValid || isSubmitting}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>{t("servicesPage.add")}</span>
          </button>
        </form>
      </section>
    </div>
  );

  return createPortal(modal, document.body);
};

export default AddServiceModal;
