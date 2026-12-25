// All products and all Amharic words live here.
const ROOMS=[
{id:'kitchens',one:'a kitchen',en:['Kitchens','Cabinets with smart storage, stone tops and glass doors with lights inside.',['Smart storage: every corner is used','Aluminium frame glass doors','Strong finish, made for daily cooking']],
 am:['ኪችን ካቢኔት','ብዙ ዕቃ የሚይዝ ካቢኔት፣ የድንጋይ ጠረጴዛ እና ውስጡ መብራት ያለው የመስታወት በር።',['እያንዳንዱ ጥግ ለዕቃ ማስቀመጫ ይውላል','በአልሙኒየም ፍሬም የተሰራ የመስታወት በር','ለዕለት ተዕለት ማብሰል የሚሆን ጠንካራ ስራ']],img:'kitchen'},
{id:'closets',one:'a closet',en:['Closets','Closets and walk-in closets with glass doors and lights.',['A place for clothes, shoes and bags','Aluminium frame glass doors','Lights inside every part']],
 am:['ቁምሳጥን','የመስታወት በር እና መብራት ያለው ቁምሳጥን እና የመልበሻ ክፍል።',['ለልብስ፣ ለጫማ እና ለቦርሳ የተለየ ቦታ','በአልሙኒየም ፍሬም የተሰራ የመስታወት በር','በሁሉም ክፍል ውስጥ መብራት']],img:'closet'},
{id:'tv-units',one:'a TV unit',en:['TV units','A TV wall that hangs, with lights and hidden storage.',['Hangs on the wall, so the floor is easy to clean','Hidden storage for small things','Ready for LED lights']],
 am:['የቲቪ ማስቀመጫ','ግድግዳ ላይ የሚሰቀል፣ መብራት እና የተደበቀ ዕቃ ማስቀመጫ ያለው።',['ግድግዳ ላይ ስለሚሰቀል ወለሉን ማጽዳት ቀላል ነው','ለትናንሽ ዕቃዎች የተደበቀ ማስቀመጫ','ለ LED መብራት የተዘጋጀ']],img:'tv'},
{id:'wanza-doors',one:'a Wanza door',en:['Wanza doors','Main doors made by hand from Wanza wood.',['Real Wanza wood','Made by hand','Made to the size of your door']],
 am:['የዋንዛ በር','ከዋንዛ እንጨት በእጅ የተሰራ የቤት ዋና በር።',['እውነተኛ የዋንዛ እንጨት','በእጅ የተሰራ','በቤትዎ በር ልክ የሚሰራ']],img:'door'},
{id:'stair-rails',one:'a stair rail',en:['Stair rails','Aluminium rails with tempered glass, beautiful and safe.',['Tempered glass: strong and safe','Aluminium that is light and strong','For stairs and balconies']],
 am:['የደረጃ መደገፊያ','በአልሙኒየም እና በቴምፐርድ መስታወት የተሰራ፣ ውብ እና አስተማማኝ።',['ቴምፐርድ መስታወት፦ ጠንካራ እና አስተማማኝ','ቀላል እና ጠንካራ አልሙኒየም','ለደረጃ እና ለበረንዳ']],img:'rail'}];
const KIT={door:{en:'Doors',am:'በር',o:[['wanza','Wanza wood','የዋንዛ እንጨት'],['white','Shiny white','የሚያብረቀርቅ ነጭ'],['beige','Soft beige','ቤዥ'],['green','Green','አረንጓዴ']]},
top:{en:'Stone top',am:'የድንጋይ ጠረጴዛ',o:[['light','Light','ነጣ ያለ'],['dark','Dark','ጥቁር']]},
glass:{en:'Glass on top doors',am:'የላይኛው በር መስታወት',o:[['smoke','Dark glass','ጥቁር መስታወት'],['clear','Clear glass','ንጹህ መስታወት'],['frost','Milky glass','ነጭ መስታወት']]}};
const EN={back:'Home',empty:'Empty',ready:'Finished',drag:'Move the line to see the room before and after',get:'What you get',ask:'Order this',next:'Next',open:'Open the doors',close:'Close the doors',mine:'Order this kitchen',copied:'Copied',
 m0:'Hello Posh Wood Work.',m1:x=>`I need: ${x}.`,m2:x=>`My home is in ${x}.`,m3:x=>`The wall is ${x} metres wide.`,m4:'Can you come and measure?',mk:(a,b,c)=>`I like this kitchen: ${a} doors, ${b} stone top, ${c}.`,and:' and '};
