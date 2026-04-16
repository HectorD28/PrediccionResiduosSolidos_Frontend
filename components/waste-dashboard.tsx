"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PopulationSlider } from "@/components/population-slider"
import { ResultDisplay } from "@/components/result-display"
import { StatsCards } from "@/components/stats-cards"
import { Recycle, Sparkles } from "lucide-react"

export function WasteDashboard() {
  const [population, setPopulation] = useState(100000)
  const [toneladasEstimadas, setToneladasEstimadas] = useState<number | null>(
    null
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCalculate = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("http://127.0.0.1:8000/predecir", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ poblacion: population }),
      })

      if (!response.ok) {
        throw new Error(`Error del servidor: ${response.status}`)
      }

      const data = await response.json()
      setToneladasEstimadas(data.toneladas_estimadas)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo conectar con el servidor. Verifica que la API esté ejecutándose en http://127.0.0.1:8000"
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
              <Recycle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                EcoWaste
              </h1>
              <p className="text-xs text-muted-foreground">
                Gestión de Residuos Urbanos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-chart-1"></span>
            <span className="text-sm text-muted-foreground">Sistema Activo</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Predicción de Impacto Ambiental
          </h2>
          <p className="mt-2 text-muted-foreground text-balance">
            Calcula la generación estimada de residuos sólidos urbanos basada en
            la población de tu ciudad
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Configurar Simulación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <PopulationSlider
                  value={population}
                  onChange={setPopulation}
                />

                <Button
                  onClick={handleCalculate}
                  disabled={isLoading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"></div>
                      Calculando...
                    </>
                  ) : (
                    <>
                      <Recycle className="mr-2 h-5 w-5" />
                      Calcular Impacto
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <StatsCards population={population} />
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">
              Resultados del Análisis
            </h3>
            <ResultDisplay
              population={population}
              toneladasEstimadas={toneladasEstimadas}
              isLoading={isLoading}
              error={error}
            />

            {/* Info Panel */}
            <Card className="border-border/50 bg-card/50">
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <svg
                      className="h-4 w-4 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium text-foreground">
                      Acerca del cálculo
                    </p>
                    <p className="mt-1">
                      Las estimaciones se basan en modelos predictivos que
                      consideran promedios regionales de generación de residuos
                      per cápita.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-border/50 bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <p>
              &copy; 2026 EcoWaste. Sistema de Gestión de Residuos Urbanos.
            </p>
            <p className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-chart-1"></span>
              API: http://127.0.0.1:8000
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
