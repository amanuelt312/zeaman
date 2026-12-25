// All facts and words of the site. Change them here.
const PHONE=['0974 444 555','0954 444 555'],tel=n=>'+251'+n.replace(/\s/g,'').slice(1);
const ORDER=[5,12,3,7,4,13,11];
// name, name in the middle of a sentence, Amharic name, swatch, page background, page text
const COLOURS={
 cream:['Cream','ክሬም','#d9cbb4','#e6dac6','#241d14'],
 grey:['Grey','ግራጫ','#8d9094','#565a5e','#fff'],
 navy:['Blue','ሰማያዊ','#1f3558','#1b2c4a','#fff'],
 green:['Green','አረንጓዴ','#35553f','#2c4835','#fff'],
 rust:['Orange','ብርቱካናማ','#a94f2b','#8c3f22','#fff'],
 rose:['Pink','ሮዝ','#c49a91','#d8b5ad','#2b1a17']};
// short line, then three things you can see on the sofa
const SOFAS={
 5:{en:['Tall lines on the back',['Tall soft lines on the back and the arms','Low and long, with a wood line below','Round arms you can rest your head on']],am:['ጀርባው ላይ ረጃጅም መስመሮች',['ጀርባው እና እጀታው ላይ ረጃጅም ለስላሳ መስመሮች','ረጅም እና ዝቅ ያለ፣ ከታች የእንጨት መስመር ያለው','ጭንቅላት የሚያሳርፉበት ክብ እጀታ']]},
 12:{en:['Round and soft',['Round on every side, no sharp corners','Thick, soft fabric','Thin black metal legs']],am:['ክብ እና ለስላሳ',['በሁሉም ጎን ክብ፣ ሹል ጥግ የሌለው','ወፍራም እና ለስላሳ ጨርቅ','ቀጭን ጥቁር የብረት እግር']]},
 3:{en:['Big loose cushions',['Big back cushions','A soft pillow on top of each arm','A dark wood line on the side']],am:['ትልልቅ ትራሶች',['ትልልቅ የጀርባ ትራሶች','በእያንዳንዱ እጀታ ላይ ለስላሳ ትራስ','በጎኑ ላይ ጥቁር የእንጨት መስመር']]},
 7:{en:['Buttons on the arms',['Deep buttons on the front of the arms','Soft folded lines on the side','A wood strip and wood legs']],am:['እጀታው ላይ ቁልፎች',['በእጀታው ፊት ላይ ጥልቅ ቁልፎች','በጎኑ ላይ ለስላሳ እጥፋት መስመሮች','የእንጨት መስመር እና የእንጨት እግር']]},
 4:{en:['Wood on the sides',['A wide piece of wood on each arm','A high place to rest your head','Soft lines across the back']],am:['ጎኑ ላይ እንጨት',['በእያንዳንዱ እጀታ ላይ ሰፊ እንጨት','ጭንቅላት ማሳረፊያው ከፍ ያለ','ጀርባው ላይ ለስላሳ መስመሮች']]},
 13:{en:['Wood in the arms',['A curved piece of wood inside each arm','Arms as soft as a pillow','Wood legs that open outwards']],am:['እጀታው ውስጥ እንጨት',['በእያንዳንዱ እጀታ ውስጥ የታጠፈ እንጨት','እንደ ትራስ ለስላሳ እጀታ','ወደ ውጭ የተከፈተ የእንጨት እግር']]},
 11:{en:['Clean and simple',['A plain shape with nothing extra','Big round arms','A wood post on the front of each arm']],am:['ንጹህ እና ቀላል',['ቀላል ቅርጽ፣ ምንም ያልበዛበት','ትልቅ ክብ እጀታ','በእያንዳንዱ እጀታ ፊት ላይ የእንጨት ምሰሶ']]}};
