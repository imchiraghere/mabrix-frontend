import cx from "../../../utils/tailwind-merge";
import OptionCard from "./option-card";
import { OPTION_GRID_COLUMNS, OPTION_STEP_BY_KEY, getOptionDetails } from "../helper";

export default function OptionGroup({ options, kind, file, selected, disabled, onSelect }) {
  const handleKeyDown = (event) => {
    const step = OPTION_STEP_BY_KEY[event.key];
    if (!step || disabled) return;
    event.preventDefault();
    const next = options[(options.indexOf(selected) + step + options.length) % options.length];
    onSelect(next);
    event.currentTarget.querySelector(`[data-option="${next}"]`)?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label="Processing option"
      onKeyDown={handleKeyDown}
      className={cx("grid grid-cols-1 gap-2.5", OPTION_GRID_COLUMNS[options.length])}
    >
      {options.map((option) => (
        <OptionCard
          key={option}
          option={option}
          details={getOptionDetails(option, kind, file)}
          selected={option === selected}
          disabled={disabled}
          onSelect={() => onSelect(option)}
        />
      ))}
    </div>
  );
}
