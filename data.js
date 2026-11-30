const MATCHES = [
  {
    id: 'm1',
    day: '01',
    difficulty: 1,
    tag: 'FITNESS',
    unit: 'B1U3',
    title: 'Teenage Striker Steals the Show',
    titleZh: '少年前锋，一战成名',
    deck: 'A 17-year-old academy player scores twice on his first start — and shows how fitness, diet and recovery shape a modern striker.',
    date: '2026-11-20',
    minutes: '5 分钟',
    xp: 80,
    focus: '体育词汇 + 附加疑问句 + 比赛报道细节阅读',
    knowledge: ['cne_h024', 'cne_h025', 'cne_h028'],
    junior: 'cne_j109',
    paragraphs: [
      'On Saturday, 17-year-old Leo Marsh made his debut for the first team — and scored twice in a 3–1 win. The striker joined the club’s academy at nine, where coaches rebuilt his fitness after a serious knee injury.',
      'Marsh follows a strict diet and does extra muscle work every morning. “He is fitter than most players his age,” said the head coach. “He is calm, hungry and ready to learn.”',
      'The club says Marsh will stay with the first team for the rest of the season. For a teenager who once watched matches from the stands, the journey has only just begun.'
    ],
    glossary: [
      { word: 'fitness', phonetic: '/ˈfɪtnəs/', pos: 'n.', zh: '体能；健康状况', example: 'Coaches rebuilt his fitness after a serious injury.' },
      { word: 'injury', phonetic: '/ˈɪndʒəri/', pos: 'n.', zh: '伤病；损伤', example: 'He recovered from a serious knee injury.' },
      { word: 'diet', phonetic: '/ˈdaɪət/', pos: 'n.', zh: '饮食；日常饮食', example: 'Marsh follows a strict diet.' },
      { word: 'muscle', phonetic: '/ˈmʌsl/', pos: 'n.', zh: '肌肉', example: 'He does extra muscle work every morning.' },
      { word: 'academy', phonetic: '/əˈkædəmi/', pos: 'n.', zh: '青训营；学院', example: 'He joined the club’s academy at the age of nine.' },
      { word: 'striker', phonetic: '/ˈstraɪkə(r)/', pos: 'n.', zh: '前锋', example: 'The striker scored twice in a 3–1 win.' }
    ],
    questions: [
      { type: 'meaning', word: 'fitness', skillId: 'cne_h024', options: ['体能；健康状况', '合同', '看台', '转会费'], answer: 0, explain: 'fitness 指身体状态和体能。coaches rebuilt his fitness 就是教练帮他恢复体能。', note: 'fitness 是本单元的核心名词，常和 build、improve、recover 搭配。' },
      { type: 'meaning', word: 'injury', skillId: 'cne_h024', options: ['伤病；损伤', '进球', '阵型', '裁判'], answer: 0, explain: 'injury 指受伤。a serious knee injury 就是严重的膝伤。', note: 'injury 常与 serious、minor、knee 搭配；动词是 injure。' },
      { type: 'cloze', text: 'Marsh scored twice, ___?', skillId: 'cne_h025', options: ['didn’t he', 'did he', 'wasn’t he', 'isn’t he'], answer: 0, explain: '陈述句是肯定的过去时，附加问句要用 didn’t + 主语。', note: '附加疑问句要“前肯后否、前否后肯”，助动词和时态与主句一致。' },
      { type: 'cloze', text: 'The players can’t train today, ___?', skillId: 'cne_h025', options: ['can they', 'can’t they', 'do they', 'don’t they'], answer: 0, explain: '主句是否定式 can’t，附加问句要用肯定的 can they。', note: '看到 can’t、isn’t、didn’t 等否定形式，后面就用肯定形式。' },
      { type: 'reading', prompt: 'How many goals did Marsh score on his first start?', promptZh: 'Marsh 第一次首发进了几个球？', skillId: 'cne_h028', options: ['One', 'Two', 'Three', 'None'], answer: 1, explain: '原文说 “scored twice in a 3–1 win”，twice 就是两个球。', note: '读比赛短文先找结果和关键数字：比分、进球数、时间。' },
      { type: 'reading', prompt: 'What did the coach say about Marsh’s fitness?', promptZh: '教练怎样评价 Marsh 的体能？', skillId: 'cne_h028', options: ['He is fitter than most players his age.', 'He needs to rest for a month.', 'He is too young to train.', 'He should change clubs.'], answer: 0, explain: '原文引用教练的话：“He is fitter than most players his age.”', note: '引号里的评价往往是阅读题的答案依据；注意比较级 fitter。' },
      { type: 'cloze', text: 'Marsh is ___ than most players his age.', skillId: 'cne_j109', options: ['fit', 'fitter', 'fittest', 'more fit'], answer: 1, explain: 'than 前面要用比较级；fit 的比较级是 fitter。', note: '初中衔接：单音节形容词通常加 -er；以重读闭音节结尾时双写辅音，如 fit → fitter。' },
      { type: 'meaning', word: 'diet', skillId: 'cne_h024', options: ['饮食；日常饮食', '训练场', '替补席', '奖杯'], answer: 0, explain: 'diet 指日常饮食。follow a strict diet 就是严格控制饮食。', note: 'diet 不只是“减肥餐”，也可以指运动员的日常饮食结构。' }
    ]
  },
  {
    id: 'm2',
    day: '02',
    difficulty: 2,
    tag: 'COURAGE',
    unit: 'X3U4',
    title: 'Late Comeback Stuns the Champions',
    titleZh: '补时扳平，冠军也慌了',
    deck: 'Two goals down, ten minutes left, and a captain who refused to accept defeat: a lesson in adversity and courage.',
    date: '2026-11-21',
    minutes: '6 分钟',
    xp: 95,
    focus: '逆境与勇气词汇 + 用 do 强调谓语 + 读逆境短文',
    knowledge: ['cne_h210', 'cne_h212', 'cne_h215'],
    junior: 'cne_j100',
    paragraphs: [
      'City looked beaten. With ten minutes left, they were 2–0 down, and the champions were in control. The club had survived a difficult week after two defeats, and their captain, Ada Lowe, later admitted that the team had faced real adversity.',
      'Then a goal from substitute Ben Okafor gave City hope. In injury time, Lowe scored the equaliser with a header. The stadium exploded.',
      'City did not win, but the 2–2 draw felt like a victory. “We did keep believing,” Lowe said. “Courage is not the absence of despair. It is the decision to keep going.” It was a comeback that fans will remember for years.'
    ],
    glossary: [
      { word: 'adversity', phonetic: '/ədˈvɜːsəti/', pos: 'n.', zh: '逆境；困难', example: 'The team had faced real adversity.' },
      { word: 'courage', phonetic: '/ˈkʌrɪdʒ/', pos: 'n.', zh: '勇气', example: 'Courage is not the absence of despair.' },
      { word: 'despair', phonetic: '/dɪˈspeə(r)/', pos: 'n.', zh: '绝望', example: 'Courage is not the absence of despair.' },
      { word: 'survive', phonetic: '/səˈvaɪv/', pos: 'v.', zh: '挺过；幸存', example: 'The club had survived a difficult week.' },
      { word: 'comeback', phonetic: '/ˈkʌmbæk/', pos: 'n.', zh: '逆转；翻盘', example: 'It was a comeback that fans will remember.' },
      { word: 'equaliser', phonetic: '/ˈiːkwəlaɪzə(r)/', pos: 'n.', zh: '扳平比分的进球', example: 'Lowe scored the equaliser with a header.' }
    ],
    questions: [
      { type: 'meaning', word: 'adversity', skillId: 'cne_h210', options: ['逆境；困难', '冠军', '替补席', '转会费'], answer: 0, explain: 'adversity 指逆境、困难。the team had faced real adversity 就是球队经历了真正的逆境。', note: 'adversity 常与 face、overcome、in the face of 搭配。' },
      { type: 'meaning', word: 'courage', skillId: 'cne_h210', options: ['勇气', '绝望', '伤病', '战术'], answer: 0, explain: 'courage 指勇气。Courage is not the absence of despair 是队长的核心观点。', note: 'courage 是不可数名词；形容词是 courageous。' },
      { type: 'cloze', text: 'We ___ keep believing until the final whistle.', skillId: 'cne_h212', options: ['did', 'do', 'does', 'done'], answer: 0, explain: '用 did 强调过去发生的谓语动词 keep，表示“确实一直……”。', note: 'do/does/did 强调谓语时，后面接动词原形；这里叙述过去，所以用 did。' },
      { type: 'cloze', text: 'The captain ___ score the equaliser in injury time.', skillId: 'cne_h212', options: ['did', 'does', 'do', 'was'], answer: 0, explain: '句子叙述过去，用 did 强调谓语 score，后面用原形。', note: '强调句中的 did 不改变时态；真正谓语仍用原形。' },
      { type: 'reading', prompt: 'What was the final score?', promptZh: '比赛的最终比分是多少？', skillId: 'cne_h215', options: ['1–0', '2–0', '2–2', '3–1'], answer: 2, explain: '原文说 the 2–2 draw，所以最终比分是 2 比 2。', note: '读逆境短文先抓住结果，再看他如何评价这个结果。' },
      { type: 'reading', prompt: 'What does Lowe mean by “Courage is not the absence of despair”?', promptZh: 'Lowe 说“勇气不是没有绝望”是什么意思？', skillId: 'cne_h215', options: ['You can feel despair and still keep going.', 'Courage means never feeling afraid.', 'Despair is stronger than courage.', 'The team should stop playing.'], answer: 0, explain: '她的意思是：勇气不是不绝望，而是即使绝望也决定继续前进。', note: '读逆境短文要区分事实和作者强调的观点；引号中的转折往往是主旨。' },
      { type: 'cloze', text: 'City ___ 2–0 down with ten minutes left.', skillId: 'cne_j100', options: ['was', 'were', 'are', 'be'], answer: 1, explain: '叙述过去的状态用一般过去时；主语 City 指球队，复数意义，用 were。', note: '初中衔接：一般过去时叙述过去发生的比赛、经历；be 动词过去式是 was/were。' },
      { type: 'meaning', word: 'despair', skillId: 'cne_h210', options: ['绝望', '希望', '勇气', '庆祝'], answer: 0, explain: 'despair 指绝望。the absence of despair 就是“没有绝望”。', note: 'despair 可作名词或动词；in despair 表示“绝望地”。' }
    ]
  },
  {
    id: 'm3',
    day: '03',
    difficulty: 2,
    tag: 'HERITAGE',
    unit: 'B2U1',
    title: 'Rovers Women Reach Their First Final',
    titleZh: '女足闯进队史首个决赛',
    deck: 'A 120-year-old club, a protected wooden stand and a first women’s final: the night Rovers turned history into momentum.',
    date: '2026-11-23',
    minutes: '6 分钟',
    xp: 105,
    focus: '文化遗产词汇 + 非限制性定语从句 + 读遗产说明',
    knowledge: ['cne_h045', 'cne_h047', 'cne_h050'],
    junior: 'cne_j221',
    paragraphs: [
      'Rovers Women are through to their first ever final after a dramatic semifinal on Wednesday. The match finished 1–1, so the tie went to a penalty shootout.',
      'The club was founded in 1902, and its old wooden stand is now protected as part of the city’s heritage. Before the game, fans held up a banner showing the first women’s team from 1971. “We are preserving a story, not just a stadium,” said captain Ada Lowe.',
      'Goalkeeper Mia Chen saved two penalties, and Lowe scored the winning kick. Rovers will face Northside in Saturday’s final at the National Stadium. The old shirts from 1971 are kept as relics in the club museum.'
    ],
    glossary: [
      { word: 'heritage', phonetic: '/ˈherɪtɪdʒ/', pos: 'n.', zh: '遗产；传统', example: 'The old stand is part of the city’s heritage.' },
      { word: 'preserve', phonetic: '/prɪˈzɜːv/', pos: 'v.', zh: '保护；保存', example: 'We are preserving a story, not just a stadium.' },
      { word: 'relic', phonetic: '/ˈrelɪk/', pos: 'n.', zh: '遗物；纪念物', example: 'The old shirts are kept as relics in the club museum.' },
      { word: 'stand', phonetic: '/stænd/', pos: 'n.', zh: '看台', example: 'Its old wooden stand is now protected.' },
      { word: 'semifinal', phonetic: '/ˌsemiˈfaɪnl/', pos: 'n.', zh: '半决赛', example: 'Rovers reached their first final after a dramatic semifinal.' },
      { word: 'shootout', phonetic: '/ˈʃuːtaʊt/', pos: 'n.', zh: '点球决胜', example: 'The tie went to a penalty shootout.' }
    ],
    questions: [
      { type: 'meaning', word: 'heritage', skillId: 'cne_h045', options: ['遗产；传统', '转会费', '伤病', '阵型'], answer: 0, explain: 'heritage 指从过去传承下来的遗产、传统。the city’s heritage 就是城市遗产。', note: 'heritage 是不可数名词，常见搭配：cultural heritage、protect our heritage。' },
      { type: 'meaning', word: 'preserve', skillId: 'cne_h045', options: ['保护；保存', '庆祝', '训练', '解雇'], answer: 0, explain: 'preserve 指保护、保存，让珍贵的东西继续存在。', note: 'preserve 常与 heritage、tradition、food 搭配；名词是 preservation。' },
      { type: 'cloze', text: 'The old wooden stand, ___ is now protected, is part of the city’s heritage.', skillId: 'cne_h047', options: ['which', 'that', 'who', 'where'], answer: 0, explain: '逗号后的非限制性定语从句指物，要用 which，不能用 that。', note: '非限制性定语从句用逗号隔开，补充信息；指物用 which，指人用 who。' },
      { type: 'cloze', text: 'Ada Lowe, ___ scored the winning kick, is the captain.', skillId: 'cne_h047', options: ['who', 'which', 'that', 'where'], answer: 0, explain: '先行词 Ada Lowe 是人，非限制性定语从句用 who。', note: '非限制性定语从句不能用 that；指人用 who，指物用 which。' },
      { type: 'reading', prompt: 'What did fans hold up before the game?', promptZh: '赛前球迷举起了什么？', skillId: 'cne_h050', options: ['A banner showing the first women’s team from 1971.', 'A new club trophy.', 'A map of the National Stadium.', 'A photo of the referee.'], answer: 0, explain: '原文说 fans held up a banner showing the first women’s team from 1971。', note: '读遗产说明时，注意时间、地点和物件，它们常是细节题的依据。' },
      { type: 'reading', prompt: 'What does Ada Lowe mean by “We are preserving a story”?', promptZh: 'Ada Lowe 说“我们在保存一个故事”是什么意思？', skillId: 'cne_h050', options: ['The club is keeping its history alive.', 'The team is writing a new rulebook.', 'The stadium is being sold.', 'The fans are leaving the club.'], answer: 0, explain: '她强调俱乐部不只是在保护球场，也是在保存女足和俱乐部的历史。', note: '读遗产说明要区分“保护建筑”和“保存记忆、故事”两层意思。' },
      { type: 'cloze', text: 'The club ___ she supports is 120 years old.', skillId: 'cne_j221', options: ['that', 'what', 'who', 'where'], answer: 0, explain: '先行词 the club 是物，限制性定语从句可以用 that 或 which。', note: '初中衔接：定语从句中，that 可以指人或物；what 不能引导定语从句。' },
      { type: 'meaning', word: 'relic', skillId: 'cne_h045', options: ['遗物；纪念物', '新合同', '训练计划', '比分'], answer: 0, explain: 'relic 指从过去保存下来的遗物、纪念物。the old shirts are relics。', note: 'relic 常指有历史价值的物件；文化遗产语境里常和 preserve 一起出现。' }
    ]
  },
  {
    id: 'm4',
    day: '04',
    difficulty: 2,
    tag: 'LIFESTYLE',
    unit: 'X3U2',
    title: 'New Coach Changes the Habits',
    titleZh: '新教练，新习惯',
    deck: 'A fitter squad, a stricter sleep routine and a healthier lifestyle: how Elena Rossi rebuilt United’s energy.',
    date: '2026-11-25',
    minutes: '6 分钟',
    xp: 110,
    focus: '健康生活词汇 + only/so 倒装 + 读健康短文',
    knowledge: ['cne_h196', 'cne_h198', 'cne_h201'],
    junior: 'cne_j174',
    paragraphs: [
      'New head coach Elena Rossi has brought fresh ideas to United. Since she arrived, the team has changed its formation and started to play with more possession. She also hired a fitness coach, improved the players’ diet and nutrition, and set a stricter sleep routine.',
      'Rossi believes a healthy lifestyle can reduce stress and improve balance in a long season. “You need intensity, but you also need rest,” she said. Only after the fitness coach arrived did the team start winning again. The players began to sleep better, and so did the coaches.',
      'Results have improved: United have won four of their last five matches. Fans are excited, but Rossi warns that the project will take time. “We are building something special,” she added.'
    ],
    glossary: [
      { word: 'lifestyle', phonetic: '/ˈlaɪfstaɪl/', pos: 'n.', zh: '生活方式', example: 'Rossi believes a healthy lifestyle can reduce stress.' },
      { word: 'stress', phonetic: '/stres/', pos: 'n.', zh: '压力', example: 'A healthy lifestyle can reduce stress.' },
      { word: 'routine', phonetic: '/ruːˈtiːn/', pos: 'n.', zh: '日常安排；惯例', example: 'She set a stricter sleep routine.' },
      { word: 'balance', phonetic: '/ˈbæləns/', pos: 'n.', zh: '平衡', example: 'You need balance in a long season.' },
      { word: 'fitness', phonetic: '/ˈfɪtnəs/', pos: 'n.', zh: '体能；健康状况', example: 'She hired a fitness coach.' },
      { word: 'nutrition', phonetic: '/njuˈtrɪʃn/', pos: 'n.', zh: '营养', example: 'The club improved the players’ nutrition.' }
    ],
    questions: [
      { type: 'meaning', word: 'lifestyle', skillId: 'cne_h196', options: ['生活方式', '阵型', '转会费', '看台'], answer: 0, explain: 'lifestyle 指生活方式。a healthy lifestyle 就是健康的生活方式。', note: 'lifestyle 由 life + style 构成；常与 healthy、active、change 搭配。' },
      { type: 'meaning', word: 'stress', skillId: 'cne_h196', options: ['压力', '平衡', '营养', '惯例'], answer: 0, explain: 'stress 指压力。reduce stress 就是减轻压力。', note: 'stress 可作名词或动词；形容词是 stressful。' },
      { type: 'cloze', text: 'Only after the fitness coach arrived ___ the team start winning again.', skillId: 'cne_h198', options: ['did', 'does', 'was', 'had'], answer: 0, explain: 'Only + 状语放句首时，主句要部分倒装：did + 主语 + 动词原形。', note: 'only 倒装：Only after... did + 主语 + 动词原形。倒装只发生在主句。' },
      { type: 'cloze', text: 'The players began to sleep better, and so ___ the coaches.', skillId: 'cne_h198', options: ['did', 'does', 'was', 'had'], answer: 0, explain: 'so + 助动词 + 主语表示“某人也是”，这里叙述过去，用 did。', note: 'so did + 主语 = 某人也做了同样的事；neither did + 主语 = 某人也没有。' },
      { type: 'reading', prompt: 'What did Rossi change besides the formation?', promptZh: '除了阵型，Rossi 还改变了什么？', skillId: 'cne_h201', options: ['The fitness coach, diet and sleep routine.', 'The stadium and ticket price.', 'The league rules.', 'The club’s name.'], answer: 0, explain: '原文说她 hired a fitness coach, improved the players’ diet and set a stricter sleep routine。', note: '读健康短文要区分“战术变化”和“生活习惯变化”，并注意结果。' },
      { type: 'reading', prompt: 'What was the result of the changes?', promptZh: '这些改变带来了什么结果？', skillId: 'cne_h201', options: ['United have won four of their last five matches.', 'United have lost every match.', 'United have scored no goals.', 'United have changed leagues.'], answer: 0, explain: '原文说 United have won four of their last five matches。', note: '读健康短文要找到“改变习惯之后的结果”，通常是数字或成绩。' },
      { type: 'cloze', text: 'Since she arrived, the team ___ changed its routine.', skillId: 'cne_j174', options: ['has', 'have', 'having', 'is'], answer: 0, explain: 'since 引导的时间状语常与现在完成时连用；the team 作整体，用 has。', note: '初中衔接：现在完成时 = have/has + 过去分词，常和 since、for 连用。' },
      { type: 'meaning', word: 'balance', skillId: 'cne_h196', options: ['平衡', '压力', '营养', '体能'], answer: 0, explain: 'balance 指平衡。You need balance in a long season 就是长赛季里需要平衡。', note: 'balance 可作名词或动词；keep a balance between A and B 是常见搭配。' }
    ]
  },
  {
    id: 'm5',
    day: '05',
    difficulty: 3,
    tag: 'PLANET',
    unit: 'X3U3',
    title: 'The Stadium Goes Green',
    titleZh: '球场变绿了',
    deck: 'Solar panels, reusable cups and a climate campaign: which changes actually cut a stadium’s carbon emissions?',
    date: '2026-11-26',
    minutes: '7 分钟',
    xp: 125,
    focus: '环境词汇 + 强调句 + 读环境短文',
    knowledge: ['cne_h203', 'cne_h205', 'cne_h208'],
    junior: 'cne_j209',
    paragraphs: [
      'Greenfield Stadium is trying to become one of Europe’s most sustainable sports venues. This summer, the club installed solar panels on the roof and replaced plastic cups with reusable ones. It also joined a national climate campaign.',
      'The stadium now uses renewable energy for most matches. The club says it has cut carbon emissions by 40% and wants to reduce them further. Fans are encouraged to walk, cycle or take public transport on match days.',
      '“It is the policy, not the slogan, that cuts emissions,” said the environment manager. “If thousands of fans see what is possible, they will take the idea home.” The next test is whether the club can keep the numbers falling.'
    ],
    glossary: [
      { word: 'sustainable', phonetic: '/səˈsteɪnəbl/', pos: 'adj.', zh: '可持续的', example: 'The club wants to become more sustainable.' },
      { word: 'carbon', phonetic: '/ˈkɑːbən/', pos: 'n.', zh: '碳', example: 'The club has cut carbon emissions by 40%.' },
      { word: 'emissions', phonetic: '/ɪˈmɪʃnz/', pos: 'n.', zh: '排放物；排放量', example: 'The policy cuts carbon emissions.' },
      { word: 'renewable', phonetic: '/rɪˈnjuːəbl/', pos: 'adj.', zh: '可再生的', example: 'The stadium uses renewable energy.' },
      { word: 'climate', phonetic: '/ˈklaɪmət/', pos: 'n.', zh: '气候', example: 'The club joined a national climate campaign.' },
      { word: 'transport', phonetic: '/ˈtrænspɔːt/', pos: 'n.', zh: '交通；运输', example: 'Fans are encouraged to take public transport.' }
    ],
    questions: [
      { type: 'meaning', word: 'carbon', skillId: 'cne_h203', options: ['碳', '氧气', '塑料', '电力'], answer: 0, explain: 'carbon 指碳。carbon emissions 就是碳排放。', note: 'carbon 常见搭配：carbon footprint、carbon emissions、low-carbon。' },
      { type: 'meaning', word: 'renewable', skillId: 'cne_h203', options: ['可再生的', '昂贵的', '有限的', '传统的'], answer: 0, explain: 'renewable 指可再生的。renewable energy 包括太阳能、风能等。', note: 'renewable 来自 renew（更新、恢复）；反义是 non-renewable。' },
      { type: 'cloze', text: 'It is the new policy ___ cuts carbon emissions.', skillId: 'cne_h205', options: ['that', 'what', 'who', 'where'], answer: 0, explain: '强调句结构 It is + 被强调部分 + that + 其余部分；这里强调 the new policy。', note: '强调句：It is/was + 被强调部分 + that/who + 其他。去掉结构后句子仍完整。' },
      { type: 'cloze', text: 'It was the club ___ installed solar panels on the roof.', skillId: 'cne_h205', options: ['that', 'what', 'who', 'where'], answer: 0, explain: '被强调部分 the club 是物，强调句用 that。', note: '强调人时 that 或 who 都可以；强调物时用 that。' },
      { type: 'reading', prompt: 'By how much has the club cut carbon emissions?', promptZh: '俱乐部减少了多少碳排放？', skillId: 'cne_h208', options: ['By 14%', 'By 40%', 'By 50%', 'By 100%'], answer: 1, explain: '原文说 it has cut carbon emissions by 40%。', note: '读环境短文先找数据；数字前的 by 表示变化的幅度。' },
      { type: 'reading', prompt: 'What does the environment manager say really cuts emissions?', promptZh: '环保经理认为真正减少排放的是什么？', skillId: 'cne_h208', options: ['The policy, not the slogan.', 'The slogan, not the policy.', 'The plastic cups.', 'The players’ shirts.'], answer: 0, explain: '原文用强调句说：“It is the policy, not the slogan, that cuts emissions.”', note: '读环境短文要区分“口号”和“真正起作用的因素”；强调句常揭示作者立场。' },
      { type: 'cloze', text: 'Solar panels ___ on the roof this summer.', skillId: 'cne_j209', options: ['were installed', 'are installed', 'installed', 'have installed'], answer: 0, explain: '太阳能板是被安装的，且时间是 last summer，用一般过去时被动语态 were installed。', note: '初中衔接：一般过去时被动语态 = was/were + 过去分词；主语 panels 是复数。' },
      { type: 'meaning', word: 'emissions', skillId: 'cne_h203', options: ['排放物；排放量', '可再生资源', '交通方式', '气候协议'], answer: 0, explain: 'emissions 指排放物、排放量，常与 carbon、cut、reduce 搭配。', note: 'emission 可数，常用复数 emissions；动词是 emit。' }
    ]
  },
  {
    id: 'm6',
    day: '06',
    difficulty: 3,
    tag: 'SCIENCE',
    unit: 'X2U1',
    title: 'Testing the Offside Technology',
    titleZh: '越位技术大测试',
    deck: 'Cameras, data and a small sample: what can a football experiment really prove about offside decisions?',
    date: '2026-11-27',
    minutes: '7 分钟',
    xp: 135,
    focus: '科学词汇 + 虚拟语气 + 读科学短文',
    knowledge: ['cne_h153', 'cne_h155', 'cne_h158'],
    junior: 'cne_j192',
    paragraphs: [
      'Last weekend, the league ran a controlled experiment with a new offside system in a match between United and City. The system uses cameras and a computer model to track players’ positions.',
      'The hypothesis was simple: with more data, offside decisions would become faster and more accurate. The first results were promising, but the sample was small. “We need more evidence before we can trust the model completely,” said the project’s lead scientist.',
      'If the sample were larger, the conclusions would be stronger. For now, the technology is only a tool. “The referee still makes the final decision,” she added. The league will collect more data next season.'
    ],
    glossary: [
      { word: 'hypothesis', phonetic: '/haɪˈpɒθəsɪs/', pos: 'n.', zh: '假设', example: 'The hypothesis was simple: more data would help.' },
      { word: 'experiment', phonetic: '/ɪkˈsperɪmənt/', pos: 'n.', zh: '实验', example: 'The league ran a controlled experiment.' },
      { word: 'data', phonetic: '/ˈdeɪtə/', pos: 'n.', zh: '数据', example: 'The league will collect more data next season.' },
      { word: 'evidence', phonetic: '/ˈevɪdəns/', pos: 'n.', zh: '证据', example: 'We need more evidence before we can trust the model.' },
      { word: 'sample', phonetic: '/ˈsɑːmpl/', pos: 'n.', zh: '样本', example: 'The sample was small.' },
      { word: 'accurate', phonetic: '/ˈækjərət/', pos: 'adj.', zh: '准确的', example: 'Offside decisions would become faster and more accurate.' }
    ],
    questions: [
      { type: 'meaning', word: 'hypothesis', skillId: 'cne_h153', options: ['假设', '结论', '实验', '证据'], answer: 0, explain: 'hypothesis 指假设，是科学研究开始时要验证的想法。', note: 'hypothesis 的复数是 hypotheses；常与 test、support 搭配。' },
      { type: 'meaning', word: 'evidence', skillId: 'cne_h153', options: ['证据', '数据', '样本', '模型'], answer: 0, explain: 'evidence 指证据，用来支持或反驳一个结论。', note: 'evidence 是不可数名词；a piece of evidence 表示“一条证据”。' },
      { type: 'cloze', text: 'If the sample ___ larger, the conclusions would be stronger.', skillId: 'cne_h155', options: ['were', 'was', 'is', 'will be'], answer: 0, explain: '与现在事实相反的虚拟条件句：If + 主语 + were，主句用 would + 原形。', note: '虚拟语气中，be 动词常用 were（尤其是正式书面语）。' },
      { type: 'cloze', text: 'If I ___ the referee, I would check the frame again.', skillId: 'cne_h155', options: ['were', 'am', 'was', 'be'], answer: 0, explain: '与现在事实相反，If I were... 是虚拟语气固定形式。', note: 'If I were you 是最常见的虚拟语气句型，用来提建议。' },
      { type: 'reading', prompt: 'What did the system use to track players?', promptZh: '系统用什么来追踪球员？', skillId: 'cne_h158', options: ['Cameras and a computer model.', 'Only the referee’s eyes.', 'A new ball and a whistle.', 'Fans’ mobile phones.'], answer: 0, explain: '原文说 the system uses cameras and a computer model to track players’ positions。', note: '读科学短文要找准“方法”：研究用了什么工具、什么数据。' },
      { type: 'reading', prompt: 'Why does the scientist want more evidence?', promptZh: '科学家为什么需要更多证据？', skillId: 'cne_h158', options: ['Because the sample was small.', 'Because the system was too slow.', 'Because the referee refused to use it.', 'Because the fans did not like it.'], answer: 0, explain: '原文说 the sample was small，并引用科学家的话“We need more evidence”。', note: '读科学短文要注意结论的限度：样本小、时间短，结论就不能说得太满。' },
      { type: 'cloze', text: 'Fans argued ___ the decision was correct.', skillId: 'cne_j192', options: ['that', 'what', 'if', 'whether'], answer: 0, explain: 'argue 后接 that 引导的宾语从句，that 可以省略；这里陈述一个看法。', note: '初中衔接：that 引导宾语从句时只起连接作用，不充当句子成分。' },
      { type: 'meaning', word: 'data', skillId: 'cne_h153', options: ['数据', '假设', '证据', '实验'], answer: 0, explain: 'data 指数据，是研究、分析的基础。collect more data 就是收集更多数据。', note: 'data 常被当作复数或不可数名词；datum 是单数形式，但日常很少用。' }
    ]
  }
];


