// أوقات الصلاة — حساب فلكي محلي (خوارزمية PrayTimes المعيارية)
const PT=(()=>{const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r),tan=x=>Math.tan(x*r),asin=x=>Math.asin(x)/r,acos=x=>Math.acos(x)/r,acot=x=>Math.atan(1/x)/r,atan2=(y,x)=>Math.atan2(y,x)/r;
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
const M={mwl:{n:'رابطة العالم الإسلامي',f:18,i:17},egypt:{n:'الهيئة المصرية',f:19.5,i:17.5},makkah:{n:'أم القرى',f:18.5,i:'90m'},isna:{n:'أمريكا الشمالية',f:15,i:15},karachi:{n:'كراتشي',f:18,i:18}};
function sun(jd){const D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-.00000036*D;
 const RA=fix(atan2(cos(e)*sin(L),cos(L))/15,24);return{d:asin(sin(e)*sin(L)),eq:q/15-RA}}
function times(date,lat,lng,method){const m=M[method]||M.mwl,y=date.getFullYear(),mo=date.getMonth()+1,da=date.getDate();
 let Y=y,Mo=mo;if(Mo<=2){Y--;Mo+=12}const A=Math.floor(Y/100),B=2-A+Math.floor(A/4);
 const jd=Math.floor(365.25*(Y+4716))+Math.floor(30.6001*(Mo+1))+da+B-1524.5-lng/(15*24);
 const tz=-new Date(y,mo-1,da,12).getTimezoneOffset()/60;
 const noon=t=>{const s=sun(jd+t/24);return fix(12-s.eq,24)};
 const at=(ang,t,ccw)=>{const s=sun(jd+t/24),z=noon(t),x=acos((-sin(ang)-sin(s.d)*sin(lat))/(cos(s.d)*cos(lat)))/15;return z+(ccw?-x:x)};
 const asr=(f,t)=>{const s=sun(jd+t/24);return at(-acot(f+tan(Math.abs(lat-s.d))),t)};
 let T={fajr:at(m.f,5,1),sunrise:at(.833,6,1),dhuhr:noon(12),asr:asr(1,13),maghrib:at(.833,18)};
 T.isha=typeof m.i==='string'?T.maghrib+parseInt(m.i)/60:at(m.i,18);
 const o={};for(const k in T){const h=T[k]+tz-lng/15+(k==='dhuhr'?1/60:0);const dt=new Date(y,mo-1,da,0,0,0);dt.setMinutes(Math.round(h*60));o[k]=dt}return o}
const NAMES={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
return{times,M,NAMES}})();
