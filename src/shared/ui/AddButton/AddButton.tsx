import type { ReactNode } from "react";
import styles from "./AddButton.module.css";

interface AddButtonProps {
  children: ReactNode;
  onClick: () => void;
}

const AddButton = ({ children, onClick }: AddButtonProps) => {
  return (
    <button className={styles.button} type="button" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <span>{children}</span>
    </button>
  );
};

export default AddButton;