// 供“导入新闻”自动出题使用的扩展词库
const EXTRA_GLOSSARY = [
  { word: 'transfer', pos: 'n.', zh: '转会；转会窗' },
  { word: 'midfielder', pos: 'n.', zh: '中场球员' },
  { word: 'defender', pos: 'n.', zh: '后卫' },
  { word: 'winger', pos: 'n.', zh: '边锋' },
  { word: 'fixture', pos: 'n.', zh: '比赛；赛程' },
  { word: 'league', pos: 'n.', zh: '联赛' },
  { word: 'trophy', pos: 'n.', zh: '奖杯' },
  { word: 'squad', pos: 'n.', zh: '球队阵容' },
  { word: 'manager', pos: 'n.', zh: '主教练；经理' },
  { word: 'injury', pos: 'n.', zh: '伤病' },
  { word: 'loan', pos: 'n.', zh: '租借' },
  { word: 'promotion', pos: 'n.', zh: '升级' },
  { word: 'relegation', pos: 'n.', zh: '降级' },
  { word: 'draw', pos: 'n.', zh: '平局' },
  { word: 'assist', pos: 'n.', zh: '助攻' },
  { word: 'corner', pos: 'n.', zh: '角球' },
  { word: 'tournament', pos: 'n.', zh: '赛事；锦标赛' },
  { word: 'campaign', pos: 'n.', zh: '赛季征程' },
  { word: 'bid', pos: 'n.', zh: '报价；竞标' },
  { word: 'statement', pos: 'n.', zh: '声明' },
  { word: 'victory', pos: 'n.', zh: '胜利' },
  { word: 'defeat', pos: 'n.', zh: '失利' },
  { word: 'champion', pos: 'n.', zh: '冠军' },
  { word: 'rival', pos: 'n.', zh: '对手；宿敌' },
  { word: 'sponsor', pos: 'n.', zh: '赞助商' },
  { word: 'revenue', pos: 'n.', zh: '收入' },
  { word: 'mentality', pos: 'n.', zh: '心态' },
  { word: 'fitness', pos: 'n.', zh: '体能；健康状况' },
  { word: 'morale', pos: 'n.', zh: '士气' },
  { word: 'sign', pos: 'v.', zh: '签下；签约' },
  { word: 'join', pos: 'v.', zh: '加入' },
  { word: 'retire', pos: 'v.', zh: '退役' },
  { word: 'recover', pos: 'v.', zh: '康复' },
  { word: 'boost', pos: 'v.', zh: '提升；增强' },
  { word: 'suffer', pos: 'v.', zh: '遭受' },
  { word: 'secure', pos: 'v.', zh: '锁定；确保' },
  { word: 'clinch', pos: 'v.', zh: '拿下；锁定' },
  { word: 'negotiate', pos: 'v.', zh: '谈判' },
  { word: 'announce', pos: 'v.', zh: '宣布' },
  { word: 'confirm', pos: 'v.', zh: '确认' },
  { word: 'reveal', pos: 'v.', zh: '透露' },
  { word: 'insist', pos: 'v.', zh: '坚持声称' },
  { word: 'praise', pos: 'v.', zh: '称赞' },
  { word: 'dominate', pos: 'v.', zh: '主导；压制' },
  { word: 'struggle', pos: 'v.', zh: '挣扎；艰难应对' },
  { word: 'extend', pos: 'v.', zh: '延长（合同）' },
  { word: 'crucial', pos: 'adj.', zh: '关键的' },
  { word: 'impressive', pos: 'adj.', zh: '令人印象深刻的' },
  { word: 'consistent', pos: 'adj.', zh: '稳定的；一贯的' },
  { word: 'prolific', pos: 'adj.', zh: '进球多的；高产的' },
  { word: 'versatile', pos: 'adj.', zh: '多面手的' },
  { word: 'resilient', pos: 'adj.', zh: '有韧性的' },
  { word: 'clinical', pos: 'adj.', zh: '冷静高效的' },
  { word: 'unbeaten', pos: 'adj.', zh: '不败的' },
  { word: 'unexpected', pos: 'adj.', zh: '出人意料的' },
  { word: 'official', pos: 'adj.', zh: '官方的' },
  { word: 'temporary', pos: 'adj.', zh: '临时的' },
  { word: 'permanent', pos: 'adj.', zh: '永久的' },
  { word: 'reportedly', pos: 'adv.', zh: '据报道' },
  { word: 'arguably', pos: 'adv.', zh: '可以说' },
  { word: 'eventually', pos: 'adv.', zh: '最终' },
  { word: 'narrowly', pos: 'adv.', zh: '以微弱优势' },
  { word: 'comfortably', pos: 'adv.', zh: '轻松地' }
];

