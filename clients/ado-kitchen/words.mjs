// All text on the website. English in `en`, Amharic in `am`.
export const V = 1; // raise after a change to site.css or site.js

// Ado Kitchen's own menu, 2026. [photo, English, Amharic, birr, f = fasting | m = not fasting, b = breakfast]
export const MENU = [
  [7, 'Ado special fasting breakfast', 'አዶ ስፔሻል የጾም ቁርስ', 750, 'f', 'b'],
  [15, 'Ado special breakfast', 'አዶ ስፔሻል የፍስክ ቁርስ', 1080, 'm', 'b'],
  [8, 'Chechebsa', 'ጨጨብሳ', 360, 'f', 'b'],
  [6, 'Kinche', 'ቂንጬ', 320, 'f', 'b'],
  [5, 'Dirkosh firfir', 'ድርቆሽ ፍርፍር', 470, 'f', 'b'],
  [9, 'Ambasha firfir', 'እንባሻ ፍርፍር', 360, 'f', 'b'],
  [12, 'Egg with meat', 'እንቁላል በስጋ', 560, 'm', 'b'],
  [52, 'Ambasha with honey', 'አምባሻ በማር', 410, 'f', 'b'],
  [33, 'Beyaynetu, 12 dishes', 'በያይነቱ ባለ 12', 1500, 'f'],
  [29, 'Beyaynetu, 8 dishes', 'በያይነቱ ባለ 8', 960, 'f'],
  [27, 'Ado special fasting lunch', 'አዶ የጾም ስፔሻል', 1400, 'f'],
  [22, 'Shiro', 'ሽሮ', 410, 'f'],
  [21, 'Tegabino', 'ተጋቢኖ', 470, 'f'],
  [23, 'Suf fitfit', 'ሱፍ ፍትፍት', 430, 'f'],
  [24, 'Gomen tibs', 'ጎመን ጥብስ', 640, 'f'],
  [25, 'Tomato lebleb', 'ቲማቲም ለብለብ', 410, 'f'],
  [34, 'Kitfo', 'ክትፎ', 1200, 'm'],
  [48, 'Ado special lunch with meat', 'አዶ የፍስክ ስፔሻል', 3700, 'm'],
  [38, 'Dry fried lamb tibs', 'የበከል ደረቅ ጥብስ', 1300, 'm'],
  [42, 'Chikina tibs', 'ጭቅና ጥብስ', 1100, 'm'],
  [35, 'Doro wot', 'ዶሮ ወጥ', 810, 'm'],
  [36, 'Gored gored', 'ጎሬድ ጎሬድ', 1050, 'm'],
  [43, 'Kikil', 'ቅቅል', 950, 'm'],
  [47, 'Lamb arrosto', 'በግ አሮስቶ', 1800, 'm'],
  [44, 'Dirkosh with quanta', 'ድርቆሽ በቋንጣ', 800, 'm'],
  [18, 'Bula with kitfo', 'ቡላ በክትፎ', 700, 'm'],
];
export const HOME_DISHES = [33, 38, 35, 22, 7, 52];

// The bowls on the event table. [picture, English, Amharic, f | m, turn in degrees]
export const BOWLS = [
  ['doro', 'Doro wot', 'ዶሮ ወጥ', 'm', -8], ['shiro', 'Shiro', 'ሽሮ', 'f', 0], ['gomen', 'Gomen', 'ጎመን', 'f', 10], ['tibs', 'Tibs', 'ጥብስ', 'm', -6],
  ['misir', 'Misir wot', 'ምስር ወጥ', 'f', 12], ['ayib', 'Ayib', 'አይብ', 'm', 0], ['atkilt', 'Atkilt', 'አትክልት', 'f', -10], ['firfir', 'Tibs firfir', 'ጥብስ ፍርፍር', 'm', 4],
  ['timatim', 'Timatim', 'ቲማቲም', 'f', 8], ['kik', 'Kik alicha', 'ክክ አልጫ', 'f', -6], ['gomensiga', 'Gomen besiga', 'ጎመን በስጋ', 'm', 0], ['suf', 'Suf fitfit', 'ሱፍ ፍትፍት', 'f', 6],
];

