"""Writes assets/radio-article/bands.json, mobile.json and auctions.json for part 20 (the whole spectrum)."""
import json, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/radio-article/')
k, M, G, T = 1e3, 1e6, 1e9, 1e12
SRC = {
 'th': ['Wikipedia, Thermal radiation', 'https://en.wikipedia.org/wiki/Thermal_radiation'],
 'fib': ['Wikipedia, Fiber-optic communication', 'https://en.wikipedia.org/wiki/Fiber-optic_communication'],
 'irr': ['Wikipedia, Consumer IR', 'https://en.wikipedia.org/wiki/Consumer_IR'],
 'vis': ['Wikipedia, Visible spectrum', 'https://en.wikipedia.org/wiki/Visible_spectrum'],
 'uvw': ['Wikipedia, Ultraviolet', 'https://en.wikipedia.org/wiki/Ultraviolet'],
 'xr': ['Wikipedia, X-ray', 'https://en.wikipedia.org/wiki/X-ray'],
 'fp': ['Frequenzplan, August 2026', 'https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/202608_Frequenzplan.pdf'],
 'ueb': ['Bundesnetzagentur, mobile overview, 29 Jan 2026', 'https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Breitband/MobilesBreitband/start.html'],
 'sub': ['Wikipedia, Communication with submarines', 'https://en.wikipedia.org/wiki/Communication_with_submarines'],
 'dho': ['Wikipedia, DHO38', 'https://en.wikipedia.org/wiki/VLF_transmitter_DHO38'],
 'sch': ['Wikipedia, Schumann resonances', 'https://en.wikipedia.org/wiki/Schumann_resonances'],
 'dcf': ['PTB, DCF77', 'https://www.ptb.de/cms/en/ptb/fachabteilungen/abt4/fb-44/ag-442/dissemination-of-legal-time/dcf77/dcf77-transmitting-facilities.html'],
 'lw': ['Wikipedia, Longwave', 'https://en.wikipedia.org/wiki/Longwave'],
 'mw': ['Wikipedia, Medium wave', 'https://en.wikipedia.org/wiki/Medium_wave'],
 'uwb': ['Wikipedia, Ultra-wideband', 'https://en.wikipedia.org/wiki/Ultra-wideband'],
 'nfc': ['Wikipedia, NFC', 'https://en.wikipedia.org/wiki/Near-field_communication'],
 'ft8': ['Wikipedia, FT8', 'https://en.wikipedia.org/wiki/FT8'],
 'sky': ['Wikipedia, Skywave', 'https://en.wikipedia.org/wiki/Skywave'],
 'fm': ['Wikipedia, FM broadcasting', 'https://en.wikipedia.org/wiki/FM_broadcasting'],
 'ais': ['Wikipedia, AIS', 'https://en.wikipedia.org/wiki/Automatic_identification_system'],
 'dab': ['Wikipedia, DAB', 'https://en.wikipedia.org/wiki/Digital_Audio_Broadcasting'],
 'mux': ['teltarif, 25 Dec 2026', 'https://www.teltarif.de/arch/2026/kw52/s108893.html'],
 'tet': ['Wikipedia, TETRA', 'https://en.wikipedia.org/wiki/Terrestrial_Trunked_Radio'],
 'hib': ['Bundestag, 31 Mar 2026', 'https://www.bundestag.de/presse/hib/kurzmeldungen-1161366'],
 'dvb': ['Wikipedia, DVB-T2', 'https://en.wikipedia.org/wiki/DVB-T2'],
 'dvp': ['dvb-t2hd.de', 'https://www.dvb-t2hd.de/programmangebot'],
 '450': ['450connect', 'https://www.450connect.de/'],
 'gsmr': ['Wikipedia, GSM-R', 'https://en.wikipedia.org/wiki/GSM-R'],
 'lora': ['Wikipedia, LoRa', 'https://en.wikipedia.org/wiki/LoRa'],
 'ttn': ['The Things Network', 'https://www.thethingsnetwork.org/docs/lorawan/regional-limitations-of-rf-use/'],
 'zw': ['Wikipedia, Z-Wave', 'https://en.wikipedia.org/wiki/Z-Wave'],
 'gps': ['IS-GPS-200N', 'https://www.navcen.uscg.gov/sites/default/files/pdf/gps/IS-GPS-200N.pdf'],
 'gal': ['Wikipedia, Galileo', 'https://en.wikipedia.org/wiki/Galileo_(satellite_navigation)'],
 'iri': ['Wikipedia, Iridium', 'https://en.wikipedia.org/wiki/Iridium_satellite_constellation'],
 'ads': ['Wikipedia, ADS-B', 'https://en.wikipedia.org/wiki/Automatic_Dependent_Surveillance%E2%80%93Broadcast'],
 'ssr': ['Wikipedia, Secondary radar', 'https://en.wikipedia.org/wiki/Secondary_surveillance_radar'],
 'hl': ['Wikipedia, Hydrogen line', 'https://en.wikipedia.org/wiki/Hydrogen_line'],
 'bt': ['Wikipedia, Bluetooth', 'https://en.wikipedia.org/wiki/Bluetooth'],
 'w7': ['Wikipedia, Wi-Fi 7', 'https://en.wikipedia.org/wiki/Wi-Fi_7'],
 'mwo': ['Wikipedia, Microwave oven', 'https://en.wikipedia.org/wiki/Microwave_oven'],
 'ra': ['Wikipedia, Radar altimeter', 'https://en.wikipedia.org/wiki/Radar_altimeter'],
 'dwd': ['BMV, weather radar', 'https://www.bmv.de/SharedDocs/DE/Artikel/LF/wetterradar_und_windenergieanlagen_in_deutschland.html'],
 'ku': ['Wikipedia, Ku band', 'https://en.wikipedia.org/wiki/Ku_band'],
 'fcc': ['FCC 22-91', 'https://docs.fcc.gov/public/attachments/FCC-22-91A1.txt'],
 'mcd': ['McDowell, satellite statistics, 23 Dec 2026', 'https://planet4589.org/space/stats/active.html'],
 'loc': ['Bundesnetzagentur, local networks, Nov 2025', 'https://bundesnetzagentur.de/lokalesbreitband'],
 'ay': ['Wikipedia, IEEE 802.11ay', 'https://en.wikipedia.org/wiki/IEEE_802.11ay'],
 'ehf': ['Wikipedia, EHF', 'https://en.wikipedia.org/wiki/Extremely_high_frequency'],
 'ti': ['Texas Instruments, automotive radar', 'https://www.ti.com/lit/wp/spyy003a/spyy003a.pdf'],
 'qps': ['Rohde & Schwarz, QPS', 'https://www.rohde-schwarz.com/uk/_56279-609411.html'],
}
B = []
def b(id, n, fam, cat, f, reach, path, code, bw, who, lic, src, note=''):
    B.append(dict(id=id, n=n, fam=fam, cat=cat, f=[[float(x), float(y)] for x, y in f], reach=reach, path=path, code=code, bw=bw, who=who, lic=lic, src=src.split(), note=note))
