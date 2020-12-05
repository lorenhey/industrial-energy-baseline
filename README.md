# Industrial Energy Baseline

[Español](#español) · [English](#english)

[![ISO Standard](https://img.shields.io/badge/Norma-ISO%2050001%20%7C%20ISO%2050006-blue?style=for-the-badge)](https://www.iso.org/standard/60089.html)
[![Protocol](https://img.shields.io/badge/Protocol-IPMVP%20Opci%C3%B3n%20C-purple?style=for-the-badge)](https://evo-world.org/)
[![License](https://img.shields.io/badge/License-CC0%201.0-lightgrey?style=for-the-badge)](LICENSE)

---

## Español

`industrial-energy-baseline` separa los cambios reales de desempeño energético de los cambios explicados por producción, clima y operación.

Esta herramienta está diseñada para responder a una pregunta concreta en ingeniería de planta:
> *¿El desempeño energético de esta instalación realmente mejoró o empeoró, una vez corregidos los efectos de producción, clima, calendario y otras variables relevantes?*

### Características principales

*   **Modelado riguroso**: Distinción matemática clara entre consumo absoluto y desempeño energético real ($EnPI$).
*   **Alineación normativa**: Metodologías y umbrales compatibles con **ISO 50001**, **ISO 50006** y conceptos de **IPMVP** (Opción C: *Whole Facility* / Opción B: *Retrofit Isolation*).
*   **Validación según ASHRAE Guideline 14**:
    *   $R^2 \ge 0.75$ (bondad de ajuste).
    *   $CV(RMSE) \le 15.0\%$ (dispersión residual para datos mensuales).
    *   $NMBE \le \pm 0.50\%$ (control de sesgo sistemático).
    *   Pruebas $t$ de Student y prueba $F$ de significancia global ($p < 0.05$).
*   **Monitoreo CUSUM (*Cumulative Sum of Differences*)**:
    *   Detección gráfica de quiebres estructurales en el proceso.
    *   Cuantificación continua de la tasa de ahorro y persistencia de mejoras operativas.
*   **Incertidumbre M&V al 95 % de confianza**:
    *   Cálculo del intervalo de confianza para ahorros netos según $t$ de Student y cantidad de períodos ($n, m$).
*   **Consumo basal e intercepto ($\beta_0$)**:
    *   Descomposición de pérdidas fijas independientes de la producción (fugas, cañerías sin aislar, radiación).
*   **Casos de estudio industriales**:
    *   *Planta de curtido y acabado de cuero automotriz (Boxmark)*: Gas en calderas de secado continuo vs $m^2$ y $HDD_{18^\circ\text{C}}$.
    *   *Central de compresores de aire comprimido*: kWh vs $\text{Nm}^3$ y horas en carga.
    *   *Central de agua helada y HVAC*: Chillers centrífugos vs $CDD_{22^\circ\text{C}}$ y caudal circulado.
    *   *Caldera de vapor industrial*: Gas vs vapor saturado y temperatura de agua de alimentación.
*   **Multi-interfaz**: API de Python, CLI interactiva (`ieb`), tablero web local (Streamlit) y suite web local sin backend (`index.html`).

### Suite web interactiva local (`index.html`)

Podés abrir `index.html` directamente en cualquier navegador sin instalar dependencias ni backend.

La aplicación web incluye:
1. **Auditor de línea base**: Ajuste MCO en tiempo real, KPIs normativos y bandas de predicción al 95 %.
2. **Monitoreo CUSUM y M&V**: Curva de suma acumulada y matriz período a período.
3. **Indicadores EnPI**: Descomposición del consumo basal y $EnPI$ normalizado ($E_{\text{real}} / E_{\text{esperado}}$).
4. **Catálogo de casos**: Carga y auditoría inmediata de los 4 procesos industriales.
5. **Editor de datos y carga CSV**: Modificación interactiva de celdas y parser de datasets propios.
6. **Simulador de terminal CLI**: Emulador de comandos `ieb` en el navegador.
7. **Tratado teórico ISO 50006**: Formulaciones matemáticas con renderizado KaTeX.

### Instalación local (Python)

```bash
git clone https://github.com/lorenhey/industrial-energy-baseline.git
cd industrial-energy-baseline
pip install -e .
```

### Uso rápido (CLI)

```bash
# Validar la calidad del dataset (nulos, monotonía temporal)
ieb validate data.csv

# Crear y ajustar una línea base mediante regresión lineal MCO
ieb baseline-create data.csv config.yaml

# Ejecutar una demostración sintética completa con reporte Markdown
ieb demo

# Lanzar el tablero interactivo local (Streamlit)
ieb gui
```

### Estructura del repositorio

*   `index.html`: Suite web interactiva local sin backend.
*   `css/style.css`: Estilos visuales de tablero de control industrial.
*   `js/`: Motor de regresión lineal matricial, datasets industriales, renderizado SVG y controlador.
*   `industrial_energy_baseline/core/`: Funcionalidades base en Python (calidad de datos, acumuladores, excepciones).
*   `industrial_energy_baseline/models/`: Modelos estadísticos de regresión OLS.
*   `industrial_energy_baseline/analysis/`: Motores de línea base, evaluación de desempeño, CUSUM y generación de reportes.
*   `industrial_energy_baseline/cli/`: Interfaz de línea de comandos `ieb`.
*   `industrial_energy_baseline/gui/`: Interfaz gráfica interactiva en Streamlit.
*   `tests/`: Pruebas unitarias de ajuste de modelos y serialización.

### Licencia

[CC0 1.0 Universal (Dominio Público)](LICENSE).

---

## English

`industrial-energy-baseline` separates actual energy performance changes from variations explained by production, weather, and operating conditions.

This tool is built to answer a concrete plant-engineering question:
> *Did this facility's energy performance actually improve or deteriorate once the effects of production, weather, calendar, and other relevant variables are accounted for?*

### Key Features

*   **Rigorous modeling**: Clear mathematical distinction between absolute consumption and normalized energy performance ($EnPI$).
*   **Standards alignment**: Methods and thresholds compatible with **ISO 50001**, **ISO 50006**, and **IPMVP** concepts (Option C: Whole Facility / Option B: Retrofit Isolation).
*   **ASHRAE Guideline 14 validation**:
    *   $R^2 \ge 0.75$ (goodness of fit).
    *   $CV(RMSE) \le 15.0\%$ (residual dispersion for monthly data).
    *   $NMBE \le \pm 0.50\%$ (systematic bias control).
    *   Student's $t$-tests and global $F$-test ($p < 0.05$).
*   **CUSUM (Cumulative Sum of Differences) monitoring**:
    *   Graphical detection of structural shifts in the process.
    *   Continuous quantification of savings rates and persistence of operational improvements.
*   **M&V uncertainty at 95% confidence**:
    *   Confidence interval calculation for net savings based on Student's $t$ and period counts ($n, m$).
*   **Baseload consumption and intercept ($\beta_0$)**:
    *   Decomposition of fixed losses independent of production (leaks, uninsulated piping, radiation losses).
*   **Industrial case studies**:
    *   *Automotive leather tanning and finishing plant (Boxmark)*: Natural gas in continuous drying boilers vs. $m^2$ and $HDD_{18^\circ\text{C}}$.
    *   *Compressed air plant*: kWh vs. $\text{Nm}^3$ and loaded hours.
    *   *Chilled water and HVAC plant*: Centrifugal chillers vs. $CDD_{22^\circ\text{C}}$ and chilled water flow.
    *   *Industrial steam boiler*: Natural gas vs. saturated steam output and feedwater temperature.
*   **Multi-interface**: Python API, interactive CLI (`ieb`), local web dashboard (Streamlit), and zero-backend local web suite (`index.html`).

### Local Interactive Web Suite (`index.html`)

Open `index.html` directly in any browser with no backend or dependencies required.

The web application includes:
1. **Baseline Auditor**: Real-time OLS fitting, standards-based KPIs, and 95% prediction bands.
2. **CUSUM & M&V Monitoring**: Cumulative sum curve and period-by-period audit table.
3. **EnPI Indicators**: Baseload decomposition and normalized $EnPI$ ($E_{\text{actual}} / E_{\text{expected}}$).
4. **Case Catalog**: Immediate loading and auditing of the 4 industrial processes.
5. **Data Editor & CSV Upload**: Interactive cell editing and custom CSV parser.
6. **CLI Terminal Simulator**: In-browser `ieb` command emulator.
7. **ISO 50006 Theoretical Treatise**: Mathematical formulations with KaTeX rendering.

### Local Installation (Python)

```bash
git clone https://github.com/lorenhey/industrial-energy-baseline.git
cd industrial-energy-baseline
pip install -e .
```

### Quick Start (CLI)

```bash
# Validate dataset quality (nulls, timestamp monotonicity)
ieb validate data.csv

# Create and fit a baseline via OLS linear regression
ieb baseline-create data.csv config.yaml

# Run a full synthetic demo with Markdown report generation
ieb demo

# Launch the local interactive dashboard (Streamlit)
ieb gui
```

### Repository Structure

*   `index.html`: Local zero-backend interactive web suite.
*   `css/style.css`: Industrial control dashboard styles.
*   `js/`: Matrix linear regression engine, industrial datasets, SVG chart renderer, and app controller.
*   `industrial_energy_baseline/core/`: Core Python utilities (data quality, accumulators, exceptions).
*   `industrial_energy_baseline/models/`: Statistical OLS regression models.
*   `industrial_energy_baseline/analysis/`: Baseline, performance evaluation, CUSUM, and Markdown reporting engines.
*   `industrial_energy_baseline/cli/`: `ieb` command-line interface.
*   `industrial_energy_baseline/gui/`: Interactive Streamlit GUI.
*   `tests/`: Unit tests for model fitting and serialization.

### License

[CC0 1.0 Universal (Public Domain)](LICENSE).
