# 硬件扩充记录（2026-12-19）

工具版本 v3.1.5，数据版本 `2026.12.1`（`psuCheckedAt` 更新为 `2026-12-19`；各旧电源条目 `checkedAt` 仍保留原核查日期）。本轮分两批完成扩充，合计新增 **93 款全新型号** 并补录转正 **6 款待核旧电源 ID**，**未修改任何既有已核硬件参数**：

| 类别 | 扩充前 | 新增 / 补录 | 扩充后 |
|---|---:|---:|---:|
| 主板 | 30 | +16 | 46 |
| 散热器 | 20（水冷 5） | +15（水冷 +8 / 风冷 +7） | 35（水冷 13） |
| 风扇 | 18 | +12 | 30 |
| 机箱 | 11 | +14 | 25 |
| 电源 | 88（已核 57 / 待核 31） | +12 新款 + 6 旧 ID 补录转正 | 100（已核 75 / 待核 25） |
| 内存 | 40 | +10 | 50 |
| 存储 | 52 | +14 | 66 |

> 全部新增/补录条目的参考价均设 `0`（未知，不编造人民币报价）。CPU / GPU / AIC 本轮未改动。

## 主板（+16）

M.2、PCIe、VRM 与内存容量/频率上限取自官方规格页或手册；主板自身功耗按芯片组与供电规模保守估算（`confidence: 'estimate'`）。

| 平台 | ID | 型号 | 版型 | 内存 | M.2（Gen5） | 供电 | 估算功耗 |
|---|---|---|---|---|---|---|---:|
| LGA1851 | `msi-b860m-mortar` | MSI MAG B860M MORTAR WIFI | M-ATX | DDR5 / 256GB / 9200 | 3（1） | 12+1+1+1 (60A) | 17W |
| LGA1851 | `asus-tuf-z890-plus` | ASUS TUF GAMING Z890-PLUS WIFI | ATX | DDR5 / 192GB / 8000 | 4（1） | 16+1+2+1 (80A) | 24W |
| LGA1851 | `asus-b860i-strix` | ASUS ROG STRIX B860-I GAMING WIFI | ITX | DDR5 / 128GB / 9066 | 2（1） | 10+1+2+1 (80A) | 16W |
| LGA1851 | `asrock-z890-steel-legend` | ASRock Z890 Steel Legend WiFi | ATX | DDR5 / 256GB / 9466 | 4（1） | 18+1+1+1+1 (80A) | 25W |
| LGA1700 | `msi-b760m-mortar-ii` | MSI MAG B760M MORTAR WIFI II | M-ATX | DDR5 / 256GB / 7800 | 3（0） | 12+1+1 (75A) | 16W |
| LGA1700 | `asus-tuf-b760m-plus-ii` | ASUS TUF GAMING B760M-PLUS WIFI II | M-ATX | DDR5 / 192GB / 7200 | 3（0） | 12+1 (50A) | 16W |
| LGA1700 | `asus-z790i-strix` | ASUS ROG STRIX Z790-I GAMING WIFI | ITX | DDR5 / 96GB / 7600 | 2（1） | 10+1+1 (110A) | 20W |
| LGA1700 | `gigabyte-z790-elite-ax` | GIGABYTE Z790 AORUS ELITE AX | ATX | DDR5 / 256GB / 7600 | 4（0） | 16+2+1 (90A) | 24W |
| AM5 | `asus-tuf-b850m-plus` | ASUS TUF GAMING B850M-PLUS WIFI | M-ATX | DDR5 / 256GB / 8000 | 3（1） | 14+2+1 (80A) | 17W |
| AM5 | `msi-b850m-mortar` | MSI MAG B850M MORTAR WIFI | M-ATX | DDR5 / 256GB / 8200 | 3（2） | 12+2+1 (60A) | 17W |
| AM5 | `msi-x870-tomahawk` | MSI MAG X870 TOMAHAWK WIFI | ATX | DDR5 / 256GB / 8400 | 4（2） | 14+2+1 (80A) | 22W |
| AM5 | `asrock-x870e-nova` | ASRock Phantom Gaming X870E Nova WiFi | ATX | DDR5 / 256GB / 8200 | 5（1） | 20+2+1 (110A) | 28W |
| AM5 | `msi-b650m-mortar` | MSI MAG B650M MORTAR WIFI | M-ATX | DDR5 / 256GB / 7600 | 2（0） | 12+2+1 (80A) | 16W |
| AM5 | `asus-b850i-strix` | ASUS ROG STRIX B850-I GAMING WIFI | ITX | DDR5 / 128GB / 8400 | 2（2） | 10+2+1 (90A) | 16W |
| AM4 | `msi-b550m-mortar-wifi` | MSI MAG B550M MORTAR WIFI | M-ATX | DDR4 / 128GB / 4400 | 2（0） | 8+2+1 (60A) | 15W |
| AM4 | `asus-tuf-b550m-plus-ii` | ASUS TUF GAMING B550M-PLUS WIFI II | M-ATX | DDR4 / 128GB / 4866 | 2（0） | 8+2 (50A) | 15W |

