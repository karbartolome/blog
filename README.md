# Blog 

Posts de ciencia de datos en R y Python, publicados en [karbartolome.github.io/blog](https://karbartolome.github.io/blog/).

⚠️ En desarrollo: se están migrando los posts del blog anterior.

## Estado de la migración

Los posts originales se escribieron en R Markdown con el paquete `distill`. Se migran
a Quarto, con correcciones y sin depender de `distill`.

✅ Migrado · 🚧 En proceso · ❌ Pendiente

De los 14 posts publicados en el blog anterior, 13 están migrados y 1 está en proceso.

### Posts publicados en el blog anterior

| Fecha | Post | Carpeta original | Carpeta nueva | Estado |
|:--|:--|:--|:--|:--|
| 2023-01-23 | Probabilidad de sobrevivir al hundimiento del Titanic | `titanic` | [`logistic_titanic`](posts/logistic_titanic/) | ✅ |
| 2022-12-04 | Transiciones en salarios de egresados universitarios | `markov-salarios` | [`markov_wages`](posts/markov_wages/) | ✅ |
| 2022-11-29 | Crea tu propio festival | `ggfestival` | [`cluster_spotify`](posts/cluster_spotify/) | ✅ |
| 2022-09-29 | Formato en tablas Pandas | `tablas-pandas` | [`pandas_subway`](posts/pandas_subway/) | ✅ |
| 2022-06-16 | Pipelines en Scikit-Learn | `scikit-pipelines` | [`pipelines_housing`](posts/pipelines_housing/) | 🚧 |
| 2022-01-15 | Uso del subte en la Ciudad Autónoma de Buenos Aires | `tablas-subte` | [`table_subway`](posts/table_subway/) | ✅ |
| 2021-07-28 | Análisis multivariado de características de las viviendas, educación y empleo en Argentina | `metodos-multivariados` | [`multivariate_poverty`](posts/multivariate_poverty/) | ✅ |
| 2021-07-09 | El efecto de cada capa en gráficos ggplot | `codehover-viz` | [`ggplot_layers`](posts/ggplot_layers/) | ✅ |
| 2021-06-13 | Tidypandas | `tidypandas` | [`tidypandas`](posts/tidypandas/) | ✅ |
| 2021-04-25 | Workflowsets in Time Series | `workflowsets-timeseries` | [`workflowsets_timeseries`](posts/workflowsets_timeseries/) | ✅ |
| 2021-03-25 | Automagic Tabs in Distill/Rmarkdown files and time series analysis | `AutomagicTabs` | [`tabs_timeseries`](posts/tabs_timeseries/) | ✅ |
| 2021-03-17 | Múltiples modelos sobre múltiples series de tiempo: Un enfoque Tidy | `seriestemporales` | [`models_timeseries`](posts/models_timeseries/) | ✅ |
| 2021-01-20 | Utilización de Eco Bicis en CABA | `CalendarPlots` | [`calendar_bikes`](posts/calendar_bikes/) | ✅ |
| 2021-01-20 | Redes en el comercio internacional | `RedesComerciales` | [`networks_trade`](posts/networks_trade/) | ✅ |

### Borradores no publicados

| Post | Carpeta original | Carpeta nueva | Estado |
|:--|:--|:--|:--|
| Scikit-Learn & Tidymodels: Pipelines | `scikitlearn` | [`pipelines_credit`](posts/pipelines_credit/) (borrador, solo Python) | 🚧 |
| Eco Science | `ecoscience` | | ❌ |
| A tidy approach to multiple classification models and recipes | `Errores tipo I y tipo II` | | ❌ |

No se incluyen las carpetas de prueba `Formato de posts`, `shiny` y `test`.

## Uso

```bash
quarto preview                            # ver el sitio localmente
quarto render posts/<slug>/<slug>.qmd     # ejecutar y renderizar un post
quarto render                             # renderizar todo el sitio en docs/
./lint_qmd.sh posts/<slug>/<slug>.qmd     # revisar el código Python de un post
```

El render del sitio completo usa los resultados guardados en `_freeze/`. Si cambia el código de un post,
hay que renderizarlo individualmente y commitear juntos el `.qmd`, `_freeze/` y `docs/`.

`lint_qmd.sh` usa [Ruff](https://docs.astral.sh/ruff/) mediante `uvx`, con la configuración de `ruff.toml`.

## Plantilla HTML

El sitio usa `math-template.html`, basado en la plantilla HTML de Quarto 1.4.553,
para cargar MathJax 3.2.2 con una versión y un hash de integridad fijos.
Al actualizar Quarto o MathJax, revisar la plantilla y actualizar el hash.
La plantilla de Quarto es copyright de Posit Software, PBC y se distribuye bajo
la [licencia MIT](third_party/quarto/LICENSE).

El post de Titanic incluye el JavaScript y CSS de tinytable; su licencia está en
[`third_party/tinytable`](third_party/tinytable/).

