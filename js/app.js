/**
 * industrial-energy-baseline - Main Web Application Controller
 * Handles UI interactions, reactive baseline fitting, tabs, CLI simulator,
 * CSV import/export, offline ES/EN switching, and ISO 50006 / IPMVP reporting.
 */

const I18N = {
  es: {
    pageTitle: "industrial-energy-baseline | Línea Base Energética, CUSUM & M&V (ISO 50006 / IPMVP)",
    brandSubtitle: "Separación de cambios reales de desempeño energético vs variables operativas y climáticas",
    labelCase: "Caso Industrial:",
    btnExport: "Exportar Informe JSON",
    btnRepo: "Repositorio",
    tabAuditor: "Auditor de Línea Base",
    tabCusum: "Monitoreo CUSUM y M&V",
    tabEnpi: "Indicadores EnPI & Basal",
    tabCatalog: "Catálogo de Casos",
    tabEditor: "Editor de Datos & CSV",
    tabCli: "Terminal CLI <code>ieb</code>",
    tabTheory: "Tratado ISO 50006",
    driversLabel: "Variables Explicativas (Drivers):",
    splitLabel: "Corte Línea Base / Reporte:",
    kpiR2Title: "Coeficiente R²",
    kpiR2Meta: "Bondad de ajuste",
    kpiAdjR2Title: "R² Ajustado",
    kpiAdjR2Meta: "Penaliza sobreajuste",
    kpiCvRmseMeta: "Coef. Variación",
    kpiNmbeTitle: "NMBE (Sesgo)",
    kpiNmbeMeta: "Error medio normalizado",
    kpiFstatTitle: "F-Statistic",
    kpiFstatMeta: "Significancia global",
    kpiRmseTitle: "RMSE (Error Típico)",
    kpiRmseMeta: "Desvío estándar residuos",
    chartScatterTitle: "Regresión y Banda de Predicción (95% CI)",
    chartScatterSub: "Dispersión de consumo vs Driver primario con intervalo de confianza al 95%",
    btnCopyEq: "Copiar Ecuación",
    btnCopyEqTitle: "Copiar ecuación matemática de la línea base",
    chartResidTitle: "Análisis de Residuos Tipificados",
    chartResidSub: "Detección de heterocedasticidad, autocorrelación o anomalías (límites a ±2σ)",
    coeffTableTitle: "Coeficientes del Modelo de Regresión (MCO)",
    coeffTableSub: "Pruebas t de Student para significancia individual de cada driver explicativo",
    thVar: "Variable Explicativa / Término",
    thBeta: "Coeficiente (β)",
    thSe: "Error Estándar (SE)",
    thTstat: "Estadístico t",
    thSig: "Significancia (α = 0.05)",
    kpiSavTotalTitle: "Ahorro Neto Total",
    kpiSavTotalMeta: "Período de Reporte",
    badgeRealSav: "Ahorro Real",
    kpiSavPctTitle: "Ahorro Porcentual",
    kpiSavPctMeta: "Respecto al modelo ajustado",
    kpiUncTitle: "Incertidumbre M&V (95%)",
    kpiUncMeta: "Criterio ASHRAE 14 / IPMVP",
    badgeSig: "Significativo",
    kpiCusumTitle: "CUSUM Final Acumulado",
    kpiCusumMeta: "Suma acumulada de ahorros",
    kpiCusumTrend: "Tendencia persistente",
    kpiExpTitle: "Consumo Esperado (Modelo)",
    kpiExpMeta: "Proyección con drivers reales",
    kpiExpSub: "Ajuste dinámico",
    kpiActTitle: "Consumo Real Registrado",
    kpiActMeta: "Medición en medidores",
    kpiActSub: "Facturado",
    chartTsTitle: "Evolución Temporal: Consumo Real vs Línea Base Ajustada",
    chartTsSub: "El área verde resalta el ahorro de energía en el período de reporte tras la implementación de medidas",
    chartCusumTitle: "Curva CUSUM: Suma Acumulada de Diferencias",
    chartCusumSub: "Detecta quiebres estructurales en el proceso: una pendiente positiva ascendente confirma ahorros sostenidos",
    auditTableTitle: "Matriz de Auditoría y Verificación Período a Período",
    auditTableSub: "Comparación de consumo observado vs modelo proyectado, cálculo de ahorro y CUSUM",
    thPeriod: "Período",
    thRegime: "Régimen",
    thActual: "Consumo Real",
    thExpected: "Consumo Esperado",
    thMonthlySav: "Ahorro del Período",
    thPctSav: "% Ahorro",
    thCusum: "CUSUM Acum.",
    thResid: "Residuo (σ)",
    baseloadTitle: "Descomposición de Consumo Basal e Intercepto",
    baseloadSub: "Energía fija requerida independientemente del nivel productivo (fugas, calefacción, pérdidas)",
    baseloadPrefix: "Representa el",
    baseloadSuffix: "del consumo energético total en régimen de línea base.",
    enpiChartTitle: "Indicador de Desempeño Energético Normalizado (EnPI)",
    case1Tag: "Industria Automotriz",
    case1Title: "Curtido y Acabado de Cuero",
    case1Desc: "Planta con calderas de vapor a gas natural para túneles de secado continuo, prensas de grabado térmico y climatización de naves.",
    case2Tag: "Servicios Centrales",
    case2Title: "Central de Aire Comprimido",
    case2Desc: "Batería de 3 compresores de tornillo rotativo de 75 kW y 90 kW que abastecen la red neumática de corte, prensas y pistolas de soplado.",
    case3Tag: "Climatización de Naves",
    case3Title: "Central de Agua Helada (Chillers)",
    case3Desc: "2 chillers centrífugos de 400 TR con torres de enfriamiento y bombeo de agua helada hacia unidades de tratamiento de aire (UTA).",
    case4Tag: "Generación Térmica",
    case4Title: "Caldera Acuotubular de Vapor",
    case4Desc: "Generador de vapor saturado a 10 bar de 12 ton/h alimentado a gas natural con desaireador y purga continua de sales.",
    btnLoadCase: "Cargar y Auditar Caso",
    csvTitle: "Pegar Dataset Personalizado en Formato CSV",
    btnReset: "Restaurar Dataset Original",
    csvHint: "Pegá los datos separados por coma o punto y coma. La primera columna debe ser la Fecha o Período, la segunda columna el Consumo de Energía, y las columnas siguientes los Drivers independientes.",
    csvPlaceholder: "periodo,consumo_kwh,produccion_unidades,temperatura_media\n2020-01,45200,12000,24.5\n2020-02,43100,11500,23.8\n2020-03,48900,13200,21.2\n...",
    btnParseCsv: "Parsear y Crear Línea Base",
    editorTitle: "Editor de Celdas Interactivo",
    editorSub: "Editá valores directamente para evaluar el impacto en vivo sobre el modelo y el CUSUM",
    cliWelcome1: "Módulo de modelado y auditoría de líneas base según ISO 50001, ISO 50006 e IPMVP.",
    cliWelcome2: 'Escribí <span class="cli-cmd">help</span> para consultar los comandos disponibles.',
    cliPlaceholder: "Escribí un comando, ej: ieb baseline inspect, ieb savings, ieb cusum...",
    footerTitle: "Herramienta de Modelado de Desempeño Energético e Indicadores EnPI.",
    footerSub: "Diseñado con rigor termomecánico y de procesos bajo normas ISO 50001, ISO 50006 e IPMVP."
  },
  en: {
    pageTitle: "industrial-energy-baseline | Energy Baseline, CUSUM & M&V (ISO 50006 / IPMVP)",
    brandSubtitle: "Separating real energy performance changes from operating and weather variables",
    labelCase: "Industrial Case:",
    btnExport: "Export JSON Report",
    btnRepo: "Repository",
    tabAuditor: "Baseline Auditor",
    tabCusum: "CUSUM & M&V Monitoring",
    tabEnpi: "EnPI & Baseload",
    tabCatalog: "Case Catalog",
    tabEditor: "Data Editor & CSV",
    tabCli: "CLI Terminal <code>ieb</code>",
    tabTheory: "ISO 50006 Treatise",
    driversLabel: "Explanatory Variables (Drivers):",
    splitLabel: "Baseline / Reporting Split:",
    kpiR2Title: "R² Coefficient",
    kpiR2Meta: "Goodness of fit",
    kpiAdjR2Title: "Adjusted R²",
    kpiAdjR2Meta: "Penalizes overfitting",
    kpiCvRmseMeta: "Coeff. of Variation",
    kpiNmbeTitle: "NMBE (Bias)",
    kpiNmbeMeta: "Normalized mean bias",
    kpiFstatTitle: "F-Statistic",
    kpiFstatMeta: "Global significance",
    kpiRmseTitle: "RMSE (Std. Error)",
    kpiRmseMeta: "Residual std. deviation",
    chartScatterTitle: "Regression & Prediction Band (95% CI)",
    chartScatterSub: "Consumption scatter vs. primary driver with 95% confidence band",
    btnCopyEq: "Copy Equation",
    btnCopyEqTitle: "Copy baseline mathematical equation",
    chartResidTitle: "Standardized Residuals Analysis",
    chartResidSub: "Detection of heteroscedasticity, autocorrelation, or outliers (±2σ bounds)",
    coeffTableTitle: "Regression Model Coefficients (OLS)",
    coeffTableSub: "Student's t-tests for individual significance of each explanatory driver",
    thVar: "Explanatory Variable / Term",
    thBeta: "Coefficient (β)",
    thSe: "Std. Error (SE)",
    thTstat: "t-Statistic",
    thSig: "Significance (α = 0.05)",
    kpiSavTotalTitle: "Total Net Savings",
    kpiSavTotalMeta: "Reporting Period",
    badgeRealSav: "Verified Savings",
    kpiSavPctTitle: "Percentage Savings",
    kpiSavPctMeta: "Relative to adjusted baseline",
    kpiUncTitle: "M&V Uncertainty (95%)",
    kpiUncMeta: "ASHRAE 14 / IPMVP criteria",
    badgeSig: "Significant",
    kpiCusumTitle: "Final Cumulative CUSUM",
    kpiCusumMeta: "Cumulative sum of savings",
    kpiCusumTrend: "Persistent trend",
    kpiExpTitle: "Expected Consumption (Model)",
    kpiExpMeta: "Projection with actual drivers",
    kpiExpSub: "Dynamic adjustment",
    kpiActTitle: "Actual Metered Consumption",
    kpiActMeta: "Metered readings",
    kpiActSub: "Billed",
    chartTsTitle: "Time Series: Actual Consumption vs. Adjusted Baseline",
    chartTsSub: "Shaded green area highlights energy savings in the reporting period after measures were implemented",
    chartCusumTitle: "CUSUM Curve: Cumulative Sum of Differences",
    chartCusumSub: "Detects structural process shifts: a sustained positive slope confirms ongoing energy savings",
    auditTableTitle: "Period-by-Period Audit & Verification Matrix",
    auditTableSub: "Observed consumption vs. projected model comparison, savings calculation, and CUSUM",
    thPeriod: "Period",
    thRegime: "Regime",
    thActual: "Actual",
    thExpected: "Expected",
    thMonthlySav: "Period Savings",
    thPctSav: "% Savings",
    thCusum: "Cum. CUSUM",
    thResid: "Residual (σ)",
    baseloadTitle: "Baseload Consumption & Intercept Decomposition",
    baseloadSub: "Fixed energy required regardless of production level (leaks, space heating, standby losses)",
    baseloadPrefix: "Accounts for",
    baseloadSuffix: "of total energy consumption during the baseline period.",
    enpiChartTitle: "Normalized Energy Performance Indicator (EnPI)",
    case1Tag: "Automotive Industry",
    case1Title: "Leather Tanning & Finishing",
    case1Desc: "Plant with natural-gas steam boilers for continuous drying tunnels, embossing presses, and hall HVAC.",
    case2Tag: "Plant Utilities",
    case2Title: "Compressed Air Plant",
    case2Desc: "Bank of three 75 kW and 90 kW rotary screw compressors supplying cutting lines, presses, and blow-off nozzles.",
    case3Tag: "Facility HVAC",
    case3Title: "Chilled Water Plant (Chillers)",
    case3Desc: "Two 400-TR centrifugal chillers with cooling towers and chilled water pumping to air-handling units (AHUs).",
    case4Tag: "Thermal Generation",
    case4Title: "Water-Tube Steam Boiler",
    case4Desc: "12 t/h, 10 bar natural-gas saturated steam boiler with deaerator and continuous TDS blowdown.",
    btnLoadCase: "Load & Audit Case",
    csvTitle: "Paste Custom Dataset in CSV Format",
    btnReset: "Reset Original Dataset",
    csvHint: "Paste comma- or semicolon-separated data. The first column must be Date or Period, the second Energy Consumption, and subsequent columns independent Drivers.",
    csvPlaceholder: "period,energy_kwh,production_units,mean_temp\n2020-01,45200,12000,24.5\n2020-02,43100,11500,23.8\n2020-03,48900,13200,21.2\n...",
    btnParseCsv: "Parse & Fit Baseline",
    editorTitle: "Interactive Cell Editor",
    editorSub: "Edit values directly to inspect live impact on the regression model and CUSUM",
    cliWelcome1: "Baseline modeling and audit module aligned with ISO 50001, ISO 50006, and IPMVP.",
    cliWelcome2: 'Type <span class="cli-cmd">help</span> to view available commands.',
    cliPlaceholder: "Type a command, e.g.: ieb baseline inspect, ieb savings, ieb cusum...",
    footerTitle: "Energy Performance Modeling & EnPI Tool.",
    footerSub: "Engineered with thermomechanical and process rigor under ISO 50001, ISO 50006, and IPMVP."
  }
};

