import styles from "./Filters.module.css";

type Props<T extends string> = {
  label: string;
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
};

export default function Filters<T extends string>({ label, options, selected, onSelect }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={styles.filters}>
      {options.map(option => (
        <button key={option} type="button" aria-pressed={option === selected}
          onClick={() => onSelect(option)}>{option}</button>
      ))}
    </div>
  );
}
