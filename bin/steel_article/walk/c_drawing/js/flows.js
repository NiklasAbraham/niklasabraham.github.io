/* One flow at a time across the whole works. Routes follow the pipes, belts and rails that are drawn. */
(function () {
'use strict';
const W = window.WORKS, F = (k, p, l, w, c, v) => W.flows.push({ k, p, l, w, c, v });
const RD = '#9c4a2f', HOT = '#e06a17';
/* iron */
F('iron', [[305, 90], [305, -300], [699, -300], [699, -60], [760, -32], [1000, -32]], [500, -330, 'Ore from the ship'], 7, RD);
F('iron', [[1545, -82], [1830, -126], [1900, -58], [2110, -30], [2700, -30], [2727, -150], [2790, -270], [4560, -296], [4800, -380], [4810, -250], [4870, -200], [5560, -200], [5615, -130], [5650, -74], [5930, -74]], [5230, -230, 'Sinter'], 7, RD);
F('iron', [[5930, -74], [6300, -150], [6700, -250], [6950, -200], [7000, -90], [7100, -30], [7120, 150], [7706, -664], [7800, -600], [7800, -90], [7946, -84], [8200, -84], [8277, -40]], [7480, -470, 'Sinter and ore up the skip bridge'], 7, RD);
F('iron', [[8277, -40], [8500, -30], [10520, -30], [10700, -262], [10960, -262], [11040, -170], [11100, -60]], [9500, -60, 'Hot metal by rail'], 9, HOT);
F('iron', [[10560, -66], [10700, -150], [10960, -226], [11030, -180]], [10640, -130, 'Scrap'], 5, '#7a8696');
F('iron', [[11100, -50], [11500, -262], [11880, -60], [12190, -72], [12746, -262], [12894, -242], [12910, -140], [12914, -90], [12950, -46], [13022, -16], [13640, -16], [14400, -16]], [12200, -330, 'Liquid steel'], 9, HOT);
F('iron', [[14400, -16], [17630, -16], [17684, 32], [17990, -16], [18900, -12], [19280, -28]], [15500, -70, 'Slab, bar, strip'], 7, HOT);
/* coal and coke */
F('coal', [[2300, -60], [2690, -34], [2727, -150], [2740, -150], [3490, -440], [3524, -300], [3524, -190], [3222, -205], [3222, -110]], [3000, -330, 'Coal to the ovens'], 7);
F('coal', [[3222, -110], [3414, -40], [3700, -30], [4284, -30], [4440, -34], [4640, -14], [4660, -20], [5600, -20], [6300, -120], [6720, -255], [6950, -190], [7000, -90], [7100, -30], [7120, 150], [7706, -664], [7800, -560], [7800, -160]], [4900, -52, 'Coke to the blast furnace'], 7);
F('coal', [[4640, -14], [4660, -318], [4780, -318], [4790, -250]], [4700, -350, 'Coke dust into the sinter mix'], 4);
F('coal', [[2500, -40], [2560, 40], [2960, 100], [7600, 100], [7650, -60], [7730, -141]], [6200, 128, 'Coal dust blown in at the nozzles'], 4);
F('coal', [[7850, -160], [7870, -430], [7888, -830], [7812, -936], [7850, -936], [8486, -430]], [8200, -700, 'Carbon leaves in the gas, as CO and CO₂'], 5, '#4b566a');
/* gases */
const CO = '#8a6d1d', BG = '#138374', OX = '#0b4fc0', CV = '#7a4a9e';
F('gas', [[3086, -188], [3090, -240], [3600, -240], [3620, -218], [4190, -218], [4200, -250], [4604, -250], [4610, -300], [6340, -300], [6340, -108], [6700, -108]], [4060, -262, 'Coke-oven gas: hydrogen and methane'], 6, CO);
F('gas', [[4870, -300], [4880, -270], [4934, -264], [4934, -230]], [5030, -334, 'lights the sinter bed'], 4, CO);
F('gas', [[6340, -300], [14080, -300], [14110, -200], [14180, -126], [14370, -126]], [12900, -334, 'Coke-oven gas to the reheating furnaces'], 5, CO);
F('gas', [[7888, -500], [7888, -830], [7812, -936], [7850, -936], [8486, -430], [8500, -330], [8590, -300], [8590, -372], [8690, -406], [8710, -300], [8752, -170], [8800, -170], [8800, -250], [9450, -250]], [8320, -640, 'Blast-furnace gas: a quarter of it still burns'], 8, BG);
F('gas', [[8800, -250], [8800, 72], [6340, 72], [6340, -72], [6420, -60]], [7300, 60, 'Furnace gas heats the stoves'], 6, BG);
F('gas', [[9610, -300], [9440, -190], [9330, -90]], [9540, -340, 'and drives the power plant'], 6, BG);
F('gas', [[10147, -200], [10147, -40], [10256, -14], [10352, -8], [10420, 30], [10470, 85], [10950, 85], [10968, -560], [11054, -560], [11060, -160]], [10600, 62, 'Oxygen above 99 %'], 6, OX);
F('gas', [[11060, -200], [11060, -262], [11178, -418], [11178, -664], [11210, -696], [11246, -696], [11274, -664], [11274, -420], [11712, -420], [11712, -474], [10440, -474], [10440, -362], [9768, -362]], [10700, -500, 'Converter gas: mostly carbon monoxide'], 6, CV);
F('gas', [[9000, -84], [8950, -20], [8860, -20], [8840, 90], [6480, 90], [6420, -40]], [7900, 112, 'Cold blast'], 7, OX);
F('gas', [[6890, -140], [7654, -140], [7662, -186], [7686, -160], [7740, -141], [7790, -200], [7800, -420]], [7280, -176, 'Hot blast'], 8, '#c9581e');
/* heat and steam */
const ST = '#8a5cb0', HT = '#c9861e';
F('heat', [[6700, -300], [6700, -140], [7654, -140], [7672, -186], [7740, -141]], [7100, -176, 'Hot blast, up to 1,350 °C'], 9, '#d4571a');
F('heat', [[8277, -40], [10520, -30], [10700, -262], [11040, -170]], [9700, -62, 'Heat carried in the liquid iron'], 8, HT);
F('heat', [[3222, -110], [3222, -44], [3120, -44], [3120, -100]], [3222, -14, 'Waste heat warms the next oven\'s air'], 6, HT);
F('heat', [[4284, -60], [4284, -520]], [4284, -400, 'Heat lost as steam when coke is quenched'], 7, HT);
F('heat', [[5760, -80], [5760, -300], [5100, -300], [4990, -270], [4960, -240]], [5500, -324, 'Warm cooler air goes back to the hood'], 6, HT);
F('heat', [[11060, -200], [11060, -262], [11178, -418], [11178, -664], [11230, -726]], [11330, -560, 'Converter flue boils water'], 8, HT);
F('heat', [[11180, -726], [10468, -726], [10468, -318], [9340, -318], [9240, -100]], [10000, -342, 'Steam to the power plant'], 6, ST);
F('heat', [[11230, -738], [11700, -738], [11700, -460], [12368, -460], [12368, -300], [12330, -260]], [12060, -480, 'Steam makes the vacuum'], 5, ST);
F('heat', [[9200, -60], [9240, 78], [16270, 78], [16270, -40]], [13900, 78, 'Electricity to the mill, tens of megawatts'], 5, '#c9a21e');
F('heat', [[14270, -40], [14270, -180], [14700, -180], [14695, -740]], [14600, -330, 'Furnace flue, after warming its own air'], 6, HT);
F('heat', [[16300, -20], [16700, -30], [16700, -230]], [16700, -260, 'The strip gives its heat to the water'], 6, HT);
/* water */
const WR = '#5a7f9c';
F('water', [[9880, -10], [9900, 97], [7700, 97], [7700, -120], [7716, -240], [7740, -400]], [8700, 124, 'Cooling water for the furnace wall'], 6);
F('water', [[7740, -400], [7650, -400], [7650, 118], [9820, 118], [9850, -90]], null, 4, WR);
F('water', [[10010, -10], [10040, 97], [12868, 97], [12868, -20], [12900, -60], [12960, -20], [13128, -20]], [11900, 124, 'Caster sprays'], 6);
F('water', [[12868, 97], [14876, 97], [14876, -56], [14820, -56], [14820, -24]], [14600, 124, 'Descaling jets'], 5);
F('water', [[14876, 97], [16600, 97], [16620, -80], [17540, -80], [17540, -20]], [17000, -112, 'Curtains over the run-out table'], 8);
F('water', [[17540, 0], [17240, 8], [16930, 14], [16930, 200], [17110, 200], [17110, 130], [10080, 140], [10066, -96]], [15900, 146, 'Back through the scale pit to the cooling towers'], 6, WR);
F('water', [[9880, -170], [9950, -420]], [9960, -330, 'A small part leaves as vapour'], 5, WR);
F('water', [[540, 24], [700, 45], [4190, 45], [4190, -116], [4284, -116], [4284, -40]], [2000, 45, 'Quenching water'], 5);
F('water', [[4190, 45], [8620, 45], [8640, -300], [8700, -300], [8710, -100]], [6100, 45, 'Gas washing'], 5);
W.flowText = {
  iron: { n: 'Iron', p: 'Follow the iron: as red ore from the ship, as sinter up to the furnace, as liquid metal by rail to the converter, where scrap joins it, and as slab and strip to the coil. About a third of the ore\'s weight is oxygen, and it leaves with the gas.' },
  coal: { n: 'Coal and coke', p: 'Coal arrives next to the ore, is baked to coke and goes to the top of the blast furnace. Coke dust burns in the sinter bed, and ground coal is blown in at the nozzles to save coke. Nearly all of this carbon ends as carbon dioxide.' },
  gas: { n: 'Gases', p: 'The units feed each other with gas. Coke-oven gas and furnace gas heat the stoves, the sinter bed and the reheating furnaces, converter gas is stored, and what is left makes power. Air and oxygen flow the other way.' },
  heat: { n: 'Heat and steam', p: 'Heat is passed on where it can be. Brick lattices store it for the next blast, the converter\'s flue boils water, and the steam makes power and vacuum. The heat in the coke, the slag and the strip is mostly lost to water and air.' },
  water: { n: 'Water', p: 'Water cools the furnace wall, sprays the strand and the strip, knocks scale off the slab and washes the gas. Most of it runs in circles: through settling pits and cooling towers and back again.' } };
})();
