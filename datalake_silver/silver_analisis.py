import sidetable
import pandas as pd
import os

script_dir = os.path.dirname(os.path.abspath(__file__))
input_csv = os.path.join(script_dir, "..", "datalake_silver", "secopii_clean.csv")


df = pd.read_csv(input_csv)

#NULOS
print(df.stb.missing().to_string())


df.info()
#print(df[df["referencia_del_contrato"].isnull()])