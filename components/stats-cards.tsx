"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Building2, Globe2 } from "lucide-react"

interface StatsCardsProps {
  population: number
}

export function StatsCards({ population }: StatsCardsProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("es-ES").format(num)
  }

  const stats = [
    {
      icon: Building2,
      label: "Tipo de Ciudad",
      value:
        population < 50000
          ? "Pequeña"
          : population < 200000
            ? "Mediana"
            : population < 500000
              ? "Grande"
              : "Metrópolis",
      color: "text-chart-1",
      bgColor: "bg-chart-1/20",
    },
    {
      icon: Leaf,
      label: "Puntos de Reciclaje",
      value: formatNumber(Math.ceil(population / 2500)),
      color: "text-chart-2",
      bgColor: "bg-chart-2/20",
    },
    {
      icon: Globe2,
      label: "Área de Servicio",
      value: `${formatNumber(Math.ceil(population / 5000))} km²`,
      color: "text-chart-4",
      bgColor: "bg-chart-4/20",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}
            >
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-xl font-semibold text-foreground">
                {stat.value}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
