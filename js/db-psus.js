/* PSU specification audit: initial 2026-10-04; additions 2026-11-14, 2026-12-19.
 * Counts refer to supplied device-side connectors, not sockets on the PSU.
 * Prices are budget estimates, never live retailer quotes. Unknown cable ratings
 * remain null; an ATX version does not imply a 600 W cable or a 16-pin cable.
 */
(function (root) {
  'use strict';
  var checkedAt = '2026-10-04';
  var rows = [];
  function add(id, brand, series, model, watts, efficiency, atx, modular,
               pin16, pcie, eps, sata, rating, cables, price, url, revision, extra) {
    rows.push(Object.assign({ id: id, brand: brand, series: series, model: model,
      watts: watts, efficiency: '80 PLUS ' + efficiency, atx: atx, modular: modular,
      formFactor: 'ATX', conn12v2x6: pin16, pcie8pin: pcie, eps8pin: eps, sata: sata,
      connector16Watts: pin16 ? (rating == null ? null : Array.isArray(rating) ? rating : [rating]) : [],
      pcie8pinCables: cables, price: price, priceKind: 'budget-estimate',
      confidence: 'official', verified: true, checkedAt: checkedAt,
      revision: revision, tier: watts <= 750 ? '基础' : watts <= 1200 ? '均衡' : '旗舰',
      sourceUrl: url, connector16Type: pin16 ? '16-pin' : '无随附16-pin线缆'
    }, extra || {}));
  }
  var msi = '微星 MSI', dc = '九州风神 DeepCool', ss = '海韵 Seasonic';
  var cm = '酷冷至尊 Cooler Master';
  add('msi-mag-a550bn', msi, 'MAG BN', 'MAG A550BN', 550, '铜牌', 'ATX（细版本未公布）', '非模组',
    0, 2, 1, 5, null, null, 269, 'https://us.msi.com/Power-Supply/MAG-A550BN/Specification', 'A550BN');
  add('msi-mag-a650bn', msi, 'MAG BN', 'MAG A650BN', 650, '铜牌', 'ATX（细版本未公布）', '非模组',
    0, 2, 1, 5, null, null, 299, 'https://us.msi.com/Power-Supply/MAG-A650BN/Specification', 'A650BN');
  add('msi-mag-a650gl', msi, 'MAG GL', 'MAG A650GL（无16-pin）', 650, '金牌', 'ATX（细版本未公布）', '全模组',
    0, 4, 2, 6, null, null, 449, 'https://us.msi.com/Power-Supply/MAG-A650GL/Specification', 'A650GL，非 PCIE5 / II');
  add('msi-mag-a750gl-pcie5', msi, 'MAG GL', 'MAG A750GL PCIE5（ATX 3.1版）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 450, 2, 549, 'https://us.msi.com/Power-Supply/MAG-A750GL-PCIE5', '官网当前 ATX 3.1 版本；旧批次 ATX 3.0 不混用',
    { connector16Type: '12V-2x6', note: '随附16-pin线缆450W；购买时核对包装版本。' });
  add('msi-mag-a850gl-pcie5', msi, 'MAG GL', 'MAG A850GL PCIE5', 850, '金牌', 'ATX（按包装核对版本）', '全模组',
    1, 4, 2, 8, 600, null, 649, 'https://us.msi.com/Power-Supply/MAG-A850GL-PCIE5/Specification', 'PCIE5，非 PCIE5 II',
    { note: '规格页确认随附16-pin线缆600W；ATX细版本须核对实际包装。' });
  add('deepcool-pl550d-v2', dc, 'PL-D V2', 'PL550D V2', 550, '铜牌', 'ATX 3.1', '非模组',
    1, 3, 2, 6, 300, 2, 279, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PL550D-V2-ATX3.1-Direct-Power-Supply/2024/19090.shtml', 'V2 / ATX 3.1，非旧款 PL-D', { connector16Type: '12V-2x6' });
  add('deepcool-pl650d-v2', dc, 'PL-D V2', 'PL650D V2', 650, '铜牌', 'ATX 3.1', '非模组',
    1, 3, 2, 6, 300, 2, 329, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PL650D-V2-ATX3.1-Direct-Power-Supply/2024/19091.shtml', 'V2 / ATX 3.1，非旧款 PL-D', { connector16Type: '12V-2x6' });
  add('deepcool-pl750d-v2', dc, 'PL-D V2', 'PL750D V2', 750, '铜牌', 'ATX 3.1', '非模组',
    1, 3, 2, 8, 450, 2, 379, 'https://deepcool.com/products/PowerSupplyUnits/powersupplyunits/PL750D-V2-ATX3.1-Direct-Power-Supply/2024/19092.shtml', 'V2 / ATX 3.1，非旧款 PL-D', { connector16Type: '12V-2x6' });
  add('deepcool-pn650m', dc, 'PN-M', 'PN650M', 650, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 450, 3, 449, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN650M-ATX3.1-Modular-Power-Supply/2023/17878.shtml', 'R-PN650M-FC0B', { connector16Type: '12V-2x6' });
  add('deepcool-pn850m', dc, 'PN-M', 'PN850M', 850, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 600, 3, 599, 'https://deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN850M-ATX3.1-Modular-Power-Supply/2023/17874.shtml', 'R-PN850M-FC0B', { connector16Type: '12V-2x6' });
  add('deepcool-pn750m-white', dc, 'PN-M', 'PN750M WH（白色）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 600, 3, 549, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/2024/19529.shtml', 'PN750M WH，单独按白色版页面核对', { connector16Type: '12V-2x6' });
  add('coolermaster-mwe550-bronze-v3-230v', cm, 'MWE Bronze V3', 'MWE Bronze 550 V3 230V', 550, '铜牌', 'ATX 3.1', '非模组',
    0, 2, 2, 6, null, null, 269, 'https://www.coolermaster.com/en-in/products/mwe-bronze-550-v3-230v.html', 'MPE-5501-ACABW-3B', { inputVoltage: '200–240V', note: '230V版；无随附16-pin线缆。' });
  add('coolermaster-mwe650-bronze-v3-230v', cm, 'MWE Bronze V3', 'MWE Bronze 650 V3 230V', 650, '铜牌', 'ATX 3.1', '非模组',
    0, 4, 2, 6, null, null, 319, 'https://www.coolermaster.com/en-in/products/mwe-bronze-650-v3-230v.html', 'MPE-6501-ACABW-3B', { inputVoltage: '200–240V', note: '230V版；无随附16-pin线缆。' });
  add('coolermaster-mwe750-bronze-v3-230v', cm, 'MWE Bronze V3', 'MWE Bronze 750 V3 230V', 750, '铜牌', 'ATX 3.1', '非模组',
    0, 4, 2, 6, null, null, 369, 'https://www.coolermaster.com/en-au/products/mwe-bronze-750-v3-230v.html', 'MPE-7501-ACABW-3B', { inputVoltage: '200–240V', note: '230V版；无随附16-pin线缆。' });
  add('fsp-vita-gm650', '全汉 FSP', 'VITA GM', 'VITA GM 650W（非 GEN5）', 650, '金牌', 'ATX 3.1', '全模组',
    0, 4, 2, 8, null, 2, 399, 'https://www.fsplifestyle.com/en/product/VITAGM650W.html', 'VITA-650GM，非 GEN5');
  add('fsp-vita-gm650-gen5', '全汉 FSP', 'VITA GM', 'VITA GM 650W GEN5', 650, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 8, null, 2, 449, 'https://www.fsplifestyle.com/en/product/VITAGM650WGEN5.html', 'VITA-650GM GEN5',
    { connector16Type: '12V-2x6', note: '随附16-pin线缆数量已核；额定功率未确认，不进入16-pin显卡的自动推荐。' });
  add('fsp-vita-gm750', '全汉 FSP', 'VITA GM', 'VITA GM 750W', 750, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 8, null, 2, 499, 'https://www.fsplifestyle.com/en/product/VITAGM750W.html', 'VITA-750GM',
    { connector16Type: '12V-2x6', note: '16-pin额定功率未确认，不进入16-pin显卡的自动推荐。' });
  add('fsp-vita-gm850-white', '全汉 FSP', 'VITA GM', 'VITA GM 850W White', 850, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 8, null, null, 599, 'https://www.fsplifestyle.com/us/product/VITAGM850W_WHITE.html', 'VITA-850GM White Edition',
    { connector16Type: '12V-2x6', inputVoltage: '中国版200–240V；其他地区100–240V', note: '16-pin额定功率未确认，不进入16-pin显卡的自动推荐。' });
  var xpg = 'https://www.xpg.com/us/xpg/670?tab=spec';
  var xpgNote = { additionalSources: ['https://www.adata.com/upload/downloadfile/Datasheet_XPG_PYLON_PSU.pdf'], note: 'ATX 2.4（时序按2.52）；650/750W的第二个CPU接头为整8pin，非4+4。' };
  add('xpg-pylon450', '威刚 XPG', 'PYLON', 'PYLON 450', 450, '铜牌', 'ATX 2.4', '非模组', 0, 2, 1, 5, null, null, 239, xpg, 'PYLON / 2022后5年保修版本', xpgNote);
  add('xpg-pylon550', '威刚 XPG', 'PYLON', 'PYLON 550', 550, '铜牌', 'ATX 2.4', '非模组', 0, 2, 1, 5, null, null, 279, xpg, 'PYLON / 2022后5年保修版本', xpgNote);
  add('xpg-pylon650', '威刚 XPG', 'PYLON', 'PYLON 650', 650, '铜牌', 'ATX 2.4', '非模组', 0, 4, 2, 8, null, null, 329, xpg, 'PYLON / 2022后5年保修版本', xpgNote);
  add('xpg-pylon750', '威刚 XPG', 'PYLON', 'PYLON 750', 750, '铜牌', 'ATX 2.4', '非模组', 0, 4, 2, 8, null, null, 379, xpg, 'PYLON / 2022后5年保修版本', xpgNote);
  var core = 'https://seasonic.com/core-gc-atx-3-1/';
  add('seasonic-core-gc650-atx31', ss, 'CORE GC', 'CORE GC-650 ATX 3.1', 650, '金牌', 'ATX 3.1', '非模组', 0, 2, 2, null, null, 1, 399, core, 'ATX 3.1，非旧款 CORE GC', { note: '无随附16-pin；官网混合SATA/Molex总数未拆分，SATA数量暂不填。' });
  add('seasonic-core-gc750-atx31', ss, 'CORE GC', 'CORE GC-750 ATX 3.1', 750, '金牌', 'ATX 3.1', '非模组', 1, 2, 2, null, 450, 1, 449, core, 'ATX 3.1，非旧款 CORE GC', { connector16Type: '12V-2x6', note: '官网混合SATA/Molex总数未拆分，SATA数量暂不填。' });
  add('seasonic-core-gc850-atx31', ss, 'CORE GC', 'CORE GC-850 ATX 3.1', 850, '金牌', 'ATX 3.1', '非模组', 1, 3, 2, null, 600, 2, 499, core, 'ATX 3.1，非旧款 CORE GC', { connector16Type: '12V-2x6', note: '官网混合SATA/Molex总数未拆分，SATA数量暂不填。' });
  var focus = 'https://seasonic.com/wp-content/uploads/2024/07/ATX3.1-FOCUS-GX.pdf';
  add('seasonic-focus-gx750', ss, 'FOCUS GX', 'FOCUS GX-750 ATX 3.1（2024）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 8, null, 2, 749, focus, '2024 / v4，非 v5', { connector16Type: '12V-2x6', rail12vWatts: 744 });
  add('seasonic-focus-gx850', ss, 'FOCUS GX', 'FOCUS GX-850 ATX 3.1（2024）', 850, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, null, 3, 899, focus, '2024 / v4，非 v5', { connector16Type: '12V-2x6', rail12vWatts: 840 });
  add('seasonic-focus-gx1000', ss, 'FOCUS GX', 'FOCUS GX-1000 ATX 3.1（2024）', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, null, 3, 1099, focus, '2024 / v4，非 v5', { connector16Type: '12V-2x6', rail12vWatts: 996 });
  var prime = 'https://seasonic.com/wp-content/uploads/2025/03/Prime-TX-ATX-3.0-2024-v2.pdf';
  add('seasonic-prime-tx1300', ss, 'PRIME TX', 'PRIME TX-1300 ATX 3.1', 1300, '钛金', 'ATX 3.1', '全模组',
    1, 6, 3, 18, null, 6, 3299, prime, '2025规格表 / ATX 3.1', { connector16Type: '12V-2x6' });
  add('seasonic-prime-tx1600', ss, 'PRIME TX', 'PRIME TX-1600 ATX 3.1', 1600, '钛金', 'ATX 3.1', '全模组',
    2, 6, 3, 18, null, 6, 5299, prime, '2025规格表 / ATX 3.1', { connector16Type: '12V-2x6' });
  add('seasonic-prime-px1600', ss, 'PRIME PX', 'PRIME PX-1600 ATX 3.1', 1600, '铂金', 'ATX 3.1', '全模组',
    2, 6, 3, 18, null, 6, 4299, 'https://seasonic.com/atx3-1-prime-px/', 'ATX 3.1', { connector16Type: '12V-2x6' });
  // Manufacturer's cable guide explicitly rates the native PRIME / FOCUS
  // 16-pin cables at 600 W. Do not apply this to CORE GC (450 W at 750 W).
  rows.filter(function (p) { return p.brand === ss && /^(PRIME|FOCUS)/.test(p.series); }).forEach(function (p) {
    p.connector16Watts = Array.from({ length: p.conn12v2x6 }, function () { return 600; });
    p.additionalSources = ['https://knowledge.seasonic.com/article/72-psu-recommendations-for-nvidia-rtx-4000-cards'];
  });
  add('seasonic-focus-gx650', ss, 'FOCUS GX', 'FOCUS GX-650（旧版，无16-pin）', 650, '金牌', 'ATX 2.x（细版本未标）', '全模组',
    0, 4, 2, 10, null, 2, 599, 'https://seasonic.com/wp-content/uploads/2024/04/FOCUS-GX-FX.pdf', '旧版 FOCUS GX / FX；非ATX 3.1', { rail12vWatts: 648 });
  add('seasonic-sfx-750', ss, 'SGX', 'FOCUS SGX-750（2021 / SFX）', 750, '金牌', 'ATX 2.x（细版本未标）', '全模组',
    0, 4, 2, 6, null, 3, 1199, 'https://seasonic.com/focus-sgx-2021/', '2021，非旧SGX SFX-L', { formFactor: 'SFX', rail12vWatts: 744 });
  add('deepcool-pq1000m', dc, 'PQ', 'PQ1000M（ATX 2.4，无16-pin）', 1000, '金牌', 'ATX 2.4', '全模组',
    0, 6, 2, 10, null, 3, 899, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PQ1000M-80-PLUS-Gold-Modular-Power-Supply/2021/14033.shtml', 'R-PQA00M-FA0B');
  add('corsair-sf1000', '海盗船 Corsair', 'SF', 'SF1000 Platinum（2024 / SFX）', 1000, '铂金', 'ATX 3.1', '全模组',
    1, 4, 2, 8, 600, 4, 1599, 'https://www.corsair.com/us/en/p/psu/cp-9020257-na/sf-series-sf1000-fully-modular-80-plus-platinum-sfx-power-supply-cp-9020257-na', 'CP-9020257 / 2024',
    { formFactor: 'SFX', connector16Type: 'Type-5直连16-pin', additionalSources: ['https://help.corsair.com/hc/en-us/articles/45351527323793-CORSAIR-Spare-Parts-List'], note: '标准SFX；请勿与SF-L系列混用规格。' });
  add('asus-rog-thor-1200p2', '华硕 ASUS', 'ROG THOR', 'ROG THOR 1200P2 GAMING', 1200, '铂金', 'ATX（官网未标3.x）', '全模组',
    1, 8, 2, 12, null, null, 2999, 'https://rog.asus.com/br/power-supply-units/rog-thor/rog-thor-1200p2-gaming-model/spec/', '1200P2，非1600T / THOR III',
    { connector16Type: '随附16-pin直连线', note: '铂金认证；显卡侧16-pin线缆不代表PSU有原生16-pin插座，也不代表ATX 3.1。' });
  add('msi-meg-ai1300p', msi, 'MEG', 'MEG Ai1300P PCIE5（ATX 3.0版）', 1300, '铂金', 'ATX 3.0', '全模组',
    1, 8, 2, 16, 600, null, 2799, 'https://us.msi.com/Power-Supply/MEG-Ai1300P-PCIE5/Specification', 'PCIE5 / ATX 3.0资料版本，非PCIE5 II', { connector16Type: '12VHPWR', additionalSources: ['https://storage-asset.msi.com/datasheet/power-supply/ca/MEG-Ai1300P-PCIE5.pdf'], note: '按ATX 3.0版PDF记录；不同地区官网有3.1文案，购买时核对包装批次。' });
  add('msi-meg-ai1000p', msi, 'MEG', 'MEG Ai1000P PCIE5（ATX 3.0版）', 1000, '铂金', 'ATX 3.0', '全模组',
    1, 8, 2, 12, 600, null, 1999, 'https://us.msi.com/Power-Supply/MEG-Ai1000P-PCIE5/Specification', 'PCIE5 / ATX 3.0资料版本，非PCIE5 II', { connector16Type: '12VHPWR', additionalSources: ['https://storage-asset.msi.com/datasheet/power-supply/ca/MEG-Ai1000P-PCIE5.pdf'], note: '按ATX 3.0版PDF记录；不同地区官网有3.1文案，购买时核对包装批次。' });

  // Date belongs to the individual row: expanding the catalog is not a re-audit
  // of every existing PSU. Keep historical IDs and their evidence dates intact.
  var latestCheckedAt = '2026-11-14';
  function addChecked() {
    add.apply(null, arguments);
    var p = rows[rows.length - 1];
    p.checkedAt = latestCheckedAt;
    p.note = (p.note ? p.note + ' ' : '') + '本轮未采集参考价，价格未知。';
  }
  addChecked('msi-mpg-a750g-pcie5', msi, 'MPG G', 'MPG A750G PCIE5（ATX 3.0版）', 750, '金牌', 'ATX 3.0', '全模组',
    1, 6, 2, 8, 450, null, 0, 'https://www.msi.com/Power-Supply/MPG-A750G-PCIE5/Specification', 'PCIE5 / ATX 3.0，非无PCIE5后缀旧款',
    { connector16Type: '12VHPWR', additionalSources: ['https://www.msi.com/Power-Supply/MPG-A750G-PCIE5'], note: '16-pin随附线额定450W，不按电源750W推定600W；6+2接头数按厂家随附线缆总数，含替代接法，不代表可与16-pin同时全部使用。' });
  addChecked('msi-mpg-a850g-pcie5', msi, 'MPG G', 'MPG A850G PCIE5（ATX 3.0版）', 850, '金牌', 'ATX 3.0', '全模组',
    1, 6, 2, 8, 600, null, 0, 'https://www.msi.com/Power-Supply/MPG-A850G-PCIE5/Specification', 'PCIE5 / ATX 3.0资料版本',
    { connector16Type: '12VHPWR', additionalSources: ['https://storage-asset.msi.com/datasheet/power-supply/in/MPG-A850G-PCIE5.pdf'], note: '按ATX 3.0资料记录，购买时核对包装；6+2接头数含替代接法，不代表可与16-pin同时全部使用。' });
  addChecked('msi-mpg-a1000g', msi, 'MPG G', 'MPG A1000G PCIE5（ATX 3.0版）', 1000, '金牌', 'ATX 3.0', '全模组',
    1, 6, 2, 12, 600, null, 0, 'https://www.msi.com/Power-Supply/MPG-A1000G-PCIE5/Specification', 'PCIE5 / ATX 3.0，保留原ID；非无PCIE5后缀旧款',
    { connector16Type: '12VHPWR', additionalSources: ['https://www.msi.com/Power-Supply/MPG-A1000G-PCIE5/Overview'], note: '旧待核ID补齐官方规格；6+2接头数含替代接法，不代表可与16-pin同时全部使用。' });
  addChecked('msi-mag-a1000gl', msi, 'MAG GL', 'MAG A1000GL PCIE5（ATX 3.1版）', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 12, 600, null, 0, 'https://www.msi.com/Power-Supply/MAG-A1000GL-PCIE5/Specification', '官网当前PCIE5 / ATX 3.1；保留原ID，非II版',
    { connector16Type: '12V-2x6', additionalSources: ['https://www.msi.com/Power-Supply/MAG-A1000GL-PCIE5'], note: '旧待核ID补齐官方规格；按官网当前版本记录，购买时核对包装。' });
  addChecked('msi-mag-a1250gl-pcie5', msi, 'MAG GL', 'MAG A1250GL PCIE5', 1250, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 12, 600, null, 0, 'https://www.msi.com/Power-Supply/MAG-A1250GL-PCIE5/Specification', 'MAG A1250GL PCIE5 / ATX 3.1',
    { connector16Type: '12V-2x6', additionalSources: ['https://www.msi.com/Power-Supply/MAG-A1250GL-PCIE5'], note: '单个16-pin接头，不能作为双16-pin显卡的原生双线方案。' });
  addChecked('deepcool-pn750m', dc, 'PN-M', 'PN750M（黑色）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 450, 3, 0, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN750M-ATX3.1-Modular-Power-Supply/2023/17877.shtml', 'R-PN750M-FC0B，非WH版',
    { connector16Type: '12V-2x6', note: '黑色版官网标称16-pin线缆450W，不混用本库白色WH版的600W资料。' });
  addChecked('deepcool-pn1000m', dc, 'PN-M', 'PN1000M', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 600, 3, 0, 'https://deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN1000M-ATX3.1-Modular-Power-Supply/2024/18962.shtml', 'R-PNA00M-FC0B', { connector16Type: '12V-2x6' });
  addChecked('deepcool-pn1200m', dc, 'PN-M', 'PN1200M', 1200, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 600, 3, 0, 'https://deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN1200M-ATX3.1-Modular-Power-Supply/2024/18963.shtml', 'R-PNC00M-FC0B', { connector16Type: '12V-2x6' });
  addChecked('deepcool-pq650m', dc, 'PQ', 'PQ650M（ATX 2.4，无16-pin）', 650, '金牌', 'ATX 2.4', '全模组',
    0, 3, 2, 8, null, 3, 0, 'https://cn.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PQ650M-80-PLUS-Gold-Modular-Power-Supply/2021/14042.shtml', 'R-PQ650M-FA0B，按当前产品页随附线缆');
  addChecked('deepcool-pq750m', dc, 'PQ', 'PQ750M（ATX 2.4，无16-pin）', 750, '金牌', 'ATX 2.4', '全模组',
    0, 3, 2, 8, null, 3, 0, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PQ750M-80-PLUS-Gold-Modular-Power-Supply/2021/14031.shtml', 'R-PQ750M-FA0B，按当前产品页随附线缆');
  addChecked('deepcool-pq850m', dc, 'PQ', 'PQ850M（ATX 2.4，无16-pin）', 850, '金牌', 'ATX 2.4', '全模组',
    0, 3, 2, 10, null, 3, 0, 'https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PQ850M-80-PLUS-Gold-Modular-Power-Supply/2021/14032.shtml', 'R-PQ850M-FA0B，按当前产品页随附线缆');
  var corsair = '海盗船 Corsair';
  var sfGuide = 'https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/sf750sf850sf1000-platinum-atx-31-everything-you-need-to-know/';
  addChecked('corsair-sf750-2024', corsair, 'SF', 'SF750 Platinum（2024 / SFX）', 750, '铂金', 'ATX 3.1', '全模组',
    1, 2, 2, 8, null, 2, 0, sfGuide, '2024 / CP-9020284，非2018/2019款',
    { formFactor: 'SFX', connector16Type: 'Type-5直连16-pin', note: '仅两只随附6+2接头；16-pin线缆额定功率未在本轮来源中确认，不参与16-pin显卡自动推荐。' });
  addChecked('corsair-sf850-2024', corsair, 'SF', 'SF850 Platinum（2024 / SFX）', 850, '铂金', 'ATX 3.1', '全模组',
    1, 3, 2, 8, null, 3, 0, sfGuide, '2024 / SF850，非SF850L',
    { formFactor: 'SFX', connector16Type: 'Type-5直连16-pin', note: '三只随附6+2接头；16-pin线缆额定功率未在本轮来源中确认，不参与16-pin显卡自动推荐。' });
  var rmeGuide = 'https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/';
  var rmeNote = '仅计普通8pin输出的随附PCIe线；另附16pin转双8pin线与直连16pin共用电源侧插座，不叠加接头数。';
  addChecked('corsair-rm650e-2025', corsair, 'RMe 2025', 'RM650e（2025）', 650, '金牌', 'ATX 3.1', '全模组',
    1, 1, 2, 6, null, 1, 0, rmeGuide, '2025 / CP-9020302',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', note: rmeNote + ' 16-pin额定功率未确认，不参与16-pin显卡自动推荐；双EPS为同一线束串接。' });
  addChecked('corsair-rm750e-2025', corsair, 'RMe 2025', 'RM750e（2025）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 6, 600, 2, 0, 'https://www.corsair.com/us/en/p/psu/cp-9020295-na/rme-series-rm750e-fully-modular-low-noise-atx-power-supply-cp-9020295-na', '2025 / CP-9020295，非2022/2023款',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', additionalSources: [rmeGuide], note: rmeNote });
  addChecked('corsair-rm850e-2025', corsair, 'RMe 2025', 'RM850e（2025）', 850, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 6, 600, 2, 0, 'https://www.corsair.com/us/en/p/psu/cp-9020296-na/rme-series-rm850e-fully-modular-low-noise-atx-power-supply-cp-9020296-na', '2025 / CP-9020296，非2022/2023款',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', additionalSources: [rmeGuide], note: rmeNote });
  addChecked('corsair-rm1000e-2025', corsair, 'RMe 2025', 'RM1000e（2025）', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 6, 600, 2, 0, 'https://www.corsair.com/us/en/p/psu/cp-9020297-na/rme-series-rm1000e-fully-modular-low-noise-atx-power-supply-cp-9020297-na', '2025 / CP-9020297，旧未分年份ID另留待核',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', additionalSources: [rmeGuide], inputVoltage: '中国/韩国版200–240V；其他地区100–240V', note: rmeNote });
  addChecked('asus-prime-750g-atx31', '华硕 ASUS', 'PRIME', 'PRIME-750G（ATX 3.1版）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 5, null, 1, 0, 'https://www.asus.com/ie/motherboards-components/power-supply-units/prime/prime-750g/techspec/', 'PRIME-750G / 当前ATX 3.1规格页',
    { connector16Type: '12V-2x6', rail12vWatts: 744, additionalSources: ['https://www.asus.com/motherboards-components/power-supply-units/prime/prime-750g/'], note: 'CPU双接头为同一线束；16-pin额定功率未确认，不进入16-pin显卡自动推荐。' });
  addChecked('asus-prime-850g-atx31', '华硕 ASUS', 'PRIME', 'PRIME-850G（ATX 3.1版）', 850, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 5, 600, 2, 0, 'https://www.asus.com/motherboards-components/power-supply-units/prime/prime-850g/techspec/', 'PRIME-850G / 当前ATX 3.1规格页',
    { connector16Type: '12V-2x6', rail12vWatts: 846, additionalSources: ['https://www.asus.com/motherboards-components/power-supply-units/prime/prime-850g/'], note: 'CPU双接头为同一线束；850G产品介绍页明确随附16-pin线支持600W，不外推到750G。' });

  var decCheckedAt = '2026-12-19';
  function addDec() {
    add.apply(null, arguments);
    var p = rows[rows.length - 1];
    p.checkedAt = decCheckedAt;
    p.note = (p.note ? p.note + ' ' : '') + '本轮未采集参考价，价格未知。';
  }
  // 6 款旧待核 ID 补录转正
  addDec('seasonic-vertex-gx1200', ss, 'VERTEX GX', 'VERTEX GX-1200（ATX 3.1/3.0）', 1200, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 18, 600, 3, 0, 'https://seasonic.com/vertex-series/', 'VERTEX GX-1200，保留原ID',
    { connector16Type: '12V-2x6', rail12vWatts: 1200, note: '旧待核ID补齐官方规格；现售批次为ATX 3.1 / 12V-2x6，早期批次为ATX 3.0，购买时核对包装。' });
  addDec('asus-tuf-1000g', '华硕 ASUS', 'TUF GAMING', 'TUF GAMING 1000W Gold', 1000, '金牌', 'ATX 3.0', '全模组',
    1, 4, 2, 5, 600, null, 0, 'https://www.asus.com/power-supply-units/tuf-gaming/', 'TUF-GAMING-1000G，保留原ID',
    { connector16Type: '12VHPWR', note: '旧待核ID补齐官方规格；支持600W 16-pin供电，部分新批次升级ATX 3.1。' });
  addDec('asus-tuf-1200g', '华硕 ASUS', 'TUF GAMING', 'TUF GAMING 1200W Gold', 1200, '金牌', 'ATX 3.0', '全模组',
    2, 3, 2, 5, [600, 600], null, 0, 'https://www.asus.com/power-supply-units/tuf-gaming/', 'TUF-GAMING-1200G，保留原ID',
    { connector16Type: '12VHPWR', note: '旧待核ID补齐官方规格；官网规格配备双16-pin线缆（2×600W）。' });
  addDec('asus-rog-strix-1000', '华硕 ASUS', 'ROG STRIX', 'ROG STRIX 1000W Gold Aura Edition', 1000, '金牌', 'ATX 3.0', '全模组',
    1, 4, 2, 5, 600, null, 0, 'https://rog.asus.com/power-supply-units/rog-strix/', 'ROG-STRIX-1000G-AURA-GAMING，保留原ID',
    { connector16Type: '12VHPWR', note: '旧待核ID补齐官方规格；PCIe 8pin总数含随附16-pin转双8pin线，不代表可与16-pin同时满用。' });
  addDec('deepcool-px1200g', dc, 'PX-G', 'PX1200G', 1200, '金牌', 'ATX 3.0', '全模组',
    1, 3, 2, 8, 600, 3, 0, 'https://www.deepcool.com/products/PowerSupplyUnits/power-supply-units/PX1200G-ATX3.0-1200W-Power-Supply/2023/17111.shtml', 'R-PXC00G-FC0B，保留原ID',
    { connector16Type: '12VHPWR', note: '旧待核ID补齐官方规格；新批次陆续升级ATX 3.1 / 12V-2x6，按包装核对。' });
  addDec('fsp-hydro-ptm-x-1000', '全汉 FSP', 'HYDRO PTM X PRO', 'HYDRO PTM X PRO 1000W（ATX 3.0）', 1000, '铂金', 'ATX 3.0', '全模组',
    1, 3, 2, 8, 600, null, 0, 'https://www.fsplifestyle.com/en/product/HYDROPTMXPRO1000W_GEN5.html', 'HPT3-1000M, Gen5，保留原ID',
    { connector16Type: '12VHPWR', note: '旧待核ID补齐官方规格；130mm短机身，PCIe 6+2按保守3头计（部分批次含4头）。' });
  // 12 款全新热门电源
  addDec('corsair-rm750x-2024', corsair, 'RMx 2024', 'RM750x（2024 / ATX 3.1）', 750, '金牌', 'ATX 3.1', '全模组',
    1, 2, 2, 8, 600, 2, 0, 'https://www.corsair.com/us/en/p/psu/cp-9020270-na/rm750x-fully-modular-power-supply', '2024 / CP-9020270',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', rail12vWatts: 750, note: '2024改款自带原生12V-2x6(600W)与手动风扇旋钮，勿与2021旧款混用。' });
  addDec('corsair-rm850x-2024', corsair, 'RMx 2024', 'RM850x（2024 / ATX 3.1）', 850, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 8, 600, 3, 0, 'https://www.corsair.com/c/psu-rmx-series', '2024 / CP-9020271',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', rail12vWatts: 849.6, note: '2024改款自带原生12V-2x6(600W)与3根独立PCIe线，勿与2021旧款混用。' });
  addDec('corsair-rm1000x-2024', corsair, 'RMx 2024', 'RM1000x（2024 / ATX 3.1）', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 4, 2, 12, 600, 4, 0, 'https://www.corsair.com/c/psu-rmx-series', '2024 / CP-9020272',
    { efficiency: 'Cybenetics 金牌', connector16Type: '12V-2x6', rail12vWatts: 1000, note: '2024改款自带原生12V-2x6(600W)与4根独立PCIe线，勿与2021旧款混用。' });
  addDec('seasonic-vertex-gx850', ss, 'VERTEX GX', 'VERTEX GX-850（ATX 3.1）', 850, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, null, 600, 3, 0, 'https://seasonic.com/vertex-series/', 'VERTEX GX-850 / ATX 3.1',
    { connector16Type: '12V-2x6', rail12vWatts: 840, note: 'SATA随附总数未单独核实拆表，暂留未知；标配600W 12V-2x6线缆。' });
  addDec('seasonic-vertex-gx1000', ss, 'VERTEX GX', 'VERTEX GX-1000（ATX 3.1）', 1000, '金牌', 'ATX 3.1', '全模组',
    1, 3, 2, 18, 600, 3, 0, 'https://seasonic.com/vertex-series/', 'VERTEX GX-1000 / ATX 3.1',
    { connector16Type: '12V-2x6', rail12vWatts: 996, note: '现售批次为ATX 3.1 / 12V-2x6，18个SATA含2个SATA 3.3接口。' });
  addDec('seasonic-vertex-px1200', ss, 'VERTEX PX', 'VERTEX PX-1200（ATX 3.1）', 1200, '铂金', 'ATX 3.1', '全模组',
    1, 3, 2, 18, 600, 3, 0, 'https://seasonic.com/vertex-series/', 'VERTEX PX-1200 / ATX 3.1',
    { connector16Type: '12V-2x6', rail12vWatts: 1200, note: '80 PLUS 铂金，现售批次为ATX 3.1 / 12V-2x6。' });
  addDec('asus-rog-loki-850p', '华硕 ASUS', 'ROG LOKI', 'ROG LOKI 850W Platinum (SFX-L)', 850, '铂金', 'ATX 3.0', '全模组',
    1, 3, 2, 6, 600, null, 0, 'https://rog.asus.com/power-supply-units/rog-loki/', 'ROG-LOKI-850P-SFX-L-GAMING',
    { formFactor: 'SFX-L', connector16Type: '12VHPWR', note: 'SFX-L规格（长125mm），装入纯SFX小机箱前请核对电源限长；随附600W 16-pin线缆。' });
  addDec('asus-rog-loki-1000p', '华硕 ASUS', 'ROG LOKI', 'ROG LOKI 1000W Platinum (SFX-L)', 1000, '铂金', 'ATX 3.0', '全模组',
    1, 3, 2, 6, 600, null, 0, 'https://rog.asus.com/power-supply-units/rog-loki/', 'ROG-LOKI-1000P-SFX-L-GAMING',
    { formFactor: 'SFX-L', connector16Type: '12VHPWR', note: 'SFX-L规格（长125mm），装入纯SFX小机箱前请核对电源限长；随附600W 16-pin线缆。' });
  addDec('bequiet-sp12-850', '德商德静界 be quiet!', 'Straight Power 12', 'Straight Power 12 850W', 850, '铂金', 'ATX 3.0', '全模组',
    1, 4, 2, 9, 600, 2, 0, 'https://www.bequiet.com/en/powersupply/4106', 'BN337 / ATX 3.0',
    { connector16Type: '12VHPWR', rail12vWatts: 849.6, note: '160mm机身，单12VHPWR(600W)；SATA数量按标准包装计。' });
  addDec('bequiet-sp12-1000', '德商德静界 be quiet!', 'Straight Power 12', 'Straight Power 12 1000W', 1000, '铂金', 'ATX 3.0', '全模组',
    1, 4, 2, 11, 600, 2, 0, 'https://www.bequiet.com/en/powersupply/4106', 'BN338 / ATX 3.0',
    { connector16Type: '12VHPWR', rail12vWatts: 999.6, note: '160mm机身，单12VHPWR(600W)；SATA数量按标准包装计。' });
  addDec('bequiet-sp12-1200', '德商德静界 be quiet!', 'Straight Power 12', 'Straight Power 12 1200W', 1200, '铂金', 'ATX 3.0', '全模组',
    2, 4, 2, 11, [600, 600], 2, 0, 'https://www.bequiet.com/en/powersupply/4106', 'BN339 / ATX 3.0',
    { connector16Type: '12VHPWR', rail12vWatts: 1200, note: '180mm机身，原生双12VHPWR(2×600W)，适合双16-pin旗舰卡。' });
  addDec('fsp-hydro-ti-pro-1000', '全汉 FSP', 'Hydro Ti PRO', 'Hydro Ti PRO 1000W（钛金）', 1000, '钛金', 'ATX 3.0', '全模组',
    1, 5, 2, 8, 600, null, 0, 'https://www.fsplifestyle.com/en/product/HydroTiPRO1000W.html', 'HTI-1000M, Gen5',
    { connector16Type: '12VHPWR', note: '80 PLUS 钛金，150mm短机身；后续批次升级ATX 3.1 / 12V-2x6，按包装核对。' });

  root.HWDB_PSU_AUDIT = {
    checkedAt: decCheckedAt,
    apply: function (legacy, sources) {
      var audited = {};
      rows.forEach(function (p) {
        p.source = 'psu:' + p.id;
        sources[p.source] = { label: p.brand + ' — ' + p.model + ' 厂家规格（' + p.checkedAt + '核对）', url: p.sourceUrl };
        audited[p.id] = p;
      });
      var result = legacy.map(function (p) {
        if (audited[p.id]) { var updated = audited[p.id]; delete audited[p.id]; return updated; }
        // Preserve IDs for saved plans, but do not present unverified legacy
        // specifications as facts or use them to certify reuse/recommendations.
        return Object.assign({}, p, { verified: false, confidence: 'estimate', source: null,
          atx: '待核实', efficiency: '认证待核实', modular: '待核实', formFactor: null,
          conn12v2x6: null, pcie8pin: null, eps8pin: null, sata: null,
          connector16Watts: null, pcie8pinCables: null, priceKind: 'budget-estimate',
          note: '具体版本与厂家规格待核实；保留旧方案引用，不进入自动推荐，不能确认可复用。' });
      });
      Object.keys(audited).forEach(function (id) { result.push(audited[id]); });
      return result;
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