P = lambda c, w: [[c - w / 2, c + w / 2]]
AUC = 'Auctioned to one company for the whole country'
FREE = 'General permission: free for everybody who keeps to the limits'
# --- 3 Hz to 30 kHz
b('schumann','Schumann resonance','vlf','sci',[[7.8,33]],'Round the whole Earth','Trapped between the ground and the ionosphere','None: a natural hum','Peaks at 7.8, 14, 20, 26 and 33 Hz','Lightning, all over the world','None, nobody sends','sch','The space between ground and ionosphere rings like a bell each time lightning strikes.')
b('elf','Submarine call, ELF','vlf','nav',[[76,82]],'Whole Earth, over 100 m deep in the sea','Trapped between ground and ionosphere, a little leaks into the sea','Slow frequency shifts','A few characters per minute','United States at 76 Hz until 2004, Russia (ZEVS) at 82 Hz','Military','sub','Only enough for a bell signal: come up and listen.')
b('vlf','Submarine radio, VLF (DHO38)','vlf','nav',P(23.4*k,400),'Thousands of km, up to about 30 m deep in the sea','Guided between ground and ionosphere','MSK: the frequency steps smoothly between two values','4 channels of 50 symbols per second','German Navy at Rhauderfehn, eight masts of 353 m, up to 800 kW','Military','dho sub','The sea swallows the wave: at 23.4 kHz it falls to a third every 1.6 m.')
b('rfid','Animal and key tags','lf','free',[[119*k,135*k]],'A few centimetres','No wave at all: two coils share a magnetic field','The tag loads the coil in the rhythm of its number','A few kbit/s','Chips in pets, cattle, car keys, door badges','General permission for inductive devices','fp','The tag has no battery. It lives off the field of the reader.')
b('dcf','Time signal DCF77','lf','nav',P(77.5*k,1200),'About 1,500 to 2,000 km','Follows the ground, at night also the ionosphere','The power drops to 15 % for 0.1 s (a 0) or 0.2 s (a 1), once per second','1 bit per second','PTB (the national time laboratory), one 50 kW transmitter in Mainflingen near Frankfurt','State','fp dcf','Every radio-controlled clock in Germany listens to this one mast.')
b('eloran','Loran and other navigation','lf','nav',[[90*k,110*k]],'About 1,000 km and more','Follows the ground','Groups of short pulses, timed by atomic clocks','20 kHz wide','Former Loran-C chains; the band is still reserved','State','fp','Mostly silent in Europe, discussed again as a reserve for satellite navigation.')
b('lw','Long wave broadcast','lf','cast',[[148.5*k,283.5*k]],'500 to 1,500 km','Follows the ground','AM: loudness of the wave follows the voice','9 kHz per station','Romania, Poland, Algeria and Mongolia still send; the BBC stopped on 27 June 2026, Germany is off','Broadcast licence','fp lw','One mast could serve a whole country.')
b('ndb','Beacons for aircraft and ships','mf','nav',[[255*k,526.5*k]],'50 to 200 km','Follows the ground','A carrier with two or three Morse letters','Under 2 kHz','Non-directional beacons at airfields, fewer every year','State','fp')
b('navtex','NAVTEX and 500 kHz sea radio','mf','nav',[[490*k,518.5*k]],'About 400 to 700 km','Follows the ground','Two tones, one for 0, one for 1','100 bit/s','Coast stations: weather and warnings printed on board','State','fp')
b('lvs','Avalanche transceivers','mf','free',[[456.9*k,457.1*k]],'40 to 60 m','Magnetic near field, goes through snow','A short beep about once per second','200 Hz','Every ski tourer, 457 kHz worldwide',FREE,'fp','Snow is nearly transparent at this frequency.')
b('mw','Medium wave broadcast','mf','cast',[[526.5*k,1606.5*k]],'100 to 300 km by day, over 1,000 km at night','Ground by day, ionosphere at night','AM','9 kHz per station','Once every German region, most masts were switched off in the 2010s; Spain and Britain still send','Broadcast licence','fp mw')
b('dsc','Marine distress, 2 MHz','mf','nav',[[2173.5*k,2190.5*k]],'About 250 km','Follows the sea surface','Digital selective calling, then voice','3 kHz','Ships and coast stations','Ship radio licence','fp')
# --- HF
b('sw','Short wave broadcast','hf','cast',[[5.9*M,6.2*M],[7.2*M,7.45*M],[9.4*M,9.9*M],[11.6*M,12.1*M],[13.57*M,13.87*M],[15.1*M,15.8*M],[17.48*M,17.9*M],[21.45*M,21.85*M]],'Thousands of km','Bounces off the ionosphere, once or several times','AM, some digital (DRM)','10 kHz per station','International stations such as BBC World Service and China Radio International','Broadcast licence','fp sky','The only broadcast that crosses a continent without help from anybody in between.')
b('ham','Amateur radio, short wave','hf','net',[[3.5*M,3.8*M],[7*M,7.2*M],[10.1*M,10.15*M],[14*M,14.35*M],[18.068*M,18.168*M],[21*M,21.45*M],[24.89*M,24.99*M],[28*M,29.7*M]],'Whole Earth when the ionosphere helps','Bounces off the ionosphere','Morse, single-sideband voice, FT8 data','50 Hz (FT8) to 2.7 kHz (voice)','People with an amateur licence','Personal exam and call sign','fp ft8','FT8 needs 15 seconds for 77 bits and still works 20 dB below the noise.')
b('air_hf','Aircraft over the ocean','hf','net',[[2.85*M,3.025*M],[5.48*M,5.68*M],[6.525*M,6.685*M],[8.815*M,8.965*M],[11.275*M,11.4*M],[13.26*M,13.36*M],[17.9*M,17.97*M]],'Thousands of km','Bounces off the ionosphere','Single-sideband voice','3 kHz','Airliners and ocean control centres','Aviation licence','fp')
b('nfc','NFC and contactless cards','hf','free',[[13.553*M,13.567*M]],'Up to 10 cm','Two coils share a magnetic field, hardly a wave','The card loads the field in the rhythm of its bits','106 to 848 kbit/s','Bank cards, passports, phones, tickets',FREE,'fp nfc','The card is powered by the reader. 13.56 MHz is one of the bands set aside worldwide for machines.')
b('cb','CB radio','hf','free',[[26.56*M,27.41*M]],'5 to 30 km','Along the ground and in sight','FM, AM or single sideband','10 kHz, 80 channels in Germany','Lorry drivers and hobby users, up to 4 W (12 W single sideband)',FREE,'fp')
# --- VHF
b('model','Model aircraft and toys','vhf','free',[[40.66*M,40.99*M]],'1 to 2 km','In sight','Pulses whose length sets the rudder','10 kHz','Older remote controls; new ones use 2.4 GHz',FREE,'fp')
b('ham6','Amateur radio, 6 m and 2 m','vhf','net',[[50*M,52*M],[144*M,146*M]],'In sight, more through relays','In sight','FM voice and data','12.5 kHz','People with an amateur licence','Personal exam and call sign','fp')
b('bos4','Fire service, old analogue radio','vhf','net',[[74.205*M,77.485*M],[84.005*M,87.265*M],[165.2*M,173.99*M]],'20 to 50 km from a hill','In sight, bends a little round hills','FM voice','20 kHz','Fire and rescue services, for paging and as a reserve','State','fp')
b('fm','FM radio (UKW)','vhf','cast',[[87.5*M,108*M]],'50 to 100 km from a high mast','In sight, bends a little round hills','FM: the pitch of the wave follows the sound, swinging up to 75 kHz','About 200 kHz per station','Public and private stations from towers such as the Brocken, up to 100 kW','Broadcast licence','fp fm','205 channel steps of 100 kHz, shared again and again across the country.')
b('ils','Landing beam and VOR beacons','vhf','nav',[[108*M,117.975*M]],'ILS about 40 km, VOR about 200 km','In sight','Two tones, 90 and 150 Hz: equal strength means on course','50 kHz','Airports and beacons on the ground','State','fp')
b('air','Air band','vhf','net',[[117.975*M,137*M]],'300 km and more to a high aircraft','In sight','AM voice, because two speakers at once can still be heard','25 or 8.33 kHz','Every tower, control centre and cockpit; 121.5 MHz is distress','Aviation licence','fp')
b('wxsat','Weather satellites, 137 MHz','vhf','sci',[[137*M,138*M]],'850 km and more from orbit','From space in sight','Phase steps','Up to 150 kHz','Polar weather satellites','State','fp')
b('marine','Marine VHF and AIS','vhf','net',[[156*M,162.05*M]],'20 to 60 km','In sight','FM voice; AIS: frequency steps','25 kHz; AIS 9.6 kbit/s','Ships, ports, rivers. Channel 16 (156.8 MHz) is for distress','Ship radio licence','fp ais','AIS tells every ship the name, course and speed of the others.')
b('dab','DAB+ digital radio','vhf','cast',[[174*M,230*M]],'50 to 80 km per mast','In sight; masts on the same frequency help each other','OFDM: 1,536 small carriers side by side','1.5 MHz for about 15 stations, near 1.2 Mbit/s','First national network on channel 5C: 192 masts (Dec 2026); more for each state','Broadcast licence','fp dab mux')
b('mics','Wireless microphones, hearing aids','vhf','free',[[174*M,216*M]],'50 to 100 m','In sight','FM or phase steps','200 kHz','Stages, churches, schools in the gaps between DAB+','General permission, broadcast comes first','fp')
b('tetra','TETRA: police, fire, rescue','uhf','net',[[380*M,385*M],[390*M,395*M]],'5 to 25 km per mast','In sight, fairly good through walls','Phase steps, four calls take turns in one channel','25 kHz, up to 7.2 kbit/s per call','BOS digital radio: more than 5,000 base stations cover 99.2 % of the area','State','fp tet hib','The plan names 380 to 399.9 MHz; part of it is military and shared.')
b('sonde','Weather balloons','uhf','sci',[[400.15*M,406*M]],'Up to about 300 km, from 30 km height','In sight','Frequency steps','A few kbit/s','Balloons of the weather services, twice a day or more','State','fp')
b('epirb','Distress beacons to satellites','uhf','nav',[[406*M,406.1*M]],'To satellites, so worldwide','In sight to space','Phase steps, one burst about every 50 s','400 bit/s','Ships, aircraft and hikers with a beacon','Registered beacon','fp')
b('70cm','433 MHz gadgets','uhf','free',[[433.05*M,434.79*M]],'30 to 200 m','In sight and through a few walls','On and off, or frequency steps','A few kbit/s','Garage doors, weather stations, sockets, tyre sensors; up to 10 mW',FREE,'fp','Shared with radio amateurs, who are the stronger guests.')
b('pmr','PMR446 walkie-talkies','uhf','free',[[446*M,446.2*M]],'0.5 to 5 km','In sight','FM voice or digital','12.5 kHz, 16 channels','Building sites, hikers, children',FREE,'fp')
b('450','450 MHz for the power grid','uhf','net',[[450*M,455.74*M],[460*M,465.74*M]],'10 km and more, deep into cellars','Bends well, passes walls','OFDM (LTE)','Two channels of about 5 MHz','450connect: smart meters, substations, critical services','One national network by licence','fp 450')
b('pager','Pagers','uhf','net',[[448.41*M,448.49*M],[465.96*M,466.24*M]],'10 to 30 km','Bends well, passes walls','Frequency steps','20 or 25 kHz','Hospitals, volunteer fire brigades, up to 100 W','Licence','fp')
b('dvb','Television DVB-T2 HD','uhf','cast',[[470*M,694*M]],'30 to 80 km','In sight, roof aerials better than indoor ones','OFDM with up to 256 states per carrier','8 MHz per channel, near 30 Mbit/s','About 40 programmes in the cities; public ones free, private ones encrypted','Broadcast licence','fp dvb dvp','Analogue television had 49 channels, up to 862 MHz. Everything from 694 to 862 MHz has since gone to the phones.')
def mob(id, n, fam, f, reach, bw, who, note=''):
    b(id, n, fam, 'net', f, reach, 'Bends round hills and passes walls well' if f[0][0] < 1*G else 'In sight, reflections fill the streets, walls cost a lot', 'OFDM (4G and 5G)' + (', GSM still in part' if '900' in id else ''), bw, who, AUC, 'fp ueb', note)