const AM={skip:'ወደ ስራዎቻችን ይሂዱ',n1:'ስራዎቻችን',n2:'ይዘዙ',n3:'አድራሻ',film:'ባዶ ክፍል ይለካል። ከዚያ ካቢኔት፣ በር፣ ጠረጴዛ እና መብራት ይገባል። በመጨረሻ ምሽት ሆኖ የኪችኑ መብራት ይበራል።',
h1:'ባዶ ክፍል አለዎት?<br>ኪችኑን እኛ እንሰራለን',h1p:'ወደ ታች ይሂዱና ይመልከቱ።',show:'አሳየኝ',done:'ኪችንዎ ዝግጁ ነው',choose:'ኪችንዎን ይምረጡ',
s1:'እንለካለን',s1p:'ቤትዎ መጥተን ክፍሉን እንለካለን።',s2:'እንሰራለን',s2p:'ካቢኔቱን በክፍልዎ ልክ እንሰራለን።',s3:'በሮቹን እንገጥማለን',s3p:'እንጨት፣ አልሙኒየም እና መስታወት፣ በምርጫዎ።',s4:'መብራቱን እናበራለን',s4p:'ኪችንዎ ለአገልግሎት ዝግጁ ነው።',
rh:'ሁሉም ክፍል ባዶ ሆኖ ይጀምራል',more:'ተጨማሪ ይመልከቱ',bh:'አንድ ቤት ወይም ሙሉ ህንጻ',bp:'በአዲስ አበባ ለሪል እስቴት ፕሮጀክቶችም እንሰራለን፣ እንገጥማለን።',b1:'ሆሴዕ ሪል እስቴት',b2:'ዴማ ሆፕ ሪል እስቴት',b3:'የእርስዎ ህንጻ',
yr:'ዓመት የእንጨት ስራ',wh:'በአልሙኒየም ፍሬም የተሰራ የመስታወት በር ወደ ኢትዮጵያ ያመጣን የመጀመሪያዎቹ እኛ ነን',wp:'ዛሬ እንጨት፣ አልሙኒየም እና መስታወት አዋህደን እንሰራለን። የአልሙኒየም መስኮት በቴምፐርድ መስታወት እና የካርቦን ፋይበር በርም እንሰራለን።',
oh:'ስለ ባዶ ክፍልዎ ይንገሩን',op:'ሦስት አጭር ጥያቄዎችን ይመልሱ። መልዕክቱን እኛ እንጽፍልዎታለን።',q1:'ምን ይፈልጋሉ?',q2:'ቤትዎ የት ነው?',q2p:'ምሳሌ፦ ቦሌ',q3:'የግድግዳው ስፋት በሜትር ስንት ነው?',q3p:'ምሳሌ፦ 4',sms:'በ SMS ይላኩ',copy:'መልዕክቱን ኮፒ ያድርጉ',
vh:'ወይም ይደውሉልን',v1:'ጀሞ 1',v1p:'የተባበሩት ማደያ ውስጥ',v2p:'ከጎላጎል አጠገብ፣ ኖህ ሪል እስቴት 3ኛ ፎቅ',map:'ካርታ ይክፈቱ',note:'ይህ ናሙና ድረ ገጽ ነው። ምስሎቹ 3D ናቸው። በእውነተኛ ስራ ፎቶዎች ይተካሉ።',
back:'መነሻ',empty:'ባዶ',ready:'ያለቀ',drag:'ክፍሉን በፊት እና በኋላ ለማየት መስመሩን ያንቀሳቅሱ',get:'የሚያገኙት',ask:'ይህን ይዘዙ',next:'ቀጣይ',open:'በሮቹን ይክፈቱ',close:'በሮቹን ይዝጉ',mine:'ይህን ኪችን ይዘዙ',copied:'ኮፒ ሆኗል',
 m0:'ሰላም ፖሽ የእንጨት ስራዎች።',m1:x=>`የምፈልገው፦ ${x}።`,m2:x=>`ቤቴ ${x} ነው።`,m3:x=>`ግድግዳው ${x} ሜትር ስፋት አለው።`,m4:'መጥታችሁ መለካት ትችላላችሁ?',mk:(a,b,c)=>`የመረጥኩት ኪችን፦ በር ${a}፣ ድንጋይ ${b}፣ ${c}።`,and:' እና '};
