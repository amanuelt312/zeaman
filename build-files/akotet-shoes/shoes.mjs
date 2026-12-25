// The shoes. Codes, prices and sizes are from the shop's public Telegram channel, t.me/akotetshoes.
// Names, kinds, colours and leather words are ours, from looking at the photos.
// One line per shoe: code | name | kind | colour | leather | price | smallest size | biggest size | background | extra
// extra: "photo" = there is a clean shop photo. "no 40" = the shop says it does not have that size.
const LIST = `
621|Brown Chelsea boot|Boots|Brown|Smooth leather|4900|39|43|#d9a88c|photo
580|Two-colour brogue|Lace-up|Sand|Suede and leather|4600|40|45|#d8bd94|photo
597|Black crocodile pattern boot|Boots|Black|Pressed leather|4900|39|43|#aeb9c9|photo
616|Tan suede Chelsea boot|Boots|Sand|Suede|4500|39|43|#e2b67a|photo
526|Olive suede boot|Boots|Green|Suede|4500|40|44|#bfc0a0|photo
614|Brown penny loafer|Slip-on|Brown|Smooth leather|4600|40|45|#c9b3a6|photo
639|Sand suede boot|Boots|Sand|Suede|4500|39|43|#e6cd92|photo
628|Brown cap-toe shoe|Lace-up|Brown|Suede and leather|4500|39|43|#c6bbae|photo
598|Brown crocodile pattern boot|Boots|Brown|Pressed leather|4900|39|43|#cbb9ab|photo
587|Dark blue suede loafer|Slip-on|Blue|Suede|4500|39|43|#a9b6d3|photo
619|Sand suede Chelsea boot|Boots|Sand|Suede|4500|39|43|#e8c79e|photo
590|Brown pattern shoe|Lace-up|Brown|Pressed leather|4600|39|43|#cdb8a9|photo
643|Black zip boot|Boots|Black|Smooth leather|4500|39|43|
524|Olive suede Chelsea boot|Boots|Green|Suede|4500|40|44|#c4c1a4|photo
574|Black slip-on with holes|Slip-on|Black|Smooth leather|4500|40|44|#b6bac4|photo
641|Black grained zip boot|Boots|Black|Grained leather|4600|40|44|
579|Stone suede loafer|Slip-on|Sand|Suede|4500|39|43|#cfc6b0|photo
623|Tan lace-up boot|Boots|Sand|Suede|4600|39|44|#e3b587|photo
449|Dark blue suede shoe|Lace-up|Blue|Suede|4600|39|44|
642|Black leather sneaker|Lace-up|Black|Smooth leather|4600|39|43|#b3b9c2|
633|Brown leather shoe|Lace-up|Brown|Smooth leather|4600|40|44|#d0b4a2|photo
622|Black Chelsea boot, light sole|Boots|Black|Smooth leather|4500|39|43|#b4bac6|photo
615|Dark green suede boot|Boots|Green|Suede|4600|39|44|
572|Dark brown brogue|Lace-up|Brown|Suede and leather|4600|40|45|#c8b6aa|photo
562|Olive suede shoe|Lace-up|Green|Suede|4500|39|43|#c3c2a3|
638|Black slip-on, thick sole|Slip-on|Black|Smooth leather|4600|40|44|
422|Brown suede boot|Boots|Brown|Suede|4500|39|43|
636|Black brogue with suede|Lace-up|Black|Suede and leather|4600|40|44|
485|Black lace-up boot|Boots|Black|Grained leather|4600|40|44|#b2b8c2|
600|Brown zip boot|Boots|Brown|Smooth leather|4900|39|43|
637|Black loafer, thick sole|Slip-on|Black|Grained leather|4600|39|43|
644|Dark suede zip boot|Boots|Brown|Suede|4500|39|43|#c2b8b2|
383|Dark blue suede Chelsea boot|Boots|Blue|Suede|4500|39|43|
429|Shiny black dress shoe|Lace-up|Black|Patent leather|4200|39|43|#b5b8bf|
531|Shiny brown Chelsea boot|Boots|Brown|Smooth leather|4500|39|43|
640|Black ankle boot|Boots|Black|Smooth leather|4600|40|44|#b3b9c3|
501|Black slip-on shoe|Slip-on|Black|Grained leather|4200|39|43|#b7b9be|photo
424|Brown shoe, sport sole|Lace-up|Brown|Smooth leather|4600|39|43|
416|Dark suede lace-up boot|Boots|Brown|Suede|4600|40|44|#bdb9a8|
610|Black boot, thick sole|Boots|Black|Smooth leather|4600|39|43|#b4b7bd|
536|Black suede boot, light sole|Boots|Black|Suede|4500|40|44|
586|Dark suede shoe, sport sole|Lace-up|Brown|Suede|4600|39|44|
603|Black suede Chelsea boot|Boots|Black|Suede|4500|39|43|
608|Brown shoe, light sole|Lace-up|Brown|Smooth leather|4500|39|43|
569|Black loafer with strap|Slip-on|Black|Smooth leather|4600|40|45|
595|Dark brown Chelsea boot|Boots|Brown|Smooth leather|4900|39|43|
591|Black woven pattern shoe|Lace-up|Black|Pressed leather|4600|39|43|
626|Dark suede brogue boot|Boots|Brown|Suede|4900|39|43|
632|Black lace-up, thick sole|Lace-up|Black|Smooth leather|4600|40|44|
520|Brown boot, light sole|Boots|Brown|Smooth leather|4500|39|43|
635|Black grained slip-on|Slip-on|Black|Grained leather|4600|40|44|
555|Dark brown suede Chelsea boot|Boots|Brown|Suede|4500|39|43|
582|Black suede and leather brogue|Lace-up|Black|Suede and leather|4600|40|45|
389|Brown boot, sport sole|Boots|Brown|Smooth leather|4600|39|44|
630|Black sneaker with suede|Lace-up|Black|Suede and leather|4600|39|43|
392|Dark brown short boot|Boots|Brown|Smooth leather|4500|39|43|
380|Dark brown loafer|Slip-on|Brown|Smooth leather|4200|39|44|
601|Black zip boot, brown heel|Boots|Black|Smooth leather|4900|39|43|
557|Dark brown suede shoe|Lace-up|Brown|Suede|4500|39|43|
546|Black brogue boot|Boots|Black|Pressed leather|4600|39|43|
585|Dark brown shoe, grey line|Lace-up|Brown|Smooth leather|4600|40|45|
556|Dark brown suede boot|Boots|Brown|Suede|4500|39|43|
629|Black lace-up sneaker|Lace-up|Black|Smooth leather|4600|39|43|
554|Dark brown zip boot|Boots|Brown|Smooth leather|4600|39|43|
444|Dark brown dress shoe|Lace-up|Brown|Smooth leather|4200|39|43|
588|Dark suede boot, light sole|Boots|Brown|Suede|4500|39|43|
631|Black grained sneaker|Lace-up|Black|Grained leather|4600|39|43|
613|Black Chelsea boot, tan sole|Boots|Black|Smooth leather|4500|39|43|
570|Brown leather brogue|Lace-up|Brown|Smooth leather|4600|40|45|
395|Black boot, sport sole|Boots|Black|Smooth leather|4600|39|44|
634|Black leather brogue|Lace-up|Black|Smooth leather|4600|40|44|
612|Black suede boot|Boots|Black|Suede|4500|39|43|
627|Black grained shoe, light sole|Lace-up|Black|Grained leather|4500|39|43|
609|Black boot with folds|Boots|Black|Grained leather|4200|39|43|
604|Black suede shoe|Lace-up|Black|Suede|4500|39|43|
624|Black Chelsea boot, brown sole|Boots|Black|Grained leather|4500|39|43|
573|Black brogue, grey line|Lace-up|Black|Smooth leather|4600|40|45|
519|Black boot, light sole|Boots|Black|Smooth leather|4500|39|43|
435|Black shoe, sport sole|Lace-up|Black|Smooth leather|4600|39|44|
605|Black Chelsea boot, thin line|Boots|Black|Smooth leather|4200|39|43|
625|Black lace-up shoe|Lace-up|Black|Smooth leather|4600|39|43|
611|Black zip boot, grey line|Boots|Black|Grained leather|4600|40|45|
567|Black wing-tip shoe|Lace-up|Black|Smooth leather|4600|39|43|
547|Smooth black zip boot|Boots|Black|Smooth leather|4600|39|43|
589|Black grained lace-up|Lace-up|Black|Grained leather|4500|39|43|
594|Black grained short boot|Boots|Black|Grained leather|4500|39|43|
571|Black shoe, grey line|Lace-up|Black|Smooth leather|4600|40|45|
487|Black Chelsea boot, orange line|Boots|Black|Grained leather|4500|39|43|
593|Plain black shoe|Lace-up|Black|Smooth leather|4500|39|43|
425|Black dress boot|Boots|Black|Smooth leather|4200|39|43|
620|Black short boot, brown sole|Boots|Black|Grained leather|4500|39|43|
618|Black shoe, light sole|Lace-up|Black|Smooth leather|4500|39|43|
599|Black lace-up boot, grey line|Boots|Black|Smooth leather|4600|40|45|
602|Black grained Chelsea boot|Boots|Black|Grained leather|4500|39|43|
592|Black short boot|Boots|Black|Smooth leather|4500|39|43|
596|Black Chelsea boot, brown heel|Boots|Black|Smooth leather|4900|39|43|
352|Black lace-up dress boot|Boots|Black|Smooth leather|4200|39|43||no 40
448|Black zip boot, thin line|Boots|Black|Grained leather|4200|39|43|`;

