# Contribución / Contributing

[Español](#español) · [English](#english)

---

## Español

Al contribuir a `industrial-energy-baseline`, tené en cuenta los siguientes principios:

### Principios centrales

1. **Integridad estadística**: La herramienta no debe confundir correlación con causalidad. Si un modelo no ajusta, no se oculta.
2. **Sin reentrenamiento silencioso**: Las líneas base (`baselines`) son artefactos estáticos. Los datos nuevos no las recalibran automáticamente.
3. **Transparencia de datos**: Todo descarte de *outliers* o imputación de datos debe quedar registrado de forma explícita.
4. **Reproducibilidad**: Todo resultado debe poder reproducirse a partir de los archivos de configuración y datos originales.
5. **Explicabilidad**: Evitar cajas negras, como selección automática de variables o modelos complejos, cuando un modelo simple (p. ej., regresión lineal múltiple) resulta suficiente y más transparente.

### Proceso de desarrollo

1. **Pruebas obligatorias**: Toda nueva funcionalidad debe incluir pruebas unitarias. Si afecta la detección de desempeño, debe incluir un dataset con *verdad conocida* (*Golden Dataset*) para verificar que la herramienta distingue mejoras y deterioros reales de los efectos de las variables explicativas.
2. **Estilo**: Se sigue `black` e `isort`. El código debe incluir *type hints* consistentes.
3. **Pull Requests**: Incluir descripciones claras sobre *por qué* se toma una decisión técnica y no solo *qué* cambia. Usar convenciones de commits semánticos (`feat:`, `fix:`, `docs:`, etc.).

---

## English

When contributing to `industrial-energy-baseline`, please keep the following principles in mind:

### Core Principles

1. **Statistical integrity**: The tool must not conflate correlation with causation. If a model does not fit, it is never hidden.
2. **No silent retraining**: Baselines are static artifacts. Incoming data does not recalibrate them automatically.
3. **Data transparency**: Any outlier removal or data imputation must be explicitly logged.
4. **Reproducibility**: Every result must be reproducible from the original configuration and input data files.
5. **Explainability**: Avoid black-box methods, such as automatic feature selection or overly complex models, when a simple model (e.g., multiple linear regression) is sufficient and more transparent.

### Development Workflow

1. **Mandatory tests**: Every new feature must include unit tests. If it affects performance detection, it must include a known-truth dataset (Golden Dataset) verifying that the tool separates real improvements and degradations from explanatory variable effects.
2. **Code style**: Follow `black` and `isort`. Code must include consistent type hints.
3. **Pull Requests**: Provide clear explanations of *why* a technical decision was made, not just *what* changed. Use semantic commit conventions (`feat:`, `fix:`, `docs:`, etc.).
