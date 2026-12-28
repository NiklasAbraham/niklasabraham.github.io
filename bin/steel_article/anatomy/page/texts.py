# Titles, captions and changed sentences for the machines; read by golive.py. Captions of the single machines come from their own files, where the builder states what is simplified.
def _cap(k):
    m = re.search(r"CAPTION = (['\"`])(.*?)\1;", (A / f'single/machines/{k}.mjs').read_text(), re.S) if (A / f'single/machines/{k}.mjs').exists() else None
    return m[2].replace('"', '&quot;') if m else ''
FIG = {
    'works-run': ('table', 'A steelworks on one table: <em>play the run, or tap a machine</em>', 'A model works, from the ore pile to the finished coil. It is not to scale as a whole: every machine has its own scale, shown by the people, who are 1.75 m tall, and by the ten-metre bars. The machines stand far closer together than in reality, slab and strip are drawn too thick, and hours pass in seconds. Some machines are cut open, those that would hide the coke ovens or the blast furnace step aside, and the sinter plant, halls, cranes and most pipes are left out.'),
    'works-2': ('coke', 'From coal to coke: <em>push the oven</em>', _cap('coke')),
    'works-4': ('furnace', 'A blast furnace, cut open: <em>set ore, blast and coal</em>', _cap('furnace')),
    'works-7': ('converter', 'One heat in a converter: <em>choose the scrap and stop in time</em>', _cap('converter')),
    'works-12': ('arc', 'An arc furnace, cut open: <em>melt a heat</em>', _cap('arc')),
    'works-8': ('ladle', 'Two machines for the last touches', _cap('ladle')),
    'works-9': ('caster', 'Continuous casting: <em>set the speed</em>', 'Steel flows from the ladle through a buffer into a copper mould without a bottom. A skin freezes, and rollers guide the strand down and level until a torch cuts it. A simple model: the skin grows with the square root of time. The slab is drawn five times too thick and its pieces too short, minutes pass in seconds, the swelling is exaggerated, and the colours are not measured.'),
    'works-10': ('mill', 'Seven stands, one strip: <em>choose the final thickness</em>', _cap('mill')),
    'works-13': ('hydrogen', 'The hydrogen route', _cap('hydrogen')),
}
DROP = {'furnace': 'furnace', 'converter': 'blow', 'mill': 'strip'}
TEXT = {
    'furnace': [('30_furnaces.md', 'Play with the ore grade and one thing stands out.', 'Go back to the [furnace above](#works-4), play with the ore grade, and one thing stands out.')],
    'converter': [], 'mill': [],
    'hydrogen': [('80_coalfree.md', 'Every euro per kilogram adds 53 euros to the tonne.', 'Every euro per kilogram adds 53 euros to the tonne, as this study counts 53 kg.')],
    'all': [('10_metal.md', 'the balance between the two ends of the horizontal line.', 'the balance between the two ends of the dark line. The colours are those of glowing metal, hatched where two kinds of crystal, or crystals and liquid, exist side by side.'),
            ('50_world.md', 'Between the years with data (every five or ten years, yearly from 2020) the bars are interpolated.', 'The data come every five or ten years, and yearly from 2020; Play goes from one of these years to the next.')],
}