## 散热器（+15：水冷 +8 / 风冷 +7）

瓦数为水泵、冷头风扇与冷排/塔体风扇的电功耗，非解热能力。

- **ARCTIC Liquid Freezer III 系列（不支持 LGA1200）**：360 / 240 / 280 / 420 无光版，`pumpWatts: 4.8`（水泵 4.2W + 冷头 60mm VRM 扇 0.6W）；冷排总厚 63mm，需核对机箱净空。
- **DeepCool 水冷**：`LS720 SE`（360mm）、`LS520 SE`（240mm）、`LT720`（360mm），均取官方标称水泵与风扇瓦数。
- **Thermalright 水冷与风冷**：`Frozen Notte 360 BLACK ARGB`（含灯效保守估算）、`Phantom Spirit 120 EVO`（`highEndAir: true`）、`Peerless Assassin 140 BLACK`（`highEndAir: true`）、`AXP90-X47 FULL`（47mm 全铜下压）。
- **Noctua / be quiet! / ARCTIC 风冷**：`NH-L12S`（70mm 下压）、`NH-L9a-AM5`（仅 `AM5` 扣具）、`Dark Rock Pro 5`（`highEndAir: true`）、`Freezer 36 Black`（不支持 `LGA1200`）。

## 风扇（+12）

取官方最大输入功率或按电压 × 标称电流折算；带灯风扇已计入 5V ARGB 预算或估算说明。

- 120mm：`Phanteks T30-120`（4.32W）、`be quiet! Silent Wings 4 120mm high-speed`（2.4W）、`Silent Wings Pro 4 120mm`（3.6W）、`ARCTIC P12 PWM PST A-RGB`（3.32W）、`DeepCool FK120`（1.44W）、`FT12`（3.6W）、`Thermalright TL-B12`（1.92W）、`TL-C12B V2`（1.44W）、`Lian Li UNI FAN TL 120`（3.6W）、`Corsair RS120 PWM`（4.8W）。
- 140mm：`be quiet! Silent Wings 4 140mm high-speed`（4.8W）、`ARCTIC P14 Max`（4.2W）。

## 机箱（+14）

显卡限长按默认前风扇口径标注；所有新增机箱均选用无灯原版（`argbWatts: 0`），机箱原装风扇仍需在风扇项单独录入。`radiatorSupport` 仅保留冷排尺寸三位数字，避免引擎正则误解析其他尺寸数值。

- 联力 / 华硕：`LANCOOL 216`（392mm / E-ATX）、`LANCOOL 207`（375mm / 前置底电源）、`DAN Cases A3-mATX`（415mm / M-ATX）、`ASUS Prime AP201`（338mm / M-ATX）。
- 乔思伯 / 分形工艺：`JONSBO Z20`（363mm / M-ATX）、`D31 MESH`（400mm / M-ATX）、`Fractal Terra`（322mm / 仅 ITX + SFX/SFX-L / 仅 120mm 侧排提醒）、`Torrent`（423mm / E-ATX）。
- 恩杰 / 海盗船 / 安钛克：`NZXT H5 Flow (2024)`（410mm）、`H6 Flow`（365mm）、`H9 Flow`（459mm）、`Corsair 4000D AIRFLOW`（360mm）、`5000D AIRFLOW`（420mm）、`Antec FLUX`（408mm）。

## 电源（+12 新款 + 6 旧 ID 补录转正）

以下条目 `checkedAt` 均设为 `2026-12-19`，既有 `2026-10-04` 与 `2026-11-14` 条目日期及规格保持不变；`sama-xp1000`、`corsair-rm1000e` 等未分年份旧 ID 继续保留隔离待核。

