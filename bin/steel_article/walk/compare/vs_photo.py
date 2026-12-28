"""vs_photo.py: real photograph(s) next to versions A, B, C, E of the same station"""
import sys; src = open('compare/rows.py').read().split("for name, rng in")[0]; exec(src)
P = '../photos/cache/'
R = {'1': [(1,'210_hkm_stockyard_furnace'),(2,'330_coke_oven_glow'),(4,'401_blast_furnace_port_talbot'),(5,'440_cast_house_dabrowa')], '2': [(6,'430_torpedo_wagon'),(7,'450_converter_charging_duisburg'),(7,'455_converter_vessel'),(9,'600_caster_model')], '3': [(10,'700_roughing_stand_witten'),(10,'701_roughing_mill_seremange'),(11,'740_coils_agv'),(1,'200_stacker_kestrel')]}
for n, L in R.items():
    O = Image.new('RGB', (5 * (W + 8), len(L) * (H + 60)), 'white'); d = ImageDraw.Draw(O)
    for y, (st, ph) in enumerate(L):
        Y = y * (H + 60); d.text((6, Y + 4), f'{st} {N[st-1]}: photo {ph} | A | B | C | E', font=F(17), fill='#04204b')
        m = Image.open(P + ph + '.jpg').convert('RGB'); m.thumbnail((W, H + 30), Image.LANCZOS); O.paste(m, (0, Y + 28))
        for j, k in enumerate('abce'):
            m = a(st - 1) if k == 'a' else cell(k, st - 1); m.thumbnail((W, H), Image.LANCZOS); O.paste(m, ((j + 1) * (W + 8), Y + 28))
    O.save(f'compare/vs_{n}.jpg', quality=86)