const NEED={one:['One sofa','አንድ ሶፋ'],chairs:['Sofa and chairs','ሶፋ እና ወንበሮች'],full:['Sofa, chairs and table','ሶፋ፣ ወንበሮች እና ጠረጴዛ']};
const EN={skip:'Go to the sofas',n1:'Sofas',n2:'Order',n3:'Visit',lang:'አማርኛ',h1:'See your sofa in your colour',h1p:'Choose a sofa. Then choose a colour. We make it for you in Addis Ababa.',cs:'Choose a sofa',cc:'Choose a colour',ask:'Ask the price',look:'See more of this sofa',
 bh:'One sofa, six colours',bp:'Touch a colour to see more of it.',mh:'Chairs and tables to go with it',m1:'Round chairs, made for Fancy 12',m2:'High back chairs',m3:'Chairs with wood legs',m4:'Small side table in wood',
 oh:'Ask us the price',op:'Choose what you want. We write the message for you. You only press send.',o1:'Which sofa?',o2:'Which colour?',o3:'What do you need?',o4:'Where is your home?',ph:'Example: Bole',msg:'Your message',send:'Send by SMS',copy:'Copy the message',copied:'Copied',call:'or call',
 vh:'Come and sit on them',v1:'Showroom',v1p:'Gerji, Addis Ababa',v2:'Factory',v2p:'Jemo, Addis Ababa',tik:'See us on TikTok',foot:'Sample website by zeaman digital. Photos: Fancy Sofa. The colours are changed on a computer, so real fabric can look a little different.',
 home:'All sofas',close:'Look closer',next:'Next sofa',
 inC:(s,c)=>`Fancy ${s} in ${c.toLowerCase()}`,all:c=>`All seven sofas in ${c.toLowerCase()}`,text:(s,c,n,h)=>`Hello Fancy Sofa. I like Fancy ${s} in ${c.toLowerCase()}. I need: ${n.toLowerCase()}.${h?` My home is in ${h}.`:''} How much is it?`};
const AM={skip:'ወደ ሶፋዎቹ ይሂዱ',n1:'ሶፋዎች',n2:'ይዘዙ',n3:'አድራሻ',lang:'English',h1:'ሶፋዎን በሚወዱት ቀለም ይዩት',h1p:'ሶፋ ይምረጡ። ከዚያ ቀለም ይምረጡ። አዲስ አበባ ውስጥ እንሰራልዎታለን።',cs:'ሶፋ ይምረጡ',cc:'ቀለም ይምረጡ',ask:'ዋጋ ይጠይቁ',look:'ይህን ሶፋ በደንብ ይዩት',
 bh:'አንድ ሶፋ፣ ስድስት ቀለም',bp:'በደንብ ለማየት ቀለሙን ይንኩ።',mh:'አብረው የሚሄዱ ወንበሮች እና ጠረጴዛዎች',m1:'ለፋንሲ 12 የተሰሩ ክብ ወንበሮች',m2:'ጀርባቸው ከፍ ያሉ ወንበሮች',m3:'የእንጨት እግር ያላቸው ወንበሮች',m4:'ትንሽ የእንጨት ጠረጴዛ',
 oh:'ዋጋ ይጠይቁን',op:'የሚፈልጉትን ይምረጡ። መልዕክቱን እኛ እንጽፍልዎታለን። እርስዎ መላክ ብቻ ነው።',o1:'የትኛው ሶፋ?',o2:'ምን ቀለም?',o3:'ምን ይፈልጋሉ?',o4:'ቤትዎ የት ነው?',ph:'ምሳሌ፦ ቦሌ',msg:'መልዕክትዎ',send:'በSMS ይላኩ',copy:'መልዕክቱን ኮፒ ያድርጉ',copied:'ኮፒ ሆኗል',call:'ወይም ይደውሉ',
 vh:'መጥተው ይቀመጡባቸው',v1:'ማሳያ ክፍል',v1p:'ገርጂ፣ አዲስ አበባ',v2:'ፋብሪካ',v2p:'ጀሞ፣ አዲስ አበባ',tik:'ቲክቶክ ላይ ይዩን',foot:'ይህ በzeaman digital የተሰራ ናሙና ድረ ገጽ ነው። ፎቶዎች፦ ፋንሲ ሶፋ። ቀለሞቹ በኮምፒውተር የተቀየሩ ስለሆኑ እውነተኛው ጨርቅ ትንሽ ሊለይ ይችላል።',
 home:'ሁሉም ሶፋዎች',close:'ጠጋ ብለው ይዩት',next:'ቀጣይ ሶፋ',
 inC:(s,c)=>`ፋንሲ ${s} በ${c} ቀለም`,all:c=>`ሰባቱም ሶፋዎች በ${c} ቀለም`,text:(s,c,n,h)=>`ሰላም ፋንሲ ሶፋ። ፋንሲ ${s} በ${c} ቀለም ወድጄዋለሁ። የምፈልገው፦ ${n}።${h?` ቤቴ ${h} ነው።`:''} ዋጋው ስንት ነው?`};
