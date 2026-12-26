// The shop's facts, used by all three designs. Change them here.
const PHONE=['0983 131 616','0910 113 388'],tel=n=>'+251'+n.replace(/\s/g,'').slice(1);
const sms=t=>`sms:${tel(PHONE[0])}?body=${encodeURIComponent(t)}`;
const ADDRESS='Bole, Edna Mall, in front of the new stadium. Sadof Building, 2nd floor.',ADDRESS_AM='ቦሌ ኤድና ሞል አዲሱ ስታዲየም ፊት ለፊት ሳዶፍ ሕንፃ 2ኛ ፎቅ';
for(const e of document.querySelectorAll('[data-tel]'))e.innerHTML=PHONE.map(n=>`<a href="tel:${tel(n)}">${n}</a>`).join('');
for(const e of document.querySelectorAll('[data-address]'))e.innerHTML=`${ADDRESS}<br><span lang="am">${ADDRESS_AM}</span>`;
for(const e of document.querySelectorAll('[data-ask]'))e.href=sms(e.dataset.ask);
