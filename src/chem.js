/* ============ CHEMISTRY DATA (source: Identification scheme, Organic chemistry Level 1, 2026-2027) ============
   Everything below is the scheme's own result for each sample. Nothing is invented:
   where the scheme leaves a line blank, the game marks the test "na" (not part of that sample's report). */
const SAMPLES={
gly:{n:"Glycerol",ar:"جلسرين",grp:"L",form:"Liquid, viscous",col:"Colorless"},
eta:{n:"Ethyl acetate",ar:"إيثيل أسيتات",grp:"L",form:"Liquid, mobile",col:"Colorless"},
ace:{n:"Acetic acid",ar:"حمض الأسيتيك",grp:"L",form:"Liquid, mobile",col:"Colorless"},
frm:{n:"Formaldehyde",ar:"فورمالدهيد",grp:"L",form:"Liquid, mobile",col:"Colorless"},
cit:{n:"Citric acid",ar:"حمض الستريك",grp:"S",form:"Solid, crystalline, prisms",col:"White"},
ani:{n:"Aniline sulphate",ar:"كبريتات الأنيلين",grp:"S",form:"Solid, powder, coarse / crystalline, microcrystalline",col:"Pale green (white-green)"},
sal:{n:"Sodium salicylate",ar:"ساليسيلات الصوديوم",grp:"S",form:"Solid, crystalline, plates",col:"White"},
ben:{n:"Sodium benzoate",ar:"بنزوات الصوديوم",grp:"S",form:"Solid, powder, coarse",col:"White"},
oxa:{n:"Ammonium oxalate",ar:"أكسالات الأمونيوم",grp:"S",form:"Solid, crystalline, needles (microcrystalline)",col:"White"},
glu:{n:"Glucose",ar:"جلوكوز",grp:"S",form:"Solid, powder, coarse",col:"White"},
sta:{n:"Starch",ar:"نشا",grp:"I",form:"Solid, powder, fine",col:"White"},
sac:{n:"Salicylic acid",ar:"حمض الساليسيليك",grp:"I",form:"Solid, powder, fine",col:"White"},
pht:{n:"Phthalic acid",ar:"حمض الفثاليك",grp:"I",form:"Solid, crystalline, microcrystalline",col:"White"}};
const ORDER=["gly","eta","ace","frm","cit","ani","sal","ben","oxa","glu","sta","sac","pht"];
const GROUPS={L:"سايل",S:"صلب بيدوب في المية",I:"صلب مش بيدوب"};

/* TESTS: the bench actions, in report order */
const TESTS=[
{id:"look",t:"بص على السامبل",en:"Condition & Colour",how:"بص على السامبل بعينك. لو سايل، ميّل الأنبوبة وشوف بينزل إزاي.",line:"1-2"},
{id:"smell",t:"شمّ (wafting)",en:"Odor",how:"امسك الأنبوبة بعيد عن وشك، وحرّك الهوا ناحيتك بإيدك. ماتشمّش مباشرة.",line:"3"},
{id:"water",t:"+ مية",en:"Solubility in H₂O",how:"شوية صغيرة من السامبل + 1–2 مل مية، ورجّ نص دقيقة. وخلّي الأنبوبة دي، هتعمل فيها اللتمس.",line:"4a"},
{id:"litmus",t:"Blue litmus",en:"Litmus paper",how:"في نفس أنبوبة الذوبان: غمّس glass rod ولمّس بيه ورقة blue litmus.",line:"4a"},
{id:"cuso4",t:"Anhydrous CuSO₄",en:"Anhydrous CuSO₄",how:"شوية CuSO₄ لامائي (بودرة بيضا) في أنبوبة ناشفة + نقط من السامبل.",line:"4a"},
{id:"alk",t:"NaOH · Na₂CO₃ · HCl",en:"10% NaOH / Na₂CO₃ / Dil. HCl",how:"للي مدابش في المية: جرّب ذوبانه في 10% NaOH، وفي محلول Na₂CO₃، وفي Dil. HCl، كل واحد في أنبوبة.",line:"4b-d"},
{id:"sodaC",t:"Sodalime · بارد",en:"Sodalime on cold",how:"أنبوبة ناشفة: سامبل + sodalime، اخلطهم وشمّ من غير تسخين.",line:"II-1"},
{id:"sodaH",t:"Sodalime · سخن",en:"Sodalime on hot",how:"نفس الخليط: سخّنه على اللهب وشمّ.",line:"II-1"},
{id:"naco3",t:"Na₂CO₃ (فوران؟)",en:"Action of Na₂CO₃",how:"أنبوبة جديدة: السايل على Na₂CO₃ صلب، والصلب في محلول Na₂CO₃. ماترجّش، بص بس.",line:"II-2"},
{id:"fecl3",t:"FeCl₃",en:"Action of FeCl₃",how:"أنبوبة جديدة: سامبل + مية + نقطتين FeCl₃. زي الاسكيما: الصلب الحمضي اللي بيدوب (Citric و Aniline) بيتسخن في water bath، والـ Acetic والـ Phthalic بيتعادلوا الأول (اسأل المعيد بتعادل بإيه، الاسكيما مش قايلة)، والباقي بارد.",line:"II-3"},
{id:"elem",t:"Element test",en:"Element test (N, S, X)",how:"النتيجة بتتكتب زي ما الاسكيما بتقولها.",line:"II-4"}];

