import styles from "./TetherlingMascot.module.css";

// Tetherling, drawn from the artwork in public/mascot (one transparent WebP per expression,
// all on the same 808x566 canvas so the body never moves when the face changes).
// All five images are stacked and loaded up front; only the current one is visible, so switching
// expressions is instant.

export type TetherlingExpression = "neutral" | "happy" | "wink" | "curious" | "excited";

const EXPRESSIONS: TetherlingExpression[] = ["neutral", "happy", "wink", "curious", "excited"];

type Props = {
  expression?: TetherlingExpression;
  className?: string;
  /** Gentle floating motion. Reduced-motion users never see it. */
  animated?: boolean;
  /** Accessible name. When omitted the mascot is decoration and hidden from screen readers. */
  label?: string;
};

export default function TetherlingMascot({ expression = "neutral", className, animated = true, label }: Props) {
  const classes = [styles.root, animated ? styles.animated : "", className ?? ""].filter(Boolean).join(" ");

  return (
    <span className={classes} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <span className={styles.float}>
        {EXPRESSIONS.map((e) => (
          // eslint-disable-next-line @next/next/no-img-element -- small static art; next/image adds nothing here
          <img
            key={e}
            src={`/mascot/${e}.webp`}
            alt=""
            width={808}
            height={566}
            draggable={false}
            decoding="async"
            className={styles.img}
            data-on={e === expression}
          />
        ))}
      </span>
    </span>
  );
}
