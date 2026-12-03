// 新闻赛程：每场比赛 = 一篇足球新闻 + 核心词汇 + 8 道题
const MATCHES = [
  {
    id: 'm1',
    day: '01',
    difficulty: 1,
    tag: 'TRANSFER',
    title: 'Teenage Striker Breaks the Record',
    titleZh: '少年前锋，一战成名',
    deck: 'A 17-year-old academy player scores twice on his first start — then signs his first professional contract.',
    date: '2026-11-20',
    minutes: '5 分钟',
    xp: 80,
    paragraphs: [
      'On Saturday, 17-year-old Leo Marsh made his debut for the first team — and he could not have dreamed of a better start. The striker, who joined the club’s academy at the age of nine, scored twice in a 3–1 win.',
      'Marsh signed his first professional contract last month. “He has worked for this moment,” said the head coach. “He is calm, hungry and ready to learn.”',
      'The club says Marsh will stay with the first team for the rest of the season. For a teenager who once watched matches from the stands, the journey has only just begun.'
    ],
    glossary: [
      { word: 'academy', phonetic: '/əˈkædəmi/', pos: 'n.', zh: '青训营；学院', example: 'He joined the club’s academy at the age of nine.' },
      { word: 'striker', phonetic: '/ˈstraɪkə(r)/', pos: 'n.', zh: '前锋', example: 'The striker scored twice in a 3–1 win.' },
      { word: 'debut', phonetic: '/ˈdeɪbjuː/', pos: 'n.', zh: '首秀；首次出场', example: 'Marsh made his debut for the first team on Saturday.' },
      { word: 'contract', phonetic: '/ˈkɒntrækt/', pos: 'n.', zh: '合同', example: 'He signed his first professional contract last month.' },
      { word: 'professional', phonetic: '/prəˈfeʃənl/', pos: 'adj.', zh: '职业的', example: 'He signed his first professional contract.' },
      { word: 'stands', phonetic: '/stændz/', pos: 'n.', zh: '看台', example: 'He once watched matches from the stands.' }
    ],
    questions: [
      { type: 'meaning', word: 'striker', options: ['后卫', '前锋', '守门员', '裁判'], answer: 1, explain: 'striker 是“前锋”，球队里主要负责进球的人。' },
      { type: 'cloze', text: 'Marsh made his ___ for the first team on Saturday.', options: ['debut', 'contract', 'record', 'injury'], answer: 0, explain: 'make one’s debut 是固定搭配，意思是“完成首秀”。' },
      { type: 'reading', prompt: 'How old was Marsh when he joined the club’s academy?', promptZh: 'Marsh 几岁加入俱乐部青训营？', options: ['Seven', 'Nine', 'Twelve', 'Seventeen'], answer: 1, explain: '原文说 “joined the club’s academy at the age of nine”，所以是 9 岁。' },
      { type: 'meaning', word: 'academy', options: ['青训营；学院', '新闻发布厅', '主场球场', '更衣室'], answer: 0, explain: 'academy 在这里指俱乐部的“青训营”，年轻球员成长的地方。' },
      { type: 'cloze', text: 'He signed his first professional ___ last month.', options: ['contract', 'debut', 'trophy', 'whistle'], answer: 0, explain: 'sign a contract 意为“签合同”。professional contract 就是职业合同。' },
      { type: 'reading', prompt: 'What did the coach say about Marsh?', promptZh: '教练怎样评价 Marsh？', options: ['He is too young to play.', 'He needs to train harder.', 'He is calm, hungry and ready to learn.', 'He should join another club.'], answer: 2, explain: '原文引用教练的话：“He is calm, hungry and ready to learn.”（他冷静、渴望进步，也愿意学习。）' },
      { type: 'meaning', word: 'professional', options: ['职业的', '业余的', '临时的', '受伤的'], answer: 0, explain: 'professional 作形容词是“职业的”。professional contract 表示球员成为职业选手。' },
      { type: 'cloze', text: 'He once watched matches from the ___; now he plays for the first team.', options: ['stands', 'pitch', 'tunnel', 'bench'], answer: 0, explain: 'stands 指“看台”，是球迷看球的地方；pitch 是球场草坪。' }
    ]
  },
  {
    id: 'm2',
    day: '02',
    difficulty: 1,
    tag: 'COMEBACK',
    title: 'Late Comeback Stuns the Champions',
    titleZh: '补时扳平，冠军也慌了',
    deck: 'Two goals down with ten minutes left, City refuse to give up — and produce a finish nobody in the stadium will forget.',
    date: '2026-11-21',
    minutes: '5 分钟',
    xp: 90,
    paragraphs: [
      'City looked beaten. With ten minutes left, they were 2–0 down and the champions were in control. Then everything changed.',
      'A goal from the substitute Ben Okafor gave City hope. In injury time, captain Ada Lowe scored the equaliser with a header. The stadium exploded.',
      'City did not win the match, but the 2–2 draw felt like a victory. “We never stopped believing,” Lowe said. “That is the spirit of this team.” It was a comeback that fans will remember for years.'
    ],
    glossary: [
      { word: 'comeback', phonetic: '/ˈkʌmbæk/', pos: 'n.', zh: '逆转；翻盘', example: 'It was a comeback that fans will remember for years.' },
      { word: 'equaliser', phonetic: '/ˈiːkwəlaɪzə(r)/', pos: 'n.', zh: '扳平比分的进球', example: 'Lowe scored the equaliser with a header.' },
      { word: 'substitute', phonetic: '/ˈsʌbstɪtjuːt/', pos: 'n.', zh: '替补球员', example: 'A goal from the substitute Ben Okafor gave City hope.' },
      { word: 'injury time', phonetic: '/ˈɪndʒəri taɪm/', pos: 'n.', zh: '伤停补时', example: 'In injury time, captain Ada Lowe scored the equaliser.' },
      { word: 'header', phonetic: '/ˈhedə(r)/', pos: 'n.', zh: '头球', example: 'She scored the equaliser with a header.' },
      { word: 'spirit', phonetic: '/ˈspɪrɪt/', pos: 'n.', zh: '精神；斗志', example: 'That is the spirit of this team.' }
    ],
    questions: [
      { type: 'meaning', word: 'comeback', options: ['逆转；翻盘', '开场哨', '客场作战', '伤病名单'], answer: 0, explain: 'comeback 指落后之后追回来，体育里常说“逆转、翻盘”。' },
      { type: 'cloze', text: 'In ___ time, captain Ada Lowe scored the equaliser with a header.', options: ['injury', 'training', 'summer', 'transfer'], answer: 0, explain: 'injury time 是“伤停补时”，比赛最后额外补的时间。' },
      { type: 'reading', prompt: 'What was the final score?', promptZh: '比赛的最终比分是多少？', options: ['1–0', '2–0', '2–2', '3–1'], answer: 2, explain: '原文说 “the 2–2 draw”，所以最终比分是 2 比 2。' },
      { type: 'meaning', word: 'equaliser', options: ['扳平比分的进球', '制胜球', '乌龙球', '点球'], answer: 0, explain: 'equaliser 来自 equal（相等），指把比分追平的进球。' },
      { type: 'cloze', text: 'Ben Okafor came on as a ___ and scored City’s first goal.', options: ['substitute', 'referee', 'coach', 'goalkeeper'], answer: 0, explain: 'substitute 是“替补球员”。came on as a substitute 意为“作为替补登场”。' },
      { type: 'reading', prompt: 'Why did the 2–2 draw feel like a victory for City?', promptZh: '为什么 2 比 2 的平局对 City 来说像一场胜利？', options: ['They were top of the league.', 'They came back from 2–0 down and never stopped believing.', 'The champions were unhappy.', 'They scored in the first minute.'], answer: 1, explain: 'City 在 2 球落后的情况下追平，原文说 “We never stopped believing”，所以平局像胜利。' },
      { type: 'meaning', word: 'header', options: ['头球', '手球', '角球', '任意球'], answer: 0, explain: 'header 指用头去顶球，也就是“头球”。' },
      { type: 'cloze', text: 'Lowe said, “We never stopped believing. That is the ___ of this team.”', options: ['spirit', 'tactic', 'record', 'contract'], answer: 0, explain: 'spirit 在这里指“精神、斗志”。the spirit of this team 就是这支球队的精神。' }
    ]
  },
  {
    id: 'm3',
    day: '03',
    difficulty: 2,
    tag: 'WOMEN’S GAME',
    title: 'Rovers Women Reach Their First Final',
    titleZh: '女足闯进队史首个决赛',
    deck: 'A goalkeeper saves two penalties, a captain keeps her nerve, and a club makes history under the floodlights.',
    date: '2026-11-23',
    minutes: '6 分钟',
    xp: 100,
    paragraphs: [
      'Rovers Women are through to their first ever final after a dramatic semifinal on Wednesday night. The match finished 1–1, so the tie went to a penalty shootout.',
      'Goalkeeper Mia Chen became the hero, saving two penalties. The captain scored the winning kick, and the players ran to celebrate with the fans.',
      '“We have made history,” said Chen. “But we are not finished yet.” Rovers will face Northside in Saturday’s final at the National Stadium.'
    ],
    glossary: [
      { word: 'semifinal', phonetic: '/ˌsemiˈfaɪnl/', pos: 'n.', zh: '半决赛', example: 'Rovers reached their first final after a dramatic semifinal.' },
      { word: 'shootout', phonetic: '/ˈʃuːtaʊt/', pos: 'n.', zh: '点球决胜', example: 'The tie went to a penalty shootout.' },
      { word: 'goalkeeper', phonetic: '/ˈɡəʊlkiːpə(r)/', pos: 'n.', zh: '守门员', example: 'Goalkeeper Mia Chen became the hero.' },
      { word: 'history', phonetic: '/ˈhɪstri/', pos: 'n.', zh: '历史', example: 'We have made history.' },
      { word: 'celebrate', phonetic: '/ˈselɪbreɪt/', pos: 'v.', zh: '庆祝', example: 'The players ran to celebrate with the fans.' },
      { word: 'dramatic', phonetic: '/drəˈmætɪk/', pos: 'adj.', zh: '戏剧性的；扣人心弦的', example: 'Rovers reached the final after a dramatic semifinal.' }
    ],
    questions: [
      { type: 'meaning', word: 'semifinal', options: ['四分之一决赛', '半决赛', '决赛', '小组赛'], answer: 1, explain: 'semi- 表示“一半”，semifinal 就是“半决赛”。' },
      { type: 'cloze', text: 'The match finished 1–1, so the tie went to a penalty ___.', options: ['shootout', 'contract', 'header', 'corner'], answer: 0, explain: 'penalty shootout 是“点球决胜”，平局后用来分出胜负。' },
      { type: 'reading', prompt: 'Who became the hero of the shootout?', promptZh: '点球决胜中谁成了英雄？', options: ['The captain', 'The coach', 'Goalkeeper Mia Chen', 'A substitute striker'], answer: 2, explain: '原文说 “Goalkeeper Mia Chen became the hero, saving two penalties.”' },
      { type: 'meaning', word: 'goalkeeper', options: ['守门员', '后卫', '边锋', '队长'], answer: 0, explain: 'goalkeeper 由 goal（球门）和 keeper（看守者）组成，就是“守门员”。' },
      { type: 'cloze', text: 'The players ran to ___ with the fans.', options: ['celebrate', 'complain', 'recover', 'negotiate'], answer: 0, explain: 'celebrate 意为“庆祝”。run to celebrate with the fans 就是跑去和球迷一起庆祝。' },
      { type: 'reading', prompt: 'What did Mia Chen mean by “We are not finished yet”?', promptZh: 'Mia Chen 说 “We are not finished yet” 是什么意思？', options: ['The match has not started.', 'The team still has a final to win.', 'She wants to stop playing.', 'The fans have gone home.'], answer: 1, explain: '球队刚进决赛，她的意思是“还没结束”，目标还有决赛要赢。' },
      { type: 'meaning', word: 'dramatic', options: ['戏剧性的；扣人心弦的', '无聊的', '友好的', '正式的'], answer: 0, explain: 'dramatic 形容比赛跌宕起伏、扣人心弦。' },
      { type: 'cloze', text: 'Rovers Women have made ___ by reaching their first final.', options: ['history', 'noise', 'money', 'plans'], answer: 0, explain: 'make history 是固定搭配，意思是“创造历史”。' }
    ]
  },
  {
    id: 'm4',
    day: '04',
    difficulty: 2,
    tag: 'TACTICS',
    title: 'New Coach Changes the Tactics',
    titleZh: '新教练，新战术',
    deck: 'Elena Rossi brings a new formation, more possession and a high press — and United start winning again.',
    date: '2026-11-25',
    minutes: '6 分钟',
    xp: 110,
    paragraphs: [
      'New head coach Elena Rossi has brought fresh ideas to United. Since she arrived, the team has changed its formation and started to play with more possession.',
      'Rossi wants her players to press high and win the ball quickly. “Football is about making decisions,” she said. “We must adapt to every opponent.”',
      'Results have improved: United have won four of their last five matches. Fans are excited, but Rossi warns that the project will take time. “We are building something special,” she added.'
    ],
    glossary: [
      { word: 'tactics', phonetic: '/ˈtæktɪks/', pos: 'n.', zh: '战术', example: 'The new coach has changed the team’s tactics.' },
      { word: 'formation', phonetic: '/fɔːˈmeɪʃn/', pos: 'n.', zh: '阵型', example: 'The team has changed its formation.' },
      { word: 'possession', phonetic: '/pəˈzeʃn/', pos: 'n.', zh: '控球；控球率', example: 'United started to play with more possession.' },
      { word: 'press', phonetic: '/pres/', pos: 'v.', zh: '逼抢；压迫', example: 'Rossi wants her players to press high.' },
      { word: 'adapt', phonetic: '/əˈdæpt/', pos: 'v.', zh: '适应', example: 'We must adapt to every opponent.' },
      { word: 'opponent', phonetic: '/əˈpəʊnənt/', pos: 'n.', zh: '对手', example: 'We must adapt to every opponent.' }
    ],
    questions: [
      { type: 'meaning', word: 'tactics', options: ['战术', '体能', '转会', '票价'], answer: 0, explain: 'tactics 指比赛中的“战术”，比如如何进攻、如何防守。' },
      { type: 'cloze', text: 'Since she arrived, the team has changed its ___ and started to play with more possession.', options: ['formation', 'stadium', 'contract', 'history'], answer: 0, explain: 'formation 是“阵型”，比如 4-3-3 这样的站位安排。' },
      { type: 'reading', prompt: 'What does Rossi want her players to do?', promptZh: 'Rossi 希望球员做什么？', options: ['Defend deep and wait.', 'Press high and win the ball quickly.', 'Shoot from the halfway line.', 'Play more long balls.'], answer: 1, explain: '原文说 “Rossi wants her players to press high and win the ball quickly.”' },
      { type: 'meaning', word: 'possession', options: ['控球；控球率', '犯规', '越位', '补时'], answer: 0, explain: 'possession 表示“控球”。play with more possession 就是更多地控制球权。' },
      { type: 'cloze', text: '“We must ___ to every opponent,” Rossi said.', options: ['adapt', 'apologise', 'return', 'whistle'], answer: 0, explain: 'adapt to 是固定搭配，意思是“适应……”。' },
      { type: 'reading', prompt: 'How have results changed under Rossi?', promptZh: 'Rossi 上任后球队成绩如何变化？', options: ['They have lost every match.', 'They have won four of their last five matches.', 'They have scored no goals.', 'They have changed leagues.'], answer: 1, explain: '原文说 “United have won four of their last five matches.”' },
      { type: 'meaning', word: 'opponent', options: ['对手', '队友', '球迷', '赞助商'], answer: 0, explain: 'opponent 是“对手”，比赛里和你对抗的另一支球队。' },
      { type: 'cloze', text: 'Rossi wants her players to ___ high and win the ball quickly.', options: ['press', 'rest', 'shoot', 'travel'], answer: 0, explain: 'press high 指在前场就开始“逼抢、压迫”，不让对手轻松出球。' }
    ]
  },
  {
    id: 'm5',
    day: '05',
    difficulty: 3,
    tag: 'THE PLANET',
    title: 'The Stadium Goes Green',
    titleZh: '球场变绿了',
    deck: 'Solar panels, reusable cups and cleaner travel: inside a football club’s plan to cut its carbon footprint.',
    date: '2026-11-26',
    minutes: '7 分钟',
    xp: 120,
    paragraphs: [
      'Greenfield Stadium is trying to become one of the most sustainable sports venues in Europe. This summer, the club installed solar panels on the roof and replaced plastic cups with reusable ones.',
      'The stadium now uses renewable energy for most of its matches, and the club says it has cut its carbon emissions by 40%. Fans are also encouraged to walk, cycle or take public transport on match days.',
      '“Football can inspire change,” said the club’s environment manager. “If thousands of fans see what is possible, they will take the idea home.”'
    ],
    glossary: [
      { word: 'sustainable', phonetic: '/səˈsteɪnəbl/', pos: 'adj.', zh: '可持续的', example: 'The club wants to become more sustainable.' },
      { word: 'solar', phonetic: '/ˈsəʊlə(r)/', pos: 'adj.', zh: '太阳能的', example: 'The club installed solar panels on the roof.' },
      { word: 'emissions', phonetic: '/ɪˈmɪʃnz/', pos: 'n.', zh: '排放物；排放量', example: 'The club has cut its carbon emissions by 40%.' },
      { word: 'renewable', phonetic: '/rɪˈnjuːəbl/', pos: 'adj.', zh: '可再生的', example: 'The stadium uses renewable energy.' },
      { word: 'inspire', phonetic: '/ɪnˈspaɪə(r)/', pos: 'v.', zh: '激励；启发', example: 'Football can inspire change.' },
      { word: 'transport', phonetic: '/ˈtrænspɔːt/', pos: 'n.', zh: '交通；运输', example: 'Fans are encouraged to take public transport.' }
    ],
    questions: [
      { type: 'meaning', word: 'sustainable', options: ['可持续的', '昂贵的', '危险的', '传统的'], answer: 0, explain: 'sustainable 指“可持续的”，不会耗尽资源、不会长期破坏环境。' },
      { type: 'cloze', text: 'The club installed ___ panels on the roof.', options: ['solar', 'metal', 'plastic', 'wooden'], answer: 0, explain: 'solar panels 是“太阳能板”，用太阳光发电。' },
      { type: 'reading', prompt: 'By how much has the club cut its carbon emissions?', promptZh: '俱乐部减少了多少碳排放？', options: ['By 14%', 'By 40%', 'By 50%', 'By 100%'], answer: 1, explain: '原文说 “cut its carbon emissions by 40%”。' },
      { type: 'meaning', word: 'renewable', options: ['可再生的', '可回收的', '不可替代的', '免费的'], answer: 0, explain: 'renewable energy 指风能、太阳能这类“可再生的能源”。' },
      { type: 'cloze', text: 'Fans are encouraged to walk, cycle or take public ___ on match days.', options: ['transport', 'tickets', 'photos', 'lessons'], answer: 0, explain: 'public transport 是“公共交通”。take public transport 就是乘坐公共交通。' },
      { type: 'reading', prompt: 'What does the environment manager believe?', promptZh: '俱乐部的环保经理相信什么？', options: ['Fans will stop watching football.', 'Football can inspire change and fans will take the idea home.', 'Solar panels are too expensive.', 'Only players can help the planet.'], answer: 1, explain: '原文说 “Football can inspire change... they will take the idea home.”' },
      { type: 'meaning', word: 'inspire', options: ['激励；启发', '批评', '忽略', '复制'], answer: 0, explain: 'inspire 意为“激励、启发”，让人产生行动或想法。' },
      { type: 'cloze', text: 'The stadium now uses ___ energy for most of its matches.', options: ['renewable', 'traditional', 'imported', 'wasted'], answer: 0, explain: 'renewable energy 是“可再生能源”，与上一段的 solar panels 相呼应。' }
    ]
  },
  {
    id: 'm6',
    day: '06',
    difficulty: 3,
    tag: 'VAR',
    title: 'VAR Drama Divides the Fans',
    titleZh: 'VAR 争议，球迷吵翻了',
    deck: 'A 94th-minute goal, a long review, and a decision that leaves one team furious and the other relieved.',
    date: '2026-11-27',
    minutes: '7 分钟',
    xp: 130,
    paragraphs: [
      'United thought they had won the match when the ball hit the net in the 94th minute. Then the referee was called to the screen. After a long review, the goal was disallowed for offside.',
      'The decision was controversial. Some fans argued that the technology made the game fairer; others said it destroyed the joy of scoring.',
      'VAR was introduced to reduce clear mistakes, but debates about its use continue. “We need consistency,” said the United manager. “Players and fans deserve to understand the decision.” The match ended 0–0 — and the argument is sure to continue.'
    ],
    glossary: [
      { word: 'controversial', phonetic: '/ˌkɒntrəˈvɜːʃl/', pos: 'adj.', zh: '有争议的', example: 'The decision was controversial.' },
      { word: 'disallow', phonetic: '/ˌdɪsəˈlaʊ/', pos: 'v.', zh: '判无效；取消', example: 'The goal was disallowed for offside.' },
      { word: 'offside', phonetic: '/ˌɒfˈsaɪd/', pos: 'n.', zh: '越位', example: 'The goal was disallowed for offside.' },
      { word: 'review', phonetic: '/rɪˈvjuː/', pos: 'n.', zh: '回看；复核', example: 'After a long review, the goal was disallowed.' },
      { word: 'consistency', phonetic: '/kənˈsɪstənsi/', pos: 'n.', zh: '一致性；一贯性', example: 'We need consistency.' },
      { word: 'referee', phonetic: '/ˌrefəˈriː/', pos: 'n.', zh: '裁判', example: 'The referee was called to the screen.' }
    ],
    questions: [
      { type: 'meaning', word: 'controversial', options: ['有争议的', '令人满意的', '无聊的', '秘密的'], answer: 0, explain: 'controversial 形容事情引起争议，大家意见不一。' },
      { type: 'cloze', text: 'After a long ___, the goal was disallowed for offside.', options: ['review', 'celebration', 'contract', 'season'], answer: 0, explain: 'review 在这里是“回看、复核”，裁判去看录像重新判断。' },
      { type: 'reading', prompt: 'Why was United’s goal disallowed?', promptZh: 'United 的进球为什么被判无效？', options: ['The ball went out.', 'The player was offside.', 'The referee was injured.', 'The match was over.'], answer: 1, explain: '原文说 “the goal was disallowed for offside”，即因为越位被判无效。' },
      { type: 'meaning', word: 'disallow', options: ['判无效；取消', '允许', '庆祝', '重播'], answer: 0, explain: 'dis- 表示“否定”，allow 是“允许”，disallow 就是“不允许、判无效”。' },
      { type: 'cloze', text: 'Some fans argued that the technology made the game ___.', options: ['fairer', 'shorter', 'quieter', 'easier'], answer: 0, explain: 'fairer 是 fair 的比较级，意思是“更公平”。' },
      { type: 'reading', prompt: 'What does the United manager want?', promptZh: 'United 的主教练想要什么？', options: ['More goals.', 'A new stadium.', 'Consistency in the decisions.', 'Fewer fans.'], answer: 2, explain: '原文引用主教练的话：“We need consistency.” 他希望判罚保持一致。' },
      { type: 'meaning', word: 'consistency', options: ['一致性；一贯性', '速度', '运气', '噪音'], answer: 0, explain: 'consistency 指“前后一致”，同样的动作应该得到同样的判罚。' },
      { type: 'cloze', text: 'The referee was called to the screen, and the goal was ___ for offside.', options: ['disallowed', 'celebrated', 'extended', 'repeated'], answer: 0, explain: 'was disallowed 是 disallow 的被动语态，表示“被判无效”。' }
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
