import json
import os

import pandas as pd


def obtener_columnas_a_eliminar(alertas: dict) -> list[str]:
	columnas = []

	for tipo in ("constant", "unique"):
		columnas_tipo = alertas.get(tipo, {})
		if isinstance(columnas_tipo, dict):
			columnas.extend(columnas_tipo.values())

	# Evitar duplicados manteniendo orden
	return list(dict.fromkeys(columnas))


def main() -> None:
	script_dir = os.path.dirname(os.path.abspath(__file__))
	input_csv = os.path.join(script_dir, "..", "datalake_bronze", "secopii_raw.csv")
	reporte_path = os.path.join(script_dir, "reporte.json")
	output_csv = os.path.join(script_dir, "secopii_clean.csv")

	df = pd.read_csv(input_csv)

	with open(reporte_path, "r", encoding="utf-8") as f:
		alertas = json.load(f)

	columnas_eliminar = obtener_columnas_a_eliminar(alertas)
	columnas_existentes = [col for col in columnas_eliminar if col in df.columns]

	df_clean = df.drop(columns=columnas_existentes)
	df_clean.to_csv(output_csv, index=False)

	print(f"Columnas eliminadas ({len(columnas_existentes)}): {columnas_existentes}")
	print(f"CSV limpio guardado en: {output_csv}")


if __name__ == "__main__":
	main()
