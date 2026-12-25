// The lamps on the website. Change a name, price, height, text or photo here and every page follows.
// id: used in the link. model: the 3D lamp in lamps.js. tall: metres. photos: files in img/, first one is the cover.
// closeLeft: puts the close-up text on the left, for lamps whose trunk would cover it. shade: only if it is not plain kacha fibre.
export const products = [
  { id: 'petal', name: 'Petal', birr: 12800, tall: 2.1, model: 'petal', photos: [46, 44, 45],
    line: 'A tall branch that leans over your sofa, with a shade shaped like a flower.',
    close: ['The shade opens like a flower', 'Light falls out below its curved edge, and the kacha threads glow above.'] },
  { id: 'drum', name: 'Drum', birr: 11700, tall: 2.3, model: 'crane', closeLeft: true, photos: [121, 126, 127],
    line: 'A thin zigzag branch with one shade hanging from its tip.',
    close: ['The shade hangs from the branch', 'Cords hold it in the air, so it moves. Pull the switch and watch it swing.'] },
  { id: 'curve', name: 'Curve', birr: 15900, tall: 1.7, model: 'snake', photos: [188, 187, 192],
    line: 'The trunk curls from side to side on its way up to the light.',
    close: ['Yellow threads, warm light', 'The shade turns the bulb the colour of late afternoon.'] },
  { id: 'black', name: 'Black', birr: 23300, tall: 2.3, model: 'black', photos: [141, 137, 138],
    line: 'A black tree with three arms and a shade on each one.',
    close: ['Three shades in three sizes', 'Dark threads keep the glow soft and send long stripes up the wall.'] },
  { id: 'simple', name: 'Simple', birr: 13700, tall: 1.7, model: 'crook', photos: [157, 156, 153],
    line: 'One bend and one shade. It stands well beside a chair or a dining table.',
    close: ['A clear, calm glow', 'Yellow kacha threads spread the light evenly around the room.'] },
  { id: 'trio', name: 'Trio', birr: 24900, tall: 2.3, model: 'twin', closeLeft: true, photos: [196, 195, 198],
    line: 'A pale branch wound with cord, carrying three hanging shades.',
    close: ['Three shades at three heights', 'One big shade and two small ones share the light across the room.'] },
  { id: 'antler', name: 'Antler', birr: 14500, tall: 1.7, model: 'antler', photos: [174, 166, 167],
    line: 'Its arms spread like antlers, and the shade stands between them.',
    close: ['Light on the wood', 'The shade sits just above the arms, so you see every knot at night.'] },
  { id: 'pair', name: 'Pair', birr: 15900, tall: 2.7, model: 'pair', shade: 'Kacha fibre, and one woven lantern', photos: [115, 111, 119],
    line: 'Two branches, two different shades and a small tray for your cup.',
    close: ['Two shades, two kinds of light', 'The woven lantern glows all around. The wide shade sends its light down.'] },
];
