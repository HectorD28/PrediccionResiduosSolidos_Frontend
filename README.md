# EcoWaste

Aplicacion web en Next.js para estimar la generacion de residuos urbanos a partir de la poblacion de una ciudad. El frontend consume una API local en `http://127.0.0.1:8000/predecir`.

## Requisitos

- Node.js 18 o superior
- pnpm
- La API de prediccion ejecutandose en `http://127.0.0.1:8000`

## Instalacion

1. Instala las dependencias:

```bash
pnpm install
```

## Ejecucion

1. Inicia la aplicacion en modo desarrollo:

```bash
pnpm dev
```

2. Abre la URL que muestre Next.js, normalmente:

```bash
http://localhost:3000
```

## Scripts disponibles

- `pnpm dev`: ejecuta el entorno de desarrollo.
- `pnpm build`: genera la version de produccion.
- `pnpm start`: inicia la aplicacion compilada.
- `pnpm lint`: ejecuta ESLint sobre el proyecto.

## API necesaria

El frontend envia una solicitud `POST` a `/predecir` con el siguiente cuerpo:

```json
{
  "poblacion": 100000
}
```

La respuesta esperada es similar a:

```json
{
  "toneladas_estimadas": 123.45
}
```

Si la API no esta activa, la interfaz mostrara un error de conexion al intentar calcular el impacto.

## Estructura principal

- `app/`: pagina principal y estilos globales.
- `components/`: interfaz del dashboard y componentes reutilizables.
- `components/ui/`: biblioteca de componentes visuales.
- `lib/`: utilidades compartidas.

## Notas

- La interfaz principal esta en `components/waste-dashboard.tsx`.
- Si tu backend usa otro puerto o ruta, actualiza la URL dentro de ese componente.