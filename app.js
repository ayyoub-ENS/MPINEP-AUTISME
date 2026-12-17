const qs=(s,r=document)=>r.querySelector(s),qsa=(s,r=document)=>[...r.querySelectorAll(s)];
const VIEWS=["home","about","screening","resources","contact"];
function showView(name){if(!VIEWS.includes(name))name="home";
  qsa(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
  qsa("[data-view]").forEach(a=>a.classList.toggle("active",a.dataset.view===name&&a.classList.contains("nav-link")));
  qs("#mainNav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
document.addEventListener("click",e=>{const v=e.target.closest("[data-view]");if(v){e.preventDefault();showView(v.dataset.view);history.replaceState(null,"","#"+v.dataset.view);}});
qs("#menuToggle").addEventListener("click",()=>qs("#mainNav").classList.toggle("open"));
const togglePref=(id,cls)=>{const b=document.getElementById(id);if(!b)return;b.addEventListener("click",()=>{const on=document.body.classList.toggle(cls);b.setAttribute("aria-pressed",String(on));});};
togglePref("contrastToggle","high-contrast");togglePref("motionToggle","reduced-motion");togglePref("spacingToggle","readable-spacing");
showView(location.hash.slice(1)||"home");
/* ===== Moteur de repérage (questionnaires, cotation officielle, résultats) ===== */
{
/* ================= Textes de l'interface ================= */
const S={
fr:{title:"Repérage de l'autisme",lead:"Des questionnaires issus de la recherche (M-CHAT-R, Q-CHAT-10, AQ), en version courte (10 à 20 questions) ou complète (30 à 50 questions). Choisissez l'âge de la personne concernée pour commencer.",
warnT:"Un dépistage n'est pas un diagnostic",warn:"Ces outils repèrent des signes qui justifient l'avis d'un professionnel. Seul un médecin ou une équipe spécialisée peut poser un diagnostic de trouble du spectre de l'autisme (TSA).",
homeH:"Quel questionnaire pour quel âge ?",gap:"Entre 31 mois et 4 ans, aucun de ces questionnaires n'est validé : parlez directement de vos observations au pédiatre ou au médecin traitant. Les questionnaires AQ ne sont pas adaptés aux personnes ayant une déficience intellectuelle.",
h1T:"Courte ou complète",h1:"La version courte va vite. La version complète pose plus de questions et donne un profil par domaine.",h2T:"Résultat immédiat",h2:"Score, niveau de risque et conseils, calculés avec la cotation officielle de chaque test.",h3T:"Rien n'est enregistré",h3:"Les réponses restent sur votre écran. Vous pouvez copier un résumé pour le montrer au médecin.",
ageL:"<b>Âge de l'enfant en mois</b> (facultatif)",agePh:"ex. 22",ageOut:"Le M-CHAT-R est validé de 16 à 30 mois : en dehors de cet âge, demandez conseil au pédiatre.",ageUnder:"Moins de 24 mois : si le risque est faible, il faudra refaire le test après 2 ans.",
back:"Retour",startB:"Commencer le questionnaire",prev:"Question précédente",quit:"Quitter",resH:"Résultat",todoT:"Que faire maintenant ?",flagT:"Réponses qui comptent dans le score",noFlag:"Aucune réponse ne compte dans le score.",
copy:"Copier le résumé pour le médecin",copied:"Résumé copié.",copyFail:"Sélectionnez le texte ci-dessous pour le copier.",redo:"Refaire ce test",other:"Autre questionnaire",switchTo:"العربية",
short:"Courte",long:"Complète",shortL:"Version courte",longL:"Version complète",nq:n=>n+" questions",min:m=>"environ "+m+" min",count:(a,b)=>a+" sur "+b,qn:a=>"Question "+a,of:n=>"sur "+n,pt:n=>n+(n>1?" pts":" pt"),
yn:["Oui","Non"],lk:["Tout à fait d'accord","Plutôt d'accord","Plutôt pas d'accord","Pas du tout d'accord"],
zM:["Faible : 0 à 2","Modéré : 3 à 7","Élevé : 8 à 20"],zLo:(a)=>"Sous le seuil : 0 à "+a,zHi:(a,b)=>"Seuil atteint : "+a+" à "+b,
lvl:{low:"Risque faible",mid:"Risque modéré",high:"Risque élevé",lo:"Sous le seuil",hi:"Seuil atteint"},
subT:"Profil par domaine",subN:"Plus la barre est longue, plus les traits autistiques sont marqués dans ce domaine.",subs:["Compétences sociales","Flexibilité de l'attention","Attention aux détails","Communication","Imagination"],
iYN:"Partie M-CHAT-R : réponse Oui ou Non, selon le comportement <b>habituel</b> de votre enfant. Si vous n'avez vu un comportement qu'une ou deux fois, répondez comme si votre enfant ne le faisait pas.",
iQC:"Partie Q-CHAT-10 : choisissez la réponse qui décrit le mieux votre enfant.",iAQ:"Pour chaque affirmation, indiquez si vous êtes d'accord ou non, en une seule réponse.",iTot:n=>"<b>"+n+" questions</b> au total.",
sumH:"Dépistage TSA",sumAge:m=>"Âge de l'enfant : "+m+" mois",sumScore:"Score",sumNone:"- aucune",sumEnd:"Résultat de dépistage, pas un diagnostic. Cotation officielle de chaque test ; traduction de travail non validée.",locale:"fr-FR",pHiT:"Un avis professionnel est recommandé",pHi:"Consultez un pédiatre, un médecin traitant ou une équipe spécialisée pour une évaluation approfondie. Ce résultat ne confirme pas un diagnostic.",pLoT:"Aucun signe d'alerte relevé par ce questionnaire",pLo:"Poursuivez le suivi du développement. Ce résultat n'exclut pas un TSA : en cas de doute, consultez quand même un professionnel.",
srcT:"Sources et conditions d'utilisation",
src1:"M-CHAT-R : Robins D., Fein D., Barton M. (2009). © 2009 Robins, Fein &amp; Barton. Cotation et seuils (0–2, 3–7, 8–20) d'après le document officiel. Une version en arabe marocain a été validée scientifiquement. Versions officielles et conditions : <a href=\"https://www.mchatscreen.com\">mchatscreen.com</a>. Une diffusion publique sous forme électronique demande l'autorisation des auteures.",
src2:"Q-CHAT-10 et AQ-10 : Allison C., Auyeung B., Baron-Cohen S. (2012). <i>J. Am. Acad. Child Adolesc. Psychiatry</i>, 51(2), 202–212. Seuils : plus de 3 sur 10 (Q-CHAT-10), 6 sur 10 (AQ-10). AQ-10 recommandé par le NICE (CG142).",
src3:"AQ complet (50 questions) : Baron-Cohen et al. (2001), adultes, seuil 32 ; Baron-Cohen et al. (2006), adolescents, seuil 30 ; Auyeung et al. (2008), enfants, cotation 0 à 3, seuil 76 sur 150. © MRC-SBC/SJW, Autism Research Centre, Cambridge. <a href=\"https://www.autismresearchcentre.com\">autismresearchcentre.com</a>",
src4:"Les énoncés affichés ici, en français et en arabe, sont une traduction de travail des versions anglaises, faite pour cet outil et non validée. Pour un usage clinique, utilisez les versions officielles."},
ar:{title:"الكشف المبكر عن التوحد",lead:"استبيانات منشورة في الأبحاث العلمية (M-CHAT-R وQ-CHAT-10 وAQ)، في نسخة مختصرة (من 10 إلى 20 سؤالًا) أو كاملة (من 30 إلى 50 سؤالًا). اختر عمر الشخص المعني للبدء.",
warnT:"الكشف ليس تشخيصًا",warn:"تساعد هذه الأدوات على رصد علامات تستدعي رأي مختص. وحده الطبيب أو فريق متخصص يمكنه تشخيص اضطراب طيف التوحد.",
homeH:"أي استبيان لأي عمر؟",gap:"بين 31 شهرًا و4 سنوات، لا يوجد استبيان مُعتمد من بين هذه الاستبيانات: تحدّث مباشرة مع طبيب الأطفال أو الطبيب المعالج عن ملاحظاتك. استبيانات AQ غير مناسبة للأشخاص الذين لديهم إعاقة ذهنية.",
h1T:"مختصرة أو كاملة",h1:"النسخة المختصرة سريعة. النسخة الكاملة تطرح أسئلة أكثر وتعطي ملفًا حسب المجالات.",h2T:"نتيجة فورية",h2:"النتيجة ومستوى الخطر ونصائح، محسوبة وفق طريقة التنقيط الرسمية لكل اختبار.",h3T:"لا يُحفظ أي شيء",h3:"تبقى الإجابات على شاشتك فقط. يمكنك نسخ ملخص لعرضه على الطبيب.",
ageL:"<b>عمر الطفل بالأشهر</b> (اختياري)",agePh:"مثلًا 22",ageOut:"استبيان M-CHAT-R مُعتمد من 16 إلى 30 شهرًا: خارج هذا العمر، استشر طبيب الأطفال.",ageUnder:"أقل من 24 شهرًا: إذا كان الخطر منخفضًا، يجب إعادة الاختبار بعد أن يبلغ الطفل سنتين.",
back:"رجوع",startB:"ابدأ الاستبيان",prev:"السؤال السابق",quit:"خروج",resH:"النتيجة",todoT:"ماذا أفعل الآن؟",flagT:"الإجابات المحتسبة في النتيجة",noFlag:"لا توجد إجابة محتسبة في النتيجة.",
copy:"نسخ الملخص للطبيب",copied:"تم نسخ الملخص.",copyFail:"حدّد النص أدناه لنسخه.",redo:"إعادة هذا الاختبار",other:"استبيان آخر",switchTo:"Français",
short:"مختصرة",long:"كاملة",shortL:"النسخة المختصرة",longL:"النسخة الكاملة",nq:n=>n===10?"10 أسئلة":n+" سؤالًا",min:m=>"حوالي "+m+" دقائق",count:(a,b)=>a+" من "+b,qn:a=>"السؤال "+a,of:n=>"من "+n,pt:n=>n+" ن",
yn:["نعم","لا"],lk:["موافق تمامًا","موافق نوعًا ما","غير موافق نوعًا ما","غير موافق إطلاقًا"],
zM:["منخفض: 0 إلى 2","متوسط: 3 إلى 7","مرتفع: 8 إلى 20"],zLo:(a)=>"تحت العتبة: 0 إلى "+a,zHi:(a,b)=>"بلغ العتبة: "+a+" إلى "+b,
lvl:{low:"خطر منخفض",mid:"خطر متوسط",high:"خطر مرتفع",lo:"تحت العتبة",hi:"بلغ العتبة"},
subT:"الملف حسب المجالات",subN:"كلما طال الشريط، كانت السمات التوحدية أوضح في هذا المجال.",subs:["المهارات الاجتماعية","مرونة الانتباه","الانتباه للتفاصيل","التواصل","الخيال"],
iYN:"جزء M-CHAT-R: أجب بنعم أو لا حسب السلوك <b>المعتاد</b> لطفلك. إذا لم ترَ سلوكًا ما إلا مرة أو مرتين، فأجب كأن طفلك لا يقوم به.",
iQC:"جزء Q-CHAT-10: اختر الإجابة التي تصف طفلك بشكل أفضل.",iAQ:"لكل عبارة، حدّد مدى موافقتك عليها باختيار إجابة واحدة فقط.",iTot:n=>"<b>"+(n===10?"10 أسئلة":n+" سؤالًا")+"</b> في المجموع.",
sumH:"الكشف عن اضطراب طيف التوحد",sumAge:m=>"عمر الطفل: "+m+" شهرًا",sumScore:"النتيجة",sumNone:"- لا توجد",sumEnd:"نتيجة كشف وليست تشخيصًا. التنقيط وفق الطريقة الرسمية لكل اختبار؛ ترجمة عمل غير مُعتمدة.",locale:"ar-MA",pHiT:"يُنصح باستشارة مختص",pHi:"استشر طبيب الأطفال أو الطبيب المعالج أو فريقًا متخصصًا لإجراء تقييم معمّق. لا تؤكد هذه النتيجة وجود تشخيص.",pLoT:"لم يرصد هذا الاستبيان علامات تستدعي الانتباه",pLo:"واصل متابعة النمو. لا تستبعد هذه النتيجة اضطراب طيف التوحد: إذا بقي لديك شك فاستشر مختصًا.",
srcT:"المصادر وشروط الاستخدام",
src1:"M-CHAT-R: Robins D., Fein D., Barton M. (2009). © 2009 Robins, Fein &amp; Barton. التنقيط والعتبات (0–2، 3–7، 8–20) وفق الوثيقة الرسمية. توجد نسخة بالدارجة المغربية مُعتمدة علميًا. النسخ الرسمية والشروط: <a href=\"https://www.mchatscreen.com\">mchatscreen.com</a>. يتطلب النشر الإلكتروني العام إذن المؤلفات.",
src2:"Q-CHAT-10 و AQ-10: Allison C., Auyeung B., Baron-Cohen S. (2012). <i>J. Am. Acad. Child Adolesc. Psychiatry</i>, 51(2), 202–212. العتبات: أكثر من 3 من 10 (Q-CHAT-10)، و6 من 10 (AQ-10). AQ-10 موصى به من طرف NICE (CG142).",
src3:"AQ الكامل (50 سؤالًا): Baron-Cohen et al. (2001)، البالغون، العتبة 32؛ Baron-Cohen et al. (2006)، المراهقون، العتبة 30؛ Auyeung et al. (2008)، الأطفال، تنقيط من 0 إلى 3، العتبة 76 من 150. © MRC-SBC/SJW, Autism Research Centre, Cambridge. <a href=\"https://www.autismresearchcentre.com\">autismresearchcentre.com</a>",
src4:"النصوص المعروضة هنا، بالفرنسية والعربية، ترجمة عمل للنسخ الإنجليزية، أُعدّت لهذه الأداة وغير مُعتمدة. للاستخدام السريري، استعمل النسخ الرسمية."}
};

/* ================= M-CHAT-R (20 questions Oui/Non) ================= */
const MCHAT={
fr:[["Si vous montrez du doigt quelque chose à l'autre bout de la pièce, votre enfant le regarde-t-il ?","Par exemple, si vous montrez un jouet ou un animal, votre enfant regarde-t-il le jouet ou l'animal ?"],
["Vous êtes-vous déjà demandé si votre enfant pouvait être sourd ?",""],
["Votre enfant joue-t-il à faire semblant ?","Par exemple : faire semblant de boire dans une tasse vide, de parler au téléphone, ou de donner à manger à une poupée ou à une peluche."],
["Votre enfant aime-t-il grimper sur les choses ?","Par exemple : les meubles, les jeux du parc, les escaliers."],
["Votre enfant fait-il des mouvements inhabituels avec ses doigts près de ses yeux ?","Par exemple, agite-t-il ses doigts tout près de ses yeux ?"],
["Votre enfant pointe-t-il du doigt pour demander quelque chose ou pour avoir de l'aide ?","Par exemple : montrer du doigt un goûter ou un jouet hors de sa portée."],
["Votre enfant pointe-t-il du doigt pour vous montrer quelque chose d'intéressant ?","Par exemple : un avion dans le ciel ou un gros camion sur la route."],
["Votre enfant s'intéresse-t-il aux autres enfants ?","Par exemple : les regarde-t-il, leur sourit-il, va-t-il vers eux ?"],
["Votre enfant vous montre-t-il des choses en vous les apportant ou en les levant pour que vous les voyiez, non pas pour avoir de l'aide, mais juste pour partager ?","Par exemple : une fleur, une peluche ou un petit camion."],
["Votre enfant réagit-il quand vous l'appelez par son prénom ?","Par exemple : lève-t-il la tête, parle-t-il ou babille-t-il, ou arrête-t-il ce qu'il fait ?"],
["Quand vous souriez à votre enfant, vous sourit-il en retour ?",""],
["Votre enfant est-il perturbé par les bruits de tous les jours ?","Par exemple : crie-t-il ou pleure-t-il à cause de l'aspirateur ou d'une musique forte ?"],
["Votre enfant marche-t-il ?",""],
["Votre enfant vous regarde-t-il dans les yeux quand vous lui parlez, quand vous jouez avec lui ou quand vous l'habillez ?",""],
["Votre enfant essaie-t-il d'imiter ce que vous faites ?","Par exemple : faire au revoir de la main, applaudir, ou faire un bruit drôle quand vous le faites."],
["Si vous tournez la tête pour regarder quelque chose, votre enfant regarde-t-il autour de lui pour voir ce que vous regardez ?",""],
["Votre enfant cherche-t-il à ce que vous le regardiez ?","Par exemple : vous regarde-t-il pour être félicité, ou dit-il « regarde » ou « regarde-moi » ?"],
["Votre enfant comprend-il quand vous lui demandez de faire quelque chose ?","Par exemple, sans faire de geste, comprend-il « pose le livre sur la chaise » ou « apporte-moi la couverture » ?"],
["Quand quelque chose de nouveau se produit, votre enfant regarde-t-il votre visage pour voir votre réaction ?","Par exemple : s'il entend un bruit étrange ou drôle, ou s'il voit un nouveau jouet."],
["Votre enfant aime-t-il les activités de mouvement ?","Par exemple : être balancé, ou sauter sur vos genoux."]],
ar:[["إذا أشرتَ بإصبعك إلى شيء في الطرف الآخر من الغرفة، هل ينظر إليه طفلك؟","مثلًا، إذا أشرت إلى لعبة أو حيوان، هل ينظر طفلك إلى اللعبة أو الحيوان؟"],
["هل تساءلت يومًا إن كان طفلك أصمّ؟",""],
["هل يلعب طفلك ألعاب التظاهر (اللعب التخيّلي)؟","مثلًا: يتظاهر بالشرب من كوب فارغ، أو بالتحدث في الهاتف، أو بإطعام دمية أو لعبة محشوة."],
["هل يحب طفلك التسلق على الأشياء؟","مثلًا: الأثاث، ألعاب الحديقة، الدرج."],
["هل يقوم طفلك بحركات غير معتادة بأصابعه قرب عينيه؟","مثلًا، هل يحرّك أصابعه قريبًا جدًا من عينيه؟"],
["هل يشير طفلك بإصبع واحد ليطلب شيئًا أو ليحصل على مساعدة؟","مثلًا: يشير إلى طعام أو لعبة بعيدة عن متناوله."],
["هل يشير طفلك بإصبع واحد ليريك شيئًا مثيرًا للاهتمام؟","مثلًا: طائرة في السماء أو شاحنة كبيرة في الطريق."],
["هل يهتم طفلك بالأطفال الآخرين؟","مثلًا: هل ينظر إليهم، أو يبتسم لهم، أو يذهب نحوهم؟"],
["هل يريك طفلك أشياء بإحضارها إليك أو برفعها لتراها، لا ليطلب المساعدة، بل فقط ليشاركك؟","مثلًا: زهرة، أو لعبة محشوة، أو شاحنة صغيرة."],
["هل يستجيب طفلك عندما تناديه باسمه؟","مثلًا: هل يرفع رأسه، أو يتكلم أو يناغي، أو يتوقف عمّا يفعله؟"],
["عندما تبتسم لطفلك، هل يبتسم لك بالمقابل؟",""],
["هل ينزعج طفلك من الأصوات اليومية العادية؟","مثلًا: هل يصرخ أو يبكي بسبب صوت المكنسة الكهربائية أو الموسيقى الصاخبة؟"],
["هل يمشي طفلك؟",""],
["هل ينظر طفلك في عينيك عندما تتحدث إليه أو تلعب معه أو تُلبسه ملابسه؟",""],
["هل يحاول طفلك تقليد ما تفعله؟","مثلًا: التلويح باليد للوداع، أو التصفيق، أو إصدار صوت مضحك عندما تفعل ذلك."],
["إذا أدرت رأسك لتنظر إلى شيء ما، هل يلتفت طفلك ليرى ما تنظر إليه؟",""],
["هل يحاول طفلك أن يجعلك تنظر إليه؟","مثلًا: هل ينظر إليك لتمدحه، أو يقول «انظر» أو «انظر إليّ»؟"],
["هل يفهم طفلك عندما تطلب منه أن يفعل شيئًا؟","مثلًا، دون أن تشير، هل يفهم «ضع الكتاب على الكرسي» أو «أحضر لي الغطاء»؟"],
["عندما يحدث شيء جديد، هل ينظر طفلك إلى وجهك ليرى ردة فعلك؟","مثلًا: إذا سمع صوتًا غريبًا أو مضحكًا، أو رأى لعبة جديدة."],
["هل يحب طفلك أنشطة الحركة؟","مثلًا: أن يُؤرجَح، أو أن يقفز على ركبتيك."]]};
const MCHAT_YES=[2,5,12]; /* pour ces items, c'est « Oui » qui compte ; pour les autres, « Non » */

/* ================= Q-CHAT-10 (10 questions, 5 réponses) ================= */
const QSET={
fr:{F1:["Toujours","Habituellement","Parfois","Rarement","Jamais"],EYE:["Très facile","Assez facile","Assez difficile","Très difficile","Impossible"],F2:["Plusieurs fois par jour","Quelques fois par jour","Quelques fois par semaine","Moins d'une fois par semaine","Jamais"],W:["Tout à fait typiques","Plutôt typiques","Un peu inhabituels","Très inhabituels","Mon enfant ne parle pas"]},
ar:{F1:["دائمًا","عادةً","أحيانًا","نادرًا","أبدًا"],EYE:["سهل جدًا","سهل نوعًا ما","صعب نوعًا ما","صعب جدًا","مستحيل"],F2:["عدة مرات في اليوم","بضع مرات في اليوم","بضع مرات في الأسبوع","أقل من مرة في الأسبوع","أبدًا"],W:["عادية تمامًا","عادية نوعًا ما","غير مألوفة قليلًا","غير مألوفة جدًا","طفلي لا يتكلم"]}};
const QCHAT={set:["F1","EYE","F2","F2","F2","F2","F1","W","F2","F2"],
fr:[["Votre enfant vous regarde-t-il quand vous l'appelez par son prénom ?",""],["Est-il facile pour vous d'avoir un contact visuel avec votre enfant ?",""],["Votre enfant pointe-t-il du doigt pour montrer qu'il veut quelque chose ?","Par exemple : un jouet hors de sa portée."],["Votre enfant pointe-t-il du doigt pour partager son intérêt avec vous ?","Par exemple : montrer quelque chose d'intéressant à regarder."],["Votre enfant joue-t-il à faire semblant ?","Par exemple : s'occuper d'une poupée, parler dans un téléphone jouet."],["Votre enfant suit-il votre regard ?",""],["Si vous ou un autre membre de la famille êtes visiblement contrarié, votre enfant montre-t-il qu'il veut le réconforter ?","Par exemple : caresser les cheveux, faire un câlin."],["Comment décririez-vous les premiers mots de votre enfant ?",""],["Votre enfant utilise-t-il des gestes simples ?","Par exemple : faire au revoir de la main."],["Votre enfant fixe-t-il le vide sans but apparent ?",""]],
ar:[["هل ينظر إليك طفلك عندما تناديه باسمه؟",""],["ما مدى سهولة التواصل البصري مع طفلك؟",""],["هل يشير طفلك بإصبعه ليُظهر أنه يريد شيئًا؟","مثلًا: لعبة بعيدة عن متناوله."],["هل يشير طفلك بإصبعه ليشاركك اهتمامه؟","مثلًا: يشير إلى منظر مثير للاهتمام."],["هل يلعب طفلك ألعاب التظاهر؟","مثلًا: يعتني بدمية، أو يتكلم في هاتف لعبة."],["هل يتتبّع طفلك المكان الذي تنظر إليه؟",""],["إذا بدا عليك أو على أحد أفراد الأسرة الانزعاج، هل يُظهر طفلك رغبة في مواساته؟","مثلًا: يمسح على شعره أو يعانقه."],["كيف تصف الكلمات الأولى لطفلك؟",""],["هل يستعمل طفلك إيماءات بسيطة؟","مثلًا: التلويح باليد للوداع."],["هل يحدّق طفلك في الفراغ دون هدف واضح؟",""]]};

/* ================= AQ (50 affirmations) ================= */
const AQ={
adult:{fr:["Je préfère faire les choses avec d'autres plutôt que seul(e).","Je préfère faire les choses toujours de la même manière.","Quand j'essaie d'imaginer quelque chose, je trouve très facile de m'en faire une image mentale.","Il m'arrive souvent d'être tellement absorbé(e) par une chose que j'en oublie le reste.","Je remarque souvent de petits bruits que les autres ne remarquent pas.","Je remarque généralement les plaques d'immatriculation ou d'autres suites d'informations du même genre.","Les autres me disent souvent que ce que j'ai dit était impoli, alors que je pensais être poli(e).","Quand je lis une histoire, j'imagine facilement à quoi les personnages pourraient ressembler.","Les dates me fascinent.","Dans un groupe, j'arrive facilement à suivre les conversations de plusieurs personnes.",
"Je trouve les situations sociales faciles.","J'ai tendance à remarquer des détails que les autres ne voient pas.","Je préfère aller à la bibliothèque plutôt qu'à une fête.","Il m'est facile d'inventer des histoires.","Je suis plus attiré(e) par les gens que par les objets.","J'ai des centres d'intérêt très forts, et je suis contrarié(e) si je ne peux pas m'y consacrer.","J'aime bavarder de tout et de rien.","Quand je parle, les autres ont du mal à placer un mot.","Les chiffres me fascinent.","Quand je lis une histoire, j'ai du mal à comprendre les intentions des personnages.",
"Je n'aime pas particulièrement lire des romans.","J'ai du mal à me faire de nouveaux amis.","Je remarque sans cesse des régularités, des motifs, dans les choses.","Je préfère aller au théâtre plutôt qu'au musée.","Cela ne me dérange pas que ma routine quotidienne soit perturbée.","Il m'arrive souvent de ne pas savoir comment entretenir une conversation.","Il m'est facile de « lire entre les lignes » quand quelqu'un me parle.","Je me concentre en général davantage sur l'ensemble que sur les petits détails.","Je ne suis pas très doué(e) pour retenir les numéros de téléphone.","Je ne remarque généralement pas les petits changements dans une situation ou dans l'apparence de quelqu'un.",
"Je sais reconnaître quand la personne qui m'écoute commence à s'ennuyer.","Il m'est facile de faire plusieurs choses à la fois.","Au téléphone, je ne sais pas bien quand c'est mon tour de parler.","J'aime faire les choses de façon spontanée.","Je suis souvent le dernier ou la dernière à comprendre une blague.","Il m'est facile de deviner ce que quelqu'un pense ou ressent rien qu'en regardant son visage.","Après une interruption, je peux reprendre très vite ce que je faisais.","Je suis doué(e) pour bavarder de tout et de rien.","On me dit souvent que je reviens sans cesse sur le même sujet.","Enfant, j'aimais jouer à des jeux de faire-semblant avec d'autres enfants.",
"J'aime rassembler des informations sur des catégories de choses (types de voitures, d'oiseaux, de trains, de plantes…).","J'ai du mal à imaginer ce que l'on ressent à la place de quelqu'un d'autre.","J'aime planifier avec soin les activités auxquelles je participe.","J'aime les rencontres et les occasions sociales.","J'ai du mal à comprendre les intentions des gens.","Les situations nouvelles me rendent anxieux ou anxieuse.","J'aime rencontrer de nouvelles personnes.","Je suis un(e) bon(ne) diplomate.","Je ne suis pas très doué(e) pour retenir les dates d'anniversaire des gens.","Il m'est très facile de jouer avec des enfants à des jeux de faire-semblant."],
ar:["أفضّل القيام بالأشياء مع الآخرين بدلًا من القيام بها وحدي.","أفضّل القيام بالأشياء بالطريقة نفسها مرارًا وتكرارًا.","عندما أحاول تخيّل شيء ما، أجد من السهل جدًا تكوين صورة له في ذهني.","كثيرًا ما أنغمس في شيء واحد إلى درجة أنني أغفل عن الأشياء الأخرى.","ألاحظ غالبًا أصواتًا خفيفة لا يلاحظها الآخرون.","ألاحظ عادةً لوحات أرقام السيارات أو سلاسل مشابهة من المعلومات.","كثيرًا ما يقول لي الآخرون إن ما قلته غير مهذب، مع أنني أراه مهذبًا.","عندما أقرأ قصة، أتخيّل بسهولة كيف قد تبدو الشخصيات.","تستهويني التواريخ كثيرًا.","في مجموعة، أستطيع بسهولة متابعة أحاديث عدة أشخاص.",
"أجد المواقف الاجتماعية سهلة.","أميل إلى ملاحظة تفاصيل لا يلاحظها الآخرون.","أفضّل الذهاب إلى المكتبة على الذهاب إلى حفلة.","من السهل عليّ تأليف القصص.","أنجذب إلى الناس أكثر من انجذابي إلى الأشياء.","لديّ اهتمامات قوية جدًا، وأنزعج إذا لم أتمكن من ممارستها.","أستمتع بالدردشة الاجتماعية في مواضيع عامة.","عندما أتكلم، لا يسهل دائمًا على الآخرين أن يجدوا فرصة للكلام.","تستهويني الأرقام كثيرًا.","عندما أقرأ قصة، أجد صعوبة في فهم نوايا الشخصيات.",
"لا أستمتع كثيرًا بقراءة الروايات.","أجد صعوبة في تكوين صداقات جديدة.","ألاحظ الأنماط والتكرارات في الأشياء طوال الوقت.","أفضّل الذهاب إلى المسرح على الذهاب إلى المتحف.","لا يزعجني أن يختلّ روتيني اليومي.","كثيرًا ما أجد أنني لا أعرف كيف أواصل المحادثة.","من السهل عليّ أن «أقرأ ما بين السطور» عندما يتحدث إليّ شخص ما.","أركّز عادةً على الصورة الكاملة أكثر من التفاصيل الصغيرة.","لست بارعًا في حفظ أرقام الهواتف.","لا ألاحظ عادةً التغيّرات الصغيرة في موقف ما أو في مظهر شخص ما.",
"أعرف كيف ألاحظ أن الشخص الذي يستمع إليّ بدأ يشعر بالملل.","من السهل عليّ القيام بأكثر من شيء في الوقت نفسه.","عندما أتحدث في الهاتف، لا أكون متأكدًا متى يحين دوري في الكلام.","أستمتع بالقيام بالأشياء بعفوية.","غالبًا ما أكون آخر من يفهم مغزى النكتة.","من السهل عليّ معرفة ما يفكر فيه شخص ما أو ما يشعر به بمجرد النظر إلى وجهه.","إذا قاطعني أحد، أستطيع العودة بسرعة كبيرة إلى ما كنت أفعله.","أجيد الدردشة الاجتماعية في مواضيع عامة.","كثيرًا ما يقول لي الناس إنني أكرّر الحديث عن الموضوع نفسه دون توقف.","عندما كنت صغيرًا، كنت أستمتع بألعاب التظاهر (اللعب التخيّلي) مع أطفال آخرين.",
"أحب جمع المعلومات عن أصناف الأشياء (أنواع السيارات، الطيور، القطارات، النباتات…).","أجد صعوبة في تخيّل ما يشعر به المرء لو كان مكان شخص آخر.","أحب التخطيط بعناية لأي نشاط أشارك فيه.","أستمتع بالمناسبات الاجتماعية.","أجد صعوبة في فهم نوايا الناس.","تُشعرني المواقف الجديدة بالقلق.","أستمتع بالتعرّف على أشخاص جدد.","أنا ماهر في التعامل الدبلوماسي مع الناس.","لست بارعًا في تذكّر تواريخ ميلاد الناس.","من السهل جدًا عليّ أن ألعب مع الأطفال ألعابًا تعتمد على التظاهر."]},
other:{fr:["Votre enfant préfère faire les choses avec d'autres plutôt que seul(e).","Votre enfant préfère faire les choses toujours de la même manière.","Quand il ou elle essaie d'imaginer quelque chose, votre enfant s'en fait très facilement une image mentale.","Votre enfant est souvent tellement absorbé(e) par une chose qu'il ou elle en oublie le reste.","Votre enfant remarque souvent de petits bruits que les autres ne remarquent pas.","Votre enfant remarque généralement les plaques d'immatriculation ou d'autres suites d'informations du même genre.","On dit souvent à votre enfant que ce qu'il ou elle a dit était impoli, alors qu'il ou elle pensait être poli(e).","Quand il ou elle lit une histoire, votre enfant imagine facilement à quoi les personnages pourraient ressembler.","Les dates fascinent votre enfant.","Dans un groupe, votre enfant arrive facilement à suivre les conversations de plusieurs personnes.",
"Votre enfant trouve les situations sociales faciles.","Votre enfant a tendance à remarquer des détails que les autres ne voient pas.","Votre enfant préfère aller à la bibliothèque plutôt qu'à une fête.","Votre enfant invente facilement des histoires.","Votre enfant est plus attiré(e) par les gens que par les objets.","Votre enfant a des centres d'intérêt très forts, et il ou elle est contrarié(e) s'il ou elle ne peut pas s'y consacrer.","Votre enfant aime bavarder de tout et de rien.","Quand votre enfant parle, les autres ont du mal à placer un mot.","Les chiffres fascinent votre enfant.","Quand il ou elle lit une histoire, votre enfant a du mal à comprendre les intentions des personnages.",
"Votre enfant n'aime pas particulièrement lire des romans.","Votre enfant a du mal à se faire de nouveaux amis.","Votre enfant remarque sans cesse des régularités, des motifs, dans les choses.","Votre enfant préfère aller au théâtre plutôt qu'au musée.","Cela ne dérange pas votre enfant que sa routine quotidienne soit perturbée.","Votre enfant se rend souvent compte qu'il ou elle ne sait pas comment entretenir une conversation.","Il est facile pour votre enfant de « lire entre les lignes » quand quelqu'un lui parle.","Votre enfant se concentre en général davantage sur l'ensemble que sur les petits détails.","Votre enfant n'est pas très doué(e) pour retenir les numéros de téléphone.","Votre enfant ne remarque généralement pas les petits changements dans une situation ou dans l'apparence de quelqu'un.",
"Votre enfant sait reconnaître quand la personne qui l'écoute commence à s'ennuyer.","Votre enfant fait facilement plusieurs choses à la fois.","Au téléphone, votre enfant ne sait pas bien quand c'est son tour de parler.","Votre enfant aime faire les choses de façon spontanée.","Votre enfant est souvent le dernier ou la dernière à comprendre une blague.","Votre enfant devine facilement ce que quelqu'un pense ou ressent rien qu'en regardant son visage.","Après une interruption, votre enfant peut reprendre très vite ce qu'il ou elle faisait.","Votre enfant est doué(e) pour bavarder de tout et de rien.","On dit souvent à votre enfant qu'il ou elle revient sans cesse sur le même sujet.","Plus jeune, votre enfant aimait jouer à des jeux de faire-semblant avec d'autres enfants.",
"Votre enfant aime rassembler des informations sur des catégories de choses (types de voitures, d'oiseaux, de trains, de plantes…).","Votre enfant a du mal à imaginer ce que l'on ressent à la place de quelqu'un d'autre.","Votre enfant aime planifier avec soin les activités auxquelles il ou elle participe.","Votre enfant aime les rencontres et les occasions sociales.","Votre enfant a du mal à comprendre les intentions des gens.","Les situations nouvelles rendent votre enfant anxieux ou anxieuse.","Votre enfant aime rencontrer de nouvelles personnes.","Votre enfant est un(e) bon(ne) diplomate.","Votre enfant n'est pas très doué(e) pour retenir les dates d'anniversaire des gens.","Votre enfant joue très facilement avec d'autres enfants à des jeux de faire-semblant."],
ar:["يفضّل ابنك/ابنتك القيام بالأشياء مع الآخرين بدلًا من القيام بها وحده.","يفضّل ابنك/ابنتك القيام بالأشياء بالطريقة نفسها مرارًا وتكرارًا.","عندما يحاول ابنك/ابنتك تخيّل شيء ما، يجد من السهل جدًا تكوين صورة له في ذهنه.","كثيرًا ما ينغمس ابنك/ابنتك في شيء واحد إلى درجة أنه يغفل عن الأشياء الأخرى.","يلاحظ ابنك/ابنتك غالبًا أصواتًا خفيفة لا يلاحظها الآخرون.","يلاحظ ابنك/ابنتك عادةً لوحات أرقام السيارات أو سلاسل مشابهة من المعلومات.","كثيرًا ما يقول الآخرون لابنك/ابنتك إن ما قاله غير مهذب، مع أنه يراه مهذبًا.","عندما يقرأ ابنك/ابنتك قصة، يتخيّل بسهولة كيف قد تبدو الشخصيات.","تستهوي التواريخُ ابنك/ابنتك كثيرًا.","في مجموعة، يستطيع ابنك/ابنتك بسهولة متابعة أحاديث عدة أشخاص.",
"يجد ابنك/ابنتك المواقف الاجتماعية سهلة.","يميل ابنك/ابنتك إلى ملاحظة تفاصيل لا يلاحظها الآخرون.","يفضّل ابنك/ابنتك الذهاب إلى المكتبة على الذهاب إلى حفلة.","من السهل على ابنك/ابنتك تأليف القصص.","ينجذب ابنك/ابنتك إلى الناس أكثر من انجذابه إلى الأشياء.","لدى ابنك/ابنتك اهتمامات قوية جدًا، وينزعج إذا لم يتمكن من ممارستها.","يستمتع ابنك/ابنتك بالدردشة الاجتماعية في مواضيع عامة.","عندما يتكلم ابنك/ابنتك، لا يسهل دائمًا على الآخرين أن يجدوا فرصة للكلام.","تستهوي الأرقامُ ابنك/ابنتك كثيرًا.","عندما يقرأ ابنك/ابنتك قصة، يجد صعوبة في فهم نوايا الشخصيات.",
"لا يستمتع ابنك/ابنتك كثيرًا بقراءة الروايات.","يجد ابنك/ابنتك صعوبة في تكوين صداقات جديدة.","يلاحظ ابنك/ابنتك الأنماط والتكرارات في الأشياء طوال الوقت.","يفضّل ابنك/ابنتك الذهاب إلى المسرح على الذهاب إلى المتحف.","لا ينزعج ابنك/ابنتك إذا اختلّ روتينه اليومي.","كثيرًا ما يجد ابنك/ابنتك أنه لا يعرف كيف يواصل المحادثة.","من السهل على ابنك/ابنتك أن «يقرأ ما بين السطور» عندما يتحدث إليه شخص ما.","يركّز ابنك/ابنتك عادةً على الصورة الكاملة أكثر من التفاصيل الصغيرة.","ابنك/ابنتك ليس بارعًا في حفظ أرقام الهواتف.","لا يلاحظ ابنك/ابنتك عادةً التغيّرات الصغيرة في موقف ما أو في مظهر شخص ما.",
"يعرف ابنك/ابنتك كيف يلاحظ أن الشخص الذي يستمع إليه بدأ يشعر بالملل.","من السهل على ابنك/ابنتك القيام بأكثر من شيء في الوقت نفسه.","عندما يتحدث ابنك/ابنتك في الهاتف، لا يكون متأكدًا متى يحين دوره في الكلام.","يستمتع ابنك/ابنتك بالقيام بالأشياء بعفوية.","غالبًا ما يكون ابنك/ابنتك آخر من يفهم مغزى النكتة.","يستطيع ابنك/ابنتك بسهولة معرفة ما يفكر فيه شخص ما أو ما يشعر به بمجرد النظر إلى وجهه.","بعد أي مقاطعة، يستطيع ابنك/ابنتك العودة بسرعة كبيرة إلى ما كان يفعله.","يجيد ابنك/ابنتك الدردشة الاجتماعية في مواضيع عامة.","كثيرًا ما يقول الناس لابنك/ابنتك إنه يكرّر الحديث عن الموضوع نفسه دون توقف.","عندما كان أصغر سنًّا، كان ابنك/ابنتك يستمتع بألعاب التظاهر مع أطفال آخرين.",
"يحب ابنك/ابنتك جمع المعلومات عن أصناف الأشياء (أنواع السيارات، الطيور، القطارات، النباتات…).","يجد ابنك/ابنتك صعوبة في تخيّل ما يشعر به المرء لو كان مكان شخص آخر.","يحب ابنك/ابنتك التخطيط بعناية لأي نشاط يشارك فيه.","يستمتع ابنك/ابنتك بالمناسبات الاجتماعية.","يجد ابنك/ابنتك صعوبة في فهم نوايا الناس.","تُشعر المواقفُ الجديدة ابنك/ابنتك بالقلق.","يستمتع ابنك/ابنتك بالتعرّف على أشخاص جدد.","ابنك/ابنتك ماهر في التعامل الدبلوماسي مع الناس.","ابنك/ابنتك ليس بارعًا في تذكّر تواريخ ميلاد الناس.","من السهل جدًا على ابنك/ابنتك أن يلعب مع الأطفال ألعابًا تعتمد على التظاهر."]},
/* items propres à la version Enfant (4–11 ans) */
childOv:{fr:{6:"Votre enfant remarque généralement les numéros des maisons ou d'autres suites d'informations du même genre.",7:"Votre enfant a du mal à comprendre les règles de politesse.",13:"Votre enfant préfère aller à la bibliothèque plutôt qu'à une fête d'anniversaire.",20:"Quand il ou elle lit une histoire, votre enfant a du mal à comprendre les intentions ou les sentiments des personnages.",21:"Votre enfant n'aime pas particulièrement les histoires inventées.",24:"Votre enfant préfère aller au cinéma plutôt qu'au musée.",26:"Votre enfant ne sait pas comment entretenir une conversation avec les enfants de son âge.",32:"Votre enfant passe facilement d'une activité à une autre.",40:"À la maternelle, votre enfant aimait jouer à des jeux de faire-semblant avec d'autres enfants.",48:"Votre enfant fait attention à ne pas blesser les sentiments des autres."},
ar:{6:"يلاحظ ابنك/ابنتك عادةً أرقام المنازل أو سلاسل مشابهة من المعلومات.",7:"يجد ابنك/ابنتك صعوبة في فهم قواعد السلوك المهذب.",13:"يفضّل ابنك/ابنتك الذهاب إلى المكتبة على الذهاب إلى حفلة عيد ميلاد.",20:"عندما يقرأ ابنك/ابنتك قصة، يجد صعوبة في فهم نوايا الشخصيات أو مشاعرها.",21:"لا يستمتع ابنك/ابنتك كثيرًا بالقصص الخيالية.",24:"يفضّل ابنك/ابنتك الذهاب إلى السينما على الذهاب إلى المتحف.",26:"لا يعرف ابنك/ابنتك كيف يواصل محادثة مع أقرانه.",32:"ينتقل ابنك/ابنتك بسهولة من نشاط إلى آخر.",40:"في الروضة، كان ابنك/ابنتك يستمتع بألعاب التظاهر مع أطفال آخرين.",48:"يحرص ابنك/ابنتك على عدم جرح مشاعر الآخرين."}}};
/* Cotation AQ : pour ces numéros, être « d'accord » va dans le sens autistique ; pour les autres, c'est « pas d'accord » */
const AQ_AGREE=new Set([2,4,5,6,7,9,12,13,16,18,19,20,21,22,23,26,33,35,39,41,42,43,45,46]);
const AQ_SUB=[[1,11,13,15,22,36,44,45,47,48],[2,4,10,16,25,32,34,37,43,46],[5,6,9,12,19,23,28,29,30,49],[7,17,18,26,27,31,33,35,38,39],[3,8,14,20,21,24,40,41,42,50]];
const R50=Array.from({length:50},(_,j)=>j+1);

/* ================= Parties de test ================= */
const P={
mchat:{kind:"yn",n:20,max:20,name:{fr:"M-CHAT-R",ar:"M-CHAT-R"}},
qchat:{kind:"qc",n:10,max:10,th:4,name:{fr:"Q-CHAT-10",ar:"Q-CHAT-10"}},
aq10a:{kind:"aq",ver:"adult",items:[5,28,32,37,27,31,20,41,36,45],th:6,name:{fr:"AQ-10 Adulte",ar:"AQ-10 بالغ"}},
aq10t:{kind:"aq",ver:"teen",items:[23,28,10,37,26,38,40,42,11,22],th:6,name:{fr:"AQ-10 Adolescent",ar:"AQ-10 مراهق"}},
aq10c:{kind:"aq",ver:"child",items:[5,28,10,32,26,38,20,40,36,22],th:6,name:{fr:"AQ-10 Enfant",ar:"AQ-10 طفل"}},
aq50a:{kind:"aq",ver:"adult",items:R50,th:32,sub:true,name:{fr:"AQ Adulte (50)",ar:"AQ بالغ (50)"}},
aq50t:{kind:"aq",ver:"teen",items:R50,th:30,sub:true,name:{fr:"AQ Adolescent (50)",ar:"AQ مراهق (50)"}},
aq50c:{kind:"aq",ver:"child",items:R50,th:76,sub:true,ord:true,name:{fr:"AQ Enfant (50)",ar:"AQ طفل (50)"}}};
for(const k in P){const p=P[k];if(p.kind==="aq"){p.n=p.items.length;p.max=p.ord?p.n*3:p.n;}}

const CATS={
tod:{short:["mchat"],long:["mchat","qchat"],fr:{name:"Tout-petits",tick:"16 – 30 mois",who:"Un parent répond pour son enfant",age:"M-CHAT-R validé de 16 à 30 mois ; Q-CHAT-10 étudié surtout entre 18 et 24 mois."},ar:{name:"الأطفال الصغار",tick:"16 – 30 شهرًا",who:"يجيب أحد الوالدين عن طفله",age:"M-CHAT-R مُعتمد من 16 إلى 30 شهرًا؛ ودُرس Q-CHAT-10 خاصة بين 18 و24 شهرًا."}},
chi:{short:["aq10c"],long:["aq50c"],fr:{name:"Enfants",tick:"4 – 11 ans",who:"Un parent répond pour son enfant",age:"Âge visé : de 4 à 11 ans, sans déficience intellectuelle."},ar:{name:"الأطفال",tick:"4 – 11 سنة",who:"يجيب أحد الوالدين عن طفله",age:"العمر المستهدف: من 4 إلى 11 سنة، دون إعاقة ذهنية."}},
teen:{short:["aq10t"],long:["aq50t"],fr:{name:"Adolescents",tick:"12 – 15 ans",who:"Un parent répond pour son adolescent(e)",age:"Âge visé : de 12 à 15 ans, sans déficience intellectuelle."},ar:{name:"المراهقون",tick:"12 – 15 سنة",who:"يجيب أحد الوالدين عن ابنه أو ابنته",age:"العمر المستهدف: من 12 إلى 15 سنة، دون إعاقة ذهنية."}},
adult:{short:["aq10a"],long:["aq50a"],fr:{name:"Adultes",tick:"16 ans et plus",who:"La personne répond pour elle-même",age:"Âge visé : à partir de 16 ans, sans déficience intellectuelle."},ar:{name:"البالغون",tick:"16 سنة فأكثر",who:"يجيب الشخص عن نفسه",age:"العمر المستهدف: ابتداءً من 16 سنة، دون إعاقة ذهنية."}}};
const ORDER=["tod","chi","teen","adult"];

/* ================= Conseils ================= */
const ADV={
fr:{low:u=>[u?"Votre enfant a moins de 24 mois : refaites ce questionnaire après ses 2 ans.":"Aucune démarche particulière n'est nécessaire pour l'instant.","Continuez à suivre son développement lors des visites habituelles chez le médecin.","Si vous restez inquiet, parlez-en au pédiatre malgré ce résultat : votre avis de parent compte."],
 mid:["Prenez rendez-vous avec le pédiatre ou le médecin traitant.","Le professionnel fera l'entretien de suivi du M-CHAT-R/F, qui reprend seulement les questions qui comptent dans le score.","Si 2 réponses ou plus restent préoccupantes après cet entretien, une évaluation diagnostique et une intervention précoce sont conseillées.","Sinon, le dépistage sera refait lors des visites suivantes."],
 high:["Consultez rapidement le pédiatre ou le médecin traitant en apportant ce résultat.","Une évaluation diagnostique par une équipe spécialisée est recommandée sans attendre.","Demandez aussi une évaluation pour une intervention précoce : plus elle commence tôt, plus elle aide l'enfant.","Ce score ne veut pas dire que votre enfant est autiste : il veut dire qu'il faut regarder de plus près."],
 qHi:["Le score Q-CHAT-10 dépasse 3 : un professionnel de santé peut envisager une évaluation pluridisciplinaire.","Prenez rendez-vous avec le pédiatre ou le médecin traitant et apportez ce résumé.","Ce score ne constitue pas un diagnostic."],
 aqHi:t=>["Le score atteint le seuil de "+t+" : une évaluation diagnostique spécialisée est à envisager.","Parlez-en au médecin traitant, qui pourra orienter vers un psychiatre, un pédopsychiatre ou une équipe spécialisée dans l'autisme.","Apportez ce résumé et des exemples concrets de la vie quotidienne (école, travail, amis, routines).","Ce score ne constitue pas un diagnostic."],
 aqLo:t=>["Le score n'atteint pas le seuil de "+t+" : ce questionnaire ne signale pas de profil à orienter en priorité.","Un score bas n'exclut pas un autisme, surtout chez les filles et les femmes, qui compensent souvent leurs difficultés.","Si les difficultés du quotidien persistent, consultez quand même un professionnel."],
 limYN:"Le M-CHAT-R repère beaucoup d'enfants qui ne seront pas autistes et peut en manquer quelques-uns : c'est pour cela que l'entretien de suivi avec un professionnel est prévu.",
 limQC:"Le Q-CHAT-10 complète le M-CHAT-R : il mesure les mêmes signes sur une échelle plus fine.",
 limAQ:"L'AQ mesure des traits autistiques. Il donne des faux positifs (l'anxiété, par exemple, peut augmenter le score) et des faux négatifs. Il ne remplace jamais une évaluation clinique."},
ar:{low:u=>[u?"عمر طفلك أقل من 24 شهرًا: أعد هذا الاستبيان بعد أن يبلغ سنتين.":"لا حاجة لأي إجراء خاص في الوقت الحالي.","واصل متابعة نموّه خلال الزيارات المعتادة عند الطبيب.","إذا بقيت قلقًا، تحدّث مع طبيب الأطفال رغم هذه النتيجة: رأيك كوالد مهم."],
 mid:["احجز موعدًا مع طبيب الأطفال أو الطبيب المعالج.","سيُجري المختص مقابلة المتابعة الخاصة بـ M-CHAT-R/F، والتي تعيد فقط الأسئلة المحتسبة في النتيجة.","إذا بقيت إجابتان أو أكثر مثيرتين للقلق بعد هذه المقابلة، يُنصح بتقييم تشخيصي وتدخل مبكر.","وإلا، يُعاد الكشف خلال الزيارات القادمة."],
 high:["استشر طبيب الأطفال أو الطبيب المعالج في أقرب وقت مع إحضار هذه النتيجة.","يُوصى بتقييم تشخيصي من طرف فريق متخصص دون انتظار.","اطلب أيضًا تقييمًا من أجل التدخل المبكر: كلما بدأ مبكرًا، كان أنفع للطفل.","هذه النتيجة لا تعني أن طفلك مصاب بالتوحد، بل تعني أنه يجب النظر عن قرب."],
 qHi:["تجاوزت نتيجة Q-CHAT-10 العدد 3: يمكن للمختص أن يقترح تقييمًا متعدد التخصصات.","احجز موعدًا مع طبيب الأطفال أو الطبيب المعالج وأحضر هذا الملخص.","هذه النتيجة ليست تشخيصًا."],
 aqHi:t=>["بلغت النتيجة العتبة ("+t+"): يُنصح بالتفكير في تقييم تشخيصي متخصص.","تحدّث مع الطبيب المعالج، الذي يمكنه التوجيه نحو طبيب نفسي أو طبيب نفسي للأطفال أو فريق متخصص في التوحد.","أحضر هذا الملخص وأمثلة ملموسة من الحياة اليومية (المدرسة، العمل، الأصدقاء، العادات).","هذه النتيجة ليست تشخيصًا."],
 aqLo:t=>["لم تبلغ النتيجة العتبة ("+t+"): لا يشير هذا الاستبيان إلى ملف يستدعي توجيهًا ذا أولوية.","النتيجة المنخفضة لا تنفي التوحد، خاصة لدى الفتيات والنساء اللواتي يعوّضن صعوباتهن في الغالب.","إذا استمرت الصعوبات اليومية، استشر مختصًا رغم ذلك."],
 limYN:"يرصد M-CHAT-R عددًا كبيرًا من الأطفال الذين لن يُشخَّصوا بالتوحد، وقد يفوّت بعض الحالات: لهذا تُعتمد مقابلة المتابعة مع مختص.",
 limQC:"يكمّل Q-CHAT-10 استبيان M-CHAT-R: فهو يقيس العلامات نفسها على سلّم أدق.",
 limAQ:"يقيس AQ السمات التوحدية. قد يعطي نتائج إيجابية خاطئة (القلق مثلًا قد يرفع النتيجة) ونتائج سلبية خاطئة. لا يغني أبدًا عن تقييم سريري."}};

/* ================= Logique ================= */
const $=id=>document.getElementById("dep-"+id);
let lang="fr",view="home",cat=null,ver=null,Q=[],ans=[],i=0,ageM=null,timer=null,summary="";
try{const s=localStorage.getItem("dep-lang");if(s==="ar"||s==="fr")lang=s;}catch(e){}
const L=()=>S[lang];
const parts=()=>CATS[cat][ver];
const total=ids=>ids.reduce((a,k)=>a+P[k].n,0);
const mins=n=>n<=10?3:n<=20?5:n<=30?7:10;

function itemText(k,j){const p=P[k];
 if(p.kind==="yn")return MCHAT[lang][j];
 if(p.kind==="qc")return QCHAT[lang][j];
 const num=p.items[j];
 if(p.ver==="adult")return [AQ.adult[lang][num-1],""];
 if(p.ver==="child"&&AQ.childOv[lang][num])return [AQ.childOv[lang][num],""];
 return [AQ.other[lang][num-1],""];}
function options(k,j){const p=P[k];if(p.kind==="yn")return L().yn;if(p.kind==="qc")return QSET[lang][QCHAT.set[j]];return L().lk;}
/* Points pour une réponse a (index de l'option) à la question j de la partie k — cotation officielle */
function pts(k,j,a){const p=P[k];
 if(p.kind==="yn"){const yes=MCHAT_YES.includes(j+1);return (yes&&a===0)||(!yes&&a===1)?1:0;}
 if(p.kind==="qc")return j<9?(a>=2?1:0):(a<=2?1:0);
 const ag=AQ_AGREE.has(p.items[j]);
 if(p.ord)return ag?3-a:a;
 return (ag&&a<2)||(!ag&&a>=2)?1:0;}
function level(k,s){const p=P[k];if(p.kind==="yn")return s<=2?"low":s<=7?"mid":"high";return s>=p.th?"high":"low";}
const RANK={low:0,mid:1,high:2},COL={low:"var(--low)",mid:"var(--mid)",high:"var(--high)"};
function lvlLabel(k,l){return P[k].kind==="yn"?L().lvl[l]:(l==="high"?L().lvl.hi:L().lvl.lo);}

function applyLang(){const r=$("root");r.lang=lang;r.dir=lang==="ar"?"rtl":"ltr";
 for(const el of document.querySelectorAll("[data-t]"))el.innerHTML=L()[el.dataset.t];
 $("lang").textContent=L().switchTo;$("ageM").placeholder=L().agePh;
 $("ages").innerHTML=ORDER.map(c=>{const C=CATS[c],t=C[lang],ns=total(C.short),nl=total(C.long);
  return `<div class="age"><span class="tick">${t.tick}</span><div class="tile"><h3>${t.name}</h3><span class="who">${t.who}</span><span class="tests">${C.long.map(k=>`<span class="nw">${P[k].name[lang]}</span>`).join(" + ")}</span><div class="pick"><button class="btn btn-outline" data-test="${c}:short">${L().short} · ${L().nq(ns)}</button><button class="btn btn-primary" data-test="${c}:long">${L().long} · ${L().nq(nl)}</button></div></div></div>`}).join("");
 if(view==="intro")fillIntro();if(view==="quiz")render();if(view==="result")result();ageHint();}
function show(v){view=v;for(const s of ["home","intro","quiz","result"])$(s).hidden=s!==v;window.scrollTo({top:0});}
function title(){const t=CATS[cat][lang];return t.name+" · "+(ver==="short"?L().shortL:L().longL);}
function fillIntro(){const ids=parts(),t=CATS[cat][lang],n=total(ids);
 $("iName").textContent=t.tick;$("iAge").textContent=L().min(mins(n));$("iTitle").textContent=title()+" ("+ids.map(k=>P[k].name[lang]).join(" + ")+")";
 const li=[L().iTot(n),t.who+"."];for(const k of ids){const kd=P[k].kind;li.push(kd==="yn"?L().iYN:kd==="qc"?L().iQC:L().iAQ);}li.push(t.age);
 $("iList").innerHTML=li.map(x=>`<li>${x}</li>`).join("");$("ageField").hidden=cat!=="tod";}
function openTest(code){[cat,ver]=code.split(":");fillIntro();show("intro");}
function start(){ageM=null;if(cat==="tod"){const v=parseInt($("ageM").value,10);ageM=isNaN(v)?null:v;}
 Q=[];for(const k of parts())for(let j=0;j<P[k].n;j++)Q.push([k,j]);ans=new Array(Q.length).fill(null);i=0;show("quiz");render();}
function render(){const [k,j]=Q[i],it=itemText(k,j),op=options(k,j);
 $("qName").textContent=title();$("qCount").textContent=L().count(i+1,Q.length);$("qBar").style.width=(i/Q.length*100)+"%";
 $("qNum").textContent=L().qn(i+1)+(parts().length>1?" · "+P[k].name[lang]:"");$("qText").textContent=it[0];$("qEx").textContent=it[1];$("qEx").hidden=!it[1];
 const o=$("qOpts");o.className="opts"+(op.length===2?" yn":"");
 o.innerHTML=op.map((l,a)=>`<button class="opt${ans[i]===a?" on":""}" data-a="${a}"><kbd>${a+1}</kbd>${l}</button>`).join("");$("prev").disabled=i===0;}
function pick(a){clearTimeout(timer);ans[i]=a;for(const b of $("qOpts").children)b.classList.toggle("on",+b.dataset.a===a);
 timer=setTimeout(()=>{if(i<Q.length-1){i++;render();}else{result();show("result");}},260);}

function result(){const ids=parts(),d=new Date().toLocaleDateString(L().locale);let worst=null,html="",flags="";const lines=[`${L().sumH} – ${title()} (${CATS[cat][lang].tick}) – ${d}`];
 if(cat==="tod"&&ageM!==null)lines.push(L().sumAge(ageM));
 for(const k of ids){const p=P[k];const pp=[];Q.forEach(([kk,j],q)=>{if(kk===k)pp[j]=pts(k,j,ans[q]);});
  const s=pp.reduce((a,b)=>a+b,0),l=level(k,s);if(!worst||RANK[l]>RANK[worst[1]])worst=[k,l];
  const Z=p.kind==="yn"?[[0,2,"low",L().zM[0]],[3,7,"mid",L().zM[1]],[8,20,"high",L().zM[2]]]:[[0,p.th-1,"low",L().zLo(p.th-1)],[p.th,p.max,"high",L().zHi(p.th,p.max)]];
  const span=p.max+1;
  let sub="";if(p.sub){const per=p.ord?30:10;const v=AQ_SUB.map(g=>g.reduce((a,num)=>a+pp[num-1],0));
   sub=`<div class="subs"><h3>${L().subT}</h3>${v.map((x,g)=>`<div class="sub"><span>${L().subs[g]}</span><span class="tr"><i style="width:${x/per*100}%"></i></span><span class="v">${x} / ${per}</span></div>`).join("")}<p class="note">${L().subN}</p></div>`;
   lines.push(...v.map((x,g)=>`  ${L().subs[g]} : ${x} / ${per}`));}
  html+=`<div class="part"><div class="head"><h3>${p.name[lang]}</h3><span class="lvl" style="background:${COL[l]}">${lvlLabel(k,l)}</span></div>
   <div class="score"><b>${s}</b><span>${L().of(p.max)}</span></div>
   <div dir="ltr"><div class="meter"><div class="pin" style="left:${(s+.5)/span*100}%">${s}</div><div class="zones">${Z.map(z=>`<div style="width:${(z[1]-z[0]+1)/span*100}%;background:${COL[z[2]]}"></div>`).join("")}</div><div class="scale"><span>0</span><span>${p.max}</span></div></div></div>
   <div class="legend">${Z.map(z=>`<span><i style="background:${COL[z[2]]}"></i>${z[3]}</span>`).join("")}</div>${sub}</div>`;
  lines.splice(lines.length-(p.sub?5:0),0,`${p.name[lang]} – ${L().sumScore} : ${s} / ${p.max} – ${lvlLabel(k,l)}`);
  const fl=[];Q.forEach(([kk,j],q)=>{if(kk===k&&pp[j]>0){const op=options(k,j);fl.push(`Q${q+1}. ${itemText(k,j)[0]} (${op[ans[q]]}${p.ord?", "+L().pt(pp[j]):""})`);}});
  flags+=`<details${fl.length<=10?" open":""}><summary>${p.name[lang]} (${fl.length})</summary><ul>${fl.length?fl.map(x=>`<li>${x}</li>`).join(""):`<li>${L().noFlag}</li>`}</ul></details>`;
  lines.push("",L().flagT+" – "+p.name[lang]+" :",...(fl.length?fl.map(x=>"- "+x):[L().sumNone]),"");}
 const A=ADV[lang],[wk,wl]=worst,wp=P[wk];
 const todo=wp.kind==="yn"?(wl==="low"?A.low(ageM!==null&&ageM<24):A[wl]):wp.kind==="qc"?A.qHi:(wl==="high"?A.aqHi(wp.th):A.aqLo(wp.th));
 {const hi=wl!=="low";$("path").className="pathway "+(hi?"orange":"green");$("path").innerHTML="<h3>"+L()[hi?"pHiT":"pLoT"]+"</h3><p>"+L()[hi?"pHi":"pLo"]+"</p>";}
 $("rName").textContent=title();$("rDate").textContent=d;$("rParts").innerHTML=html;$("rFlags").innerHTML=flags;
 $("rTodo").innerHTML=todo.map(x=>`<li>${x}</li>`).join("");
 const kinds=[...new Set(ids.map(k=>P[k].kind))];$("rLimit").textContent=kinds.map(kd=>kd==="yn"?A.limYN:kd==="qc"?A.limQC:A.limAQ).join(" ");
 $("sumBox").hidden=true;$("copyMsg").textContent="";lines.push(L().sumEnd);summary=lines.join("\n");$("qBar").style.width="100%";}
function ageHint(){const v=parseInt($("ageM").value,10);$("ageMsg").textContent=isNaN(v)?"":(v<16||v>30)?L().ageOut:(v<24?L().ageUnder:"");}
function copyFail(){const box=$("sumBox");box.hidden=false;box.value=summary;box.select();$("copyMsg").textContent=L().copyFail;}

document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="dep-lang"){lang=lang==="fr"?"ar":"fr";try{localStorage.setItem("dep-lang",lang);}catch(err){}applyLang();}
 else if(b.dataset.test)openTest(b.dataset.test);
 else if(b.dataset.go){clearTimeout(timer);show(b.dataset.go);}
 else if(b.dataset.a!==undefined)pick(+b.dataset.a);
 else if(b.id==="dep-start")start();
 else if(b.id==="dep-prev"&&i>0){clearTimeout(timer);i--;render();}
 else if(b.id==="dep-redo")openTest(cat+":"+ver);
 else if(b.id==="dep-copy"){$("sumBox").value=summary;try{navigator.clipboard.writeText(summary).then(()=>{$("copyMsg").textContent=L().copied;},copyFail);}catch(err){copyFail();}}
});
document.addEventListener("keydown",e=>{if(view!=="quiz"||!document.getElementById("view-screening").classList.contains("active")||e.target.tagName==="INPUT")return;const n=parseInt(e.key,10);const m=options(...Q[i]).length;if(n>=1&&n<=m)pick(n-1);else if(e.key==="Backspace"&&i>0){clearTimeout(timer);i--;render();}});
$("ageM").addEventListener("input",ageHint);
applyLang();
}
