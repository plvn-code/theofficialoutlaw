"""OUTLAW APPAREL 1988 — catalogue + photo pipeline.

Facts come only from @theofficialoutlaw captions / dot.cards (see docs/STATUS.md).
price None  → "DM TO ORDER" (no price published); status: new | limited | low | oneofone | soldout | archive.

Images: RAW/<code>_<i>.jpg → public/p/<slug>-<n>.webp (4:5, 1200×1500).
  'fit'  — product flat on white: trimmed and centred on a white 4:5 canvas
  'crop' — photo: cover-cropped to 4:5, (fx, fy) = focus point 0..1
  box=(l,t,r,b) fractions — pre-crop (screenshots, collages)
Lookbook: LOOKS → public/lb/<n>.webp (long side 1600, original ratio).

usage: python -I scripts/catalog.py   (PIL from ~/Desktop/nudes/research/.venv)
"""
import json, os
from PIL import Image, ImageChops, ImageOps

RAW = os.path.expanduser('~/Desktop/_raw_outlaw')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1200, 1500


def fit(f, pad=0.08, box=None):
    return {'f': f, 'mode': 'fit', 'pad': pad, 'box': box}


def crop(f, fx=0.5, fy=0.4, box=None, zoom=1.0):
    return {'f': f, 'mode': 'crop', 'fx': fx, 'fy': fy, 'box': box, 'zoom': zoom}


TOPS = ['S', 'M', 'L', 'XL']
TOPS2 = ['S', 'M', 'L', 'XL', 'XXL']
OS = ['One size']