mob('m700','Mobile 700 MHz','uhf',[[703*M,733*M],[758*M,788*M]],'5 to 20 km in the country','2 x 30 MHz','O2, Telekom, Vodafone: 2 x 10 MHz each, until 2033','Television until 2019. Now the wide net of 5G.')
mob('m800','Mobile 800 MHz','uhf',[[791*M,821*M],[832*M,862*M]],'5 to 20 km in the country','2 x 30 MHz','O2, Vodafone, Telekom: 2 x 10 MHz each, extended until 2030','The band that brought 4G to the villages.')
b('srd','868 MHz: LoRa, Z-Wave, smart home','uhf','free',[[863*M,870*M]],'Z-Wave 30 to 100 m, LoRa 2 to 15 km','In sight, passes walls fairly well','LoRa: slow sweeps in pitch. Z-Wave: frequency steps','LoRa 125 kHz, 0.3 to 27 kbit/s; Z-Wave 9.6 to 100 kbit/s','Heating meters, alarms, city sensors; mostly 25 mW',FREE,'fp ttn lora zw','The price of freedom: most parts of the band allow sending only 0.1 to 1 % of the time.')
b('gsmr','Railway radio GSM-R, later FRMCS','uhf','net',[[873*M,880*M],[918*M,925*M]],'3 to 8 km along the track','In sight along the line','Phase steps, later OFDM','2 x 7 MHz','DB InfraGO: drivers, signalmen, train control','Railway licence','ueb gsmr')
mob('m900','Mobile 900 MHz','uhf',[[880*M,915*M],[925*M,960*M]],'5 to 20 km in the country','2 x 35 MHz','Telekom 2 x 15, O2 and Vodafone 2 x 10 MHz, until 2033','Home of GSM since 1992, still used for calls and lifts, alarms and old meters.')
# --- 1 to 3 GHz
b('dme','Distance for aircraft (DME)','uhf2','nav',[[960*M,1164*M]],'Up to 300 km','In sight','Pairs of pulses, sent back after exactly 50 microseconds','1 MHz','Ground beacons and airliners','State','fp')
b('adsb','Aircraft transponders, ADS-B','uhf2','nav',[[1029*M,1031*M],[1089*M,1091*M]],'Up to about 400 km','In sight','Short pulses, one million bits per second','1 Mbit/s in bursts of 0.12 ms','Radar asks at 1030, every airliner answers at 1090 MHz with number, place, height','Aviation licence','fp ads ssr','Flight-tracking websites live from hobby receivers for 1090 MHz.')
b('gnss5','Satellite navigation L5, E5, L2, E6','uhf2','nav',[[1164*M,1215*M],[1215*M,1300*M]],'20,000 km and more from orbit','From space in sight; walls stop it','Phase steps, spread by a code each satellite owns','L5/E5a 1176.45, L2 1227.60, E6 1278.75 MHz','GPS, Galileo, Glonass, BeiDou','State','fp gps gal','The second frequency cancels the error of the ionosphere.')
b('hline','Hydrogen line','uhf2','sci',[[1400*M,1427*M]],'From the whole galaxy','From space','None: hydrogen atoms at 1420.4 MHz','27 MHz kept silent','Nobody may send here. Effelsberg and others listen','Passive: sending forbidden','fp hl','Cold hydrogen glows at a wavelength of 21.1 cm.')
b('m1500','Mobile 1500 MHz','uhf2','net',[[1452*M,1492*M]],'2 to 8 km','In sight, reflections, walls cost a lot','OFDM (4G), only from mast to phone','40 MHz','Telekom and Vodafone: 20 MHz each, until 2033',AUC,'fp ueb')
b('gnss1','Satellite navigation L1, E1','uhf2','nav',[[1559*M,1610*M]],'20,000 km and more from orbit','From space in sight; walls stop it','Phase steps, spread by a code each satellite owns','1575.42 MHz; GPS sends 50 bit/s','GPS, Galileo, Glonass, BeiDou','State','fp gps gal','What reaches the ground is about 0.00000000000000014 watts.')
b('iridium','Iridium satellite phones','uhf2','net',[[1617.775*M,1626.5*M]],'781 km up, so worldwide','In sight to the sky','Phase steps','Voice at a few kbit/s, up to 704 kbit/s with a larger terminal','66 active satellites that pass calls to each other','Satellite licence','fp iri')
mob('m1800','Mobile 1800 MHz','uhf2',[[1710*M,1785*M],[1805*M,1880*M]],'2 to 8 km','2 x 75 MHz','Telekom 2 x 30, Vodafone 2 x 25, O2 2 x 20 MHz, until 2030, 2033 and 2036')
b('dect','Cordless phones, DECT','uhf2','free',[[1880*M,1900*M]],'30 to 50 m indoors, 300 m outside','In sight, through a few walls','Frequency steps, 24 time slots','1.728 MHz, 10 channels','Home phones, baby monitors, headsets',FREE,'fp')
mob('m2100','Mobile 2100 MHz','uhf2',[[1920*M,1980*M],[2110*M,2170*M]],'2 to 6 km','2 x 60 MHz','Vodafone and Telekom 2 x 20, O2 and 1&1 2 x 10 MHz, until 2040','The UMTS band of the 50.8 billion euro auction. UMTS is gone, the frequencies stayed.')
b('24','Wi-Fi 2.4 GHz, Zigbee','uhf2','free',[[2400*M,2483.5*M]],'20 to 50 m indoors','In sight and through a few walls','OFDM','20 MHz, only 3 channels without overlap','Every home router; 100 mW at most',FREE,'fp','Free because nobody wanted a band full of microwave ovens.')
b('bt','Bluetooth','uhf2','free',[[2402*M,2480*M]],'10 m, up to 100 m','In sight; the body blocks it','Frequency and phase steps, 1,600 jumps per second','79 channels of 1 MHz, 1 to 3 Mbit/s','Headphones, watches, keyboards, cars',FREE,'fp bt')
b('oven','Microwave oven','uhf2','sci',[[2440*M,2460*M]],'Meant to stay in the box','Reflected by the metal walls, taken up by water','None: just heat','About 800 W inside','Most kitchens','Industrial band (ISM), leakage limited','fp mwo','2.45 GHz is no resonance of water. The wave goes a few centimetres deep, which is right for food.')
mob('m2600','Mobile 2600 MHz','uhf2',[[2500*M,2570*M],[2620*M,2690*M]],'1 to 3 km','2 x 70 MHz','Vodafone and Telekom 2 x 20, O2 2 x 20, 1&1 2 x 10 MHz on loan from O2, until 2030')
b('asr','Airport radar','uhf2','nav',[[2700*M,2900*M]],'About 110 km','In sight, echo comes back','Short strong pulses','A few MHz','Round radars at the airports; long-range ones at 1250 to 1350 MHz','State','fp')
# --- SHF
b('ship','Ship radar','shf','nav',[[2900*M,3100*M],[9300*M,9500*M]],'20 to 100 km','In sight, echo comes back','Short pulses','Up to 60 MHz','Every larger ship has both: 3 GHz for rain, 9 GHz for detail','Ship radio licence','fp')
b('m3600','5G at 3.6 GHz','shf','net',[[3400*M,3700*M]],'0.3 to 2 km','In sight; walls cost a lot; beams aim at the phone','OFDM, up and down take turns','300 MHz, over 1 Gbit/s per mast','Vodafone and Telekom 90, O2 70, 1&1 50 MHz, until 2040',AUC,'fp ueb')
b('campus','Local 5G networks','shf','net',[[3700*M,3800*M]],'One factory or campus','In sight','OFDM','Up to 100 MHz','484 local licences by November 2025: factories, universities, ports','On request, for one plot of land','loc ueb')
b('lmp','Local networks, 3.8 to 4.2 GHz','shf','net',[[3800*M,4200*M]],'One site','In sight','OFDM','Steps of 5 MHz','New in the plan of 2026, beside satellite downlinks','On request','fp ueb')
b('ralt','Radio altimeter','shf','nav',[[4200*M,4400*M]],'0 to 760 m','Straight down, echo comes back','A sweep: the echo comes back at another pitch','Up to 200 MHz','Every airliner in the last seconds of landing','Aviation licence','fp ra')
b('w5','Wi-Fi 5 GHz','shf','free',[[5150*M,5350*M],[5470*M,5725*M]],'10 to 30 m indoors','In sight; one or two walls','OFDM, up to 1,024 states','20 to 160 MHz, hundreds of Mbit/s','Home and office; 200 mW low, 1 W in the upper part',FREE,'fp','It must listen for radar first and leave the channel if it hears one.')
b('wxr','Weather radar','shf','nav',[[5600*M,5650*M]],'150 to 180 km','In sight, raindrops send an echo','Short pulses','About 1 MHz','German Weather Service: 17 sites cover the country','State','fp dwd','It shares these 50 MHz with Wi-Fi, which has to give way.')
b('toll','Road toll and car to car','shf','nav',[[5795*M,5815*M],[5855*M,5925*M]],'10 m (toll) to 500 m (cars)','In sight','OFDM between cars','10 MHz channels','Toll gates; warnings between vehicles, traffic lights and trams','General permission','fp')
b('w6','Wi-Fi 6 GHz','shf','free',[[5945*M,6425*M]],'5 to 20 m indoors','In sight; hardly through walls','OFDM, up to 4,096 states','Up to 320 MHz, several Gbit/s','Wi-Fi 6E and 7; 200 mW indoors only',FREE,'fp w7','For the band above, 6425 to 7125 MHz, Europe\'s advisers want mobile to come first from 6585 MHz up.')
b('uwb','Ultra-wideband','shf','free',[[6240*M,6739*M],[7738*M,8237*M]],'A room to a few houses','In sight; short pulses, so the way is measured in time','Pulses of a billionth of a second','500 MHz wide; little data, exact timing','Phones that find a tag, car keys, doors',FREE,'fp uwb','Made for measuring distance: 30 cm are one billionth of a second. The two pieces are channels 5 and 9, the usual ones in phones.')
b('link','Microwave links','shf','net',[[5925*M,8500*M],[17.7*G,19.7*G],[22*G,23.6*G],[37*G,39.5*G]],'1 to 60 km','A thin beam in sight; rain weakens it','Amplitude and phase steps, up to 4,096 states','7 to 224 MHz, up to some Gbit/s','Dishes on masts that tie mobile sites to the network','Licence per link','fp')
b('xband','Military and earth-observing radar','shf','nav',[[8500*M,10*G]],'10 to 800 km','In sight, echo comes back','Pulses and sweeps','Up to 600 MHz','Armed forces, radar satellites, runway radar; wind farms use it to switch their lights','State','fp')
b('tvsat','Satellite television','shf','cast',[[10.7*G,12.75*G]],'36,000 km from orbit','In sight of a fixed point in the south; heavy rain disturbs','Phase steps','27 to 36 MHz, near 40 Mbit/s','Astra at 19.2 degrees east and others, into a dish of 60 cm','Broadcast and satellite licence','fp ku')
b('starlink','Starlink and other internet satellites','shf','net',[[10.7*G,12.7*G],[14*G,14.5*G],[17.7*G,20.2*G],[27.5*G,30*G]],'About 480 km from orbit','In sight of a moving satellite; beam steered without motion','OFDM','Up to 240 MHz, some 100 Mbit/s','More than 11,000 active Starlink satellites (23 Dec 2026)','Satellite licence','fcc mcd','User beams are in the Ku band, ground stations use the Ka band.')
b('police','24 GHz: door openers, speed and level','shf','free',[[24.0*G,24.25*G]],'1 to 100 m','In sight, echo comes back','A steady wave or a sweep','250 MHz','Automatic doors, traffic counters, older car radars',FREE,'fp')
b('m26','5G at 26 GHz','shf','net',[[24.25*G,27.5*G]],'100 to 300 m','Only in sight; a hand or a leaf can block it','OFDM with sharp beams','Up to 800 MHz, several Gbit/s','27 local licences by November 2025: research, factories, one network operator','On request, for one plot of land','fp loc')
# --- EHF
b('60','60 GHz links and Wi-Fi','ehf','free',[[57*G,71*G]],'10 m in a room, about 1 km with a dish','In sight only; oxygen in the air swallows it','Single carrier or OFDM','2 GHz channels, 20 to 40 Gbit/s','Links between roofs, wireless headsets, gesture and sleep sensors',FREE,'fp ay ehf','The air itself keeps neighbours apart: near 60 GHz oxygen takes about 15 dB per km.')
b('eband','E-band links','ehf','net',[[71*G,76*G],[81*G,86*G]],'1 to 5 km','A thin beam in sight; rain weakens it strongly','Amplitude and phase steps','Up to 2 GHz, 10 Gbit/s and more','Dishes to busy mobile sites','Licence per link','fp')
b('car','Car radar','ehf','nav',[[76*G,81*G]],'0.2 to 250 m','In sight, echo comes back','A fast sweep: the difference in pitch gives distance and speed','1 GHz far, up to 4 GHz near','Cruise control and emergency brakes, several radars per car',FREE,'fp ti','4 GHz of width resolves 3.75 cm.')
b('body','Body scanners at airports','ehf','sci',[[70*G,80*G]],'Under 1 m','Passes cloth, bounces off skin and metal','Steps through many frequencies','10 GHz, detail of about 2 mm','Security checks','Approved device','qps','Waves of 4 mm see through a shirt but not through skin.')
b('rast','Radio astronomy, millimetre waves','ehf','sci',[[86*G,92*G],[100*G,102*G],[109.5*G,111.8*G],[148.5*G,151.5*G],[200*G,202*G],[250*G,252*G]],'From the universe','From space, only through dry air','None: molecules and black holes','Windows of 2 to 6 GHz','Telescopes on high mountains','Passive: sending forbidden','fp')
b('sub122','122 and 244 GHz sensors','ehf','free',[[122*G,123*G],[244*G,246*G]],'A few metres','In sight','A sweep','1 to 2 GHz','Small distance sensors',FREE,'fp')
# --- above
b('thz','Terahertz gap','light','sci',[[300*G,3*T]],'Metres; water vapour swallows it','In sight','Tests for 6G','Tens of GHz','Laboratories, telescopes. The German plan ends at 3,000 GHz','Hardly regulated','fp')
b('heat','Warmth of your body','light','sci',[[20*T,43*T]],'Seen by a thermal camera from hundreds of metres','In sight','None','Strongest near 10 micrometres','Everything warm','None','th')
b('fibre','Light in glass fibre','light','net',[[191*T,237*T]],'80 km without an amplifier','Guided in glass','Amplitude and phase steps of the light','Tens of Tbit/s per fibre','The network behind every mast, 1260 to 1565 nm','None: it stays in the glass','fib')
b('ir','Remote control','light','free',[[315*T,320*T]],'10 m','In sight, bounces off white walls','Flashes of a 38 kHz rhythm','About 1 kbit/s','Television remotes, near 940 nm','None','irr')
b('light','Visible light','light','sci',[[400*T,790*T]],'As far as you can see','In sight','None','380 to 750 nm','Sun, lamps, screens','None','vis')
b('uv','Ultraviolet','light','sci',[[790*T,3e16]],'Ozone stops most of it','In sight','None','10 to 380 nm','Sun, welding arcs','None','uvw','From here on one packet of the wave can break a molecule.')
b('xray','X-rays','light','sci',[[3e16,3e19]],'Passes flesh, stopped by bone and lead','Straight through','None','0.01 to 10 nm','Hospitals, airports, stars','Radiation protection law','xr')

