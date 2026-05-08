import pandas as pd
from sodapy import Socrata


client = Socrata("www.datos.gov.co", None)


results = client.get("jbjy-vk9h", limit=2000)


results_df = pd.DataFrame.from_records(results)


results_df.to_csv("datalake_bronze/secopii_raw.csv", index=False)
