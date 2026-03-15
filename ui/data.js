const stockData = [
    {
        "name": "力山",
        "ticker": "1515",
        "marketCapStr": "45.10 億",
        "fcfStr": "1.44 億",
        "marketCap": 45.0960384,
        "fcf": 1.43741,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -0.63
            },
            {
                "date": "2024 Q4",
                "value": -0.46
            },
            {
                "date": "2025 Q1",
                "value": -0.1
            },
            {
                "date": "2025 Q2",
                "value": 0.08
            },
            {
                "date": "2025 Q4",
                "value": 1.44
            }
        ]
    },
    {
        "name": "華通",
        "ticker": "2313",
        "marketCapStr": "2520.70 億",
        "fcfStr": "22.66 億",
        "marketCap": 2520.7005184,
        "fcf": 22.66303,
        "historicalFcf": [
            {
                "date": "2024 Q4",
                "value": 17.09
            },
            {
                "date": "2025 Q1",
                "value": 0.94
            },
            {
                "date": "2025 Q2",
                "value": 19.98
            },
            {
                "date": "2025 Q3",
                "value": 2.46
            },
            {
                "date": "2025 Q4",
                "value": 22.66
            }
        ]
    },
    {
        "name": "友達",
        "ticker": "2409",
        "marketCapStr": "1249.04 億",
        "fcfStr": "-5.30 億",
        "marketCap": 1249.0448896,
        "fcf": -5.29625,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 37.37
            },
            {
                "date": "2024 Q4",
                "value": 14.96
            },
            {
                "date": "2025 Q1",
                "value": -48.83
            },
            {
                "date": "2025 Q2",
                "value": -8.1
            },
            {
                "date": "2025 Q3",
                "value": -5.3
            }
        ]
    },
    {
        "name": "穩懋",
        "ticker": "3105",
        "marketCapStr": "1326.93 億",
        "fcfStr": "10.50 億",
        "marketCap": 1326.93344256,
        "fcf": 10.49739,
        "historicalFcf": [
            {
                "date": "2024 Q4",
                "value": 5.3
            },
            {
                "date": "2025 Q1",
                "value": 9.87
            },
            {
                "date": "2025 Q2",
                "value": 3.3
            },
            {
                "date": "2025 Q3",
                "value": 8.24
            },
            {
                "date": "2025 Q4",
                "value": 10.5
            }
        ]
    },
    {
        "name": "璟徳",
        "ticker": "3152",
        "marketCapStr": "95.93 億",
        "fcfStr": "0.38 億",
        "marketCap": 95.9325184,
        "fcf": 0.38248,
        "historicalFcf": [
            {
                "date": "2024 Q4",
                "value": 1.96
            },
            {
                "date": "2025 Q1",
                "value": 1.91
            },
            {
                "date": "2025 Q2",
                "value": 0.8
            },
            {
                "date": "2025 Q3",
                "value": 1.65
            },
            {
                "date": "2025 Q4",
                "value": 0.38
            }
        ]
    },
    {
        "name": "景碩",
        "ticker": "3189",
        "marketCapStr": "1500.60 億",
        "fcfStr": "21.60 億",
        "marketCap": 1500.6031872,
        "fcf": 21.59588,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 0.91
            },
            {
                "date": "2024 Q4",
                "value": 11.09
            },
            {
                "date": "2025 Q1",
                "value": -4.56
            },
            {
                "date": "2025 Q2",
                "value": 0.03
            },
            {
                "date": "2025 Q4",
                "value": 21.6
            }
        ]
    },
    {
        "name": "緯創",
        "ticker": "3231",
        "marketCapStr": "4261.75 億",
        "fcfStr": "-529.52 億",
        "marketCap": 4261.7520128,
        "fcf": -529.51724,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -177.06
            },
            {
                "date": "2024 Q4",
                "value": 101.0
            },
            {
                "date": "2025 Q1",
                "value": -314.6
            },
            {
                "date": "2025 Q2",
                "value": -1212.7
            },
            {
                "date": "2025 Q3",
                "value": -529.52
            }
        ]
    },
    {
        "name": "中磊",
        "ticker": "5388",
        "marketCapStr": "233.48 億",
        "fcfStr": "7.38 億",
        "marketCap": 233.48443136,
        "fcf": 7.38331,
        "historicalFcf": [
            {
                "date": "2024 Q2",
                "value": -0.13
            },
            {
                "date": "2024 Q3",
                "value": 7.35
            },
            {
                "date": "2024 Q4",
                "value": -7.5
            },
            {
                "date": "2025 Q1",
                "value": 17.81
            },
            {
                "date": "2025 Q2",
                "value": 7.38
            }
        ]
    },
    {
        "name": "松翰",
        "ticker": "5471",
        "marketCapStr": "69.50 億",
        "fcfStr": "0.09 億",
        "marketCap": 69.50107648,
        "fcf": 0.08907,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 0.51
            },
            {
                "date": "2024 Q4",
                "value": 1.1
            },
            {
                "date": "2025 Q1",
                "value": -0.09
            },
            {
                "date": "2025 Q2",
                "value": -0.44
            },
            {
                "date": "2025 Q3",
                "value": 0.09
            }
        ]
    },
    {
        "name": "系微",
        "ticker": "6231",
        "marketCapStr": "97.47 億",
        "fcfStr": "1.19 億",
        "marketCap": 97.46741248,
        "fcf": 1.18871,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -0.6
            },
            {
                "date": "2024 Q4",
                "value": 2.27
            },
            {
                "date": "2025 Q1",
                "value": 0.64
            },
            {
                "date": "2025 Q2",
                "value": 1.56
            },
            {
                "date": "2025 Q4",
                "value": 1.19
            }
        ]
    },
    {
        "name": "驊訊",
        "ticker": "6237",
        "marketCapStr": "30.03 億",
        "fcfStr": "-0.48 億",
        "marketCap": 30.02616576,
        "fcf": -0.4807,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -0.38
            },
            {
                "date": "2024 Q4",
                "value": -0.36
            },
            {
                "date": "2025 Q1",
                "value": -0.62
            },
            {
                "date": "2025 Q2",
                "value": 0.03
            },
            {
                "date": "2025 Q3",
                "value": -0.48
            }
        ]
    },
    {
        "name": "啟碁",
        "ticker": "6285",
        "marketCapStr": "810.73 億",
        "fcfStr": "39.68 億",
        "marketCap": 810.73455104,
        "fcf": 39.68497,
        "historicalFcf": [
            {
                "date": "2024 Q2",
                "value": 11.62
            },
            {
                "date": "2024 Q3",
                "value": 14.98
            },
            {
                "date": "2024 Q4",
                "value": 12.5
            },
            {
                "date": "2025 Q1",
                "value": 17.87
            },
            {
                "date": "2025 Q2",
                "value": 39.68
            }
        ]
    },
    {
        "name": "聚和",
        "ticker": "6509",
        "marketCapStr": "78.81 億",
        "fcfStr": "2.17 億",
        "marketCap": 78.81387008,
        "fcf": 2.1696,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 0.38
            },
            {
                "date": "2024 Q4",
                "value": 1.66
            },
            {
                "date": "2025 Q1",
                "value": 1.46
            },
            {
                "date": "2025 Q2",
                "value": 2.73
            },
            {
                "date": "2025 Q3",
                "value": 2.17
            }
        ]
    },
    {
        "name": "騰輝電子",
        "ticker": "6672",
        "marketCapStr": "69.65 億",
        "fcfStr": "0.23 億",
        "marketCap": 69.6491264,
        "fcf": 0.22537,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 1.38
            },
            {
                "date": "2024 Q4",
                "value": 1.39
            },
            {
                "date": "2025 Q1",
                "value": 1.17
            },
            {
                "date": "2025 Q2",
                "value": -0.42
            },
            {
                "date": "2025 Q3",
                "value": 0.23
            }
        ]
    },
    {
        "name": "雍智科技",
        "ticker": "6683",
        "marketCapStr": "311.40 億",
        "fcfStr": "2.82 億",
        "marketCap": 311.39590144,
        "fcf": 2.82472,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -0.61
            },
            {
                "date": "2024 Q4",
                "value": 1.53
            },
            {
                "date": "2025 Q1",
                "value": 1.17
            },
            {
                "date": "2025 Q2",
                "value": -0.86
            },
            {
                "date": "2025 Q3",
                "value": 2.82
            }
        ]
    },
    {
        "name": "竹陞科技",
        "ticker": "6739",
        "marketCapStr": "266.91 億",
        "fcfStr": "-0.36 億",
        "marketCap": 266.91381248,
        "fcf": -0.35978,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 0.06
            },
            {
                "date": "2024 Q4",
                "value": 0.38
            },
            {
                "date": "2025 Q1",
                "value": 0.74
            },
            {
                "date": "2025 Q2",
                "value": -0.38
            },
            {
                "date": "2025 Q3",
                "value": -0.36
            }
        ]
    },
    {
        "name": "91APP",
        "ticker": "6741",
        "marketCapStr": "68.59 億",
        "fcfStr": "0.26 億",
        "marketCap": 68.59029504,
        "fcf": 0.25999,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": 0.91
            },
            {
                "date": "2024 Q4",
                "value": 2.17
            },
            {
                "date": "2025 Q1",
                "value": 1.71
            },
            {
                "date": "2025 Q2",
                "value": 0.38
            },
            {
                "date": "2025 Q3",
                "value": 0.26
            }
        ]
    },
    {
        "name": "騰雲",
        "ticker": "6870",
        "marketCapStr": "48.10 億",
        "fcfStr": "-0.52 億",
        "marketCap": 48.09646592,
        "fcf": -0.523,
        "historicalFcf": [
            {
                "date": "2024 Q3",
                "value": -0.51
            },
            {
                "date": "2024 Q4",
                "value": 0.2
            },
            {
                "date": "2025 Q1",
                "value": -4.53
            },
            {
                "date": "2025 Q2",
                "value": 0.11
            },
            {
                "date": "2025 Q3",
                "value": -0.52
            }
        ]
    }
];
