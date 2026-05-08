import sidetable
import pandas as pd
import data_profiling as dp
import json
import os
import re

# Obtener ruta del script actual y acceder a datalake_bronze
script_dir = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(script_dir, '..', 'datalake_bronze', 'secopii_raw.csv')
df = pd.read_csv(csv_path)

#EDA
profile = dp.ProfileReport(df, title="Profiling Report")
output_file = os.path.join(script_dir, 'reportEDA.html')
profile.to_file(output_file)

# Extraer alertas y guardarlas en JSON limpio con múltiples alertas por columna

alertas = {}
try:
    # to_json() retorna un string JSON
    report_json_str = profile.to_json()
    report_data = json.loads(report_json_str)
    
    if 'alerts' in report_data:
        for alert in report_data['alerts']:
            # Obtener el mensaje
            if isinstance(alert, dict):
                mensaje = alert.get('message', '')
            elif isinstance(alert, str):
                mensaje = alert
            else:
                mensaje = str(alert)
            
            # Extraer nombre de columna entre corchetes
            match = re.search(r'\[([^\]]+)\]', mensaje)
            if match:
                columna = match.group(1)
                
                # Categorizar tipo de alerta
                if 'constant value' in mensaje:
                    tipo = 'constant'
                elif 'correlated' in mensaje:
                    tipo = 'correlated'
                elif 'imbalanced' in mensaje:
                    tipo = 'imbalanced'
                elif 'missing values' in mensaje:
                    tipo = 'missing'
                elif 'skewed' in mensaje:
                    tipo = 'skewed'
                elif 'unique values' in mensaje:
                    tipo = 'unique'
                elif 'zeros' in mensaje:
                    tipo = 'zeros'
                else:
                    tipo = 'other'
                
                # Si el tipo no existe, crearlo como diccionario
                if tipo not in alertas:
                    alertas[tipo] = {}
                
                # Agregar alerta con índice numérico
                indice = len(alertas[tipo]) + 1
                alertas[tipo][str(indice)] = columna

except Exception as e:
    print(f"Error extrayendo alertas: {e}")
    import traceback
    traceback.print_exc()

json_output_file = os.path.join(script_dir, 'reporte.json')
with open(json_output_file, 'w', encoding='utf-8') as f:
    json.dump(alertas, f, indent=2, ensure_ascii=False)








