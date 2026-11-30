// 课程对齐数据：参考 cn-math-taxonomy 的高中英语知识图谱
const KNOWLEDGE_SOURCE = {
  name: 'cn-math-taxonomy',
  title: '中小学·高中知识图谱',
  url: 'https://github.com/xiaoyang111222/cn-math-taxonomy',
  license: 'CC BY-NC 4.0',
  note: '知识点名称、册次、章节与掌握标准参考该图谱；足球新闻、题目和解析为本站原创。'
};

const CURRICULUM_UNITS = {
  B1U3: { code: 'B1U3', stage: '高中必修', book: '必修第一册', title: 'Sports and Fitness', zh: '运动与健康' },
  B2U1: { code: 'B2U1', stage: '高中必修', book: '必修第二册', title: 'Cultural Heritage', zh: '文化遗产' },
  X3U4: { code: 'X3U4', stage: '高中选择性必修', book: '选择性必修第三册', title: 'Adversity and Courage', zh: '逆境与勇气' },
  X3U2: { code: 'X3U2', stage: '高中选择性必修', book: '选择性必修第三册', title: 'Healthy Lifestyle', zh: '健康生活' },
  X3U3: { code: 'X3U3', stage: '高中选择性必修', book: '选择性必修第三册', title: 'Environmental Protection', zh: '环境保护' },
  X2U1: { code: 'X2U1', stage: '高中选择性必修', book: '选择性必修第二册', title: 'Science and Scientists', zh: '科学与科学家' }
};

