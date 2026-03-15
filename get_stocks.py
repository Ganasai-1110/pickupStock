import yfinance as yf
import json
import time
import os
import pandas as pd
from datetime import datetime

stocks = {
    '力山': '1515', 
    '華通': '2313', 
    '友達': '2409', 
    '穩懋': '3105', 
    '璟徳': '3152', 
    '景碩': '3189', 
    '緯創': '3231', 
    '中磊': '5388', 
    '松翰': '5471', 
    '系微': '6231', 
    '驊訊': '6237', 
    '啟碁': '6285', 
    '聚和': '6509', 
    '騰輝電子': '6672', 
    '雍智科技': '6683', 
    '竹陞科技': '6739', 
    '91APP': '6741', 
    '騰雲': '6870'
}

data = []

print("開始抓取股票資料 (含季報)...")
for name, ticker in stocks.items():
    print(f"正在抓取 {name} ({ticker})...")
    # 嘗試 .TW
    tk_tw = yf.Ticker(f"{ticker}.TW")
    info = tk_tw.info
    tk = tk_tw
    if 'marketCap' not in info or info['marketCap'] is None:
        # 嘗試 .TWO
        tk_two = yf.Ticker(f"{ticker}.TWO")
        info_two = tk_two.info
        if 'marketCap' in info_two and info_two['marketCap'] is not None:
            tk = tk_two
            info = info_two
    
    market_cap = info.get('marketCap', 0)
    
    # 抓取季報的現金流量表
    cf = tk.quarterly_cash_flow
    fcf = 0
    historical_fcf = []
    
    if not cf.empty and 'Free Cash Flow' in cf.index:
        fcf_series = cf.loc['Free Cash Flow'].dropna()
        if not fcf_series.empty:
            fcf = fcf_series.iloc[0] # 最新的一筆
            
            # 準備前三年的資料 (最多12季)
            # 欄位通常是 Timestamp，依時間排序(由近到遠)，取前12個再反轉為(由遠到近)
            dates = fcf_series.index[:12]
            for date in reversed(dates):
                val = fcf_series[date]
                if isinstance(date, pd.Timestamp):
                    period_str = f"{date.year} Q{(date.month - 1) // 3 + 1}"
                else:
                    period_str = str(date)[:10]
                    
                val_billion = val / 100000000 if isinstance(val, (int, float)) else 0
                historical_fcf.append({
                    'date': period_str,
                    'value': round(val_billion, 2)
                })

    # 若沒有現金流量表則回退使用 info
    if fcf == 0 and 'freeCashflow' in info and info['freeCashflow']:
        fcf = info['freeCashflow']
            
    # 格式化數字為「億」台幣
    if isinstance(market_cap, (int, float)) and market_cap > 0:
        market_cap_str = f"{market_cap / 100000000:.2f} 億"
        market_cap_val = market_cap / 100000000
    else:
        market_cap_str = "取得失敗"
        market_cap_val = 0
        
    if isinstance(fcf, (int, float)) and fcf != 0:
        fcf_str = f"{fcf / 100000000:.2f} 億"
        fcf_val = fcf / 100000000
    else:
        fcf_str = "取得失敗"
        fcf_val = 0
        
    data.append({
        'name': name,
        'ticker': ticker,
        'marketCapStr': market_cap_str,
        'fcfStr': fcf_str,
        'marketCap': market_cap_val,
        'fcf': fcf_val,
        'historicalFcf': historical_fcf
    })
    
    time.sleep(0.5)

# 寫入 JS 檔案
js_path = r'C:\Work\jack_Project\pickupStock\ui\data.js'
os.makedirs(os.path.dirname(js_path), exist_ok=True)
js_content = f"const stockData = {json.dumps(data, ensure_ascii=False, indent=4)};\n"

with open(js_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"\n資料已直接儲存至 {js_path}")
