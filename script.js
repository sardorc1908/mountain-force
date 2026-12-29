const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
$('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
const KEY='mountainForceWorkouts';
function getWorkouts(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function renderWorkouts(){const list=getWorkouts();$('#sessions').textContent=list.length;$('#totalMinutes').textContent=list.reduce((n,x)=>n+x.minutes,0)}
$('#saveWorkout').addEventListener('click',()=>{const minutes=Number($('#minutes').value);if(!Number.isInteger(minutes)||minutes<1||minutes>600){$('#workoutMsg').textContent='1 dan 600 gacha butun daqiqa kiriting.';return}const list=getWorkouts();list.push({type:$('#activity').value,minutes,date:new Date().toISOString()});localStorage.setItem(KEY,JSON.stringify(list));$('#minutes').value='';$('#workoutMsg').textContent='Mashg‘ulot saqlandi!';renderWorkouts()});
$('#clearWorkouts').addEventListener('click',()=>{if(confirm('Barcha mashg‘ulot yozuvlari o‘chirilsinmi?')){localStorage.removeItem(KEY);renderWorkouts();$('#workoutMsg').textContent='Tarix tozalandi.'}});
renderWorkouts();
const questions=[
{q:'Tog‘ safaridan oldin birinchi navbatda nimani tekshirish kerak?',a:['Faqat suratga olish joylarini','Ob-havo va marshrut sharoitini','Telefon fon rasmini'],c:1,e:'Ob-havo va marshrut xavfsizligi safar rejasining muhim qismidir.'},
{q:'Safar rejangizni kim bilishi kerak?',a:['Hech kim','Faqat internetdagi obunachilar','Ishonchli yaqin inson'],c:2,e:'Marshrut va qaytish vaqtini ishonchli yaqiningizga ayting.'},
{q:'Tog‘da ob-havo keskin yomonlashsa nima qilish kerak?',a:['Xavfsiz joyga qaytish yoki rejani bekor qilish','Yolg‘iz davom etish','Ogohlantirishni e’tiborsiz qoldirish'],c:0,e:'Sharoit yomonlashsa xavfsizlikni ustun qo‘yib, ortga qayting.'},
{q:'Safarda qaysi buyumlar muhim?',a:['Faqat kamera','Suv, mos kiyim, fonar va birinchi yordam to‘plami','Faqat naushnik'],c:1,e:'Suv, kiyim, yoritish vositasi va birinchi yordam anjomlarini tayyorlang.'},
{q:'Guruh bilan yurganda qanday yo‘l tutish kerak?',a:['Guruhdan oldinga ketish','Guruhdan ajralmaslik va holatni kuzatish','Boshqalarning holatini hisobga olmaslik'],c:1,e:'Guruh bilan aloqada bo‘ling va har kimning imkoniyatini hisobga oling.'}
];
let qi=0,answers=[];
function renderQuestion(){const q=questions[qi];$('#progress').textContent=(qi+1)+' / '+questions.length;$('#questionArea').innerHTML='<h3>'+(qi+1)+'. '+q.q+'</h3>'+q.a.map((v,i)=>'<label class="quiz-option"><input type="radio" name="answer" value="'+i+'" '+(answers[qi]===i?'checked':'')+'> '+v+'</label>').join('');$('#nextQuestion').textContent=qi===questions.length-1?'Natijani ko‘rish':'Keyingi savol →';$('#quizResult').textContent=''}
$('#nextQuestion').addEventListener('click',()=>{const selected=document.querySelector('input[name="answer"]:checked');if(!selected){$('#quizResult').textContent='Davom etish uchun javobni tanlang.';return}answers[qi]=Number(selected.value);if(qi<questions.length-1){qi++;renderQuestion()}else{const score=answers.filter((a,i)=>a===questions[i].c).length;$('#questionArea').innerHTML='<h3>Test yakunlandi!</h3><p>Siz '+questions.length+' savoldan '+score+' tasiga to‘g‘ri javob berdingiz.</p>'+questions.map((q,i)=>'<p><b>'+(i+1)+'. '+(answers[i]===q.c?'To‘g‘ri':'Noto‘g‘ri')+':</b> '+q.e+'</p>').join('');$('#progress').textContent='Yakunlandi';$('#nextQuestion').textContent='Qayta ishlash';$('#nextQuestion').onclick=()=>{qi=0;answers=[];$('#nextQuestion').onclick=null;renderQuestion()}}});
renderQuestion();