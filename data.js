// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   DATA – HSK 5 上册 + 下册 (Full 36 Lessons)
//   Part 1 of 4 – Lessons 01–06
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const HSK_DATA = Object.freeze([
    // ============================================================
    // L01
    // ============================================================
    {
        id: 'L01',
        title: '爱的细节',
        content: `电台要选出一对最恩爱的夫妻。对比后，有三对夫妻入围。
评委叫第一对夫妻说说他俩是如何恩爱的。妻子说，前几年她全身瘫痪了，医生说她站起来的可能性很小。别人都觉得她的丈夫会跟她离婚，她也想过要自杀。但丈夫一直鼓励她，为她不知找了多少家医院，并且几年如一日地照顾她，从不抱怨。在丈夫的爱护和努力下，她终于又站了起来。她的故事十分感人，评委们听了都很感动。
随后进来的是第二对夫妻，他俩说，十几年的婚姻生活中，他们从来没为任何事红过脸、吵过架，一直相亲相爱、相敬如宾。评委们听了暗暗点头。
轮到第三对夫妻了，却很长时间不见人。评委们等得有些不耐烦，就走出来看个究竟。只见第三对夫妻仍然坐在门口，男人的头靠在女人的肩膀上，睡着了。一个评委要上前喊醒那个男的，女的却伸出手指做了个小声的动作，然后小心地从包里拿出纸笔，用左手歪歪扭扭写下一行字递给评委，而她的右肩一直让丈夫的脑袋靠着。评委们看那纸条上面写着:别出声，他昨晚没睡好。一个评委提起笔在后面续写了一句话:但是女士，我们得听你们夫妻俩的叙述啊!女人又写:那我们就不参加了。
大家很吃惊，这个女人为了不影响丈夫睡觉，居然放弃这次机会!但评委们还是决定先不催他们，而是再等待一段时间。
过了一会儿，男人醒了。评委们问他怎么那么累。男人不好意思地笑笑说:"我家住一楼，蚊子多。昨晚半夜我被蚊子叮醒了，我怕我老婆再被吵醒，所以后半夜就在为她赶蚊子。"
最后的结果是，电台增加了两项奖项，将第一对夫妻评为"患难与共夫妻"，将第二对夫妻评为"相敬如宾夫妻"，而真正的"最恩爱夫妻"奖，却给了第三对夫妻。`,
        vocab: [
            { chinese: '细节', pinyin: 'xìjié', english: 'detail', pos: 'noun' },
            { chinese: '电台', pinyin: 'diàntái', english: 'radio station', pos: 'noun' },
            { chinese: '恩爱', pinyin: 'ēn ài', english: 'loving (of husband and wife)', pos: 'adj' },
            { chinese: '对比', pinyin: 'duìbǐ', english: 'to compare, to contrast', pos: 'verb' },
            { chinese: '入围', pinyin: 'rùwéi', english: 'to be shortlisted', pos: 'verb' },
            { chinese: '评委', pinyin: 'píngwěi', english: 'judge, member of a judging panel', pos: 'noun' },
            { chinese: '如何', pinyin: 'rúhé', english: 'how', pos: 'pron' },
            { chinese: '瘫痪', pinyin: 'tānhuàn', english: 'to be paralyzed', pos: 'verb' },
            { chinese: '离婚', pinyin: 'líhūn', english: 'to divorce', pos: 'verb' },
            { chinese: '自杀', pinyin: 'zìshā', english: 'to commit suicide', pos: 'verb' },
            { chinese: '抱怨', pinyin: 'bàoyuàn', english: 'to complain', pos: 'verb' },
            { chinese: '爱护', pinyin: 'àihù', english: 'to take good care of', pos: 'verb' },
            { chinese: '婚姻', pinyin: 'hūnyīn', english: 'marriage', pos: 'noun' },
            { chinese: '吵架', pinyin: 'chǎojià', english: 'to quarrel', pos: 'verb' },
            { chinese: '相敬如宾', pinyin: 'xiāngjìng rúbīn', english: 'to respect each other like guests', pos: 'idiom' },
            { chinese: '暗暗', pinyin: 'àn àn', english: 'secretly, to oneself', pos: 'adv' },
            { chinese: '轮', pinyin: 'lún', english: 'to take turns', pos: 'verb' },
            { chinese: '不耐烦', pinyin: 'bù nàifán', english: 'impatient', pos: 'adj' },
            { chinese: '靠', pinyin: 'kào', english: 'to lean against', pos: 'verb' },
            { chinese: '肩膀', pinyin: 'jiānbǎng', english: 'shoulder', pos: 'noun' },
            { chinese: '喊', pinyin: 'hǎn', english: 'to shout, to call', pos: 'verb' },
            { chinese: '伸', pinyin: 'shēn', english: 'to stretch, to extend', pos: 'verb' },
            { chinese: '手指', pinyin: 'shǒuzhǐ', english: 'finger', pos: 'noun' },
            { chinese: '歪歪扭扭', pinyin: 'wāiwāi niǔniǔ', english: 'crooked, askew', pos: 'adj' },
            { chinese: '递', pinyin: 'dì', english: 'to hand over, to pass', pos: 'verb' },
            { chinese: '脑袋', pinyin: 'nǎodai', english: 'head', pos: 'noun' },
            { chinese: '女士', pinyin: 'nǚshì', english: 'lady, madam', pos: 'noun' },
            { chinese: '叙述', pinyin: 'xùshù', english: 'to narrate', pos: 'verb' },
            { chinese: '居然', pinyin: 'jūrán', english: 'unexpectedly', pos: 'adv' },
            { chinese: '催', pinyin: 'cuī', english: 'to urge, to push', pos: 'verb' },
            { chinese: '等待', pinyin: 'děngdài', english: 'to wait', pos: 'verb' },
            { chinese: '蚊子', pinyin: 'wénzi', english: 'mosquito', pos: 'noun' },
            { chinese: '半夜', pinyin: 'bànyè', english: 'midnight', pos: 'noun' },
            { chinese: '叮', pinyin: 'dīng', english: 'to bite, to sting', pos: 'verb' },
            { chinese: '老婆', pinyin: 'lǎopo', english: 'wife', pos: 'noun' },
            { chinese: '吵', pinyin: 'chǎo', english: 'to make a noise; noisy', pos: 'verb/adj' },
            { chinese: '项', pinyin: 'xiàng', english: 'measure word for itemized things', pos: 'measure' },
            { chinese: '患难与共', pinyin: 'huànnàn yǔgòng', english: 'to share weal and woe', pos: 'idiom' },
        ],
        notes: [
            { title: '如何', content: '代词，用来询问方式。也常用于句末，用来征求意见或询问状况。', examples: ['我们明天举行会议，讨论这个问题该如何解决。', '评委叫第一对夫妻说说他俩是如何恩爱的。', '我们希望由你来负责解决这个问题，如何？', '"80后"们月收入情况如何？'], type: 'grammar' },
            { title: '靠', content: '动词，常见格式为"靠着/在……"，把身体的部分重量让别人或物体支撑。也表示依靠、得益于；还表示接近。', examples: ['王老师喜欢靠着桌子讲课。', '……男人的头靠在女人的肩膀上，睡着了。', '"在家靠父母，出门靠朋友"，有什么事情我能帮忙的，你们尽管开口。', '没有一个人可以完全不靠别人而生活。', '我的座位是17号，是靠窗的座位。', '以后我一定要买一个靠海的房子，这样我每天都能听到大海的声音。'], type: 'grammar' },
            { title: '居然', content: '副词，表示没想到、出乎意料。', examples: ['这么简单的题，你居然也不会做？上课时都干什么去了？', '没想到居然在这儿碰到你！你也去上海？', '……这个女人为了不影响丈夫睡觉，居然放弃这次机会！'], type: 'grammar' },
            { title: '如何 — 怎么', content: '都是代词，都可用于询问方式。如何多用于书面语；怎么可用于口语，也可用于询问原因。', examples: ['只有知道如何/怎么停止的人，才知道如何/怎么高速前进。', '如：该如何爱护我们的地球？ 如：你今天是怎么来的？', '如：最近身体如何？ 如：怎么，你不认识我了？！'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：催 递 喊 项 爱护 抱怨 等待', items: [{ blank: '她从小就 _____ 小动物。', answer: '爱护' }, { blank: '关于这段对话，下面哪一 _____ 是正确的？', answer: '项' }, { blank: '请大家耐心地 _____ 一会儿，不要 _____ 他。', answer: '等待,催' }, { blank: '请把那本杂志 _____ 给我。', answer: '递' }, { blank: '火车快到的时候你 _____ 我一声。', answer: '喊' }, { blank: '不要总是 _____ 别人，要想想能不能改变自己。', answer: '抱怨' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '你的病都好了吗？现在感觉 _____', options: ['A.如何', 'B.怎么'], answer: 'A' }, { question: '电视里广告太多让观众感到很不 _____', options: ['A.耐心', 'B.耐烦'], answer: 'B' }, { question: '这儿太 _____ 了，我们换个地方吧。', options: ['A.吵', 'B.吵架'], answer: 'A' }, { question: '他这么年轻，没想到 _____ 是一位著名的作家。', options: ['A.居然', 'B.仍然'], answer: 'A' }] }
        ]
    },
    // ============================================================
    // L02
    // ============================================================
    {
        id: 'L02',
        title: '留串钥匙给父母',
        content: `父母一辈子住在农村老家，对老屋的感情，就像没断奶的孩子对母亲一样。因此长年以来，父母很少离开老屋，尽管姥姥、舅舅和姑姑都在城里，父母也坚决不在城里住。
去年，在我和妻子的努力下，我们终于用打工挣的钱，在县里买了一套新房。新房装修完，父母第一次走进新房时，高兴得不得了。妻子提出留一串钥匙给父母，可他们拒绝了。那天，父亲喝醉了，等他醒时，天色已晚。我和妻子强烈留父母在新房住一夜，第二天再回，但他们仍坚持坐上了最后一趟回老家的车。
一段时间后，我和妻子又准备去外地打工，新房只能上锁空着。临走那天，父亲从老家赶来送我们。父亲悄悄把我拉到一边说："你妈说了，你还是留一串新房的钥匙给我们，要是我和你妈什么时候想来了，就来住上几天，顺便给你们晒晒被子，打扫打扫卫生。"父亲说这话时，轻声细语，还红着脸，像个害羞的孩子。
转眼又是半年，我们回家时是一个深冬的夜里。下了长途车，儿子被冻得大哭。我和妻子想象着打开家门满是灰尘、冷冷清清的景象，觉得心里发寒。来到楼下，抬头一看，却发现自家亮着灯光。上了楼，开门的竟是微笑着的父母，温暖的气息立刻扑面而来：室内打扫得干干净净，暖气开着，水已温热，卧室床上的被子已铺好，厨房里飘来阵阵饭菜香……
父亲说："你妈昨天接到电话，知道你们今晚回来，今天来新房忙了一天了。"原来父母要我留下串钥匙，只是为了让我们回来时，能立刻感受到家的温暖！我鼻子一酸，流下了热泪……`,
        vocab: [
            { chinese: '串', pinyin: 'chuàn', english: 'bunch, string', pos: 'measure' },
            { chinese: '一辈子', pinyin: 'yībèizi', english: 'all one\'s life', pos: 'noun' },
            { chinese: '农村', pinyin: 'nóngcūn', english: 'countryside', pos: 'noun' },
            { chinese: '屋(子)', pinyin: 'wū(zi)', english: 'house', pos: 'noun' },
            { chinese: '断', pinyin: 'duàn', english: 'to cut off, to stop', pos: 'verb' },
            { chinese: '以来', pinyin: 'yǐlái', english: 'since', pos: 'noun' },
            { chinese: '姥姥', pinyin: 'lǎolao', english: 'maternal grandma', pos: 'noun' },
            { chinese: '舅舅', pinyin: 'jiùjiu', english: 'uncle (mother\'s brother)', pos: 'noun' },
            { chinese: '姑姑', pinyin: 'gūgu', english: 'aunt (father\'s sister)', pos: 'noun' },
            { chinese: '坚决', pinyin: 'jiānjué', english: 'resolute, determined', pos: 'adj' },
            { chinese: '打工', pinyin: 'dǎgōng', english: 'to work for others', pos: 'verb' },
            { chinese: '挣', pinyin: 'zhèng', english: 'to earn', pos: 'verb' },
            { chinese: '县', pinyin: 'xiàn', english: 'county', pos: 'noun' },
            { chinese: '套', pinyin: 'tào', english: 'set, suite', pos: 'measure' },
            { chinese: '装修', pinyin: 'zhuāngxiū', english: 'to decorate', pos: 'verb' },
            { chinese: '不得了', pinyin: 'bùdéliǎo', english: 'extremely', pos: 'adj' },
            { chinese: '醉', pinyin: 'zuì', english: 'to be drunk', pos: 'verb' },
            { chinese: '强烈', pinyin: 'qiángliè', english: 'strong and vehement', pos: 'adj' },
            { chinese: '夜', pinyin: 'yè', english: 'night', pos: 'noun' },
            { chinese: '锁', pinyin: 'suǒ', english: 'lock; to lock up', pos: 'noun/verb' },
            { chinese: '临', pinyin: 'lín', english: 'about to, just before', pos: 'prep' },
            { chinese: '悄悄', pinyin: 'qiāoqiāo', english: 'quietly, secretly', pos: 'adv' },
            { chinese: '晒', pinyin: 'shài', english: 'to dry in the sun', pos: 'verb' },
            { chinese: '被子', pinyin: 'bèizi', english: 'quilt', pos: 'noun' },
            { chinese: '长途', pinyin: 'chángtú', english: 'long-distance', pos: 'adj' },
            { chinese: '冻', pinyin: 'dòng', english: 'to freeze', pos: 'verb' },
            { chinese: '想象', pinyin: 'xiǎngxiàng', english: 'to imagine', pos: 'verb' },
            { chinese: '灰尘', pinyin: 'huīchén', english: 'dust', pos: 'noun' },
            { chinese: '亮', pinyin: 'liàng', english: 'bright; to shine', pos: 'adj/verb' },
            { chinese: '微笑', pinyin: 'wēixiào', english: 'to smile; smile', pos: 'verb/noun' },
            { chinese: '温暖', pinyin: 'wēnnuǎn', english: 'warm', pos: 'adj/verb' },
            { chinese: '立刻', pinyin: 'lìkè', english: 'at once', pos: 'adv' },
            { chinese: '扑', pinyin: 'pū', english: 'to pounce on', pos: 'verb' },
            { chinese: '卧室', pinyin: 'wòshì', english: 'bedroom', pos: 'noun' },
            { chinese: '铺', pinyin: 'pū', english: 'to spread', pos: 'verb' },
            { chinese: '飘', pinyin: 'piāo', english: 'to waft', pos: 'verb' },
            { chinese: '阵', pinyin: 'zhèn', english: 'measure word for short periods', pos: 'measure' },
            { chinese: '感受', pinyin: 'gǎnshòu', english: 'to feel; feeling', pos: 'verb/noun' },
            { chinese: '流泪', pinyin: 'liú lèi', english: 'to shed tears', pos: 'verb' },
        ],
        notes: [
            { title: '以来', content: '名词，"……以来"，表示从过去某时到现在的一段时间。', examples: ['改革开放以来，中国发生了巨大的变化。', '因此长年以来，父母很少离开老屋。', '一直以来，"80后"这个词儿都含有年轻的味道。'], type: 'grammar' },
            { title: '临', content: '动词，表示靠近、对着。也可做介词，"临……(时/前)"表示快到某一行为发生的时间。', examples: ['我想买一套不临街的房子，这样不会太吵。', '临江新修了一条路，晚饭后很多人都去那儿散步。', '这是我临离开北京的时候买的。', '临走那天，父亲从老家赶来送我们。'], type: 'grammar' },
            { title: '立刻', content: '副词，"立刻 + 动词"，表示马上，强调一个动作紧接着前一个动作发生。', examples: ['上了楼，开门的竟是微笑着的父母，温暖的气息立刻扑面而来……', '原来父母要我留下串钥匙，只是为了让我们回来时，能立刻感受到家的温暖！', '那两只羊一见到青草，就立刻去吃草了，哪还有心思打架呢？'], type: 'grammar' },
            { title: '悄悄 — 偷偷', content: '都是副词，都有做事不让人发现的意思。悄悄强调声音很小；偷偷强调行为不愿被人知道。', examples: ['他悄悄/偷偷地走了出去。', '父亲悄悄把我拉到一边说话。', '他谁也没告诉，偷偷去旅行了。'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：断 套 锁 挣 长途 打工 强烈 想象', items: [{ blank: '你觉得我穿这 _____ 西服去电视台参加节目怎么样？', answer: '套' }, { blank: '我不能 _____ 她喝醉了会是什么样子。', answer: '想象' }, { blank: '国际 _____ 电话很贵，现在我们一般上网聊天儿。', answer: '长途' }, { blank: '因为同学们 _____ 要求，我们决定这个周末出去活动。', answer: '强烈' }, { blank: '房门被反 _____ 上了，他从窗户里跳出来，把腿摔 _____ 了。', answer: '锁,断' }, { blank: '暑假的时候我想去 _____ 两个月 _____ 点儿钱。', answer: '打工,挣' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '他的态度很 _____ ，恐怕不会改变主意了。', options: ['A.坚决', 'B.坚持'], answer: 'A' }, { question: '只有一个星期了，春节 _____ 就要到了。', options: ['A.立刻', 'B.马上'], answer: 'B' }, { question: '最近气温太低，河里的水都被 _____ 住了。', options: ['A.冻', 'B.冷'], answer: 'A' }, { question: '女服务员给了我一个 _____ 的微笑。', options: ['A.暖和', 'B.温暖'], answer: 'B' }] }
        ]
    },
    // ============================================================
    // L03
    // ============================================================
    {
        id: 'L03',
        title: '人生有选择，一切可改变',
        content: `翟峰和妻子都是铁路工人，工作稳定、待遇不错。他们有房有车，从不用为生活发愁。可翟峰却不想一辈子过这样平静的生活。通过电视，翟峰迷上了帆船，他觉得帆船能带他撞开"世界之门"：只要有一艘船，就能航行在无边无际的海上，到任何自己想去的地方。
由于翟峰和妻子没有积蓄，于是卖房卖车，买下了一艘二手船，翟峰叫它"彩虹号"。出发前，翟峰自学了航海知识。然而，包括翟峰的父母，所有人都觉得，翟峰"疯了"。
2012年11月24日，辞了职的翟峰和妻子带着休学的女儿，第一次驾驶帆船出海了。白天，翟峰和妻子轮流驾船。女儿在船上看书、学习、画画儿。下午海面平静时，翟峰会和妻子下海游泳或者钓鱼。该吃饭时，妻子会给全家人做一顿美味的海鲜。
傍晚是一家人最舒适的时候。干完活儿，一家人坐在一起，用电脑看看电影，或者聊聊天儿。这样的生活，是翟峰盼望已久的。以前陆地上的夜晚，他们在各自的房间，一家人没有更多的交流。
中国有句老话，可上山，勿下海。美好的时刻过去后是一个个紧张的夜晚。一路上，翟峰一家经历了船身着火、漏水等大大小小十多次险情。他们最怕雷电交加的时刻，因为小船随时有可能被下一道闪电击到，一家三口只能紧紧拥抱在一起，希望闪电快快过去。
在经历了八个月、航行了4000多海里之后，翟峰一家终于回到了家。
翟峰相信，一切只是开始，航海就是他人生道路上一段长长的台阶，通向他想要的未来。"我和太太想要看看这个时代、这个世界到底是什么样子。人生有选择，一切可改变"。下一站，他们想去澳洲和新西兰。等待今年11月的北风，北风南下之时，他们将再次出发。`,
        vocab: [
            { chinese: '人生', pinyin: 'rénshēng', english: 'life', pos: 'noun' },
            { chinese: '工人', pinyin: 'gōngrén', english: 'worker', pos: 'noun' },
            { chinese: '稳定', pinyin: 'wěndìng', english: 'stable', pos: 'adj' },
            { chinese: '待遇', pinyin: 'dàiyù', english: 'pay and perks', pos: 'noun' },
            { chinese: '发愁', pinyin: 'fāchóu', english: 'to worry', pos: 'verb' },
            { chinese: '平静', pinyin: 'píngjìng', english: 'quiet, peaceful', pos: 'adj' },
            { chinese: '帆船', pinyin: 'fānchuán', english: 'sailing boat', pos: 'noun' },
            { chinese: '撞', pinyin: 'zhuàng', english: 'to bump against', pos: 'verb' },
            { chinese: '艘', pinyin: 'sōu', english: 'measure word for boats', pos: 'measure' },
            { chinese: '航行', pinyin: 'hángxíng', english: 'to sail', pos: 'verb' },
            { chinese: '积蓄', pinyin: 'jīxù', english: 'savings; to save', pos: 'noun/verb' },
            { chinese: '二手', pinyin: 'èrshǒu', english: 'second-hand', pos: 'adj' },
            { chinese: '彩虹', pinyin: 'cǎihóng', english: 'rainbow', pos: 'noun' },
            { chinese: '包括', pinyin: 'bāokuò', english: 'to include', pos: 'verb' },
            { chinese: '疯', pinyin: 'fēng', english: 'to be crazy', pos: 'verb' },
            { chinese: '辞职', pinyin: 'cízhí', english: 'to quit a job', pos: 'verb' },
            { chinese: '驾驶', pinyin: 'jiàshǐ', english: 'to drive, to pilot', pos: 'verb' },
            { chinese: '轮流', pinyin: 'lúnliú', english: 'to take turns', pos: 'verb' },
            { chinese: '钓', pinyin: 'diào', english: 'to fish with a hook', pos: 'verb' },
            { chinese: '顿', pinyin: 'dùn', english: 'measure word for meals', pos: 'measure' },
            { chinese: '海鲜', pinyin: 'hǎixiān', english: 'seafood', pos: 'noun' },
            { chinese: '傍晚', pinyin: 'bàngwǎn', english: 'towards evening', pos: 'noun' },
            { chinese: '舒适', pinyin: 'shūshì', english: 'comfortable', pos: 'adj' },
            { chinese: '干活儿', pinyin: 'gàn huór', english: 'to work', pos: 'verb' },
            { chinese: '盼望', pinyin: 'pànwàng', english: 'to look forward to', pos: 'verb' },
            { chinese: '陆地', pinyin: 'lùdì', english: 'land', pos: 'noun' },
            { chinese: '各自', pinyin: 'gèzì', english: 'each, respective', pos: 'pron' },
            { chinese: '勿', pinyin: 'wù', english: 'don\'t (used in imperative sentences)', pos: 'adv' },
            { chinese: '时刻', pinyin: 'shíkè', english: 'moment', pos: 'noun' },
            { chinese: '着火', pinyin: 'zháohuǒ', english: 'to catch fire', pos: 'verb' },
            { chinese: '漏', pinyin: 'lòu', english: 'to leak', pos: 'verb' },
            { chinese: '雷', pinyin: 'léi', english: 'thunder', pos: 'noun' },
            { chinese: '随时', pinyin: 'suíshí', english: 'at any time', pos: 'adv' },
            { chinese: '闪电', pinyin: 'shǎndiàn', english: 'lightning', pos: 'noun' },
            { chinese: '击', pinyin: 'jī', english: 'to hit, to strike', pos: 'verb' },
            { chinese: '拥抱', pinyin: 'yōngbào', english: 'to hug', pos: 'verb' },
            { chinese: '海里', pinyin: 'hǎilǐ', english: 'sea mile', pos: 'measure' },
            { chinese: '台阶', pinyin: 'táijiē', english: 'flight of steps', pos: 'noun' },
            { chinese: '未来', pinyin: 'wèilái', english: 'future', pos: 'noun' },
            { chinese: '太太', pinyin: 'tàitai', english: 'wife', pos: 'noun' },
            { chinese: '时代', pinyin: 'shídài', english: 'era', pos: 'noun' },
        ],
        notes: [
            { title: '各自', content: '代词，指各人自己或各个方面中自己的一方，常和所指的对象一起做主语、定语。', examples: ['中场休息时间到了，比赛双方队员各自回场外休息。', '刘经理认真看了三家广告公司各自提交的计划。', '以前陆地上的夜晚，他们在各自的房间，一家人没有更多的交流。'], type: 'grammar' },
            { title: '勿', content: '副词，表示禁止或劝阻，书面语，相当于"不要"。', examples: ['非工作人员，请勿入内。', '网上购票者须注意网站的安全性，切勿上当受骗。', '中国有句老话，可上山，勿下海。'], type: 'grammar' },
            { title: '包括', content: '动词，表示包含各部分。还可强调某一部分，有举例、补充、解释等作用。', examples: ['汉语技能教学包括听、说、读、写四个方面。', '"学习"，其实包括"学"与"习"两层意思。', '然而，包括翟峰的父母，所有人都觉得，翟峰"疯了"。'], type: 'grammar' },
            { title: '时刻', content: '名词，表示某一时间点或时间段。也可做副词，表示每时每刻，能重叠为"时时刻刻"。', examples: ['在最后时刻，他为本队踢进了赢得比赛的关键一球。', '美好的时刻过去后是一个个紧张的夜晚。', '只要你愿意，公司的大门时刻都为你开着。'], type: 'grammar' },
            { title: '舒适 — 舒服', content: '都是形容词，都表示轻松愉快。舒适多用于书面语，侧重环境给人的整体感受；舒服多用于口语，侧重人身体、精神上的主观感受。', examples: ['饭店为入住的客人准备了舒适/舒服的房间。', '这款车内部空间宽大，乘坐舒适。', '听了他的话，我心里很不舒服。'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：漏 随时 辞职 待遇 稳定 发愁', items: [{ blank: '由于在个人 _____ 上没谈好，他最后拒绝了这家公司的邀请。', answer: '待遇' }, { blank: '现在，让许多工厂老板 _____ 的是有经验的技术工人很难找。', answer: '发愁' }, { blank: '丽丽到家才发现刚买的酸奶中有一袋是 _____ 的。', answer: '漏' }, { blank: '好的，您决定了以后，_____ 都可以给我们打电话。', answer: '随时' }, { blank: '公司已经接受了他的 _____ 请求。', answer: '辞职' }, { blank: '张老师认为王力的成绩一直都很 _____ ，这次考试应该不会有什么问题。', answer: '稳定' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '听到这个好消息后，我激动的心情久久不能 _____', options: ['A.冷静', 'B.平静'], answer: 'B' }, { question: '王奶奶说她每天都会锻炼，身体好了，自己 _____ ，也不给儿女添麻烦。', options: ['A.舒适', 'B.舒服'], answer: 'B' }, { question: '现在，父母、妻子和孩子都 _____ 着他早日学成回国。', options: ['A.盼望', 'B.希望'], answer: 'A' }, { question: '21世纪是一个信息 _____ 互联网的 _____', options: ['A.时代', 'B.时刻'], answer: 'A' }] }
        ]
    },
    // ============================================================
    // L04
    // ============================================================
    {
        id: 'L04',
        title: '子路背米',
        content: `从前，大概在距今两千五百多年前的春秋时期，有一个人叫子路，他是孔子最年长的学生。流传至今的"百里背米"讲的就是他孝敬父母的故事。
子路的父母都是农民。由于连年的战争，家里生活非常困难。一天，子路从外面回来，听到父母在屋里说话："活了大半辈子了，别说鱼肉，只要能饱饱地吃上一顿米饭，也就满足啦！"子路听了，心里觉得十分惭愧。他暗下决心："一定要让父母吃上米饭，不能再委屈他们了！"
子路打听到百里之外有个有钱人，家里缺干活儿的人，决定去试一试。那家主人见他身体结实，就留下了他。子路干起活来十分勤奋，主人很喜欢这个小伙子。半年后，当子路要回家时，发现主人给的银子比他应该得到的多了许多，子路老老实实地告诉了主人。主人笑着说："孩子，工钱没算错，你做事勤快，这是我给你加的奖金。"
谢过主人，子路高兴地上路了。路过镇上，他买了一袋米、一块肉、两条鱼，背在后背上。天气非常寒冷，雪地很滑，子路不小心滑了一下，背上的米袋差点儿被甩出去。他顶着大雪往前走，扶着米袋的双手冻得不行，就停下来暖暖，再继续赶路。终于到家了，见到父母，子路把他们买的东西及剩下的工钱都交给了他们。一家人高高兴兴地生火做饭，饱饱地吃了顿团圆饭。
后来子路的父母去世了，他也南下到了楚国。楚国国君觉得他很有本领，是个人才，就留他做了官，并给他很优厚的待遇。但他并没有因为物质条件好而感到欢喜，反而常常诚恳地说："多么希望父母能和我一起过好日子！我现在有了一点儿成就，可他们已经不在了，即使再想背米百里去孝敬双亲，也不可能了。"
中国古代有句话叫"百善孝为先"，意思是说，孝顺父母是各种美德中占第一位的。子路为了让父母吃到较好的食物，不怕辛苦，这种做法确实值得我们学习。`,
        vocab: [
            { chinese: '背', pinyin: 'bēi', english: 'to carry on the back', pos: 'verb' },
            { chinese: '从前', pinyin: 'cóngqián', english: 'before, in the past', pos: 'noun' },
            { chinese: '时期', pinyin: 'shíqī', english: 'period, stage', pos: 'noun' },
            { chinese: '流传', pinyin: 'liúchuán', english: 'to spread, to hand down', pos: 'verb' },
            { chinese: '至今', pinyin: 'zhìjīn', english: 'up to now', pos: 'adv' },
            { chinese: '孝敬', pinyin: 'xiàojìng', english: 'to show filial respect for', pos: 'verb' },
            { chinese: '农民', pinyin: 'nóngmín', english: 'farmer, peasant', pos: 'noun' },
            { chinese: '战争', pinyin: 'zhànzhēng', english: 'war', pos: 'noun' },
            { chinese: '满足', pinyin: 'mǎnzú', english: 'to be satisfied', pos: 'verb' },
            { chinese: '惭愧', pinyin: 'cánkuì', english: 'ashamed', pos: 'adj' },
            { chinese: '决心', pinyin: 'juéxīn', english: 'to make up one\'s mind; determination', pos: 'verb/noun' },
            { chinese: '委屈', pinyin: 'wěiqu', english: 'to do wrong; feeling wronged', pos: 'verb/adj' },
            { chinese: '打听', pinyin: 'dǎting', english: 'to inquire about', pos: 'verb' },
            { chinese: '主人', pinyin: 'zhǔrén', english: 'master, owner', pos: 'noun' },
            { chinese: '结实', pinyin: 'jiēshi', english: 'strong, sturdy', pos: 'adj' },
            { chinese: '勤奋', pinyin: 'qínfèn', english: 'diligent', pos: 'adj' },
            { chinese: '银(子)', pinyin: 'yín(zi)', english: 'silver', pos: 'noun' },
            { chinese: '老实', pinyin: 'lǎoshi', english: 'honest, frank', pos: 'adj' },
            { chinese: '镇', pinyin: 'zhèn', english: 'town', pos: 'noun' },
            { chinese: '后背', pinyin: 'hòubèi', english: 'back', pos: 'noun' },
            { chinese: '滑', pinyin: 'huá', english: 'slippery; to slip', pos: 'adj/verb' },
            { chinese: '甩', pinyin: 'shuǎi', english: 'to throw off', pos: 'verb' },
            { chinese: '顶', pinyin: 'dǐng', english: 'to go against', pos: 'verb' },
            { chinese: '扶', pinyin: 'fú', english: 'to support with one\'s hand', pos: 'verb' },
            { chinese: '不行', pinyin: 'bùxíng', english: 'terribly, extremely (indicating degree)', pos: 'verb' },
            { chinese: '团圆', pinyin: 'tuányuán', english: 'to be reunited', pos: 'verb' },
            { chinese: '去世', pinyin: 'qùshì', english: 'to die, to pass away', pos: 'verb' },
            { chinese: '国君', pinyin: 'guójūn', english: 'king', pos: 'noun' },
            { chinese: '本领', pinyin: 'běnlǐng', english: 'ability, capability', pos: 'noun' },
            { chinese: '人才', pinyin: 'réncái', english: 'talented person', pos: 'noun' },
            { chinese: '官', pinyin: 'guān', english: 'government official', pos: 'noun' },
            { chinese: '物质', pinyin: 'wùzhì', english: 'material', pos: 'noun' },
            { chinese: '反而', pinyin: 'fǎnér', english: 'on the contrary', pos: 'adv' },
            { chinese: '诚恳', pinyin: 'chéngkěn', english: 'sincere, earnest', pos: 'adj' },
            { chinese: '成就', pinyin: 'chéngjiù', english: 'achievement', pos: 'noun' },
            { chinese: '古代', pinyin: 'gǔdài', english: 'ancient times', pos: 'noun' },
            { chinese: '孝顺', pinyin: 'xiàoshùn', english: 'to show filial piety', pos: 'verb/adj' },
            { chinese: '美德', pinyin: 'měidé', english: 'virtue, goodness', pos: 'noun' },
            { chinese: '占', pinyin: 'zhàn', english: 'to occupy, to make up', pos: 'verb' },
            { chinese: '食物', pinyin: 'shíwù', english: 'food', pos: 'noun' },
        ],
        notes: [
            { title: '至今', content: '副词，直到现在，常用于小句句首或动词前。也可与一些词语搭配形成固定结构，如"从古至今""流传至今"等。', examples: ['我在北京出生、长大，至今还没离开过呢。', '至今，很多国家并没有规定什么才是健康食品。', '流传至今的"百里背米"讲的就是他孝敬父母的故事。'], type: 'grammar' },
            { title: '顶', content: '名词，表示人体或物体的最高部分。也可做动词，表示头部的动作；还表示迎着、抵挡。也可做量词，用于帽子等。', examples: ['请把手举过头顶。', '院子里有两只羊正在打架，它们头顶着头。', '天气非常寒冷，子路顶着大雪往前走。', '我这顶新帽子怎么样？'], type: 'grammar' },
            { title: '得+不行', content: '表示程度，还可以用"……得+很/不得了"等。', examples: ['他顶着大雪往前走，扶着米袋的双手冻得不行，就停下来暖暖。', '这个地方这么热闹，孩子们高兴得不得了！', '他心里烦得很，自言自语地抱怨。'], type: 'grammar' },
            { title: '反而', content: '副词，用在两个分句之间，表示跟原来预期的相反。', examples: ['这样不但不能提高他们的阅读能力，反而有可能降低他们的阅读兴趣。', '大城市的生活虽然很精彩，但一辈子生活在农村的父母反而会不适应。', '但他并没有因为物质条件好而感到欢喜，反而常常诚恳地说……'], type: 'grammar' },
            { title: '满足 — 满意', content: '都是动词，都有感到够了、愿望实现的意思。满足强调没有更多的要求了；满意强调符合自己的心意。', examples: ['只要能饱饱地吃上一顿米饭，也就满足啦！', '老师说她对我这次的作业非常满意。', '他找到了一份满意的工作。'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：扶 占 从前 本领 决心 委屈', items: [{ blank: '有个人叫乐广，他有个好朋友，一有空儿就到他家来聊天儿。', answer: '从前' }, { blank: '你去教室自习的时候，帮我 _____ 个座位，好吗？', answer: '占' }, { blank: '请您先在这儿 _____ 一晚，明天我们就给您换个好的房间。', answer: '委屈' }, { blank: '邻居家有一条 _____ 高强的小狗，能看门，能送报，还能买菜。', answer: '本领' }, { blank: '他把那位老爷爷 _____ 过了马路。', answer: '扶' }, { blank: '我下 _____ 从明天开始早睡早起，每天锻炼身体。', answer: '决心' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '昨天打不到车，是他 _____ 着我去的医院。', options: ['A.背', 'B.后背'], answer: 'A' }, { question: '我跟爸爸妈妈说好了，会在10点 _____ 回家。', options: ['A.从前', 'B.以前'], answer: 'B' }, { question: '这是在警察局，你给我 _____ 点！别乱动！', options: ['A.老实', 'B.诚实'], answer: 'A' }, { question: '他没有接受那份优厚的待遇，_____ 辞职了。', options: ['A.而且', 'B.反而'], answer: 'B' }] }
        ]
    },
    // ============================================================
    // L05
    // ============================================================
    {
        id: 'L05',
        title: '济南的泉水',
        content: `济南的泉水，历史悠久，最早的文字记载可以推到3000多年前。许多文人都对它的声音、颜色、形状、味道进行过描写，留下了许多赞美泉水的诗文。而济南的老百姓住在泉边，喝着这甜美的泉水，自然对它充满感激之情，从而也产生了许多关于泉水的美丽传说。
相传很久以前，济南城里有个善良的青年，名叫鲍全，他学习医术，救了很多入。一次，他在路边救了一位晕倒的老人，并把老人接回家照顾。这老人其实是东海龙王的哥哥。通过老人的介绍，鲍全从龙王那儿求到了治病救人的白玉壶。为了不被坏人抢走，他把壶埋入地下藏了起来，于是就变成了今天有"天下第一泉"美名的趵突泉。
如今的济南市区内，分布着大大小小七百多个天然泉，这在国内外城市中是极为少有的。有如此之多的泉，名字当然也少不了。济南泉水的优美，还可从那独特的名字上反映出来，如：以人名命名的舜泉，以动物命名的黑虎泉，以形状命名的珍珠泉，等等。
说到这里，您也许要问，这么多、这么好的泉水是如何形成的呢？济南的泉水，来自于济南市以南的广大山区，这些山区的岩石是大约四亿年前形成的一层厚厚的石灰岩。在这种石灰岩地区，陆地表面的水很容易进入地下。山区的石灰岩层，以大约三十度的角度，由南向北斜，因此大量的地下水向济南运动。而济南市区的地下岩石变为了火成岩，地下水流到这里，碰到火成岩挡住了路，就积蓄起来，越积越多。它无处可流，就得另找出路。济南旧城一带，地势低，有的地方甚至低过了地下水的水面，地下水就冲出地表，形成了众多的泉水。这就是济南"泉城"美名得来的原因。`,
        vocab: [
            { chinese: '悠久', pinyin: 'yōujiǔ', english: 'long-standing, age-old', pos: 'adj' },
            { chinese: '文字', pinyin: 'wénzì', english: 'written language', pos: 'noun' },
            { chinese: '记载', pinyin: 'jìzǎi', english: 'to record, to put down in writing', pos: 'verb' },
            { chinese: '形状', pinyin: 'xíngzhuàng', english: 'shape', pos: 'noun' },
            { chinese: '描写', pinyin: 'miáoxiě', english: 'to describe, to depict', pos: 'verb' },
            { chinese: '赞美', pinyin: 'zànměi', english: 'to praise, to extol', pos: 'verb' },
            { chinese: '诗', pinyin: 'shī', english: 'poem', pos: 'noun' },
            { chinese: '老百姓', pinyin: 'lǎobǎixìng', english: 'ordinary people', pos: 'noun' },
            { chinese: '充满', pinyin: 'chōngmǎn', english: 'to be full of', pos: 'verb' },
            { chinese: '感激', pinyin: 'gǎnjī', english: 'to feel grateful', pos: 'verb' },
            { chinese: '从而', pinyin: 'cóngér', english: 'thus, consequently', pos: 'conj' },
            { chinese: '产生', pinyin: 'chǎnshēng', english: 'to emerge, to arise', pos: 'verb' },
            { chinese: '传说', pinyin: 'chuánshuō', english: 'legend', pos: 'noun' },
            { chinese: '善良', pinyin: 'shànliáng', english: 'kind-hearted', pos: 'adj' },
            { chinese: '救', pinyin: 'jiù', english: 'to save, to rescue', pos: 'verb' },
            { chinese: '晕', pinyin: 'yūn', english: 'to faint', pos: 'verb' },
            { chinese: '龙', pinyin: 'lóng', english: 'dragon', pos: 'noun' },
            { chinese: '治(疗)', pinyin: 'zhì(liáo)', english: 'to treat, to cure', pos: 'verb' },
            { chinese: '玉', pinyin: 'yù', english: 'jade', pos: 'noun' },
            { chinese: '壶', pinyin: 'hú', english: 'pot, kettle', pos: 'noun' },
            { chinese: '抢', pinyin: 'qiǎng', english: 'to rob, to snatch', pos: 'verb' },
            { chinese: '埋', pinyin: 'mái', english: 'to bury', pos: 'verb' },
            { chinese: '(躲)藏', pinyin: '(duǒ)cáng', english: 'to hide', pos: 'verb' },
            { chinese: '如今', pinyin: 'rújīn', english: 'nowadays', pos: 'noun' },
            { chinese: '分布', pinyin: 'fēnbù', english: 'to be distributed', pos: 'verb' },
            { chinese: '天然', pinyin: 'tiānrán', english: 'natural', pos: 'adj' },
            { chinese: '优美', pinyin: 'yōuměi', english: 'graceful, beautiful', pos: 'adj' },
            { chinese: '独特', pinyin: 'dútè', english: 'unique, distinctive', pos: 'adj' },
            { chinese: '反映', pinyin: 'fǎnyìng', english: 'to reflect, to mirror', pos: 'verb' },
            { chinese: '珍珠', pinyin: 'zhēnzhū', english: 'pearl', pos: 'noun' },
            { chinese: '形成', pinyin: 'xíngchéng', english: 'to form, to take shape', pos: 'verb' },
            { chinese: '于', pinyin: 'yú', english: 'from, out of', pos: 'prep' },
            { chinese: '广大', pinyin: 'guǎngdà', english: 'vast, extensive', pos: 'adj' },
            { chinese: '岩石', pinyin: 'yánshí', english: 'rock', pos: 'noun' },
            { chinese: '亿', pinyin: 'yì', english: 'hundred million', pos: 'num' },
            { chinese: '石灰岩', pinyin: 'shíhuīyán', english: 'limestone', pos: 'noun' },
            { chinese: '地区', pinyin: 'dìqū', english: 'area, region', pos: 'noun' },
            { chinese: '表面', pinyin: 'biǎomiàn', english: 'surface', pos: 'noun' },
            { chinese: '角度', pinyin: 'jiǎodù', english: 'angle', pos: 'noun' },
            { chinese: '斜', pinyin: 'xié', english: 'oblique, slanting', pos: 'adj' },
            { chinese: '为', pinyin: 'wéi', english: 'to become', pos: 'verb' },
            { chinese: '火成岩', pinyin: 'huǒchéngyán', english: 'igneous rock', pos: 'noun' },
            { chinese: '碰', pinyin: 'pèng', english: 'to meet, to come across', pos: 'verb' },
            { chinese: '挡', pinyin: 'dǎng', english: 'to block', pos: 'verb' },
            { chinese: '地势', pinyin: 'dìshì', english: 'terrain', pos: 'noun' },
            { chinese: '冲', pinyin: 'chōng', english: 'to rush, to dash', pos: 'verb' },
        ],
        notes: [
            { title: '起来', content: '动词，"动词+起来"，表示由分散到集中，也可表示由显露到隐蔽。', examples: ['地下水流到这里，碰到火成岩挡住了路，就积蓄起来，越积越多。', '渔夫想，这网一收起来，鱼一定可以装满整条船。', '刘丽知道自己做得不对，躲起来不敢见我。', '为了不被坏人抢走，他把壶埋入地下藏了起来。'], type: 'grammar' },
            { title: '于', content: '介词，相当于"在、从、对、向、比"等。', examples: ['这家公司成立于1997年。（表示时间）', '这种药主要用于感冒的治疗。（表示范围）', '济南的泉水，来自于济南市以南的广大山区。（表示处所）', '运动有助于健康。（表示对象）', '队员们认为对方的水平远远高于自己。（表示比较）'], type: 'grammar' },
            { title: '从而', content: '连词，用在两个分句之间，前句表示原因、方法等，后句表示结果、目的等。', examples: ['比赛前做好思想准备可以减少运动员的压力，从而取得比赛的成功。', '在学习过程中及时复习，可以加深理解，从而取得更好的成绩。', '而济南的老百姓住在泉边，喝着这甜美的泉水，自然对它充满感激之情，从而也产生了许多关于泉水的美丽传说。'], type: 'grammar' },
            { title: '为 (wéi)', content: '动词，有"成、成为"的意思。常用在动词后做补语。也表示"作为、算作"等意思。', examples: ['而济南市区的地下岩石变为了火成岩。', '每个人都会遇到各种压力，可是，压力也可以变为动力。', '找工作时，很多人会以收入多少为第一标准。'], type: 'grammar' },
            { title: '美丽 — 优美', content: '都是形容词，都可以形容风景、环境等。美丽多用于形容长相、样子、打扮等好看；优美侧重形容动作、形象等给人美好的感受。', examples: ['济南是一座风景美丽/优美的城市。', '她有一双美丽的大眼睛。', '演员们的动作十分优美。', '她有一颗美丽善良的心。'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：于 为 充满 从而 产生 描写', items: [{ blank: '这首诗主要 _____ 了一对年轻人的恋爱经历。', answer: '描写' }, { blank: '新产品很受顾客欢迎，使我对公司的未来 _____ 信心。', answer: '充满' }, { blank: '我担心长期吃这种药会对身体 _____ 不好的影响。', answer: '产生' }, { blank: '办公室让我通知你明天下午的活动改 _____ 下周一了。', answer: '为' }, { blank: '刘经理毕业 _____ 北京大学经济学院。', answer: '于' }, { blank: '换一个角度考虑，也许正好就能发现问题的关键，_____ 找到解决问题的答案。', answer: '从而' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '_____ 是五点，再过一刻钟小明就放学了。', options: ['A.如今', 'B.现在'], answer: 'B' }, { question: '严芳长得不是漂亮，但仔细看却很有味道。', options: ['A.特别', 'B.独特'], answer: 'B' }, { question: '我这次来是想当面向你表示 _____ 的。', options: ['A.感谢', 'B.感激'], answer: 'B' }, { question: '护士小姐 _____ 女儿很勇敢，本来很怕打针的她这次竟然没哭。', options: ['A.赞美', 'B.表扬'], answer: 'B' }] }
        ]
    },
    // ============================================================
    // L06
    // ============================================================
    {
        id: 'L06',
        title: '除夕的由来',
        content: `在中国，人们把农历十二月三十日这一年中的最后一天叫作除夕，这一天，全家人会一起吃年夜饭，守岁。但是，人们为什么要把年三十叫作除夕呢？
传说在很久以前，有个叫作"夕"的怪物，经常出来伤害百姓，百姓对其恨之入骨，但是又十分无奈。当时有个英雄叫作七郎，他英俊高大、力大无比。七郎还有一条狗，这条狗非常勇敢，无论咬住什么都不会松口。
一天，七郎从外边回来，看到邻居家女孩的外公坐在路边哭，于是上前询问，一问才知道，原来天真可爱的女孩被"夕"吃掉了。七郎暗暗下定决心一定要杀死"夕"，替百姓除掉这个制造灾害的东西。于是七郎带着他的狗出发了，他到处打听"夕"的消息，但是一直找不到它。
这样过了差不多一年，这天正好是大年三十，七郎来到了一个热闹的城镇。这一年来，七郎虽然没有找到"夕"，但是了解到了很多关于"夕"的情况：它一般在太阳落山后出来害人，到天亮前又会逃得连影子都找不着了；此外，它还特别害怕声响。于是七郎告诉这里的百姓，"夕"说不定晚上要出来伤害大家，让大家今晚熬夜等着，一见到"夕"就赶紧敲打东西，大家一起把"夕"杀掉。
太阳很快落山了，到了晚上，"夕"果然出来了。它想吃一户人家的姑娘，被这家人发现了，于是他们立刻敲响了家中的锅和盆子，跟着整个镇子都响了起来。"夕"吓得什么似的，急忙往外逃。七郎的狗追上了"夕"，并死死地咬住了它。七郎跑上前去，一箭射死了"夕"。
除掉"夕"以后，百姓纷纷对七郎表达谢意。由于这一天很有意义，于是人们就在每年的年三十这天晚上，仍然像那天一样整晚不睡觉，敲打出响声。就这样一代代传下来，形成了除夕夜守岁、放鞭炮的风俗。`,
        vocab: [
            { chinese: '除夕', pinyin: 'chúxī', english: 'eve of the Lunar New Year', pos: 'noun' },
            { chinese: '由来', pinyin: 'yóulái', english: 'origin, source', pos: 'noun' },
            { chinese: '农历', pinyin: 'nónglì', english: 'lunar calendar', pos: 'noun' },
            { chinese: '守岁', pinyin: 'shǒusuì', english: 'to stay up on New Year\'s Eve', pos: 'verb' },
            { chinese: '怪物', pinyin: 'guàiwu', english: 'monster', pos: 'noun' },
            { chinese: '伤害', pinyin: 'shānghài', english: 'to hurt, to harm', pos: 'verb' },
            { chinese: '恨', pinyin: 'hèn', english: 'to hate', pos: 'verb' },
            { chinese: '骨(头)', pinyin: 'gǔ(tou)', english: 'bone', pos: 'noun' },
            { chinese: '无奈', pinyin: 'wúnài', english: 'to have no way out', pos: 'verb' },
            { chinese: '英雄', pinyin: 'yīngxióng', english: 'hero', pos: 'noun' },
            { chinese: '英俊', pinyin: 'yīngjùn', english: 'handsome', pos: 'adj' },
            { chinese: '咬', pinyin: 'yǎo', english: 'to bite', pos: 'verb' },
            { chinese: '外公', pinyin: 'wàigōng', english: 'maternal grandfather', pos: 'noun' },
            { chinese: '询问', pinyin: 'xúnwèn', english: 'to ask, to inquire', pos: 'verb' },
            { chinese: '天真', pinyin: 'tiānzhēn', english: 'naive, innocent', pos: 'adj' },
            { chinese: '杀', pinyin: 'shā', english: 'to kill', pos: 'verb' },
            { chinese: '(代)替', pinyin: '(dài)tì', english: 'for, on behalf of', pos: 'prep' },
            { chinese: '除', pinyin: 'chú', english: 'to get rid of', pos: 'verb' },
            { chinese: '制造', pinyin: 'zhìzào', english: 'to make, to produce', pos: 'verb' },
            { chinese: '灾害', pinyin: 'zāihài', english: 'disaster', pos: 'noun' },
            { chinese: '逃', pinyin: 'táo', english: 'to escape', pos: 'verb' },
            { chinese: '影子', pinyin: 'yǐngzi', english: 'shadow', pos: 'noun' },
            { chinese: '此外', pinyin: 'cǐwài', english: 'in addition, moreover', pos: 'conj' },
            { chinese: '说不定', pinyin: 'shuōbudìng', english: 'perhaps, possibly', pos: 'adv' },
            { chinese: '熬夜', pinyin: 'áoyè', english: 'to stay up late', pos: 'verb' },
            { chinese: '赶紧', pinyin: 'gǎnjǐn', english: 'immediately, at once', pos: 'adv' },
            { chinese: '果然', pinyin: 'guǒrán', english: 'as expected', pos: 'adv' },
            { chinese: '姑娘', pinyin: 'gūniang', english: 'girl', pos: 'noun' },
            { chinese: '锅', pinyin: 'guō', english: 'pot, pan', pos: 'noun' },
            { chinese: '盆(子)', pinyin: 'pén(zi)', english: 'basin', pos: 'noun' },
            { chinese: '整个', pinyin: 'zhěnggè', english: 'whole, entire', pos: 'adj' },
            { chinese: '吓', pinyin: 'xià', english: 'to frighten', pos: 'verb' },
            { chinese: '似的', pinyin: 'shìde', english: 'like, as (indicating similarity)', pos: 'part' },
            { chinese: '追', pinyin: 'zhuī', english: 'to chase', pos: 'verb' },
            { chinese: '箭', pinyin: 'jiàn', english: 'arrow', pos: 'noun' },
            { chinese: '射(击)', pinyin: 'shè(jī)', english: 'to shoot', pos: 'verb' },
            { chinese: '纷纷', pinyin: 'fēnfēn', english: 'one after another', pos: 'adj/adv' },
            { chinese: '表达', pinyin: 'biǎodá', english: 'to express, to voice', pos: 'verb' },
            { chinese: '意义', pinyin: 'yìyì', english: 'meaning, significance', pos: 'noun' },
            { chinese: '鞭炮', pinyin: 'biānpào', english: 'firecrackers', pos: 'noun' },
            { chinese: '风俗', pinyin: 'fēngsú', english: 'custom, convention', pos: 'noun' },
        ],
        notes: [
            { title: '替', content: '动词，意思是"代替"。也可以做介词，表示"给、为"。', examples: ['见了外公，你替我向他问好。', '刘老师今天有点儿事来不了，你能替替他吗？', '七郎暗暗下定决心一定要杀死"夕"，替百姓除掉这个制造灾害的东西。', '李阳要去留学了，我们都替他高兴。'], type: 'grammar' },
            { title: '说不定', content: '动词，意思是"不能说得很清楚、肯定"。也可做副词，表示估计，可能性很大。', examples: ['这事儿经理已经同意了，只是出发的时间还说不定。', '咱俩到底谁赢谁输还真说不定呢。', '别随随便便就说放弃，说不定下次就成功了。'], type: 'grammar' },
            { title: '似的', content: '助词，"像/跟/好像……似的"表示跟某种事物、情况相似。多用于书面语。在"……得+什么似的"结构中，有夸张的语气。', examples: ['消息一出来，询问情况的电话雪片似的纷纷打来。', '我不敢相信这是真的，好像做梦似的。', '刘方背着重重的电脑包挤地铁，下班回到家累得什么似的。', '"夕"吓得什么似的，急忙往外逃。'], type: 'grammar' },
            { title: '纷纷', content: '形容词，"动词/形容词+纷纷"形容（言论、落下的东西）多而乱。也可做副词，后面接动词，表示（许多人或事物）接二连三地。', examples: ['秋风刮起，落叶纷纷。', '他救起了妻子，孩子却被大水冲走了。事后，人们议论纷纷。', '除掉"夕"以后，百姓纷纷对七郎表达谢意。', '要下雨了，路上的人纷纷往家里跑。'], type: 'grammar' },
            { title: '打听 — 询问', content: '都是动词，都有"问"的意思。打听多用于口语，一般用于寻找、了解有关信息；询问多用于书面语，后面一般不能带结果补语"到"，还有征求意见的意思。', examples: ['他打听/询问了老人的身体和生活情况。', '我跟您打听一下，附近有邮局吗？', '他仔细地询问了公司近年来的发展情况。', '我到处打听也没打听到这家公司。'], type: 'comparison' }
        ],
        exercises: [
            { type: 'fill', question: '选择合适的词语填空：赶紧 无奈 制造 果然 伤害 此外', items: [{ blank: '还真让你说对了，他 _____ 还不知道这件事。', answer: '果然' }, { blank: '两岁的果果是我们家最能 _____ 麻烦的人。', answer: '制造' }, { blank: '姑娘脸上表现出很 _____ 的样子。', answer: '无奈' }, { blank: '他喜欢音乐、电影、运动，_____ 还喜欢旅行。', answer: '此外' }, { blank: '不用送了，_____ 回去吧，家里还有别的客人呢。', answer: '赶紧' }, { blank: '经常熬夜对身体的 _____ 极大。', answer: '伤害' }] },
            { type: 'choice', question: '选择正确答案：', items: [{ question: '人的思想感情是非常丰富的，有些是无法用语言准确的 _____ 。', options: ['A.表示', 'B.表达'], answer: 'B' }, { question: '你 _____ 给他回个电话，他好像有什么急事找你。', options: ['A.急忙', 'B.赶紧'], answer: 'B' }, { question: '今天是不可能了，你 _____ 安排一个时间见面吧。', options: ['A.此外', 'B.另外'], answer: 'B' }, { question: '明星的影响力 _____ 不一般。', options: ['A.果然', 'B.居然'], answer: 'A' }] }
        ]
    },
{
    id: 'L07',
    title: '成语故事两则',
    content: `盲人摸象
很久以前，有一个很有智慧的国王。一天，他让士兵们去找一头大象和一些出生时眼睛就瞎了的人回来。士兵们分别去不同地方寻找，把找到的大象和盲人带到他面前。
国王叫盲人们去摸一摸大象，问他们："你们觉得大象是什么样的呢？"摸到牙齿的盲人说："我觉得像一个角。""胡说！"摸到尾巴的盲人说，"它像一条绳子。"摸到大象身子的盲人说："我觉得像一面又高又平的墙。""不，你们都错了，应该是像一把扇子。"这个盲人摸到了大象的耳朵。
国王笑了起来："你们每个人都只摸到了一点，就认为自己了解全部了吗？只有片面的认识是不能下结论的。"

精诚所至，金石为开
西汉时期有一位著名的将军叫李广，他善于骑马射箭，作战勇敢，被称为"飞将军"。一天傍晚，他正带着士兵们在山中打猎，忽然发现远处蹲着一只大老虎。士兵们都紧张地围了上来，想要保护他。李广摇摇头，表示不要紧。只见他从箭袋里取出一支箭，摆好姿势，全神贯注，用尽全力向老虎射去。
过了一会儿，老虎没什么反应，士兵们小心地走上前去，想确定它是不是死了。没想到仔细一看，被射中的竟不是老虎，而是一块形状很像老虎的大石头，而且一整支箭几乎全都射到石头中去了！大家都很吃惊，连李广自己都不相信他能有这么大的力气，于是他想再试试。可是，这次他连续换了几根箭，都没能再射进去，有的箭头碎了，有的箭杆断了，而大石头一点儿变化也没有。"哎，怎么会这样？"士兵奇怪地你看我，我看你。"唉！大概是我不够用心了吧！"李广也无奈地说。人们对这件事情感到很不解，就去问当时最有影响力的学者扬雄。扬雄回答说："如果诚心实意，即使像金属和石头那样硬的东西也会被打动。""精诚所至，金石为开"这一成语也便由此流传下来。`,
    vocab: [
        { chinese: '成语', pinyin: 'chéngyǔ', english: 'idiom, set phrase', pos: 'noun' },
        { chinese: '则', pinyin: 'zé', english: 'measure word for news or writings', pos: 'measure' },
        { chinese: '盲人', pinyin: 'mángrén', english: 'blind person', pos: 'noun' },
        { chinese: '摸', pinyin: 'mō', english: 'to touch, to feel', pos: 'verb' },
        { chinese: '(大)象', pinyin: '(dà)xiàng', english: 'elephant', pos: 'noun' },
        { chinese: '智慧', pinyin: 'zhìhuì', english: 'wisdom', pos: 'noun' },
        { chinese: '士兵', pinyin: 'shìbīng', english: 'soldier', pos: 'noun' },
        { chinese: '瞎', pinyin: 'xiā', english: 'to be blind; blindly', pos: 'verb/adv' },
        { chinese: '分别', pinyin: 'fēnbié', english: 'respectively, separately', pos: 'adv' },
        { chinese: '寻找', pinyin: 'xúnzhǎo', english: 'to look for, to seek', pos: 'verb' },
        { chinese: '牙齿', pinyin: 'yáchǐ', english: 'tooth', pos: 'noun' },
        { chinese: '胡说', pinyin: 'húshuō', english: 'to talk nonsense', pos: 'verb' },
        { chinese: '尾巴', pinyin: 'wěiba', english: 'tail', pos: 'noun' },
        { chinese: '绳子', pinyin: 'shéngzi', english: 'rope', pos: 'noun' },
        { chinese: '平', pinyin: 'píng', english: 'flat, level', pos: 'adj' },
        { chinese: '墙', pinyin: 'qiáng', english: 'wall', pos: 'noun' },
        { chinese: '扇子', pinyin: 'shànzi', english: 'fan', pos: 'noun' },
        { chinese: '片面', pinyin: 'piànmiàn', english: 'one-sided', pos: 'adj' },
        { chinese: '结论', pinyin: 'jiélùn', english: 'conclusion', pos: 'noun' },
        { chinese: '精诚所至，金石为开', pinyin: 'jīngchéng suǒzhì, jīnshí wéi kāi', english: 'sincerity can move metal and stone', pos: 'idiom' },
        { chinese: '将军', pinyin: 'jiāngjūn', english: 'general', pos: 'noun' },
        { chinese: '善于', pinyin: 'shànyú', english: 'to be good at', pos: 'verb' },
        { chinese: '称', pinyin: 'chēng', english: 'to call, to give a name', pos: 'verb' },
        { chinese: '打猎', pinyin: 'dǎliè', english: 'to go hunting', pos: 'verb' },
        { chinese: '忽然', pinyin: 'hūrán', english: 'suddenly', pos: 'adv' },
        { chinese: '蹲', pinyin: 'dūn', english: 'to squat', pos: 'verb' },
        { chinese: '摇', pinyin: 'yáo', english: 'to wave, to shake', pos: 'verb' },
        { chinese: '不要紧', pinyin: 'bú yàojǐn', english: 'it doesn\'t matter', pos: 'phrase' },
        { chinese: '支', pinyin: 'zhī', english: 'measure word for long, thin objects', pos: 'measure' },
        { chinese: '摆', pinyin: 'bǎi', english: 'to put, to place', pos: 'verb' },
        { chinese: '姿势', pinyin: 'zīshì', english: 'pose, posture', pos: 'noun' },
        { chinese: '全神贯注', pinyin: 'quánshén guànzhù', english: 'to concentrate on', pos: 'idiom' },
        { chinese: '尽(力)', pinyin: 'jìn(lì)', english: 'to try one\'s best', pos: 'verb' },
        { chinese: '反应', pinyin: 'fǎnyìng', english: 'to react; response', pos: 'verb/noun' },
        { chinese: '确定', pinyin: 'quèdìng', english: 'to confirm, to make sure', pos: 'verb' },
        { chinese: '石头', pinyin: 'shítou', english: 'stone, rock', pos: 'noun' },
        { chinese: '连续', pinyin: 'liánxù', english: 'to be continuous', pos: 'verb' },
        { chinese: '根', pinyin: 'gēn', english: 'measure word for long thin objects', pos: 'measure' },
        { chinese: '碎', pinyin: 'suì', english: 'to break into pieces', pos: 'verb/adj' },
        { chinese: '杆', pinyin: 'gǎn', english: 'pole, shaft', pos: 'noun' },
        { chinese: '哎', pinyin: 'āi', english: 'used to express surprise', pos: 'int' },
        { chinese: '唉', pinyin: 'ài', english: 'sighing sound indicating sadness', pos: 'int' },
        { chinese: '金属', pinyin: 'jīnshǔ', english: 'metal', pos: 'noun' },
        { chinese: '硬', pinyin: 'yìng', english: 'hard, tough', pos: 'adj' },
        { chinese: '便', pinyin: 'biàn', english: 'used to indicate natural consequence', pos: 'adv' },
    ],
    notes: [
        { title: '瞎', content: '动词，意思是"眼睛看不见"。也可做副词，表示没有理由、没有根据或没有效果地做某事。', examples: ['聪明人用双手挡住了马的双眼，对那个人说："要是这马真是你的，你一定知道马的哪只眼睛是瞎的。"', '一天，他让士兵们去找一头大象和一些出生时眼睛就瞎了的人回来。', '别听他瞎说，不用害怕。', '他自己的问题，他会想办法的，你就别替他瞎担心了。'], type: 'grammar' },
        { title: '分别', content: '动词，意思是"离别"。也可做副词，表示分头、各自；也表示细数每一个。还可以做名词，表示"区别""不同的地方"。', examples: ['分别是暂时的，我们以后一定会再见。', '士兵们分别去不同地方寻找，把找到的大象和盲人带到他面前。', '一张桌子上放着三瓶饮料，分别是茶、可乐和咖啡。', '我不知道这两种做法有什么分别。'], type: 'grammar' },
        { title: '根', content: '名词，意思是"植物在土里向下生长的部分"。也表示事物的基础。也可以做量词，常用于细长的东西。', examples: ['这棵树的根又粗又长。', '你这颗牙连牙根都坏了，平时难道不疼吗？', '摸到尾巴的盲人说大象像一根绳子。', '可是，这次他连续换了几根箭，都没能再射进去。'], type: 'grammar' },
        { title: '便', content: '副词，意思是"就"，常用于书面语。', examples: ['楼上新买了一架钢琴，我们家便多了一些不安静。', '很多时候，仅仅是换一种心情，换一个角度，便可以从困境中走出来。', '"精诚所至，金石为开"这一成语也便由此流传下来。'], type: 'grammar' },
        { title: '忽然 — 突然', content: '都可用在动词前，表示很快发生、没想到的意思。忽然是副词，只能用在动词或小句前；突然是副词也是形容词，可做谓语、补语、定语。', examples: ['我们正在上课，他忽然/突然站了起来。', '一天傍晚，他正带着士兵们在山中打猎，忽然发现远处的草丛中蹲着一只大老虎。', '这件事太突然了！', '这突然的一声喊叫吓了我一跳。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：尽力 片面 确定 善于 寻找 不要紧', items: [{ blank: '他在四处 _____ ，但至今仍然没有结果。', answer: '寻找' }, { blank: '不能这样 _____ 地看问题，而要多方面地考虑。', answer: '片面' }, { blank: '你 _____ 他就是我们要找的那位英雄吗？', answer: '确定' }, { blank: '我们班有个同学被车撞了，还好伤得不重，_____ 。', answer: '不要紧' }, { blank: '她很爱护学生，也很 _____ 教育他们。', answer: '善于' }, { blank: '别难过了，虽然成绩不理想，但你已经 _____ 了。', answer: '尽力' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '每天我一回家，可爱的小狗就 _____ 着尾巴冲我跑过来。', options: ['A.摸', 'B.摇'], answer: 'B' }, { question: '对我们提出的意见，老板还没有做出 _____ 。', options: ['A.反应', 'B.反映'], answer: 'A' }, { question: '我真的需要休息了，我已经 _____ 工作20个小时了。', options: ['A.继续', 'B.连续'], answer: 'B' }, { question: '_____ ，我想到了一个办法，你们看看行不行。', options: ['A.唉', 'B.哎'], answer: 'A' }] }
    ]
},
// ============================================================
// L08
// ============================================================
{
    id: 'L08',
    title: '"朝三暮四"的古今义',
    content: `成语是汉语中非常有特点的一部分词汇。成语有固定的结构，不能随便更改；意义是整体性的，不是每个字意思的简单相加，而是综合起来表达一个完整的意思。
一般来说，成语的意义也是稳定的，很少发生变化，比如我们学过的"盲人摸象"和"精诚所至，金石为开"。但也有古今不同的，像我们今天要学习的"朝三暮四"。
中国古代有一位哲学家，在他的书中讲了这样一个寓言故事：
从前有位老人，喂养了一群猴子当宠物。相处久了，彼此居然可以从表情、声音和行为举止中了解对方的意思。
猴子太多，每天要吃大量的瓜果、蔬菜和粮食。然而，一个普通的家庭，财产不多，哪有那么大的财力满足一群猴子对食物的长期需要呢？老人甚至必须减少家人的消费，好节省些食物拿去喂养猴子。他注意到该限制猴子的食量了。
问题是，猴子不像猪、狗，吃不饱时仅仅只是叫叫，它们如果得不到好的待遇，就会像一群调皮的孩子，经常跟人淘气。
老人的朋友送给他很多橡子，这是一种猴子爱吃的果实。在其他粮食不足的情况下，用橡子喂猴子倒是个办法。于是老人对猴子们说："今后你们除了吃馒头，还可以再吃一些橡子。我早上给你们三颗，晚上给四颗。"
猴子们似乎只弄懂了主人前面说的一个"三"，觉得自己吃了亏，一个个立起身子跳来跳去，对着老人大喊大叫地发脾气。
老人见猴子们不接受，就换了一种方式，安慰它们说道："要不这样吧，既然你们觉得少，那就改成每天早上四颗，晚上三颗，这样总够了吧？"
猴子把主人前面说的一个"四"当成全天多得了的橡子，所以马上安静下来，显得格外开心。老人看着这情景，哈哈地笑了。
哲学家用这个故事告诉人们，不要太关心生死、得失，因为到最后我们会发现没有失去什么，也没有得到什么。不过，发展到今天，"朝三暮四"这个成语的意义已经完全改变了。你知道它现在是什么意思吗？`,
    vocab: [
        { chinese: '朝三暮四', pinyin: 'zhāosān mùsì', english: 'to play fast and loose, to chop and change', pos: 'idiom' },
        { chinese: '词汇', pinyin: 'cíhuì', english: 'vocabulary', pos: 'noun' },
        { chinese: '固定', pinyin: 'gùdìng', english: 'fixed, settled', pos: 'adj/verb' },
        { chinese: '结构', pinyin: 'jiégòu', english: 'structure', pos: 'noun' },
        { chinese: '整体', pinyin: 'zhěngtǐ', english: 'whole, entirety', pos: 'noun' },
        { chinese: '综合', pinyin: 'zōnghé', english: 'to synthesize; comprehensive', pos: 'verb/adj' },
        { chinese: '完整', pinyin: 'wánzhěng', english: 'complete', pos: 'adj' },
        { chinese: '哲学家', pinyin: 'zhéxuéjiā', english: 'philosopher', pos: 'noun' },
        { chinese: '寓言', pinyin: 'yùyán', english: 'fable', pos: 'noun' },
        { chinese: '喂养', pinyin: 'wèiyǎng', english: 'to feed, to raise', pos: 'verb' },
        { chinese: '群', pinyin: 'qún', english: 'measure word for group', pos: 'measure' },
        { chinese: '猴子', pinyin: 'hóuzi', english: 'monkey', pos: 'noun' },
        { chinese: '宠物', pinyin: 'chǒngwù', english: 'pet', pos: 'noun' },
        { chinese: '相处', pinyin: 'xiāngchǔ', english: 'to get along', pos: 'verb' },
        { chinese: '彼此', pinyin: 'bǐcǐ', english: 'each other', pos: 'noun' },
        { chinese: '表情', pinyin: 'biǎoqíng', english: 'facial expression', pos: 'noun' },
        { chinese: '行为', pinyin: 'xíngwéi', english: 'behavior', pos: 'noun' },
        { chinese: '对方', pinyin: 'duìfāng', english: 'the other side', pos: 'noun' },
        { chinese: '蔬菜', pinyin: 'shūcài', english: 'vegetable', pos: 'noun' },
        { chinese: '粮食', pinyin: 'liángshi', english: 'grain', pos: 'noun' },
        { chinese: '家庭', pinyin: 'jiātíng', english: 'family', pos: 'noun' },
        { chinese: '财产', pinyin: 'cáichǎn', english: 'property, fortune', pos: 'noun' },
        { chinese: '消费', pinyin: 'xiāofèi', english: 'to consume', pos: 'verb' },
        { chinese: '节省', pinyin: 'jiéshěng', english: 'to save', pos: 'verb' },
        { chinese: '限制', pinyin: 'xiànzhì', english: 'to limit, to restrict', pos: 'verb' },
        { chinese: '猪', pinyin: 'zhū', english: 'pig', pos: 'noun' },
        { chinese: '调皮', pinyin: 'tiáopí', english: 'naughty', pos: 'adj' },
        { chinese: '淘气', pinyin: 'táoqì', english: 'naughty', pos: 'adj' },
        { chinese: '橡子', pinyin: 'xiàngzi', english: 'acorn', pos: 'noun' },
        { chinese: '果实', pinyin: 'guǒshí', english: 'fruit', pos: 'noun' },
        { chinese: '不足', pinyin: 'bùzú', english: 'insufficient', pos: 'adj/verb' },
        { chinese: '倒', pinyin: 'dào', english: 'indicating being contrary to expectation', pos: 'adv' },
        { chinese: '馒头', pinyin: 'mántou', english: 'steamed bun', pos: 'noun' },
        { chinese: '颗', pinyin: 'kē', english: 'measure word for small roundish things', pos: 'measure' },
        { chinese: '似乎', pinyin: 'sìhū', english: 'it seems that', pos: 'adv' },
        { chinese: '吃亏', pinyin: 'chīkuī', english: 'to suffer losses', pos: 'verb' },
        { chinese: '方式', pinyin: 'fāngshì', english: 'way, method', pos: 'noun' },
        { chinese: '安慰', pinyin: 'ānwèi', english: 'to comfort', pos: 'verb' },
        { chinese: '要不', pinyin: 'yàobu', english: 'otherwise, or else', pos: 'conj' },
        { chinese: '显得', pinyin: 'xiǎnde', english: 'to seem, to appear', pos: 'verb' },
        { chinese: '格外', pinyin: 'géwài', english: 'especially', pos: 'adv' },
        { chinese: '情景', pinyin: 'qíngjǐng', english: 'scene, sight', pos: 'noun' },
        { chinese: '哈', pinyin: 'hā', english: 'sound of laughter', pos: 'int' },
    ],
    notes: [
        { title: '倒', content: '副词，表示跟一般情况相反；表示没有想到；可以表示让步；还可以表示不耐烦地问或催。', examples: ['在其他粮食不足的情况下，用橡子喂猴子倒是个办法。', '对方确实厉害，一上场就先赢了他两局，但最后反倒是他赢了。', '质量倒是挺好，就是价格太贵了。', '你究竟去还是不去？倒是说句话呀！'], type: 'grammar' },
        { title: '来去', content: '表示动作的多次重复，用在"来"和"去"前的两个动词通常是同一个词或者近义词。', examples: ['小狗追着自己的尾巴，在草地上跑来跑去。', '猴子们觉得自己吃了亏，一个个立起身子跳来跳去。', '他们研究来讨论去，还是没找出原因。'], type: 'grammar' },
        { title: '要不', content: '连词，意思跟"要不然"相同，表示如果不这样，就会出现下面的结果。还可以表示还有另外一种选择。', examples: ['老太太说："4块，要不我不买。"', '还好碰见你了，要不然我今天肯定要迟到了。', '今天太晚了，要不你明天再走吧。', '要不这样吧，既然你们觉得少，那就改成每天早上四颗，晚上三颗。'], type: 'grammar' },
        { title: '彼此 — 互相', content: '都有表示双方有同样行为的意思。彼此是代词，可以用在动词前做主语，还可做宾语、定语，可重叠；互相是副词，用在动词前时前面还需要加主语。', examples: ['我们彼此/互相都很了解对方。', '相处久了，彼此居然可以从表情、声音和行为举止中了解对方的意思。', '好朋友应该互相帮助。', '咱们俩彼此彼此，我画得比你好不了多少。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：颗 群 安慰 似乎 限制 相处', items: [{ blank: '希望我们能够友好 _____ ，共同发展。', answer: '相处' }, { blank: '他最近心情不太好，事情 _____ 办得不太顺利。', answer: '似乎' }, { blank: '聚在电台门口的那 _____ 人是干什么的？', answer: '群' }, { blank: '她跟丈夫离婚后非常伤心，朋友们轮流来 _____ 她。', answer: '安慰' }, { blank: '小明昨天掉了一 _____ 牙齿，这是他第一次换牙。', answer: '颗' }, { blank: '这次的作文不 _____ 字数，你可以想写多少就写多少。', answer: '限制' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '我建议这几天我们应该把下周会议讨论话题的顺序 _____ 下来。', options: ['A.固定', 'B.一定'], answer: 'A' }, { question: '汉语的 _____ 非常丰富，你得特别注意近义 _____ 之间的区别。', options: ['A.词', 'B.词汇'], answer: 'B' }, { question: '这篇文章 _____ 上写得不错，有些小地方还要再改改。', options: ['A.整体', 'B.完整'], answer: 'A' }, { question: '这两个女孩儿关系非常好，_____ 亲姐妹一样。', options: ['A.似乎', 'B.好像'], answer: 'B' }] }
    ]
},
// ============================================================
// L09
// ============================================================
{
    id: 'L09',
    title: '别样鲁迅',
    content: `美食很大一部分是靠名人推动的，这一点在民国时期表现得尤其突出。例如著名的文学家鲁迅，在吃喝这件事上，就算是个地道的行家，不但会吃，还会亲自动手做，对许多美食都有独特的见解。这是近代新时尚。
北京是鲁迅长期生活过的城市，仅从这一时期鲁迅写作的日记中，我们发现他去过的知名餐馆就有65家，另外，他还很爱吃稻香村的点心。作为大作家、大学问家，鲁迅对吃很讲究，吃的内容在他的日记里占了很大一部分。在众多餐馆里，鲁迅去得最多、最喜欢的是广和居，平均每周都要去一次。
鲁迅经常到这家店的一个重要原因是距离近，广和居的大门就在他当时住的胡同的斜对面。位于菜市口附近的广和居是北京"八大居"之首，在民国时期非常出名。广和居算不上豪华，但却很适合朋友在这里聚会、热闹。这里特别欢迎文人的光临，为他们的聚会创造了很好的条件。广和居院里分成大小不同的各种房间，有一个人的，有三五人小聚的，也有十多个人大聚会的。这大大满足了鲁迅爱和朋友吃饭的要求。他爱好交际，大方好客，常呼朋唤友，多数是三五个人一起吃，有时甚至会直接让广和居送外卖到家里，在家招待朋友。当然最重要的还是因为广和居有鲁迅喜欢的菜。那里的菜既有高档的，也有适合普通百姓的，样样都让人有胃口。
鲁迅也爱喝酒，虽然明明知道自己有胃病，不应该喝酒，但却很难戒掉。他是每顿饭必喝酒的人。现在保存的历史资料记载，他和郁达夫一起喝酒的次数最多。鲁迅酒量不大，经常喝醉，而且在喝酒的过程中烟不离手。郁达夫在1933年曾经作诗形容他："醉眼蒙胧上酒楼，彷徨呐喊两悠悠"，描写得十分形象。`,
    vocab: [
        { chinese: '表现', pinyin: 'biǎoxiàn', english: 'to show, to display', pos: 'verb/noun' },
        { chinese: '突出', pinyin: 'tūchū', english: 'prominent, salient', pos: 'adj' },
        { chinese: '文学家', pinyin: 'wénxuéjiā', english: 'writer, man of letters', pos: 'noun' },
        { chinese: '算', pinyin: 'suàn', english: 'to regard as, to count as', pos: 'verb' },
        { chinese: '地道', pinyin: 'dìdao', english: 'true, genuine', pos: 'adj' },
        { chinese: '行家', pinyin: 'hángjia', english: 'expert', pos: 'noun' },
        { chinese: '亲自', pinyin: 'qīnzì', english: 'personally', pos: 'adv' },
        { chinese: '见解', pinyin: 'jiànjiě', english: 'understanding, opinion', pos: 'noun' },
        { chinese: '近代', pinyin: 'jìndài', english: 'modern times', pos: 'noun' },
        { chinese: '时尚', pinyin: 'shíshàng', english: 'fashion', pos: 'noun' },
        { chinese: '写作', pinyin: 'xiězuò', english: 'to write', pos: 'verb' },
        { chinese: '点心', pinyin: 'diǎnxīn', english: 'dessert, dim sum', pos: 'noun' },
        { chinese: '作为', pinyin: 'zuòwéi', english: 'to be; as, being', pos: 'verb/prep' },
        { chinese: '学问', pinyin: 'xuéwèn', english: 'knowledge, learning', pos: 'noun' },
        { chinese: '讲究', pinyin: 'jiǎngjiu', english: 'to be particular about', pos: 'verb/adj' },
        { chinese: '平均', pinyin: 'píngjūn', english: 'average', pos: 'adj' },
        { chinese: '胡同', pinyin: 'hútòng', english: 'alley, lane', pos: 'noun' },
        { chinese: '位于', pinyin: 'wèiyú', english: 'to be located at', pos: 'verb' },
        { chinese: '首', pinyin: 'shǒu', english: 'head, first', pos: 'noun/measure' },
        { chinese: '豪华', pinyin: 'háohuá', english: 'luxurious', pos: 'adj' },
        { chinese: '光临', pinyin: 'guānglín', english: 'to visit, to frequent', pos: 'verb' },
        { chinese: '交际', pinyin: 'jiāojì', english: 'social contact', pos: 'noun' },
        { chinese: '大方', pinyin: 'dàfang', english: 'generous', pos: 'adj' },
        { chinese: '好客', pinyin: 'hàokè', english: 'to be hospitable', pos: 'verb' },
        { chinese: '呼朋唤友', pinyin: 'hūpéng huànyǒu', english: 'to invite friends', pos: 'idiom' },
        { chinese: '招待', pinyin: 'zhāodài', english: 'to receive, to entertain', pos: 'verb' },
        { chinese: '高档', pinyin: 'gāodàng', english: 'high-grade', pos: 'adj' },
        { chinese: '胃口', pinyin: 'wèikǒu', english: 'appetite', pos: 'noun' },
        { chinese: '明明', pinyin: 'míngmíng', english: 'evidently, undoubtedly', pos: 'adv' },
        { chinese: '胃', pinyin: 'wèi', english: 'stomach', pos: 'noun' },
        { chinese: '戒', pinyin: 'jiè', english: 'to give up, to quit', pos: 'verb' },
        { chinese: '保存', pinyin: 'bǎocún', english: 'to keep, to save', pos: 'verb' },
        { chinese: '资料', pinyin: 'zīliào', english: 'data, material', pos: 'noun' },
        { chinese: '曾经', pinyin: 'céngjīng', english: 'once, in the past', pos: 'adv' },
        { chinese: '形容', pinyin: 'xíngróng', english: 'to describe', pos: 'verb' },
        { chinese: '蒙胧', pinyin: 'ménglóng', english: 'drowsy, half asleep', pos: 'adj' },
        { chinese: '悠悠', pinyin: 'yōuyōu', english: 'leisurely', pos: 'adj' },
        { chinese: '形象', pinyin: 'xíngxiàng', english: 'vivid', pos: 'adj' },
    ],
    notes: [
        { title: '算', content: '动词，意思是"认作，当作"。后面可以跟"了"，表示作罢、不再计较的意思。', examples: ['例如著名的文学家鲁迅，在吃喝这件事上，就算是个地道的行家。', '这钱就算我借给你的，将来你有了的时候再还我。', '不就是一个空瓶子吗？扔掉算了。'], type: 'grammar' },
        { title: '作为', content: '动词，意思是"看作，认为是……"。可以做介词，用于引出人的身份或事物性质。', examples: ['北海公园离家最近，所以我把那儿作为每晚散步的去处。', '作为大作家、大学问家，鲁迅对吃很讲究。', '西红柿是世界上种植非常普遍的蔬菜，中国作为主要生产国之一也在扩大它的种植面积。'], type: 'grammar' },
        { title: '曾经', content: '副词，表示从前有过某种行为或出现过某种情况。', examples: ['郁达夫在1933年曾经作诗形容他："醉眼蒙胧上酒楼，彷徨呐喊两悠悠"。', '鲁迅曾经说他是将别人喝牛奶、咖啡的时间用来学习。', '孔子曾经带着学生周游各国14年，传播他的思想。'], type: 'grammar' },
        { title: '亲自 — 自己', content: '都有表示本人的意思。亲自是副词，常用于主语和动词之间，一般用于身份地位较高的人，或平时不常做的事；自己是代词，可做主语、宾语、定语等，强调动作的完成者是本人不是别人。', examples: ['(鲁迅)不但会吃，还会亲自/自己动手做。', '老人总是亲自喂养他的猴子。', '你应该自己努力学习，不能总是靠别人。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：戒 首 保存 地道 讲究 形象', items: [{ blank: '著名的文学家、语言学家刘半农1920年写了一 _____ 题为《教我如何不想她》的小诗，流传至今。', answer: '首' }, { blank: '筷子是中餐最主要的进餐用具，在使用上也有很多 _____ 。', answer: '讲究' }, { blank: '你咳嗽得这么厉害，真得 _____ 烟了！', answer: '戒' }, { blank: '作为一家北京的川菜馆，能做出如此 _____ 的麻婆豆腐真是不容易。', answer: '地道' }, { blank: '新鲜的葡萄不易 _____ ，因此其价格也比较高。', answer: '保存' }, { blank: '公司这次要求招聘 _____ 好的职员。', answer: '形象' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '他平时成绩一般，但在今晚的比赛中 _____ 得很突出。', options: ['A.表达', 'B.表现'], answer: 'B' }, { question: '我对从1840年到1919年的中国 _____ 历史很感兴趣。', options: ['A.近代', 'B.现代'], answer: 'A' }, { question: '我今天 _____ 不太舒服，所以没什么 _____', options: ['A.胃', 'B.胃口'], answer: 'A' }, { question: '人们 _____ 把西红柿当做有害的果子。', options: ['A.曾经', 'B.已经'], answer: 'A' }] }
    ]
},
// ============================================================
// L10
// ============================================================
{
    id: 'L10',
    title: '争论的奇迹',
    content: `1872年的一天，在美国加利福尼亚州的一个酒店里，斯坦福与科恩围绕"马奔跑时蹄子是否着地"进行了辩论。斯坦福认为，马奔跑得那么快，在跳起时四蹄应该都是不落地的；而科恩认为，马要是四蹄都不着地，那不是成了青蛙啦？应该是始终有一蹄着地。两人各执一词，争论得脸红脖子粗，谁也说服不了谁。于是他们就请英国摄影师麦布里奇来判断，可麦布里奇也弄不清楚。不过摄影师毕竟是摄影师，主意还是有的。他们一起来到一个操场，在一条跑道的一边等距离放上24个照相机，照相机对准跑道；在跑道另一边打24个洞，分别插进24根木棍，木棍上系着细线，细线穿过跑道，接上相机快门。
一切都准备好了，麦布里奇让一匹马从跑道的一头飞奔到另一头，马一边跑，一边按顺序撞断拦路的24根细线，相机连续拍下了24张相片，相邻两张相片的差距都很小。相片显示：马奔跑时始终有一蹄着地，科恩赢了。
事后，有人无意识地快速地拉动那一长串相片，"奇迹"出现了：各张相片中静止的马连成了一匹运动的马，相片"活"了。这就是电影最早的样子。
经过艰苦的试验，电影拍摄技术逐渐改进、成熟。1895年12月28日，法国人卢米埃尔兄弟在巴黎第一次向公众播放了短片《火车到站》，这一天后来成为电影产生的纪念日，兄弟俩也成为历史上最早的电影导演。
留心生活的每一瞬间，并为之争论，适时请求帮助、认真研究，或许重大发现就在你的眼前。`,
    vocab: [
        { chinese: '争论', pinyin: 'zhēnglùn', english: 'to argue, to dispute', pos: 'verb' },
        { chinese: '奇迹', pinyin: 'qíjì', english: 'miracle, wonder', pos: 'noun' },
        { chinese: '围绕', pinyin: 'wéirào', english: 'to center around', pos: 'verb' },
        { chinese: '奔跑', pinyin: 'bēnpǎo', english: 'to run, to gallop', pos: 'verb' },
        { chinese: '蹄(子)', pinyin: 'tí(zi)', english: 'hoof', pos: 'noun' },
        { chinese: '辩论', pinyin: 'biànlùn', english: 'to debate', pos: 'verb' },
        { chinese: '青蛙', pinyin: 'qīngwā', english: 'frog', pos: 'noun' },
        { chinese: '啦', pinyin: 'la', english: 'combination of "了" and "啊"', pos: 'part' },
        { chinese: '始终', pinyin: 'shǐzhōng', english: 'from beginning to end', pos: 'adv' },
        { chinese: '脖子', pinyin: 'bózi', english: 'neck', pos: 'noun' },
        { chinese: '说服', pinyin: 'shuōfú', english: 'to persuade', pos: 'verb' },
        { chinese: '摄影师', pinyin: 'shèyǐngshī', english: 'photographer', pos: 'noun' },
        { chinese: '毕竟', pinyin: 'bìjìng', english: 'after all', pos: 'adv' },
        { chinese: '操场', pinyin: 'cāochǎng', english: 'sports ground', pos: 'noun' },
        { chinese: '洞', pinyin: 'dòng', english: 'hole', pos: 'noun' },
        { chinese: '插', pinyin: 'chā', english: 'to insert', pos: 'verb' },
        { chinese: '棍', pinyin: 'gùn', english: 'stick', pos: 'noun' },
        { chinese: '系', pinyin: 'jì', english: 'to tie, to fasten', pos: 'verb' },
        { chinese: '匹', pinyin: 'pǐ', english: 'measure word for horses', pos: 'measure' },
        { chinese: '拦', pinyin: 'lán', english: 'to block', pos: 'verb' },
        { chinese: '拍', pinyin: 'pāi', english: 'to take a photo', pos: 'verb' },
        { chinese: '差距', pinyin: 'chājù', english: 'gap, difference', pos: 'noun' },
        { chinese: '显示', pinyin: 'xiǎnshì', english: 'to show, to display', pos: 'verb' },
        { chinese: '意识', pinyin: 'yìshi', english: 'consciousness; to be aware of', pos: 'noun/verb' },
        { chinese: '艰苦', pinyin: 'jiānkǔ', english: 'arduous, difficult', pos: 'adj' },
        { chinese: '试验', pinyin: 'shìyàn', english: 'trial, test', pos: 'noun/verb' },
        { chinese: '逐渐', pinyin: 'zhújiàn', english: 'gradually', pos: 'adv' },
        { chinese: '改进', pinyin: 'gǎijìn', english: 'to improve', pos: 'verb' },
        { chinese: '成熟', pinyin: 'chéngshú', english: 'to ripen; mature', pos: 'verb/adj' },
        { chinese: '兄弟', pinyin: 'xiōngdì', english: 'brother', pos: 'noun' },
        { chinese: '播放', pinyin: 'bōfàng', english: 'to broadcast', pos: 'verb' },
        { chinese: '纪念', pinyin: 'jìniàn', english: 'to commemorate', pos: 'verb' },
        { chinese: '导演', pinyin: 'dǎoyǎn', english: 'director; to direct', pos: 'noun/verb' },
        { chinese: '瞬间', pinyin: 'shùnjiān', english: 'a short period of time', pos: 'noun' },
        { chinese: '请求', pinyin: 'qǐngqiú', english: 'to request', pos: 'verb/noun' },
        { chinese: '或许', pinyin: 'huòxǔ', english: 'maybe, perhaps', pos: 'adv' },
        { chinese: '重大', pinyin: 'zhòngdà', english: 'great, significant', pos: 'adj' },
    ],
    notes: [
        { title: '毕竟', content: '副词，意思是"到底，终于"。也用于指出最重要或正确的部分，常与表示"结论就是这样"的句子一起使用。', examples: ['虽然我们遇到了很多困难，但毕竟完成了任务。', '不过摄影师毕竟是摄影师，主意还是有的。', '他不高兴是正常的，毕竟没有人能在摔得头破血流的时候，还高兴得起来。'], type: 'grammar' },
        { title: '逐渐', content: '副词，表示程度或数量一点点增加或减少。', examples: ['食物越来越少，老人不得不逐渐限制猴子的食量。', '这项运动首先在亚太地区流行，并逐渐受到世界各地人们的欢迎。', '经过艰苦的试验，电影拍摄技术逐渐改进、成熟。'], type: 'grammar' },
        { title: '或许', content: '副词，意思是"也许，有可能"。', examples: ['虽然以前她不支持你，但或许这次会有变化。', '或许正是因为这一点一滴的努力，你就会走在别人的前面。', '留心生活的每一瞬间，并为之争论，或许重大发现就在你的眼前。'], type: 'grammar' },
        { title: '显示 — 显得', content: '显示指表现出某种态度、能力或情况，一般与名词或小句搭配；显得指表现出某种特性，一般与形容词搭配。', examples: ['相片显示：马奔跑时始终有一蹄着地。', '几年不见，他显得成熟多了。', '这次活动的组织显示出了他的才能。', '中秋节那天，月亮显得格外明亮。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：插 系 拦 拍 说服 围绕', items: [{ blank: '你今天 _____ 这条领带吧，比较正式。', answer: '系' }, { blank: '地球为什么会 _____ 太阳转，一直是科学家们很感兴趣的问题。', answer: '围绕' }, { blank: '如果不是他在中间 _____ 了一手，事情不会变成现在这样。', answer: '插' }, { blank: '这位导演 _____ 过二十几部电影，得过好几项国际大奖。', answer: '拍' }, { blank: '我始终没有办法 _____ 他接受这个结论。', answer: '说服' }, { blank: '前面不知道发生了什么事，路被 _____ 住了。', answer: '拦' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '在昨天举行的 _____ 赛上，他的表现得到了大家的好评。', options: ['A.争论', 'B.辩论'], answer: 'B' }, { question: '毕业二十年以来，我们 _____ 保持着联系。', options: ['A.始终', 'B.终于'], answer: 'A' }, { question: '我们之间还有很大的 _____ ，我要向他学习，更加努力。', options: ['A.差距', 'B.距离'], answer: 'A' }, { question: '吃中餐 _____ 西餐都可以，只是我不能吃太辣的。', options: ['A.或许', 'B.或者'], answer: 'B' }] }
    ]
},
// ============================================================
// L11
// ============================================================
{
    id: 'L11',
    title: '闹钟的危害',
    content: `医学研究证明，人类睡眠有其特定的机制，自然醒是最符合人体生物钟规律的。光线是自然醒的必要条件，是人体内的生物闹钟。
早晨，人体感受到逐渐变强的太阳光线，新陈代谢随之加快，人逐渐从熟睡过渡到浅睡，直到醒来。这就是阴雨天人们往往喜欢睡懒觉的原因。
紧张的现代生活，使很多上班的人无法享受轻松舒适的睡眠、自然地醒来，闹钟的用途就显得格外重要了。但实验研究证明，人们对自然醒与被闹钟铃声叫醒这两种方式所产生的反应是很不相同的。从睡眠状态过渡到清醒状态时，人的呼吸会从16次/分钟提高到24次/分钟，心跳每分钟加快10次。如果突然被闹钟叫醒，将在心理上使人产生心慌、情绪低落、感觉没睡醒等不适。如果是从深度睡眠中被突然叫醒，那么，人的短期记忆能力、计算技能都会受到影响，这些能力最多为正常状态的65%，与醉酒者相当。
出于自我保护，被闹钟叫醒时我们的身体会提高体内的肾上腺素水平。这种状态如果持续数天、数周、数月，将导致高血压、失眠和一些精神问题等。研究发现，突然被闹铃惊醒的人比自然醒的人血压更高、心跳更快。对此，专家解释说，人在睡眠时，身体会发生一些变化，因此人们在早上醒来时更容易发病，而闹铃则会使发病的可能性变得更大。如果你必须定个闹钟，应采用柔和的声音或音乐。
各种醒来方式中，当然是自然醒最符合我们的愿望。可谁能替你拉开窗帘让阳光照进来呢？近年来，市场上出现了一种新的电子产品，名为"光闹钟"。它能在室内模仿早晨自然光线的变化，通过光线的作用使人在设定的时间里自然地醒来，可避免传统闹钟突然惊醒对人体健康的伤害。希望这样能向真正的"自然醒"走近一点，再走近一点。`,
    vocab: [
        { chinese: '闹钟', pinyin: 'nàozhōng', english: 'alarm clock', pos: 'noun' },
        { chinese: '危害', pinyin: 'wēihài', english: 'to harm, to jeopardize', pos: 'verb' },
        { chinese: '人类', pinyin: 'rénlèi', english: 'humankind', pos: 'noun' },
        { chinese: '机制', pinyin: 'jīzhì', english: 'mechanism', pos: 'noun' },
        { chinese: '生物', pinyin: 'shēngwù', english: 'living things', pos: 'noun' },
        { chinese: '规律', pinyin: 'guīlǜ', english: 'law, regular pattern', pos: 'noun/adj' },
        { chinese: '光线', pinyin: 'guāngxiàn', english: 'light', pos: 'noun' },
        { chinese: '必要', pinyin: 'bìyào', english: 'necessary', pos: 'adj' },
        { chinese: '过渡', pinyin: 'guòdù', english: 'to transit', pos: 'verb' },
        { chinese: '浅', pinyin: 'qiǎn', english: 'shallow, light', pos: 'adj' },
        { chinese: '现代', pinyin: 'xiàndài', english: 'modern times', pos: 'noun/adj' },
        { chinese: '享受', pinyin: 'xiǎngshòu', english: 'to enjoy', pos: 'verb' },
        { chinese: '用途', pinyin: 'yòngtú', english: 'use, purpose', pos: 'noun' },
        { chinese: '实验', pinyin: 'shíyàn', english: 'to make an experiment', pos: 'verb/noun' },
        { chinese: '铃', pinyin: 'líng', english: 'bell', pos: 'noun' },
        { chinese: '所', pinyin: 'suǒ', english: 'used before a verb followed by a noun', pos: 'part' },
        { chinese: '状态', pinyin: 'zhuàngtài', english: 'state, status', pos: 'noun' },
        { chinese: '清醒', pinyin: 'qīngxǐng', english: 'sober; to regain consciousness', pos: 'adj/verb' },
        { chinese: '呼吸', pinyin: 'hūxī', english: 'to breathe', pos: 'verb' },
        { chinese: '心理', pinyin: 'xīnlǐ', english: 'mentality', pos: 'noun' },
        { chinese: '慌(张)', pinyin: 'huāng(zhāng)', english: 'flurried', pos: 'adj' },
        { chinese: '情绪', pinyin: 'qíngxù', english: 'emotion, mood', pos: 'noun' },
        { chinese: '低落', pinyin: 'dīluò', english: 'down, depressed', pos: 'adj' },
        { chinese: '记忆', pinyin: 'jìyì', english: 'to remember; memory', pos: 'verb/noun' },
        { chinese: '计算', pinyin: 'jìsuàn', english: 'to calculate', pos: 'verb' },
        { chinese: '相当', pinyin: 'xiāngdāng', english: 'to be equal to', pos: 'verb' },
        { chinese: '持续', pinyin: 'chíxù', english: 'to continue', pos: 'verb' },
        { chinese: '数', pinyin: 'shù', english: 'several', pos: 'num' },
        { chinese: '导致', pinyin: 'dǎozhì', english: 'to cause', pos: 'verb' },
        { chinese: '失眠', pinyin: 'shīmián', english: 'to suffer from insomnia', pos: 'verb' },
        { chinese: '精神', pinyin: 'jīngshén', english: 'spirit; lively', pos: 'noun/adj' },
        { chinese: '专家', pinyin: 'zhuānjiā', english: 'expert', pos: 'noun' },
        { chinese: '采用', pinyin: 'cǎiyòng', english: 'to use, to employ', pos: 'verb' },
        { chinese: '柔和', pinyin: 'róuhé', english: 'gentle, soft', pos: 'adj' },
        { chinese: '愿望', pinyin: 'yuànwàng', english: 'wish, hope', pos: 'noun' },
        { chinese: '窗帘', pinyin: 'chuānglián', english: 'curtain', pos: 'noun' },
        { chinese: '市场', pinyin: 'shìchǎng', english: 'market', pos: 'noun' },
        { chinese: '产品', pinyin: 'chǎnpǐn', english: 'product', pos: 'noun' },
        { chinese: '模仿', pinyin: 'mófǎng', english: 'to imitate', pos: 'verb' },
        { chinese: '避免', pinyin: 'bìmiǎn', english: 'to prevent', pos: 'verb' },
        { chinese: '传统', pinyin: 'chuántǒng', english: 'tradition', pos: 'noun/adj' },
    ],
    notes: [
        { title: '来/过来', content: '趋向动词，常见格式为"动词+来/过来"，用在动词"醒"后，表示由睡眠向清醒的过渡。"过来"用在动词后，表示回到原来的、正常的状态。"动词+得/不+过来"表示能力可以或不够做某事。', examples: ['人逐渐从熟睡过渡到浅睡，直到醒来。', '我被一阵吵闹声突然惊醒，过了半天，脑子才清醒过来。', '天上的星星那么多，谁数得过来呀？'], type: 'grammar' },
        { title: '所', content: '助词，用在动词前，指称事物。常用在主谓结构中动词的前面，做定语、主语等。"有/无+所+动词"构成短语，做"有、无"的宾语。也可做量词。', examples: ['山水画所表现的是人与自然的关系。', '人们对自然醒与被闹钟铃声叫醒所产生的反应是很不相同的。', '调查显示，随着年龄的增大，女性的职场幸福感有所提高。', '来自北京一所大学的学生做了关于这个问题的实验。'], type: 'grammar' },
        { title: '相当', content: '动词，表示数量、条件、情况等两方面差不多。也可做副词，表示程度较高。', examples: ['这些能力最多为正常状态的65%，与醉酒者相当。', '如果要问人们选择职业时主要考虑的是什么，有相当一部分人会以收入多少作为标准。'], type: 'grammar' },
        { title: '数', content: '动词，表示查点数目或一个个说出数目。"数……(最)……"或"(最)……的(要/就)数……"，表示计算或比较起来。也可做数词，意思是"几、几个"。', examples: ['我大概数了一下，车上有32个学生。', '我觉得北京最美、最有名气的公园要数颐和园了。', '这里夏季的雷阵雨一般可持续数小时或者更久的时间。'], type: 'grammar' },
        { title: '持续 — 继续', content: '都是动词，都有延续不断的意思。持续表示动作连续不断，中间没有停顿；继续动作中间可以有停顿。持续能做定语，能带时量补语；继续不能做定语，一般不能带时量补语。', examples: ['这场雨持续下了两个多小时。', '对不起！打扰了，你们继续学习吧。', '持续的高温让许多老人感到不适。', '小明发烧持续三天了。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：所 享受 导致 过渡 必要 规律', items: [{ blank: '在婚姻问题上，听听父母的意见还是很有 _____ 的。', answer: '必要' }, { blank: '由于近一个月来没有降水，河水水位持续下降。', answer: '导致' }, { blank: '正如你 _____ 估计的那样，李岩确实改变了主意。', answer: '所' }, { blank: '擦擦办公桌，整理一下文件，这些都可以让你从放松的休息状态自然 _____ 到工作状态。', answer: '过渡' }, { blank: '生命在于运动，有 _____ 的运动对于身体健康大有好处。', answer: '规律' }, { blank: '为了 _____ 轻松的生活，夫妻俩决定把家搬到这个安静的小镇。', answer: '享受' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '实验失败了没关系，打起 _____ 从头再来。', options: ['A.情绪', 'B.精神'], answer: 'B' }, { question: '每晚抽出点儿时间来阅读、学习，坚持 _____ 年之后，成功就会向你招手。', options: ['A.来', 'B.数'], answer: 'B' }, { question: '作为孩子的父母，我们当然 _____ 他能成为一个有用的人才。', options: ['A.愿望', 'B.希望'], answer: 'B' }, { question: '他的行为已经严重 _____ 到了社会安全。', options: ['A.危害', 'B.伤害'], answer: 'A' }] }
    ]
},
// ============================================================
// L12
// ============================================================
{
    id: 'L12',
    title: '海外用户玩儿微信',
    content: `举着手机，边颠着球边拍……国际足球明星梅西用微信直播自己的颠球技术，把手机另一头一个正在哭的小宝贝逗笑。这条30秒的全新广告宣传片在全球15个国家和地区同步上线。
如此大手笔的推广，腾讯自有其底气所在。微信"在海外注册用户已经超过7000万，且在快速增长当中"。7月3日，在北京召开的2013腾讯合作伙伴大会上，腾讯总裁刘炽平言语间充满了骄傲。
2011年1月，微信上线；同年4月，以英文名WeChat正式进入国际市场；2011年12月，实现支持全球100个国家的短信注册；2012年底，覆盖国家和地区超过100个。如今，微信已经覆盖了200多个国家和地区、支持16种外语，是全球使用人数最多的移动通信应用。
在美国互联网企业"称霸"全球的背景下，作为中国自己的移动互联网产品，微信的出现，自然吸引了更多的关注。
被称为"微信之父"的腾讯公司高级副总裁张小龙介绍了微信的发展过程：微信的研究开发工作开展得很早，2010年底，移动互联网刚起步，腾讯广州产品研发中心就开始考虑相关业务。他们清楚地认识到了这样的现实——在个人计算机时代，由于中国互联网的用户数量以及市场成熟程度等都低于发达国家，在产品创新上难有领导地位，而移动互联网是一个重新开始的机会。
在经营销售上，微信针对不同的国家和地区，推出了不同的广告片，邀请当地明星和名人代言，收效相当不错。海外用户群中不仅有华裔和新移民，还出现了更多的外国人。`,
    vocab: [
        { chinese: '用户', pinyin: 'yònghù', english: 'user', pos: 'noun' },
        { chinese: '颠球', pinyin: 'diānqiú', english: 'to juggle a soccer ball', pos: 'verb' },
        { chinese: '明星', pinyin: 'míngxīng', english: 'star, celebrity', pos: 'noun' },
        { chinese: '直播', pinyin: 'zhíbō', english: 'to make a live broadcast', pos: 'verb' },
        { chinese: '宝贝', pinyin: 'bǎobèi', english: 'baby', pos: 'noun' },
        { chinese: '逗', pinyin: 'dòu', english: 'to amuse, to tease', pos: 'verb' },
        { chinese: '宣传', pinyin: 'xuānchuán', english: 'to publicize', pos: 'verb' },
        { chinese: '手笔', pinyin: 'shǒubǐ', english: 'style of handling affairs', pos: 'noun' },
        { chinese: '推广', pinyin: 'tuīguǎng', english: 'to popularize, to promote', pos: 'verb' },
        { chinese: '注册', pinyin: 'zhùcè', english: 'to register', pos: 'verb' },
        { chinese: '召开', pinyin: 'zhàokāi', english: 'to hold a meeting', pos: 'verb' },
        { chinese: '合作', pinyin: 'hézuò', english: 'to cooperate', pos: 'verb' },
        { chinese: '伙伴', pinyin: 'huǒbàn', english: 'partner', pos: 'noun' },
        { chinese: '总裁', pinyin: 'zǒngcái', english: 'president of a company', pos: 'noun' },
        { chinese: '实现', pinyin: 'shíxiàn', english: 'to realize', pos: 'verb' },
        { chinese: '覆盖', pinyin: 'fùgài', english: 'to cover', pos: 'verb' },
        { chinese: '移动', pinyin: 'yídòng', english: 'to move; mobile', pos: 'verb' },
        { chinese: '通信', pinyin: 'tōngxìn', english: 'communication', pos: 'noun/verb' },
        { chinese: '应用', pinyin: 'yìngyòng', english: 'application; to apply', pos: 'noun/verb' },
        { chinese: '企业', pinyin: 'qǐyè', english: 'enterprise, company', pos: 'noun' },
        { chinese: '称霸', pinyin: 'chēngbà', english: 'to dominate', pos: 'verb' },
        { chinese: '背景', pinyin: 'bèijǐng', english: 'background', pos: 'noun' },
        { chinese: '高级', pinyin: 'gāojí', english: 'senior', pos: 'adj' },
        { chinese: '副', pinyin: 'fù', english: 'deputy, vice', pos: 'adj' },
        { chinese: '开发', pinyin: 'kāifā', english: 'to develop', pos: 'verb' },
        { chinese: '中心', pinyin: 'zhōngxīn', english: 'center', pos: 'noun' },
        { chinese: '相关', pinyin: 'xiāngguān', english: 'to correlate, to be relevant', pos: 'verb' },
        { chinese: '业务', pinyin: 'yèwù', english: 'professional work', pos: 'noun' },
        { chinese: '现实', pinyin: 'xiànshí', english: 'reality', pos: 'noun' },
        { chinese: '个人', pinyin: 'gèrén', english: 'individual', pos: 'noun' },
        { chinese: '以及', pinyin: 'yǐjí', english: 'and also', pos: 'conj' },
        { chinese: '程度', pinyin: 'chéngdù', english: 'degree, level', pos: 'noun' },
        { chinese: '发达', pinyin: 'fādá', english: 'developed, advanced', pos: 'adj' },
        { chinese: '创新', pinyin: 'chuàngxīn', english: 'to innovate', pos: 'verb' },
        { chinese: '领导', pinyin: 'lǐngdǎo', english: 'leader', pos: 'noun' },
        { chinese: '地位', pinyin: 'dìwèi', english: 'position, status', pos: 'noun' },
        { chinese: '经营', pinyin: 'jīngyíng', english: 'to manage', pos: 'verb' },
        { chinese: '销售', pinyin: 'xiāoshòu', english: 'to sell, to market', pos: 'verb' },
        { chinese: '针对', pinyin: 'zhēnduì', english: 'to be targeted at', pos: 'verb' },
        { chinese: '当地', pinyin: 'dāngdì', english: 'local', pos: 'noun' },
        { chinese: '代言', pinyin: 'dàiyán', english: 'to speak on behalf of', pos: 'verb' },
        { chinese: '华裔', pinyin: 'huáyì', english: 'foreign citizen of Chinese origin', pos: 'noun' },
        { chinese: '移民', pinyin: 'yímín', english: 'immigrant', pos: 'noun' },
    ],
    notes: [
        { title: '以及', content: '连词，用来连接并列关系的词或词组，连接成分一般有主次或先后的分别。', examples: ['吃饭时不要用筷子敲打碗、盘子以及桌面。', '学校的领导、教师以及一些学生代表观看了演出。', '由于中国互联网的用户数量以及市场成熟程度等都低于发达国家。'], type: 'grammar' },
        { title: '程度', content: '名词，指某方面达到的水平或层次。', examples: ['由于中国互联网的用户数量以及市场成熟程度等都低于发达国家。', '问题已经发展到了十分严重的程度。', '在很大程度上，一个人的未来取决于他所受的教育。'], type: 'grammar' },
        { title: '发达 — 发展', content: '发达是形容词，形容发展水平很高；发展是动词，指事物的变化。', examples: ['这个城市的经济不太发达。', '这个城市正在大力发展经济。', '由于中国互联网的用户数量以及市场成熟程度等都低于发达国家。', '中国还是一个发展中国家。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：逗 合作 推广 业务 召开 注册', items: [{ blank: '为了 _____ 这项新产品，公司做了很多宣传。', answer: '推广' }, { blank: '原本定在周三上午 _____ 的会议改时间了。', answer: '召开' }, { blank: '你做这么多事，难道只是为了 _____ 女朋友开心？', answer: '逗' }, { blank: '要想在这个网站购物，你必须先 _____ 一个它的邮箱。', answer: '注册' }, { blank: '那个新来的销售员这个月做成了三笔大 _____ ，真厉害！', answer: '业务' }, { blank: '我们跟这家公司 _____ 过两次，很愉快。', answer: '合作' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '像这样能够给全社会信心与快乐的事情，我们应该重点 _____', options: ['A.宣传', 'B.推广'], answer: 'B' }, { question: '要吃中国菜，你首先要学会 _____ 筷子。', options: ['A.应用', 'B.使用'], answer: 'B' }, { question: '过了这么多年，我的愿望终于 _____ 了！', options: ['A.现实', 'B.实现'], answer: 'B' }, { question: '这是我的 _____ 爱好，跟我学什么专业没有关系。', options: ['A.个人', 'B.自己'], answer: 'A' }] }
    ]
},

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//   DATA – HSK 5 上册 + 下册 (Full 36 Lessons)
//   Part 3 of 4 – Lessons 13–18
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Continue from previous part...
// L13
{
    id: 'L13',
    title: '锯掉生活的"筐底"',
    content: `篮球运动是1891年由美国马萨诸塞州的体育教师詹姆士·奈史密斯博士发明的。那年的冬天特别冷，奈史密斯所在的训练学校缺乏在室内进行的球类比赛项目，他从当地人把球扔进桃子筐（当地产桃子，各家各户都备有装桃子的专用篮筐）的游戏中得到启发，将两只篮筐分别安装在体育馆两边看台的栏杆上，学生分为甲乙两队，以足球为比赛工具向篮内投，按得分多少决定输赢。
这项运动很快流行起来。不过，由于栏杆上固定的是真正的筐，每当球投进时，就得有一个人踩着梯子上去把球取出来。这样的行为必须一再地重复，为此，比赛不得不断断续续地进行，缺少了激烈紧张的气氛，连运动员都不满意，更何况看比赛的球迷呢？为了解决这个问题，大家纷纷出主意，想出了很多取球的办法。有一位工程师甚至专门制造出一种机器，在下面一拉篮筐就能把球弹出来。可是，这些办法都没能让比赛顺畅起来。
几年后的一天，一个上幼儿园的小男孩跟着父亲从一群正在进行篮球比赛的人旁边经过。看到大人们一次次辛苦地取球，小男孩好奇地问父亲："何必这么麻烦呢？把篮筐的底去掉不就行了吗？"多亏了他这句话，人们如梦初醒，一位球员连忙找来一把锯子把篮筐的底锯掉。你瞧，困扰人们很长时间的取球问题就这样被一个小孩子解决了。
去掉篮筐的底，本是一件简单的事，可为什么那么多人都没有想到呢？说白了，因为我们的思维像篮球一样被篮筐的底挡在了半空中。于是，我们呆呆地去搬梯子、造机器……其实，世界上本来就没有太复杂的事，复杂都是我们自己造成的。生活仿佛篮筐，许多时候，我们需要的只不过是一把锯子，来锯掉那些阻碍我们的"筐底"。`,
    vocab: [
        { chinese: '锯(子)', pinyin: 'jù(zi)', english: 'to cut with a saw; saw', pos: 'verb/noun' },
        { chinese: '筐', pinyin: 'kuāng', english: 'basket', pos: 'noun' },
        { chinese: '训练', pinyin: 'xùnliàn', english: 'to train', pos: 'verb' },
        { chinese: '缺乏', pinyin: 'quēfá', english: 'to lack', pos: 'verb' },
        { chinese: '项目', pinyin: 'xiàngmù', english: 'item, project', pos: 'noun' },
        { chinese: '桃', pinyin: 'táo', english: 'peach', pos: 'noun' },
        { chinese: '装', pinyin: 'zhuāng', english: 'to load, to hold', pos: 'verb' },
        { chinese: '启发', pinyin: 'qǐfā', english: 'to enlighten, to inspire', pos: 'verb' },
        { chinese: '安装', pinyin: 'ānzhuāng', english: 'to install', pos: 'verb' },
        { chinese: '栏杆', pinyin: 'lángān', english: 'railing', pos: 'noun' },
        { chinese: '甲', pinyin: 'jiǎ', english: 'first', pos: 'noun' },
        { chinese: '乙', pinyin: 'yǐ', english: 'second', pos: 'noun' },
        { chinese: '工具', pinyin: 'gōngjù', english: 'tool', pos: 'noun' },
        { chinese: '投篮', pinyin: 'tóulán', english: 'to shoot a basket', pos: 'verb' },
        { chinese: '踩', pinyin: 'cǎi', english: 'to step on', pos: 'verb' },
        { chinese: '一再', pinyin: 'yīzài', english: 'over and over again', pos: 'adv' },
        { chinese: '重复', pinyin: 'chóngfù', english: 'to repeat', pos: 'verb' },
        { chinese: '断断续续', pinyin: 'duànduàn xùxù', english: 'off and on', pos: 'adj' },
        { chinese: '激烈', pinyin: 'jīliè', english: 'intense', pos: 'adj' },
        { chinese: '气氛', pinyin: 'qìfēn', english: 'atmosphere', pos: 'noun' },
        { chinese: '何况', pinyin: 'hékuàng', english: 'let alone', pos: 'conj' },
        { chinese: '球迷', pinyin: 'qiúmí', english: 'ball game fan', pos: 'noun' },
        { chinese: '工程师', pinyin: 'gōngchéngshī', english: 'engineer', pos: 'noun' },
        { chinese: '机器', pinyin: 'jīqì', english: 'machine', pos: 'noun' },
        { chinese: '顺畅', pinyin: 'shùnchàng', english: 'smooth', pos: 'adj' },
        { chinese: '幼儿园', pinyin: 'yòuéryuán', english: 'kindergarten', pos: 'noun' },
        { chinese: '好奇', pinyin: 'hàoqí', english: 'curious', pos: 'adj' },
        { chinese: '何必', pinyin: 'hébì', english: 'why (indicating no need)', pos: 'adv' },
        { chinese: '多亏', pinyin: 'duōkuī', english: 'luckily, thanks to', pos: 'verb' },
        { chinese: '连忙', pinyin: 'liánmáng', english: 'promptly, at once', pos: 'adv' },
        { chinese: '瞧', pinyin: 'qiáo', english: 'to look, to see', pos: 'verb' },
        { chinese: '困扰', pinyin: 'kùnrǎo', english: 'to trouble', pos: 'verb' },
        { chinese: '思维', pinyin: 'sīwéi', english: 'thinking', pos: 'noun/verb' },
        { chinese: '呆', pinyin: 'dāi', english: 'dull, dumb', pos: 'adj/verb' },
        { chinese: '造成', pinyin: 'zàochéng', english: 'to cause', pos: 'verb' },
        { chinese: '仿佛', pinyin: 'fǎngfú', english: 'as if', pos: 'adv/verb' },
        { chinese: '阻碍', pinyin: 'zǔài', english: 'to hinder', pos: 'verb' },
    ],
    notes: [
        { title: '何况', content: '连词，用反问的语气表示更进一步，或根据前句的表述，后句的结论是显而易见的，有"不用说"的意味。还可表示补充另一种理由。', examples: ['缺少了激烈紧张的气氛，连运动员都不满意，更何况看比赛的球迷呢？', '北京的发展变化太快，我这个土生土长的老北京还常迷路呢，何况你一个外地人。', '这辆车外观漂亮，安全性高，又何况价钱也就比上次看的那辆贵了几千块。'], type: 'grammar' },
        { title: '何必', content: '副词，用反问的语气表示不需要，不必。', examples: ['何必这么麻烦呢？把篮筐的底去掉不就行了吗？', '食堂楼下就有个小超市，何必去学校外边呢？', '你何必亲自送一趟呢？叫个快递不就行了？'], type: 'grammar' },
        { title: '多亏', content: '动词，由于别人的帮助或某种有利因素，避免了不幸或得到了好处。', examples: ['多亏了他这句话，人们如梦初醒。', '赵老师，谢谢您，多亏您给我那瓶药，很管用。', '今天搬家多亏有你在，你可帮我大忙了。'], type: 'grammar' },
        { title: '激烈 — 强烈', content: '都是形容词，都有势猛、厉害的意思。激烈侧重尖锐紧张，多用于形容言论、情绪或比赛、斗争等；强烈侧重强劲有力，多用于形容光线、电流、色彩、气味或人的感情、思想、要求等。', examples: ['我不顾父母的激烈/强烈反对，偷偷地报考了表演专业。', '人类最早什么时候开始用火，一直是学者激烈争论的问题。', '文章发表以后立刻引起了读者的强烈反响。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：重复 造成 气氛 缺乏 仿佛 连忙', items: [{ blank: '今天的晚会你们组织得相当好，_____ 搞得轻松愉快。', answer: '气氛' }, { blank: '一觉醒来发现已经8点多了，李阳 _____ 穿好衣服往公司赶。', answer: '连忙' }, { blank: '他一边听，一边在本子上记着什么，对我的发言挺感兴趣似的。', answer: '仿佛' }, { blank: '心理学家指出，一个人的动作或想法，如果 _____ 二十一天就会形成习惯。', answer: '重复' }, { blank: '每天大量饮酒确实给我的身体健康 _____ 了很大的伤害。', answer: '造成' }, { blank: '在食物的 _____ 季节，动物为了活下去就只能多睡觉。', answer: '缺乏' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '要整理的东西太多了，你看，这个箱子根本 _____ 不下。', options: ['A.装', 'B.安装'], answer: 'A' }, { question: '昨晚我失眠了，睡不着就躺着 _____ 书，结果不知不觉天就亮了。', options: ['A.瞧', 'B.看'], answer: 'B' }, { question: '即使在现代社会里，故事仍然是人们生活中不可 _____ 的一部分。', options: ['A.缺少', 'B.缺乏'], answer: 'B' }, { question: '你们知道中国人除夕夜守岁、放鞭炮的风俗是怎么 _____ 的吗？', options: ['A.形成', 'B.造成'], answer: 'A' }] }
    ]
},
// ============================================================
// L14
// ============================================================
{
    id: 'L14',
    title: '北京的四合院',
    content: `四合院，是中国华北地区民居中的一种组合建筑形式。所谓四合，"四"指东、西、南、北四面，"合"就是四面房屋围在一起，中间形成一个方形的院子。四合院在中国汉族民居中历史最悠久，分布最广泛。不过，只要人们一提到四合院，便自然会想到北京四合院，这是因为传统的北京四合院都有一套固定的样式，十分具有代表性，在各种各样的四合院中，北京四合院可以代表其主要特点。
北京有各种规模的四合院。最简单的四合院只有一个院子，比较复杂的有两三个，而有钱人家的，通常是由好几座四合院并列组成的。大门一般开在东南角或西北角，院中的北房是正房，比其他房屋的规模大，一般包括长辈的卧室和具备日常起居、接待客人等功能的客厅。院子的两边是东西厢房，是晚辈们生活的地方。在正房和厢房之间建有走廊，可以供人行走和休息。院子是十分理想的室外生活空间。有的人家喜欢种草、养花、种竹子，有的人家则喜欢用大盆养金鱼。院子不仅拉近了人与自然的关系，也让家里人在此得到了感情的交流，对创造生活情趣起了很大作用，因而最为人们所喜爱。
只要关闭起大门，四合院内便形成一个封闭式的小环境。住在四合院里的人不常与周围的邻居打交道。在小院里，一家人过着与世无争的日子，充分享受家庭的乐趣，自然有一种令人感到自在亲切的气氛。但也有多户合住一座四合院的情况，被称为"大杂院"，住户多为普通劳动人民。邻里之间有时虽然也有矛盾，但更多时候是互帮互助，不是亲人胜过亲人，这种浓浓的情感是许多老北京人无法忘记的。`,
    vocab: [
        { chinese: '四合院', pinyin: 'sìhéyuàn', english: 'quadrangle courtyard', pos: 'noun' },
        { chinese: '民居', pinyin: 'mínjū', english: 'civilian dwelling', pos: 'noun' },
        { chinese: '组合', pinyin: 'zǔhé', english: 'to combine; combination', pos: 'verb/noun' },
        { chinese: '建筑', pinyin: 'jiànzhù', english: 'building, architecture', pos: 'noun' },
        { chinese: '形式', pinyin: 'xíngshì', english: 'form, mode', pos: 'noun' },
        { chinese: '所谓', pinyin: 'suǒwèi', english: 'so-called', pos: 'adj' },
        { chinese: '方', pinyin: 'fāng', english: 'square', pos: 'adj' },
        { chinese: '广泛', pinyin: 'guǎngfàn', english: 'wide, extensive', pos: 'adj' },
        { chinese: '样式', pinyin: 'yàngshì', english: 'style, pattern', pos: 'noun' },
        { chinese: '代表', pinyin: 'dàibiǎo', english: 'to represent', pos: 'verb/noun' },
        { chinese: '通常', pinyin: 'tōngcháng', english: 'usually', pos: 'adv' },
        { chinese: '并列', pinyin: 'bìngliè', english: 'to stand side by side', pos: 'verb' },
        { chinese: '组成', pinyin: 'zǔchéng', english: 'to form', pos: 'verb' },
        { chinese: '长辈', pinyin: 'zhǎngbèi', english: 'senior member of a family', pos: 'noun' },
        { chinese: '具备', pinyin: 'jùbèi', english: 'to have, to possess', pos: 'verb' },
        { chinese: '日常', pinyin: 'rìcháng', english: 'day-to-day', pos: 'adj' },
        { chinese: '起居', pinyin: 'qǐjū', english: 'daily life', pos: 'noun' },
        { chinese: '接待', pinyin: 'jiēdài', english: 'to receive, to entertain', pos: 'verb' },
        { chinese: '功能', pinyin: 'gōngnéng', english: 'function', pos: 'noun' },
        { chinese: '厢房', pinyin: 'xiāngfáng', english: 'wing room', pos: 'noun' },
        { chinese: '走廊', pinyin: 'zǒuláng', english: 'corridor', pos: 'noun' },
        { chinese: '空间', pinyin: 'kōngjiān', english: 'space', pos: 'noun' },
        { chinese: '种', pinyin: 'zhòng', english: 'to plant', pos: 'verb' },
        { chinese: '竹子', pinyin: 'zhúzi', english: 'bamboo', pos: 'noun' },
        { chinese: '则', pinyin: 'zé', english: 'while (indicating contrast)', pos: 'conj' },
        { chinese: '金鱼', pinyin: 'jīnyú', english: 'goldfish', pos: 'noun' },
        { chinese: '创造', pinyin: 'chuàngzào', english: 'to create', pos: 'verb' },
        { chinese: '情趣', pinyin: 'qíngqù', english: 'emotional appeal, interest', pos: 'noun' },
        { chinese: '因而', pinyin: 'yīnér', english: 'therefore', pos: 'conj' },
        { chinese: '为', pinyin: 'wéi', english: 'by (used with 所)', pos: 'prep' },
        { chinese: '关闭', pinyin: 'guānbì', english: 'to close', pos: 'verb' },
        { chinese: '封闭', pinyin: 'fēngbì', english: 'to close, to seal', pos: 'verb' },
        { chinese: '打交道', pinyin: 'dǎ jiāodao', english: 'to make contact with', pos: 'verb' },
        { chinese: '日子', pinyin: 'rìzi', english: 'life, livelihood', pos: 'noun' },
        { chinese: '充分', pinyin: 'chōngfèn', english: 'ample, sufficient', pos: 'adj' },
        { chinese: '令', pinyin: 'lìng', english: 'to make, to cause', pos: 'verb' },
        { chinese: '亲切', pinyin: 'qīnqiè', english: 'warm, cordial', pos: 'adj' },
        { chinese: '劳动', pinyin: 'láodòng', english: 'work, labor', pos: 'noun/verb' },
        { chinese: '人民', pinyin: 'rénmín', english: 'people', pos: 'noun' },
        { chinese: '矛盾', pinyin: 'máodùn', english: 'conflict', pos: 'noun/adj' },
        { chinese: '浓', pinyin: 'nóng', english: 'strong, deep', pos: 'adj' },
    ],
    notes: [
        { title: '所谓', content: '形容词，表示通常所说的，多用于提出需要解释的词语。还指某些人所说的，多表示不同意、不承认。', examples: ['很多时候，烦恼是自己找来的，这就是所谓的"自寻烦恼"。', '所谓四合，"四"指东、西、南、北四面，"合"就是四面房屋围在一起。', '他所谓的"新闻"，其实我们早就知道了！', '现在市场上所谓的"健康食品"其实没有统一的标准。'], type: 'grammar' },
        { title: '则', content: '量词，用于成篇或成条的短小文字。连词，常见结构为"A……，(而)B则……"，表示前后两项的对比。还表示因果关系，常用于书面语。', examples: ['在第七课，我们学习了两则成语故事。', '有的人家喜欢种草、养花、种竹子，有的人家则喜欢用大盆养金鱼。', '北京的冬天，有风则寒，无风则暖。'], type: 'grammar' },
        { title: '为……所……', content: '固定结构，多用于书面语，此处"为"表示"被"的意思。', examples: ['认识他的人，没有人不为他认真的工作态度所感动。', '有了科学，大自然就可以更好地为人所用。', '院子不仅拉近了人与自然的关系，也对创造生活情趣起了很大作用，因而最为人们所喜爱。'], type: 'grammar' },
        { title: '起', content: '动词，"动词+起"表示连接、结合和固定。', examples: ['拉起手，我们就是好朋友。', '只要关闭起大门，四合院内便形成一个封闭式的小环境。', '对公司来说，最重要的是建立起一套行之有效的制度。'], type: 'grammar' },
        { title: '通常 — 常常', content: '都表示经常发生同样的动作行为。通常强调动作行为有规律，可以做定语；常常强调动作行为多次出现，是副词，不可以做定语。', examples: ['我通常/常常在学校外面那个超市买东西。', '有钱人家的，通常是由好几座四合院并列组成的。', '他成绩很好，常常受到表扬。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：广泛 具备 矛盾 日常 组合', items: [{ blank: '现在的手机都 _____ 很多功能，不再只是个打电话的工具。', answer: '具备' }, { blank: '刚开始学中文的时候，我学的主要是一些 _____ 用语。', answer: '日常' }, { blank: '今天雾很 _____ ，对面的建筑都看不清了。', answer: '浓' }, { blank: '这个问题需要进行 _____ 调查，然后才能做出决定。', answer: '广泛' }, { blank: '这本书是由三个部分 _____ 起来的。', answer: '组合' }, { blank: '老人家里有两个儿子，他们俩常常闹 _____', answer: '矛盾' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '手机已经成为人们生活中的重要 _____ 部分。', options: ['A.组成', 'B.组合'], answer: 'B' }, { question: '他的兴趣爱好非常 _____ ，跟谁都能聊到一块儿。', options: ['A.广大', 'B.广泛'], answer: 'B' }, { question: '他坚持锻炼，_____ 身体很好。', options: ['A.因而', 'B.反而'], answer: 'A' }, { question: '是那位工程师 _____ 我把机器安装在这儿。', options: ['A.令', 'B.让'], answer: 'B' }] }
    ]
},
// ============================================================
// L15
// ============================================================
{
    id: 'L15',
    title: '纸上谈兵',
    content: `两千七百多年前的战国末期，赵国名将赵奢有个儿子叫赵括，他从小读了不少兵书，跟别人谈论起军事来，没有人说得过他，就是父亲赵奢也难不住他。赵括因此很骄傲，自以为天下无敌，连父亲也不放在眼里。
但是赵奢心里明白，自己的儿子虽然对军事理论都很了解，但是没有实际作战的经验，想法很不符合实际。他曾经偷偷对妻子说："儿子的毛病是只会讲大道理，缺乏实际锻炼，不能当大将。如果让他当了大将，迟早会害了赵国。"
几年后，赵奢去世了。这一年正好秦国军队来打赵国，赵国派老将廉颇带20万大军迎战。廉颇根据敌强我弱的形势，命令士兵们坚守阵地，绝对不可主动出战。秦军多次挑战，骂他是胆小鬼，他还是不出兵。这个办法果然非常有效，成功地把秦军拦在了国门之外。渐渐地，秦军无法快速取得胜利，粮食也快没了，有些坚持不住了。
秦人深知廉颇善于用兵，如果想在短期内打败赵国，必须想办法叫赵国把廉颇调回去。于是，他们在赵国四处散布谣言，说秦军最怕赵括，别的人都不放在眼里。
这时，赵王正因廉颇闭门不战而生气呢，听到外面的那些谣言，果然上当了，他派赵括去换回廉颇。赵括的母亲再三阻止赵王任命儿子为大将，说他还没有独立带兵作战的资格。可是，糊涂的赵王哪里听得进去！
公元前260年，赵括带兵出战。一直盲目自信、轻视秦军的他完全改变了廉颇的作战方案，死搬兵书上的理论，主动进攻秦军，结果数十万赵军全部被杀，丢掉了宝贵的生命。
这就是成语"纸上谈兵"的故事。现在常用这个成语讽刺那些只会空谈理论的人，提醒大家做事一定要灵活，要注意理论联系实际。`,
    vocab: [
        { chinese: '纸上谈兵', pinyin: 'zhǐshàng tánbīng', english: 'to be an armchair strategist', pos: 'idiom' },
        { chinese: '军事', pinyin: 'jūnshì', english: 'military affairs', pos: 'noun' },
        { chinese: '敌(人)', pinyin: 'dí(rén)', english: 'enemy', pos: 'noun' },
        { chinese: '理论', pinyin: 'lǐlùn', english: 'theory', pos: 'noun' },
        { chinese: '作战', pinyin: 'zuòzhàn', english: 'to fight a battle', pos: 'verb' },
        { chinese: '毛病', pinyin: 'máobing', english: 'shortcoming', pos: 'noun' },
        { chinese: '道理', pinyin: 'dàolǐ', english: 'principle, theory', pos: 'noun' },
        { chinese: '迟早', pinyin: 'chízǎo', english: 'sooner or later', pos: 'adv' },
        { chinese: '军队', pinyin: 'jūnduì', english: 'army', pos: 'noun' },
        { chinese: '派', pinyin: 'pài', english: 'to send, to assign', pos: 'verb' },
        { chinese: '弱', pinyin: 'ruò', english: 'weak', pos: 'adj' },
        { chinese: '形势', pinyin: 'xíngshì', english: 'situation', pos: 'noun' },
        { chinese: '命令', pinyin: 'mìnglìng', english: 'to command; order', pos: 'verb/noun' },
        { chinese: '守', pinyin: 'shǒu', english: 'to guard', pos: 'verb' },
        { chinese: '阵地', pinyin: 'zhèndì', english: 'position, front', pos: 'noun' },
        { chinese: '绝对', pinyin: 'juéduì', english: 'absolute; absolutely', pos: 'adj/adv' },
        { chinese: '主动', pinyin: 'zhǔdòng', english: 'on one\'s own initiative', pos: 'adj' },
        { chinese: '挑战', pinyin: 'tiǎozhàn', english: 'to challenge', pos: 'verb/noun' },
        { chinese: '骂', pinyin: 'mà', english: 'to curse', pos: 'verb' },
        { chinese: '胆小鬼', pinyin: 'dǎnxiǎoguǐ', english: 'coward', pos: 'noun' },
        { chinese: '胜利', pinyin: 'shènglì', english: 'to win a victory', pos: 'verb' },
        { chinese: '调(动)', pinyin: 'diào(dòng)', english: 'to transfer', pos: 'verb' },
        { chinese: '散布', pinyin: 'sànbù', english: 'to spread', pos: 'verb' },
        { chinese: '谣言', pinyin: 'yáoyán', english: 'rumor', pos: 'noun' },
        { chinese: '上当', pinyin: 'shàngdàng', english: 'to be taken in', pos: 'verb' },
        { chinese: '再三', pinyin: 'zàisān', english: 'again and again', pos: 'adv' },
        { chinese: '阻止', pinyin: 'zǔzhǐ', english: 'to stop', pos: 'verb' },
        { chinese: '任命', pinyin: 'rènmìng', english: 'to appoint', pos: 'verb' },
        { chinese: '独立', pinyin: 'dúlì', english: 'to be on one\'s own', pos: 'verb' },
        { chinese: '资格', pinyin: 'zīgé', english: 'qualification', pos: 'noun' },
        { chinese: '糊涂', pinyin: 'hútú', english: 'muddleheaded', pos: 'adj' },
        { chinese: '公元', pinyin: 'gōngyuán', english: 'Christian era', pos: 'noun' },
        { chinese: '盲目', pinyin: 'mángmù', english: 'blind', pos: 'adj' },
        { chinese: '轻视', pinyin: 'qīngshì', english: 'to look down upon', pos: 'verb' },
        { chinese: '方案', pinyin: 'fāngàn', english: 'plan', pos: 'noun' },
        { chinese: '进攻', pinyin: 'jìngōng', english: 'to attack', pos: 'verb' },
        { chinese: '宝贵', pinyin: 'bǎoguì', english: 'precious', pos: 'adj' },
        { chinese: '讽刺', pinyin: 'fěngcì', english: 'to satirize', pos: 'verb' },
        { chinese: '灵活', pinyin: 'línghuó', english: 'flexible', pos: 'adj' },
    ],
    notes: [
        { title: '过', content: '趋向动词，读guò，常用格式为"动词+得/不+过"，做补语，表示胜过的意思。', examples: ['跟别人谈论起军事来，没有人说得过他。', '年轻人记忆力好，这一点我比不过你们。', '我们的原材料贵，人工费用高，产品在价格上肯定竞争不过他们。'], type: 'grammar' },
        { title: '迟早', content: '副词，后边常跟动词，表示某种动作或事情早晚会发生。', examples: ['如果让他当了大将，迟早会害了赵国。', '随着网络技术的发展，这些问题迟早都会得到解决。', '如果不重视技术研究和产品开发，我们迟早会被别人挤出市场。'], type: 'grammar' },
        { title: '再三', content: '副词，意思是"一次又一次"。后边常跟动词，有时还可用在不带宾语的动词后面。', examples: ['赵括的母亲再三阻止赵王任命儿子为大将。', '我最近这段时间特别忙，实在没时间参加小王的活动，可他再三邀请。', '朋友请他做公司的总经理，他考虑再三，最后还是客气地拒绝了。'], type: 'grammar' },
        { title: '胜利 — 成功', content: '都是动词，都表示达到预想的目的。胜利表示工作等达到预想的目的时一般做状语，还有在战争或比赛中打败对方的意思；成功不仅用于工作、事业方面，还可用于其他方面，是形容词，有让人满意的意思，可做补语。', examples: ['北京胜利/成功地举办了2008年夏季奥运会。', '经过一年多的努力，我们胜利地完成了调查工作。', '经过艰苦的努力，实验终于成功了。', '这部电视剧拍得很成功。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：宝贵 阻止 善于 独立 挑战 糊涂', items: [{ blank: '我见朋友的小孩怎么也打不开房门，就想帮他，却被朋友 _____ 了。', answer: '阻止' }, { blank: '任何经验都是 _____ 的，但并不是任何时候都是有效的。', answer: '宝贵' }, { blank: '社会上的成功人士，有不少都 _____ 记住别人的名字。', answer: '善于' }, { blank: '你这脑子可真 _____ ，银行卡的密码怎么能忘了呢？', answer: '糊涂' }, { blank: '跳伞运动以自身的惊险和 _____ 性，被世人称为"勇敢者的运动"。', answer: '挑战' }, { blank: '家长应尽量创造一个能让孩子 _____ 生活和学习的环境。', answer: '独立' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '我 _____ 以为这一生我只能做一个普普通通的工人了。', options: ['A.曾经', 'B.已经'], answer: 'A' }, { question: '师傅，最近我这车出了点儿 _____ ，空调总是不太凉。', options: ['A.缺点', 'B.毛病'], answer: 'B' }, { question: '父母给我讲了许多做人的 _____ ，对我的影响很大。', options: ['A.理论', 'B.道理'], answer: 'B' }, { question: '我相信这样的安排他是 _____ 不会同意的。', options: ['A.绝对', 'B.完全'], answer: 'A' }] }
    ]
},
// ============================================================
// L16
// ============================================================
{
    id: 'L16',
    title: '体重与节食',
    content: `据报道，医学专家进行了一项新研究，研究发现：由于人们在一周内的营养摄入和饮食模式会影响到他们的体重变化，因此节食者的体重会在一周内上下波动。
总共有80名年龄在25-62岁之间的成年人参与了这项研究。研究人员根据他们的相对体重变化将其分为三种类型：体重减轻者、体重增加者和体重保持者。这些成年人在每天起床之后、早餐之前称一下自己的体重，为了保证可靠性，只有那些至少连续7天以上称过体重的人才会被纳入分析。对这些志愿者的跟踪调查时间最短为15天，最长为330天。
研究成果显示：这些人的体重变化表现出清晰的模式，即周末之后体重升高，在工作日体重减轻（周五达到最低点）。研究人员还意外地发现，体重减轻者和体重增加者在体重波动模式上存在着明显不同。体重减轻者会表现出较强的补偿模式，即在周末之后体重立即下降，这一下降趋势直至周五结束；而体重增加者每天的体重都会存在差异，他们在工作日的体重并无明显减轻。
这项联合多所医学院校所做的研究发现，除了个别人以外，多数人体重的增加会从周六开始，而体重减轻则会从周二开始，特别是对于那些体重减轻者和体重保持者来说更是如此。它表明人们的体重变化在一周内会显示出一种明显的规律，工作日和周末体重的临时变化应该被视为正常现象，而非真正的体重增加，这是由于人们在周末会有更多的时间外出就餐。周末对饮食稍微有些放纵影响不大，但为了能成功减轻体重，想要变苗条的节食者应注意到这种变化规律，周末之后不要再找任何吃美食的借口，应及时采取措施阻止这一上升趋势。`,
    vocab: [
        { chinese: '节食', pinyin: 'jiéshí', english: 'to go on a diet', pos: 'verb' },
        { chinese: '报道', pinyin: 'bàodào', english: 'to report; report', pos: 'verb/noun' },
        { chinese: '营养', pinyin: 'yíngyǎng', english: 'nutrition', pos: 'noun' },
        { chinese: '摄入', pinyin: 'shèrù', english: 'to take in', pos: 'verb' },
        { chinese: '模式', pinyin: 'móshì', english: 'model, pattern', pos: 'noun' },
        { chinese: '波动', pinyin: 'bōdòng', english: 'to rise and fall', pos: 'verb' },
        { chinese: '总共', pinyin: 'zǒnggòng', english: 'altogether', pos: 'adv' },
        { chinese: '参与', pinyin: 'cānyù', english: 'to take part in', pos: 'verb' },
        { chinese: '人员', pinyin: 'rényuán', english: 'personnel', pos: 'noun' },
        { chinese: '相对', pinyin: 'xiāngduì', english: 'relative', pos: 'adj' },
        { chinese: '类型', pinyin: 'lèixíng', english: 'type, category', pos: 'noun' },
        { chinese: '称', pinyin: 'chēng', english: 'to weigh', pos: 'verb' },
        { chinese: '可靠', pinyin: 'kěkào', english: 'reliable', pos: 'adj' },
        { chinese: '纳入', pinyin: 'nàrù', english: 'to include', pos: 'verb' },
        { chinese: '分析', pinyin: 'fēnxī', english: 'to analyze', pos: 'verb' },
        { chinese: '志愿者', pinyin: 'zhìyuànzhě', english: 'volunteer', pos: 'noun' },
        { chinese: '跟踪', pinyin: 'gēnzōng', english: 'to follow', pos: 'verb' },
        { chinese: '成果', pinyin: 'chéngguǒ', english: 'result, achievement', pos: 'noun' },
        { chinese: '清晰', pinyin: 'qīngxī', english: 'clear, distinct', pos: 'adj' },
        { chinese: '即', pinyin: 'jí', english: 'to be; namely', pos: 'verb/adv' },
        { chinese: '升', pinyin: 'shēng', english: 'to rise', pos: 'verb' },
        { chinese: '达到', pinyin: 'dádào', english: 'to reach', pos: 'verb' },
        { chinese: '意外', pinyin: 'yìwài', english: 'unexpected', pos: 'adj/noun' },
        { chinese: '存在', pinyin: 'cúnzài', english: 'to exist', pos: 'verb' },
        { chinese: '明显', pinyin: 'míngxiǎn', english: 'obvious', pos: 'adj' },
        { chinese: '补偿', pinyin: 'bǔcháng', english: 'to compensate', pos: 'verb' },
        { chinese: '立即', pinyin: 'lìjí', english: 'immediately', pos: 'adv' },
        { chinese: '趋势', pinyin: 'qūshì', english: 'trend', pos: 'noun' },
        { chinese: '差异', pinyin: 'chāyì', english: 'difference', pos: 'noun' },
        { chinese: '联合', pinyin: 'liánhé', english: 'to unite; joint', pos: 'verb/adj' },
        { chinese: '个别', pinyin: 'gèbié', english: 'one or two; exceptional', pos: 'adv/adj' },
        { chinese: '表明', pinyin: 'biǎomíng', english: 'to indicate', pos: 'verb' },
        { chinese: '临时', pinyin: 'línshí', english: 'for a short time; temporary', pos: 'adv/adj' },
        { chinese: '现象', pinyin: 'xiànxiàng', english: 'phenomenon', pos: 'noun' },
        { chinese: '非', pinyin: 'fēi', english: 'to be not', pos: 'verb' },
        { chinese: '就餐', pinyin: 'jiùcān', english: 'to have a meal', pos: 'verb' },
        { chinese: '放纵', pinyin: 'fàngzòng', english: 'to indulge', pos: 'verb' },
        { chinese: '苗条', pinyin: 'miáotiáo', english: 'slim', pos: 'adj' },
        { chinese: '借口', pinyin: 'jièkǒu', english: 'excuse', pos: 'noun/verb' },
        { chinese: '采取', pinyin: 'cǎiqǔ', english: 'to take, to adopt', pos: 'verb' },
        { chinese: '措施', pinyin: 'cuòshī', english: 'measure', pos: 'noun' },
    ],
    notes: [
        { title: '即', content: '动词，书面语，意思是"就是"。也可做副词，意思是"就""便"。', examples: ['"旦"是象形字，即太阳从地平线上升起。', '这些人的体重变化表现出清晰的模式，即周末之后体重升高。', '不懂即问是他最大的优点。', '在办公这件事上，两人早都有打算，这次的机会让他俩一拍即合。'], type: 'grammar' },
        { title: '个别', content: '形容词，意思是"单个、各个"。还表示极少数、少有。', examples: ['他经常采取个别谈话的方式了解情况和解决问题。', '教练针对他的技术特点进行了个别训练。', '除了个别人以外，多数人体重的增加会从周六开始。', '天气预报说今晚有小到中雨，个别地区可能有大雨。'], type: 'grammar' },
        { title: '非', content: '前缀，用在名词性成分前，表示不属于这一范围。也可做动词，意思是"不是"。做副词时表示主观上故意坚持、偏要做某事。', examples: ['在非语言的交流中，眼睛起着重要的作用。', '成功有时候并非想象中那么难。', '他非要离婚，我们谁拦也拦不住。', '补办学生证的事非你本人去不可。'], type: 'grammar' },
        { title: '临时 — 暂时', content: '都有"短时间内"的意思。临时表示"临到事情发生的时候"，还可做属性词表示短期的、非正式的；暂时表示不确指的较近的一段时间。', examples: ['没找到满意的房子前，我临时/暂时借住在朋友家里。', '早到了30分钟，所以我临时决定去旁边的书店看看。', '这套房子我很喜欢，暂时还不打算卖掉。', '麻烦你春节后帮刘方的女儿找份临时工作。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：总共 借口 达到 采取 可靠 参与', items: [{ blank: '教师要让学生主动 _____ 班集体管理，锻炼他们的能力。', answer: '参与' }, { blank: '许多人喜爱喝茶，几乎 _____ 不可一日无茶的程度。', answer: '达到' }, { blank: '听声音判断水瓶是否保温的方法并不 _____', answer: '可靠' }, { blank: '您好，您 _____ 消费了747元。您刷卡还是付现金？', answer: '总共' }, { blank: '他 _____ 家里有事，提前离开了会场。', answer: '借口' }, { blank: '我们虽然还不能准确预报地震，但可以 _____ 有效措施，最大限度地保护我们的财产。', answer: '采取' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '研究发现，父亲对教育子女的 _____ 程度越高，孩子就越聪明。', options: ['A.参与', 'B.参加'], answer: 'A' }, { question: '调查结果显示，市民对电子阅读的兴趣 _____ 提高了。', options: ['A.明显', 'B.清楚'], answer: 'A' }, { question: '我本来想完成这个计划以后再去美国，现在那边有更重要的事，不得不提前去。', options: ['A.成果', 'B.结果'], answer: 'B' }, { question: '关于空气质量问题，现在报纸、网络上相关的 _____ 特别多，大家讨论得也很热闹。', options: ['A.报道', 'B.报名'], answer: 'A' }] }
    ]
},
// ============================================================
// L17
// ============================================================
{
    id: 'L17',
    title: '在最美好的时刻离开',
    content: `我奶奶说过："人们应该在最美好的时候离开。"因为这个认知而获得诺贝尔奖的，不是我奶奶，而是心理学家丹尼尔·卡内曼。他将这一现象命名为"峰终定律"：我们对事物的记忆仅在高峰和结尾，而事情的经过对记忆几乎没有影响。高峰之后，终点出现得越迅速，这件事留给我们的印象就越深刻。
大部分人不理解这一定律。比如说为了一场戏剧演出，我们会投入很多时间，准备服装、化妆、道具、舞台美术，以创造良好的效果，争取给观众留下一个好的印象，却常常忽视结束退场时的准备。演出开始时人们认为很有魅力，但是糟糕的结局会给人留下难以忘记的坏印象。
有一次，我去参加一个婚礼，前三个小时感觉都很好，只在最后一个小时感到无聊。三个小时快乐减一个小时无聊等于两个小时快乐，也就是说，我愉快地度过了两个小时。但是，我的记忆并不是这样计算的。如果我参加另外一次活动，只在那里待一个小时，早早地告别，我却享受了满满60分钟的快乐。与第一次相比，第二次的聚会留给我的印象更为美好。
看电影也是如此。一部电影，开始虽然剧情平平常常，如果最后半个小时能使我们感动，我们依然会向别人推荐它。相反，如果在前半个小时就把剧情的创造力表现得淋漓尽致，结尾却非常普通，那么，观众对这部电影的评价就肯定不好，甚至会说这是一部"烂片"。
作为电视节目主持人，我在工作中常常会运用"峰终定律"。例如，做节目时，与开幕式相比，我们宁可把更多的精力集中在闭幕式上，这样可以加强观众对节目的印象。虽然很多人并不了解"峰终定律"，但是，他们能从经验中体会这种做法的重要性。`,
    vocab: [
        { chinese: '事物', pinyin: 'shìwù', english: 'thing, object', pos: 'noun' },
        { chinese: '高峰', pinyin: 'gāofēng', english: 'peak, summit', pos: 'noun' },
        { chinese: '终点', pinyin: 'zhōngdiǎn', english: 'end, destination', pos: 'noun' },
        { chinese: '迅速', pinyin: 'xùnsù', english: 'quick, rapid', pos: 'adj' },
        { chinese: '深刻', pinyin: 'shēnkè', english: 'deep, profound', pos: 'adj' },
        { chinese: '戏剧', pinyin: 'xìjù', english: 'drama, play', pos: 'noun' },
        { chinese: '投入', pinyin: 'tóurù', english: 'to put into; devoted', pos: 'verb/noun/adj' },
        { chinese: '服装', pinyin: 'fúzhuāng', english: 'clothing', pos: 'noun' },
        { chinese: '化妆', pinyin: 'huàzhuāng', english: 'to put on make-up', pos: 'verb' },
        { chinese: '道具', pinyin: 'dàojù', english: 'stage property', pos: 'noun' },
        { chinese: '美术', pinyin: 'měishù', english: 'fine art', pos: 'noun' },
        { chinese: '以', pinyin: 'yǐ', english: 'in order to', pos: 'conj' },
        { chinese: '良好', pinyin: 'liánghǎo', english: 'good, fine', pos: 'adj' },
        { chinese: '争取', pinyin: 'zhēngqǔ', english: 'to strive for', pos: 'verb' },
        { chinese: '忽视', pinyin: 'hūshì', english: 'to ignore', pos: 'verb' },
        { chinese: '魅力', pinyin: 'mèilì', english: 'charm', pos: 'noun' },
        { chinese: '糟糕', pinyin: 'zāogāo', english: 'bad, awful', pos: 'adj' },
        { chinese: '婚礼', pinyin: 'hūnlǐ', english: 'wedding', pos: 'noun' },
        { chinese: '等于', pinyin: 'děngyú', english: 'to be equal to', pos: 'verb' },
        { chinese: '度过', pinyin: 'dùguò', english: 'to pass, to spend', pos: 'verb' },
        { chinese: '告别', pinyin: 'gàobié', english: 'to say goodbye', pos: 'verb' },
        { chinese: '平常', pinyin: 'píngcháng', english: 'common, ordinary', pos: 'adj/noun' },
        { chinese: '依然', pinyin: 'yīrán', english: 'still', pos: 'adv' },
        { chinese: '推荐', pinyin: 'tuījiàn', english: 'to recommend', pos: 'verb' },
        { chinese: '淋漓尽致', pinyin: 'línlí jìnzhì', english: 'fully, thoroughly', pos: 'idiom' },
        { chinese: '评价', pinyin: 'píngjià', english: 'to evaluate; evaluation', pos: 'verb/noun' },
        { chinese: '烂', pinyin: 'làn', english: 'bad, lame', pos: 'adj' },
        { chinese: '主持', pinyin: 'zhǔchí', english: 'to host', pos: 'verb/noun' },
        { chinese: '运用', pinyin: 'yùnyòng', english: 'to apply', pos: 'verb' },
        { chinese: '开幕式', pinyin: 'kāimùshì', english: 'opening ceremony', pos: 'noun' },
        { chinese: '宁可', pinyin: 'nìngkě', english: 'would rather', pos: 'adv' },
        { chinese: '集中', pinyin: 'jízhōng', english: 'to concentrate', pos: 'verb/adj' },
        { chinese: '体会', pinyin: 'tǐhuì', english: 'to learn from experience', pos: 'verb/noun' },
    ],
    notes: [
        { title: '以', content: '介词，常用于书面语，意思是"用、拿、凭借"。也可做连词，常用于书面语，表示目的。', examples: ['同年4月，(微信)以英文名WeChat正式进入国际市场。', '学生分为甲乙两队，以足球为比赛工具向篮内投。', '虽然我们已经老了，但还要坚持学习，以适应社会的发展。', '比如说为了一场戏剧演出，我们会投入很多时间，以创造良好的效果。'], type: 'grammar' },
        { title: '平常', content: '形容词，表示普通的，没什么特别的。也可做名词，意思是"平时"。', examples: ['对小王来说，今天是一个不平常的日子。', '一部电影，开始虽然剧情平平常常，如果最后半个小时能使我们感动，我们依然会向别人推荐它。', '他平常总是来得很早，今天却迟到了。'], type: 'grammar' },
        { title: '宁可', content: '副词，表示经过比较以后，选择相对有利的一方。', examples: ['作为母亲，她宁可自己累一点儿，也不想委屈了孩子。', '为什么大家宁可挤成一团，也不去没人的那边？', '做节目时，与开幕式相比，我们宁可把更多的精力集中在闭幕式上。'], type: 'grammar' },
        { title: '忽视 — 轻视', content: '都表示不注意、不重视。忽视强调没有考虑到，态度上可能是无意的；轻视强调看不起，态度上一般是有意的或有选择性的。', examples: ['他只注重理论，忽视/轻视实践，所以失败了。', '他忙得忽视了去医院看病。', '你可别轻视他，他看起来很平常，其实很能干。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：度过 集中 体会 推荐 运用 争取', items: [{ blank: '我刚开始学滑雪的时候，最大的 _____ 就是要放松，越紧张越容易摔倒。', answer: '体会' }, { blank: '学知识不能死记硬背，要懂得灵活地 _____', answer: '运用' }, { blank: '你复习时要 _____ 注意力，效果才会好。', answer: '集中' }, { blank: '一些现代营养学专家常常向大家 _____ "餐餐有蔬菜，每天有水果"。', answer: '推荐' }, { blank: '我在外公外婆身边 _____ 了美好的童年。', answer: '度过' }, { blank: '机会要靠自己去 _____', answer: '争取' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '大家要迅速地熟悉新产品，_____ 更好地向顾客推广。', options: ['A.用', 'B.以'], answer: 'B' }, { question: '这次旅行给我留下了 _____ 的印象。', options: ['A.深', 'B.深刻'], answer: 'B' }, { question: '这部电影很 _____ ，我觉得没必要去看。', options: ['A.平常', 'B.平时'], answer: 'A' }, { question: '他被 _____ 为本校今年的十大"优秀毕业生"之一。', options: ['A.评价', 'B.评'], answer: 'B' }] }
    ]
},
// ============================================================
// L18
// ============================================================
{
    id: 'L18',
    title: '抽象艺术美不美',
    content: `对有些人来说，抽象艺术没有古典艺术那么容易欣赏，画布上那些不规则的色块、线条，实在看不出有什么意义。抽象派画家的作品中经常见到好像随便洒上颜料而形成的画作，在有人看来极其神秘甚至丑陋，有人却从中感受到对自由、对生命的赞美。
研究者设计了一个有趣的实验。志愿者的任务很简单，每个人会看到两两一组出现的一些图画，每组中一幅出自著名抽象艺术家之手，另一幅是业余爱好者、婴儿、黑猩猩或者大象的涂鸦。志愿者必须判断每一组画作中自己更喜欢哪一幅。
其中三分之一的画作作者没有签名，而其余的则标明了身份。令人头疼的是，一些签名被故意弄错了，志愿者无法确认作者到底是谁，所以有可能志愿者认为自己看到的是黑猩猩的随手涂鸦，实际则是著名抽象艺术家的大作。
也许有人认为，在这种情况下根本不可能分辨出来。然而在每一次测试中，志愿者普遍更喜欢的作品都是由人类艺术家挥笔完成的。由此可见，志愿者能够从画作中感知艺术家的用心，哪怕他们不能够解释原因。
另一个实验是这样，志愿者同时欣赏原作和画面元素被调整后的画作，包括静物画和抽象画。结果，几乎每个人都更喜欢原作。研究者发现，当看到画上物体位置变化后，大脑中有关含意和解释的区域活跃性下降了。这表明，我们的大脑注意到了原作的布局，并且可以感知其背后的用意，即使我们还没有清楚地感受到这个事实。至少目前可以这么说，没有证据表明黑猩猩或儿童可以这样做。
我们的大脑究竟如何感知抽象艺术，是一个有趣的话题。每个人对抽象艺术可以有不同的解读，这既是挑战，也是自由。`,
    vocab: [
        { chinese: '抽象', pinyin: 'chōuxiàng', english: 'abstract', pos: 'adj/verb' },
        { chinese: '古典', pinyin: 'gǔdiǎn', english: 'classical', pos: 'adj' },
        { chinese: '欣赏', pinyin: 'xīnshǎng', english: 'to enjoy, to admire', pos: 'verb' },
        { chinese: '布', pinyin: 'bù', english: 'cloth', pos: 'noun' },
        { chinese: '规则', pinyin: 'guīzé', english: 'regular; rule', pos: 'adj/noun' },
        { chinese: '派', pinyin: 'pài', english: 'school, group of people', pos: 'noun' },
        { chinese: '作品', pinyin: 'zuòpǐn', english: 'work of art or literature', pos: 'noun' },
        { chinese: '洒', pinyin: 'sǎ', english: 'to sprinkle', pos: 'verb' },
        { chinese: '极其', pinyin: 'jíqí', english: 'extremely', pos: 'adv' },
        { chinese: '神秘', pinyin: 'shénmì', english: 'mysterious', pos: 'adj' },
        { chinese: '丑(陋)', pinyin: 'chǒu(lòu)', english: 'ugly', pos: 'adj' },
        { chinese: '自由', pinyin: 'zìyóu', english: 'freedom; free', pos: 'noun/adj' },
        { chinese: '设计', pinyin: 'shèjì', english: 'to design; design', pos: 'verb/noun' },
        { chinese: '组', pinyin: 'zǔ', english: 'group, team', pos: 'noun/measure' },
        { chinese: '幅', pinyin: 'fú', english: 'measure word for paintings', pos: 'measure' },
        { chinese: '出自', pinyin: 'chūzì', english: 'to come from', pos: 'verb' },
        { chinese: '业余', pinyin: 'yèyú', english: 'amateur', pos: 'adj' },
        { chinese: '婴儿', pinyin: 'yīngér', english: 'infant', pos: 'noun' },
        { chinese: '猩猩', pinyin: 'xīngxīng', english: 'gorilla', pos: 'noun' },
        { chinese: '涂鸦', pinyin: 'túyā', english: 'to scrawl', pos: 'verb' },
        { chinese: '签', pinyin: 'qiān', english: 'to sign', pos: 'verb' },
        { chinese: '其余', pinyin: 'qíyú', english: 'the rest', pos: 'pron' },
        { chinese: '身份', pinyin: 'shēnfèn', english: 'identity', pos: 'noun' },
        { chinese: '确认', pinyin: 'quèrèn', english: 'to confirm', pos: 'verb' },
        { chinese: '随手', pinyin: 'suíshǒu', english: 'randomly', pos: 'adv' },
        { chinese: '分辨', pinyin: 'fēnbiàn', english: 'to distinguish', pos: 'verb' },
        { chinese: '挥', pinyin: 'huī', english: 'to wave', pos: 'verb' },
        { chinese: '可见', pinyin: 'kějiàn', english: 'it can be seen that', pos: 'conj' },
        { chinese: '哪怕', pinyin: 'nǎpà', english: 'even if', pos: 'conj' },
        { chinese: '元素', pinyin: 'yuánsù', english: 'element', pos: 'noun' },
        { chinese: '调整', pinyin: 'tiáozhěng', english: 'to adjust', pos: 'verb/noun' },
        { chinese: '位置', pinyin: 'wèizhì', english: 'position', pos: 'noun' },
        { chinese: '含意', pinyin: 'hányì', english: 'implied meaning', pos: 'noun' },
        { chinese: '区域', pinyin: 'qūyù', english: 'region', pos: 'noun' },
        { chinese: '活跃', pinyin: 'huóyuè', english: 'active; to activate', pos: 'adj/verb' },
        { chinese: '布局', pinyin: 'bùjú', english: 'composition', pos: 'noun' },
        { chinese: '事实', pinyin: 'shìshí', english: 'fact', pos: 'noun' },
        { chinese: '目前', pinyin: 'mùqián', english: 'now, present', pos: 'noun' },
        { chinese: '证据', pinyin: 'zhèngjù', english: 'proof', pos: 'noun' },
        { chinese: '话题', pinyin: 'huàtí', english: 'topic', pos: 'noun' },
    ],
    notes: [
        { title: '极其', content: '副词，意思是"非常"，多用于书面语，只能修饰双音节或多音节形容词。', examples: ['在中国，餐桌上放一把刀是极其少见的现象。', '每天说"太糟糕了""太讨厌了"的人，运气也显得极其糟糕。', '抽象派画家的作品中经常见到好像随便洒上颜料而形成的画作，在有人看来极其神秘甚至丑陋。'], type: 'grammar' },
        { title: '其余', content: '代词，表示剩下的、另外的部分。', examples: ['怎么只有你们两个人？其余的同学呢？', '只有一个房间亮着灯，其余窗户都是黑的。', '其中三分之一的画作作者没有签名，而其余的则标明了身份。'], type: 'grammar' },
        { title: '可见', content: '连词，常用格式为"……，(由此)可见……"表示可以根据上文所说的情况做出判断。', examples: ['他已经住院好几天了，一直诊断不出是什么问题，可见情况不太好。', '汉语中有个成语叫"自知之明"，把"自知"称为"明"，可见"自知"是一种智慧。', '由此可见，志愿者能够从画作中感知艺术家的用心。'], type: 'grammar' },
        { title: '目前 — 现在', content: '都是时间名词，指说话的这个时候。目前一般侧重指从之前到现在为止的某段时间；现在可以侧重指某个时间段，也可以指某个时间点，还可强调与以前的对比，可与具体时间词连用。', examples: ['至少目前/现在可以这么说，没有证据表明黑猩猩或儿童可以这样做。', '到目前为止，事情还没有变化。', '我现在就去。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：幅 规则 活跃 调整 业余 证据', items: [{ blank: '书房的墙上挂着一 _____ 静物画。', answer: '幅' }, { blank: '因为销售情况不太好，我们正准备 _____ 产品价格。', answer: '调整' }, { blank: '这块布上只有一些不 _____ 的色块，我看不出来画的是什么。', answer: '规则' }, { blank: '我们只是一支 _____ 的乐队，不够专业水平。', answer: '业余' }, { blank: '每次晚会他都是主持人，要靠他来 _____ 气氛。', answer: '活跃' }, { blank: '如果没有可靠的 _____ ，你就不能这么说。', answer: '证据' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '我认为你们其实忽略了一个十分重要的 _____', options: ['A.事实', 'B.实际'], answer: 'A' }, { question: '他决定 _____ 大学毕业后去西藏工作。', options: ['A.目前', 'B.现在'], answer: 'B' }] }
    ]
},

// End of Part 3. Continue to Part 4 for Lessons 19-36.
{
    id: 'L21',
    title: '汉字叔叔：一个美国人的汉字情缘',
    content: `1972年，22岁的理查德·希尔斯爱上了中文，但是他感觉汉字很复杂，汉字的一笔一画没有任何逻辑，只能死记硬背。一个偶然的机会，他发现如果了解汉字的来源和演变过程，再学习它就变得轻松、容易。但是他遗憾地发现，几乎没有一本英文书能充分解释汉字的字源。
1994年，理查德得了心脏病，当时医生说他的剩下的时间可能不多了。那时，他开始思考自己的人生，"我该怎么办？我该做什么？""如果只能活24小时，我会打电话和朋友们说再见；如果我还能活一年，我要抓紧时间尽快把《说文解字》电脑化。"就这样，一部部古汉字经典进入他的资料库，仅仅复印、整理和把这些资料输入电脑就用了8年。2002年元旦，战胜疾病的他决定把自己创办的网站公开，让更多喜欢中文的人在学习汉字时，不再像他最初那样学得那么痛苦。
打开汉字叔叔克服种种困难、花光全部积蓄创办的网站，可以看到他收集整理的近10万个汉字，包含了它们演变的全部字形，当然也包括繁体字形和简体字形，还有普通话和部分方言读音、英文释义等内容，被网友称赞为"有图有真相"。
更让人佩服的是，汉字叔叔将网站上的内容全部开放给网友免费下载。
现在，有很多单位向理查德发出了工作邀请，而理查德选择了去北京师范大学教书，因为那里也有人在做汉字识别查询的研究。在北师大，他除了教物理，还有充分的时间继续研究他的汉字，完善他的网站。
在中国，60多岁已经是退休的年纪了。但汉字叔叔每天的日程却安排得很满。他说："我不会退休，我还要继续追求我的梦想，我要'活到老，学到老'。"`,
    vocab: [
        { chinese: '情缘', pinyin: 'qíngyuán', english: 'predestined love, sentimental bond', pos: 'noun' },
        { chinese: '逻辑', pinyin: 'luóji', english: 'logic', pos: 'noun' },
        { chinese: '硬', pinyin: 'yìng', english: 'rigidly, mechanically', pos: 'adv' },
        { chinese: '死记硬背', pinyin: 'sǐjì-yìngbèi', english: 'to memorize mechanically without understanding', pos: 'idiom' },
        { chinese: '偶然', pinyin: 'ǒurán', english: 'accidental; by chance', pos: 'adj/adv' },
        { chinese: '演变', pinyin: 'yǎnbiàn', english: 'to change, to evolve', pos: 'verb' },
        { chinese: '遗憾', pinyin: 'yíhàn', english: 'regretful; deep regret', pos: 'adj/n' },
        { chinese: '心脏', pinyin: 'xīnzàng', english: 'heart', pos: 'noun' },
        { chinese: '思考', pinyin: 'sīkǎo', english: 'to think deeply, to ponder', pos: 'verb' },
        { chinese: '抓紧', pinyin: 'zhuā jǐn', english: 'to firmly grasp', pos: 'verb' },
        { chinese: '尽快', pinyin: 'jǐnkuài', english: 'as soon as possible', pos: 'adv' },
        { chinese: '经典', pinyin: 'jīngdiǎn', english: 'classics; classical', pos: 'n/adj' },
        { chinese: '库', pinyin: 'kù', english: 'storehouse, bank', pos: 'noun' },
        { chinese: '输入', pinyin: 'shūrù', english: 'to input', pos: 'verb' },
        { chinese: '元旦', pinyin: 'yuándàn', english: 'New Year\'s Day', pos: 'noun' },
        { chinese: '疾病', pinyin: 'jíbìng', english: 'disease, illness', pos: 'noun' },
        { chinese: '创办', pinyin: 'chuàngbàn', english: 'to establish, to set up', pos: 'verb' },
        { chinese: '公开', pinyin: 'gōngkāi', english: 'to make known to the public; open', pos: 'v/adj' },
        { chinese: '最初', pinyin: 'zuìchū', english: 'first, earliest', pos: 'noun' },
        { chinese: '痛苦', pinyin: 'tòngkǔ', english: 'painful, suffering', pos: 'adj' },
        { chinese: '微博', pinyin: 'wēibó', english: 'microblog', pos: 'noun' },
        { chinese: '称呼', pinyin: 'chēnghu', english: 'to call, to address; form of address', pos: 'v/n' },
        { chinese: '克服', pinyin: 'kèfú', english: 'to overcome, to conquer', pos: 'verb' },
        { chinese: '收集', pinyin: 'shōují', english: 'to collect, to gather', pos: 'verb' },
        { chinese: '包含', pinyin: 'bāohán', english: 'to contain, to include', pos: 'verb' },
        { chinese: '繁体(字)', pinyin: 'fántǐ(zì)', english: 'complex form, traditional Chinese characters', pos: 'noun' },
        { chinese: '简体(字)', pinyin: 'jiǎntǐ(zì)', english: 'simplified form, simplified Chinese characters', pos: 'noun' },
        { chinese: '方言', pinyin: 'fāngyán', english: 'dialect', pos: 'noun' },
        { chinese: '称赞', pinyin: 'chēngzàn', english: 'to praise, to commend', pos: 'verb' },
        { chinese: '真相', pinyin: 'zhēnxiàng', english: 'truth, fact', pos: 'noun' },
        { chinese: '佩服', pinyin: 'pèifú', english: 'to admire', pos: 'verb' },
        { chinese: '开放', pinyin: 'kāifàng', english: 'to open to the public', pos: 'verb' },
        { chinese: '下载', pinyin: 'xiàzài', english: 'to download', pos: 'verb' },
        { chinese: '单位', pinyin: 'dānwèi', english: 'company, employer', pos: 'noun' },
        { chinese: '识别', pinyin: 'shíbié', english: 'to recognize, to identify', pos: 'verb' },
        { chinese: '查询', pinyin: 'cháxún', english: 'to search, to retrieve', pos: 'verb' },
        { chinese: '物理', pinyin: 'wùlǐ', english: 'physics', pos: 'noun' },
        { chinese: '完善', pinyin: 'wánshàn', english: 'to make perfect, to improve; perfect', pos: 'v/adj' },
        { chinese: '退休', pinyin: 'tuìxiū', english: 'to retire', pos: 'verb' },
        { chinese: '日程', pinyin: 'rìchéng', english: 'schedule', pos: 'noun' },
        { chinese: '追求', pinyin: 'zhuīqiú', english: 'to pursue, to go after', pos: 'verb' },
        { chinese: '梦想', pinyin: 'mèngxiǎng', english: 'dream; to dream', pos: 'n/v' },
    ],
    notes: [
        { title: '硬', content: '"硬",副词,表示坚决或固执地(做某事)。还表示能力不够却仍然尽力(做某事)。', examples: ['在中国历史故事"指鹿为马"中,赵高把鹿硬说成马。', '……但是他感觉汉字很复杂,汉字的一笔一画没有任何逻辑,只能死记硬背。', '你不知道这一年我是怎么硬挺过来的。'], type: 'grammar' },
        { title: '偶然', content: '"偶然",形容词,表示事情发生在预料之外的,或按一般规律看不可能发生的。也可做副词,意思是"偶尔,有时候"。', examples: ['一个偶然的机会,他发现如果了解汉字的来源和演变过程,再学习它就变得轻松、容易。', '虽然桂花偶然也能长成18米高的大树,但是绝大多数情况下它们都很矮。', '她专心地织着毛衣,偶然也会抬眼看一下墙上的挂钟。'], type: 'grammar' },
        { title: '尽快', content: '"尽快",副词,尽量加快。', examples: ['……我要抓紧时间尽快把《说文解字》电脑化。', '新产品出了点儿问题,你和严经理尽快商量一下这事。', '趁这两天天气好,你尽快把过季的衣服洗一洗,收起来。'], type: 'grammar' },
        { title: '偶然 — 偶尔', content: '都是副词,都有不经常的意思。偶然侧重表示有些突然、没想到,跟"必然"相对；偶尔侧重强调次数少,跟"经常"相对。', examples: ['在校园里,我偶然/偶尔也会碰到李艳。', '这本书是她一次逛书市时偶然发现的。', '我平时加班不多,月底偶尔有一两天。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：收集 克服 追求 公开 佩服 抓紧', items: [{ blank: '这点儿困难不算什么, 我一定可以 _____ 。', answer: '克服' }, { blank: '其实, 林峰与刘医生的恋情, 在医院里已经是 _____ 的秘密了。', answer: '公开' }, { blank: '我们是大学同学, 那时候他就有了这个 _____ 老报纸的爱好。', answer: '收集' }, { blank: '你 _____ 准备一下, 争取下周把这个项目谈下来。', answer: '抓紧' }, { blank: '她对工作认真负责的态度很让人 _____ 。', answer: '佩服' }, { blank: '爸爸平时常提醒我, 生活上不要过于 _____ 享受。', answer: '追求' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '买车的事我还没想好, 你让我再 _____ 几天。', options: ['A.思考', 'B.考虑'], answer: 'B' }, { question: '令人 _____ 的是, 中国至今还没有自己的国花。', options: ['A.遗憾', 'B.后悔'], answer: 'A' }, { question: '什么? 小明受伤了, 那 _____ 送医院呀!', options: ['A.尽快', 'B.赶快'], answer: 'B' }, { question: '有文字学家指出, _____ 的文字就是可以读出来的图画。', options: ['A.最初', 'B.当初'], answer: 'A' }] }
    ]
},

// ============================================================
// L22 – 阅读与思考
// ============================================================
{
    id: 'L22',
    title: '阅读与思考',
    content: `很多家长可能过分强调阅读的作用，觉得多读书就能够把作文写得特别好。这个观点是不客观、不全面的，我们需要转变自己的观念。
我曾经听一位美国的小学老师说，他们十分重视和学生一起讨论问题。比如，他们讨论过《卖火柴的小女孩儿》是写给谁看的，还讨论过灰姑娘的故事。老师讲完故事之后，问同学们：灰姑娘一旦进了这个王宫，成为王子的心上人，她的梦想实现了，一切幸福都属于她之后，这时她应该怎样对待她的继母，应该怎样对待她的两个姐姐？
为什么要讨论这个问题呢？因为这是一种情感交换。老师和学生通过讨论得出的结论是：一个已经拥有巨大幸福的人，应该原谅和理解那些伤害过自己的人。另外还要承认人性中一些先天的不完美，就是说作为一个母亲，在自己的亲生女儿和不是亲生的灰姑娘之间，难免会更疼爱自己亲生的女儿，很难完全平等地对待她们。可能你觉得继母很自私，但这种行为有自然倾向的理由，与道德没有必然的关系。
自从我听说了这件事，就开始思考应该如何阅读，除了阅读还应该做什么。你看这个老师在讲童话的时候，已经在有意识地把这种情感影响，甚至把人性的价值判断，都给了孩子们。如果只是单纯地主张阅读而不强调思考，那是片面的。
"知识"两个字我始终认为它是要分开来谈的，"知"就是知感，"识"就是认识。所谓"知感"就是别人告诉你、说给你听、要求你记住的那一部分。但只有这一部分是不够的，还要有认识、思考。`,
    vocab: [
        { chinese: '过分', pinyin: 'guòfèn', english: 'excessive', pos: 'adj' },
        { chinese: '强调', pinyin: 'qiángdiào', english: 'to emphasize', pos: 'verb' },
        { chinese: '作文', pinyin: 'zuòwén', english: 'essay, composition', pos: 'noun' },
        { chinese: '观点', pinyin: 'guāndiǎn', english: 'idea, opinion', pos: 'noun' },
        { chinese: '客观', pinyin: 'kèguān', english: 'objective', pos: 'adj' },
        { chinese: '全面', pinyin: 'quánmiàn', english: 'all-round, comprehensive', pos: 'adj' },
        { chinese: '转变', pinyin: 'zhuǎnbiàn', english: 'to change, to transform', pos: 'verb' },
        { chinese: '观念', pinyin: 'guānniàn', english: 'mentality, concept', pos: 'noun' },
        { chinese: '火柴', pinyin: 'huǒchái', english: 'match (for producing a flame, etc.)', pos: 'noun' },
        { chinese: '灰', pinyin: 'huī', english: 'dust; gray', pos: 'n/adj' },
        { chinese: '一旦', pinyin: 'yīdàn', english: 'once, when', pos: 'adv' },
        { chinese: '王宫', pinyin: 'wánggōng', english: 'royal palace', pos: 'noun' },
        { chinese: '王子', pinyin: 'wángzǐ', english: 'prince', pos: 'noun' },
        { chinese: '属于', pinyin: 'shǔyú', english: 'to belong to', pos: 'verb' },
        { chinese: '对待', pinyin: 'duìdài', english: 'to treat, to adopt a certain attitude towards', pos: 'verb' },
        { chinese: '交换', pinyin: 'jiāohuàn', english: 'to exchange, to interchange', pos: 'verb' },
        { chinese: '拥有', pinyin: 'yōngyǒu', english: 'to own, to possess', pos: 'verb' },
        { chinese: '巨大', pinyin: 'jùdà', english: 'huge, tremendous', pos: 'adj' },
        { chinese: '承认', pinyin: 'chéngrèn', english: 'to admit, to acknowledge', pos: 'verb' },
        { chinese: '人性', pinyin: 'rénxìng', english: 'human nature', pos: 'noun' },
        { chinese: '完美', pinyin: 'wánměi', english: 'perfect, flawless', pos: 'adj' },
        { chinese: '难免', pinyin: 'nánmiǎn', english: 'hard to avoid', pos: 'adj' },
        { chinese: '疼爱', pinyin: 'téngài', english: 'to love dearly', pos: 'verb' },
        { chinese: '平等', pinyin: 'píngděng', english: 'equal', pos: 'adj' },
        { chinese: '自私', pinyin: 'zìsī', english: 'selfish', pos: 'adj' },
        { chinese: '倾向', pinyin: 'qīngxiàng', english: 'to be inclined to; tendency', pos: 'v/n' },
        { chinese: '理由', pinyin: 'lǐyóu', english: 'reason, ground', pos: 'noun' },
        { chinese: '道德', pinyin: 'dàodé', english: 'morality, ethics', pos: 'noun' },
        { chinese: '自从', pinyin: 'zìcóng', english: 'ever since', pos: 'prep' },
        { chinese: '童话', pinyin: 'tónghuà', english: 'fairy tale', pos: 'noun' },
        { chinese: '价值', pinyin: 'jiàzhí', english: 'value', pos: 'noun' },
        { chinese: '单纯', pinyin: 'dānchún', english: 'simple, mere', pos: 'adj' },
        { chinese: '主张', pinyin: 'zhǔzhāng', english: 'to hold, to advocate; view, stand', pos: 'v/n' },
        { chinese: '知感', pinyin: 'zhīgǎn', english: 'sense, perception', pos: 'noun' },
    ],
    notes: [
        { title: '一旦', content: '"一旦",副词,表示不确定的时间、突然到来的一天或者假如有这么一天。', examples: ['长大后,我终于明白了这个道理:女人一旦做了母亲,就变得矛盾了。', '灰姑娘一旦进了这个王宫,……应该怎样对待她的继母,应该怎样对待她的两个姐姐?', '所谓私人空间,是指我们身体周围的一定的空间,一旦有人闯入这个空间,我们就会感觉不舒服、不自在。'], type: 'grammar' },
        { title: '难免', content: '"难免",形容词,不容易避免的,避免不了的。', examples: ['刚开始工作,这样的错误是难免的。', '朋友间难免会产生矛盾、误会甚至是伤害。', '……作为一个母亲,在自己的亲生女儿和不是亲生的灰姑娘之间,难免会更疼爱自己亲生的女儿,很难完全平等地对待她们。'], type: 'grammar' },
        { title: '自从', content: '"自从",介词,表示从过去某个时间开始。', examples: ['自从城市出现后,它就成为人类生活的中心。', '自从有了长大后成为作家这个理想之后,他每天都坚持写作。', '自从我听说了这件事,就开始思考应该如何阅读,除了阅读还应该做什么。'], type: 'grammar' },
        { title: '平等 — 公平', content: '都是形容词。平等强调人和人在社会上得到的权利或待遇一样；公平强调处理事情合情合理,不偏向于一方。', examples: ['作为一个母亲，在自己的亲生女儿和不是亲生的灰姑娘之间，难免会更疼爱自己亲生的女儿，很难完全平等/公平地对待她们。', '法律面前人人平等。', '我们应当公平竞争。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：承认 过分 价值 客观 理由 主张', items: [{ blank: '虽然这次的错误有点儿严重，你也应该勇敢地 _____ 。', answer: '承认' }, { blank: '人都是有感情甚至自私的，很难做到任何时候都很 _____ 。', answer: '客观' }, { blank: '你的这个建议很有 _____ ，我马上告诉总裁。', answer: '价值' }, { blank: '他 _____ 将会议地点改在上海，因为这次的合作伙伴对我们来说非常重要。', answer: '主张' }, { blank: '你这种做法太 _____ 了，我不能接受！', answer: '过分' }, { blank: '希望你能给我一个好的 _____ ，解释清楚你为什么这么做。', answer: '理由' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '你可以试着 _____ 一下思路,可能会快一点解决问题。', options: ['A.变化', 'B.转变'], answer: 'B' }, { question: '我不同意你的 _____ ,我觉得这部电影很不错。', options: ['A.观点', 'B.观念'], answer: 'A' }, { question: '这次新产品销售得不好的 _____ 是宣传推广做得不够。', options: ['A.原因', 'B.理由'], answer: 'A' }, { question: '他太 _____ 了,这样很容易被人骗。', options: ['A.单调', 'B.单纯'], answer: 'B' }] }
    ]
},

// ============================================================
// L23 – 放手
// ============================================================
{
    id: 'L23',
    title: '放手',
    content: `文文从小是个乖乖女，学习刻苦，遵守纪律。大事小事，尽管妈妈表示也要征求她的意见，但上哪所学校、念什么专业，甚至跟什么人交朋友，基本上都是妈妈说了算。
可是到了大学阶段，亲爱的女儿竟然违反了乖乖女的各种规矩，越来越有自己的主见，越来越能干、独立了。尽管她的成绩仍然是第一名，但她不再甘于当"好学生"：她逃课去听各种讲座，出席欧盟商会的鸡尾酒会，做志愿者，拍电影，学摄影，泡酒吧，参加了学生会并担任了学生会主席，还组织各种社会活动。妈妈以前要她当外交官的计划，在她眼里"实在没什么意思"，她觉得经商才是自己的目标。
她放弃了本系保送研究生、放弃了各种工作的面试，坚持要去国外留学，结果12所世界名牌大学录取了她。当面临是否选择牛津大学时，她们全家开会，爸爸妈妈认为应该去，但文文跟他们的意见不一致，她坚持要去美国。
这一次妈妈让步了。她隐隐约约觉得:自己该完全放手了。没想到，正是妈妈的放手，让风筝越飞越高。
几年后，文文在美国工作，妈妈去洛杉矶看她。在这个陌生的地方，妈妈感到她们好像交换了某种身份:自己倒像女儿，而文文倒像妈妈。她们建立了一种新的关系。
最初，妈妈哪儿也不敢去，不能单独出门，不能与人沟通，什么都要靠女儿。后来文文工作忙，就给她地图、车钥匙、机票，鼓励她自己出去。从家门口的超市开始，妈妈越走越远，最后竟然独自把美国横穿了一遍。她说，是女儿的"放手"，让她走得更远。做妈妈的，这才算是真正明白了"放手"的重要。
2010年3月的一个夜晚，母女俩躺在夏威夷的沙滩上谈心。妈妈第一次为以前对女儿的"不放手"而道歉。文文沉默了很久，最后吻了妈妈一下，轻轻地说:"妈妈，我真的很喜欢现在的你。"妈妈忍不住流下了眼泪。她说:"幸亏那晚天色很暗。"`,
    vocab: [
        { chinese: '乖', pinyin: 'guāi', english: 'obedient, well-behaved', pos: 'adj' },
        { chinese: '刻苦', pinyin: 'kèkǔ', english: 'hardworking, assiduous', pos: 'adj' },
        { chinese: '遵守', pinyin: 'zūnshǒu', english: 'to abide by, to observe', pos: 'verb' },
        { chinese: '纪律', pinyin: 'jìlǜ', english: 'discipline, rule', pos: 'noun' },
        { chinese: '征求', pinyin: 'zhēngqiú', english: 'to seek, to ask for', pos: 'verb' },
        { chinese: '念', pinyin: 'niàn', english: 'to study', pos: 'verb' },
        { chinese: '基本', pinyin: 'jīběn', english: 'basically, on the whole', pos: 'adv' },
        { chinese: '阶段', pinyin: 'jiēduàn', english: 'stage, phase', pos: 'noun' },
        { chinese: '亲爱', pinyin: 'qīnài', english: 'dear, beloved', pos: 'adj' },
        { chinese: '违反', pinyin: 'wéifǎn', english: 'to violate, to go against', pos: 'verb' },
        { chinese: '规矩', pinyin: 'guīju', english: 'rule, established practice', pos: 'noun' },
        { chinese: '能干', pinyin: 'nénggàn', english: 'capable', pos: 'adj' },
        { chinese: '讲座', pinyin: 'jiǎngzuò', english: 'lecture', pos: 'noun' },
        { chinese: '出席', pinyin: 'chūxí', english: 'to attend, to be present', pos: 'verb' },
        { chinese: '酒吧', pinyin: 'jiǔbā', english: 'bar (for drinks)', pos: 'noun' },
        { chinese: '担任', pinyin: 'dānrèn', english: 'to serve as, to hold the post of', pos: 'verb' },
        { chinese: '主席', pinyin: 'zhǔxí', english: 'chairperson', pos: 'noun' },
        { chinese: '组织', pinyin: 'zǔzhī', english: 'to organize', pos: 'verb' },
        { chinese: '外交', pinyin: 'wàijiāo', english: 'diplomacy', pos: 'noun' },
        { chinese: '经商', pinyin: 'jīngshāng', english: 'to do business, to engage in trade', pos: 'verb' },
        { chinese: '目标', pinyin: 'mùbiāo', english: 'goal, objective', pos: 'noun' },
        { chinese: '系', pinyin: 'xì', english: 'department (of a university)', pos: 'noun' },
        { chinese: '名牌', pinyin: 'míngpái', english: 'famous brand', pos: 'noun' },
        { chinese: '录取', pinyin: 'lùqǔ', english: 'to enroll, to admit', pos: 'verb' },
        { chinese: '面临', pinyin: 'miànlín', english: 'to face, to confront', pos: 'verb' },
        { chinese: '一致', pinyin: 'yīzhì', english: 'identical, unanimous', pos: 'adj' },
        { chinese: '让步', pinyin: 'ràngbù', english: 'to concede, to give in', pos: 'verb' },
        { chinese: '隐约', pinyin: 'yǐnyuē', english: 'indistinct, vague', pos: 'adj' },
        { chinese: '陌生', pinyin: 'mòshēng', english: 'strange, unfamiliar', pos: 'adj' },
        { chinese: '某', pinyin: 'mǒu', english: 'some, certain', pos: 'pron' },
        { chinese: '建立', pinyin: 'jiànlì', english: 'to build, to establish', pos: 'verb' },
        { chinese: '单独', pinyin: 'dāndú', english: 'alone, by oneself', pos: 'adv' },
        { chinese: '沟通', pinyin: 'gōutōng', english: 'to communicate', pos: 'verb' },
        { chinese: '横', pinyin: 'héng', english: 'across', pos: 'adj' },
        { chinese: '沙滩', pinyin: 'shātān', english: 'sand beach', pos: 'noun' },
        { chinese: '沉默', pinyin: 'chénmò', english: 'to be silent', pos: 'verb' },
        { chinese: '吻', pinyin: 'wěn', english: 'to kiss', pos: 'verb' },
        { chinese: '忍不住', pinyin: 'rěnbuzhù', english: 'cannot help (doing sth.)', pos: 'verb' },
        { chinese: '幸亏', pinyin: 'xìngkuī', english: 'fortunately', pos: 'adv' },
        { chinese: '暗', pinyin: 'àn', english: 'dark, dim', pos: 'adj' },
    ],
    notes: [
        { title: '一致', content: '"一致",形容词,表示没有分歧。也可做副词,表示一同、一齐。', examples: ['……但文文跟他们的意见不一致,她坚持要去美国。', '长期共同生活的夫妻在兴趣爱好、心理情绪上也趋于一致。', '双方一致表示将进一步发展友好合作关系。'], type: 'grammar' },
        { title: '某', content: '"某",指示代词,常指一定的人或事物,一般用在姓氏后,表示知道名字而不说出,有时有贬义。也可指不确定的人或事物。', examples: ['公司业务员李某闻之大喜,以为自己碰到了一个大买主。', '在公园的墙上写"某某到此一游"之类的行为是极不文明的。', '人们如果长期进行某一方面的训练,就可以使大脑在某一方面的反应能力提高。'], type: 'grammar' },
        { title: '幸亏', content: '"幸亏",副词,表示由于某些原因而避免了不希望发生的事情。', examples: ['幸亏你提醒了我,我今天就去报名。', '医生说这个病人是心脏问题,幸亏送来得及时。', '妈妈忍不住流下了眼泪。她说:"幸亏那晚天色很暗。"'], type: 'grammar' },
        { title: '单独 — 独自', content: '都是副词,有自己一个人的意思。单独侧重不跟别的合在一起；独自侧重指一个人。', examples: ['你太年轻了，恐怕不能单独/独自一人完成这个任务。', '你下午有时间吗?我想和你单独谈谈。', '做这个菜时,鸡蛋要先单独炒好备用。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：沉默 能干 沟通 陌生 刻苦 建立', items: [{ blank: '公司已与这家银行 _____ 起了良好的业务关系。', answer: '建立' }, { blank: '妈妈在电话那端 _____ 了一会儿说:"真抱歉!我差点儿忘了。"', answer: '沉默' }, { blank: '经过 _____ 训练,她终于成为了我们的第一批女飞行员。', answer: '刻苦' }, { blank: '喜欢篮球的观众对姚明这个名字一定不会 _____ 。', answer: '陌生' }, { blank: '你跟幼儿园的老师 _____ 一下,看看到底是什么原因。', answer: '沟通' }, { blank: '那个小姑娘既 _____ 又漂亮。', answer: '能干' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '我儿子要是能这样懂 _____ ,该有多么好啊!', options: ['A.规矩', 'B.规定'], answer: 'A' }, { question: '_____ 了吴县长,咱不用出村就把苹果都卖了。', options: ['A.幸亏', 'B.多亏'], answer: 'B' }, { question: '我给他打电话的 _____ 是看他回来了没有。', options: ['A.目标', 'B.目的'], answer: 'B' }, { question: '他的建议一提出,就得到了大家的 _____ 认可。', options: ['A.一致', 'B.一样'], answer: 'A' }] }
    ]
},

// ============================================================
// L24 – 支教行动
// ============================================================
{
    id: 'L24',
    title: '支教行动',
    content: `来云南支教一年多，郝琳硕老师自己也记不清有多少次家访了。刚到时，一位叫赵福根的男生引起了她的注意。他上课从不发言，很多课不及格，平时也几乎不和同学交往。
郝老师家访后得知，赵福根的父亲去世了，姐姐在外打工，他家里很穷，还得帮着妈妈做家务，是个体贴孝顺的孩子。"和他妈妈聊天才知道他很喜欢跳舞，"郝老师说，"我觉得这是个机会！"她鼓励福根在学校艺术节上表演，每周二带着他一起去找音乐老师排练。表演时，福根的蝴蝶舞得了舞蹈组的冠军，台下的同学们鼓起掌来，齐声地喊着"福根"的名字……
之后，赵福根学习用功了，成绩也逐渐进步。他写了一篇题目为《那天的舞蹈和掌声》的作文，得了全班最高分，他朗读了自己的作文："郝老师来到我家，那是第一次有老师来。她非常温柔……我永远都忘不了那热烈的掌声和同学们送我的糖，甜甜的。我感觉在学校也有人爱我了，我开始有勇气……"
郝老师发现，山里的青壮年都出去闯世界，只有老人、孩子留守，"他们出去了还回来吗？大山以后谁来负责"？于是，郝老师组织了一个8周的研究型学习活动，主题是"让家乡的明天更美好"。她鼓励学生寻找村子的问题，通过了解历史地理情况、采访村里的老人、小组讨论等，最终提出解决方案。她和其他志愿者利用午休、周末等空闲时间给学生们指导和培训。
学生们说："以前，我们总认为建设家乡是大人的事，用不着我们操心。不过，现在我们明白了，建设家乡，人人有责，我们也要承担这个义务。这个任务很艰巨，我们要尽自己最大的力量。"
郝琳硕觉得自己的收获远多于给孩子们的。"不管以后在哪儿，我都会继续用我的力量影响山里的孩子们，因为他们是国家的未来与希望。"`,
    vocab: [
        { chinese: '支教', pinyin: 'zhī jiào', english: 'to volunteer to teach in a backward region', pos: 'verb' },
        { chinese: '行动', pinyin: 'xíngdòng', english: 'action, activity', pos: 'noun' },
        { chinese: '家访', pinyin: 'jiāfǎng', english: 'to visit the parents of schoolchildren', pos: 'verb' },
        { chinese: '发言', pinyin: 'fā yán', english: 'to speak, to make a speech', pos: 'verb' },
        { chinese: '及格', pinyin: 'jígé', english: 'to pass an exam', pos: 'verb' },
        { chinese: '交往', pinyin: 'jiāowǎng', english: 'to associate, to contact', pos: 'verb' },
        { chinese: '家务', pinyin: 'jiāwù', english: 'household duties', pos: 'noun' },
        { chinese: '体贴', pinyin: 'tǐtiē', english: 'thoughtful, considerate', pos: 'adj' },
        { chinese: '排练', pinyin: 'páiliàn', english: 'to rehearse', pos: 'verb' },
        { chinese: '蝴蝶', pinyin: 'húdié', english: 'butterfly', pos: 'noun' },
        { chinese: '舞蹈', pinyin: 'wǔdǎo', english: 'dance', pos: 'noun' },
        { chinese: '冠军', pinyin: 'guànjūn', english: 'champion, first-prize winner', pos: 'noun' },
        { chinese: '鼓掌', pinyin: 'gǔ zhǎng', english: 'to applaud', pos: 'verb' },
        { chinese: '用功', pinyin: 'yònggōng', english: 'hardworking, diligent', pos: 'adj' },
        { chinese: '进步', pinyin: 'jìnbù', english: 'to make progress, to improve', pos: 'verb' },
        { chinese: '题目', pinyin: 'tímù', english: 'title', pos: 'noun' },
        { chinese: '朗读', pinyin: 'lǎngdú', english: 'to read aloud', pos: 'verb' },
        { chinese: '温柔', pinyin: 'wēnróu', english: 'gentle', pos: 'adj' },
        { chinese: '热烈', pinyin: 'rèliè', english: 'enthusiastic, ardent', pos: 'adj' },
        { chinese: '勇气', pinyin: 'yǒngqì', english: 'courage', pos: 'noun' },
        { chinese: '青壮年', pinyin: 'qīng-zhuàngnián', english: 'young and middle-aged adults', pos: 'noun' },
        { chinese: '闯', pinyin: 'chuǎng', english: 'to go around (to accomplish certain goals)', pos: 'verb' },
        { chinese: '留守', pinyin: 'liúshǒu', english: 'to stay behind to take care of things', pos: 'verb' },
        { chinese: '主题', pinyin: 'zhǔtí', english: 'theme, subject', pos: 'noun' },
        { chinese: '地理', pinyin: 'dìlǐ', english: 'geography', pos: 'noun' },
        { chinese: '采访', pinyin: 'cǎifǎng', english: 'to interview', pos: 'verb' },
        { chinese: '利用', pinyin: 'lìyòng', english: 'to utilize, to make use of', pos: 'verb' },
        { chinese: '空闲', pinyin: 'kòngxián', english: 'leisurely, free', pos: 'adj' },
        { chinese: '指导', pinyin: 'zhǐdǎo', english: 'to guide, to instruct', pos: 'verb' },
        { chinese: '培训', pinyin: 'péixùn', english: 'to train', pos: 'verb' },
        { chinese: '建设', pinyin: 'jiànshè', english: 'to build, to construct', pos: 'verb' },
        { chinese: '操心', pinyin: 'cāoxīn', english: 'to worry about, to be concerned about', pos: 'verb' },
        { chinese: '承担', pinyin: 'chéngdān', english: 'to undertake, to shoulder', pos: 'verb' },
        { chinese: '义务', pinyin: 'yìwù', english: 'duty, obligation', pos: 'noun' },
        { chinese: '艰巨', pinyin: 'jiānjù', english: 'arduous, formidable', pos: 'adj' },
        { chinese: '力量', pinyin: 'lìliàng', english: 'strength, capability', pos: 'noun' },
        { chinese: '收获', pinyin: 'shōuhuò', english: 'gain', pos: 'noun' },
    ],
    notes: [
        { title: '行动', content: '"行动",动词,表示行走,活动身体。也可以表示为了某种目的而进行某种活动。也可做名词,表示活动、行为。', examples: ['他运动时受伤了,行动不便。', '做什么事他都喜欢提前行动,早做准备。', '郝老师到云南参加支教行动。', '我们应该勇敢面对困难,迅速采取行动,主动承担责任。'], type: 'grammar' },
        { title: '义务', content: '"义务",名词,表示在法律上或道德上应负的责任。也可以做形容词,表示不收报酬的。', examples: ['不过,现在我们明白了,建设家乡,人人有责,我们也要承担这个义务。', '我们每个学期都要至少参加三次义务劳动。', '中国有关于九年制义务教育的法律。'], type: 'grammar' },
        { title: '发言 — 发表', content: '发言指在会议或课堂上说话,也可做名词；发表指向集体、社会正式说出自己的意见或在报刊上刊登文章。', examples: ['他上课从不发言，很多课不及格，平时也几乎不和同学交往。', '总统发表了有关两国关系的讲话。', '他今天在会上的发言很精彩。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：勇气 承担 建设 温柔 操心', items: [{ blank: '别怕困难,鼓起 _____, 你一定能成功!', answer: '勇气' }, { blank: '大家都很羡慕他有个 _____ 体贴的妻子。', answer: '温柔' }, { blank: '昨天开车时精力不集中,_____ 了红灯。', answer: '闯' }, { blank: '父母为我们 _____ 了一辈子,现在该享福了。', answer: '操心' }, { blank: '毕业后我希望回去 _____ 我的国家。', answer: '建设' }, { blank: '这次活动的费用将由学校统一 _____ 。', answer: '承担' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '该准备的我们都已经准备了, 你这么做完全是 _____ 的。', options: ['A.多余', 'B.过分'], answer: 'A' }, { question: '表面上弱小的人, 很可能拥有你想象不到的巨大 _____', options: ['A.精力', 'B.力量'], answer: 'B' }, { question: '心理学家发现, 性格 _____ 的人的生活比其他人更丰富。', options: ['A.热烈', 'B.热情'], answer: 'A' }, { question: '我觉得他这并不是对你好, 只是 _____ 你。', options: ['A.用', 'B.利用'], answer: 'B' }] }
    ]
},

// ============================================================
// L25 – 给自己加满水
// ============================================================
{
    id: 'L25',
    title: '给自己加满水',
    content: `有一位经验丰富的老船长，一次返航中，天气恶劣，他们的船遇到了可怕的巨大风浪。正当水手们慌张得不知如何是好时，老船长命令水手们立刻打开货舱，使劲儿朝里面放水。
船长简直是疯了，这样做只会增加船的压力，船就会下沉得更快，这不是找死吗？"一个年轻的水手骂道。
看着船长严肃的表情，水手们还是照做了。随着货舱里的水位越升越高，船一点一点地下沉，狂风巨浪依然猛烈，对船的威胁却减小了，船也渐渐取得了平衡。
船长望着松了一口气的水手们说："几万吨的钢铁巨轮很少有被打翻的，被打翻的常常是根基很轻的小船。船在有一定重量的时候是最安全的，在空的时候则是最危险的。"
另一个相似的故事发生在某著名风景区，那里有一段被当地人称为"鬼谷"的最危险的路段，山路非常窄，两边是万丈深渊。每当导游们带队来这里游览时，一定要让游客们背点或者拿点什么东西。
"这么危险的地方，我不拿东西两腿都发抖，再负重前行，那不是更容易摔倒吗？"一位妇女不解地问。
导游小姐解释道："这里以前发生过好几起意外，都是迷路的游客在丝毫没有感觉到压力的情况下，一不小心滚下去的。当地人每天都从这条路上背着东西来来往往，却从来没人出事。假如你感觉到了有风险，谨慎地负重前行，反而会更安全。"
这就是"压力效应"。那些胸怀理想、肩上有责任感的人，才能承受住压力，从历史的风雨中走过"鬼谷"；而那些没有理想，没有一点压力，做一天和尚撞一天钟的人，就像一艘风暴中的空船，往往一场人生的狂风巨浪便会把他们彻底地打翻在地。`,
    vocab: [
        { chinese: '返航', pinyin: 'fǎnháng', english: 'to be on the homeward voyage', pos: 'verb' },
        { chinese: '恶劣', pinyin: 'èliè', english: 'bad, vile', pos: 'adj' },
        { chinese: '可怕', pinyin: 'kěpà', english: 'terrible, dreadful', pos: 'adj' },
        { chinese: '风浪', pinyin: 'fēnglàng', english: 'storm, stormy waves', pos: 'noun' },
        { chinese: '慌张', pinyin: 'huāngzhāng', english: 'flurried, flustered', pos: 'adj' },
        { chinese: '舱', pinyin: 'cāng', english: 'cabin', pos: 'noun' },
        { chinese: '使劲(儿)', pinyin: 'shǐjìn(r)', english: 'to exert oneself, to make efforts', pos: 'verb' },
        { chinese: '朝', pinyin: 'cháo', english: 'towards', pos: 'prep' },
        { chinese: '简直', pinyin: 'jiǎnzhí', english: 'simply, virtually', pos: 'adv' },
        { chinese: '沉', pinyin: 'chén', english: 'to sink', pos: 'verb' },
        { chinese: '严肃', pinyin: 'yánsù', english: 'serious, solemn', pos: 'adj' },
        { chinese: '猛烈', pinyin: 'měngliè', english: 'strong, violent, fierce', pos: 'adj' },
        { chinese: '狂', pinyin: 'kuáng', english: 'wildly, unrestrainedly', pos: 'adj' },
        { chinese: '威胁', pinyin: 'wēixié', english: 'to threaten', pos: 'verb' },
        { chinese: '平衡', pinyin: 'pínghéng', english: 'balanced', pos: 'adj' },
        { chinese: '吨', pinyin: 'dūn', english: 'metric ton', pos: 'measure' },
        { chinese: '钢铁', pinyin: 'gāngtiě', english: 'steel', pos: 'noun' },
        { chinese: '根基', pinyin: 'gēnjī', english: 'basis, foundation', pos: 'noun' },
        { chinese: '重量', pinyin: 'zhòngliàng', english: 'weight', pos: 'noun' },
        { chinese: '相似', pinyin: 'xiāngsì', english: 'similar', pos: 'adj' },
        { chinese: '风景', pinyin: 'fēngjǐng', english: 'scenery, view', pos: 'noun' },
        { chinese: '窄', pinyin: 'zhǎi', english: 'narrow', pos: 'adj' },
        { chinese: '万丈', pinyin: 'wànzhàng', english: 'lofty, bottomless', pos: 'num-measure' },
        { chinese: '深渊', pinyin: 'shēnyuān', english: 'abyss, bottomless pit', pos: 'noun' },
        { chinese: '游览', pinyin: 'yóulǎn', english: 'to visit, to tour', pos: 'verb' },
        { chinese: '发抖', pinyin: 'fādǒu', english: 'to tremble, to shiver', pos: 'verb' },
        { chinese: '负重', pinyin: 'fùzhòng', english: 'to bear a load or weight', pos: 'verb' },
        { chinese: '摔倒', pinyin: 'shuāidǎo', english: 'to fall down, to tumble', pos: 'verb' },
        { chinese: '妇女', pinyin: 'fùnǚ', english: 'woman', pos: 'noun' },
        { chinese: '起', pinyin: 'qǐ', english: 'case, instance', pos: 'measure' },
        { chinese: '丝毫', pinyin: 'sīháo', english: 'slightest, at all', pos: 'adj' },
        { chinese: '滚', pinyin: 'gǔn', english: 'to roll, to tumble', pos: 'verb' },
        { chinese: '风险', pinyin: 'fēngxiǎn', english: 'risk', pos: 'noun' },
        { chinese: '谨慎', pinyin: 'jǐnshèn', english: 'cautious, prudent', pos: 'adj' },
        { chinese: '效应', pinyin: 'xiàoyìng', english: 'effect', pos: 'noun' },
        { chinese: '胸', pinyin: 'xiōng', english: 'chest, bosom', pos: 'noun' },
        { chinese: '承受', pinyin: 'chéngshòu', english: 'to bear, to endure', pos: 'verb' },
        { chinese: '和尚', pinyin: 'héshang', english: '(Buddhist) monk', pos: 'noun' },
        { chinese: '钟', pinyin: 'zhōng', english: 'bell', pos: 'noun' },
        { chinese: '彻底', pinyin: 'chèdǐ', english: 'thorough, complete', pos: 'adj' },
    ],
    notes: [
        { title: '朝', content: '"朝",动词,表示面对着、向。也可做介词,表示动作行为所指的方向。', examples: ['我们学校的正门坐西朝东。', '我进去时,他正脸朝里和李主任商量着什么,没注意到我的到来。', '……老船长命令水手们立刻打开货舱,使劲儿朝里面放水。', '我仿佛看到胜利正朝我们走来。'], type: 'grammar' },
        { title: '简直', content: '"简直",副词,表示接近完全是这样但并非完全是这样。带有夸张、强调的语气。', examples: ['听到刘方离婚的消息时,我简直不敢相信自己的耳朵。', '这次张小姐变得格外客气、礼貌,与从前相比,简直像换了个人。', '"船长简直是疯了,这样做只会增加船的压力,船就会下沉得更快,这不是找死吗?"'], type: 'grammar' },
        { title: '严肃 — 严格', content: '都是形容词。严肃强调在作风、态度等方面认真；严格表示在遵守制度或掌握标准时认真、不放松。', examples: ['小林这件事影响恶劣，我们对他一定要严肃批评。', '一句幽默的笑话可以让紧张严肃的气氛变得轻松愉快。', '小华妈妈，平时对孩子教育很严格。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：风险 谨慎 平衡 威胁 简直 恶劣', items: [{ blank: '对 _____ 这种行为的队员只能让他离开球队。', answer: '威胁' }, { blank: '在人口压力面前，经济发展、社会进步都受到了巨大 _____ 。', answer: '威胁' }, { blank: '这毕竟是高考择校，我们必须 _____ 对待。', answer: '谨慎' }, { blank: '初学骑自行车最重要的是注意保持 _____ 。', answer: '平衡' }, { blank: '你决定在海外投资，有没有考虑到 _____ ？', answer: '风险' }, { blank: '昨晚的比赛太精彩了，林丹 _____ 太厉害了！', answer: '简直' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '不是你努力得不够, _____ 是努力的方向错了。', options: ['A.可怕', 'B.恐怕'], answer: 'B' }, { question: '李岩之所以那么 _____ 地返回北京, 是因为得知了这个坏消息。', options: ['A.慌张', 'B.紧张'], answer: 'A' }, { question: '你的病好得不 _____, 还应该再休息几天。', options: ['A.彻底', 'B.完全'], answer: 'B' }, { question: '我实在不敢 _____ 这么贵重的礼物。', options: ['A.承受', 'B.接受'], answer: 'B' }] }
    ]
},

// ============================================================
// L26 – 你属于哪一种"忙"
// ============================================================
{
    id: 'L26',
    title: '你属于哪一种"忙"',
    content: `工作中的忙碌大概可以分为三种：第一种忙，忙得很被动，总是被事情追着、赶着，人几乎成了工作的奴隶；第二种忙，忙得很主动，忙而不乱，人是工作的主人；第三种忙，忙得有些虚伪，因为在他们的思想中，已经把忙与成功、闲与失败联系到一起，所以，这样的人总是想办法让自己忙。
你属于哪种忙呢？
我有一个体会：现实中，我们不一定知道正确的道路是什么，但时时反省、总结，却可以使我们不会在错误的道路上走得太远。
据说，曾经有一位很有个性、极爱冒险的大导演到南美丛林拍有关古代印加文明的纪录片。他雇了20来个当地人为他带路和搬运行李。这批当地人个个都表现出色，尽管他们背着重重的行李，但他们的脚力过人，健步如飞。一连三天，他们都很顺利地实现了原定的计划。到了第四天，大导演一早醒来就催着大家上路。然而，当地人却拒绝行动。大导演非常着急，一来，耽误了时间，日程就得重新安排；二来，会因为费用增加而让投资人不高兴，至于这部影片的投资人，可是一位大人物，他可不敢得罪。经过沟通，大导演总算搞明白了，当地人自古就有一种习俗：在赶路时，用尽全力地向前冲，但每走上三天，便要休息一天。当大导演进一步询问原因时，当地人的回答令他受益终生。
"那是为了让我们的灵魂，能够追得上我们赶了三天路的疲劳的身体。"
多么富有哲理的话！在这个提倡和鼓励竞争的时代，我们常常只顾低头拉车，却少了抬头看路，少了思考、总结这一重要的步骤。
从20世纪80年代起，比尔·盖茨每年都要进行两次为期一周的"闭关"。在这一周的时间里，他会把自己关在一所房子里，包括家人在内的任何人都一律不见，使自己完全不受日常工作的打扰。盖茨的这种令人寂寞难耐的"闭关"不只是一种休息方式，更是一种高效率的工作方式。
忙碌的人们，请多给自己一点思考的时间吧。`,
    vocab: [
        { chinese: '忙碌', pinyin: 'mánglù', english: 'busy, fully occupied', pos: 'adj' },
        { chinese: '被动', pinyin: 'bèidòng', english: 'passive', pos: 'adj' },
        { chinese: '奴隶', pinyin: 'núlì', english: 'slave', pos: 'noun' },
        { chinese: '虚伪', pinyin: 'xūwěi', english: 'hypocritical', pos: 'adj' },
        { chinese: '思想', pinyin: 'sīxiǎng', english: 'thought, thinking', pos: 'noun' },
        { chinese: '反省', pinyin: 'fǎnxǐng', english: 'to reflect on oneself, to self-examine', pos: 'verb' },
        { chinese: '据说', pinyin: 'jùshuō', english: 'it is said, reputedly', pos: 'verb' },
        { chinese: '个性', pinyin: 'gèxìng', english: 'individual character, personality', pos: 'noun' },
        { chinese: '冒险', pinyin: 'màoxiǎn', english: 'to venture, to have an adventure', pos: 'verb' },
        { chinese: '丛林', pinyin: 'cónglín', english: 'jungle, forest', pos: 'noun' },
        { chinese: '文明', pinyin: 'wénmíng', english: 'civilization', pos: 'noun' },
        { chinese: '纪录', pinyin: 'jìlù', english: 'record, note; to record, to note down', pos: 'n/v' },
        { chinese: '雇', pinyin: 'gù', english: 'to employ, to hire', pos: 'verb' },
        { chinese: '来', pinyin: 'lái', english: 'used after round numbers to indicate approximation', pos: 'part' },
        { chinese: '批', pinyin: 'pī', english: 'group, batch', pos: 'measure' },
        { chinese: '出色', pinyin: 'chūsè', english: 'remarkable, outstanding', pos: 'adj' },
        { chinese: '健步如飞', pinyin: 'jiànbù-rúfēi', english: 'to walk as if on wings', pos: 'idiom' },
        { chinese: '一连', pinyin: 'yīlián', english: 'in a row, in succession', pos: 'adv' },
        { chinese: '耽误', pinyin: 'dānwù', english: 'to delay, to spoil through delay', pos: 'verb' },
        { chinese: '至于', pinyin: 'zhìyú', english: 'as for, as to', pos: 'prep' },
        { chinese: '投资', pinyin: 'tóuzī', english: 'to invest, to fund', pos: 'verb' },
        { chinese: '人物', pinyin: 'rénwù', english: 'figure, personage', pos: 'noun' },
        { chinese: '得罪', pinyin: 'dézuì', english: 'to offend, to displease', pos: 'verb' },
        { chinese: '总算', pinyin: 'zǒngsuàn', english: 'at last, finally', pos: 'adv' },
        { chinese: '搞', pinyin: 'gǎo', english: '(followed by a complement) to produce a certain effect or result', pos: 'verb' },
        { chinese: '习俗', pinyin: 'xísú', english: 'custom, convention', pos: 'noun' },
        { chinese: '灵魂', pinyin: 'línghún', english: 'soul, spirit', pos: 'noun' },
        { chinese: '疲劳', pinyin: 'píláo', english: 'tired, fatigued', pos: 'adj' },
        { chinese: '哲理', pinyin: 'zhélǐ', english: 'philosophy', pos: 'noun' },
        { chinese: '提倡', pinyin: 'tíchàng', english: 'to advocate, to encourage', pos: 'verb' },
        { chinese: '步骤', pinyin: 'bùzhòu', english: 'step, procedure', pos: 'noun' },
        { chinese: '闭关', pinyin: 'bìguān', english: 'to stay secluded (a Taoist practice)', pos: 'verb' },
        { chinese: '一律', pinyin: 'yīlǜ', english: 'all, without exception', pos: 'adv' },
        { chinese: '寂寞', pinyin: 'jìmò', english: 'lonely', pos: 'adj' },
        { chinese: '效率', pinyin: 'xiàolǜ', english: 'efficiency', pos: 'noun' },
    ],
    notes: [
        { title: '来', content: '"来",助词,用在"十、百、千"等数词或数量词后表示概数。还可用在"一、二、三"等数词后,构成"一来……,二来……"表示列出理由。', examples: ['他雇了20来个当地人为他带路和搬运行李。', '按照老人教的方法,他几乎每天都能钓到5斤来重的大鱼。', '今天是大年三十,我们来看看大家,一来是给大家送水果,二来是看看大家过节还有什么难处。'], type: 'grammar' },
        { title: '至于', content: '"至于",动词,表示达到某种程度,多用于反问句。也可做介词,用在"(A)……,至于(B)……"结构中表示另提一事。', examples: ['我只是和你开个玩笑,你至于生那么大的气吗?', '什么?一件衬衫要一千来块钱。哪至于那么贵呢?', '……至于这部影片的投资人,可是一位大人物,他可不敢得罪。'], type: 'grammar' },
        { title: '总算', content: '"总算",副词,表示经过相当长的时间以后某种愿望终于实现。还表示大体上还过得去。', examples: ['经过沟通,大导演总算搞明白了,', '总算把活儿干完了,可把我累坏了。', '虽然我对这家宾馆不太满意,但总算有个睡觉的地方了。'], type: 'grammar' },
        { title: '总算 — 终于', content: '都是副词,都有经过较长时间的变化或等待以后出现了某种情况的意思。总算的事情结果多是希望发生的情况；终于的事情结果可以是如意或不如意的情况。', examples: ['到北京的第二年，我总算找到了一份比较满意的工作。', '尽管他也很想去，但他终于还是放弃了留学的打算。', '他才学了半年外语，能说成这样，总算不错了。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：寂寞 至于 耽误 提倡 一律 出色', items: [{ blank: '现在饭馆都 _____ 节约，不浪费食物，"光盘"的意思就是把点的菜吃光。', answer: '提倡' }, { blank: '上次约刘经理见面，路上堵车，_____ 了很长时间，这次可别再出问题了。', answer: '耽误' }, { blank: '按规定，小动物 _____ 不准带上飞机。', answer: '一律' }, { blank: '她有些 _____,想让我到她那儿陪她聊聊天。', answer: '寂寞' }, { blank: '他顶住了压力, _____ 地发挥了自己的水平, 打败了强敌。', answer: '出色' }, { blank: '你们两口子吵架归吵架, _____ 不要闹离婚吧?', answer: '至于' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '为了保证病人的休息, 午饭后 _____ 不准探视。', options: ['A.一律', 'B.都'], answer: 'A' }, { question: '你怎么 _____ 的? 不是说好了周末和小丽见面的吗? 怎么又不去了?', options: ['A.搞', 'B.做'], answer: 'A' }, { question: '因为有大雾, 飞机不能起飞。_____ 了您的宝贵时间, 非常抱歉!', options: ['A.耽误', 'B.影响'], answer: 'A' }, { question: '马向阳在那儿当县长时, _____ 地完成了任务。', options: ['A.出色', 'B.优秀'], answer: 'A' }] }
    ]
},

// ============================================================
// L27 – 下棋
// ============================================================
{
    id: 'L27',
    title: '下棋',
    content: `我父亲是一位象棋教练。那一年，我大学放假回家，父亲要跟我下棋，我高兴地答应了。
父亲让我先走三步。不到三分钟，我的棋子损失大半，棋盘上空空的，只剩下几个子了。没办法，眼睁睁看着父亲"将军"，我输了。
我不服气，说："这次运气不好，再来！"第二局又输了，"这次没发挥好，我们再来"！几局下来，基本上都是不到10分钟我就败下阵来。我有些灰心。父亲看看我说："你初学棋，输是正常的。但是你要知道输在什么地方，要吸取教训。否则，你就再下上10年，也未必能赢。"
我知道，我技术没你好，经验也不足。"
这只是次要因素，不是最重要的。"
那最重要的是什么？"我奇怪地问。
"最重要的问题在于你心态不对。你不够珍惜你的棋子。"
"怎么不珍惜呀？我每走一步，都想半天。"我否认说。
"那是后来。开始你是这样吗？我仔细观察过，你三分之二的棋子是在前三分之一的时间失去的。这期间你好像很有把握，下棋时不假思索，拿起来就走，失去了也不觉得可惜。因为你觉得棋子很多，失一两个不算什么。后三分之二的时间，你又犯了相反的错误：对棋子过于珍惜，每走一步都过于谨慎，一个棋子也不想失，反而一个一个都失去了。"
说到这，父亲停下来，把棋子重新在棋盘上摆好，抬起头，看着我，问："这是一盘待下的棋。我问你，下棋的基本原则是什么？"
我想也没想，脱口而出："赢啊！"
"那是目的。"父亲用责备的眼光看了我一眼，"至于原则，是要考虑得失。有得必然有失，有失才会有得。每走一步，你事先都应该想清楚：为了赢得什么，你愿意失去什么，这样才可能赢。可惜，大部分人都像你这样，开始不考虑得失，等到后来失去得多了，又开始舍不得，后果就是屡下屡败。其实不仅是下棋，人生也是如此啊！"`,
    vocab: [
        { chinese: '(象)棋', pinyin: '(xiàng)qí', english: '(Chinese) chess, board game', pos: 'noun' },
        { chinese: '教练', pinyin: 'jiàoliàn', english: 'coach, instructor', pos: 'noun' },
        { chinese: '答应', pinyin: 'dāyìng', english: 'to agree, to promise', pos: 'verb' },
        { chinese: '损失', pinyin: 'sǔnshī', english: 'to lose', pos: 'verb' },
        { chinese: '睁', pinyin: 'zhēng', english: 'to open (one\'s eyes)', pos: 'verb' },
        { chinese: '眼睁睁', pinyin: 'yǎnzhēngzhēng', english: '(looking on) helplessly or indifferently', pos: 'adj' },
        { chinese: '将军', pinyin: 'jiāngjūn', english: '(military) general; (in chess) to put one\'s king/general in check', pos: 'n/v' },
        { chinese: '服气', pinyin: 'fúqì', english: 'to be convinced, to be won over', pos: 'verb' },
        { chinese: '运气', pinyin: 'yùnqì', english: 'luck, fortune', pos: 'noun' },
        { chinese: '局', pinyin: 'jú', english: 'game, set', pos: 'measure' },
        { chinese: '发挥', pinyin: 'fāhuī', english: 'to bring into play, to give rein to', pos: 'verb' },
        { chinese: '灰心', pinyin: 'huīxīn', english: 'discouraged', pos: 'adj' },
        { chinese: '吸取', pinyin: 'xīqǔ', english: 'to absorb, to draw', pos: 'verb' },
        { chinese: '教训', pinyin: 'jiàoxùn', english: 'lesson, moral', pos: 'noun' },
        { chinese: '未必', pinyin: 'wèibì', english: 'may not, not necessarily', pos: 'adv' },
        { chinese: '次要', pinyin: 'cìyào', english: 'less important, secondary', pos: 'adj' },
        { chinese: '因素', pinyin: 'yīnsù', english: 'factor', pos: 'noun' },
        { chinese: '在于', pinyin: 'zàiyú', english: 'to lie in, to consist in', pos: 'verb' },
        { chinese: '心态', pinyin: 'xīntài', english: 'psychology, mental attitude', pos: 'noun' },
        { chinese: '珍惜', pinyin: 'zhēnxī', english: 'to cherish, to treasure', pos: 'verb' },
        { chinese: '否认', pinyin: 'fǒurèn', english: 'to deny, to disavow', pos: 'verb' },
        { chinese: '观察', pinyin: 'guānchá', english: 'to observe, to watch', pos: 'verb' },
        { chinese: '失去', pinyin: 'shīqù', english: 'to lose', pos: 'verb' },
        { chinese: '期间', pinyin: 'qījiān', english: 'time, period', pos: 'noun' },
        { chinese: '把握', pinyin: 'bǎwò', english: 'assurance, confidence', pos: 'noun' },
        { chinese: '不假思索', pinyin: 'bùjiǎ-sīsuǒ', english: 'without thinking or hesitation', pos: 'idiom' },
        { chinese: '犯', pinyin: 'fàn', english: 'to commit (an error, a crime, etc.)', pos: 'verb' },
        { chinese: '过于', pinyin: 'guòyú', english: 'too, excessively', pos: 'adv' },
        { chinese: '原则', pinyin: 'yuánzé', english: 'principle, tenet', pos: 'noun' },
        { chinese: '责备', pinyin: 'zébèi', english: 'to blame, to reproach', pos: 'verb' },
        { chinese: '必然', pinyin: 'bìrán', english: 'inevitable, certain', pos: 'adj' },
        { chinese: '事先', pinyin: 'shìxiān', english: 'beforehand, in advance', pos: 'noun' },
        { chinese: '舍不得', pinyin: 'shěbude', english: 'to be unwilling to part with or give up, to grudge', pos: 'verb' },
        { chinese: '后果', pinyin: 'hòuguǒ', english: 'consequence, aftermath', pos: 'noun' },
        { chinese: '屡', pinyin: 'lǚ', english: 'repeatedly, time and again', pos: 'adv' },
    ],
    notes: [
        { title: '动词+下来', content: '"动词+下来"表示完成,有时兼有脱离或固定的意思。', examples: ['你的论文大概什么时候发表?定下来了吗?', '你看,那张纸是从这本书里撕下来的。', '几局下来,基本上都是不到10分钟我就败下阵来。'], type: 'grammar' },
        { title: '舍不得', content: '"舍不得",动词,表示不愿意放弃、花费或使用。肯定式"舍得"常用于问句或回答、比较。', examples: ['把你最喜欢的玩具送给小朋友,你舍得吗?', '有些人对于把钱花在为家庭和自己的生活增加乐趣的事情上,总是有些舍不得。', '可惜,大部分人都像你这样,开始不考虑得失,等到后来失去得多了,又开始舍不得,后果就是屡下屡败。'], type: 'grammar' },
        { title: '损失 — 失去', content: '损失表示减少，可做名词；失去一般指完全没有。', examples: ['每走一步，你事先都应该想清楚：为了赢得什么，你愿意损失/失去什么，这样才可能赢。', '不到三分钟，我的棋子损失大半。', '战争让他失去了家庭。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：把握 发挥 观察 教训 因素 眼睁睁', items: [{ blank: '吸取 _____ 才能避免以后再次发生同样的问题。', answer: '教训' }, { blank: '工作压力太大、不能兼顾工作和家庭是影响幸福感的重要 _____ 。', answer: '因素' }, { blank: '希望你在比赛中 _____ 好,赛出好成绩!', answer: '发挥' }, { blank: '只有做好准备的人才能 _____ 住机会。', answer: '把握' }, { blank: '你就这样 _____ 地看着他摔倒了?!', answer: '眼睁睁' }, { blank: '仔细 _____ 周围的大自然,你会发现很多有意思的东西。', answer: '观察' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '这几次考试我都考得不太好,觉得有点儿 _____ 。', options: ['A.灰心', 'B.死心'], answer: 'A' }, { question: '在国外工作 _____, 我一直很想念我的家乡和家人。', options: ['A.时期', 'B.期间'], answer: 'B' }, { question: '如果有变动,请 _____ 24小时告诉我。', options: ['A.事先', 'B.提前'], answer: 'A' }, { question: '你要想清楚,这样做的 _____ 很严重!', options: ['A.后果', 'B.结果'], answer: 'A' }] }
    ]
},

// ============================================================
// L28 – 最受欢迎的毕业生
// ============================================================
{
    id: 'L28',
    title: '最受欢迎的毕业生',
    content: `他叫刘辰，是一个年仅23岁的应届本科毕业生，再过一个月就要毕业了。面对并不乐观的就业形势，他压力很大："说实话，我觉得自己实在没什么优势。"
就在他为工作发愁时，机会来了。天津卫视的《非你莫属》节目组看了他的简历，接受了他的申请，他可以到节目现场去求职。来到现场，他发现，果然有一家公司有适合他的职位——旅游体验师。因为小学六年级的时候，他迷上了公交车，从此，就一直关注公交线路，北京市范围内所有的公交线路他都了如指掌。从上初中起，他就是同学们的出行顾问，无论谁想去哪里，他都能很快地回答出最方便的路线，提供给同学们参考。在他的成长过程中，公交就是他最好的伙伴。
节目制作时，电视台问他有什么才艺，他便说："我是个公交迷，对北京市的公交、地铁线路都有一些研究。"主持人现场考他："假设我要从国贸到鼓楼大街，该怎么乘车？"他反应得非常快，马上回答说："在国贸坐1路车，到天安门东，换乘82路，就可以到达。"他的回答让台上的12位老板都兴奋了起来，他们开始陆续向他提问。他有问必答，不但准确无误地按顺序报了一大堆公交车、地铁站的名字，而且还给一对情侣制订了北京休闲一日游的具体方案。
他对公交的这种专注显然为他的求职打开了大门。老总们向他发出了热情的邀请，给他非常好的职位和待遇，甚至要专门为他成立有关的小部门，只为留住这个人才。最终，他选择了一家他感兴趣的单位。
主持人问这家公司的老总："你给的工资是不是太高了？"这个老总回答："专业的、执着的、优秀的人才是无价的，这样的人一定会有光明的前途。"是的，无论在哪个行业，最缺乏的永远都是专注的人。专注的人永远不缺机会！`,
    vocab: [
        { chinese: '届', pinyin: 'jiè', english: 'session, year, class', pos: 'measure' },
        { chinese: '本科', pinyin: 'běnkē', english: 'undergraduate education', pos: 'noun' },
        { chinese: '面对', pinyin: 'miànduì', english: 'to face, to confront', pos: 'verb' },
        { chinese: '乐观', pinyin: 'lèguān', english: 'optimistic', pos: 'adj' },
        { chinese: '就业', pinyin: 'jiùyè', english: 'to find employment', pos: 'verb' },
        { chinese: '实话', pinyin: 'shíhuà', english: 'truth, true words', pos: 'noun' },
        { chinese: '优势', pinyin: 'yōushì', english: 'superiority, advantage', pos: 'noun' },
        { chinese: '简历', pinyin: 'jiǎnlì', english: 'resume, CV', pos: 'noun' },
        { chinese: '现场', pinyin: 'xiànchǎng', english: 'site, spot', pos: 'noun' },
        { chinese: '职位', pinyin: 'zhíwèi', english: 'position, post', pos: 'noun' },
        { chinese: '体验', pinyin: 'tǐyàn', english: 'to feel and experience', pos: 'verb' },
        { chinese: '从此', pinyin: 'cóngcǐ', english: 'from then on, since then', pos: 'adv' },
        { chinese: '范围', pinyin: 'fànwéi', english: 'scope, range', pos: 'noun' },
        { chinese: '初(级)中(学)', pinyin: 'chū(jí)zhōng(xué)', english: 'junior high school', pos: 'noun' },
        { chinese: '顾问', pinyin: 'gùwèn', english: 'consultant, adviser', pos: 'noun' },
        { chinese: '参考', pinyin: 'cānkǎo', english: 'to consult, to refer to', pos: 'verb' },
        { chinese: '成长', pinyin: 'chéngzhǎng', english: 'to grow up', pos: 'verb' },
        { chinese: '制作', pinyin: 'zhìzuò', english: 'to make, to produce', pos: 'verb' },
        { chinese: '才艺', pinyin: 'cáiyì', english: 'talent and skill', pos: 'noun' },
        { chinese: '假设', pinyin: 'jiǎshè', english: 'to suppose, to assume', pos: 'verb' },
        { chinese: '乘', pinyin: 'chéng', english: 'to ride, to travel by', pos: 'verb' },
        { chinese: '反应', pinyin: 'fǎnyìng', english: 'to respond, to react', pos: 'verb' },
        { chinese: '到达', pinyin: 'dàodá', english: 'to reach, to arrive', pos: 'verb' },
        { chinese: '老板', pinyin: 'lǎobǎn', english: 'boss, employer', pos: 'noun' },
        { chinese: '陆续', pinyin: 'lùxù', english: 'one after another, in succession', pos: 'adv' },
        { chinese: '提问', pinyin: 'tíwèn', english: 'to ask a question', pos: 'verb' },
        { chinese: '堆', pinyin: 'duī', english: 'heap, pack, pile', pos: 'measure' },
        { chinese: '情侣', pinyin: 'qínglǚ', english: 'couple, lovers', pos: 'noun' },
        { chinese: '制订', pinyin: 'zhìdìng', english: 'to make, to draw up, to work out', pos: 'verb' },
        { chinese: '休闲', pinyin: 'xiūxián', english: 'to have leisure, to relax', pos: 'verb' },
        { chinese: '具体', pinyin: 'jùtǐ', english: 'specific, detailed', pos: 'adj' },
        { chinese: '专注', pinyin: 'zhuānzhù', english: 'concentrated, engrossed', pos: 'adj' },
        { chinese: '显然', pinyin: 'xiǎnrán', english: 'obvious, evident', pos: 'adj' },
        { chinese: '成立', pinyin: 'chénglì', english: 'to establish, to set up', pos: 'verb' },
        { chinese: '部门', pinyin: 'bùmén', english: 'department, section', pos: 'noun' },
        { chinese: '执着', pinyin: 'zhízhuó', english: 'persistent, persevering', pos: 'adj' },
        { chinese: '光明', pinyin: 'guāngmíng', english: 'bright, promising', pos: 'adj' },
        { chinese: '前途', pinyin: 'qiántú', english: 'future, prospect', pos: 'noun' },
        { chinese: '行业', pinyin: 'hángyè', english: 'trade, profession, industry', pos: 'noun' },
        { chinese: '缺乏', pinyin: 'quēfá', english: 'to lack, to be short of', pos: 'verb' },
    ],
    notes: [
        { title: '从此', content: '"从此",副词,表示从这时候或所说的时候起。', examples: ['李白听了老婆婆的话,很受感动。从此他刻苦用功,最后成了一位伟大的诗人。', '因为小学六年级的时候,他迷上了公交车,从此,他就一直关注公交线路,', '嫦娥自己吃下了不死药,结果她飞到了月亮上,从此与后羿分离。'], type: 'grammar' },
        { title: '假设', content: '"假设",动词,表示把某种情况当成真的。也可做名词,表示设想的情况。', examples: ['假设我要从国贸到鼓楼大街,该怎么乘车?', '假设汽水两块钱一瓶,两个空瓶可以换一瓶汽水,如果给你6块钱,你最多能喝几瓶汽水?', '您当年的假设已经被证明是对的。'], type: 'grammar' },
        { title: '堆', content: '"堆",量词,用于成堆的东西或人。也可做动词,表示用手或工具把东西聚在一起。也可做名词,表示堆在一起的东西。', examples: ['他有问必答,不但准确无误地按顺序报了一大堆公交车、地铁站的名字,而且还给一对情侣制定了北京休闲一日游的具体方案。', '一个小师弟结婚才半年,就跑过来找我诉苦,说妻子几乎每天都要挑出他一大堆毛病。', '这些零件怎么都堆在这儿啊?'], type: 'grammar' },
        { title: '反应 — 反映', content: '反应指受到外界刺激而做出行动或变化；反映指把情况或意见报告给上级，也可指把事物的本质表现出来。', examples: ['这时人体精力下降，反应减慢，情绪低下，利于人体进入甜美的梦乡。', '请放心，我会把你的意见反映给学校。', '谈话可以反映一个人的职业特点。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：参考 范围 具体 乐观 陆续 显然', items: [{ blank: '因为天气影响，我们的活动推迟了，_____ 时间再等通知。', answer: '具体' }, { blank: '会议快要开始了，代表们 _____ 走进了会场。', answer: '陆续' }, { blank: '这次比赛是在全国 _____ 内举行的。', answer: '范围' }, { blank: '前两局棋输给爸爸,他 _____ 并不担心。', answer: '显然' }, { blank: '不管遇到什么困难,都要 _____ 地面对生活。', answer: '乐观' }, { blank: '这只是我个人意见,仅供你 _____ 。', answer: '参考' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '这个玩具是我爸爸亲手为我 _____ 的。', options: ['A.制作', 'B.制造'], answer: 'A' }, { question: '我们 _____ 他明天9点能出发,那么10点可以到这儿。', options: ['A.假设', 'B.假如'], answer: 'A' }, { question: '我们已经安全地 _____ 目的地了。', options: ['A.达到', 'B.到达'], answer: 'B' }, { question: '来我们公司工作,你的前途一片 _____', options: ['A.光明', 'B.明亮'], answer: 'A' }] }
    ]
},

// ============================================================
// L29 – 培养对手
// ============================================================
{
    id: 'L29',
    title: '培养对手',
    content: `建伟在大学的一座公寓楼里开了一家书店，顺便卖点儿文具、电池、小日用品等。一年多来，虽然每件商品的利润都并不高，但他诚信经营，薄利多销，使书店生意越来越红火，甚至成为了媒体的采访对象。这个大学里另外还有三家书店，由于受到了建伟书店的影响，这三家书店的经营空间越来越小，三家的营业额加起来还不如他一家高。建伟成了这里的"书店老大"。
这时，许多亲朋好友便建议他干脆把另三家书店挤垮，垄断这个市场。可建伟不但没有去挤垮对手，反而还经常帮助三家书店搞一些营销活动，对于一家快要倒闭的书店，他还主动热心地借给其资金，想办法让他继续经营下去。
有人问他："你怎么这么傻？就让他们倒霉，不好吗？！"
建伟说，我是在保持这一地区图书市场的"生态平衡"。商业领域其实和自然界一样，自然界中的生物，适当有一些"敌人"，会促使它们生长得更好；同样的，对手并不会妨碍我的发展，反而会促进经营，让我获得更多利益。一个原因是这样能创造让客户有所比较和优中选优的购物环境，通过比较，学生们才知道我的书店服务好、品种优、价格合理。如果只有我一家书店了，学生们没有了比较，价格定得再低也会认为我的书价高，万一他们自己跑到其他图书市场去"货比三家"，那我的生意就完了。还有一个很重要的原因，就是维持这种书店饱和的"生态"，避免更多、更强的对手来"插足"。我把其他三家都挤垮了，不见得是件好事，因为别人一看这么大的地方只有我家书店，新的书店可能就会出现，弄不好来一个比我更强的对手。所以，为了保持目前这种经营的"生态平衡"，我要继续把对手培养好。`,
    vocab: [
        { chinese: '培养', pinyin: 'péiyǎng', english: 'to foster, to train', pos: 'verb' },
        { chinese: '对手', pinyin: 'duìshǒu', english: 'opponent, rival', pos: 'noun' },
        { chinese: '公寓', pinyin: 'gōngyù', english: 'apartment, flat', pos: 'noun' },
        { chinese: '文具', pinyin: 'wénjù', english: 'stationery', pos: 'noun' },
        { chinese: '电池', pinyin: 'diànchí', english: 'battery, cell', pos: 'noun' },
        { chinese: '日用品', pinyin: 'rìyòngpǐn', english: 'articles of everyday use, daily necessities', pos: 'noun' },
        { chinese: '利润', pinyin: 'lìrùn', english: 'profit', pos: 'noun' },
        { chinese: '诚信', pinyin: 'chéngxìn', english: 'honest, in good faith', pos: 'adj' },
        { chinese: '媒体', pinyin: 'méitǐ', english: 'media, mass media', pos: 'noun' },
        { chinese: '对象', pinyin: 'duìxiàng', english: 'target, object', pos: 'noun' },
        { chinese: '营业', pinyin: 'yíngyè', english: 'to do business, to operate', pos: 'verb' },
        { chinese: '额', pinyin: 'é', english: 'specified number, sum, volume or amount', pos: 'noun' },
        { chinese: '不如', pinyin: 'bùrú', english: 'to be not as good as, to be inferior to', pos: 'verb' },
        { chinese: '干脆', pinyin: 'gāncuì', english: 'simply, just', pos: 'adv' },
        { chinese: '挤', pinyin: 'jǐ', english: 'to squeeze out, to push out', pos: 'verb' },
        { chinese: '垮', pinyin: 'kuǎ', english: 'to collapse, to break down', pos: 'verb' },
        { chinese: '垄断', pinyin: 'lǒngduàn', english: 'to monopolize', pos: 'verb' },
        { chinese: '倒闭', pinyin: 'dǎobì', english: 'to close down, to go bankrupt', pos: 'verb' },
        { chinese: '热心', pinyin: 'rèxīn', english: 'enthusiastic, earnest', pos: 'adj' },
        { chinese: '资金', pinyin: 'zījīn', english: 'capital, fund', pos: 'noun' },
        { chinese: '傻', pinyin: 'shǎ', english: 'stupid, foolish', pos: 'adj' },
        { chinese: '倒霉', pinyin: 'dǎo méi', english: 'having bad luck, unlucky', pos: 'adj' },
        { chinese: '生态', pinyin: 'shēngtài', english: 'ecology', pos: 'noun' },
        { chinese: '商业', pinyin: 'shāngyè', english: 'business, commerce', pos: 'noun' },
        { chinese: '领域', pinyin: 'lǐngyù', english: 'field, domain, realm', pos: 'noun' },
        { chinese: '适当', pinyin: 'shìdàng', english: 'proper, adequate', pos: 'adj' },
        { chinese: '促使', pinyin: 'cùshǐ', english: 'to urge, to spur, to prompt', pos: 'verb' },
        { chinese: '生长', pinyin: 'shēngzhǎng', english: 'to grow', pos: 'verb' },
        { chinese: '妨碍', pinyin: 'fángài', english: 'to hinder, to impede', pos: 'verb' },
        { chinese: '促进', pinyin: 'cùjìn', english: 'to promote, to accelerate', pos: 'verb' },
        { chinese: '利益', pinyin: 'lìyì', english: 'benefit, interest', pos: 'noun' },
        { chinese: '合理', pinyin: 'hélǐ', english: 'reasonable', pos: 'adj' },
        { chinese: '万一', pinyin: 'wànyī', english: 'in case, if by any chance', pos: 'conj' },
        { chinese: '维持', pinyin: 'wéichí', english: 'to keep, to maintain', pos: 'verb' },
        { chinese: '饱和', pinyin: 'bǎohé', english: 'to be saturated, to be filled to capacity', pos: 'verb' },
        { chinese: '不见得', pinyin: 'bùjiàndé', english: 'not necessarily, may not', pos: 'adv' },
    ],
    notes: [
        { title: '不如', content: '"不如",动词,表示比不上。', examples: ['求人不如求己。', '……由于受到了建伟书店的影响,这三家书店的经营空间越来越小,三家的营业额加起来还不如他一家高。', '如果找一个棋艺不如你或者和你差不多的人下棋,虽然你可能会轻易地战胜对手,但并不能使你的棋艺得到提高。'], type: 'grammar' },
        { title: '干脆', content: '"干脆",形容词,表示形容说话、做事痛快、不犹豫。也可做副词,表示简单、果断地。', examples: ['他这人很干脆,说行就行,说不行就不行。', '我求他帮忙,他答应得很干脆。', '这时,许多亲朋好友便建议他干脆把另三家书店挤垮,垄断这个市场。'], type: 'grammar' },
        { title: '万一', content: '"万一",连词,表示可能性很小,一般用于意外或不利的情况。也可做名词,表示可能性很小的意外情况。', examples: ['……万一他们自己跑到其他图书市场去"货比三家",那我的生意就完了。', '不要将所有的鸡蛋都放在一个篮子里,因为万一不小心,鸡蛋就有可能全部打碎。', '不怕一万,就怕万一。'], type: 'grammar' },
        { title: '挤 — 拥挤', content: '挤强调用力使自己从人群中通过或用力使东西从小孔中出来；拥挤强调挤在一起。', examples: ['坐车的人太多了，我挤了半天才挤上车。', '请先下后上，不要拥挤。', '牙膏用完了，已经挤不出来了。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：电池 妨碍 利润 培养 资金 不见得', items: [{ blank: '太晚了, 我先走了, 不 _____ 您休息。', answer: '妨碍' }, { blank: '我的手机 _____ 不行了, 得去换一块。', answer: '电池' }, { blank: '让他们俩在一起多待一会儿吧, _____ 一下感情。', answer: '培养' }, { blank: '我们这个是薄利多销, 本来就没有多少 _____ 。', answer: '利润' }, { blank: '你们上次赢了, 这次就肯定也能赢吗? 我看 _____ 。', answer: '不见得' }, { blank: '这次活动, 学校为我们提供了 _____ 支持。', answer: '资金' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '她的汉语说得很好, 我的发音 _____ 她。', options: ['A.不如', 'B.没有'], answer: 'A' }, { question: '我建议你别去看那个演出, 我已经看过了, 很 _____ 。', options: ['A.倒霉', 'B.糟糕'], answer: 'B' }, { question: '最后老师的话 _____ 他改变了主意。', options: ['A.促进', 'B.促使'], answer: 'B' }, { question: '阳台、卧室的整体感觉都不错。但是桌子摆这儿, 明显不 _____ 。', options: ['A.合理', 'B.有理'], answer: 'A' }] }
    ]
},

// ============================================================
// L30 – 竞争让市场更高效
// ============================================================
{
    id: 'L30',
    title: '竞争让市场更高效',
    content: `西班牙人特别喜欢吃沙丁鱼。但沙丁鱼对离开大海后的环境极不适应，运输就成了问题。鱼上岸后，过不了多久就会死去。而死掉的沙丁鱼口感很差，作为商品销售，价格就会便宜很多。如果上岸时沙丁鱼还活着，鱼的卖价可以涨很多倍。
为了延长沙丁鱼的存活期，减少经济损失，渔民们想了很多办法，但情况仍然没有得到太大的改善。后来一位渔民无意中发现了一种巧妙而实用的方法：把几条沙丁鱼的天敌鲇鱼放进装鱼的设备中。因为鲇鱼是食肉鱼，无法和沙丁鱼和平共处，它会四处游动寻找小鱼吃，对沙丁鱼构成威胁。为了逃避天敌，沙丁鱼自然会不断地加速游动，从而保持了旺盛的生命力，存活的比例大大提高。
看到这里，你有什么感想和体会呢？其实，这在经济学上被称为"鲇鱼效应"。鲇鱼效应对于市场经济以及现代企业管理都有着重要的启发作用。这个概念的核心是：一个市场如果能采取一种措施，刺激企业活跃起来，就能使企业获得足够的活力，在市场中积极参与竞争而不至于落后，同时这样反过来又能促使市场更为高效。
从本质上说，"鲇鱼效应"使得企业和员工产生一种危机感，其实就是一种压力效应。很多研究发现，适度的压力有利于我们保持良好的状态，更加有助于挖掘我们的潜力，从而提高个人的工作效率。比如运动员每到参加比赛，尤其是决赛时，一定要将自己调整到接近最佳状态，让自己感到适度的压力，如果他不紧张、没压力感，则不利于出成绩。因此，"鲇鱼效应"的确对挖掘员工潜力、提高企业活力具有积极的意义。`,
    vocab: [
        { chinese: '沙丁鱼', pinyin: 'shādīngyú', english: 'sardine', pos: 'noun' },
        { chinese: '运输', pinyin: 'yùnshū', english: 'to transport, to convey', pos: 'verb' },
        { chinese: '岸', pinyin: 'àn', english: 'bank (of a river, lake, etc.), shore, coast', pos: 'noun' },
        { chinese: '商品', pinyin: 'shāngpǐn', english: 'goods, commodity', pos: 'noun' },
        { chinese: '延长', pinyin: 'yáncháng', english: 'to prolong, to lengthen', pos: 'verb' },
        { chinese: '存活', pinyin: 'cúnhuó', english: 'to survive, to exist', pos: 'verb' },
        { chinese: '改善', pinyin: 'gǎishàn', english: 'to improve, to make sth. better', pos: 'verb' },
        { chinese: '无意', pinyin: 'wúyì', english: 'accidentally, inadvertently', pos: 'adv' },
        { chinese: '巧妙', pinyin: 'qiǎomiào', english: 'ingenious, clever', pos: 'adj' },
        { chinese: '实用', pinyin: 'shíyòng', english: 'practical', pos: 'adj' },
        { chinese: '天敌', pinyin: 'tiāndí', english: 'natural enemy', pos: 'noun' },
        { chinese: '鲇鱼', pinyin: 'niányú', english: 'catfish', pos: 'noun' },
        { chinese: '设备', pinyin: 'shèbèi', english: '(referring to a container in this text) equipment, device', pos: 'noun' },
        { chinese: '和平', pinyin: 'hépíng', english: 'peaceful', pos: 'adj' },
        { chinese: '构成', pinyin: 'gòuchéng', english: 'to compose, to form, to pose', pos: 'verb' },
        { chinese: '逃避', pinyin: 'táobì', english: 'to escape, to evade', pos: 'verb' },
        { chinese: '不断', pinyin: 'búduàn', english: 'continuously, unceasingly', pos: 'adv' },
        { chinese: '旺盛', pinyin: 'wàngshèng', english: 'exuberant, vibrant', pos: 'adj' },
        { chinese: '比例', pinyin: 'bǐlì', english: 'proportion, scale', pos: 'noun' },
        { chinese: '感想', pinyin: 'gǎnxiǎng', english: 'impressions, thoughts', pos: 'noun' },
        { chinese: '体会', pinyin: 'tǐhuì', english: 'feeling, understanding', pos: 'noun' },
        { chinese: '概念', pinyin: 'gàiniàn', english: 'concept, notion', pos: 'noun' },
        { chinese: '核心', pinyin: 'héxīn', english: 'core, kernel', pos: 'noun' },
        { chinese: '刺激', pinyin: 'cìjī', english: 'to stimulate, to excite', pos: 'verb' },
        { chinese: '活力', pinyin: 'huólì', english: 'vigor, vitality', pos: 'noun' },
        { chinese: '落后', pinyin: 'luòhòu', english: 'to fall behind, to lag behind', pos: 'verb' },
        { chinese: '本质', pinyin: 'běnzhì', english: 'essence, nature, intrinsic quality', pos: 'noun' },
        { chinese: '员工', pinyin: 'yuángōng', english: 'staff, employee', pos: 'noun' },
        { chinese: '危机', pinyin: 'wēijī', english: 'crisis', pos: 'noun' },
        { chinese: '有利', pinyin: 'yǒulì', english: 'beneficial, advantageous', pos: 'adj' },
        { chinese: '挖掘', pinyin: 'wājué', english: 'to dig, to unearth', pos: 'verb' },
        { chinese: '潜力', pinyin: 'qiánlì', english: 'potential', pos: 'noun' },
        { chinese: '决赛', pinyin: 'juésài', english: 'final, final match', pos: 'noun' },
        { chinese: '接近', pinyin: 'jiējìn', english: 'to approach, to be close to', pos: 'verb' },
        { chinese: '佳', pinyin: 'jiā', english: 'good, fine', pos: 'adj' },
        { chinese: '的确', pinyin: 'díquè', english: 'indeed, really', pos: 'adv' },
    ],
    notes: [
        { title: '无意', content: '"无意",动词,意思是"不愿、没有打算"。还是副词,意思是"不是故意的",常说"无意中……"。', examples: ['他无意伤害任何人。', '我无意打扰您,不过我可以跟您谈一会儿吗?', '后来一位渔民无意中发现了一种巧妙而实用的方法。', '她在收拾花园时,无意地找到了这只耳环。'], type: 'grammar' },
        { title: '有利', content: '"有利",形容词意思是"有好处、有帮助"。常用"有利于"表示对某人或某事物有好处。', examples: ['高高的个子、漂亮的外表,都是他的有利条件。', '很多研究发现,适度的压力有利于我们保持良好的状态,……', '笑能促进心肺活动,改善肌肉紧张状况,对睡眠也是有利的。'], type: 'grammar' },
        { title: '的确', content: '"的确",副词,意思是"完全确实,实在"。可以重叠为"的确的确"。', examples: ['因此,"鲇鱼效应"的确对挖掘员工潜力、提高企业活力具有积极的正面意义。', '他的确是我所教过的学生中最聪明的。', '咱们总裁选择李阳负责的的确确有些冒险,因为他太年轻了。'], type: 'grammar' },
        { title: '接近 — 靠近', content: '接近可以搭配表示具体的人、事物、时间、地点和数量等,也可搭配抽象事物；靠近一般不能用于时间、数量方面,一般不能搭配抽象事物。', examples: ['这个地方接近/靠近北极地区，夏季白天很长，天亮得也很早。', '接近下午一点时，救护车终于赶到了。', '经过努力，现在我们已经越来越接近年初定下的销售目标了。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：实用 接近 落后 逃避 构成 延长', items: [{ blank: '中国的发展和强大不会对任何人 _____ 威胁。', answer: '构成' }, { blank: '遇到困难不应该 _____,应该积极地面对。', answer: '逃避' }, { blank: '由于报名的考生太多,学校决定适当 _____ 报名时间。', answer: '延长' }, { blank: '公司在产品包装、宣传推广和销售等方面积累了相当丰富、_____ 的经验。', answer: '实用' }, { blank: '中国各地区经济发展水平不平衡,中西部 _____ 于东南沿海地区。', answer: '落后' }, { blank: '参加本届运动会的运动员人数 _____ 一万人。', answer: '接近' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '你听谁说刘方要结婚了?消息 _____ 吗?', options: ['A.的确', 'B.确实'], answer: 'B' }, { question: '主任临时有点儿事,下午的会 _____ 到明天了。', options: ['A.延长', 'B.推迟'], answer: 'B' }, { question: '让孩子 _____ 到自己的意见受到尊重,这一点很重要。', options: ['A.体会', 'B.感想'], answer: 'A' }, { question: '他 _____ 就看不见这些美丽的花呀。', options: ['A.本质', 'B.根本'], answer: 'B' }] }
    ]
},

// ============================================================
// L31 – 登门槛效应
// ============================================================
{
    id: 'L31',
    title: '登门槛效应',
    content: `一个朋友在报社当编辑。一天他去请假，他先问领导："您今天心情好吗？"领导说："怎么了？"朋友答："嗯，如果您心情好，我就说件事；心情不好就改天再说。"领导有了兴趣，假，就这样轻易地请好了。
不得不说，这位朋友很会利用"登门槛效应"来处理问题。
心理学家曾做过"登门槛技术"的现场实验。他们派人到两个社区，劝人们在屋前立一块"小心驾驶"的圆形标志。在第一个社区，研究人员直接向人们提出要求，结果很多人表示拒绝，接受率仅为17%。在第二个社区，研究人员把同样的事情分成两个步骤：先向大家出示一份赞成安全驾驶的请愿书，请求他们在上面签字，几周后再提出立牌要求，这次接受者竟然达到了55%。第一个步骤的签字是很容易的，几乎所有人都照做了，大家可能都没意识到，这个小小的"登门槛行为"对接下来的决定产生了重要影响。
日常生活中也是这样。当你想要求某人做某件较大的事情，又担心对方不愿意做时，可以先向他/她提出做一件同类型的、比较容易的事。比如你想与一个女孩谈恋爱，如果一开始就迫切地提出要跟她约会，女孩可能会犹豫，甚至表现得很冷淡；如果你说"饭总是要吃的吧，一起吃饭吧"，她答应了，那接下来是去看电影还是泡酒吧都无所谓了。你想让同事帮你值班或写报告什么的，直接说八成儿会被拒绝，把事情模糊化，"能不能帮个小忙"，"不会占用你很多时间"，台阶一铺，事情就容易多了……
你可能会说，这些小动作会让人觉得你很狡猾。但是不得不承认，有了这些小动作的帮助，别人的确更愿意接受你的请求。有时候，当你自认为了不起时，别人通常觉得你这人不过如此；可是当你放低身段时，会缩短与人的距离，别人并不会看不起你，反而会觉得你为人谦虚。实践证明，第二种人得到的总是比第一种人更多。`,
    vocab: [
        { chinese: '门槛', pinyin: 'ménkǎn', english: 'threshold', pos: 'noun' },
        { chinese: '报社', pinyin: 'bàoshè', english: 'newspaper office, headquarters of a newspaper', pos: 'noun' },
        { chinese: '编辑', pinyin: 'biānjí', english: 'editor', pos: 'noun' },
        { chinese: '嗯', pinyin: 'ǹg', english: 'used to indicate positive response', pos: 'int' },
        { chinese: '轻易', pinyin: 'qīngyì', english: 'easy, effortless', pos: 'adj' },
        { chinese: '处理', pinyin: 'chǔlǐ', english: 'to handle, to deal with', pos: 'verb' },
        { chinese: '社区', pinyin: 'shèqū', english: 'community', pos: 'noun' },
        { chinese: '劝', pinyin: 'quàn', english: 'to try to persuade', pos: 'verb' },
        { chinese: '圆', pinyin: 'yuán', english: 'round, circular', pos: 'adj' },
        { chinese: '标志', pinyin: 'biāozhì', english: 'sign, mark', pos: 'noun' },
        { chinese: '出示', pinyin: 'chūshì', english: 'to show, to produce', pos: 'verb' },
        { chinese: '赞成', pinyin: 'zànchéng', english: 'to agree with, to approve of', pos: 'verb' },
        { chinese: '请愿书', pinyin: 'qǐngyuànshū', english: 'petition', pos: 'noun' },
        { chinese: '恋爱', pinyin: 'liànài', english: '(romantic) love', pos: 'noun' },
        { chinese: '迫切', pinyin: 'pòqiè', english: 'urgent, pressing, eager', pos: 'adj' },
        { chinese: '犹豫', pinyin: 'yóuyù', english: 'hesitant', pos: 'adj' },
        { chinese: '冷淡', pinyin: 'lěngdàn', english: 'cold, indifferent', pos: 'adj' },
        { chinese: '无所谓', pinyin: 'wúsuǒwèi', english: 'to not care, to not mind, to not take seriously', pos: 'verb' },
        { chinese: '值班', pinyin: 'zhí bān', english: 'to be on duty or shift', pos: 'verb' },
        { chinese: '报告', pinyin: 'bàogào', english: 'report', pos: 'noun' },
        { chinese: '八成(儿)', pinyin: 'bāchéng(r)', english: 'most probably, most likely; eighty percent', pos: 'adv' },
        { chinese: '模糊', pinyin: 'móhú', english: 'blurred, indistinct, vague', pos: 'adj' },
        { chinese: '狡猾', pinyin: 'jiǎohuá', english: 'crafty, cunning', pos: 'adj' },
        { chinese: '了不起', pinyin: 'liǎobuqǐ', english: 'great, amazing', pos: 'adj' },
        { chinese: '身段', pinyin: 'shēnduàn', english: 'posture, manner, attitude', pos: 'noun' },
        { chinese: '缩短', pinyin: 'suōduǎn', english: 'to shorten', pos: 'verb' },
        { chinese: '看不起', pinyin: 'kànbuqǐ', english: 'to look down upon, to despise', pos: 'verb' },
        { chinese: '谦虚', pinyin: 'qiānxū', english: 'modest', pos: 'adj' },
        { chinese: '实践', pinyin: 'shíjiàn', english: 'to put into practice', pos: 'verb' },
    ],
    notes: [
        { title: '嗯', content: '"嗯",叹词。读ng表示疑问；读ng表示感觉意外或认为不该是这样；读ng表示答应或认同。', examples: ['嗯?不是28号,难道是我记错了?', '嗯!你的房间为什么这么冷?', '嗯,如果您心情好,我就说件事;心情不好就改天再说。'], type: 'grammar' },
        { title: '轻易', content: '"轻易",形容词,意思是"简单容易"。也可做副词,表示处理事情态度不慎重,随随便便。', examples: ['领导有了兴趣,假,就这样轻易地请好了。', '任何胜利都不是轻易得到的,背后都要付出艰辛的努力。', '他这个人的特点,是从不轻易决定,也不轻易转变。'], type: 'grammar' },
        { title: '轻易 — 容易', content: '轻易侧重做事轻松,不费力气；容易表示事情本身的内容不复杂,也表示发生某种变化的可能性大。', examples: ['她从小学习就好，高考时很轻易地考上了名牌大学，接着又读了研究生。', '今天的考试特别容易，我半个小时就答完了。', '他最近心情不好，容易发脾气。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：迫切 无所谓 了不起 标志 处理 赞成', items: [{ blank: '每次比赛之前,我都要仔细记一些比赛线路周围的 _____ 。', answer: '标志' }, { blank: '大家都不 _____ 让刘研去负责上海的项目。', answer: '赞成' }, { blank: '平时很多问题都是他去 _____ 的,别人根本不会。', answer: '处理' }, { blank: '如果新工作有发展空间,工资低一点儿也 _____ 。', answer: '无所谓' }, { blank: '公司 _____ 需要开发出适合亚洲市场的新产品。', answer: '迫切' }, { blank: '不就是买了个新手机吗?有什么 _____ 的。', answer: '了不起' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '没想到,主任的态度很 _____,不同意他去。', options: ['A.冷淡', 'B.清淡'], answer: 'A' }, { question: '当经理有什么 _____ 的。', options: ['A.了不起', 'B.不得了'], answer: 'A' }, { question: '你自己一个人去花园里玩儿,妈妈 _____ 了吗?', options: ['A.赞成', 'B.同意'], answer: 'B' }, { question: '挺好的工作为什么要辞职?你怎么这么 _____ 啊?', options: ['A.糊涂', 'B.模糊'], answer: 'A' }] }
    ]
},

// ============================================================
// L32 – 身边的环保
// ============================================================
{
    id: 'L32',
    title: '身边的环保',
    content: `如果你觉得地球上的一点儿小污染没什么关系，那你可就大错特错了！环境污染会危害动物、植物以及人类自身。
有些生活在过去的动物，你今天再也看不到了，植物也面临着同样的危险。动植物的消失，部分原因是由于自然界的变化，比如洪水、地震等改变了它们生活的环境，但更大的原因则是人类对自然的破坏——有些地区的森林已经几乎被人砍光了，很多河流被污染，不再适合鱼类生存，有的地区原本是草原，如今已变为沙漠……从国际环保组织公布的数据可知，地球上一半以上的动植物正在消失，这是真实的情况，一点儿也不夸张。
人类自身也饱受污染的危害。有些地区地表水已污染，地下水又被过量使用，水资源短缺问题就连科学家们也不知道该如何解决，目前世界上有17%的人无法享用干净的饮用水，而每年死于与空气污染有关的疾病的人比死于车祸的还要多。这些数据确实令人不安。
一部分环境污染是由工业农业生产活动造成的，例如，大型工厂生产过程中，有的会产生大量废水；有的要大量燃烧煤炭，从而产生大量废气和废物。还有一部分污染和我们的日常生活密切相关，汽车尾气就是其中之一。此外，垃圾也会对环境造成严重的损害。
幸运的是，越来越多的人敏感地认识到了环境问题的严重，并自觉地投入到了保护地球的行动中。生产中，增加环保设施，减少污染物排放，调整能源消费结构，逐步向可再生能源转变；而在日常生活中，改变生活习惯，尽量减少生活垃圾，做到垃圾分类。同时，尽量多骑自行车，多选择公共交通，少使用私家车。这些为此付出努力的人们令人尊敬，取得的成绩也令人鼓舞。
地球是人类共同的家园，我们应该把它看作一个属于自己的大房间。房间脏了，消极的逃避和不符合实际的幻想都不能解决问题，为保持它的卫生每一个人都应付出行动，做出贡献。人类的命运由我们自己掌握，改变要靠我们自己。`,
    vocab: [
        { chinese: '消失', pinyin: 'xiāoshī', english: 'to disappear, to vanish', pos: 'verb' },
        { chinese: '洪水', pinyin: 'hóngshuǐ', english: 'flood', pos: 'noun' },
        { chinese: '地震', pinyin: 'dìzhèn', english: 'earthquake', pos: 'noun' },
        { chinese: '破坏', pinyin: 'pòhuài', english: 'to destroy, to damage', pos: 'verb' },
        { chinese: '砍', pinyin: 'kǎn', english: 'to cut, to chop, to fell', pos: 'verb' },
        { chinese: '生存', pinyin: 'shēngcún', english: 'to live, to subsist', pos: 'verb' },
        { chinese: '沙漠', pinyin: 'shāmò', english: 'desert', pos: 'noun' },
        { chinese: '公布', pinyin: 'gōngbù', english: 'to announce, to make public', pos: 'verb' },
        { chinese: '数据', pinyin: 'shùjù', english: 'data', pos: 'noun' },
        { chinese: '真实', pinyin: 'zhēnshí', english: 'real, actual', pos: 'adj' },
        { chinese: '夸张', pinyin: 'kuāzhāng', english: 'exaggerated', pos: 'adj' },
        { chinese: '资源', pinyin: 'zīyuán', english: 'resource', pos: 'noun' },
        { chinese: '车祸', pinyin: 'chēhuò', english: 'traffic accident', pos: 'noun' },
        { chinese: '不安', pinyin: 'bùān', english: 'upset, disturbed', pos: 'adj' },
        { chinese: '工业', pinyin: 'gōngyè', english: 'industry', pos: 'noun' },
        { chinese: '农业', pinyin: 'nóngyè', english: 'agriculture', pos: 'noun' },
        { chinese: '生产', pinyin: 'shēngchǎn', english: 'to produce, to manufacture', pos: 'verb' },
        { chinese: '大型', pinyin: 'dàxíng', english: 'large-scale', pos: 'adj' },
        { chinese: '工厂', pinyin: 'gōngchǎng', english: 'factory', pos: 'noun' },
        { chinese: '废', pinyin: 'fèi', english: 'waste, useless', pos: 'adj' },
        { chinese: '燃烧', pinyin: 'ránshāo', english: 'to burn, to combust', pos: 'verb' },
        { chinese: '煤炭', pinyin: 'méitàn', english: 'coal', pos: 'noun' },
        { chinese: '密切', pinyin: 'mìqiè', english: 'close, intimate', pos: 'adj' },
        { chinese: '尾气', pinyin: 'wěiqì', english: 'exhaust gas, vehicle emission', pos: 'noun' },
        { chinese: '幸运', pinyin: 'xìngyùn', english: 'lucky, fortunate', pos: 'adj' },
        { chinese: '敏感', pinyin: 'mǐngǎn', english: 'sensitive, susceptible', pos: 'adj' },
        { chinese: '自觉', pinyin: 'zìjué', english: 'conscious, on one\'s own initiative', pos: 'adj' },
        { chinese: '设施', pinyin: 'shèshī', english: 'installation, facilities', pos: 'noun' },
        { chinese: '能源', pinyin: 'néngyuán', english: 'energy resource', pos: 'noun' },
        { chinese: '逐步', pinyin: 'zhúbù', english: 'gradually, step by step', pos: 'adv' },
        { chinese: '尽量', pinyin: 'jǐnliàng', english: 'to the best of one\'s abilities, to the greatest extent', pos: 'adv' },
        { chinese: '私(人)', pinyin: 'sī(rén)', english: 'private', pos: 'adj' },
        { chinese: '尊敬', pinyin: 'zūnjìng', english: 'to respect, to esteem', pos: 'verb' },
        { chinese: '鼓舞', pinyin: 'gǔwǔ', english: 'to encourage, to inspire', pos: 'verb' },
        { chinese: '消极', pinyin: 'xiāojí', english: 'passive, inactive', pos: 'adj' },
        { chinese: '幻想', pinyin: 'huànxiǎng', english: 'fantasy, illusion', pos: 'noun' },
        { chinese: '贡献', pinyin: 'gòngxiàn', english: 'contribution; to contribute, to devote', pos: 'n/v' },
        { chinese: '命运', pinyin: 'mìngyùn', english: 'fate, destiny', pos: 'noun' },
        { chinese: '掌握', pinyin: 'zhǎngwò', english: 'to take charge of, to control', pos: 'verb' },
    ],
    notes: [
        { title: '密切', content: '"密切",形容词,可以表示关系近。也可以表示对问题等重视、仔细、周到。还可以是动词,意思是"使关系近"。', examples: ['还有一部分污染和我们的日常生活密切相关。', '刘医生密切地观察着李妈妈病情的发展。', '这条铁路的建成,大大密切了西南地区与首都的联系。'], type: 'grammar' },
        { title: '尽量', content: '"尽量",副词,表示努力在一定范围内达到最大限度。', examples: ['同时,尽量多骑自行车,多选择公共交通,少使用私家车。', '老年人要尽量少吃油炸食品。', '为了节约能源,请大家都尽量使用节能电器。'], type: 'grammar' },
        { title: '逐步', content: '"逐步",表示一步一步地,多用于人为的情况,一般不能修饰形容词性词语。', examples: ['云计算应用市场规模正在逐步扩大。', '……调整能源消费结构,逐步向可再生能源转变;', '记者了解到,现在受灾群众已逐步恢复了正常的生产生活。'], type: 'grammar' },
        { title: '鼓励 — 鼓舞', content: '鼓励侧重激励对方从事某种活动,主语多是人或组织；鼓舞侧重受到某种影响而精神振奋,主语多是事物。', examples: ['吸烟有害健康，你不阻止他，怎么还鼓励呢？', '新产品的研制成功极大地鼓舞了科技人员。', '近些年,国家越来越鼓励大学生毕业后开办自己的公司。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：鼓舞 公布 消失 幻想 不安 幸运', items: [{ blank: '小时候, 他常 _____ 着自己有一天也能成为一名导演。', answer: '幻想' }, { blank: '船翻了, 他很 _____ 地抱住一根木头, 游到一个小岛上。', answer: '幸运' }, { blank: '大赛的作品将被放在网上, 由网友打分, 比赛结果于四月十五日 _____ 。', answer: '公布' }, { blank: '谈判的成功给了他极大的 _____ 。', answer: '鼓舞' }, { blank: '接到电话, 她感到有些 _____, 急忙连夜赶回家中。', answer: '不安' }, { blank: '记录、保存将要 _____ 的事物是摄影非常重要的作用。', answer: '消失' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '虽然我不同意你的看法,但我还是 _____ 你的选择。', options: ['A.尊敬', 'B.尊重'], answer: 'B' }, { question: '作品充分地表达了作者内心 _____ 的情感。', options: ['A.真实', 'B.确实'], answer: 'A' }, { question: '那个城市的基础 _____ 还不够完善。', options: ['A.设施', 'B.设备'], answer: 'A' }, { question: '这次考试能否通过,我实在没什么 _____ 。', options: ['A.把握', 'B.掌握'], answer: 'A' }] }
    ]
},

// ============================================================
// L33 – 以堵治堵——缓解交通有妙招
// ============================================================
{
    id: 'L33',
    title: '以堵治堵——缓解交通有妙招',
    content: `城市汽车的数量迅速增长，最初还被视为是社会发展、经济繁荣的体现。但很快人们就发现了问题。随着车流量的增加，道路变得格外拥挤，堵车在大城市中已经成了家常便饭。
解决交通拥堵的问题就要减少单位面积道路内的汽车数量，新建或加宽道路被公认为最基本的方法。但事实证明这只是我们美好的主观愿望，道路扩建的速度远远跟不上车流量增加的速度，面积的增加并未使道路空出空间来，甚至还会无形之中鼓励更多的司机开车上路，使得市中心的道路更加拥挤。
那么，如何根治交通拥堵呢？这里我们不妨听听佩·詹森的故事。
詹森一到欧洲环境保护署交通部工作，就接到了研究如何解决城市拥堵问题的任务。于是，他开始展开调查，研究收集上来的数据，归纳问题特点，并虚心咨询了有关专家。
九月中旬的一天早晨，詹森照常提前出门赶在早高峰之前去交通部。他看到一个健身的人慢跑通过一个有过街天桥的路口时，为图省事没上天桥，而是横穿马路。结果，他被一辆车撞倒在地，虽然最后他只是受了点轻伤，而且有保险可以赔偿，但司机还是被吓得不轻。
不过这件事倒是给了詹森启发：开车出行是为了省时省力，但如果情况相反呢？他决定要改变市民出行的观念，反其道而行之——让城市先堵起来，给司机制造麻烦，以堵治堵。
经过多次努力，政府批准了他提出的改革措施，比如，增设红绿灯，让车辆不得不走走停停；在主要十字路口取消地下通道，让行人从地下重返地面；在购物广场、商务大厦的附近不建停车场等。同时，大力发展公共交通。
半年过去了，虽然市民们有些抱怨，但效果非常明显，自愿放弃开私家车出门的人越来越多。这也难怪，与其堵在路上浪费时间和汽油，污染环境，倒不如改乘公交出行。这样一来，道路拥堵大为缓解。
城市本是为人而建，如今却被汽车占有，詹森的目标很明确，就是期待能够解放城市，使之更适合人类生活。`,
    vocab: [
        { chinese: '缓解', pinyin: 'huǎnjiě', english: 'to alleviate, to ease up', pos: 'verb' },
        { chinese: '招(儿)', pinyin: 'zhāo(r)', english: 'trick, move, method', pos: 'noun' },
        { chinese: '繁荣', pinyin: 'fánróng', english: 'prosperous, thriving', pos: 'adj' },
        { chinese: '体现', pinyin: 'tǐxiàn', english: 'to manifest, to reflect', pos: 'verb' },
        { chinese: '拥挤', pinyin: 'yōngjǐ', english: 'crowded, congested', pos: 'adj' },
        { chinese: '家常', pinyin: 'jiācháng', english: 'daily life of a family', pos: 'noun' },
        { chinese: '面积', pinyin: 'miànjī', english: 'area, space', pos: 'noun' },
        { chinese: '宽', pinyin: 'kuān', english: 'wide, broad', pos: 'adj' },
        { chinese: '主观', pinyin: 'zhǔguān', english: 'subjective', pos: 'adj' },
        { chinese: '扩(大)', pinyin: 'kuò(dà)', english: 'to enlarge, to expand, to broaden', pos: 'verb' },
        { chinese: '根治', pinyin: 'gēnzhì', english: 'to cure once and for all', pos: 'verb' },
        { chinese: '不妨', pinyin: 'bùfáng', english: 'might as well', pos: 'adv' },
        { chinese: '展开', pinyin: 'zhǎnkāi', english: 'to launch, to set off, to carry out', pos: 'verb' },
        { chinese: '归纳', pinyin: 'guīnà', english: 'to infer, to sum up', pos: 'verb' },
        { chinese: '虚心', pinyin: 'xūxīn', english: 'open-minded, modest', pos: 'adj' },
        { chinese: '咨询', pinyin: 'zīxún', english: 'to consult, to seek advice', pos: 'verb' },
        { chinese: '中旬', pinyin: 'zhōngxún', english: 'middle ten days of a month', pos: 'noun' },
        { chinese: '照常', pinyin: 'zhàocháng', english: 'as usual', pos: 'adv' },
        { chinese: '健身', pinyin: 'jiànshēn', english: 'to keep fit, to work out', pos: 'verb' },
        { chinese: '图', pinyin: 'tú', english: 'to covet, to be after', pos: 'verb' },
        { chinese: '受(伤)', pinyin: 'shòu(shāng)', english: 'to be hurt, to be injured', pos: 'verb' },
        { chinese: '保险', pinyin: 'bǎoxiǎn', english: 'insurance', pos: 'noun' },
        { chinese: '赔偿', pinyin: 'péicháng', english: 'to compensate, to indemnify', pos: 'verb' },
        { chinese: '政府', pinyin: 'zhèngfǔ', english: 'government', pos: 'noun' },
        { chinese: '批准', pinyin: 'pīzhǔn', english: 'to ratify, to approve', pos: 'verb' },
        { chinese: '改革', pinyin: 'gǎigé', english: 'to reform', pos: 'verb' },
        { chinese: '取消', pinyin: 'qǔxiāo', english: 'to cancel, to call off', pos: 'verb' },
        { chinese: '行人', pinyin: 'xíngrén', english: 'pedestrian', pos: 'noun' },
        { chinese: '广场', pinyin: 'guǎngchǎng', english: 'square, plaza', pos: 'noun' },
        { chinese: '商务', pinyin: 'shāngwù', english: 'business affairs', pos: 'noun' },
        { chinese: '大厦', pinyin: 'dàshà', english: 'large building, mansion', pos: 'noun' },
        { chinese: '自愿', pinyin: 'zìyuàn', english: 'voluntary', pos: 'adj' },
        { chinese: '难怪', pinyin: 'nánguài', english: 'to be understandable, to be reasonable', pos: 'verb' },
        { chinese: '与其', pinyin: 'yǔqí', english: '(would rather...) than, rather than', pos: 'conj' },
        { chinese: '汽油', pinyin: 'qìyóu', english: 'gasoline', pos: 'noun' },
        { chinese: '明确', pinyin: 'míngquè', english: 'clear and definite, explicit', pos: 'adj' },
        { chinese: '期待', pinyin: 'qīdài', english: 'to look forward to', pos: 'verb' },
        { chinese: '解放', pinyin: 'jiěfàng', english: 'to liberate, to free', pos: 'verb' },
    ],
    notes: [
        { title: '照常', content: '"照常",动词,意思是"跟平常一样"。还是副词,表示情况继续不变。', examples: ['虽然战争临近,但这里的日常生活,一切照常。', '大火对东区的商业活动没有造成大的影响,区内商业活动照常。', '在东方广场的迎新活动照常举行。', '九月中旬的一天早晨,詹森照常提前出门赶在早高峰之前去交通部。'], type: 'grammar' },
        { title: '难怪', content: '"难怪",动词,意思是"不应当批评或抱怨",带有理解或原谅的语气。还是副词,表示明白了原因,对某种情况就不再觉得奇怪了。', examples: ['这也难怪,他每天那么忙,哪儿有时间操心孩子的事啊!', '这也难怪,与其堵在路上浪费时间和汽油,污染环境,倒不如改乘公交出行。', '你的抽屉真乱,难怪总是找不到东西。'], type: 'grammar' },
        { title: '与其', content: '"与其",连词,比较两种需要选择的情况时,"与其"用在放弃的一面,后面常与"不如""宁可"等搭配使用。', examples: ['与其说是采访,不如说是向他学习。', '与其找个不认真的小时工,我宁可自己打扫。', '这也难怪,与其堵在路上浪费时间和汽油,污染环境,倒不如改乘公交出行。'], type: 'grammar' },
        { title: '表现 — 体现', content: '表现侧重反映人或事物的某种风格、感情、态度等；体现强调某种现象、性质或思想、精神等通过某人或事物具体表现出来。', examples: ['这部电影表现/体现出鲜明的时代特点。', '他总是乐呵呵的，对什么事都表现得很乐观。', '不同文化的差异在语言特别是词语上体现得最突出。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：保险 缓解 赔偿 拥挤 咨询 展开', items: [{ blank: '每当体育馆有比赛举行，周围的交通就会出现 _____ 情况。', answer: '拥挤' }, { blank: '手术有风险，小明父母 _____ 了许多专家后，还是决定做。', answer: '咨询' }, { blank: '为了赢得顾客，双方一定会在服务方面 _____ 竞争。', answer: '展开' }, { blank: '小李办事太马虎，你派他去可不太 _____ 。', answer: '保险' }, { blank: '车的问题已经处理好了，保险公司正在办理 _____ 手续。', answer: '赔偿' }, { blank: '道路修通后，灾民饮水困难的问题得到了 _____ 。', answer: '缓解' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '学校规定,旷课达到60节以上的学生 _____ 其考试的资格。', options: ['A.取消', 'B.消失'], answer: 'A' }, { question: '汽油明天要涨价了, 加油站又有车在排队加油呢。', options: ['A.难怪', 'B.难道'], answer: 'A' }, { question: '一个好的领导能 _____ 听取不同的意见。', options: ['A.谦虚', 'B.心虚'], answer: 'A' }, { question: '调查发现,有60%的人 _____ 表示愿意选择公交出行。', options: ['A.明确', 'B.清楚'], answer: 'A' }] }
    ]
},

// ============================================================
// L34 – 鸟儿的护肤术
// ============================================================
{
    id: 'L34',
    title: '鸟儿的护肤术',
    content: `大家都接触过鸟儿吧？那你知道鸟儿最重要的特征是什么吗？是有翅膀会飞？还是吃昆虫？
作为一只鸟儿，不管是天空中飞的，陆地上走的，或者能入水的，都必须拥有羽毛。没错儿，区分鸟儿和其他动物的唯一特征就是羽毛，而不是会不会飞！羽毛的作用很多，既可以保暖，又可以保护皮肤；羽毛上的颜色和斑还能充当保护色；当然，更关键的是，羽毛有助于飞行；甚至还有一些鸟儿的部分羽毛有"触觉"。总之，在鸟儿的生活中，羽毛充当着十分重要的角色。所以，鸟儿非常爱惜羽毛，每天都会花很长时间来保养自己的"羽衣"。
整理羽毛是保养的基本功，它们只要有时间，就会情不自禁地背过头去，反复地啄着羽毛，就像随身带了一把梳子梳头发一样，顺便上上油，让羽毛更光滑。另外，鸟儿在理毛的时候，还会抓出一点儿寄生虫。
毫无疑问，洗澡也是保养的一大基本项目。不过，鸟儿洗澡用不着肥皂，而且不同种类的鸟儿选择的"澡堂"也不一样，概括来说，就是以方便为原则。比如，海鸟在岛屿上生活，就会选择海水；知更鸟喜欢路旁的浅水坑；寒带的鸟呢，因为江河池塘不好找，只好以雪代水；而老鹰的洗澡方式更是直接，它们会在雨中张开双翅痛快地迎接洗礼！沙浴也是一些鸟儿喜欢的保养方式。所谓沙浴，就是用沙子洗澡，它们之所以放弃了用水洗澡，在很大程度上和它们的生活环境有关，它们大多生活在沙漠等干燥的环境，爱在地面上活动。
另外，睡眠是鸟儿们最佳的保养方式，虽然我们很少看到睡眠中的鸟儿，那是因为它们通常会寻找一处秘密的地方休息。大多数鸟儿1天大约睡8小时，有些鸟儿差不多要睡1天，而另一些鸟儿几乎一点儿觉也不用睡。`,
    vocab: [
        { chinese: '接触', pinyin: 'jiēchù', english: 'to contact, to get in touch with', pos: 'verb' },
        { chinese: '特征', pinyin: 'tèzhēng', english: 'feature, characteristic', pos: 'noun' },
        { chinese: '翅膀', pinyin: 'chìbǎng', english: 'wing', pos: 'noun' },
        { chinese: '昆虫', pinyin: 'kūnchóng', english: 'insect', pos: 'noun' },
        { chinese: '天空', pinyin: 'tiānkōng', english: 'sky', pos: 'noun' },
        { chinese: '区分', pinyin: 'qūfēn', english: 'to distinguish, to differentiate', pos: 'verb' },
        { chinese: '唯一', pinyin: 'wéiyī', english: 'only, sole', pos: 'adj' },
        { chinese: '斑', pinyin: 'bān', english: 'spot, speckle, stripe', pos: 'noun' },
        { chinese: '充当', pinyin: 'chōngdāng', english: 'to serve as, to play the part of', pos: 'verb' },
        { chinese: '总之', pinyin: 'zǒngzhī', english: 'in short, in brief', pos: 'conj' },
        { chinese: '角色', pinyin: 'juésè', english: 'role, part', pos: 'noun' },
        { chinese: '爱惜', pinyin: 'àixī', english: 'to cherish, to treasure', pos: 'verb' },
        { chinese: '保养', pinyin: 'bǎoyǎng', english: 'to take good care of, to maintain', pos: 'verb' },
        { chinese: '反复', pinyin: 'fǎnfù', english: 'repeatedly, over and over again', pos: 'adv' },
        { chinese: '啄', pinyin: 'zhuó', english: 'to peck', pos: 'verb' },
        { chinese: '随身', pinyin: 'suíshēn', english: '(to carry/take...) with one, personally', pos: 'adj' },
        { chinese: '梳子', pinyin: 'shūzi', english: 'comb', pos: 'noun' },
        { chinese: '光滑', pinyin: 'guānghuá', english: 'smooth, glossy', pos: 'adj' },
        { chinese: '抓', pinyin: 'zhuā', english: 'to grab, to seize', pos: 'verb' },
        { chinese: '寄生', pinyin: 'jìshēng', english: 'to live on another animal or plant, to be parasitic', pos: 'verb' },
        { chinese: '肥皂', pinyin: 'féizào', english: 'soap', pos: 'noun' },
        { chinese: '种类', pinyin: 'zhǒnglèi', english: 'kind, category', pos: 'noun' },
        { chinese: '概括', pinyin: 'gàikuò', english: 'brief and to the point; to summarize, to sum up', pos: 'adj/v' },
        { chinese: '岛屿', pinyin: 'dǎoyǔ', english: 'island', pos: 'noun' },
        { chinese: '知更鸟', pinyin: 'zhīgēngniǎo', english: 'robin, redbreast', pos: 'noun' },
        { chinese: '坑', pinyin: 'kēng', english: 'pit, hollow', pos: 'noun' },
        { chinese: '池塘', pinyin: 'chítáng', english: 'pond', pos: 'noun' },
        { chinese: '老鹰', pinyin: 'lǎoyīng', english: 'eagle, hawk', pos: 'noun' },
        { chinese: '痛快', pinyin: 'tòngkuài', english: 'to one\'s heart\'s content', pos: 'adj' },
        { chinese: '迎接', pinyin: 'yíngjiē', english: 'to receive, to greet, to welcome', pos: 'verb' },
        { chinese: '洗礼', pinyin: 'xǐlǐ', english: 'baptism, washing ceremony', pos: 'noun' },
        { chinese: '沙子', pinyin: 'shāzi', english: 'sand', pos: 'noun' },
        { chinese: '干燥', pinyin: 'gānzào', english: 'dry, arid', pos: 'adj' },
        { chinese: '秘密', pinyin: 'mìmì', english: 'secret', pos: 'adj/n' },
    ],
    notes: [
        { title: '总之', content: '"总之",连词,概括前面的内容,总的来说。', examples: ['暑假我可能去上海、南京,还有杭州,总之,想去南方几个城市转转。', '总之,网络的确带给我们以前无法想象的方便,但同时它也带来了一定的危害。', '总之,在鸟儿的生活中,羽毛充当着十分重要的角色。'], type: 'grammar' },
        { title: '动词+过', content: '表示通过动作,人或物体改变方向；或表示通过动作,人或物体移动位置。', examples: ['他转过身,一句话也不说。', '……它们只要有时间,就会情不自禁地背过头去,反复地啄着羽毛,……', '接过书的那一刻,老王突然明白了自己失败的原因。'], type: 'grammar' },
        { title: '动词+开', content: '表示舒展。', examples: ['猴子突然站了起来,张开手臂,抱住了管理员。', '《清明上河图》在我们的面前慢慢展开。', '而老鹰的洗澡方式更是直接,它们会在雨中张开双翅痛快地迎接洗礼!'], type: 'grammar' },
        { title: '反复 — 重复', content: '反复是副词,一遍一遍地；重复是动词,指又一次做同样的事情。', examples: ['它们只要一有时间，就会情不自禁地背过头去，反复地啄着羽毛。', '我没听清，请你再重复一遍。', '这种病容易反复。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：昆虫 秘密 概括 光滑 痛快 唯一', items: [{ blank: '那件事将是我一生中的 _____ 遗憾。', answer: '唯一' }, { blank: '李将军这次去北京的行动是 _____ 的。', answer: '秘密' }, { blank: '你好容易来一趟,我们今晚一定要喝个 _____ 。', answer: '痛快' }, { blank: '有些 _____ 和鸟类一样有翅膀。', answer: '昆虫' }, { blank: '经常使用我们的肥皂,您的皮肤将变得更加 _____ 。', answer: '光滑' }, { blank: '这次会议的精神可以 _____ 为三点。', answer: '概括' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '我们要 _____ 粮食,不要浪费。', options: ['A.爱惜', 'B.爱护'], answer: 'A' }, { question: '她总是 _____ 带着伞,说"不怕一万,就怕万一"', options: ['A.随手', 'B.随身'], answer: 'B' }, { question: '警察一把把小偷给 _____ 住了。', options: ['A.拿', 'B.抓'], answer: 'B' }, { question: '这个地区的动植物 _____ 多,数量大。', options: ['A.种类', 'B.类型'], answer: 'A' }] }
    ]
},

// ============================================================
// L35 – 植物会出汗
// ============================================================
{
    id: 'L35',
    title: '植物会出汗',
    content: `炎热的夏天，踢完一场球赛，每个队员都已经是汗如雨下。如果这个时候，能到大树下歇一歇，喝口凉开水，吃个冰激凌，放松放松肌肉，缓解一下疲劳，那一定是件美事，可以很快恢复活力。不过，你知道吗，我们之所以能在大树下享受这种湿润荫凉，也是因为大树在"出汗"呢！人体要保持相对稳定的温度，一旦温度上升，大脑就会指挥我们的身体赶快出汗，这时所有汗腺开始工作，汗水就从毛孔里冒了出来。大树出的"汗"，通常是从叶片的气孔里冒出来的，不过，这种"出汗"可不是为了降低温度，而是为了运输养分。
我们都知道这样的常识——植物的根会吸收养分和水分，但是你有没有想过，植物是怎么控制这些成分，把它们运输到十几米甚至上百米的树梢的呢？
最初人们认为大树是通过毛细作用来提水的。所谓"毛细作用"，简单来说，就是水会顺着很细很细的管子向上"爬"，我们在家可以用一个比较细的玻璃管体验一下。玻璃管越细，水爬升的高度就越高。可是，经过测验计算发现，以大树输送管道的尺寸产生的毛细作用，根本无法把水分送到几十米高的地方。
实际上，大树利用的是枝干顶端的那些叶片。叶子通过不停地向空气中释放水汽，迫使树干中的水分自动前来补充，这样节节传递，就像是把树根吸收的水分给抽了上来。因为跟蒸腾作用有关，这种特殊的提升力就被称为"蒸腾拉力"。不过，这个大树内部的供水系统具体的运转状况是怎么样的，它们遵守的是一种什么样的秩序，为什么会产生如此巨大的拉力，到目前还是个谜。`,
    vocab: [
        { chinese: '炎热', pinyin: 'yánrè', english: 'scorching, burning hot', pos: 'adj' },
        { chinese: '歇', pinyin: 'xiē', english: 'to rest, to take a rest', pos: 'verb' },
        { chinese: '开水', pinyin: 'kāishuǐ', english: 'boiled water', pos: 'noun' },
        { chinese: '冰激凌', pinyin: 'bīngjīlíng', english: 'ice cream', pos: 'noun' },
        { chinese: '肌肉', pinyin: 'jīròu', english: 'muscle', pos: 'noun' },
        { chinese: '恢复', pinyin: 'huīfù', english: 'to recover, to regain', pos: 'verb' },
        { chinese: '湿润', pinyin: 'shīrùn', english: 'moist, humid', pos: 'adj' },
        { chinese: '荫凉', pinyin: 'yīnliáng', english: 'shady and cool', pos: 'adj' },
        { chinese: '指挥', pinyin: 'zhǐhuī', english: 'to command, to direct', pos: 'verb' },
        { chinese: '赶快', pinyin: 'gǎnkuài', english: 'at once, hurriedly', pos: 'adv' },
        { chinese: '汗腺', pinyin: 'hànxiàn', english: 'sweat gland', pos: 'noun' },
        { chinese: '毛孔', pinyin: 'máokǒng', english: 'pore', pos: 'noun' },
        { chinese: '冒', pinyin: 'mào', english: 'to emit, to give off, to send out', pos: 'verb' },
        { chinese: '片', pinyin: 'piàn', english: 'flat and thin piece', pos: 'noun' },
        { chinese: '常识', pinyin: 'chángshí', english: 'common knowledge', pos: 'noun' },
        { chinese: '根', pinyin: 'gēn', english: 'root', pos: 'noun' },
        { chinese: '吸收', pinyin: 'xīshōu', english: 'to absorb, to take in', pos: 'verb' },
        { chinese: '控制', pinyin: 'kòngzhì', english: 'to control, to take command of', pos: 'verb' },
        { chinese: '成分', pinyin: 'chéngfèn', english: 'element, component, ingredient', pos: 'noun' },
        { chinese: '梢', pinyin: 'shāo', english: 'tip, thin end of a twig, etc.', pos: 'noun' },
        { chinese: '管子', pinyin: 'guǎnzi', english: 'tube, pipe', pos: 'noun' },
        { chinese: '玻璃', pinyin: 'bōli', english: 'glass', pos: 'noun' },
        { chinese: '测验', pinyin: 'cèyàn', english: 'to test', pos: 'verb' },
        { chinese: '根本', pinyin: 'gēnběn', english: '(often used in the negative) at all, simply', pos: 'adv' },
        { chinese: '枝干', pinyin: 'zhīgàn', english: 'branch, limb', pos: 'noun' },
        { chinese: '释放', pinyin: 'shìfàng', english: 'to release, to emit', pos: 'verb' },
        { chinese: '自动', pinyin: 'zìdòng', english: 'voluntarily, spontaneously', pos: 'adv' },
        { chinese: '补充', pinyin: 'bǔchōng', english: 'to supplement, to replenish', pos: 'verb' },
        { chinese: '抽', pinyin: 'chōu', english: 'to draw, to obtain by drawing', pos: 'verb' },
        { chinese: '蒸腾', pinyin: 'zhēngténg', english: '(of steam) to rise, to vaporize', pos: 'verb' },
        { chinese: '特殊', pinyin: 'tèshū', english: 'special, particular', pos: 'adj' },
        { chinese: '内部', pinyin: 'nèibù', english: 'inside, interior, inner part', pos: 'noun' },
        { chinese: '系统', pinyin: 'xìtǒng', english: 'system', pos: 'noun' },
        { chinese: '状况', pinyin: 'zhuàngkuàng', english: 'condition, situation, state', pos: 'noun' },
        { chinese: '秩序', pinyin: 'zhìxù', english: 'order, orderly state', pos: 'noun' },
    ],
    notes: [
        { title: '赶快', content: '"赶快",副词,意思是"抓紧时间、加快速度"。', examples: ['我下个月要搬家,得赶快找房子。', '这份材料下午开会要用,你赶快把它复印一下。', '……一旦温度上升,大脑就会指挥我们的身体赶快出汗,……'], type: 'grammar' },
        { title: '片', content: '"片",名词,平而薄的东西,一般不是太大。还是量词,用于成片的东西;也用于声音、景色等。', examples: ['瓶子里装着满满的石头、玻璃碎片和沙子。', '大树们出的"汗",通常是从叶片的气孔里冒出来的,……', '窗外有一棵大树,秋风中,叶子一片片地掉落下来。'], type: 'grammar' },
        { title: '根本', content: '"根本",名词,事物最重要的部分。形容词,意思是"主要的、最重要的、起决定作用的"。副词,表示从头到尾、始终,多用于否定句中。', examples: ['教育是国家的根本。', '这个办法只能救急,不能从根本上解决问题。', '可是,经过测验计算发现,以大树输送管道的尺寸产生的毛细作用,根本无法把水分送到几十米高的地方。'], type: 'grammar' },
        { title: '特殊 — 特别', content: '特殊多用于书面语；特别口语和书面语均可使用,还可做副词。', examples: ['因为跟蒸腾作用有关，这种特殊的提升力就被称为"蒸腾拉力"。', '她穿衣服总是很特别。', '我特别喜欢学中文，尤其是汉字。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：测验 根本 内部 疲劳 系统 自动', items: [{ blank: '有时候,睡觉并不一定能缓解 _____ 。', answer: '疲劳' }, { blank: '你的电脑太慢了,应该去给 _____ 做一下升级。', answer: '系统' }, { blank: '其实他是位盲人, _____ 看不见你的动作。', answer: '根本' }, { blank: '楼下新装了一台 _____ 售货机。', answer: '自动' }, { blank: '一位心理学家找来两个7岁的孩子进行一项心理 _____ 。', answer: '测验' }, { blank: '这是我们公司 _____ 的问题,我们自己来解决吧。', answer: '内部' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '这是你第几次错了?!怎么不 _____ 教训呢?', options: ['A.吸取', 'B.吸收'], answer: 'A' }, { question: '你太激动了,最好 _____ 一下你的情绪。', options: ['A.限制', 'B.控制'], answer: 'B' }, { question: '是他 _____ 提出要去参加这次比赛的。', options: ['A.自动', 'B.主动'], answer: 'B' }, { question: '今天的比赛 _____ 良好,没有球迷闹事。', options: ['A.秩序', 'B.规则'], answer: 'A' }] }
    ]
},

// ============================================================
// L36 – 老舍与养花
// ============================================================
{
    id: 'L36',
    title: '老舍与养花',
    content: `作家老舍先生爱花，他养的花很多，满满摆了一院子。可除非是那些好种易活、自己会奋斗的花草，否则他是不养的。因为他知道北京的气候对养花来说，不算很好，想把南方的名花养活并非易事。
老舍把养花当作一种生活乐趣。他不在乎花开得大小好坏，只要开花，他就高兴。每天老舍像好朋友似的照管着花草。工作的时候，经常写几十个字，就到院中去转转，瞧瞧这棵，看看那朵，有时拿起剪刀给它们剪剪枝，有时蹲下捡几块小石头放在花盆里做点儿装饰，然后回到屋中再写一会儿，然后再出去，就这样脑力和体力很好地结合，身心也得到放松。
写作是件艰苦的工作，养花也是如此。有时赶上狂风暴雨，情况紧急，他就得劳驾全家人抢救花草。几百盆花，要很快地抢到屋里去，累得腰酸腿疼，热汗直流。第二天，天气好了，又得一盆盆地搬出去。可是，他并不抱怨，在他看来，任何事都要有付出，不然怎么会有回报？这是生活的真理。
一来二去，他慢慢地总结出一些养花的经验：有的花喜干，就别多浇水；有的花喜欢潮湿的环境，就别放在太阳地里。给花换盆剪枝施肥的活儿他越做越熟练，花生病长虫他也知道如何应付了。看着院子里那鲜艳的花朵，老舍自豪地说，"不是乱吹，这就是知识啊！多得些知识，一定不是坏事。"
老舍很有爱心，更懂得快乐要分享。每到昙花开放的时候，他就约上几位朋友来家里赏花庆祝。花分根了，一棵分为几棵，他会毫无保留地送给朋友们。看着友人高兴地拿走自己的劳动果实，老舍心里十分欢喜。有一次，送牛奶的小伙子进门就夸"好香"！这让老舍先生感到格外高兴。
当然，也有伤心的时候。一年夏天，下了暴雨，邻居家的墙倒了，菊花被砸死了一百多棵，这下可把老舍难受坏了，一连几天人们都看不到他脸上的笑容。
"有喜有悲，有笑有泪"，这是老舍对养花、对生活的体验。"我不知道花草们受我的照顾，感谢我不感谢，反正我要感谢它们。"老舍在自己的文章中这样写道。从中我们不难看出老舍先生对大自然的热爱，对生活的热爱。`,
    vocab: [
        { chinese: '养', pinyin: 'yǎng', english: 'to raise, to keep, to grow', pos: 'verb' },
        { chinese: '除非', pinyin: 'chúfēi', english: 'only if, unless', pos: 'conj' },
        { chinese: '奋斗', pinyin: 'fèndòu', english: 'to fight, to struggle, to strive', pos: 'verb' },
        { chinese: '乐趣', pinyin: 'lèqù', english: 'joy, pleasure', pos: 'noun' },
        { chinese: '在乎', pinyin: 'zàihu', english: 'to care, to mind', pos: 'verb' },
        { chinese: '朵', pinyin: 'duǒ', english: 'used for flowers and clouds', pos: 'measure' },
        { chinese: '剪刀', pinyin: 'jiǎndāo', english: 'scissors', pos: 'noun' },
        { chinese: '捡', pinyin: 'jiǎn', english: 'to pick up, to collect', pos: 'verb' },
        { chinese: '装饰', pinyin: 'zhuāngshì', english: 'decoration', pos: 'noun' },
        { chinese: '结合', pinyin: 'jiéhé', english: 'to combine, to integrate', pos: 'verb' },
        { chinese: '暴雨', pinyin: 'bàoyǔ', english: 'rainstorm', pos: 'noun' },
        { chinese: '紧急', pinyin: 'jǐnjí', english: 'urgent, emergent', pos: 'adj' },
        { chinese: '劳驾', pinyin: 'láojià', english: 'to trouble sb. (to do sth.)', pos: 'verb' },
        { chinese: '抢救', pinyin: 'qiǎngjiù', english: 'to rescue, to save', pos: 'verb' },
        { chinese: '腰', pinyin: 'yāo', english: 'waist', pos: 'noun' },
        { chinese: '直', pinyin: 'zhí', english: 'continuously, straight', pos: 'adv' },
        { chinese: '不然', pinyin: 'bùrán', english: 'or else, otherwise', pos: 'conj' },
        { chinese: '回报', pinyin: 'huíbào', english: 'to repay, to requite', pos: 'verb' },
        { chinese: '真理', pinyin: 'zhēnlǐ', english: 'truth', pos: 'noun' },
        { chinese: '浇', pinyin: 'jiāo', english: 'to water, to pour (liquid on sth.)', pos: 'verb' },
        { chinese: '潮湿', pinyin: 'cháoshī', english: 'wet, moist', pos: 'adj' },
        { chinese: '施肥', pinyin: 'shī féi', english: 'to apply fertilizer', pos: 'verb' },
        { chinese: '熟练', pinyin: 'shúliàn', english: 'skilled, practiced', pos: 'adj' },
        { chinese: '应付', pinyin: 'yìngfu', english: 'to handle, to cope with', pos: 'verb' },
        { chinese: '鲜艳', pinyin: 'xiānyàn', english: 'bright-colored', pos: 'adj' },
        { chinese: '自豪', pinyin: 'zìháo', english: 'proud', pos: 'adj' },
        { chinese: '吹', pinyin: 'chuī', english: 'to boast, to brag', pos: 'verb' },
        { chinese: '爱心', pinyin: 'àixīn', english: 'love, compassion', pos: 'noun' },
        { chinese: '分享', pinyin: 'fēnxiǎng', english: 'to share (good things such as joy and rights)', pos: 'verb' },
        { chinese: '昙花', pinyin: 'tánhuā', english: 'broad-leaved epiphyllum', pos: 'noun' },
        { chinese: '庆祝', pinyin: 'qìngzhù', english: 'to celebrate', pos: 'verb' },
        { chinese: '保留', pinyin: 'bǎoliú', english: 'to reserve, to save', pos: 'verb' },
        { chinese: '菊花', pinyin: 'júhuā', english: 'chrysanthemum', pos: 'noun' },
        { chinese: '砸', pinyin: 'zá', english: 'to crush, to smash', pos: 'verb' },
        { chinese: '悲(伤)', pinyin: 'bēi(shāng)', english: 'sad, sorrowful', pos: 'adj' },
        { chinese: '反正', pinyin: 'fǎnzhèng', english: '(used to indicate the same result despite different circumstances) anyway, no matter what', pos: 'adv' },
        { chinese: '热爱', pinyin: 'rèài', english: 'to love ardently', pos: 'verb' },
    ],
    notes: [
        { title: '除非', content: '"除非",连词,表示唯一的条件,相当于"只有",后面常跟"才、否则、不然"搭配使用。也可做介词,表示不计算在内,相当于"除了"。', examples: ['可除非是那些好种易活、自己会奋斗的花草,否则他是不养的。', '除非急需一大笔钱,我才会考虑卖了这房子。', '这种机器,除非李阳,没人修得好。'], type: 'grammar' },
        { title: '直', content: '"直",做副词可以表示一直、径直、直接,后接单音节动词。还可以表示(动作、行为)连续不停地、不断地。', examples: ['这趟车可以直达北京,非常方便。', '直到今天,我也不明白他当时为什么发那么大脾气。', '几百盆花,要很快地抢到屋里去,累得腰酸腿疼,热汗直流。'], type: 'grammar' },
        { title: '反正', content: '"反正",副词,表示情况虽然不同但结果并无区别。还表示坚决肯定的语气。', examples: ['不管你们谁去,反正我不会去。', '我不知道花草们受我的照顾,感谢我不感谢,反正我要感谢它们。', '你别再说了,反正我是不会考虑的。'], type: 'grammar' },
        { title: '应付 — 处理', content: '应付侧重表示采取适当的办法来对待人或事；处理侧重强调解决问题。', examples: ['依我看，以他现有的经验应付/处理不了目前的工作。', '他们会想方设法说服你，你准备好怎么应付他们了吗？', '严重的环境污染使人们深思该如何处理好人与自然的关系。'], type: 'comparison' }
    ],
    exercises: [
        { type: 'fill', question: '选择合适的词语填空：熟练 结合 不然 自豪 庆祝 在乎', items: [{ blank: '我们的产品改善了许多人的生活，这是我们非常 _____ 的事情。', answer: '自豪' }, { blank: '这项规定是 _____ 了我校的实际情况而制定的。', answer: '结合' }, { blank: '老李对儿子面试没被录取的事显得满不 _____ 。', answer: '在乎' }, { blank: '国庆节期间，本市会举行大规模的 _____ 活动。', answer: '庆祝' }, { blank: '多亏了这条铁路，_____ 这么多煤炭怎么运出去？', answer: '不然' }, { blank: '我觉得你们的动作好像还不太 _____,还得多练习练习。', answer: '熟练' }] },
        { type: 'choice', question: '选择正确答案：', items: [{ question: '一连取得两场胜利, 李岩 _____ 得不得了, 以为冠军非他莫属了。', options: ['A.自豪', 'B.骄傲'], answer: 'B' }, { question: '对于他们这种做法, 我 _____ 自己的意见。', options: ['A.保留', 'B.保存'], answer: 'A' }, { question: '看到五星红旗在赛场上升起, 我的眼圈 _____ 了。', options: ['A.潮湿', 'B.湿润'], answer: 'B' }, { question: '他是个工作狂, 生活中 _____ 工作还是工作。', options: ['A.除非', 'B.除了'], answer: 'B' }] }
    ]
},
]);

// Alias for app.js to work with RAW_LESSONS
const RAW_LESSONS = HSK_DATA;
