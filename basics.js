// The 300 most frequent words, each once, inside short sentences. Same line format as stories.js.
window.BASICS = `
*I* *am* *in* *the* *car*. | أنا في العربية. | I=أنا; be=يكون (am / is / are); in=في; the=الـ; car=عربية
*He* *has* *a* *big* *house*. | هو عنده بيت كبير. | he=هو; have=عنده; a=أداة نكرة (واحد); big=كبير; house=بيت
*She* *works* *for* *this* *company*. | هي بتشتغل في الشركة دي. | she=هي; work=يشتغل; for=لـ / لصالح; this=ده / دي; company=شركة
*They* *do* *not* *like* *it*. | هما مش بيحبوه. | they=هما; do=فعل مساعد / يعمل; not=مش; like=يحب; it=هو / هي (لغير العاقل)
*We* *will* *go* *to* *school*. | هنروح المدرسة. | we=إحنا; will=هـ (مستقبل); go=يروح; to=إلى; school=مدرسة
*You* *can* *get* *one* *here*. | تقدر تجيب واحد من هنا. | you=أنت; can=يقدر; get=يجيب / يحصل على; one=واحد; here=هنا
*What* *would* your *friend* *say* *about* it? | صاحبك كان هيقول إيه عن الموضوع؟ | what=إيه; would=كان هـ; friend=صاحب; say=يقول; about=عن
*Who* *knows* *where* the *book* is *today*? | مين عارف الكتاب فين النهارده؟ | who=مين; know=يعرف; where=فين; book=كتاب; today=النهارده
*There* are *many* *people* *at* the *market*. | في ناس كتير في السوق. | there=في / هناك; many=كتير (للمعدود); people=ناس; at=في / عند; market=سوق
*If* you *want*, *take* *some* of *that*. | لو عايز، خد شوية من ده. | if=لو; want=عايز; take=ياخد; some=شوية / بعض; that=ده / ذلك
*Look* *up* the *word* *or* *ask* me. | دوّر على معنى الكلمة أو اسألني. | look=يبص (look up يدوّر على معلومة); up=فوق; word=كلمة; or=أو; ask=يسأل
I *think* *so*, *but* I *need* *more*. | أظن كده، بس محتاج أكتر. | think=يفكر / يظن; so=كده / لذلك; but=بس / لكن; need=محتاج; more=أكتر
*When* did she *come* *back* *from* work *last* *week*? | رجعت من الشغل إمتى الأسبوع اللي فات؟ | when=إمتى / لما; come=ييجي; back=رجوع / ورا; from=من; last=اللي فات / آخر; week=أسبوع
*See* you *next* *month*, *as* *always*. | أشوفك الشهر الجاي زي كل مرة. | see=يشوف; next=الجاي; month=شهر; as=زي / كما; always=دايمًا
*No*, *all* *of* the *rooms* are *very* *small*. | لأ، كل الأوض صغيرة جدًا. | no=لأ; all=كل; of=بتاع / من; room=أوضة; very=جدًا; small=صغير
*Which* *way* is *right*, and *how* *far* is it? | أنهي طريق صح، وبعيد قد إيه؟ | which=أنهي; way=طريق / طريقة; right=صح / يمين; how=إزاي / قد إيه; far=بعيد
*Good* *students* *read* and *write* *every* *day*. | الطلبة الشاطرين بيقروا ويكتبوا كل يوم. | good=كويس; student=طالب; read=يقرا; write=يكتب; every=كل; day=يوم
I *just* *use* it *now* and *then* *because* it's *old*. | بستخدمه من وقت للتاني بس عشان قديم. | just=بس / مجرد; use=يستخدم; now=دلوقتي; then=بعدين (now and then من وقت للتاني); because=عشان; old=قديم / كبير في السن
We *could* *make* it *well* *without* *help*. | كنا نقدر نعمله كويس من غير مساعدة. | could=كان يقدر; make=يعمل / يصنع; well=بشكل كويس; without=من غير; help=مساعدة
This *year* was *much* *harder* *than* the *first*. | السنة دي كانت أصعب بكتير من الأولى. | year=سنة; much=بكتير / كتير; hard=صعب; than=من (للمقارنة); first=أول
*Only* a *few* *children* *also* *speak* English. | عدد قليل بس من الأطفال بيتكلم إنجليزي كمان. | only=بس / فقط; few=قليل (للمعدود); child=طفل (children أطفال); also=كمان; speak=يتكلم
*Give* me *any* *other* *new* *idea*. | اديني أي فكرة جديدة تانية. | give=يدّي; any=أي; other=تاني / آخر; new=جديد; idea=فكرة
*Let* me *find* *out* the *reason* *after* class. | خليني أعرف السبب بعد الحصة. | let=يخلّي / يسمح; find=يلاقي (find out يعرف); out=بره; reason=سبب; after=بعد
*Put* your *hand* *on* your *head* and *hold* it there. | حط إيدك على راسك وثبتها هناك. | put=يحط; hand=إيد; on=على; head=راس; hold=يمسك / يثبّت
Our *home* is in a *quite* *large* *place* *between* two *cities*. | بيتنا في مكان كبير إلى حد ما بين مدينتين. | home=بيت / موطن; quite=إلى حد ما; large=كبير / واسع; place=مكان; between=بين; city=مدينة
*Turn* it *off* and *close* the door *before* *night*. | اطفيه واقفل الباب قبل الليل. | turn=يلف (turn off يطفي); off=مطفي / بعيد عن; close=يقفل / قريب; before=قبل; night=ليل
*Thank* you, I *really* *feel* *great* *again*. | شكرًا، أنا فعلًا حاسس إني تمام تاني. | thank=يشكر; really=فعلًا; feel=يحس; great=عظيم; again=تاني / مرة أخرى
*Life* *should* be *long* and *open* to *change*. | المفروض الحياة تكون طويلة ومنفتحة على التغيير. | life=حياة; should=المفروض; long=طويل; open=مفتوح / يفتح; change=تغيير
*Another* *man* *called* and *left* his *number*. | راجل تاني اتصل وساب رقمه. | another=واحد تاني; man=راجل; call=يتصل / ينادي; leave=يسيب / يمشي (الماضي left); number=رقم
*Tell* the *woman* to *bring* *both* *names*. | قول للست تجيب الاسمين. | tell=يقول لـ; woman=ست; bring=يجيب معاه; both=الاتنين; name=اسم
*Show* me *something* that *costs* *less* *money*. | وريني حاجة تكلف فلوس أقل. | show=يوري; something=حاجة; cost=يكلّف; less=أقل; money=فلوس
The *train* goes *through* a *low* *area* *under* the bridge. | القطر بيعدي من منطقة منخفضة تحت الكوبري. | train=قطر / يدرّب; through=من خلال; low=منخفض; area=منطقة; under=تحت
We *still* have the *same* *problem* *with* the *program*, *too*. | لسه عندنا نفس المشكلة مع البرنامج كمان. | still=لسه; same=نفس; problem=مشكلة; with=مع; program=برنامج; too=كمان / زيادة عن اللزوم
*Try* to *start* your *own* *business* *early*. | حاول تبدأ مشروعك الخاص بدري. | try=يحاول; start=يبدأ; own=خاص بيه / يمتلك; business=شغل / مشروع; early=بدري
I *meet* my *family* *once* a week, and we *talk* a *lot*. | بقابل عيلتي مرة في الأسبوع وبنتكلم كتير. | meet=يقابل; family=عيلة; once=مرة واحدة; talk=يتكلم; lot=كتير (a lot)
*Each* *country* in the *world* has a *different* *part* to *play*. | كل بلد في العالم ليها دور مختلف. | each=كل واحد; country=بلد; world=العالم; different=مختلف; part=جزء / دور; play=يلعب
*Why* did he *become* *bad* at the *end* of the *term*? | ليه بقى وحش في آخر الترم؟ | why=ليه; become=يبقى / يصبح; bad=وحش; end=نهاية; term=ترم / مصطلح
They *live* *down* the road, *around* a *little* *group* of shops. | ساكنين آخر الشارع حوالين مجموعة محلات صغيرة. | live=يعيش / يسكن; down=تحت / على طول الشارع; around=حوالين; little=صغير / قليل; group=مجموعة
You *must* *never* *pay* *such* a *high* *price*. | أوعى تدفع سعر عالي زي ده أبدًا. | must=لازم; never=أبدًا; pay=يدفع; such=زي كده / لهذه الدرجة; high=عالي; price=سعر
I *might* be *late*, or I *may* not *even* see the *party*. | احتمال أتأخر، ويمكن حتى مالحقش الحفلة. | might=احتمال (أضعف); late=متأخر; may=يمكن; even=حتى; party=حفلة / حزب
What does this *thing* *mean* to *most* *local* *parents*? | الحاجة دي معناها إيه لأغلب الأهالي في المنطقة؟ | thing=حاجة; mean=يعني / يقصد; most=أغلب; local=محلي; parent=أب أو أم
The *report* *includes* an *important* *fact* about the *case*. | التقرير فيه معلومة مهمة عن القضية. | report=تقرير; include=يشمل; important=مهم; fact=حقيقة; case=حالة / قضية
It *seems* this *kind* of *course* *keeps* you *interested*. | باين إن النوع ده من الكورسات بيخليك مهتم. | seem=يبدو; kind=نوع / طيب; course=كورس; keep=يفضل / يحتفظ; interest=اهتمام (interested مهتم)
I *heard* the *question* *during* the *second* *hour*. | سمعت السؤال أثناء الساعة التانية. | hear=يسمع; question=سؤال; during=أثناء; second=تاني / ثانية; hour=ساعة
The *system* *follows* a *set* *order* and a clear *process*. | النظام بيمشي على ترتيب محدد وخطوات واضحة. | system=نظام; follow=يتبع; set=محدد / مجموعة / يضبط; order=ترتيب / طلب; process=عملية (خطوات)
We *begin* to *study* *together* and *learn* at our *level*. | بنبدأ نذاكر سوا ونتعلم على مستوانا. | begin=يبدأ; study=يذاكر; together=سوا; learn=يتعلم; level=مستوى
She has *run* the *service* *since* we *moved* *away*. | هي بتدير الخدمة من ساعة ما نقلنا بعيد. | run=يدير / يجري; service=خدمة; since=من ساعة / منذ; move=ينقل / يتحرك; away=بعيد
The *state* *government* will *provide* *information* on the *issue*. | حكومة الولاية هتوفر معلومات عن الموضوع. | state=ولاية / دولة / حالة; government=حكومة; provide=يوفّر; information=معلومات; issue=موضوع / مشكلة
*However*, we can't *build* it *within* a week, *although* we *hope* so. | لكن مانقدرش نبنيه خلال أسبوع، مع إننا نتمنى ده. | however=لكن / مع ذلك; build=يبني; within=خلال / في حدود; although=مع إن; hope=يتمنى
*Yes*, I *believe* she *loves* her *job*, *though* it's hard. | أيوه، أعتقد إنها بتحب شغلها رغم إنه صعب. | yes=أيوه; believe=يعتقد / يصدّق; love=يحب; job=وظيفة; though=رغم إن
For *example*, as a *result* of the *plan*, the *offers* *increased*. | مثلًا، نتيجة للخطة العروض زادت. | example=مثال; result=نتيجة; plan=خطة; offer=عرض / يعرض; increase=يزيد
What *happens* if he *buys* it and doesn't *understand* the *form*? | إيه اللي يحصل لو اشتراه ومافهمش الاستمارة؟ | happen=يحصل; buy=يشتري; understand=يفهم; form=استمارة / شكل
A good *person* can *lead*, *face* problems and *support* every *member*. | الشخص الكويس يقدر يقود ويواجه المشاكل ويدعم كل عضو. | person=شخص; lead=يقود; face=يواجه / وش; support=يدعم; member=عضو
I have *enough* *experience*, and I'm *able* to wait *until* they are *sure*. | عندي خبرة كفاية وأقدر أستنى لحد ما يتأكدوا. | enough=كفاية; experience=خبرة / تجربة; able=قادر; until=لحد; sure=متأكد
Stand on this *side* of the *line*, *whether* you are *present* or *against* it. | اقف في الناحية دي من الخط، سواء موجود أو ضده. | side=ناحية / جانب; line=خط; whether=سواء / إذا; present=موجود / حاضر; against=ضد
At *least*, *spend* time with people your *age* as *often* as *possible*. | على الأقل اقضي وقت مع ناس من سنك كل ما تقدر. | least=الأقل (at least على الأقل); spend=يقضي / يصرف; age=سن; often=كتير (تكرار); possible=ممكن
*Actually*, I'd *rather* *consider* it from this *point* of *view*. | في الحقيقة أفضّل أفكر فيها من وجهة النظر دي. | actually=في الحقيقة; rather=أفضّل / بالأحرى; consider=يفكر في / يعتبر; point=نقطة; view=نظرة / منظر (point of view وجهة نظر)
*Young* people got *into* the *public* park *by* jumping *over* the wall. | شباب دخلوا الحديقة العامة بإنهم نطوا من فوق السور. | young=صغير في السن; into=لجوه; public=عام; by=عن طريق / بواسطة; over=من فوق
Take your *time* *and* rest for a *while*. | خد وقتك وارتاح شوية. | time=وقت; and=و; while=فترة / بينما
`.trim().split('\n').map(x => {
  const [en, ar, g] = x.split('|').map(y => y.trim());
  return { en, ar, w: g.split(';').map(y => y.split('=').map(z => z.trim())) };
});