const BACK = { Black: ['#b4bfcd', '#c9bfb1', '#b9c4b6', '#c3bcd0', '#c6c0b4', '#afc3c6'], Brown: ['#d6b49c', '#c9bda9', '#d3bd9c', '#cbb3ab'], Blue: ['#aebbd6'], Green: ['#bcc5a6'], Sand: ['#e6cd9f'] };
const turn = {};
export const SHOES = LIST.trim().split('\n').map(line => {
  const [code, name, kind, colour, leather, price, from, to, back, extra = ''] = line.split('|');
  const no = +(extra.match(/no (\d+)/)?.[1] || 0), list = BACK[colour];
  const n = turn[colour] = (turn[colour] ?? -1) + (back ? 0 : 1);
  return { code: +code, name, kind, colour, leather, price: +price, back: back || list[Math.max(0, n) % list.length], photo: extra.includes('photo'),
    sizes: Array.from({ length: to - from + 1 }, (_, i) => +from + i).filter(z => z !== no) };
});
export const KINDS = ['Boots', 'Lace-up', 'Slip-on'];
export const COLOURS = [['Black', '#1b1a1c'], ['Brown', '#5d3a27'], ['Sand', '#cda06a'], ['Green', '#59603f'], ['Blue', '#28344f']];
// Spelling of the addresses in English is ours: the channel writes them in Amharic.
export const SHOPS = [
  ['Salite Mehret', 'Addis Ababa', '4N Building, first floor, shop 105', 'Salite Mehret 4N Building Addis Ababa'],
  ['Jemo 1', 'Addis Ababa', 'Sun Moon Star Mall, first floor, shop 23', 'Jemo 1 Sun Moon Star Mall Addis Ababa'],
  ['Bahir Dar', 'Kebele 04, Piassa', 'Yeshi Buna building, second floor, shop 214', 'Bahir Dar Kebele 04 Piassa Building'],
  ['Hawassa', 'Alamura', 'Amnen Shopping Centre, shop 16', 'Hawassa Alamura Full Gospel Church']];