// 18 个高中目标 + 6 个初中衔接点，字段与 topics.json 对齐
const KNOWLEDGE_POINTS = {
  cne_h024: {
    id: 'cne_h024', level: 'hs', unit: 'B1U3', domain: '词汇', name: '健身与健康', grade: 10,
    desc: '认读 fitness、muscle、diet 和 injury。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.B.VO.02'
  },
  cne_h025: {
    id: 'cne_h025', level: 'hs', unit: 'B1U3', domain: '语法', name: '附加疑问句', grade: 10,
    desc: '能让附加问句的人称、助动词和肯定否定与陈述部分一致。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.B.GR.04'
  },
  cne_h028: {
    id: 'cne_h028', level: 'hs', unit: 'B1U3', domain: '读写', name: '读比赛短文', grade: 10,
    desc: '读一段比赛短文，找出结果和教练的建议。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.B.RW.01'
  },
  cne_h045: {
    id: 'cne_h045', level: 'hs', unit: 'B2U1', domain: '词汇', name: '文化遗产', grade: 11,
    desc: '认读 heritage、temple、preserve 和 relic。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.B.VO.03'
  },
  cne_h047: {
    id: 'cne_h047', level: 'hs', unit: 'B2U1', domain: '语法', name: '非限制性定语从句', grade: 11,
    desc: '能用逗号加上 who 或 which 补充说明，而不用 that。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.B.GR.05'
  },
  cne_h050: {
    id: 'cne_h050', level: 'hs', unit: 'B2U1', domain: '读写', name: '读遗产说明', grade: 11,
    desc: '读一段遗产说明，概括作者是在介绍规则还是在反对保护。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.B.RW.02'
  },
  cne_h196: {
    id: 'cne_h196', level: 'hs', unit: 'X3U2', domain: '词汇', name: '健康生活', grade: 15,
    desc: '认读 lifestyle、stress、routine 和 balance。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.S.VO.03'
  },
  cne_h198: {
    id: 'cne_h198', level: 'hs', unit: 'X3U2', domain: '语法', name: 'only 与 so、neither 倒装', grade: 15,
    desc: '能在 only 加状语、so 和 neither 开头时倒装。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.S.GR.04'
  },
  cne_h201: {
    id: 'cne_h201', level: 'hs', unit: 'X3U2', domain: '读写', name: '读健康短文', grade: 15,
    desc: '找出改变习惯之后的结果，以及 so 倒装所指的人。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.S.RW.02'
  },
  cne_h210: {
    id: 'cne_h210', level: 'hs', unit: 'X3U4', domain: '词汇', name: '逆境', grade: 15,
    desc: '认读 adversity、courage、survive 和 despair。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.S.VO.03'
  },
  cne_h212: {
    id: 'cne_h212', level: 'hs', unit: 'X3U4', domain: '语法', name: '用 do 强调谓语', grade: 15,
    desc: '能用 do、does 或 did 强调谓语，表示确实如此。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.S.GR.05'
  },
  cne_h215: {
    id: 'cne_h215', level: 'hs', unit: 'X3U4', domain: '读写', name: '读逆境短文', grade: 15,
    desc: '推断哪一句是假设，哪一句是作者强调的事实。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.S.RW.01'
  },
  cne_h203: {
    id: 'cne_h203', level: 'hs', unit: 'X3U3', domain: '词汇', name: '环境保护', grade: 15,
    desc: '认读 climate、carbon、emission 和 renewable。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.S.VO.03'
  },
  cne_h205: {
    id: 'cne_h205', level: 'hs', unit: 'X3U3', domain: '语法', name: '强调句', grade: 15,
    desc: '能用 It is 或 It was 加被强调部分加 that 或 who。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.S.GR.05'
  },
  cne_h208: {
    id: 'cne_h208', level: 'hs', unit: 'X3U3', domain: '读写', name: '读环境短文', grade: 15,
    desc: '找出作者认为真正起作用的因素，以及论点与依据。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.S.RW.02'
  },
  cne_h153: {
    id: 'cne_h153', level: 'hs', unit: 'X2U1', domain: '词汇', name: '科学研究', grade: 14,
    desc: '认读 hypothesis、experiment、data 和 evidence。',
    mastery: ['能选出单词或短语的中文意思', '能根据中文选出英文单词或短语'],
    standard: 'ces-2017:H.S.VO.02'
  },
  cne_h155: {
    id: 'cne_h155', level: 'hs', unit: 'X2U1', domain: '语法', name: '虚拟语气', grade: 14,
    desc: '能用 If I were 和 would 加原形表达与现在事实相反的假设。',
    mastery: ['能选出语法正确的词或句子', '能说明这个结构在句中做什么'],
    standard: 'ces-2017:H.S.GR.03'
  },
  cne_h158: {
    id: 'cne_h158', level: 'hs', unit: 'X2U1', domain: '读写', name: '读科学短文', grade: 14,
    desc: '找出论点、还缺少的证据，以及作者没有直接说满的限度。',
    mastery: ['能根据短文选出与文字一致的信息', '能选出和写作要点一致的句子'],
    standard: 'ces-2017:H.S.RW.02'
  },
  cne_j109: {
    id: 'cne_j109', level: 'junior', grade: 8, book: '八年级上册', unitTitle: 'Same or Different?', unitZh: '形容词比较级',
    domain: '语法', name: '形容词比较级',
    desc: '能把形容词变成比较级，包括 -er 和 more。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.11'
  },
  cne_j221: {
    id: 'cne_j221', level: 'junior', grade: 9, book: '九年级上册', unitTitle: 'Feel the Rhythm', unitZh: '定语从句',
    domain: '语法', name: '定语从句',
    desc: '能用 that、who 或 which 修饰前面的人或物。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.16'
  },
  cne_j174: {
    id: 'cne_j174', level: 'junior', grade: 8, book: '八年级下册', unitTitle: 'A Good Read', unitZh: '现在完成时',
    domain: '语法', name: '现在完成时',
    desc: '能用 have 或 has 加过去分词，表示到现在为止已经发生的事。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.08'
  },
  cne_j100: {
    id: 'cne_j100', level: 'junior', grade: 8, book: '八年级上册', unitTitle: 'Happy Holiday', unitZh: '一般过去时叙述',
    domain: '语法', name: '一般过去时叙述',
    desc: '能用一般过去时说出假期去了哪里、做了什么。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.05'
  },
  cne_j209: {
    id: 'cne_j209', level: 'junior', grade: 9, book: '九年级上册', unitTitle: 'Power of Ideas', unitZh: '一般过去时被动语态',
    domain: '语法', name: '一般过去时被动语态',
    desc: '能用 was 或 were 加过去分词表示过去的被动。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.18'
  },
  cne_j192: {
    id: 'cne_j192', level: 'junior', grade: 9, book: '九年级上册', unitTitle: 'Smart Learning', unitZh: 'that 引导宾语从句',
    domain: '语法', name: 'that 引导宾语从句',
    desc: '能用 that 连接看法和后面的陈述句，that 可以省略。',
    mastery: ['能选出语法正确的词或句子', '能在句子里用对这个句型'],
    standard: 'ces-2022:3.GR.15'
  }
};
