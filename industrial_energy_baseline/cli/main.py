"""
Interfaz de línea de comandos (CLI) de Industrial Energy Baseline (`ieb`).
Command-line interface (CLI) for Industrial Energy Baseline (`ieb`).
"""

import typer
import pandas as pd
from rich.console import Console
from rich.table import Table
import yaml

from industrial_energy_baseline.core.data_quality import DataQualityChecker
from industrial_energy_baseline.analysis.baseline import Baseline
from industrial_energy_baseline.analysis.performance import PerformanceEvaluator

app = typer.Typer(
    help="CLI de Industrial Energy Baseline (ISO 50006 / IPMVP). / Industrial Energy Baseline CLI (ISO 50006 / IPMVP)."
)
console = Console()


@app.command()
def validate(
    file_path: str = typer.Argument(
        ...,
        help="Ruta al archivo de datos (.csv o .xlsx). / Path to the dataset file (.csv or .xlsx).",
    ),
    time_column: str = typer.Option(
        "date",
        help="Nombre de la columna temporal. / Name of the timestamp column.",
    ),
):
    """
    Valida la calidad de datos de un dataset (fechas, nulos, negativos). / Validate dataset data quality (timestamps, nulls, negatives).
    """
    console.print(f"Validando dataset / Validating dataset: [bold]{file_path}[/bold]")

    try:
        if file_path.endswith(".csv"):
            df = pd.read_csv(file_path)
        elif file_path.endswith((".xls", ".xlsx")):
            df = pd.read_excel(file_path)
        else:
            console.print(
                "[red]Formato de archivo no soportado. Usá CSV o XLSX. / Unsupported file format. Use CSV or XLSX.[/red]"
            )
            raise typer.Exit(1)

        checker = DataQualityChecker(df, time_column=time_column)
        report = checker.check_all()

        table = Table(title="Reporte de Calidad de Datos / Data Quality Report")
        table.add_column("Métrica / Metric", style="cyan")
        table.add_column("Valor / Value", style="magenta")

        table.add_row("Registros totales / Total records", str(report["total_records"]))
        table.add_row(
            "Válido / Is valid",
            "[green]Sí / Yes[/green]" if report["is_valid"] else "[red]No[/red]",
        )

        console.print(table)

        if not report["is_valid"]:
            console.print("\n[red]Problemas detectados / Issues found:[/red]")
            for issue_type, issue_data in report["issues"].items():
                console.print(f"- {issue_type}: {issue_data}")

    except Exception as e:
        console.print(f"[red]Error al validar datos / Error validating data: {e}[/red]")
        raise typer.Exit(1)


@app.command()
def baseline_create(
    data_path: str = typer.Argument(
        ...,
        help="Ruta al archivo de datos históricos (.csv o .xlsx). / Path to historical dataset (.csv or .xlsx).",
    ),
    config_path: str = typer.Argument(
        ...,
        help="Ruta al archivo de configuración YAML. / Path to the YAML configuration file.",
    ),
    output_path: str = typer.Option(
        "baseline.yaml",
        help="Ruta de salida para la línea base serializada. / Output path for the serialized baseline.",
    ),
):
    """
    Crea y ajusta un modelo de línea base a partir de un archivo de configuración. / Create and fit a baseline model from a configuration file.
    """
    console.print(
        f"Creando línea base / Creating baseline: {config_path} ({data_path})"
    )

    try:
        with open(config_path, "r", encoding="utf-8") as f:
            config = yaml.safe_load(f)

        if data_path.endswith(".csv"):
            df = pd.read_csv(data_path)
        elif data_path.endswith((".xls", ".xlsx")):
            df = pd.read_excel(data_path)
        else:
            console.print(
                "[red]Formato de archivo no soportado. Usá CSV o XLSX. / Unsupported file format. Use CSV or XLSX.[/red]"
            )
            raise typer.Exit(1)

        baseline_conf = config.get("baseline", {})
        target = config.get("target", {}).get("energy")
        drivers = config.get("drivers", [])

        baseline = Baseline(
            name=baseline_conf.get("name", "Baseline"),
            target=target,
            drivers=drivers,
            start_date=baseline_conf.get("start"),
            end_date=baseline_conf.get("end"),
            model_type=config.get("model", {}).get("type", "linear"),
        )

        baseline.fit(df, time_column=config.get("time_column", "date"))

        console.print(
            "\n[green]Línea base creada correctamente / Baseline created successfully![/green]\n"
        )
        console.print(baseline.get_summary())

    except Exception as e:
        console.print(
            f"[red]Error al crear la línea base / Error creating baseline: {e}[/red]"
        )
        raise typer.Exit(1)