| ID | 类型 | 型号与版本 | 额定瓦数 | 16-pin / 线缆额定 | PCIe 6+2 / EPS / SATA |
|---|---|---|---:|---|---|
| `seasonic-vertex-gx1200` | 补录转正 | SeaSonic VERTEX GX-1200（ATX 3.1/3.0） | 1200W | 1 / 600W | 3 / 2 / 18 |
| `asus-tuf-1000g` | 补录转正 | ASUS TUF GAMING 1000W Gold | 1000W | 1 / 600W | 4 / 2 / 5 |
| `asus-tuf-1200g` | 补录转正 | ASUS TUF GAMING 1200W Gold | 1200W | 2 / 2×600W | 3 / 2 / 5 |
| `asus-rog-strix-1000` | 补录转正 | ASUS ROG STRIX 1000W Gold Aura Edition | 1000W | 1 / 600W | 4 / 2 / 5 |
| `deepcool-px1200g` | 补录转正 | DeepCool PX1200G | 1200W | 1 / 600W | 3 / 2 / 8 |
| `fsp-hydro-ptm-x-1000` | 补录转正 | FSP HYDRO PTM X PRO 1000W（ATX 3.0） | 1000W | 1 / 600W | 3 / 2 / 8 |
| `corsair-rm750x-2024` | 新增 | Corsair RM750x（2024 / ATX 3.1 / Cybenetics 金牌） | 750W | 1 / 600W | 2 / 2 / 8 |
| `corsair-rm850x-2024` | 新增 | Corsair RM850x（2024 / ATX 3.1 / Cybenetics 金牌） | 850W | 1 / 600W | 3 / 2 / 8 |
| `corsair-rm1000x-2024` | 新增 | Corsair RM1000x（2024 / ATX 3.1 / Cybenetics 金牌） | 1000W | 1 / 600W | 4 / 2 / 12 |
| `seasonic-vertex-gx850` | 新增 | SeaSonic VERTEX GX-850（ATX 3.1） | 850W | 1 / 600W | 3 / 2 / 未知 |
| `seasonic-vertex-gx1000` | 新增 | SeaSonic VERTEX GX-1000（ATX 3.1） | 1000W | 1 / 600W | 3 / 2 / 18 |
| `seasonic-vertex-px1200` | 新增 | SeaSonic VERTEX PX-1200（ATX 3.1 / 铂金） | 1200W | 1 / 600W | 3 / 2 / 18 |
| `asus-rog-loki-850p` | 新增 | ASUS ROG LOKI 850W Platinum (SFX-L) | 850W | 1 / 600W | 3 / 2 / 6 |
| `asus-rog-loki-1000p` | 新增 | ASUS ROG LOKI 1000W Platinum (SFX-L) | 1000W | 1 / 600W | 3 / 2 / 6 |
| `bequiet-sp12-850` | 新增 | be quiet! Straight Power 12 850W（铂金） | 850W | 1 / 600W | 4 / 2 / 9 |
| `bequiet-sp12-1000` | 新增 | be quiet! Straight Power 12 1000W（铂金） | 1000W | 1 / 600W | 4 / 2 / 11 |
| `bequiet-sp12-1200` | 新增 | be quiet! Straight Power 12 1200W（铂金） | 1200W | 2 / 2×600W | 4 / 2 / 11 |
| `fsp-hydro-ti-pro-1000` | 新增 | FSP Hydro Ti PRO 1000W（钛金） | 1000W | 1 / 600W | 5 / 2 / 8 |

## 内存（+10）

- DDR5 非二进制与大容量套条：`G.SKILL Trident Z5 Neo RGB DDR5-6000 CL28 (24GB×2)`、`KINGBANK 星刃 DDR5-6000 CL28 (24GB×2)`、`KINGBANK 星刃 RGB DDR5-6400 CL32 (24GB×2)`、`Corsair Vengeance DDR5-6000 CL30 (48GB×2)`、`Kingston FURY Renegade DDR5-6400 CL32 (48GB×2)`、`Crucial PRO DDR5-5600 CL46 (64GB×2)`、`TeamGroup T-CREATE EXPERT DDR5-6000 CL30 (32GB×2)`、`Kingston FURY Renegade CUDIMM DDR5-8400 CL40 (24GB×2)`。
- DDR4 套条：`KINGBANK 银爵 DDR4-3600 CL18 (16GB×2)`、`Corsair Vengeance LPX DDR4-3600 CL18 (32GB×2)`。

## 存储（+14）

- PCIe 4.0 / 5.0 NVMe SSD：`Samsung 990 EVO Plus 1TB / 2TB / 4TB`、`WD_BLACK SN850X 4TB`、`WD_BLACK SN770 1TB / 2TB`、`致态 TiPro9000 1TB / 4TB`、`致态 TiPlus7100 1TB`、`KIOXIA Exceria Plus G3 1TB`、`Crucial T705 4TB`、`Crucial P3 Plus 2TB`。
- NAS 机械硬盘：`Seagate IronWolf Pro 16TB`（7.8W / 启动 24W）、`WD Red Plus WD80EFPX 8TB`（5.5W / 启动 21W）。
