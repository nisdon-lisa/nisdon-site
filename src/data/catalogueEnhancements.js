const SIZE_OPTIONS = [
  ['36', '4'], ['37', '5'], ['38', '6'], ['39', '7'], ['40', '7.5'], ['41', '8'],
  ['42', '9'], ['43', '10'], ['44', '11'], ['45', '11.5'], ['46', '12'],
].map(([china, usMen]) => ({ china, usMen }));

const PRODUCT_CONFIG = {
  '028': { upper: 'GREY SUEDE LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Grey and red', effect: 'hammer' },
  '029': { upper: 'BLACK MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and blue', effect: 'hammer' },
  '030': { upper: 'TAN SUEDE LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan and orange', effect: 'hammer' },
  '031': { upper: 'GREY SUEDE LEATHER + BREATHABLE MESH LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Grey', voltage: '10KV', effect: 'spark' },
  '032': { upper: 'BEIGE MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige', voltage: '10KV', effect: 'spark' },
  '033': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '034': { upper: 'BEIGE SUEDE LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige', voltage: '6KV', effect: 'spark' },
  '035': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and grey', voltage: '6KV', effect: 'spark' },
  '036': { upper: 'BEIGE SUEDE LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige', effect: 'hammer' },
  '037': { upper: 'BLACK MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '038': { upper: 'BROWN MICROFIBER LEATHER + OPEN BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', effect: 'hammer' },
  '039': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '040': { upper: 'BLACK MICROFIBER LEATHER + MOLDED SUPPORT PANELS', outsole: 'ANTI-STATIC WEAR-RESISTANT RUBBER OUTSOLE', colour: 'Black and orange', antistatic: true, effect: 'antistatic' },
  '041': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and grey', effect: 'hammer' },
  '042': { upper: 'TAN SUEDE LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan and black', voltage: '10KV', effect: 'spark' },
  '043': { upper: 'TAN SUEDE LEATHER + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '044': { upper: 'GREY MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Grey and beige', effect: 'hammer' },
  '045': { upper: 'TAN SUEDE LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '046': { upper: 'TAN SUEDE LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '047': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan and black', effect: 'hammer' },
  '048': { upper: 'BEIGE MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Beige', voltage: '10KV', effect: 'spark' },
  '049': { upper: 'TAN SUEDE LEATHER + DURABLE TEXTILE PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Tan', voltage: '10KV', effect: 'spark' },
  '050': { upper: 'KHAKI MICROFIBER LEATHER + OPEN MESH + REFLECTIVE DETAILS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Khaki', voltage: '6KV', effect: 'spark' },
  '051': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Tan and black', voltage: '6KV', effect: 'spark' },
  '052': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Tan and black', voltage: '6KV', effect: 'spark' },
  '053': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and grey', voltage: '6KV', effect: 'spark' },
  '054': { upper: 'GREY MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Grey and yellow', effect: 'hammer' },
  '055': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '056': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '057': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '058': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '059': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '060': { upper: 'TAN MICROFIBER LEATHER + BREATHABLE LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '061': { upper: 'BEIGE MICROFIBER LEATHER + BREATHABLE LINING', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige and black', heat: true, effect: 'heat' },
  '062': { upper: 'TAN MICROFIBER SUEDE + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '063': { upper: 'TAN MICROFIBER SUEDE + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '064': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '065': { upper: 'BEIGE MICROFIBER SUEDE + BREATHABLE LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige', voltage: '10KV', effect: 'spark' },
  '066': { upper: 'BEIGE MICROFIBER SUEDE + BREATHABLE LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige', voltage: '6KV', effect: 'spark' },
  '067': { upper: 'TAN MICROFIBER SUEDE + SIDE ZIPPER', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '068': { upper: 'BEIGE MICROFIBER SUEDE + SIDE ZIPPER', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige and black', voltage: '10KV', effect: 'spark' },
  '069': { upper: 'BEIGE MICROFIBER SUEDE + ELASTIC SIDE PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige', effect: 'hammer' },
  '070': { upper: 'TAN MICROFIBER SUEDE + ELASTIC SIDE PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '071': { upper: 'TAN MICROFIBER SUEDE + SIDE ZIPPER', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '072': { upper: 'BEIGE MICROFIBER SUEDE + HOOK-AND-LOOP CLOSURE', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige', voltage: '6KV', effect: 'spark' },
  '073': { upper: 'BROWN MICROFIBER SUEDE + SIDE ZIPPER', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', voltage: '6KV', effect: 'spark' },
  '074': { upper: 'TAN MICROFIBER SUEDE + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '075': { upper: 'TAN MICROFIBER SUEDE + ELASTIC SIDE PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '076': { upper: 'BEIGE MICROFIBER SUEDE + SIDE ZIPPER', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige', voltage: '6KV', effect: 'spark' },
  '077': { upper: 'ORANGE-BROWN MICROFIBER SUEDE + ELASTIC SIDE PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange-brown', effect: 'hammer' },
  '078': { upper: 'ORANGE-BROWN MICROFIBER SUEDE + ELASTIC SIDE PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Orange-brown and black', effect: 'hammer' },
  '079': { upper: 'PINK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Pink', effect: 'hammer' },
  '080': { upper: 'BROWN MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', effect: 'hammer' },
  '081': { upper: 'TAN MICROFIBER SUEDE + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '082': { upper: 'ORANGE SUEDE LEATHER + BREATHABLE LINING', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange', heat: true, effect: 'heat' },
  '083': { upper: 'ORANGE SUEDE LEATHER + PADDED COLLAR', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange', heat: true, effect: 'heat' },
  '084': {
    upper: 'ORANGE SUEDE LEATHER + PROTECTIVE FLAP',
    outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE',
    colour: 'Orange',
    heat: true,
    effect: 'heat',
    video: {
      src: '/media/product-084-heat-resistant-welding-test.mp4',
      poster: '/media/product-084-heat-resistant-welding-test-poster.jpg',
    },
  },
  '085': { upper: 'BROWN MICROFIBER LEATHER + BREATHABLE LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', effect: 'hammer' },
  '086': { upper: 'BROWN MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', effect: 'hammer' },
  '087': { upper: 'ORANGE SUEDE LEATHER + PROTECTIVE FLAP', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange', effect: 'hammer' },
  '088': { upper: 'ORANGE SUEDE LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange and black', effect: 'hammer' },
  '089': { upper: 'ORANGE SUEDE LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange and black', effect: 'hammer' },
  '090': { upper: 'ORANGE SUEDE LEATHER + PROTECTIVE FLAP', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Orange and black', effect: 'hammer' },
  '091': { upper: 'BLACK BREATHABLE MESH + MICROFIBER LEATHER OVERLAYS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black, grey and green', effect: 'hammer' },
  '092': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black', antistatic: true, effect: 'antistatic' },
  '093': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '094': { upper: 'TAN SUEDE LEATHER + PADDED COLLAR', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan and black', heat: true, effect: 'heat' },
  '095': { upper: 'TAN MICROFIBER SUEDE + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '096': { upper: 'RED-BROWN SUEDE LEATHER + BREATHABLE LINING', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Red-brown', heat: true, puncture: false, effect: 'heat' },
  '097': { upper: 'DARK BROWN SUEDE LEATHER + BREATHABLE LINING', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Dark brown', heat: true, puncture: false, effect: 'heat' },
  '098': { upper: 'DARK BROWN SUEDE LEATHER + PADDED COLLAR', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Dark brown', heat: true, puncture: false, effect: 'heat' },
  '099': { upper: 'BLUE DURABLE TEXTILE + MICROFIBER LEATHER OVERLAYS', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Blue and black', antistatic: true, effect: 'antistatic' },
  '100': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and yellow', effect: 'hammer' },
  '101': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and yellow', effect: 'hammer' },
  '102': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and yellow', effect: 'hammer' },
  '103': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '104': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '105': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '106': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and green', effect: 'hammer' },
  '107': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '108': { upper: 'BLACK MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and green', effect: 'hammer' },
  '109': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '110': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black and grey', antistatic: true, effect: 'antistatic' },
  '111': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black and grey', antistatic: true, effect: 'antistatic' },
  '112': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black and white', antistatic: true, effect: 'antistatic' },
  '113': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and grey', effect: 'hammer' },
  '114': { upper: 'BLACK MICROFIBER LEATHER + REINFORCED TOE COVER', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '115': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black and white', antistatic: true, effect: 'antistatic' },
  '116': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '117': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', heat: true, effect: 'heat' },
  '118': { upper: 'BLACK MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and green', effect: 'hammer' },
  '119': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and lime', effect: 'hammer' },
  '120': { upper: 'BLACK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and blue', voltage: '6KV', effect: 'spark' },
  '121': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '122': { upper: 'BLACK MICROFIBER LEATHER + PERFORATED VENTILATION', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '123': { upper: 'BLACK MICROFIBER LEATHER + METATARSAL PROTECTIVE FLAP', outsole: 'HEAT-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', heat: true, effect: 'heat' },
  '124': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '125': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '126': { upper: 'BLACK MICROFIBER LEATHER + PADDED COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '127': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and red', voltage: '6KV', effect: 'spark' },
  '128': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and red', voltage: '6KV', effect: 'spark' },
  '129': { upper: 'BLACK FLYKNIT TEXTILE + ROTARY DIAL CLOSURE', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '130': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and orange', effect: 'hammer' },
  '131': { upper: 'BLACK FLYKNIT TEXTILE + REFLECTIVE SUPPORT DETAILS', outsole: 'AIR-CUSHION SHOCK-ABSORBING OUTSOLE', colour: 'Black', effect: 'hammer' },
  '132': { upper: 'BLACK FLYKNIT TEXTILE + REFLECTIVE SUPPORT DETAILS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '133': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'ANTI-STATIC WEAR-RESISTANT RUBBER OUTSOLE', colour: 'Black and blue', antistatic: true, effect: 'antistatic' },
  '134': { upper: 'BLACK FLYKNIT TEXTILE + REINFORCED LACING PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '135': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and grey', effect: 'hammer' },
  '136': { upper: 'GREY FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Grey and blue', effect: 'hammer' },
  '137': { upper: 'BLUE FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Blue and black', voltage: '10KV', effect: 'spark' },
  '138': { upper: 'BLUE AND BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Blue, black and white', effect: 'hammer' },
  '139': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and grey', voltage: '6KV', effect: 'spark' },
  '140': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '141': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '142': { upper: 'BLACK AND RED FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and red', effect: 'hammer' },
  '143': { upper: 'BLACK AND ORANGE FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and orange', effect: 'hammer' },
  '144': { upper: 'BLACK AND LIME FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and lime', effect: 'hammer' },
  '145': { upper: 'TAN MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', effect: 'spark' },
  '146': { upper: 'GREY MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Grey', voltage: '6KV', effect: 'spark' },
  '147': { upper: 'BLACK FLYKNIT TEXTILE + ROTARY DIAL CLOSURE', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Black', antistatic: true, effect: 'antistatic' },
  '148': { upper: 'BEIGE FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Beige', voltage: '6KV', effect: 'spark' },
  '149': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black', voltage: '6KV', effect: 'spark' },
  '150': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and grey', voltage: '6KV', effect: 'spark' },
  '151': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and orange', effect: 'hammer' },
  '152': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and orange', effect: 'hammer' },
  '153': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black, grey and orange', effect: 'hammer' },
  '154': { upper: 'BEIGE FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'CUSHIONING EVA MIDSOLE + ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige and black', effect: 'hammer' },
  '155': { upper: 'BEIGE FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'CUSHIONING EVA MIDSOLE + ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige and grey', effect: 'hammer' },
  '156': { upper: 'GREEN FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'CUSHIONING EVA MIDSOLE + ANTI-SLIP RUBBER OUTSOLE', colour: 'Green and black', effect: 'hammer' },
  '157': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and blue', effect: 'hammer' },
  '158': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and lime', effect: 'hammer' },
  '159': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and lime', effect: 'hammer' },
  '160': { upper: 'BLACK FLYKNIT TEXTILE + ROTARY DIAL CLOSURE', outsole: 'AIR-CUSHION SHOCK-ABSORBING OUTSOLE', colour: 'Black and lime', effect: 'hammer' },
  '161': { upper: 'BLACK FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'CUSHIONING EVA MIDSOLE + ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and fluorescent lime', effect: 'hammer' },
  '162': { upper: 'BLACK AND OLIVE MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and olive', effect: 'hammer' },
  '163': { upper: 'GREY FLYKNIT TEXTILE + ROTARY DIAL CLOSURE', outsole: 'AIR-CUSHION SHOCK-ABSORBING OUTSOLE', colour: 'Grey and yellow', effect: 'hammer' },
  '164': { upper: 'GREY FLYKNIT TEXTILE + PADDED HIGH-CUT COLLAR', outsole: 'AIR-CUSHION SHOCK-ABSORBING OUTSOLE', colour: 'Grey and yellow', effect: 'hammer' },
  '165': { upper: 'GREY MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Grey and blue', effect: 'hammer' },
  '166': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and grey', effect: 'hammer' },
  '167': { upper: 'BLACK AND GREY FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and grey', effect: 'hammer' },
  '168': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black and white', effect: 'hammer' },
  '169': { upper: 'ORANGE MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Orange and black', effect: 'hammer' },
  '170': { upper: 'TAN MICROFIBER LEATHER + PADDED HIGH-CUT COLLAR', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan and black', effect: 'hammer' },
  '171': { upper: 'TAN MICROFIBER LEATHER + PADDED HIGH-CUT COLLAR', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', effect: 'hammer' },
  '172': { upper: 'PINK AND BLUE FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Pink and blue', effect: 'hammer' },
  '173': { upper: 'GREY FLYKNIT TEXTILE + MICROFIBER REINFORCEMENTS', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Grey and pink', effect: 'hammer' },
  '174': { upper: 'BEIGE AND PINK MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Beige and pink', effect: 'hammer' },
  '175': { upper: 'BEIGE MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Beige and yellow', effect: 'hammer' },
  '176': { upper: 'BEIGE MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Beige and black', effect: 'hammer' },
  '177': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '178': { upper: 'BLACK FLYKNIT TEXTILE + MOLDED SUPPORT PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '179': { upper: 'BLACK AND RED MICROFIBER LEATHER + BREATHABLE MESH', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and red', effect: 'hammer' },
  '180': { upper: 'GREY MICROFIBER SUEDE + BREATHABLE MESH', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Grey and black', effect: 'hammer' },
  '181': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', voltage: '10KV', warm: true, effect: 'spark' },
  '182': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', voltage: '6KV', warm: true, effect: 'spark' },
  '183': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black and yellow', warm: true, effect: 'hammer' },
  '184': { upper: 'GREY MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Grey and yellow', voltage: '6KV', warm: true, effect: 'spark' },
  '185': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and blue', warm: true, effect: 'hammer' },
  '186': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Black', voltage: '6KV', warm: true, effect: 'spark' },
  '187': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '188': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '189': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '190': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '191': { upper: 'TAN MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '192': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '193': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', voltage: '6KV', warm: true, effect: 'spark' },
  '194': { upper: 'BLACK MICROFIBER LEATHER + ELASTIC SIDE PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '195': { upper: 'BLACK MICROFIBER LEATHER + ELASTIC SIDE PANELS', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '196': { upper: 'BEIGE MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Beige', voltage: '6KV', warm: true, effect: 'spark' },
  '197': { upper: 'TAN MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'ANTI-STATIC SOLID INJECTED PU OUTSOLE', colour: 'Tan', antistatic: true, warm: true, effect: 'antistatic' },
  '198': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING + SIDE ZIPPER', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '199': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING + ELASTIC SIDE PANELS', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Tan', voltage: '6KV', warm: true, effect: 'spark' },
  '200': { upper: 'BROWN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'LIGHTWEIGHT CUSHIONING EVA OUTSOLE', colour: 'Brown', warm: true, effect: 'hammer' },
  '201': { upper: 'TAN MICROFIBER SUEDE + THERMAL WARM LINING', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Tan', warm: true, effect: 'hammer' },
  '202': { upper: 'BROWN MICROFIBER LEATHER + THERMAL WARM LINING + SIDE ZIPPER', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Brown', voltage: '6KV', warm: true, effect: 'spark' },
  '203': { upper: 'BLACK MICROFIBER LEATHER + THERMAL WARM LINING', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', warm: true, effect: 'hammer' },
  '204': { upper: 'BLACK MICROFIBER LEATHER + PULL-ON HIGH-CUT SHAFT', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '205': { upper: 'BLACK MICROFIBER LEATHER + PULL-ON HIGH-CUT SHAFT', outsole: 'WEAR-RESISTANT ANTI-SLIP RUBBER OUTSOLE', colour: 'Black', effect: 'hammer' },
  '206': { upper: 'BLACK MICROFIBER LEATHER + PULL-ON HIGH-CUT SHAFT', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black', effect: 'hammer' },
  '207': { upper: 'BLACK MICROFIBER LEATHER + EMBROIDERED HIGH-CUT SHAFT', outsole: 'SOLID ANTI-SLIP INJECTED PU OUTSOLE', colour: 'Black and orange', effect: 'hammer' },
};

const galleryLabels = [
  'clean-product', 'steel-toe', 'upper-material', 'outsole',
  'impact-test', 'puncture-test', 'special-function', 'detail',
];

const galleryLabels101Plus = [
  'clean-product', 'steel-toe', 'upper-material', 'outsole',
  'workplace', 'puncture-test', 'flexibility', 'pair-detail',
];

function buildGallery(model, config) {
  if (model === '031') {
    return [
      { image: '031-gallery-01-clean-product.jpg', alt: 'Product 031 clean white-background side profile showing the complete grey suede safety shoe' },
      { image: '031-gallery-02-upper-material.jpg', alt: 'Product 031 grey suede upper and reinforced stitching macro detail' },
      { image: '031-gallery-03-breathable-comfort.jpg', alt: 'Product 031 breathable padded mesh collar shown in a professional factory environment' },
      { image: '031-gallery-04-outsole.jpg', alt: 'Product 031 solid injected PU outsole and anti-slip tread detail' },
      { image: '031-gallery-05-impact-test.jpg', alt: 'Product 031 steel toe impact-resistance laboratory test presentation' },
      { image: '031-gallery-06-puncture-test.jpg', alt: 'Product 031 puncture-resistant midsole laboratory test presentation' },
      { image: '031-gallery-07-electrical-insulation-test.jpg', alt: 'Product 031 controlled electrical insulation laboratory test presentation' },
      { image: '031-gallery-08-slip-resistance-test.jpg', alt: 'Product 031 controlled wet-surface slip-resistance test presentation' },
    ];
  }
  if (model === '032') {
    return [
      { image: '032-gallery-01-clean-product.jpg', alt: 'Product 032 clean white-background side profile showing the complete beige safety shoe' },
      { image: '032-gallery-02-upper-material.jpg', alt: 'Product 032 perforated microfiber upper and reinforced stitching macro detail' },
      { image: '032-gallery-03-breathable-comfort.jpg', alt: 'Product 032 ventilated upper and honeycomb padded collar shown in a professional factory' },
      { image: '032-gallery-04-outsole.jpg', alt: 'Product 032 solid injected PU outsole and anti-slip tread detail' },
      { image: '032-gallery-05-impact-test.jpg', alt: 'Product 032 steel toe impact-resistance laboratory test presentation' },
      { image: '032-gallery-06-puncture-test.jpg', alt: 'Product 032 puncture-resistant midsole laboratory test presentation' },
      { image: '032-gallery-07-electrical-insulation-test.jpg', alt: 'Product 032 controlled electrical insulation laboratory test presentation' },
      { image: '032-gallery-08-slip-resistance-test.jpg', alt: 'Product 032 controlled wet-surface slip-resistance test presentation' },
    ];
  }
  if (model === '033') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'electrical-insulation-test', 'slip-resistance-test'];
    const descriptions = ['clean white-background side profile', 'microfiber and breathable mesh material detail', 'breathable collar comfort presentation', 'wear-resistant rubber outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled 6KV electrical insulation laboratory test', 'controlled wet-surface slip-resistance test'];
    return labels.map((label, index) => ({ image: `033-gallery-0${index + 1}-${label}.jpg`, alt: `Product 033 ${descriptions[index]}` }));
  }
  if (model === '034') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'electrical-insulation-test', 'slip-resistance-test'];
    const descriptions = ['clean white-background side profile', 'suede and breathable mesh material detail', 'breathable collar comfort presentation', 'wear-resistant rubber outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled 6KV electrical insulation laboratory test', 'controlled wet-surface slip-resistance test'];
    return labels.map((label, index) => ({ image: `034-gallery-0${index + 1}-${label}.jpg`, alt: `Product 034 ${descriptions[index]}` }));
  }
  if (model === '035') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'electrical-insulation-test', 'slip-resistance-test'];
    const descriptions = ['clean white-background side profile', 'microfiber and breathable mesh material detail', 'breathable collar comfort presentation', 'solid injected PU outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled 6KV electrical insulation laboratory test', 'controlled wet-surface slip-resistance test'];
    return labels.map((label, index) => ({ image: `035-gallery-0${index + 1}-${label}.jpg`, alt: `Product 035 ${descriptions[index]}` }));
  }
  if (model === '036') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'slip-resistance-test', 'flex-endurance-test'];
    const descriptions = ['clean white-background side profile', 'suede and breathable mesh material detail', 'breathable collar comfort presentation', 'solid injected PU outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled wet-surface slip-resistance test', 'controlled forefoot flex-endurance test'];
    return labels.map((label, index) => ({ image: `036-gallery-0${index + 1}-${label}.jpg`, alt: `Product 036 ${descriptions[index]}` }));
  }
  if (model === '037') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'electrical-insulation-test', 'slip-resistance-test'];
    const descriptions = ['clean white-background side profile', 'perforated microfiber upper material detail', 'padded collar comfort presentation', 'lightweight segmented EVA outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled 6KV electrical insulation laboratory test', 'controlled wet-surface slip-resistance test'];
    return labels.map((label, index) => ({ image: `037-gallery-0${index + 1}-${label}.jpg`, alt: `Product 037 ${descriptions[index]}` }));
  }
  if (model === '038') {
    const labels = ['clean-product', 'upper-material', 'breathable-comfort', 'outsole', 'impact-test', 'puncture-test', 'slip-resistance-test', 'flex-endurance-test'];
    const descriptions = ['clean white-background side profile', 'microfiber and open mesh material detail', 'breathable collar comfort presentation', 'wear-resistant rubber outsole detail', 'steel toe impact-resistance laboratory test', 'puncture-resistant midsole laboratory test', 'controlled wet-surface slip-resistance test', 'controlled forefoot flex-endurance test'];
    return labels.map((label, index) => ({ image: `038-gallery-0${index + 1}-${label}.jpg`, alt: `Product 038 ${descriptions[index]}` }));
  }
  if (model === '039') {
    return [
      { image: '039-gallery-01-clean-product.jpg', alt: 'Product 039 clean white-background three-quarter profile' },
      { image: '039-gallery-02-upper-material.jpg', alt: 'Product 039 black microfiber leather and breathable mesh detail outdoors' },
      { image: '039-gallery-03-breathable-comfort.jpg', alt: 'Product 039 breathable cushioned comfort at an outdoor loading dock' },
      { image: '039-gallery-04-midsole-side-support.jpg', alt: 'Product 039 side-profile cushioning and midsole support presentation outdoors without showing an unverified outsole tread' },
      { image: '039-gallery-05-outdoor-impact-test.jpg', alt: 'Product 039 controlled outdoor steel toe impact-protection test' },
      { image: '039-gallery-06-outdoor-puncture-test.jpg', alt: 'Product 039 controlled outdoor puncture-resistant midsole test' },
      { image: '039-gallery-07-outdoor-electrical-insulation-test.jpg', alt: 'Product 039 controlled outdoor 6KV electrical insulation demonstration' },
      { image: '039-gallery-08-outdoor-slip-resistance-test.jpg', alt: 'Product 039 wet outdoor loading-yard slip-resistance demonstration' },
    ];
  }
  if (model === '040') {
    return [
      { image: '040-gallery-01-clean-product.jpg', alt: 'Product 040 clean white-background three-quarter profile' },
      { image: '040-gallery-02-upper-material.jpg', alt: 'Product 040 black microfiber and molded support-panel material detail' },
      { image: '040-gallery-03-comfort.jpg', alt: 'Product 040 padded-collar comfort in an ESD workplace entrance' },
      { image: '040-gallery-04-midsole-side-support.jpg', alt: 'Product 040 visible heel cushioning sidewall and midsole support without unverified outsole tread' },
      { image: '040-gallery-05-outdoor-impact-test.jpg', alt: 'Product 040 controlled outdoor steel toe impact-protection test' },
      { image: '040-gallery-06-outdoor-puncture-test.jpg', alt: 'Product 040 controlled puncture-resistant midsole test with outsole tread concealed' },
      { image: '040-gallery-07-antistatic-resistance-test.jpg', alt: 'Product 040 professional anti-static resistance test at an ESD checkpoint' },
      { image: '040-gallery-08-wet-surface-traction.jpg', alt: 'Product 040 wet outdoor loading-yard traction demonstration' },
    ];
  }
  if (model === '041') {
    return [
      { image: '041-gallery-01-clean-product.jpg', alt: 'Product 041 clean white-background three-quarter profile' },
      { image: '041-gallery-02-upper-material.jpg', alt: 'Product 041 black microfiber, breathable mesh and reinforced stitching detail' },
      { image: '041-gallery-03-breathable-comfort.jpg', alt: 'Product 041 breathable padded-collar comfort at an outdoor distribution center' },
      { image: '041-gallery-04-side-support.jpg', alt: 'Product 041 heel insert and midsole side-support presentation without unverified outsole tread' },
      { image: '041-gallery-05-outdoor-impact-test.jpg', alt: 'Product 041 controlled outdoor steel toe impact-protection test' },
      { image: '041-gallery-06-outdoor-puncture-test.jpg', alt: 'Product 041 controlled puncture-resistant midsole test with outsole tread concealed' },
      { image: '041-gallery-07-wet-surface-traction.jpg', alt: 'Product 041 wet outdoor loading-yard traction demonstration' },
      { image: '041-gallery-08-flex-comfort.jpg', alt: 'Product 041 controlled forefoot flex and shift-comfort demonstration outdoors' },
    ];
  }
  if (model === '042') {
    return [
      { image: '042-gallery-01-clean-product.jpg', alt: 'Product 042 clean white-background three-quarter profile' },
      { image: '042-gallery-02-upper-material.jpg', alt: 'Product 042 tan suede, breathable mesh and reinforced toe material detail' },
      { image: '042-gallery-03-comfort.jpg', alt: 'Product 042 breathable comfort at an outdoor utility maintenance yard' },
      { image: '042-gallery-04-side-structure.jpg', alt: 'Product 042 midsole sidewall and heel-support presentation without unverified outsole tread' },
      { image: '042-gallery-05-impact-test.jpg', alt: 'Product 042 controlled outdoor steel toe impact-protection test' },
      { image: '042-gallery-06-puncture-test.jpg', alt: 'Product 042 controlled puncture-resistant midsole test with outsole tread concealed' },
      { image: '042-gallery-07-10kv-insulation-test.jpg', alt: 'Product 042 controlled professional 10KV electrical insulation demonstration' },
      { image: '042-gallery-08-wet-traction.jpg', alt: 'Product 042 wet outdoor utility-yard traction demonstration' },
    ];
  }
  const currentGalleryLabels = Number(model) >= 101 ? galleryLabels101Plus : galleryLabels;
  const special = config.voltage
    ? `${config.voltage.toLowerCase()} electrical insulation presentation`
    : config.antistatic
      ? 'anti-static construction presentation'
      : 'industrial workplace protection presentation';
  const altCopy = Number(model) >= 101 ? [
    `Product ${model} clean side profile showing the complete safety shoe construction`,
    `Product ${model} professional steel toe impact-protection test presentation`,
    `Product ${model} close-up showing ${config.upper.toLowerCase()}`,
    `Product ${model} outsole detail showing ${config.outsole.toLowerCase()}`,
    `Product ${model} safety shoes worn in a professional industrial workplace`,
    `Product ${model} puncture-resistant midsole demonstration above controlled test nails`,
    `Product ${model} forefoot flexibility and shift-comfort test presentation`,
    `Product ${model} matched pair showing lacing, collar, heel support and outsole construction`,
  ] : [
    `Product ${model} clean side profile showing the complete safety shoe construction`,
    `Product ${model} reinforced toe protection presentation for industrial work`,
    `Product ${model} close-up showing ${config.upper.toLowerCase()}`,
    `Product ${model} outsole detail showing ${config.outsole.toLowerCase()}`,
    `Product ${model} impact protection demonstration in an industrial setting`,
    `Product ${model} puncture-resistant midsole demonstration above sharp nails`,
    `Product ${model} ${special}`,
    `Product ${model} stitching, lacing, collar and material detail presentation`,
  ];
  return currentGalleryLabels.map((label, index) => ({ image: `${model}-gallery-${String(index + 1).padStart(2, '0')}-${label}.jpg`, alt: altCopy[index] }));
}

function buildEnhancement(model, config) {
  const hasPunctureProtection = config.puncture !== false;
  const electrical = config.voltage ? `${config.voltage} electrical insulation, ` : '';
  const staticControl = config.antistatic ? 'anti-static control, ' : '';
  const heatControl = config.heat ? 'heat-resistant outsole construction, ' : '';
  const warmControl = config.warm ? 'thermal warm lining, ' : '';
  const featureTitle = config.voltage ? `${config.voltage} Insulated` : config.antistatic ? 'Anti-Static' : config.heat ? 'Heat-Resistant' : config.warm ? 'Warm-Lined' : 'Steel Toe';
  const functionText = `STEEL TOE CAP${hasPunctureProtection ? ' + PUNCTURE-RESISTANT MIDSOLE' : ''}${config.voltage ? ` + ${config.voltage} ELECTRICAL INSULATION` : ''}${config.antistatic ? ' + ANTI-STATIC CONSTRUCTION' : ''}${config.heat ? ' + HEAT-RESISTANT OUTSOLE' : ''}${config.warm ? ' + THERMAL WARM LINING' : ''}`;
  const effect = config.effect === 'spark'
    ? { sparkEffect: true }
    : config.effect === 'antistatic'
      ? { antistaticEffect: true }
      : config.effect === 'heat'
        ? { heatEffect: true }
        : { hammerEffect: true };
  const outsoleKeyword = config.outsole.includes('PU ')
    ? 'PU Outsole'
    : config.outsole.includes('RUBBER')
      ? 'Rubber Outsole'
      : config.outsole.includes('AIR-CUSHION')
        ? 'Air-Cushion Outsole'
        : 'EVA Outsole';
  return {
    contentRevision: 2,
    name: `${config.colour} ${featureTitle} Safety Shoes${hasPunctureProtection ? ' with Puncture Protection' : ''}`,
    function: functionText,
    upperMaterial: config.upper,
    material: config.outsole,
    size: '36-46',
    sizeSystem: 'CHINA',
    sizeOptions: SIZE_OPTIONS,
    displayModel: `NSD-${model}`,
    hideConfigurationNote: true,
    ...(config.video ? { video: config.video } : {}),
    ...effect,
    gallery: buildGallery(model, config),
    isPlaceholder: false,
    tags: ['impact-puncture', ...(config.voltage ? ['insulation'] : []), ...(config.antistatic ? ['anti-static'] : []), ...(config.heat ? ['heat-resistant'] : []), ...(config.warm ? ['warm-lined'] : []), `${outsoleKeyword.split(' ')[0].toLowerCase()}-outsole`],
    highlights: [
      'Steel toe cap helps protect the forefoot from impact in demanding industrial work environments',
      hasPunctureProtection ? 'Puncture-resistant midsole helps protect against nails, metal fragments and sharp workplace debris' : 'Protective construction is focused on forefoot impact protection for the listed configuration',
      config.voltage ? `${config.voltage} electrical insulation configuration for applicable controlled electrical work` : config.antistatic ? 'Anti-static construction supports workplaces with specified static-control requirements' : config.heat ? 'Heat-resistant rubber outsole configuration supports applicable hot-surface work after requirement verification' : config.warm ? 'Thermal warm lining supports cold-weather and unheated-workplace comfort' : `${config.upper.toLowerCase()} balances durable support with practical shift-long comfort`,
      `${config.outsole.toLowerCase()} supports cushioning, stable footing and everyday industrial wear`,
    ],
    description: `Designed for factories, workshops, warehousing, construction support and general industrial use, NISDON model ${model} combines ${electrical}${staticControl}${heatControl}${warmControl}a steel toe cap${hasPunctureProtection ? ' and a puncture-resistant midsole' : ''} to help address the listed workplace risks. The ${config.upper.toLowerCase()} balances reinforcement, breathability and shift-long comfort. Its ${config.outsole.toLowerCase()} supports stable traction, cushioning and durable everyday wear. Confirm the applicable impact${hasPunctureProtection ? ', puncture' : ''}${config.voltage ? ', electrical-insulation' : ''}${config.antistatic ? ', anti-static' : ''}${config.heat ? ', heat-resistance' : ''} standards, certification scope, test reports and workplace requirements for the target market before ordering. OEM/ODM customization is available.`,
    seoTitle: `${featureTitle} Safety Shoes ${model} | ${hasPunctureProtection ? 'Puncture-Resistant ' : ''}${outsoleKeyword} Work Shoes`,
    seoDescription: `${config.colour} labour protection shoes with steel toe, ${hasPunctureProtection ? 'puncture-resistant midsole, ' : ''}${config.voltage ? `${config.voltage} insulation, ` : ''}${config.antistatic ? 'anti-static construction, ' : ''}${config.heat ? 'heat-resistant rubber outsole, ' : ''}${config.warm ? 'thermal warm lining, ' : ''}${config.upper.toLowerCase()} and ${outsoleKeyword.toLowerCase()}.`,
    seoKeywords: `${featureTitle} Safety Shoes, Steel Toe Safety Shoes, ${hasPunctureProtection ? 'Puncture-Resistant Work Shoes, ' : ''}Labour Safety Shoes, Labour Protection Shoes, Safety Work Shoes, Industrial Safety Footwear, PPE Safety Shoes, ${config.voltage ? `${config.voltage} Electrical Insulation Shoes, ` : ''}${config.antistatic ? 'Anti-Static Safety Shoes, ESD Work Shoes, ' : ''}${config.heat ? 'Heat-Resistant Safety Shoes, Welding Safety Shoes, ' : ''}${config.warm ? 'Winter Safety Shoes, Warm-Lined Work Boots, Cold Weather Safety Footwear, ' : ''}${outsoleKeyword} Safety Shoes, Factory Work Shoes, Construction Safety Shoes, OEM Safety Shoes`,
  };
}

export const catalogueEnhancements = Object.fromEntries(
  Object.entries(PRODUCT_CONFIG).map(([model, config]) => [model, buildEnhancement(model, config)]),
);

export const publishedGalleryModels = new Set(['028', '031', '032', '033', '034', '035', '036', '037', '038', '039', '040', '041', '042', '101', '151']);

export function enhanceCatalogue(catalogue) {
  return catalogue.map((product) => {
    const enhancement = catalogueEnhancements[product.model];
    if (!enhancement) return product;
    const enhanced = { ...product, ...enhancement };
    if (!publishedGalleryModels.has(product.model)) delete enhanced.gallery;
    return enhanced;
  });
}