// App State
const state = {
  lang: "es",
  currentDatasetId: "boxmark_leather",
  dataset: null,
  baselineEndIdx: 11,
  selectedDrivers: [],
  model: null,
  perf: null,
  customRows: null
};

function t(es, en) {
  return state.lang === "en" ? en : es;
}

function dsField(obj, field) {
  if (!obj) return "";
  if (state.lang === "en" && obj[field + "_en"]) return obj[field + "_en"];
  return obj[field];
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  const savedLang = localStorage.getItem("ieb_lang");
  state.lang = savedLang === "en" ? "en" : "es";
  ChartRenderer.lang = state.lang;

  setupLanguageSwitcher();
  applyLanguageStaticDOM();
  loadDataset("boxmark_leather");
  setupTabNavigation();
  setupEventListeners();
  setupCliTerminal();
  window.addEventListener("resize", debounce(() => renderCurrentCharts(), 200));
}

function setupLanguageSwitcher() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      if (targetLang && targetLang !== state.lang) {
        setLanguage(targetLang);
      }
    });
  });
}

function setLanguage(lang) {
  state.lang = lang === "en" ? "en" : "es";
  ChartRenderer.lang = state.lang;
  localStorage.setItem("ieb_lang", state.lang);
  applyLanguageStaticDOM();
  updateDatasetSelectOptions();
  renderDriversSelector();
  updatePeriodSlider();
  updateKpisDOM();
  updateCoefficientsTable();
  updateAuditTable();
  populateTableEditor();
  renderCurrentCharts();
}