FAM = [['vlf','3 Hz to 30 kHz','ELF to VLF',3,30*k],['lf','30 to 300 kHz','LF, long wave',30*k,300*k],['mf','300 kHz to 3 MHz','MF, medium wave',300*k,3*M],['hf','3 to 30 MHz','HF, short wave',3*M,30*M],['vhf','30 to 300 MHz','VHF, metre waves',30*M,300*M],['uhf','300 MHz to 1 GHz','UHF, lower part',300*M,1*G],['uhf2','1 to 3 GHz','UHF, upper part',1*G,3*G],['shf','3 to 30 GHz','SHF, centimetre waves',3*G,30*G],['ehf','30 to 300 GHz','EHF, millimetre waves',30*G,300*G],['light','Above 300 GHz','Infrared, light, X-rays',300*G,3e19]]
SHORT = dict(schumann='Schumann', elf='Submarines ELF', vlf='Submarines VLF', rfid='Animal tags', eloran='Loran', lw='Long wave', ndb='Beacons', navtex='NAVTEX', lvs='Avalanche', mw='Medium wave', dsc='Sea distress', sw='Short wave radio', ham='Amateurs', air_hf='Ocean flights', nfc='NFC', cb='CB', model='Models', ham6='Amateurs', bos4='Fire, analogue', fm='FM radio', ils='Landing beam', air='Air band', wxsat='Weather satellites', marine='Ships, AIS', dab='DAB+', mics='Microphones', tetra='TETRA', sonde='Balloons', epirb='Distress', pmr='PMR446', dvb='DVB-T2', srd='LoRa, Z-Wave 868', gsmr='Railway', dme='DME', adsb='ADS-B', gnss5='GPS L2, L5', hline='Hydrogen', gnss1='GPS, Galileo L1', iridium='Iridium', dect='DECT', bt='Bluetooth', oven='Microwave oven', asr='Airport radar', ship='Ship radar', m3600='5G 3.6 GHz', campus='Local 5G', lmp='Local 3.8 to 4.2', ralt='Altimeter', wxr='Weather radar', toll='Toll, car to car', link='Microwave links', xband='Military radar', tvsat='Satellite TV', starlink='Starlink', police='24 GHz sensors', m26='5G 26 GHz', eband='E-band links', car='Car radar', body='Body scanner', rast='Radio astronomy', sub122='122 GHz sensors', thz='Terahertz', heat='Body warmth', fibre='Glass fibre', ir='Remote control', light='Light', uv='Ultraviolet', xray='X-rays', dcf='DCF77', pager='Pagers')
SHORT.update({'60': '60 GHz', '24': 'Wi-Fi 2.4', 'w5': 'Wi-Fi 5', 'w6': 'Wi-Fi 6', '70cm': '433 MHz', '450': '450 MHz grid'})
for x in B: x['s'] = SHORT.get(x['id'], x['n'])
STAR = 'elf vlf dcf lw mw sw nfc cb fm air dab tetra dvb srd m900 gnss1 24 m3600 w5 tvsat starlink 60 car light xray heat'.split()
for x in B:
    if x['id'] in STAR: x['star'] = 1