export const en = {
  name: 'Ado Kitchen', menu: 'Menu', events: 'Events', find: 'Find us', other: 'አማርኛ', birr: 'birr',
  t1: 'Ado Kitchen and Catering, Addis Ababa', t2: 'Menu and prices, Ado Kitchen', t3: 'Food for events, Ado Kitchen',
  desc: 'Ethiopian food for your event, and a restaurant open 24 hours in Bole, Lebu and Jemo.',
  h1: 'Set the table for your event.', lead: 'Touch a bowl to put the food on the table. Then send it to us and we tell you the price.',
  what: 'What is the event?', evs: ['Wedding', 'Baptism', 'Birthday', 'Office', 'Other'],
  guests: 'Guests', date: 'Date', ask: 'Ask for the price', fill: 'Fill the table:', fF: 'Fasting food', fM: 'Meat food', fA: 'Both',
  none: 'Touch a bowl on the table to choose food.', sum: '{e}, {g} guests, {n}', dish: '{n} dish', dishes: '{n} dishes',
  isFast: 'This is a fasting day.', makeFast: 'Use fasting food only',
  evH: 'We cook for the whole event.', evP: 'Weddings, baptisms, birthdays and office days. Fasting food, meat food, or both.', evA: 'See food for events',
  eatH: 'Or eat with us. We are open 24 hours.', kit: 'Kitfo with kocho, gomen and ayib. 1,200 birr', all: 'See the full menu',
  come: 'Come to us', bole: 'Next to Berhane Adere building.', map: 'Open the map', way: 'Call us for the way.', places: ['Bole', 'Lebu', 'Jemo'],
  callR: 'Restaurant', callC: 'Catering', foot: 'This is a sample website. The photos, food names and prices come from Ado Kitchen’s own menu.',
  menuH: 'What do you want to eat?', menuP: 'Touch a food to put it on your table.', show: 'Show', sAll: 'All food',
  gB: 'Breakfast', gF: 'Fasting food', gM: 'Food with meat', yours: 'Your table', empty: 'Your table is empty. Touch a food to put it here.',
  total: 'Total', where: 'Which restaurant?', order: 'Send your order', less: 'One less: ', more: 'One more: ', add: 'Put on the table: ',
  gH: 'How many people will eat?', plate: 'One plate here is 10 guests.', next: 'Now choose the food',
  setH: 'Start with a table', sets: [['Fasting table', 'No meat, no milk, no egg.'], ['Meat table', 'Doro wot, tibs, gomen besiga and more.'], ['Table for all', 'Fasting food and meat food together.']], use: 'Use this table',
  howH: 'How it works', how: [['Set the table', 'Choose the food, the guests and the date.'], ['Send it to us', 'We look at it and tell you the price.'], ['We bring the food', 'You enjoy the day with your guests.']],
  dEvent: 'Send this to Ado Kitchen', dOrder: 'Send your order', dNote: 'This is your message. Send it from your phone.', sms: 'Send by SMS', wa: 'Send on WhatsApp', copy: 'Copy the message', copied: 'Copied', noCopy: 'Please select the text and copy it', call: 'Call', close: 'Close',
  mEvent: 'Hello Ado Kitchen. I want food for my event.\nEvent: {e}\nGuests: {g}\nDate: {d}\nFood: {f}\nWhat is the price?', noDate: 'not sure yet', noFood: 'please help me choose',
  mOrder: 'Hello Ado Kitchen. I want to order food.\n{f}\nTotal: {t}\nRestaurant: {p}',
};