/* OUTCOME LIBRARY: k = grouping key used for elimination; see = what appears (Arabic); w = what to write; why = chemistry reason; v = visual */
const OUT={
 liqVisc:{see:"سايل شفاف تقيل، بينزل ببطء زي العسل",w:"Condition: Liquid, viscous · Colour: Colorless",why:"الجلسرين فيه 3 مجموعات OH بتعمل روابط هيدروجينية قوية، فبيبقى تقيل (viscous). وهو السايل الوحيد التقيل من الأربعة.",v:{type:"liquid",fill:"#8ec5ea",visc:1,op:.32}},
 liqMob:{see:"سايل شفاف خفيف، بيجري زي المية",w:"Condition: Liquid, mobile · Colour: Colorless",why:"مش تقيل، يبقى mobile. كده الاحتمالات: ethyl acetate أو acetic acid أو formaldehyde.",v:{type:"liquid",fill:"#8ec5ea",op:.24}},
 solWhite:{see:"صلب أبيض",w:"Condition: Solid · Colour: White",why:"9 سامبلات صلب، و8 منهم أبيض. شكل البلورات (prisms أو needles أو powder) بيتكتب في الريبورت، بس مش بنعتمد عليه في التعرّف عشان بيتلخبط بسهولة.",v:{type:"solid",fill:"#f8fafc"}},
 solGreen:{see:"صلب لونه أبيض مخضر",w:"Colour: Pale green (white-green)",why:"ده السامبل الوحيد اللي ليه لون، فاتعرّف من أول نظرة: Aniline sulphate.",v:{type:"solid",fill:"#d9f99d"}},
 odorless:{see:"مفيش ريحة",w:"Odor: Odorless",why:"كل الصلب مالوش ريحة، والجلسرين كمان.",v:{type:"vapor",lbl:"odorless"}},
 apple:{see:"ريحة تفاح (فاكهة)",w:"Odor: Apple like odor",why:"الإسترات (esters) ريحتها فاكهة، والـ ethyl acetate إستر.",v:{type:"vapor",lbl:"apple"}},
 vinegar:{see:"ريحة خل",w:"Odor: Vinegar like odor",why:"الخل نفسه محلول acetic acid.",v:{type:"vapor",lbl:"vinegar"}},
 pungent:{see:"ريحة نفّاذة بتحرق الأنف",w:"Odor: Pungent odor, irritant",why:"الفورمالدهيد غاز مهيّج، ومحلوله بيطلع أبخرة بتحرق العين والأنف.",v:{type:"vapor",lbl:"pungent"}},
 miscible:{see:"السايل اختلط بالمية واختفى",w:"H₂O: Miscible",why:"مفيش طبقتين، يبقى السايل اختلط بالمية (miscible).",v:{type:"liquid",fill:"#8ec5ea",op:.3}},
 immTop:{see:"السايل عمل طبقة فوق المية ومش بيختلط",w:"H₂O: Immiscible (lighter than water)",why:"الـ ethyl acetate كثافته أقل من المية وقطبيته ضعيفة، فبيطفو فوقها في طبقة لوحده.",v:{type:"layers"}},
 soluble:{see:"الصلب داب، والمحلول بقى رايق",w:"H₂O: Soluble",why:"داب، يبقى السامبل من المجموعة اللي بتدوب (6 سامبلات).",v:{type:"liquid",fill:"#9fd0ef",op:.3}},
 insoluble:{see:"الصلب مدابش، المحلول عكر وفيه راسب",w:"H₂O: Insoluble",why:"مدابش، يبقى من المجموعة اللي مبتدوبش: starch أو salicylic acid أو phthalic acid.",v:{type:"cloudy"}},
 red:{see:"ورقة الـ blue litmus بقت حمرا",w:"Litmus paper: Blue → Red · Comment: It may be acidic compound",why:"أيونات H⁺ من الحمض بتحمّر اللتمس.",v:{type:"litmus",to:"#ef4444"}},
 noChange:{see:"الورقة فضلت زرقا، مفيش تغيير",w:"Litmus paper: No change · Comment: It may be neutral compound",why:"المحلول متعادل.",v:{type:"litmus",to:"#3b82f6"}},
 cuBlue:{see:"بودرة CuSO₄ البيضا بقت زرقا",w:"Anhydrous CuSO₄: White → Blue · Comment: It may be aqueous solution",why:"الـ CuSO₄ اللامائي أبيض، وأول ما يلمس مية بيتميّه ويبقى أزرق. يبقى السامبل محلول مائي.",v:{type:"powder",from:"#f8fafc",to:"#38bdf8"}},
 insolAll:{see:"مدابش في 10% NaOH ولا في Dil. HCl",w:"10% NaOH: Insoluble · Dil. HCl: Insoluble · Comment: It may be neutral compound",why:"مدابش في القلوي، يبقى مش حمض. ومدابش في الحمض، يبقى مش قاعدة. يبقى متعادل.",v:{type:"three",res:[0,0,0]}},
 immAll:{see:"مختلطش مع 10% NaOH ولا مع Dil. HCl",w:"10% NaOH: Immiscible · Dil. HCl: Immiscible · Comment: It may be neutral compound",why:"لا حمضي ولا قاعدي، يبقى متعادل. وده الـ ethyl acetate.",v:{type:"three",res:[0,0,0]}},
 acidSol:{see:"داب في 10% NaOH، وداب في محلول Na₂CO₃",w:"10% NaOH: Soluble (It may be acidic compound) · Na₂CO₃: Soluble (It may be strong acidic compound)",why:"الحمض بيتفاعل مع القلوي ويعمل ملح بيدوب. والذوبان في Na₂CO₃ (قلوي أضعف) معناه إن الحمض قوي كفاية (فيه COOH).",v:{type:"three",res:[1,1,0]}},
 noObs:{see:"مفيش أي حاجة مميزة",w:"No characteristic observation",why:"التجربة دي مش بتكشف حاجة في السامبل ده.",v:{type:"vapor",lbl:"no odor"}},
 ammonia:{see:"ريحة نشادر (أمونيا) على البارد",w:"Sodalime on cold: Ammonia odor · Comment: It may be ammonium salts",why:"الـ sodalime قاعدة قوية، بتطرد غاز NH₃ من أي ملح أمونيوم.",v:{type:"vapor",lbl:"NH₃ · ammonia"}},
 fishy:{see:"ريحة سمك على البارد",w:"Sodalime on cold: Fishy odor · Comment: It may be aniline salts",why:"القاعدة بتحرر الأنيلين من ملحه، وريحة الأمينات زي ريحة السمك.",v:{type:"vapor",lbl:"fishy"}},
 burnt:{see:"ريحة سكر محروق (كراميل) بعد التسخين",w:"Sodalime on hot: Burnt sugar odor · Comment: It may be carbohydrates or hydroxy aliphatic carboxylic acids or their salts",why:"السكريات والأحماض الهيدروكسيلية بتتفحّم بالتسخين وتطلع ريحة كراميل.",v:{type:"vapor",lbl:"burnt sugar",hot:1}},
 phenolic:{see:"ريحة فينول (زي المطهرات) بعد التسخين",w:"Sodalime on hot: Phenolic odor · Comment: It may be salicylic acid or its salts",why:"الساليسيلات بتفقد CO₂ مع الـ sodalime والحرارة (decarboxylation)، وتطلع فينول.",v:{type:"vapor",lbl:"phenolic",hot:1}},
 benzene:{see:"ريحة بنزين بعد التسخين",w:"Sodalime on hot: Benzene odor · Comment: It may be benzoic acid or phthalic acid or their salts",why:"البنزوات والفثالات بتفقد CO₂ وتطلع بنزين.",v:{type:"vapor",lbl:"benzene",hot:1}},
 eff:{see:"فقاعات بتطلع على طول (فوران)",w:"Action of Na₂CO₃: Effervescence · Comment: It may be strong acidic compound",why:"مجموعة COOH بتطرد غاز CO₂ من الكربونات، وده الفوران.",v:{type:"bubbles"}},
 noEff:{see:"مفيش فقاعات",w:"Action of Na₂CO₃: No effervescence · Comment: It may be non strong acidic compound",why:"مفيش حمض قوي يطرد CO₂.",v:{type:"liquid",fill:"#a9c4dc",op:.3}},
 violet:{see:"لون بنفسجي",w:"Action of FeCl₃: Violet color · Comment: It may be phenolic compound",why:"مجموعة الفينول (OH على حلقة البنزين) بتعمل مع Fe³⁺ معقد بنفسجي. والساليسيلات فيها OH فينولي.",v:{type:"liquid",fill:"#7c3aed",glow:1}},
 buff:{see:"راسب لونه بيج (buff ppt)",w:"Action of FeCl₃: Buff ppt · Comment: It may be benzoic acid or phthalic acid or their salts",why:"أيون البنزوات بيرسب مع Fe³⁺ راسب بيج.",v:{type:"ppt",fill:"#fdf4e3",ppt:"#c8a47a"}},
 buffN:{see:"راسب بيج بعد التعادل",w:"Action of FeCl₃: Buff ppt after neutralization · Comment: It may be benzoic acid or phthalic acid or their salts",why:"بعد ما الحمض يتعادل ويبقى ملح، الفثالات بيرسب مع Fe³⁺ راسب بيج.",v:{type:"ppt",fill:"#fdf4e3",ppt:"#c8a47a"}},
 lemon:{see:"لون أصفر ليموني",w:"Action of FeCl₃: Lemon yellow color · Comment: It may be oxalic acid or its salts",why:"الأوكسالات بيعمل مع Fe³⁺ معقد لونه أصفر ليموني.",v:{type:"liquid",fill:"#fde047",glow:1}},
 dkYellow:{see:"لون أصفر غامق بعد التسخين في الـ water bath",w:"Action of FeCl₃: Dark yellow color (on heating in water bath) · Comment: It may be hydroxy aliphatic carboxylic acids or their salts",why:"الستريك حمض هيدروكسيلي، وبيدي مع Fe³⁺ أصفر غامق بالتسخين.",v:{type:"liquid",fill:"#d97706",bath:1,glow:1}},
 green:{see:"لون أخضر بعد التسخين في الـ water bath",w:"Action of FeCl₃: Green color (on heating in water bath) · Comment: It may be aniline or its salts",why:"ده اللون اللي الاسكيما بتحدده لأملاح الأنيلين مع FeCl₃ بالتسخين.",v:{type:"liquid",fill:"#16a34a",bath:1,glow:1}},
 bloodRed:{see:"لون أحمر دموي بعد التعادل",w:"Action of FeCl₃: Dark (blood) red color (after neutralization) · Comment: It may be acetic acid or its salts",why:"بعد التعادل، أيون الأسيتات بيعمل مع Fe³⁺ معقد أحمر دموي.",v:{type:"liquid",fill:"#991b1b",glow:1}},
 feNone:{see:"مفيش تغيير مميز (اللون أصفر فاتح، لون الـ FeCl₃ نفسه)",w:"Action of FeCl₃: No characteristic observation",why:"مفيش مجموعة بتتفاعل مع Fe³⁺ بلون مميز.",v:{type:"liquid",fill:"#fef3c7"}},
 elNone:{see:"N ✗ · S ✗ · X ✗",w:"Element test: N (✗) · S (✗) · X (✗)",why:"المركب مفيهوش نيتروجين ولا كبريت ولا هالوجين.",v:{type:"elem",e:[0,0,0]}},
 elN:{see:"N ✓ · S ✗ · X ✗",w:"Element test: N (✓) · S (✗) · X (✗)",why:"أيون الأمونيوم NH₄⁺ فيه نيتروجين.",v:{type:"elem",e:[1,0,0]}},
 elNS:{see:"N ✓ · S ✓ · X ✗",w:"Element test: N (✓) · S (✓) · X (✗)",why:"الأنيلين فيه NH₂ (يبقى N)، والـ sulphate فيه S. وده السامبل الوحيد اللي فيه الاتنين.",v:{type:"elem",e:[1,1,0]}},
 /* not-applicable (scheme leaves this line blank / Not applied) */
 naLiq:{na:1,see:"التجربة دي مش بتتعمل للسوايل",w:"Sodalime: Not applied",why:"الـ sodalime للصلب بس. في الريبورت بتاع أي سايل اكتب <b>Not applied</b> في on cold وفي on hot.",v:{type:"na"}},
 naSol:{na:1,see:"مش محتاجها: السامبل داب في المية",w:"(السطر ده بيتساب فاضي)",why:"الـ NaOH والـ Na₂CO₃ والـ HCl بتتعمل للي <b>مدابش</b> في المية بس.",v:{type:"na"}},
 naInsol:{na:1,see:"ماينفعش: السامبل مدابش في المية",w:"(السطر ده بيتساب فاضي)",why:"اللتمس بيتعمل في أنبوبة الذوبان، ولازم السامبل يكون داب أو اختلط بالمية.",v:{type:"na"}},
 naImm:{na:1,see:"ماينفعش: السايل مختلطش بالمية",w:"(السطر ده بيتساب فاضي)",why:"الـ ethyl acetate عمل طبقة لوحده، فاللتمس والـ CuSO₄ بيتسابوا فاضيين في الريبورت بتاعه.",v:{type:"na"}},
 naSolid:{na:1,see:"التجربة دي للسوايل بس",w:"(السطر ده بيتساب فاضي)",why:"الـ CuSO₄ بيكشف لو السايل فيه مية. للصلب السطر ده بيتساب فاضي.",v:{type:"na"}},
 naCold:{na:1,see:"خلاص: السامبل ظهر على البارد",w:"(السطر ده بيتساب فاضي)",why:"الاسكيما بتكتفي بنتيجة <b>on cold</b> للسامبل ده، فسطر on hot بيتساب فاضي."  ,v:{type:"na"}}
};
/* RESULTS: outcome of each test for each sample (from the scheme) */
const R={
gly:{look:"liqVisc",smell:"odorless",water:"miscible",litmus:"noChange",cuso4:"cuBlue",alk:"naSol",sodaC:"naLiq",sodaH:"naLiq",naco3:"noEff",fecl3:"feNone",elem:"elNone"},
eta:{look:"liqMob",smell:"apple",water:"immTop",litmus:"naImm",cuso4:"naImm",alk:"immAll",sodaC:"naLiq",sodaH:"naLiq",naco3:"noEff",fecl3:"feNone",elem:"elNone"},
ace:{look:"liqMob",smell:"vinegar",water:"miscible",litmus:"red",cuso4:"cuBlue",alk:"naSol",sodaC:"naLiq",sodaH:"naLiq",naco3:"eff",fecl3:"bloodRed",elem:"elNone"},
frm:{look:"liqMob",smell:"pungent",water:"miscible",litmus:"noChange",cuso4:"cuBlue",alk:"naSol",sodaC:"naLiq",sodaH:"naLiq",naco3:"noEff",fecl3:"feNone",elem:"elNone"},
cit:{look:"solWhite",smell:"odorless",water:"soluble",litmus:"red",cuso4:"naSolid",alk:"naSol",sodaC:"noObs",sodaH:"burnt",naco3:"eff",fecl3:"dkYellow",elem:"elNone"},
ani:{look:"solGreen",smell:"odorless",water:"soluble",litmus:"red",cuso4:"naSolid",alk:"naSol",sodaC:"fishy",sodaH:"naCold",naco3:"eff",fecl3:"green",elem:"elNS"},
sal:{look:"solWhite",smell:"odorless",water:"soluble",litmus:"noChange",cuso4:"naSolid",alk:"naSol",sodaC:"noObs",sodaH:"phenolic",naco3:"noEff",fecl3:"violet",elem:"elNone"},
ben:{look:"solWhite",smell:"odorless",water:"soluble",litmus:"noChange",cuso4:"naSolid",alk:"naSol",sodaC:"noObs",sodaH:"benzene",naco3:"noEff",fecl3:"buff",elem:"elNone"},
oxa:{look:"solWhite",smell:"odorless",water:"soluble",litmus:"noChange",cuso4:"naSolid",alk:"naSol",sodaC:"ammonia",sodaH:"naCold",naco3:"noEff",fecl3:"lemon",elem:"elN"},
glu:{look:"solWhite",smell:"odorless",water:"soluble",litmus:"noChange",cuso4:"naSolid",alk:"naSol",sodaC:"noObs",sodaH:"burnt",naco3:"noEff",fecl3:"feNone",elem:"elNone"},
sta:{look:"solWhite",smell:"odorless",water:"insoluble",litmus:"naInsol",cuso4:"naSolid",alk:"insolAll",sodaC:"noObs",sodaH:"burnt",naco3:"noEff",fecl3:"feNone",elem:"elNone"},
sac:{look:"solWhite",smell:"odorless",water:"insoluble",litmus:"naInsol",cuso4:"naSolid",alk:"acidSol",sodaC:"noObs",sodaH:"phenolic",naco3:"eff",fecl3:"violet",elem:"elNone"},
pht:{look:"solWhite",smell:"odorless",water:"insoluble",litmus:"naInsol",cuso4:"naSolid",alk:"acidSol",sodaC:"noObs",sodaH:"benzene",naco3:"eff",fecl3:"buffN",elem:"elNone"}};
/* "how to recognise it" one-liners */
const KEY={gly:"السايل الوحيد اللي تقيل (viscous).",eta:"السايل الوحيد اللي مش بيختلط بالمية: بيطفو فوقها، وريحته تفاح.",ace:"ريحة خل، وفوران مع Na₂CO₃، ومع FeCl₃ بعد التعادل أحمر دموي.",frm:"سايل بيختلط بالمية، من غير فوران، وريحته نفّاذة.",cit:"صلب حمضي بيدوب، ومع FeCl₃ بالتسخين أصفر غامق، وريحة سكر محروق.",ani:"الصلب الوحيد اللي لونه مخضر. ريحته سمك مع الـ sodalime، و N و S موجودين.",sal:"بيدوب ومتعادل، ومع FeCl₃ بنفسجي.",ben:"بيدوب ومتعادل، ومع FeCl₃ راسب بيج.",oxa:"بيدوب ومتعادل، ومع FeCl₃ أصفر ليموني، وريحة نشادر، و N موجود.",glu:"بيدوب ومتعادل، ومفيش حاجة مع FeCl₃، وريحة سكر محروق.",sta:"بودرة ناعمة مش بتدوب في أي حاجة، وريحة سكر محروق.",sac:"مش بيدوب في المية، بيفور مع Na₂CO₃، ومع FeCl₃ بنفسجي.",pht:"مش بيدوب في المية، بيفور مع Na₂CO₃، ومن غير بنفسجي، وبيدي buff ppt بعد التعادل."};