ids = [x['id'] for x in B]; assert len(ids) == len(set(ids))
for x in B:
    for q in x['src']: assert q in SRC, q
    for lo, hi in x['f']: assert lo < hi, x['id']
json.dump(dict(fam=[dict(id=a, r=r, n=n, f=[lo, hi]) for a, r, n, lo, hi in FAM], src=SRC, bands=B), open(OUT + 'bands.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# mobile blocks in MHz, Bundesnetzagentur overview of 29 Jan 2026. up = phone to mast, paired with a fixed step
O = dict(T='Telekom', V='Vodafone', O='O2 Telefónica', E='1&1')
mobile = [
 ['700', 703, 55, [['O',10,2033],['T',10,2033],['V',10,2033]]], ['800', 832, -41, [['O',10,2030],['V',10,2030],['T',10,2030]]],
 ['900', 880, 45, [['O',10,2033],['V',10,2033],['T',15,2033]]], ['1500', 1452, 0, [['T',20,2033],['V',20,2033]]],
 ['1800', 1710, 95, [['T',15,2030],['T',15,2033],['O',10,2030],['O',10,2033],['V',25,2036]]], ['2100', 1920, 190, [['V',20,2040],['O',10,2040],['E',10,2040],['T',20,2040]]],
 ['2600', 2500, 120, [['V',20,2030],['T',20,2030],['E',10,2030],['O',20,2030]]], ['3600', 3400, 0, [['V',90,2040],['E',50,2040],['O',70,2040],['T',90,2040]]]]
tot = {q: 0 for q in O}; mb = []
for n, lo, step, bl in mobile:
    f = lo; L = []
    for o, w, y in bl: L.append(dict(o=o, lo=f, hi=f + w, until=y, lo2=f + step if step else None)); f += w; tot[o] += w * (2 if step else 1)
    mb.append(dict(band=n, step=step, blocks=L))
print('mobile MHz', tot, sum(tot.values())); assert sum(tot.values()) == 940
json.dump(dict(owners=O, total=tot, bands=mb), open(OUT + 'mobile.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# auctions: prices in thousand euro per block, last round of each auction
A = [('2010','800 MHz',60,[616595,595760,570849,582949,583005,627317]),('2010','1800 MHz',50,[20700,20700,19869,21550,21536]),('2010','2 GHz, paired',39.6,[93757,103323,84064,66931]),('2010','2 GHz, single',19.2,[5731,5715]),
 ('2010','2.6 GHz, paired',140,[19096,19025,17364,17364,18948,19025,19069,19038,18948,18931,17739,17739,17739,17752]),('2010','2.6 GHz, single',50,[9130,9130,8598,8598,9051,9051,8273,8229,8229,8229]),
 ('2015','700 MHz',60,[166397,165509,166847,166567,171649,163476]),('2015','900 MHz',70,[195520,211807,203298,183671,180968,180465,189958]),('2015','1800 MHz',100,[237494,248054,258247,249133,248101,255967,239228,248784,240288,180153]),('2015','1500 MHz',40,[40939,40939,40919,42964,42961,39011,40961,40961]),
 ('2019','2 GHz',120,[213312,213381,211652,211274,212237,211157,213816,213670,166842,169830,168796,168155]),
 ('2019','3.6 GHz',300,[44373,146593,145942,148043,148220,146977,147705,146797,146253,148290,146821,158925,148396,146119,146296,146527,148192,147081,147471,147471,146267,146908,147086,146424,146410,146901,148219,146417,148405])]
s = {}
for y, n, m, p in A: s[y] = s.get(y, 0) + sum(p)
print(s); assert s == {'2010': 4384646, '2015': 5081236, '2019': 6549651}
rows = [dict(year='2000', band='2 GHz (UMTS)', mhz=120, total=50800.0, per=round(50800 / 120, 1))] + [dict(year=y, band=n, mhz=m, total=round(sum(p) / 1e3, 1), per=round(sum(p) / 1e3 / m, 2)) for y, n, m, p in A]
json.dump(rows, open(OUT + 'auctions.json', 'w')); [print(r) for r in rows]; print(len(B), 'uses')