@app.command()
def gui():
    """
    Lanza el tablero interactivo local en Streamlit. / Launch the local interactive Streamlit dashboard.
    """
    import subprocess
    import os

    gui_path = os.path.join(os.path.dirname(__file__), "..", "gui", "app.py")
    console.print(
        f"[bold cyan]Iniciando GUI / Launching GUI: {gui_path}[/bold cyan]"
    )
    subprocess.run(["streamlit", "run", gui_path])


@app.command()
def demo():
    """
    Ejecuta una demostración sintética completa con reporte Markdown. / Run a full synthetic demo with Markdown report generation.
    """
    console.print(
        "[bold cyan]Ejecutando demo de Industrial Energy Baseline / Running Industrial Energy Baseline Demo...[/bold cyan]"
    )

    import numpy as np

    np.random.seed(42)
    dates = pd.date_range(start="2020-01-01", periods=730, freq="D")
    production = np.random.normal(500, 50, 730)
    cdd = np.random.uniform(0, 10, 730)

    expected = 1000 + 2 * production + 15 * cdd
    noise = np.random.normal(0, 20, 730)
    observed = expected + noise

    saving_mask = np.arange(730) >= 499
    observed[saving_mask] = observed[saving_mask] * 0.9

    df = pd.DataFrame(
        {
            "date": dates,
            "production": production,
            "cdd": cdd,
            "energy": observed,
        }
    )

    console.print("1. Creando línea base para 2020 / Creating baseline for 2020...")
    baseline = Baseline(
        name="Demo-BL-2020",
        target="energy",
        drivers=["production", "cdd"],
        start_date="2020-01-01",
        end_date="2020-12-31",
    )
    baseline.fit(df, time_column="date")

    console.print(baseline.get_summary())

    console.print("\n2. Evaluando desempeño para 2021 / Evaluating performance for 2021...")
    df_2021 = df[df["date"] >= "2021-01-01"].copy()

    evaluator = PerformanceEvaluator(baseline)
    perf_result = evaluator.evaluate(df_2021, time_column="date")
    summary = evaluator.get_summary(perf_result)

    table = Table(title="Resumen de Desempeño 2021 / Performance Summary 2021")
    table.add_column("Métrica / Metric")
    table.add_column("Valor / Value")
    table.add_row("Esperado total / Total Expected", f"{summary['total_expected']:.2f}")
    table.add_row("Observado total / Total Observed", f"{summary['total_observed']:.2f}")
    table.add_row("Ahorro total / Total Saving", f"{summary['total_saving']:.2f}")
    table.add_row("Ahorro (%) / Saving (%)", f"{summary['saving_pct']:.2f}%")
    table.add_row("CUSUM final / Final CUSUM", f"{summary['cusum_final']:.2f}")

    console.print(table)

    console.print(
        "\n3. Generando reporte Markdown (demo_report.md) / Generating Markdown Report (demo_report.md)..."
    )
    from industrial_energy_baseline.analysis.report import MarkdownReportGenerator

    report_gen = MarkdownReportGenerator(baseline, perf_result, summary)
    with open("demo_report.md", "w", encoding="utf-8") as f:
        f.write(report_gen.generate())

    console.print(
        "[bold green]Demo finalizada / Demo finished![/bold green] Revisá / Check demo_report.md"
    )


if __name__ == "__main__":
    app()