const BADGES = {
  first_win: { name: '首场胜利', icon: '01', desc: '完成你的第一场比赛' },
  perfect: { name: '完美主义者', icon: '100', desc: '一场比赛全部答对' },
  combo5: { name: '连击大师', icon: 'x5', desc: '单场连击达到 5' },
  collector: { name: '词汇收藏家', icon: '20', desc: '收集 20 个核心词汇' },
  all_matches: { name: '全勤球员', icon: '6/6', desc: '完成全部 6 场新闻赛' },
  streak3: { name: '三连打卡', icon: '3d', desc: '连续 3 天完成比赛' }
};

const RANKS = [
  { xp: 0, zh: '青训学徒', en: 'ACADEMY' },
  { xp: 150, zh: '替补奇兵', en: 'IMPACT SUB' },
  { xp: 400, zh: '首发十一人', en: 'STARTING XI' },
  { xp: 750, zh: '场上队长', en: 'CAPTAIN' },
  { xp: 1200, zh: '联赛传奇', en: 'LEGEND' }
];

const SAMPLE_NEWS = [
  {
    label: '示例 1 · 转会新闻',
    headline: 'City Sign Young Midfielder from Spain',
    body: 'City have confirmed the signing of 19-year-old midfielder Pablo Ruiz from Spain. The transfer was reportedly worth 20 million euros, and the player has signed a five-year contract.\nRuiz impressed last season with his passing and energy. The manager said the club had watched him for two years. “He is a versatile player who can help us in several positions,” she said.\nRuiz will join the squad for training next week and could make his debut against United on Saturday.'
  },
  {
    label: '示例 2 · 比赛战报',
    headline: 'Late Goal Secures a Dramatic Victory',
    body: 'Northside secured a dramatic victory over their rivals on Sunday, scoring in the final minute to win 2–1. The match looked like a draw until a corner led to a header from defender Tom Hale.\nThe result boosts Northside’s hopes of promotion. Their manager praised the team’s mentality and fitness. “We kept fighting until the end,” he said.\nNorthside now sit three points clear at the top of the league, with five fixtures left this season.'
  }
];
