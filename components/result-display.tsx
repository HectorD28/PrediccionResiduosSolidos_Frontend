"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Recycle, TrendingUp, Truck } from "lucide-react"
import {
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

interface ResultDisplayProps {
  population: number
  toneladasEstimadas: number | null
  isLoading: boolean
  error: string | null
}

interface DatoReal {
  pob: number
  toneladas: number
}

export function ResultDisplay({
  population,
  toneladasEstimadas,
  isLoading,
  error,
}: ResultDisplayProps) {
  const [datosReales, setDatosReales] = useState<DatoReal[]>([])

  const lineaRegresion = useMemo(() => {
    if (datosReales.length < 2) {
      return [] as DatoReal[]
    }

    const n = datosReales.length
    const sumaX = datosReales.reduce((acc, item) => acc + item.pob, 0)
    const sumaY = datosReales.reduce((acc, item) => acc + item.toneladas, 0)
    const sumaXY = datosReales.reduce(
      (acc, item) => acc + item.pob * item.toneladas,
      0
    )
    const sumaX2 = datosReales.reduce((acc, item) => acc + item.pob * item.pob, 0)

    const denominador = n * sumaX2 - sumaX * sumaX
    if (denominador === 0) {
      return [] as DatoReal[]
    }

    const pendiente = (n * sumaXY - sumaX * sumaY) / denominador
    const intercepto = (sumaY - pendiente * sumaX) / n

    const poblaciones = datosReales.map((item) => item.pob)
    const minPob = Math.min(...poblaciones)
    const maxPob = Math.max(...poblaciones)

    return [
      { pob: minPob, toneladas: pendiente * minPob + intercepto },
      { pob: maxPob, toneladas: pendiente * maxPob + intercepto },
    ]
  }, [datosReales])

  useEffect(() => {
    const cargarDatosDataset = async () => {
      try {
        const respuesta = await fetch("http://127.0.0.1:8000/datos-grafico")
        if (!respuesta.ok) {
          return
        }

        const data = await respuesta.json()
        if (Array.isArray(data?.datos_reales)) {
          setDatosReales(data.datos_reales)
        }
      } catch (fetchError) {
        console.error("No se pudieron cargar los datos del grafico", fetchError)
      }
    }

    cargarDatosDataset()
  }, [])

  const formatToneladas = (num: number) => {
    return new Intl.NumberFormat("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)
  }

  if (error) {
    return (
      <Card className="border-destructive/50 bg-destructive/10">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 text-destructive">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="h-16 w-16 rounded-full border-4 border-primary/20"></div>
              <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-primary"></div>
            </div>
            <span className="text-muted-foreground">
              Calculando impacto ambiental...
            </span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (toneladasEstimadas === null) {
    return (
      <Card className="border-dashed border-border/50 bg-card/50">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
            <Recycle className="h-12 w-12 opacity-50" />
            <p className="text-center text-balance">
              Selecciona una población y presiona{" "}
              <span className="font-semibold text-primary">
                Calcular Impacto
              </span>{" "}
              para ver la estimación
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center gap-2">
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Toneladas Estimadas
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-primary md:text-6xl">
                {formatToneladas(toneladasEstimadas)}
              </span>
              <span className="text-xl text-muted-foreground">ton/año</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-2/20">
              <Truck className="h-6 w-6 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Camiones estimados/día
              </p>
              <p className="text-xl font-semibold text-foreground">
                {Math.ceil(toneladasEstimadas / 365 / 8)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-chart-4/20">
              <TrendingUp className="h-6 w-6 text-chart-4" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Promedio por habitante
              </p>
              <p className="text-xl font-semibold text-foreground">
                {((toneladasEstimadas * 1000) / (population * 365)).toFixed(2)} kg/hab/día
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50">
        <CardContent className="p-4">
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Relacion Real vs Modelo
          </h4>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={datosReales}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="pob"
                  type="number"
                  domain={["dataMin", "dataMax"]}
                  tickFormatter={(tick) => `${(tick / 1000).toFixed(0)}k`}
                />
                <YAxis dataKey="toneladas" type="number" />
                <Tooltip
                  formatter={(value: number) => [
                    `${formatToneladas(value)} ton`,
                    "Toneladas",
                  ]}
                  labelFormatter={(label) => `Poblacion: ${label}`}
                />

                <Scatter
                  name="Distritos reales"
                  data={datosReales}
                  dataKey="toneladas"
                  fill="#94a3b8"
                />

                {lineaRegresion.length > 1 && (
                  <Line
                    name="Linea de regresion"
                    type="linear"
                    data={lineaRegresion}
                    dataKey="toneladas"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={false}
                  />
                )}

                {toneladasEstimadas !== null && (
                  <Scatter
                    name="Tu prediccion"
                    data={[
                      {
                        pob: population,
                        toneladas: toneladasEstimadas,
                      },
                    ]}
                    dataKey="toneladas"
                    fill="#ef4444"
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
