"""
Tablero interactivo local en Streamlit para análisis de línea base energética y CUSUM.
Local interactive Streamlit dashboard for energy baseline and CUSUM analysis.
"""

import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go

from industrial_energy_baseline.analysis.baseline import Baseline
from industrial_energy_baseline.analysis.performance import PerformanceEvaluator

st.set_page_config(page_title="Industrial Energy Baseline (ES / EN)", layout="wide")

UI_TEXT = {
    "ES": {
        "subtitle": "Separando el cambio de producción y clima del desempeño energético real.",
        "sidebar_header": "Configuración",
        "target_label": "Vector Energético (Target)",
        "drivers_label": "Drivers (Variables explicativas)",
        "start_label": "Inicio Baseline",
        "end_label": "Fin Baseline",
        "run_btn": "Calcular Desempeño",
        "sec1": "1. Modelo de Línea Base",
        "obs_metric": "Observaciones",
        "summary_expander": "Ver Resumen del Modelo",
        "sec2": "2. Desempeño en Período de Reporte",
        "expected_metric": "Consumo Esperado",
        "observed_metric": "Consumo Observado",
        "saving_metric": "Ahorro Estimado",
        "chart_obs_exp": "Observado vs Esperado",
        "trace_expected": "Esperado (Baseline)",
        "trace_observed": "Observado",
        "chart_cusum": "CUSUM (Ahorro Acumulado)",
        "info_prompt": "Presioná 'Calcular Desempeño' en la barra lateral para ver los resultados usando datos sintéticos.",
    },
    "EN": {
        "subtitle": "Separating production and weather variations from real energy performance.",
        "sidebar_header": "Configuration",
        "target_label": "Energy Vector (Target)",
        "drivers_label": "Drivers (Explanatory variables)",
        "start_label": "Baseline Start",
        "end_label": "Baseline End",
        "run_btn": "Calculate Performance",
        "sec1": "1. Baseline Model",
        "obs_metric": "Observations",
        "summary_expander": "View Model Summary",
        "sec2": "2. Reporting Period Performance",
        "expected_metric": "Expected Consumption",
        "observed_metric": "Observed Consumption",
        "saving_metric": "Estimated Savings",
        "chart_obs_exp": "Observed vs. Expected",
        "trace_expected": "Expected (Baseline)",
        "trace_observed": "Observed",
        "chart_cusum": "CUSUM (Cumulative Savings)",
        "info_prompt": "Click 'Calculate Performance' in the sidebar to inspect results using synthetic data.",
    },
}

lang = st.sidebar.radio("Idioma / Language", ["ES", "EN"], horizontal=True)
txt = UI_TEXT[lang]

st.title("Industrial Energy Baseline")
st.markdown(txt["subtitle"])


@st.cache_data
def load_demo_data():
    np.random.seed(42)
    dates = pd.date_range(start="2020-01-01", periods=730, freq="D")
    production = np.random.normal(500, 50, 730)
    cdd = np.random.uniform(0, 10, 730)

    expected = 1000 + 2 * production + 15 * cdd
    noise = np.random.normal(0, 20, 730)
    observed = expected + noise

    saving_mask = np.arange(730) >= 499
    observed[saving_mask] = observed[saving_mask] * 0.9

    return pd.DataFrame(
        {
            "date": dates,
            "production": production,
            "cdd": cdd,
            "energy": observed,
        }
    )


df = load_demo_data()

st.sidebar.header(txt["sidebar_header"])
target_col = st.sidebar.selectbox(txt["target_label"], ["energy"])
driver_cols = st.sidebar.multiselect(
    txt["drivers_label"], ["production", "cdd"], default=["production", "cdd"]
)

baseline_start = st.sidebar.date_input(txt["start_label"], pd.to_datetime("2020-01-01"))
baseline_end = st.sidebar.date_input(txt["end_label"], pd.to_datetime("2020-12-31"))

if st.sidebar.button(txt["run_btn"]):
    baseline = Baseline(
        name="Demo-Baseline",
        target=target_col,
        drivers=driver_cols,
        start_date=baseline_start.strftime("%Y-%m-%d"),
        end_date=baseline_end.strftime("%Y-%m-%d"),
    )
    baseline.fit(df, time_column="date")

    st.header(txt["sec1"])
    metrics = baseline.get_metrics()

    col1, col2, col3, col4 = st.columns(4)
    col1.metric("R²", f"{metrics.get('r2', 0):.3f}")
    col2.metric("CV(RMSE)", f"{metrics.get('cv_rmse', 0):.2f} %")
    col3.metric("NMBE", f"{metrics.get('nmbe', 0):.2f} %")
    col4.metric(txt["obs_metric"], metrics.get("n_observations", 0))

    with st.expander(txt["summary_expander"]):
        st.text(baseline.get_summary())

    st.header(txt["sec2"])

    report_start = pd.to_datetime("2021-01-01")
    df_report = df[df["date"] >= report_start].copy()

    evaluator = PerformanceEvaluator(baseline)
    perf_result = evaluator.evaluate(df_report, time_column="date")
    summary = evaluator.get_summary(perf_result)

    col1, col2, col3 = st.columns(3)
    col1.metric(txt["expected_metric"], f"{summary['total_expected']:,.0f}")
    col2.metric(txt["observed_metric"], f"{summary['total_observed']:,.0f}")
    col3.metric(
        txt["saving_metric"],
        f"{summary['total_saving']:,.0f}",
        f"{summary['saving_pct']:.2f}%",
    )

    st.subheader(txt["chart_obs_exp"])
    fig = go.Figure()
    fig.add_trace(
        go.Scatter(
            x=perf_result["date"],
            y=perf_result["expected"],
            name=txt["trace_expected"],
        )
    )
    fig.add_trace(
        go.Scatter(
            x=perf_result["date"],
            y=perf_result["observed"],
            name=txt["trace_observed"],
        )
    )
    st.plotly_chart(fig, use_container_width=True)

    st.subheader(txt["chart_cusum"])
    fig_cusum = px.line(perf_result, x="date", y="cusum", title="CUSUM")
    st.plotly_chart(fig_cusum, use_container_width=True)
else:
    st.info(txt["info_prompt"])
