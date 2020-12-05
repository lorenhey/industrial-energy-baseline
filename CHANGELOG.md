# Registro de Cambios / Changelog

[Español](#español) · [English](#english)

---

## Español

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) y el proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### [0.1.0] - 2021-09-14

#### Agregado
- Modelado base mediante regresión lineal múltiple (`statsmodels`).
- CLI para validación de datos y creación de líneas base (`ieb validate`, `ieb baseline-create`, `ieb demo`).
- Interfaz gráfica (GUI) base con Streamlit para análisis CUSUM y comparación Observado vs. Esperado.
- Generador de reportes en Markdown.
- Datasets sintéticos con *verdad conocida* y *falsa penalidad* para pruebas unitarias.
- Controles de calidad de datos y procesamiento de contadores acumulativos.

---

## English

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### [0.1.0] - 2021-09-14

#### Added
- Core modeling using multiple linear regression (`statsmodels`).
- CLI for data validation and baseline creation (`ieb validate`, `ieb baseline-create`, `ieb demo`).
- Base Streamlit GUI for CUSUM analysis and Observed vs. Expected comparison.
- Markdown report generator.
- Synthetic datasets with known ground truth and false-penalty cases for unit tests.
- Data quality checks and cumulative meter (accumulator) handling.