P = [
    # ───────── VARSITY COLLECTION · fall 2026 ─────────
    dict(slug='varsity-collection-tee-black', name='Varsity Collection Tee', color='Black', cat='tees',
         drop='Varsity Collection', date='2026-09-19', status='new', price=None, sizes=TOPS2,
         imgs=[fit('DdeLE7DEVGH_0'), fit('DdeLE7DEVGH_2'), crop('DdeLE7DEVGH_3', 0.45, 0.45), fit('DdeLE7DEVGH_4')],
         desc='Blackletter OUTLAW · Varsity Collection 1988 on the chest, “Worldwide” globe patch on the sleeve, full “Against All Odds” artwork on the back. Boxy fit.',
         bullets=['Front: OUTLAW Varsity Collection 1988', 'Back: “Against All Odds” print', 'Sleeve: Worldwide globe patch', 'Boxy, slightly oversized fit']),
    dict(slug='against-all-odds-tee-red', name='Against All Odds Tee', color='Red', cat='tees',
         drop='Varsity Collection', date='2026-09-19', status='new', price=None, sizes=TOPS2,
         imgs=[fit('DdeLE7DEVGH_5', 0.05)],
         desc='The Varsity Collection tee in red — OUTLAW Varsity Collection 1988 on the front, the full-colour “Against All Odds” artwork on the back.',
         bullets=['Front: OUTLAW Varsity Collection 1988', 'Back: “Against All Odds” print', 'Boxy, slightly oversized fit']),
    dict(slug='varsity-collection-tee-navy', name='Varsity Collection Tee', color='Navy', cat='tees',
         drop='Varsity Collection', date='2026-09-19', status='new', price=None, sizes=TOPS2,
         imgs=[crop('DdeLE7DEVGH_1', 0.5, 0.45)],
         desc='Navy colourway of the Varsity Collection tee with the white blackletter chest print and Worldwide sleeve patch.',
         bullets=['Front: OUTLAW Varsity Collection 1988', 'Sleeve: Worldwide globe patch', 'Boxy, slightly oversized fit']),
    dict(slug='cheerleader-varsity-set', name='Cheerleader Varsity Set', color='Washed Grey', cat='sets',
         drop='Varsity Collection', date='2026-09-22', status='new', price=85, sizes=TOPS,
         imgs=[fit('Ddl7AHTkQ9J_3', 0.06, box=(0.10, 0.07, 0.86, 0.79)), crop('Ddl7AHTkQ9J_0', 0.62, 0.5)],
         desc='Cropped washed-grey hoodie and matching skirt with pink laurel OUTLAW Varsity Collection print, baby-blue Worldwide patches and the Club Outlaw badge.',
         bullets=['Cropped hoodie + skirt', 'Pink OUTLAW laurel print', 'Blue Worldwide + Club Outlaw patches', 'Washed grey']),
    dict(slug='varsity-sweatsuit-tri-color', name='Varsity Sweatsuit', color='Tri Color / Solid Pink', cat='sets',
         drop='Varsity Collection', date='2026-09-15', status='new', price=None, sizes=TOPS,
         imgs=[crop('DdT2Neuxrve_0', 0.42, 0.62), crop('Ddl7AHTkQ9J_0', 0.35, 0.55)],
         desc='“Sacrifice Ln / History Rd.” Slightly oversized sweatsuit — tri-colour hoodie with the OUTLAW Varsity Collection 1988 print and solid pink sweats.',
         bullets=['Slight oversized sweatsuit', 'Hoodie: tri colour', 'Sweats: solid pink']),
    dict(slug='outlaw-sweatsuit-grey', name='OUTLAW Sweatsuit', color='Heather Grey', cat='sets',
         drop='Hustle Your Dreams Off', date='2026-11-07', status='new', price=None, sizes=TOPS2,
         imgs=[crop('DfcC5F0m81m_3', 0.5, 0.5), crop('DfcC5F0m81m_1', 0.5, 0.35), crop('DfcC5F0m81m_0', 0.62, 0.55)],
         desc='Heather-grey hoodie and wide sweats with the tonal graffiti OUTLAW logo and contrast seams. “Hustle Your Dreams Off.”',
         bullets=['Hoodie + wide-leg sweats', 'Tonal graffiti OUTLAW logo', 'Contrast stitching']),
    dict(slug='against-all-odds-crop-tee', name='Against All Odds Crop Tee', color='White', cat='tees',
         drop='Made in Bodega show', date='2026-11-25', status='new', price=None, sizes=TOPS2,
         imgs=[crop('DgLPtbZj7I0_0', 0.5, 0.4), crop('DgLPtbZj7I0_2', 0.5, 0.45)],
         desc='The smooth slight-crop fit with distressed sleeves, worn on the runway at the Made in Bodega fashion show.',
         bullets=['Slight crop fit', 'Distressed sleeves', 'Full-colour “Against All Odds” art']),

    # ───────── 2026 drops ─────────
    dict(slug='alumni-flame-track-set', name='Alumni Flame Track Set', color='Black / Flame', cat='sets',
         drop='Back to back', date='2026-03-27', status='new', price=None, sizes=TOPS2,
         imgs=[crop('DWZ7ORVDyWl_0', 0.5, 0.5), crop('DWZ7ORVDyWl_1', 0.5, 0.4)],
         desc='Zip track jacket and pants in flames — OUTLAW Alumni on the front, the “Ghost Ridah” flame skull on the back.',
         bullets=['Zip jacket + track pants', 'Front: OUTLAW Alumni', 'Back: Ghost Ridah flame skull']),
    dict(slug='project-souls-tee', name='Project Souls Tee', color='Cream', cat='tees',
         drop='Project Souls', date='2026-03-22', status='new', price=None, sizes=TOPS2,
         imgs=[crop('DWL8qSUAP_6_0', 0.5, 0.42, box=(0.0, 0.0, 1.0, 0.80))],
         desc='Oversized print, slight crop, two colourways — skull, roses and the OUTLAW Project Souls lettering.',
         bullets=['Oversized print', 'Slight crop', 'Two colourways']),
    dict(slug='outlaw-shades', name='OUTLAW Shades', color='Black frame', cat='accessories',
         drop='Shades', date='2026-06-02', status='low', price=None, sizes=OS,
         colors=[('Royal logo', '1 left'), ('Orange logo', '1 left'), ('Red logo', '2 left'), ('White logo', 'Sold out'), ('Pink logo', 'Sold out')],
         imgs=[crop('DZEDlGrFC5P_0', 0.5, 0.5), crop('DZEDlGrFC5P_5', 0.5, 0.45), crop('DZEDlGrFC5P_2', 0.5, 0.5)],
         desc='All shades are black — the OUTLAW logo colour varies. Blocks UVA & UVB rays, UV 400 protection.',
         bullets=['UV 400 protection', 'Blocks UVA & UVB', 'Black frames, logo colour varies']),
    dict(slug='outlaw-jacquard-beanie', name='OUTLAW Jacquard Beanie', color='6 colours', cat='headwear',
         drop='Beanie SZN', date='2026-01-06', status='limited', price=None, sizes=OS,
         colors=[('Grey', ''), ('Tan', ''), ('Royal', ''), ('Pink', ''), ('Burgundy', ''), ('Black', '')],
         imgs=[fit('DTL1oYiAZY9_7', 0.04), fit('DTL1oYiAZY9_1'), fit('DTL1oYiAZY9_2'), fit('DTL1oYiAZY9_5'),
               fit('DTL1oYiAZY9_3'), fit('DTL1oYiAZY9_4'), fit('DTL1oYiAZY9_6'), crop('DW4zKUUAZkq_0', 0.5, 0.45)],
         desc='All-over OUTLAW jacquard knit. Limited edition — Lil Yachty snatched three.',
         bullets=['All-over OUTLAW jacquard', 'Limited edition', 'Grey · Tan · Royal · Pink · Burgundy · Black']),
    dict(slug='camo-trucker-one-of-one', name='Camo Trucker', color='Realtree camo', cat='headwear',
         drop='All One of Ones', date='2026-12-04', status='oneofone', price=None, sizes=OS,
         imgs=[crop('DgiQ32PBrsc_0', 0.5, 0.52), crop('DM050zPyqMM_1', 0.5, 0.5)],
         desc='All one of ones. Camo trucker with the embroidered lightning OUTLAW logo.',
         bullets=['1 of 1', 'Embroidered lightning logo', 'Camo']),

    # ───────── fall/winter 2025 ─────────
    dict(slug='skull-rose-hoodie-pink', name='Skull & Rose Hoodie', color='Dusty Pink', cat='hoodies',
         drop='Hoodie SZN', date='2025-12-08', status='limited', price=None, sizes=TOPS2,
         imgs=[crop('DSArNZcEXY6_2', 0.5, 0.4), crop('DSArNZcEXY6_16', 0.5, 0.4), crop('DSArNZcEXY6_0', 0.45, 0.45)],
         desc='Distressed pink hoodie — skull, roses, rain and the yellow OUTLAW arch. Built different.',
         bullets=['Distressed details', 'Skull & rose artwork', 'Yellow OUTLAW arch']),
    dict(slug='distressed-skull-hoodie-black', name='Distressed Skull Hoodie', color='Black', cat='hoodies',
         drop='Hoodie SZN', date='2025-11-20', status='limited', price=None, sizes=TOPS2,
         imgs=[fit('DRSiBnUgZCp_0', 0.05), crop('DRSiBnUgZCp_1', 0.5, 0.5)],
         desc='Black distressed hoodie with the skull, rose, broken hearts and lightning print.',
         bullets=['Distressed hoodie', 'Skull & rose artwork', 'Broken hearts on the sleeve']),
    dict(slug='distressed-heartbreak-hoodie-grey', name='Distressed Heartbreak Hoodie', color='Grey', cat='hoodies',
         drop='Hoodie SZN', date='2025-11-14', status='limited', price=None, sizes=TOPS2,
         imgs=[crop('DRChHycAAy1_0', 0.5, 0.5), crop('DRChHycAAy1_1', 0.5, 0.5)],
         desc='Grey distressed hoodie — skull, broken heart, barbed wire and teardrops.',
         bullets=['Distressed hoodie', 'Skull & broken heart', 'Barbed-wire sleeve']),
    dict(slug='dont-shoot-the-messenger-crewneck', name='Don’t Shoot The Messenger', color='Royal / Yellow', cat='hoodies',
         drop='Don’t Shoot The Messenger', date='2025-11-20', status='limited', price=None, sizes=TOPS,
         imgs=[fit('DRSIEKygGJ6_0', 0.04)],
         desc='Very limited. Royal and yellow crewneck — OUTLAW Dept. 88, lips, skull, pistols and drip.',
         bullets=['Very limited', 'Sizes S – XL', 'OUTLAW Dept. 88 artwork']),
    dict(slug='club-outlaw-88-beanie', name='Club Outlaw 88 Beanie', color='Multi', cat='headwear',
         drop='Beanie SZN', date='2025-11-17', status='soldout', price=None, sizes=OS,
         imgs=[crop('DRKSqYZAJW5_0', 0.5, 0.5)],
         desc='Club Outlaw 1988 on one side, 88 on the other.',
         bullets=['Reversible graphics', 'Seven colourways']),
    dict(slug='varsity-edition-zip-hoodie-blue', name='Varsity Edition Zip Hoodie', color='Vintage Blue', cat='hoodies',
         drop='Varsity Edition', date='2025-10-03', status='soldout', price=None, sizes=TOPS2,
         imgs=[fit('DPWPgwIgJIY_0', 0.04), crop('DRdclAyDJvD_0', 0.5, 0.4), fit('DPWPgwIgJIY_1', 0.04)],
         desc='Vintage blue wash, hand-placed rhinestones, heavyweight, slight crop — true to size.',
         bullets=['Vintage blue', 'Hand-placed rhinestones', 'Heavyweight', 'Slight crop · true to size']),
    dict(slug='varsity-edition-zip-hoodie-yellow', name='Varsity Edition Zip Hoodie', color='Yellow', cat='hoodies',
         drop='Varsity Edition', date='2025-10-07', status='soldout', price=None, sizes=TOPS2,
         imgs=[fit('DPe9NbVgDTm_0', 0.04), fit('DPe9NbVgDTm_1', 0.04), crop('DPe9NbVgDTm_2', 0.5, 0.4)],
         desc='Yellow Varsity Edition zip — OUTLAW 1988 on the front, “OUTLAW Alumni · Bonnie and Clyde · Billy the Kid” on the back.',
         bullets=['Rhinestone details', 'Back: OUTLAW Alumni artwork', 'Heavyweight']),
    dict(slug='varsity-sweatsuit-black-tan', name='Varsity Track Suit', color='Black / Tan', cat='sets',
         drop='Varsity', date='2025-08-29', status='limited', price=None, sizes=TOPS,
         imgs=[fit('DN9Nr0Mgeh8_0', 0.04), crop('DN9Nr0Mgeh8_1', 0.5, 0.5)],
         desc='“I grew up in a city and know sometimes we had less.” Black and tan zip jacket and pants with the OUTLAW Apparel 1988 crest. True to size — size up for a bigger fit.',
         bullets=['Sizes S – XL', 'True to size (size up for a bigger fit)', 'Black / Tan']),

    # ───────── spring/summer 2025 ─────────
    dict(slug='hand-painted-dad-hat', name='Hand-Painted Dad Hat', color='Cream / Splatter', cat='headwear',
         drop='Loading', date='2025-08-01', status='oneofone', price=None, sizes=OS,
         imgs=[crop('DM050zPyqMM_2', 0.5, 0.45), crop('DM050zPyqMM_3', 0.5, 0.45)],
         desc='Some 1 of 1’s, new colour-waves. Hand-sprayed cap with the lightning OUTLAW logo.',
         bullets=['1 of 1', 'Hand painted', 'All limited']),
    dict(slug='rhinestone-cap-lavender', name='Rhinestone Cap', color='Cream / Lavender', cat='headwear',
         drop='Loading', date='2025-08-01', status='oneofone', price=None, sizes=OS,
         imgs=[crop('DM050zPyqMM_4', 0.5, 0.45)],
         desc='Cream crown, lavender brim, purple lightning OUTLAW and hand-set rhinestones.',
         bullets=['1 of 1', 'Rhinestone studs', 'Lavender brim']),
    dict(slug='outlaw-snapback-red', name='OUTLAW Snapback', color='Cream / Red', cat='headwear',
         drop='Snapback', date='2025-04-22', status='limited', price=None, sizes=OS,
         imgs=[crop('DIv4nuBRPLw_0', 0.5, 0.3), crop('DIv4nuBRPLw_3', 0.5, 0.3)],
         desc='Cream trucker snapback with a red brim and the lightning OUTLAW logo.',
         bullets=['Snapback', 'Cream / Red']),
    dict(slug='club-outlaw-tee-cream', name='Club Outlaw 1988 Tee', color='Cream / Orange', cat='tees',
         drop='Club Outlaw', date='2025-07-19', status='limited', price=None, sizes=TOPS2,
         imgs=[fit('DMTT2vJRo8c_0', 0.06), crop('DMTT2vJRo8c_1', 0.5, 0.5)],
         desc='Cream tee, orange logo — cropped, boxy, oversized fit. Limited quantities.',
         bullets=['Cropped · boxy · oversized', 'Limited quantities']),
    dict(slug='club-outlaw-2-panel-tee', name='Club Outlaw 2-Panel Tee', color='3 colourways', cat='tees',
         drop='Club Outlaw', date='2025-06-01', status='limited', price=None, sizes=TOPS2,
         colors=[('White / Light Blue', ''), ('Gray / Pink', ''), ('White / Gold', '')],
         imgs=[fit('DKVpqvBtwq3_0', 0.05), fit('DKVpqvBtwq3_1', 0.05), crop('DKVpqvBtwq3_2', 0.5, 0.5), crop('DKZ82aZgt3w_0', 0.5, 0.4)],
         desc='2-panel tee, cropped fit, unisex. Gray/Pink, White/Gold, White/Light Blue.',
         bullets=['2-panel construction', 'Cropped fit', 'Unisex']),
    dict(slug='windbreaker-jorts', name='Windbreaker Jorts', color='Black / White', cat='bottoms',
         drop='OUTLAW x HYDO', date='2025-08-04', status='soldout', price=None, sizes=['M'],
         imgs=[fit('DM8NmLZgzLW_0', 0.04)],
         desc='Only one pair, size medium. Hand-painted by @hydopicasso.',
         bullets=['1 of 1 · size M', 'Hand-painted by HYDO Picasso']),
    dict(slug='outlaw-x-hydo-reversed-stitch-sweatsuit', name='OUTLAW x HYDO Sweatsuit', color='Black · Light Grey', cat='sets',
         drop='OUTLAW x HYDO', date='2025-02-01', status='limited', price=None, sizes=TOPS2,
         colors=[('Black', ''), ('Light Gray / White', '')],
         imgs=[fit('DGLx9g8REI2_0', 0.04), fit('DFd7adXxZGJ_0', 0.04), crop('DFiwUbbxURO_0', 0.25, 0.5)],
         desc='Reversed stitched, 100% soft cotton. Double-pocket hoodie, wide straight-cut pants with 5 front pockets. Collab with HYDO Picasso.',
         bullets=['Reversed stitching', '100% soft cotton', 'Hoodie with double pockets', 'Wide straight leg · 5 front pockets']),
    dict(slug='distressed-cropped-hoodie', name='Distressed Cropped Hoodie', color='Acid Wash', cat='hoodies',
         drop='Risk Takers', date='2025-04-20', status='low', price=None, sizes=['M', 'L'],
         colors=[('Pink / Purple logo', '1 M · 1 L'), ('Black / White logo', '')],
         imgs=[fit('DIq3iL1xzsd_0', 0.05), fit('DCp3bG_RNip_0', 0.05)],
         desc='Boxy oversized fit, acid wash, distressed and cropped. Two colour-waves: acid wash pink with purple logo, acid wash black with white logo.',
         bullets=['Boxy oversized fit', 'Acid wash', 'Distressed · cropped']),

    # ───────── ARCHIVE · 2020 – 2024 ─────────
    dict(slug='embroidered-logo-sweatsuit-grey', name='Embroidered Logo Sweatsuit', color='Charcoal', cat='sets',
         drop='Very Limited', date='2024-10-19', status='archive', price=None, sizes=TOPS2,
         imgs=[fit('DBT_AWZRAGz_0', 0.04), crop('DBT_AWZRAGz_2', 0.5, 0.5)],
         desc='Very limited. Unisex sizes S – XXL, sky-blue heart OUTLAW embroidery.',
         bullets=['Unisex S – XXL', 'Embroidered logo']),
    dict(slug='lucky-star-sweatsuit', name='Lucky Star Sweatsuit', color='Forest / Yellow', cat='sets',
         drop='Lucky', date='2024-04-22', status='archive', price=None, sizes=TOPS2,
         imgs=[fit('C6E0Pn5xrXn_0', 0.04, box=(0.0, 0.0, 1.0, 0.92)), crop('C6E0Pn5xrXn_1', 0.5, 0.5)],
         desc='No-strings hoodie and scrunch-bottom sweatpants.',
         bullets=['No-strings hoodie', 'Scrunch-bottom sweatpants', 'S – XXL']),
    dict(slug='stacked-sweatsuit', name='Stacked Sweatsuit', color='Black Fade / Red', cat='sets',
         drop='5 Year Anniversary', date='2024-03-11', status='archive', price=None, sizes=TOPS2,
         imgs=[fit('C4Yni-PRKWH_0', 0.04), crop('C4Yni-PRKWH_1', 0.5, 0.4)],
         desc='Released 3/19 for the brand’s 5-year anniversary. Stacked sweats, S – XXL.',
         bullets=['5 Year Anniversary drop', 'Stacked fit', 'S – XXL']),
    dict(slug='windbreaker-trapsuit', name='Windbreaker TrapSuit', color='Orange/Black/White · Olive/Tan', cat='sets',
         drop='Tis Da SZN', date='2022-11-17', status='archive', price=85, sizes=['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
         colors=[('Orange / Black / White', ''), ('Two Tone Olive / Tan', '')],
         imgs=[fit('ClCo-GqLRVW_0', 0.04), fit('ClCo-GqLRVW_1', 0.04), crop('Coivx9NL1TO_0', 0.5, 0.45)],
         desc='3/4 zipper, wide leg, true to size (unisex). Two colour-waves.',
         bullets=['3/4 zip', 'Wide leg', 'True to size · unisex', 'S – XXXL']),
    dict(slug='tie-dye-hoodie', name='Tie-Dye Hoodie', color='Black / Multi', cat='hoodies',
         drop='Limited Edition', date='2021-02-25', status='archive', price=None, sizes=TOPS2,
         imgs=[crop('CLubvR8lTzq_0', 0.5, 0.5)],
         desc='“Action is the foundational key to all success.” Black tie-dye hoodie with the orange OUTLAW Apparel logo.',
         bullets=['Limited edition', 'Tie-dye']),
    dict(slug='black-red-sweatsuit', name='OUTLAW Sweatsuit', color='Black / Red', cat='sets',
         drop='2020', date='2020-12-05', status='archive', price=None, sizes=TOPS2,
         imgs=[fit('CIbe6KklAF4_0', 0.04)],
         desc='The black and red sweatsuit — OUTLAW Apparel on the hoodie, OUT 1988 on the leg.',
         bullets=['Hoodie + joggers', 'Black / Red']),
]

# editorial photos (lookbook, banners). key → (file, caption)
LOOKS = [
    ('sacrifice', 'DdT2Neuxrve_0', 'Sacrifice Ln / History Rd'),
    ('night', 'DfcC5F0m81m_0', 'Hustle your dreams off'),
    ('night2', 'DfcC5F0m81m_2', 'NBE'),
    ('bodega', 'DgLPtbZj7I0_0', 'Made in Bodega fashion show'),
    ('chinese', 'DdeLE7DEVGH_3', 'Against all odds'),
    ('navy', 'DdeLE7DEVGH_1', 'Varsity Collection'),
    ('mural', 'DSArNZcEXY6_2', 'Built off consistency'),
    ('mural2', 'DSArNZcEXY6_16', 'Global fashion'),
    ('shoot1', 'DWpYUPCFHwX_1', 'BTS video shoot'),
    ('shoot2', 'DWpYUPCFHwX_3', 'Styled by @_brickgrimes'),
    ('racing', 'DB4JGgMx4-Y_0', 'Cut off all the iffy ones'),
    ('graffiti', 'DFWCta9RZiH_0', 'Jersey City'),
    ('jacket', 'DFWCta9RZiH_1', 'OUTLAW graffiti'),
    ('yachty', 'DW4zKUUAZkq_0', 'Lil Yachty snatched 3 beanies'),
    ('nyfw', 'DOofWEjEXxF_1', 'NYFW'),
    ('nyfw2', 'DOofWEjEXxF_2', 'NYFW'),
    ('purple', 'DXg-UBZAGGC_0', 'Purple Brand flagship · 50 Howard St'),
    ('ayo', 'DT_h-d8jVum_0', 'AYO Boutique · Hagerstown'),
    ('showroom', 'CfkvEFqjv7o_0', 'Showroom · 351 MLK Dr, Jersey City'),
    ('club', 'DLAwTaCvrwZ_0', 'Fresshy Fresshy'),
    ('chair', 'DKZ82aZgt3w_1', 'Shine in the dark'),
    ('wall', 'DMLzBFcSoJN_2', 'Wall by @hydopicasso'),
    ('library', 'DRDl73oDY1l_0', 'Legacy'),
    ('flowers', 'DWrfFQPFARN_0', 'Flowers while you could still smell em'),
    ('hydo', 'DFiwUbbxURO_2', 'OUTLAW x HYDO'),
    ('lionenzo', 'DSArNZcEXY6_14', 'They just lessons'),
    ('police', 'DNvdBPTQM3C_0', 'Exactly who I think I am'),
    ('greenwall', 'DOTypAHgHl4_0', 'Club Outlaw 1988'),
    ('arena', 'DbaucBqkXtf_0', 'Might’ve been AI'),
    ('art', 'Dbq4mV8BvGi_0', 'Masterpiece standing in a room full of art'),
    ('dispensary', 'DZiyw97PFcu_0', 'Spread A Little Love · Jersey Dispensary'),
    ('trio', 'Coivx9NL1TO_0', 'Where life begins'),
]


def trim(im):
    """bbox of non-white content (flats on white)"""
    g = ImageOps.grayscale(im)
    bg = Image.new('L', g.size, 255)
    diff = ImageChops.difference(g, bg).point(lambda v: 255 if v > 18 else 0)
    return diff.getbbox() or (0, 0, im.width, im.height)


def render(spec, out):
    im = Image.open(f"{RAW}/{spec['f']}.jpg").convert('RGB')
    if spec.get('box'):
        l, t, r, b = spec['box']
        im = im.crop((int(l * im.width), int(t * im.height), int(r * im.width), int(b * im.height)))
    if spec['mode'] == 'fit':
        im = im.crop(trim(im))
        pad = spec['pad']
        bw, bh = W * (1 - 2 * pad), H * (1 - 2 * pad)
        s = min(bw / im.width, bh / im.height)
        im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.LANCZOS)
        c = Image.new('RGB', (W, H), 'white')
        c.paste(im, ((W - im.width) // 2, (H - im.height) // 2))
        im = c
    else:
        r = W / H
        z = spec.get('zoom', 1.0)
        if im.width / im.height > r:
            ch = im.height / z; cw = ch * r
        else:
            cw = im.width / z; ch = cw / r
        cx = min(max(spec['fx'] * im.width, cw / 2), im.width - cw / 2)
        cy = min(max(spec['fy'] * im.height, ch / 2), im.height - ch / 2)
        im = im.crop((int(cx - cw / 2), int(cy - ch / 2), int(cx + cw / 2), int(cy + ch / 2))).resize((W, H), Image.LANCZOS)
    im.save(out, 'WEBP', quality=82, method=6)


def main():
    pdir, ldir = f'{ROOT}/public/p', f'{ROOT}/public/lb'
    for d in (pdir, ldir):
        os.makedirs(d, exist_ok=True)
        for f in os.listdir(d):
            os.remove(f'{d}/{f}')
    out = []
    for p in P:
        imgs = []
        for i, s in enumerate(p['imgs']):
            name = f"{p['slug']}-{i + 1}.webp"
            render(s, f'{pdir}/{name}')
            imgs.append(f'/p/{name}')
        q = {k: v for k, v in p.items() if k != 'imgs'}
        q['images'] = imgs
        q['colors'] = [{'name': n, 'note': note} for n, note in p.get('colors', [])]
        out.append(q)
    looks = []
    for key, f, cap in LOOKS:
        im = Image.open(f'{RAW}/{f}.jpg').convert('RGB')
        im.thumbnail((1600, 1600), Image.LANCZOS)
        im.save(f'{ldir}/{key}.webp', 'WEBP', quality=80, method=6)
        looks.append({'key': key, 'src': f'/lb/{key}.webp', 'w': im.width, 'h': im.height, 'caption': cap})
    os.makedirs(f'{ROOT}/src/data', exist_ok=True)
    json.dump({'products': out, 'looks': looks}, open(f'{ROOT}/src/data/catalog.json', 'w'), ensure_ascii=False, indent=1)
    print(len(out), 'products,', sum(len(p['images']) for p in out), 'images,', len(looks), 'looks')


if __name__ == '__main__':
    main()
