"use client";

import Button from "./Button";
import Input from "./Input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  submitLabel?: string;
}

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search city, country, or trip...",
  submitLabel = "Search",
}: SearchBarProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
    >
      <div className="flex-1">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
      </div>
      <Button type="submit" variant="primary" size="md">
        {submitLabel}
      </Button>
    </form>
  );
}