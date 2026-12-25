// Every car on the site. Price is birr for one day, from Dallol's own posts. null = no price was posted.
// face: 1 = the picture looks right, -1 = it looks left. photo = a big photo for the car's page.
export const CARS=[
{id:'land-cruiser-v6',name:'Land Cruiser V6',price:14000,kind:'Big cars',face:1,colors:[['v6b','Black',1],['v6w','White',-1]],photo:'p-v6b'},
{id:'toyota-prado',name:'Toyota Prado',price:null,kind:'Big cars',face:-1,img:'prado',photo:'p-prado'},
{id:'byd-seagull',name:'BYD Seagull',price:3000,kind:'Small cars',electric:true,face:-1,img:'seagull'},
{id:'toyota-high-roof',name:'Toyota High Roof',price:null,kind:'Vans',face:-1,img:'highroof',photo:'p-highroof'},
{id:'suzuki-ertiga',name:'Suzuki Ertiga',price:3500,kind:'Family cars',face:-1,img:'ertiga'},
{id:'land-cruiser-v8',name:'Land Cruiser V8',price:14000,kind:'Big cars',face:-1,colors:[['v8b','Black',-1],['v8w','White',-1]],photo:'p-v8b'},
{id:'jac-electric',name:'JAC Electric',price:3000,kind:'Small cars',electric:true,face:-1,img:'jac'},
{id:'hilux-revo',name:'Hilux Revo',price:6500,kind:'Big cars',face:-1,img:'hilux',photo:'p-hiluxr'},
{id:'hyundai-starex',name:'Hyundai Starex',price:4000,kind:'Vans',face:1,img:'starex',photo:'p-starex'},
{id:'toyota-rush',name:'Toyota Rush',price:4000,kind:'Family cars',face:-1,img:'rush'},
{id:'byd-yuan-up',name:'BYD Yuan Up',price:5000,kind:'Family cars',electric:true,face:-1,img:'yuan'},
{id:'wuling-electric',name:'Wuling Electric',price:3500,kind:'Family cars',electric:true,face:-1,img:'wuling'},
{id:'jetour-dashing',name:'Jetour Dashing',price:5500,kind:'Family cars',face:-1,img:'dashing'},
{id:'vw-id4',name:'VW ID4',price:5000,kind:'Family cars',electric:true,face:-1,img:'id4'},
{id:'byd-song-plus',name:'BYD Song Plus',price:5500,kind:'Family cars',face:-1,img:'songplus'},
{id:'hyundai-creta',name:'Hyundai Creta',price:4500,kind:'Family cars',face:-1,img:'creta'},
{id:'land-cruiser-105',name:'Land Cruiser 105',price:null,kind:'Big cars',face:-1,img:'lc105',photo:'p-lc105'}
].map(c=>({...c,img:c.img||c.colors[0][0]}));
// Cars for the wedding line: side pictures that all look left. s = size against the longest car, f = where the flowers sit (% from left, % from top).
export const LINE=[
{img:'v8w',car:'land-cruiser-v8',label:'Land Cruiser V8',s:1,f:[7,23]},
{img:'id4',car:'vw-id4',label:'VW ID4',s:.92,f:[9,33]},
{img:'songplus',car:'byd-song-plus',label:'BYD Song Plus',s:.95,f:[9,28]},
{img:'creta',car:'hyundai-creta',label:'Hyundai Creta',s:.87,f:[9,24]},
{img:'prado',car:'toyota-prado',label:'Toyota Prado',s:.95,f:[10,28]},
{img:'lc105',car:'land-cruiser-105',label:'Land Cruiser 105',s:.98,f:[10,33]}];
export const PHONES=['0981 819 267','0902 397 727','0998 031 777'];
export const KINDS=['All cars','Small cars','Family cars','Big cars','Vans','Electric'];
