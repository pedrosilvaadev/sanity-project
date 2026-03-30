"use client";

import { Button } from "@/components/ui/button";

type QuantitySelectorProps = {
  value: number;
  max: number;
  onChange: (nextValue: number) => void;
};

export function QuantitySelector({ value, max, onChange }: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-md border border-border">
      <Button
        type="button"
        variant="ghost"
        className="rounded-none"
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        -
      </Button>
      <span className="w-12 text-center text-sm font-medium">{value}</span>
      <Button
        type="button"
        variant="ghost"
        className="rounded-none"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </Button>
    </div>
  );
}