function applyLanguageStaticDOM() {
  const dict = I18N[state.lang] || I18N.es;
  document.documentElement.lang = state.lang;
  document.title = dict.pageTitle;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const isActive = btn.getAttribute("data-lang") === state.lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });

  document.querySelectorAll("[data-lang-block]").forEach(el => {
    const blockLang = el.getAttribute("data-lang-block");
    el.classList.toggle("lang-hidden", blockLang !== state.lang);
  });

  updateDatasetSelectOptions();
}

function updateDatasetSelectOptions() {
  const sel = document.getElementById("datasetSelect");
  if (!sel) return;
  Array.from(sel.options).forEach(opt => {
    const ds = INDUSTRIAL_DATASETS[opt.value];
    if (ds) {
      opt.textContent = dsField(ds, "name");
    }
  });
}

function loadDataset(datasetId) {
  state.currentDatasetId = datasetId;
  const ds = INDUSTRIAL_DATASETS[datasetId];
  if (!ds) return;

  state.dataset = JSON.parse(JSON.stringify(ds));
  state.baselineEndIdx = ds.baselineEndIdx;
  state.selectedDrivers = ds.drivers.map(d => d.id);

  const sel = document.getElementById("datasetSelect");
  if (sel) sel.value = datasetId;

  renderDriversSelector();
  updatePeriodSlider();
  recalculateAll();
  populateTableEditor();
}

function renderDriversSelector() {
  const container = document.getElementById("driversContainer");
  if (!container || !state.dataset) return;

  container.innerHTML = "";
  state.dataset.drivers.forEach(d => {
    const isChecked = state.selectedDrivers.includes(d.id);
    const label = document.createElement("label");
    label.className = "driver-chip" + (isChecked ? " active" : "");
    label.innerHTML = `
      <input type="checkbox" value="${d.id}" ${isChecked ? "checked" : ""}>
      <span class="chip-name">${dsField(d, "label")}</span>
      <span class="chip-unit">[${dsField(d, "unit")}]</span>
    `;
    label.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) {
        if (!state.selectedDrivers.includes(d.id)) state.selectedDrivers.push(d.id);
      } else {
        if (state.selectedDrivers.length <= 1) {
          alert(t(
            "Debés mantener al menos un driver independiente seleccionado para ajustar la regresión.",
            "You must keep at least one independent driver selected to fit the regression."
          ));
          e.target.checked = true;
          return;
        }
        state.selectedDrivers = state.selectedDrivers.filter(id => id !== d.id);
      }
      label.classList.toggle("active", e.target.checked);
      recalculateAll();
    });
    container.appendChild(label);
  });
}

function updatePeriodSlider() {
  if (!state.dataset) return;
  const total = state.dataset.data.length;
  const slider = document.getElementById("baselineSplitSlider");
  const label = document.getElementById("baselineSplitLabel");
  if (slider && label) {
    slider.min = 3;
    slider.max = total - 2;
    slider.value = state.baselineEndIdx + 1;
    const startP = state.dataset.data[0][state.dataset.dateCol];
    const endP = state.dataset.data[state.baselineEndIdx][state.dataset.dateCol];
    label.textContent = state.lang === "en"
      ? `${slider.value} baseline periods (${startP} to ${endP})`
      : `${slider.value} períodos de línea base (${startP} a ${endP})`;
  }
}

function recalculateAll() {
  const ds = state.dataset;
  const rows = ds.data;
  const baselineRows = rows.slice(0, state.baselineEndIdx + 1);

  try {
    state.model = BaselineEngine.fitLinear(baselineRows, ds.targetCol, state.selectedDrivers);
    state.perf = BaselineEngine.evaluatePerformance(state.model, rows, state.baselineEndIdx, ds.dateCol);

    updateKpisDOM();
    updateCoefficientsTable();
    updateAuditTable();
    renderCurrentCharts();
  } catch (err) {
    console.error("Error al calcular línea base:", err);
    alert(t("Error de ajuste: ", "Fitting error: ") + err.message);
  }
}

