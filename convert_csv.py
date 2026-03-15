import csv
import json
import os

csv_path = r'C:\Work\jack_Project\pickupStock\stock_data.csv'
js_path = r'C:\Work\jack_Project\pickupStock\ui\data.js'

data = []
with open(csv_path, 'r', encoding='utf-8-sig') as f:
    reader = csv.DictReader(f)
    for row in reader:
        # 清理並轉換數值資料
        market_cap_str = row['市值 (TWD)'].replace(' 億', '').strip()
        fcf_str = row['自由現金流 (TWD)'].replace(' 億', '').strip()
        
        market_cap = float(market_cap_str) if market_cap_str != '取得失敗' else 0
        fcf = float(fcf_str) if fcf_str != '取得失敗' else 0
        
        data.append({
            'name': row['股票名稱'],
            'ticker': row['代號'],
            'marketCapStr': row['市值 (TWD)'],
            'fcfStr': row['自由現金流 (TWD)'],
            'marketCap': market_cap,
            'fcf': fcf
        })

js_content = f"const stockData = {json.dumps(data, ensure_ascii=False, indent=4)};\n"

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Data conversion complete. Check {js_path}")
