import PageActions from "./components/PageActions/PageActions";
import styles from "./PageHeading.module.css";

interface PageHeadingProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  showAccentDot?: boolean;
}

const PageHeading = ({
  eyebrow,
  title,
  subtitle,
  showAccentDot = false,
}: PageHeadingProps) => {
  return (
    <section className={styles.headingRow} aria-labelledby="page-heading-title">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title} id="page-heading-title">
          {title}
          {showAccentDot && <span className={styles.titleDot} aria-hidden="true" />}
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <PageActions />
    </section>
  );
};

export default PageHeading;