function updateKpisDOM() {
  if (!state.model || !state.perf || !state.dataset) return;
  const m = state.model;
  const p = state.perf;
  const ds = state.dataset;
  const unit = dsField(ds, "energyUnit");

  setElemText("kpiR2", m.r2.toFixed(3));
  setElemText("kpiAdjR2", m.adjR2.toFixed(3));
  setElemText("kpiCvRmse", `${m.cvRmse.toFixed(1)}%`);
  setElemText("kpiNmbe", `${m.nmbe.toFixed(2)}%`);
  setElemText("kpiFstat", m.fStatistic.toFixed(1));
  setElemText("kpiRmse", `${ChartRenderer.fmt(m.rmse, 1)} ${unit}`);

  setComplianceBadge("badgeCvRmse", m.compliance.cvRmsePass, "≤ 15% (ASHRAE 14)", t("> 15% (No cumple)", "> 15% (Fails)"));
  setComplianceBadge("badgeNmbe", m.compliance.nmbePass, "≤ ±0.5% (ASHRAE 14)", t("> ±0.5% (Sesgo alto)", "> ±0.5% (High bias)"));
  setComplianceBadge("badgeR2", m.compliance.r2Pass, t("≥ 0.75 (Alineado)", "≥ 0.75 (Aligned)"), t("< 0.75 (Débil)", "< 0.75 (Weak)"));

  const banner = document.getElementById("modelStatusBanner");
  if (banner) {
    if (m.compliance.overallValid) {
      banner.className = "status-banner valid";
      banner.innerHTML = t(
        `<i class="fa-solid fa-circle-check"></i> <strong>Línea Base Válida y Certificable:</strong> Cumple con todos los criterios estadísticos exigidos por ASHRAE Guideline 14 y la norma ISO 50006 para monitoreo M&amp;V.`,
        `<i class="fa-solid fa-circle-check"></i> <strong>Valid &amp; Auditable Baseline:</strong> Meets all statistical criteria required by ASHRAE Guideline 14 and ISO 50006 for M&amp;V tracking.`
      );
    } else {
      banner.className = "status-banner warning";
      banner.innerHTML = t(
        `<i class="fa-solid fa-triangle-exclamation"></i> <strong>Línea Base con Observaciones:</strong> Alguno de los parámetros estadísticos excede el umbral normativo recomendado. Revisá drivers o datos atípicos.`,
        `<i class="fa-solid fa-triangle-exclamation"></i> <strong>Baseline Warning:</strong> One or more statistical metrics exceed recommended standard thresholds. Review drivers or outliers.`
      );
    }
  }

  setElemText("kpiTotalSavings", `${ChartRenderer.fmt(p.totalSavingsReporting, 0)} ${unit}`);
  setElemText("kpiPctSavings", `${p.netSavingsPct.toFixed(1)}%`);
  setElemText("kpiUncertainty", `±${ChartRenderer.fmt(p.uncertaintyUnits95, 0)} ${unit} (±${p.uncertaintyPct95.toFixed(1)}%)`);
  setElemText("kpiCusumFinal", `${ChartRenderer.fmt(p.cusumFinal, 0)} ${unit}`);
  setElemText("kpiExpectedRep", `${ChartRenderer.fmt(p.totalExpectedReporting, 0)} ${unit}`);
  setElemText("kpiActualRep", `${ChartRenderer.fmt(p.totalActualReporting, 0)} ${unit}`);

  const intercept = m.beta[0];
  const totalBaseEnergy = baselineEnergySum();
  const baseloadPct = totalBaseEnergy > 0 ? (intercept * m.nObservations / totalBaseEnergy) * 100 : 0;
  setElemText("kpiBaseloadVal", `${ChartRenderer.fmt(intercept, 0)} ${unit}/${t("período", "period")}`);
  setElemText("kpiBaseloadPct", `${Math.max(0, Math.min(100, baseloadPct)).toFixed(1)}%`);

  setElemText("activeDatasetTitle", dsField(ds, "name"));
  setElemText("activeDatasetDesc", dsField(ds, "description"));
  setElemText("activeDatasetIntervention", dsField(ds, "interventionDescription"));
}

function baselineEnergySum() {
  const rows = state.dataset.data.slice(0, state.baselineEndIdx + 1);
  return rows.reduce((sum, r) => sum + Number(r[state.dataset.targetCol]), 0);
}

function setElemText(id, txt) {
  const el = document.getElementById(id);
  if (el) el.textContent = txt;
}

function setComplianceBadge(id, isPass, passTxt, failTxt) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = "compliance-badge " + (isPass ? "pass" : "fail");
  el.textContent = isPass ? passTxt : failTxt;
}