// Written by Claude: a native speaker must check it.
export const am = {
  name: 'አዶ ኪችን', menu: 'ሜኑ', events: 'ዝግጅት', find: 'አድራሻ', other: 'English', birr: 'ብር',
  t1: 'አዶ ኪችን እና ኬተሪንግ፣ አዲስ አበባ', t2: 'ሜኑ እና ዋጋ፣ አዶ ኪችን', t3: 'የዝግጅት ምግብ፣ አዶ ኪችን',
  desc: 'ለዝግጅትዎ የሚሆን የኢትዮጵያ ምግብ፣ እንዲሁም በቦሌ፣ ለቡ እና ጀሞ 24 ሰዓት ክፍት የሆነ ምግብ ቤት።',
  h1: 'የዝግጅትዎን ማዕድ ያዘጋጁ።', lead: 'ምግቡን ማዕድ ላይ ለማድረግ ሳህኑን ይንኩ። ከዚያ ይላኩልን፣ ዋጋውን እንነግርዎታለን።',
  what: 'ዝግጅቱ ምንድን ነው?', evs: ['ሠርግ', 'ክርስትና', 'ልደት', 'የቢሮ', 'ሌላ'],
  guests: 'እንግዶች', date: 'ቀን', ask: 'ዋጋ ይጠይቁ', fill: 'ማዕዱን ይሙሉ፦', fF: 'የጾም', fM: 'የፍስክ', fA: 'ሁለቱም',
  none: 'ምግብ ለመምረጥ ሳህን ይንኩ።', sum: '{e}፣ {g} እንግዶች፣ {n}', dish: '{n} ምግብ', dishes: '{n} ምግቦች',
  isFast: 'ይህ የጾም ቀን ነው።', makeFast: 'የጾም ምግብ ብቻ ይሁን',
  evH: 'ለሙሉ ዝግጅትዎ እናበስላለን።', evP: 'ለሠርግ፣ ለክርስትና፣ ለልደት እና ለቢሮ። የጾም፣ የፍስክ ወይም ሁለቱንም።', evA: 'የዝግጅት ምግብ ይመልከቱ',
  eatH: 'ወይም እኛ ጋር ይመገቡ። 24 ሰዓት ክፍት ነን።', kit: 'ክትፎ ከቆጮ፣ ጎመን እና አይብ ጋር። 1,200 ብር', all: 'ሙሉ ሜኑ ይመልከቱ',
  come: 'ይምጡ', bole: 'ከብርሃኔ አደሬ ሕንፃ አጠገብ።', map: 'ካርታውን ይክፈቱ', way: 'አቅጣጫ ለማወቅ ይደውሉልን።', places: ['ቦሌ', 'ለቡ', 'ጀሞ'],
  callR: 'ምግብ ቤት', callC: 'ኬተሪንግ', foot: 'ይህ ናሙና ድረ ገጽ ነው። ፎቶዎቹ፣ የምግብ ስሞቹ እና ዋጋዎቹ ከአዶ ኪችን ሜኑ የተወሰዱ ናቸው።',
  menuH: 'ምን መብላት ይፈልጋሉ?', menuP: 'ማዕድዎ ላይ ለማድረግ ምግቡን ይንኩ።', show: 'አሳይ', sAll: 'ሁሉም',
  gB: 'ቁርስ', gF: 'የጾም ምግብ', gM: 'የፍስክ ምግብ', yours: 'የእርስዎ ማዕድ', empty: 'ማዕድዎ ባዶ ነው። እዚህ ለማድረግ ምግብ ይንኩ።',
  total: 'ጠቅላላ', where: 'የትኛው ምግብ ቤት?', order: 'ትዕዛዝዎን ይላኩ', less: 'አንድ ቀንስ፦ ', more: 'አንድ ጨምር፦ ', add: 'ማዕድ ላይ አድርግ፦ ',
  gH: 'ስንት ሰው ይመገባል?', plate: 'እዚህ አንድ ሳህን 10 እንግዳ ነው።', next: 'አሁን ምግቡን ይምረጡ',
  setH: 'በዚህ ማዕድ ይጀምሩ', sets: [['የጾም ማዕድ', 'ሥጋ፣ ወተት እና እንቁላል የለውም።'], ['የፍስክ ማዕድ', 'ዶሮ ወጥ፣ ጥብስ፣ ጎመን በስጋ እና ሌሎችም።'], ['ለሁሉም የሚሆን ማዕድ', 'የጾም እና የፍስክ ምግብ አብረው።']], use: 'ይህን ማዕድ ይምረጡ',
  howH: 'እንዴት ይሠራል?', how: [['ማዕዱን ያዘጋጁ', 'ምግቡን፣ የእንግዶቹን ቁጥር እና ቀኑን ይምረጡ።'], ['ይላኩልን', 'አይተን ዋጋውን እንነግርዎታለን።'], ['ምግቡን እናመጣለን', 'እርስዎ ከእንግዶችዎ ጋር ቀኑን ይደሰቱ።']],
  dEvent: 'ይህን ለአዶ ኪችን ይላኩ', dOrder: 'ትዕዛዝዎን ይላኩ', dNote: 'ይህ የእርስዎ መልዕክት ነው። ከስልክዎ ይላኩት።', sms: 'በኤስኤምኤስ ይላኩ', wa: 'በዋትስአፕ ይላኩ', copy: 'መልዕክቱን ይቅዱ', copied: 'ተቀድቷል', noCopy: 'እባክዎ ጽሑፉን መርጠው ይቅዱ', call: 'ይደውሉ', close: 'ዝጋ',
  mEvent: 'ሰላም አዶ ኪችን። ለዝግጅቴ ምግብ እፈልጋለሁ።\nዝግጅት፦ {e}\nእንግዶች፦ {g}\nቀን፦ {d}\nምግብ፦ {f}\nዋጋው ስንት ነው?', noDate: 'ገና አልተወሰነም', noFood: 'እባክዎ በመምረጥ ያግዙኝ',
  mOrder: 'ሰላም አዶ ኪችን። ምግብ ማዘዝ እፈልጋለሁ።\n{f}\nጠቅላላ፦ {t}\nምግብ ቤት፦ {p}',
};
