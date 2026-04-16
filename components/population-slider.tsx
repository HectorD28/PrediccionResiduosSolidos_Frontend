"use client"

import { Slider } from "@/components/ui/slider"

interface PopulationSliderProps {
  value: number
  onChange: (value: number) => void
}

export function PopulationSlider({ value, onChange }: PopulationSliderProps) {
  const formatPopulation = (num: number) => {
    return new Intl.NumberFormat("es-ES").format(num)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted-foreground">
          Población
        </label>
        <span className="text-2xl font-bold text-primary tabular-nums">
          {formatPopulation(value)}
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(values) => onChange(values[0])}
        min={10000}
        max={1000000}
        step={10000}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>10,000</span>
        <span>1,000,000</span>
      </div>
    </div>
  )
}