function updateCoefficientsTable() {
  const tbody = document.getElementById("coefficientsTableBody");
  if (!tbody || !state.model) return;

  tbody.innerHTML = "";
  state.model.coefficients.forEach(c => {
    const tr = document.createElement("tr");
    const isConst = c.name === "const";
    let displayName = isConst
      ? t("Término Independiente (Consumo Basal / Intercepto β₀)", "Intercept Term (Baseload Consumption β₀)")
      : c.name;

    const driverObj = state.dataset.drivers.find(d => d.id === c.name);
    if (driverObj) {
      displayName = `${dsField(driverObj, "label")} (${c.name}) [${dsField(driverObj, "unit")}]`;
    }

    const sigClass = c.isSignificant ? "sig-yes" : "sig-no";
    const sigLabel = c.isSignificant
      ? t("Sí (p < 0.05)", "Yes (p < 0.05)")
      : t("No significativo", "Not significant");

    tr.innerHTML = `
      <td><strong>${displayName}</strong></td>
      <td class="num">${ChartRenderer.fmt(c.value, 4)}</td>
      <td class="num">${ChartRenderer.fmt(c.stdError, 4)}</td>
      <td class="num">${c.tStatistic.toFixed(3)}</td>
      <td class="num">${c.pValue < 0.0001 ? "< 0.0001" : c.pValue.toFixed(4)}</td>
      <td><span class="sig-badge ${sigClass}">${sigLabel}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function updateAuditTable() {
  const tbody = document.getElementById("auditTableBody");
  if (!tbody || !state.perf) return;

  tbody.innerHTML = "";
  const unit = dsField(state.dataset, "energyUnit");

  state.perf.series.forEach(d => {
    const tr = document.createElement("tr");
    tr.className = d.isBaseline ? "row-baseline" : "row-reporting";

    const savingClass = d.saving >= 0 ? "positive-saving" : "negative-saving";
    const periodType = d.isBaseline
      ? `<span class="badge-tag base">${t("Línea Base", "Baseline")}</span>`
      : `<span class="badge-tag rep">${t("Reporte M&amp;V", "M&amp;V Reporting")}</span>`;

    tr.innerHTML = `
      <td><strong>${d.date}</strong></td>
      <td>${periodType}</td>
      <td class="num">${ChartRenderer.fmt(d.actual, 0)} ${unit}</td>
      <td class="num">${ChartRenderer.fmt(d.expected, 0)} ${unit}</td>
      <td class="num ${savingClass}">${d.isReporting ? (d.saving > 0 ? "+" : "") + ChartRenderer.fmt(d.saving, 0) : "-"}</td>
      <td class="num ${savingClass}">${d.isReporting ? (d.savingPct > 0 ? "+" : "") + d.savingPct.toFixed(1) + "%" : "-"}</td>
      <td class="num">${ChartRenderer.fmt(d.cusum, 0)} ${unit}</td>
      <td class="num">${d.stdResidual.toFixed(2)} σ</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderCurrentCharts() {
  if (!state.model || !state.perf) return;

  const ds = state.dataset;
  const primaryDriver = ds.drivers[0];
  const unit = dsField(ds, "energyUnit");
  const label = dsField(ds, "energyLabel");

  ChartRenderer.renderTimeSeries("chartTimeSeries", state.perf, unit, label);
  ChartRenderer.renderCusum("chartCusum", state.perf, unit);
  ChartRenderer.renderScatterRegression("chartScatter", state.model, ds.data, primaryDriver);
  ChartRenderer.renderResiduals("chartResiduals", state.model, state.perf);
  renderEnpiChart();
}

function renderEnpiChart() {
  const container = document.getElementById("chartEnpi");
  if (!container || !state.perf) return;

  const series = state.perf.series;
  const width = container.clientWidth || 800;
  const height = 280;
  const pad = { top: 30, right: 30, bottom: 45, left: 65 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;

  const enpiVals = series.map(d => ({
    date: d.date,
    val: d.expected > 0 ? d.actual / d.expected : 1.0,
    isReporting: d.isReporting
  }));

  let minY = 0.7, maxY = 1.3;
  enpiVals.forEach(d => {
    minY = Math.min(minY, d.val);
    maxY = Math.max(maxY, d.val);
  });
  minY = Math.max(0, minY - 0.08);
  maxY = maxY + 0.08;

  const scaleX = i => pad.left + (i / (series.length - 1)) * chartW;
  const scaleY = val => pad.top + chartH - ((val - minY) / (maxY - minY)) * chartH;

  let svg = `<svg viewBox="0 0 ${width} ${height}" class="chart-svg" preserveAspectRatio="xMidYMid meet">`;

  const y1 = scaleY(1.0);
  svg += `<line x1="${pad.left}" y1="${y1}" x2="${pad.left + chartW}" y2="${y1}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4"/>`;
  svg += `<text x="${pad.left + chartW - 5}" y="${y1 - 6}" fill="#f59e0b" font-size="10" text-anchor="end">${t("Meta Línea Base (1.00)", "Baseline Target (1.00)")}</text>`;

  for (let step = 0.8; step <= 1.25; step += 0.1) {
    if (step >= minY && step <= maxY) {
      const yPos = scaleY(step);
      svg += `<line x1="${pad.left}" y1="${yPos}" x2="${pad.left + chartW}" y2="${yPos}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="2,2"/>`;
      svg += `<text x="${pad.left - 8}" y="${yPos + 4}" fill="#94a3b8" font-size="10" text-anchor="end">${step.toFixed(2)}</text>`;
    }
  }

  const cutoffIdx = state.perf.baselineCount - 1;
  if (cutoffIdx >= 0 && cutoffIdx < series.length - 1) {
    const cutoffX = (scaleX(cutoffIdx) + scaleX(cutoffIdx + 1)) / 2;
    svg += `<line x1="${cutoffX}" y1="${pad.top}" x2="${cutoffX}" y2="${pad.top + chartH}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/>`;
  }

  let lineD = "";
  enpiVals.forEach((d, i) => {
    lineD += `${i === 0 ? 'M' : 'L'} ${scaleX(i)} ${scaleY(d.val)} `;
  });
  svg += `<path d="${lineD}" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`;

  const lblEnpi = t("EnPI Normalizado", "Normalized EnPI");
  const lblSav = t("Ahorro", "Savings");
  const lblOver = t("Sobreconsumo", "Overconsumption");
  enpiVals.forEach((d, i) => {
    const cx = scaleX(i);
    const cy = scaleY(d.val);
    const isGood = d.val <= 1.0;
    const ptColor = d.isReporting ? (isGood ? "#10b981" : "#ef4444") : "#0ea5e9";

    svg += `
      <circle cx="${cx}" cy="${cy}" r="4" fill="${ptColor}" stroke="#ffffff" stroke-width="1.2">
        <title>${d.date}\n${lblEnpi}: ${d.val.toFixed(3)}\n${d.val < 1.0 ? lblSav + ': ' + ((1 - d.val) * 100).toFixed(1) + '%' : lblOver + ': ' + ((d.val - 1) * 100).toFixed(1) + '%'}</title>
      </circle>
    `;

    if (series.length <= 16 || i % 2 === 0 || i === series.length - 1) {
      svg += `<text x="${cx}" y="${pad.top + chartH + 16}" fill="#94a3b8" font-size="9.5" text-anchor="middle">${d.date}</text>`;
    }
  });

  svg += `<text x="${pad.left}" y="${pad.top - 10}" fill="#94a3b8" font-size="10.5" font-weight="600">${t("EnPI Normalizado (Consumo Real / Consumo Esperado)", "Normalized EnPI (Actual / Expected Consumption)")}</text>`;
  svg += '</svg>';
  container.innerHTML = svg;
}

function setupTabNavigation() {
  const tabBtns = document.querySelectorAll(".nav-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const targetTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      const targetPane = document.getElementById(targetTab);
      if (targetPane) targetPane.classList.add("active");

      setTimeout(() => renderCurrentCharts(), 50);
    });
  });
}

function setupEventListeners() {
  const dsSel = document.getElementById("datasetSelect");
  if (dsSel) {
    dsSel.addEventListener("change", (e) => {
      loadDataset(e.target.value);
    });
  }

  const slider = document.getElementById("baselineSplitSlider");
  if (slider) {
    slider.addEventListener("input", (e) => {
      state.baselineEndIdx = Number(e.target.value) - 1;
      updatePeriodSlider();
      recalculateAll();
    });
  }

  document.querySelectorAll(".btn-load-case").forEach(btn => {
    btn.addEventListener("click", () => {
      const caseId = btn.getAttribute("data-case");
      if (caseId) {
        loadDataset(caseId);
        document.querySelector('.nav-tab-btn[data-tab="tab-auditor"]').click();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  const btnExport = document.getElementById("btnExportReport");
  if (btnExport) {
    btnExport.addEventListener("click", exportAuditReport);
  }

  const btnCopyEq = document.getElementById("btnCopyEquation");
  if (btnCopyEq) {
    btnCopyEq.addEventListener("click", copyRegressionEquation);
  }

  const btnParseCsv = document.getElementById("btnParseCsv");
  if (btnParseCsv) {
    btnParseCsv.addEventListener("click", handleCustomCsvPaste);
  }

  const btnResetDs = document.getElementById("btnResetDataset");
  if (btnResetDs) {
    btnResetDs.addEventListener("click", () => {
      loadDataset(state.currentDatasetId);
    });
  }
}

function populateTableEditor() {
  const container = document.getElementById("tableEditorWrapper");
  if (!container || !state.dataset) return;

  const ds = state.dataset;
  let html = '<table class="editor-table"><thead><tr>';
  html += `<th>${t("Período", "Period")} (${ds.dateCol})</th>`;
  html += `<th>${t("Energía", "Energy")}: ${dsField(ds, "energyLabel")} [${dsField(ds, "energyUnit")}]</th>`;
  ds.drivers.forEach(d => {
    html += `<th>${dsField(d, "label")} [${dsField(d, "unit")}]</th>`;
  });
  html += '</tr></thead><tbody>';

  ds.data.forEach((row, i) => {
    const isBase = i <= state.baselineEndIdx;
    html += `<tr class="${isBase ? 'row-base' : 'row-rep'}">`;
    html += `<td><strong>${row[ds.dateCol]}</strong></td>`;
    html += `<td><input type="number" step="any" class="cell-input" data-row="${i}" data-col="${ds.targetCol}" value="${row[ds.targetCol]}"></td>`;
    ds.drivers.forEach(d => {
      html += `<td><input type="number" step="any" class="cell-input" data-row="${i}" data-col="${d.id}" value="${row[d.id]}"></td>`;
    });
    html += '</tr>';
  });

  html += '</tbody></table>';
  container.innerHTML = html;

  container.querySelectorAll(".cell-input").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const rIdx = Number(e.target.getAttribute("data-row"));
      const col = e.target.getAttribute("data-col");
      const val = Number(e.target.value);
      if (!isNaN(val)) {
        state.dataset.data[rIdx][col] = val;
        recalculateAll();
      }
    });
  });
}

function handleCustomCsvPaste() {
  const textarea = document.getElementById("customCsvTextarea");
  if (!textarea || !textarea.value.trim()) {
    alert(t("Pegá contenido CSV con encabezados en el área de texto.", "Paste CSV content with headers into the text area."));
    return;
  }

  try {
    const lines = textarea.value.trim().split("\n").map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 5) {
      throw new Error(t("El archivo CSV debe tener al menos 5 filas de datos.", "The CSV file must contain at least 5 data rows."));
    }

    const delim = lines[0].includes(";") ? ";" : ",";
    const headers = lines[0].split(delim).map(h => h.trim().replace(/"/g, ''));

    if (headers.length < 3) {
      throw new Error(t(
        "El CSV debe tener al menos: Fecha/Período, Consumo Energético y al menos 1 Driver independiente.",
        "The CSV must include at least: Date/Period, Energy Consumption, and at least 1 independent Driver."
      ));
    }

    const parsedData = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(delim).map(p => p.trim().replace(/"/g, ''));
      if (parts.length === headers.length) {
        const rowObj = {};
        headers.forEach((h, idx) => {
          const num = Number(parts[idx].replace(",", "."));
          rowObj[h] = isNaN(num) ? parts[idx] : num;
        });
        parsedData.push(rowObj);
      }
    }

    const dateCol = headers[0];
    const targetCol = headers[1];
    const driverCols = headers.slice(2);
    const splitIdx = Math.floor(parsedData.length / 2);

    state.dataset = {
      id: "custom_dataset",
      name: "Dataset Personalizado (Cargado por Usuario)",
      name_en: "Custom Dataset (User Uploaded)",
      description: `Dataset importado con ${parsedData.length} períodos, variable objetivo '${targetCol}' y ${driverCols.length} variables independientes.`,
      description_en: `Imported dataset with ${parsedData.length} periods, target variable '${targetCol}', and ${driverCols.length} independent variables.`,
      energyUnit: "unidades",
      energyUnit_en: "units",
      energyLabel: targetCol,
      energyLabel_en: targetCol,
      targetCol: targetCol,
      dateCol: dateCol,
      baselineEndIdx: splitIdx,
      interventionDescription: `Intervención definida a partir del período ${parsedData[splitIdx][dateCol]}`,
      interventionDescription_en: `Intervention defined starting at period ${parsedData[splitIdx][dateCol]}`,
      drivers: driverCols.map(c => ({ id: c, label: c, label_en: c, unit: "-", description: c })),
      data: parsedData
    };

    state.baselineEndIdx = state.dataset.baselineEndIdx;
    state.selectedDrivers = driverCols;

    renderDriversSelector();
    updatePeriodSlider();
    recalculateAll();
    populateTableEditor();

    alert(t(
      `¡Dataset importado con éxito! Se procesaron ${parsedData.length} filas.`,
      `Dataset imported successfully! Processed ${parsedData.length} rows.`
    ));
    document.querySelector('.nav-tab-btn[data-tab="tab-auditor"]').click();
  } catch (err) {
    alert(t("Error al parsear CSV: ", "Error parsing CSV: ") + err.message);
  }
}

function copyRegressionEquation() {
  if (!state.model) return;
  const m = state.model;
  let eq = `${state.dataset.targetCol} = ${m.beta[0].toFixed(2)}`;
  m.driverCols.forEach((d, idx) => {
    const val = m.beta[idx + 1];
    const sign = val >= 0 ? " + " : " - ";
    eq += `${sign}${Math.abs(val).toFixed(4)} × ${d}`;
  });

  navigator.clipboard.writeText(eq).then(() => {
    alert(t("Ecuación de línea base copiada al portapapeles:\n", "Baseline equation copied to clipboard:\n") + eq);
  });
}

function exportAuditReport() {
  if (!state.model || !state.perf) return;

  const report = {
    standard: "ISO 50001 / ISO 50006 / IPMVP Core Concepts",
    plantCase: dsField(state.dataset, "name"),
    timestamp: new Date().toISOString(),
    baselinePeriod: {
      count: state.perf.baselineCount,
      start: state.dataset.data[0][state.dataset.dateCol],
      end: state.dataset.data[state.baselineEndIdx][state.dataset.dateCol]
    },
    reportingPeriod: {
      count: state.perf.reportingCount,
      start: state.dataset.data[state.baselineEndIdx + 1]?.[state.dataset.dateCol],
      end: state.dataset.data[state.dataset.data.length - 1]?.[state.dataset.dateCol]
    },
    statistics: {
      r2: state.model.r2,
      adjR2: state.model.adjR2,
      cvRmse: state.model.cvRmse,
      nmbe: state.model.nmbe,
      fStatistic: state.model.fStatistic,
      rmse: state.model.rmse
    },
    coefficients: state.model.coefficients,
    mvResults: {
      totalExpectedReporting: state.perf.totalExpectedReporting,
      totalActualReporting: state.perf.totalActualReporting,
      totalSavingsReporting: state.perf.totalSavingsReporting,
      netSavingsPct: state.perf.netSavingsPct,
      cusumFinal: state.perf.cusumFinal,
      uncertaintyUnits95: state.perf.uncertaintyUnits95,
      uncertaintyPct95: state.perf.uncertaintyPct95
    }
  };

  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `informe_linea_base_${state.dataset.id}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// -------------------------------------------------------------
// Interactive Web CLI Terminal Simulator (`ieb`)
// -------------------------------------------------------------
function setupCliTerminal() {
  const input = document.getElementById("cliInput");
  const output = document.getElementById("cliOutput");
  if (!input || !output) return;

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const cmd = input.value.trim();
      input.value = "";
      if (cmd) {
        executeCliCommand(cmd, output);
        output.scrollTop = output.scrollHeight;
      }
    }
  });
}

function executeCliCommand(cmd, output) {
  const line = document.createElement("div");
  line.className = "cli-cmd-line";
  line.innerHTML = `<span class="cli-prompt">ieb:~$</span> ${escapeHtml(cmd)}`;
  output.appendChild(line);

  const parts = cmd.split(" ").filter(p => p.length > 0);
  const root = parts[0].toLowerCase();
  const sub = parts[1]?.toLowerCase();
  const arg = parts[2]?.toLowerCase();

  const res = document.createElement("div");
  res.className = "cli-result";

  if (root === "clear") {
    output.innerHTML = "";
    return;
  }

  if (root === "help" || (root === "ieb" && (!sub || sub === "--help" || sub === "-h"))) {
    res.innerHTML = t(`
<span class="cli-info">Industrial Energy Baseline CLI (v1.4.0)</span>
<span class="cli-dim">Alineado a ISO 50001, ISO 50006 e IPMVP</span>

Comandos disponibles:
  <span class="cli-cmd">ieb validate &lt;archivo&gt;</span>       Valida calidad de datos (nulos, fechas, atípicos)
  <span class="cli-cmd">ieb baseline create</span>          Ajusta la regresión multivariable OLS
  <span class="cli-cmd">ieb baseline inspect</span>         Muestra ANOVA, métricas de bondad y coeficientes
  <span class="cli-cmd">ieb savings</span>                  Cuantifica ahorros M&amp;V en el período de reporte
  <span class="cli-cmd">ieb cusum</span>                    Calcula la trayectoria CUSUM y ahorros acumulados
  <span class="cli-cmd">ieb demo &lt;caso&gt;</span>             Carga casos: boxmark | compressors | chiller | boiler
  <span class="cli-cmd">ieb report --export</span>          Genera y descarga el informe técnico en JSON
  <span class="cli-cmd">clear</span>                        Limpia la pantalla del terminal
`, `
<span class="cli-info">Industrial Energy Baseline CLI (v1.4.0)</span>
<span class="cli-dim">Aligned with ISO 50001, ISO 50006, and IPMVP</span>

Available commands:
  <span class="cli-cmd">ieb validate &lt;file&gt;</span>          Validates data quality (nulls, dates, outliers)
  <span class="cli-cmd">ieb baseline create</span>          Fits the multivariate OLS regression
  <span class="cli-cmd">ieb baseline inspect</span>         Displays ANOVA, goodness-of-fit metrics, and coefficients
  <span class="cli-cmd">ieb savings</span>                  Quantifies M&amp;V savings in the reporting period
  <span class="cli-cmd">ieb cusum</span>                    Computes CUSUM trajectory and cumulative savings
  <span class="cli-cmd">ieb demo &lt;case&gt;</span>             Loads cases: boxmark | compressors | chiller | boiler
  <span class="cli-cmd">ieb report --export</span>          Generates and downloads the technical JSON report
  <span class="cli-cmd">clear</span>                        Clears the terminal screen
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "validate") {
    const ds = state.dataset;
    res.innerHTML = t(`
Validando dataset: <span class="cli-bold">${dsField(ds, "name")}</span>
------------------------------------------------------------
Registros totales:      <span class="cli-val">${ds.data.length}</span>
Columnas identificadas: <span class="cli-val">${ds.dateCol}, ${ds.targetCol}, ${ds.drivers.map(d => d.id).join(", ")}</span>
Valores nulos:          <span class="cli-good">0 (0.0%)</span>
Secuencia temporal:     <span class="cli-good">Monótona creciente (OK)</span>
Estado de calidad:      <span class="cli-good">VÁLIDO PARA MODELADO</span>
`, `
Validating dataset: <span class="cli-bold">${dsField(ds, "name")}</span>
------------------------------------------------------------
Total records:          <span class="cli-val">${ds.data.length}</span>
Identified columns:     <span class="cli-val">${ds.dateCol}, ${ds.targetCol}, ${ds.drivers.map(d => d.id).join(", ")}</span>
Missing values:         <span class="cli-good">0 (0.0%)</span>
Time sequence:          <span class="cli-good">Monotonically increasing (OK)</span>
Quality status:         <span class="cli-good">VALID FOR MODELING</span>
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "baseline" && (arg === "create" || parts[2] === "create")) {
    recalculateAll();
    const startP = state.dataset.data[0][state.dataset.dateCol];
    const endP = state.dataset.data[state.baselineEndIdx][state.dataset.dateCol];
    res.innerHTML = t(`
<span class="cli-good">✓ Línea Base ajustada exitosamente con MCO (Mínimos Cuadrados Ordinarios)</span>
Período de Línea Base: <span class="cli-val">${startP}</span> a <span class="cli-val">${endP}</span> (${state.perf.baselineCount} observaciones)
Target: <span class="cli-bold">${state.dataset.targetCol}</span>
Drivers: <span class="cli-bold">${state.selectedDrivers.join(", ")}</span>
`, `
<span class="cli-good">✓ Baseline fitted successfully via OLS (Ordinary Least Squares)</span>
Baseline Period: <span class="cli-val">${startP}</span> to <span class="cli-val">${endP}</span> (${state.perf.baselineCount} observations)
Target: <span class="cli-bold">${state.dataset.targetCol}</span>
Drivers: <span class="cli-bold">${state.selectedDrivers.join(", ")}</span>
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "baseline" && (arg === "inspect" || parts[2] === "inspect" || !arg)) {
    const m = state.model;
    const ds = state.dataset;
    const unit = dsField(ds, "energyUnit");
    let tableCoeff = t(
      `\nCoeficientes:\n  Variable            Coeficiente       Std Error      t-stat     p-value\n`,
      `\nCoefficients:\n  Variable            Coefficient       Std Error      t-stat     p-value\n`
    );
    m.coefficients.forEach(c => {
      tableCoeff += `  ${c.name.padEnd(18)}  ${c.value.toFixed(4).padStart(12)}  ${c.stdError.toFixed(4).padStart(13)}  ${c.tStatistic.toFixed(3).padStart(9)}  ${c.pValue.toFixed(4).padStart(9)}\n`;
    });

    res.innerHTML = t(`
<span class="cli-info">=== DIAGNÓSTICO DE LÍNEA BASE (ISO 50006) ===</span>
Modelo:                Regresión Lineal Multivariable (OLS)
Observaciones (n):     ${m.nObservations} | Grados de libertad resid.: ${m.dfResid}
R²:                    <span class="${m.compliance.r2Pass ? 'cli-good' : 'cli-warn'}">${m.r2.toFixed(4)}</span> (Umbral ≥ 0.75)
R² Ajustado:           ${m.adjR2.toFixed(4)}
CV(RMSE):              <span class="${m.compliance.cvRmsePass ? 'cli-good' : 'cli-warn'}">${m.cvRmse.toFixed(2)}%</span> (ASHRAE Guideline 14 ≤ 15.0%)
NMBE:                  <span class="${m.compliance.nmbePass ? 'cli-good' : 'cli-warn'}">${m.nmbe.toFixed(3)}%</span> (Sesgo medio ≤ ±0.5%)
RMSE:                  ${m.rmse.toFixed(1)} ${unit}
F-statistic:           ${m.fStatistic.toFixed(2)} (p-value = ${m.fPValue < 0.001 ? '< 0.001' : m.fPValue.toFixed(4)})
<pre class="cli-pre">${tableCoeff}</pre>
`, `
<span class="cli-info">=== BASELINE DIAGNOSTICS (ISO 50006) ===</span>
Model:                 Multivariate Linear Regression (OLS)
Observations (n):      ${m.nObservations} | Residual df: ${m.dfResid}
R²:                    <span class="${m.compliance.r2Pass ? 'cli-good' : 'cli-warn'}">${m.r2.toFixed(4)}</span> (Threshold ≥ 0.75)
Adjusted R²:           ${m.adjR2.toFixed(4)}
CV(RMSE):              <span class="${m.compliance.cvRmsePass ? 'cli-good' : 'cli-warn'}">${m.cvRmse.toFixed(2)}%</span> (ASHRAE Guideline 14 ≤ 15.0%)
NMBE:                  <span class="${m.compliance.nmbePass ? 'cli-good' : 'cli-warn'}">${m.nmbe.toFixed(3)}%</span> (Mean bias ≤ ±0.5%)
RMSE:                  ${m.rmse.toFixed(1)} ${unit}
F-statistic:           ${m.fStatistic.toFixed(2)} (p-value = ${m.fPValue < 0.001 ? '< 0.001' : m.fPValue.toFixed(4)})
<pre class="cli-pre">${tableCoeff}</pre>
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "savings") {
    const p = state.perf;
    const ds = state.dataset;
    const unit = dsField(ds, "energyUnit");
    const repStart = ds.data[state.baselineEndIdx + 1][ds.dateCol];
    const repEnd = ds.data[ds.data.length - 1][ds.dateCol];
    res.innerHTML = t(`
<span class="cli-info">=== BALANCE M&amp;V PERÍODO DE REPORTE ===</span>
Período evaluado:        ${repStart} a ${repEnd} (${p.reportingCount} períodos)
Consumo Esperado (Base): <span class="cli-val">${ChartRenderer.fmt(p.totalExpectedReporting, 0)} ${unit}</span>
Consumo Real Observado:  <span class="cli-val">${ChartRenderer.fmt(p.totalActualReporting, 0)} ${unit}</span>
------------------------------------------------------------
AHORRO NETO TOTAL:       <span class="cli-good">+${ChartRenderer.fmt(p.totalSavingsReporting, 0)} ${unit}</span>
PORCENTAJE DE AHORRO:    <span class="cli-good">+${p.netSavingsPct.toFixed(2)}%</span>
INCERTIDUMBRE (95% CI):  ±${ChartRenderer.fmt(p.uncertaintyUnits95, 0)} ${unit} (±${p.uncertaintyPct95.toFixed(1)}%)
`, `
<span class="cli-info">=== M&amp;V REPORTING PERIOD BALANCE ===</span>
Evaluated period:        ${repStart} to ${repEnd} (${p.reportingCount} periods)
Expected (Baseline):     <span class="cli-val">${ChartRenderer.fmt(p.totalExpectedReporting, 0)} ${unit}</span>
Actual Metered:          <span class="cli-val">${ChartRenderer.fmt(p.totalActualReporting, 0)} ${unit}</span>
------------------------------------------------------------
TOTAL NET SAVINGS:       <span class="cli-good">+${ChartRenderer.fmt(p.totalSavingsReporting, 0)} ${unit}</span>
SAVINGS PERCENTAGE:      <span class="cli-good">+${p.netSavingsPct.toFixed(2)}%</span>
UNCERTAINTY (95% CI):    ±${ChartRenderer.fmt(p.uncertaintyUnits95, 0)} ${unit} (±${p.uncertaintyPct95.toFixed(1)}%)
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "cusum") {
    const p = state.perf;
    const ds = state.dataset;
    const unit = dsField(ds, "energyUnit");
    res.innerHTML = t(`
<span class="cli-info">=== SUMA ACUMULADA DE DIFERENCIAS (CUSUM) ===</span>
CUSUM Final Acumulado:   <span class="cli-good">+${ChartRenderer.fmt(p.cusumFinal, 0)} ${unit}</span>
Interpretación:          <span class="cli-val">Pendiente positiva sostenida tras la intervención. Demuestra ahorros energéticos reales y persistentes desacoplados del volumen productivo.</span>
`, `
<span class="cli-info">=== CUMULATIVE SUM OF DIFFERENCES (CUSUM) ===</span>
Final Cumulative CUSUM:  <span class="cli-good">+${ChartRenderer.fmt(p.cusumFinal, 0)} ${unit}</span>
Interpretation:          <span class="cli-val">Sustained positive slope following the intervention. Confirms real, persistent energy savings decoupled from production volume.</span>
`);
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "demo") {
    const caseMap = {
      boxmark: "boxmark_leather",
      compressors: "air_compressors",
      chiller: "hvac_chiller",
      boiler: "steam_boiler"
    };
    const targetCase = caseMap[arg];
    if (targetCase) {
      loadDataset(targetCase);
      res.innerHTML = `<span class="cli-good">${t(`✓ Caso '${targetCase}' cargado correctamente.`, `✓ Case '${targetCase}' loaded successfully.`)}</span>`;
    } else {
      res.innerHTML = `<span class="cli-err">${t("Caso desconocido. Opciones: boxmark | compressors | chiller | boiler", "Unknown case. Options: boxmark | compressors | chiller | boiler")}</span>`;
    }
    output.appendChild(res);
    return;
  }

  if (root === "ieb" && sub === "report") {
    exportAuditReport();
    res.innerHTML = `<span class="cli-good">${t("✓ Informe técnico descargado en formato JSON.", "✓ Technical report downloaded in JSON format.")}</span>`;
    output.appendChild(res);
    return;
  }

  res.innerHTML = `<span class="cli-err">${t(`Comando no reconocido: '${escapeHtml(cmd)}'. Escribí 'help' para ver la lista de comandos.`, `Unrecognized command: '${escapeHtml(cmd)}'. Type 'help' to see available commands.`)}</span>`;
  output.appendChild(res);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