/* PREREQUISITES: a test makes sense only after what it depends on (scheme logic) */
const NEED={litmus:[["water"]],cuso4:[["water"]],alk:[["water"]],naco3:[["water"]],sodaC:[["look"]],sodaH:[["look"]],fecl3:[["water"],["litmus","alk","naco3"]]};
const NEEDWHY={litmus:"اللتمس بيتعمل في أنبوبة الذوبان، فلازم تعمل <b>+ مية</b> الأول.",cuso4:"لازم تعرف الأول هو بيختلط بالمية ولا لأ (<b>+ مية</b>).",alk:"دي بتتعمل للي مدابش في المية، فلازم تعمل <b>+ مية</b> الأول.",naco3:"لازم تعرف الأول بيدوب ولا لأ (<b>+ مية</b>)، عشان تعرف هتستخدم Na₂CO₃ صلب ولا محلول.",sodaC:"لازم تعرف الأول هو صلب ولا سايل (<b>بص على السامبل</b>)، لأن الـ sodalime للصلب بس.",sodaH:"لازم تعرف الأول هو صلب ولا سايل (<b>بص على السامبل</b>).",fecl3:"عشان تعرف تسخّن ولا تعادل ولا تسيبه بارد، لازم تعرف الأول هو بيدوب ولا لأ (<b>+ مية</b>)، وحمضي ولا لأ (<b>اللتمس</b> أو <b>Na₂CO₃</b> أو <b>NaOH</b>)."};
/* ============ ENGINE ============ */
const Engine={
 res(s,t){return R[s][t]},
 out(s,t){return OUT[R[s][t]]},
 // keep candidates consistent with every observation made on the unknown
 filter(cands,obs){return cands.filter(c=>obs.every(([t,k])=>R[c][t]===k))},
 // why a candidate was removed: first contradicting observation
 reason(c,obs){for(const [t,k] of obs){if(R[c][t]!==k){return {t,theirs:R[c][t],seen:k}}}return null},
 split(cands,t){const m={};cands.forEach(c=>{(m[R[c][t]]=m[R[c][t]]||[]).push(c)});return m},
 // best next test: most groups, then smallest largest group; ties -> earlier in report order
 ok(t,done){return (NEED[t]||[]).every(any=>any.some(x=>done.includes(x)))},
 best(cands,done){let b=null,bs=null;TESTS.forEach((T,i)=>{if(done.includes(T.id)||!this.ok(T.id,done))return;const g=Object.values(this.split(cands,T.id));if(g.length<2)return;const sc=[g.length,-Math.max(...g.map(x=>x.length)),-i];if(!bs||sc[0]>bs[0]||(sc[0]==bs[0]&&(sc[1]>bs[1]||(sc[1]==bs[1]&&sc[2]>bs[2])))){b=T.id;bs=sc}});return b},
 // par: tests the hint strategy needs to isolate sample s
 par(s){let c=[...ORDER],done=[],n=0;while(c.length>1&&n<12){const t=this.best(c,done);if(!t)break;done.push(t);n++;c=c.filter(x=>R[x][t]===R[s][t])}return n}
};
if(typeof module!=="undefined")module.exports={SAMPLES,ORDER,TESTS,OUT,R,KEY,Engine,NEED};
