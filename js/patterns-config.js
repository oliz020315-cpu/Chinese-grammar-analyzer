/**
 * MoxiAnalyzer Patterns Configuration
 *
 * Extracted from analyzer.js for easier maintenance and testing.
 * All regex patterns are defined here; structural patterns below.
 *
 * @version 5.3
 * @updated 2025-06
 *
 * Usage: This file sets window.MoxiPatternsConfig which is read by GrammarAnalyzer.
 *
 * 维护说明：
 *   - 修改正则前请先在 analyzer.test.js 中添加对应测试用例
 *   - 新增 pattern 须包含 level / desc_zh / desc_en 三个字段
 *   - NON_COMPLEMENT_WORDS 白名单同步更新到 GrammarAnalyzer.NON_COMPLEMENT
 */

// ═══════════════════════════════════════════════════════════════
// BUILT-IN REGEX PATTERNS
// Each: { pattern: /regex/g, level: 1-7, desc_zh, desc_en }
// ═══════════════════════════════════════════════════════════════

const BUILTIN_PATTERNS = [

  // ═══════════════════════════════════════════════════════════════
  // Level 1 — 基础 Basic (HSK 1)
  // ═══════════════════════════════════════════════════════════════

  // ─── 否定 ───
  {pattern: /不是/g, level: 1, desc_zh: '否定（不是）', desc_en: 'Negation (不是)'},
  {pattern: /没有/g, level: 1, desc_zh: '否定（没有）', desc_en: 'Negation (没有)'},
  {pattern: /不[是会不会能好坏对错多大小少长新高矮胖瘦冷热远近快慢早晚忙累苦甜酸咸干净便宜贵难容易认真安静安全危险重要简单复杂美丽漂亮帅开心高兴难过伤心生气害怕担心舒服好吃有趣无聊]/g, level: 1, desc_zh: '否定（不+形容词/能愿）', desc_en: 'Negation (不+adj/modal)'},
  {pattern: /没[有]?[来去吃喝做写看听说读买卖走跑坐站睡醒开门关门知道认识学习工作休息吃饭洗澡上课]/g, level: 1, desc_zh: '否定（没+动词）', desc_en: 'Negation (没+verb)'},
  {pattern: /别[\u4e00-\u9fff]{1,4}/g, level: 1, desc_zh: '否定祈使（别+VP）', desc_en: 'Negative imperative (别+VP)'},

  // ─── 存现句 ───
  {pattern: /[\u4e00-\u9fff]{1,6}上[\u4e00-\u9fff]{1,2}着/g, level: 1, desc_zh: '存现句（…上/里/前+着）', desc_en: 'Existential sentence (loc+着)'},
  {pattern: /[\u4e00-\u9fff]{1,6}里[\u4e00-\u9fff]{1,2}着/g, level: 1, desc_zh: '存现句（…里+着）', desc_en: 'Existential sentence (loc+着)'},
  {pattern: /[\u4e00-\u9fff]{1,6}前[\u4e00-\u9fff]{1,2}着/g, level: 1, desc_zh: '存现句（…前+着）', desc_en: 'Existential sentence (loc+着)'},
  {pattern: /[\u4e00-\u9fff]{1,6}[旁边对面中间]{1,2}[\u4e00-\u9fff]{1,2}着/g, level: 2, desc_zh: '存现句（方位+着）', desc_en: 'Existential sentence (loc+着)'},

  // ─── 疑问（正反疑问） ───
  {pattern: /吗[？?]/g, level: 1, desc_zh: '是非疑问（吗）', desc_en: 'Yes-no question (吗)'},
  {pattern: /什么/g, level: 1, desc_zh: '疑问代词（什么）', desc_en: 'Interrogative (什么)'},
  {pattern: /谁/g, level: 1, desc_zh: '疑问代词（谁）', desc_en: 'Interrogative (谁)'},
  {pattern: /哪[里儿个些时天号种位]/g, level: 1, desc_zh: '疑问代词（哪…）', desc_en: 'Interrogative (哪…)'},
  {pattern: /怎么/g, level: 1, desc_zh: '疑问代词（怎么）', desc_en: 'Interrogative (怎么)'},
  {pattern: /几[个点分号位名次]?/g, level: 1, desc_zh: '疑问代词（几）', desc_en: 'Interrogative (几)'},
  {pattern: /多少/g, level: 1, desc_zh: '疑问代词（多少）', desc_en: 'Interrogative (多少)'},
  {pattern: /呢[？?]$/gm, level: 1, desc_zh: '疑问语气（呢）', desc_en: 'Question particle (呢)'},
  {pattern: /还是/g, level: 1, desc_zh: '选择疑问（还是）', desc_en: 'Alternative question (还是)'},

  // ─── 正反疑问 ───
  {pattern: /[\u4e00-\u9fff]{1,6}不[\u4e00-\u9fff]{1,4}[？?]/g, level: 1, desc_zh: '正反疑问（V不V）', desc_en: 'A-not-A question'},
  {pattern: /好[不]好吃|好[不]好看/g, level: 1, desc_zh: '正反疑问（好不+adj）', desc_en: 'A-not-A question'},

  // ─── 程度副词 ───
  {pattern: /很[\u4e00-\u9fff]/g, level: 1, desc_zh: '程度副词（很）', desc_en: 'Degree adverb (很)'},
  {pattern: /非常[\u4e00-\u9fff]/g, level: 1, desc_zh: '程度副词（非常）', desc_en: 'Degree adverb (非常)'},
  {pattern: /真[好吃大漂亮多高低快慢好帅棒难]/g, level: 1, desc_zh: '程度副词（真）', desc_en: 'Degree adverb (真)'},
  {pattern: /太[\u4e00-\u9fff]{1,6}了/g, level: 1, desc_zh: '程度副词（太…了）', desc_en: 'Degree adverb (太…了)'},
  {pattern: /最[\u4e00-\u9fff]/g, level: 1, desc_zh: '程度副词（最）', desc_en: 'Degree adverb (最)'},
  {pattern: /挺[\u4e00-\u9fff]{1,8}的(?=[，。！？、\s]|$)/g, level: 2, desc_zh: '程度副词（挺…的）', desc_en: 'Degree adverb (挺…的)'},
  {pattern: /(?<![很更最非常特别比较])(?<=[一挺好比多更])[好吃大漂亮干净多高低快慢好帅棒难贵厉害](?![的得])/g, level: 1, desc_zh: '程度副词（挺/好/多）', desc_en: 'Degree adverb (挺/好/多)'},
  {pattern: /特别[\u4e00-\u9fff]/g, level: 2, desc_zh: '程度副词（特别）', desc_en: 'Degree adverb (特别)'},
  {pattern: /比较[\u4e00-\u9fff]/g, level: 2, desc_zh: '程度副词（比较）', desc_en: 'Degree adverb (比较)'},
  {pattern: /更[\u4e00-\u9fff]/g, level: 2, desc_zh: '程度副词（更）', desc_en: 'Degree adverb (更)'},
  {pattern: /一点儿也不[\u4e00-\u9fff]{1,4}/g, level: 2, desc_zh: '强调否定（一点儿也不…）', desc_en: 'Emphatic negation (一点儿也不…)'},

  // ─── 名词重叠（AA式）───
  {pattern: /人人|天天|年年|月月|个个|家家|户户|处处|步步|事事|时时|夜夜|岁岁/g, level: 1, desc_zh: '名词重叠（AA式）', desc_en: 'Noun reduplication (AA)'},

  // ─── 动词重叠（AA/ABAB式）───
  {pattern: /看看|说说|走走|试试|想想|听听|问问|笑笑|吃吃|喝喝|坐坐|等等|歇歇|聊聊|读读|写写|画画|跑跑|跳跳|洗洗|找找/g, level: 1, desc_zh: '动词重叠（AA式）', desc_en: 'Verb reduplication (AA)'},
  {pattern: /研究研究|考虑考虑|讨论讨论|商量商量|打扫打扫|整理整理|休息休息|准备准备|锻炼锻炼|翻译翻译|复习复习|预习预习|安排安排|检查检查|调查调查|交流交流|参观参观|学习学习|认识认识|了解了解|帮助帮助|介绍介绍|收拾收拾|修理修理|结婚结婚|散步散步|运动运动|联系联系|解释解释|计划计划|设计设计|体验体验/g, level: 2, desc_zh: '动词重叠（ABAB式）', desc_en: 'Verb reduplication (ABAB)'},

  // ─── 量词重叠（AA式）───
  {pattern: /条条|种种|层层|堆堆|排排|颗颗|串串|把把|块块|片片/g, level: 2, desc_zh: '量词重叠（AA式）', desc_en: 'Classifier reduplication (AA)'},

  // ─── 祈使句（吧/啊字句）───
  {pattern: /[\u4e00-\u9fff]{1,4}(吧|呗)[！!。.？?，,]*/g, level: 2, desc_zh: '祈使句（…吧）', desc_en: 'Imperative (…吧)'},
  {pattern: /[\u4e00-\u9fff]{1,6}(啊|嘛)[！!。.？?，,]*/g, level: 1, desc_zh: '语气助词（啊/嘛）', desc_en: 'Modal particle (啊/嘛)'},

  // ─── 兼语句（请/让/叫/使/派 + 人 + 动词）───
  {pattern: /请[\u4e00-\u9fff]{1,4}[\u4e00-\u9fff]{2,}/g, level: 3, desc_zh: '兼语句（请+人+V）', desc_en: 'Pivotal sentence (请+sb+V)'},
  {pattern: /(?<![别])让[\u4e00-\u9fff]{1,4}[\u4e00-\u9fff]{2,}/g, level: 3, desc_zh: '兼语句（让+人+V）', desc_en: 'Pivotal sentence (让+sb+V)'},
  {pattern: /叫[\u4e00-\u9fff]{1,4}[\u4e00-\u9fff]{2,}/g, level: 3, desc_zh: '兼语句（叫+人+V）', desc_en: 'Pivotal sentence (叫+sb+V)'},
  {pattern: /使[\u4e00-\u9fff]{2,10}/g, level: 4, desc_zh: '兼语句（使+宾+V）', desc_en: 'Pivotal sentence (使+obj+V)'},
  {pattern: /派[\u4e00-\u9fff]{1,4}[\u4e00-\u9fff]{2,}/g, level: 4, desc_zh: '兼语句（派+人+V）', desc_en: 'Pivotal sentence (派+sb+V)'},

  // ─── 连动句（V1 + V2，同一主语连续动作）───
  {pattern: /(?<![别让叫请使派])[\u4e00-\u9fff]{1,4}[上下进出回过起][\u4e00-\u9fff]{2,6}/g, level: 3, desc_zh: '连动句（V1+趋向+V2）', desc_en: 'Serial verb (V1+dir+V2)'},

  // ─── "是"字句 / "有"字句 ───
  {pattern: /(?<![不没])是[\u4e00-\u9fff]{1,8}/g, level: 1, desc_zh: '"是"字句', desc_en: '"是" sentence'},
  {pattern: /(?<!没)有[\u4e00-\u9fff]{1,4}/g, level: 1, desc_zh: '"有"字句', desc_en: '"有" sentence'},

  // ─── 口语话语标记 ───
  {pattern: /你知道吗|我跟你说|说真的|老实说|说实话|换句话说|也就是说/g, level: 3, desc_zh: '口语话语标记', desc_en: 'Spoken discourse marker'},
  {pattern: /怎么说呢|话又说回来|话说回来|不管怎么说/g, level: 4, desc_zh: '口语话语标记（转折）', desc_en: 'Spoken discourse marker (concessive)'},

  // ─── 书面语动词（教学高频）───
  {pattern: /促进|推动|加强|提高|改善|实现|达到|满足|解决|处理|面临|承担|负责|适应|调整|改革|发展|建立|扩大|利用|采用|推行|执行|贯彻|落实|优化/g, level: 5, desc_zh: '书面语动词', desc_en: 'Written verb'},
  {pattern: /认为|指出|强调|表明|说明|显示|证明|反映|体现|表示|主张|提出|分析|探讨|研究|讨论|描述|解释/g, level: 5, desc_zh: '学术表达动词', desc_en: 'Academic verb'},

  // ─── 形容词重叠（AABB/ABAB式）───
  {pattern: /高高兴兴|开开心心|快快乐乐|干干净净|整整齐齐|安安静静|舒舒服服|清清楚楚|明明白白|简简单单|热热闹闹|漂漂亮亮|白白胖胖|大大小小|老老实实|认认真真|踏踏实实|仔仔细细|马马虎虎|平平淡淡|普普通通|清清爽爽|端端正正|稳稳当当/g, level: 2, desc_zh: '形容词重叠（AABB式）', desc_en: 'Adjective reduplication (AABB)'},

  // ─── 数量短语 ───
  {pattern: /[一二三四五六七八九十百千万两零半\d][个只条张本位名次间把朵块片双对群批套串碗杯瓶斤公斤米号岁年天月日种位分秒期届册幅颗扇匹][一-鿿]?/g, level: 1, desc_zh: '数量词（数+量词）', desc_en: 'Numeral+classifier'},

  // ─── 代词 ───
  {pattern: /我[们]?|你[们]?|(?<!其)他[们]?|她[们]?|它[们]?/g, level: 1, desc_zh: '人称代词', desc_en: 'Personal pronoun'},
  {pattern: /这[个些里样种时候天儿点位边]/g, level: 1, desc_zh: '指示代词（这…）', desc_en: 'Demonstrative (这…)'},
  {pattern: /那[个些里样种时候天儿点位边]/g, level: 1, desc_zh: '指示代词（那…）', desc_en: 'Demonstrative (那…)'},
  {pattern: /别的|有的/g, level: 1, desc_zh: '代词（别的/有的）', desc_en: 'Pronoun (别的/有的)'},

  // ─── 介词 / 方位 ───
  {pattern: /在[\u4e00-\u9fff]{1,6}[上中下里前后外旁边对面中间左右]/g, level: 1, desc_zh: '方位词（在…上/里）', desc_en: 'Locative (在…上/里)'},
  {pattern: /在[\u4e00-\u9fff]{2,6}(?![的])/g, level: 1, desc_zh: '介词（在+地点/时间）', desc_en: 'Preposition (在+location/time)'},

  // ─── 助词 ───
  // 的字结构：前面是修饰语（2-6字），后面是名词中心语（1-4字）
  // 排除"好吃/真的/是的/似的/对了/好了/错了/多了"等词语内嵌"的"
  {pattern: /(这个|那个|我|你|他|她|它|什么|怎么|哪|谁|好看|好听|好玩|好吃|好喝|漂亮|干净|聪明|重要|简单|复杂|新|旧|大|小|高|低|长|短|远|近|快|慢|便宜|贵|安全|危险|热闹|安静|冷|热|忙|累|开心|难过|伤心|高兴|生气|害怕|担心|奇怪|特别|普通|一般|正常|不对|不坏|不错|不好|最|很|非常|太|真|比较|更|一样|不同|各种|所有|一些|这些|那些|很多|很少|很大|很小|几个|几|一|二|三|四|五|六|七|八|九|十|百|千|万|红|白|黑|蓝|绿|黄|红|紫|灰|粉|中国|美国|英国|法国|德国|日本|韩国|北京|上海|广州|深圳|学校|医院|公司|银行|商店|饭店|老师|学生|医生|朋友|同学|妈妈|爸爸|哥哥|姐姐|弟弟|妹妹|先生|女士|小孩|大人|男人|女人|男孩|女孩|书|菜|衣服|水果|茶|水|米饭|面包|车|房子|手机|电脑|电影|音乐|问题|办法|事情|工作|学习|生活|天气|名字|地方|时候|样子|颜色|大小|长短|东西|人们|上次|这次|那次|下次|哪次|红色|白色|黑色|蓝色|绿色|黄色|紫色|灰色|粉色|好看|漂亮|可爱|有趣|无聊|有用|没用|重要|简单|复杂|困难|容易|好吃|好喝|好看|好听|好玩|辛苦|厉害|糟糕|干净|脏|整齐|乱|安静|吵|高兴|难过|伤心|开心|生气|害怕|担心|着急|奇怪|满意|不满|舒服|不舒服|冷|热|凉|暖|酸|甜|苦|辣|咸|香|臭)[的][\u4e00-\u9fff]{1,4}/g, level: 1, desc_zh: '结构助词（…的…）', desc_en: 'Structural particle (…的…)'},
  // 得字补语 v5.4：扩展非补语词排除字符集，新增 不由得/不得了/不得已/来不及/来得及/忍不住/舍不得
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要不来])(?<=[\u4e00-\u9fff])得[\u4e00-\u9fff]{1,10}/g, level: 3, desc_zh: '程度/状态补语（…得…）', desc_en: 'Degree/state complement (…得…)'},

  // ─── 简单并列结构 ───
  {pattern: /[\u4e00-\u9fff]{2,6}并[\u4e00-\u9fff]{2,6}/g, level: 3, desc_zh: '并列结构（A并B）', desc_en: 'Coordinating structure (A and B)'},
  {pattern: /了(?=[。！？\u4e00-\u9fff，、；：\n])/g, level: 1, desc_zh: '动态助词（了₁/了₂）', desc_en: 'Aspect particle (了₁/了₂)'},
  {pattern: /[\u4e00-\u9fff]{1,6}着[\u4e00-\u9fff]{0,4}/g, level: 3, desc_zh: '持续体（V着…）', desc_en: 'Durative aspect (V着…)'},
  {pattern: /[\u4e00-\u9fff]{1,6}过[\u4e00-\u9fff]{0,4}/g, level: 2, desc_zh: '经历体（V过…）', desc_en: 'Experiential aspect (V过…)'},

  // ─── 能愿动词 ───
  {pattern: /会[\u4e00-\u9fff]/g, level: 1, desc_zh: '能愿动词（会）', desc_en: 'Modal verb (会)'},
  {pattern: /能[\u4e00-\u9fff]/g, level: 1, desc_zh: '能愿动词（能）', desc_en: 'Modal verb (能)'},
  {pattern: /想[\u4e00-\u9fff]/g, level: 1, desc_zh: '能愿动词（想）', desc_en: 'Modal verb (想)'},
  {pattern: /要[\u4e00-\u9fff]/g, level: 1, desc_zh: '能愿动词（要）', desc_en: 'Modal verb (要)'},

  // ─── 频率 / 范围副词 ───
  {pattern: /常常|经常|往往|通常|有时|偶尔/g, level: 1, desc_zh: '频率副词', desc_en: 'Frequency adverb'},
  {pattern: /一起|一块儿/g, level: 1, desc_zh: '协同副词（一起）', desc_en: 'Adverb (一起)'},
  {pattern: /都(?!是)/g, level: 1, desc_zh: '范围副词（都）', desc_en: 'Range adverb (都)'},
  {pattern: /也/g, level: 1, desc_zh: '关联副词（也）', desc_en: 'Adverb (也)'},
  {pattern: /还(?!是)/g, level: 1, desc_zh: '关联副词（还）', desc_en: 'Adverb (还)'},
  {pattern: /再[来看去吃说写做]/g, level: 1, desc_zh: '副词（再）', desc_en: 'Adverb (再)'},
  {pattern: /先[^，。？！]{0,4}[然后再后]/g, level: 1, desc_zh: '时间副词（先…再）', desc_en: 'Adverb (先…再)'},

  // ─── 新增：钱数/日期/时间表示法（v5.4） ───
  {pattern: /\d+[.．]\d+[块元钱]|[零一二三四五六七八九十百千万亿]+[块元钱]|\d+[块元钱]/g, level: 1, desc_zh: '钱数表示法（…块/元）', desc_en: 'Money expression'},
  {pattern: /\d{4}[年\-\/\.]\d{1,2}[月\-\/\.]\d{1,2}[日号]?/g, level: 1, desc_zh: '日期表示法（X年X月X日）', desc_en: 'Date expression (YYYY/MM/DD)'},
  {pattern: /\d{1,2}[:：]\d{2}|\d{1,2}[点时]\d{1,2}[分]?|[零一二两三四五六七八九十]+[点][零一二三四五六七八九十半]+[分]?/g, level: 1, desc_zh: '时间表示法（X点X分）', desc_en: 'Clock time expression'},

  // ─── 新增：结构助词"地"（v5.4） ───
  {pattern: /(?<=[\u4e00-\u9fff])(?<![目的基各所在之此本土境])(地)(?![址图面带球铁盘方下上王位])[\u4e00-\u9fff]{1,6}/g, level: 1, desc_zh: '结构助词（…地+V）', desc_en: 'Adverbial particle (地)'},
  // ═══════════════════════════════════════════════════════════════
  // Level 2 — 初级 Elementary (HSK 2)
  // ═══════════════════════════════════════════════════════════════

  // ─── 时态 / 体标记 ───
  {pattern: /正在[\u4e00-\u9fff]{1,8}/g, level: 2, desc_zh: '进行体（正在）', desc_en: 'Progressive (正在)'},
  {pattern: /正[\u4e00-\u9fff]{1,4}呢/g, level: 2, desc_zh: '进行体（正…呢）', desc_en: 'Progressive (正…呢)'},
  {pattern: /已经[\u4e00-\u9fff]{1,10}了/g, level: 2, desc_zh: '完成体（已经…了）', desc_en: 'Perfective (已经…了)'},
  {pattern: /刚[刚才][\u4e00-\u9fff]{0,4}/g, level: 2, desc_zh: '短时体（刚/刚才）', desc_en: 'Recent past (刚/刚才)'},
  {pattern: /快要[^，。？！]{1,6}了|就要[^，。？！]{1,6}了/g, level: 2, desc_zh: '将完成体（快/就要…了）', desc_en: 'Imminent (快…了)'},

  // ─── 比较句（核心） ───
  {pattern: /比[\u4e00-\u9fff]{1,10}得?多/g, level: 2, desc_zh: '比较句（比…多）', desc_en: 'Comparative (比…多)'},
  {pattern: /比[\u4e00-\u9fff，]{1,10}[还更最]/g, level: 2, desc_zh: '比较句（比…还/更/最）', desc_en: 'Comparative (比…还/更/最)'},
  {pattern: /比[\u4e00-\u9fff，]{1,15}/g, level: 2, desc_zh: '比较句（比…）', desc_en: 'Comparative (比…)'},
  {pattern: /没有[\u4e00-\u9fff]{1,10}[好吃大漂亮高低快慢好远多]/g, level: 2, desc_zh: '比较句（没有…）', desc_en: 'Comparative (没有…)'},
  {pattern: /跟[^，。？！\n]{1,8}一[样般]/g, level: 2, desc_zh: '比较句（跟…一样）', desc_en: 'Comparative (跟…一样)'},
  {pattern: /不如[^，。？！\n]{1,8}/g, level: 2, desc_zh: '比较句（不如）', desc_en: 'Comparative (不如)'},

  // ─── 口语格式 ───
  {pattern: /该[\u4e00-\u9fff]{1,6}了/g, level: 2, desc_zh: '口语格式（该…了）', desc_en: 'Spoken format (该…了)'},
  {pattern: /都[\u4e00-\u9fff0-9]{1,6}了/g, level: 2, desc_zh: '口语格式（都…了）', desc_en: 'Spoken format (都…了)'},
  {pattern: /要[^，。？！]{0,4}[下雨下雪刮风]/g, level: 2, desc_zh: '口语格式（要下雨了）', desc_en: 'Spoken format (要…了)'},

  // ─── 能愿动词扩展 ───
  {pattern: /应该|应当/g, level: 2, desc_zh: '能愿动词（应该）', desc_en: 'Modal (应该)'},
  {pattern: /可以/g, level: 2, desc_zh: '能愿动词（可以）', desc_en: 'Modal (可以)'},
  {pattern: /必须|得(děi)/g, level: 2, desc_zh: '能愿动词（必须）', desc_en: 'Modal (必须)'},
  {pattern: /愿意|肯|敢/g, level: 2, desc_zh: '能愿动词（愿意/肯/敢）', desc_en: 'Modal (愿意/肯/敢)'},

  // ─── 可能补语 ───
  {pattern: /[\u4e00-\u9fff]得到[\u4e00-\u9fff]/g, level: 2, desc_zh: '可能补语（…得到…）', desc_en: 'Potential complement (V得到V)'},
  {pattern: /[\u4e00-\u9fff]{1,4}不起|[\u4e00-\u9fff]{1,4}不到|[\u4e00-\u9fff]{1,4}不了/g, level: 3, desc_zh: '可能补语否定', desc_en: 'Potential complement negation'},
  {pattern: /[\u4e00-\u9fff]{1,4}得[完好起]/g, level: 3, desc_zh: '可能补语肯定', desc_en: 'Potential complement affirmative'},

  // ─── 把 / 被 句（初步引入） ───
  {pattern: /把(?=[\u4e00-\u9fff])/g, level: 2, desc_zh: '把字句（把）', desc_en: '把-construction (把)'},
  {pattern: /被(?=[\u4e00-\u9fff])/g, level: 2, desc_zh: '被字句（被）', desc_en: '被-construction (被)'},
  {pattern: /给(?=[\u4e00-\u9fff]{1,3}[看听说读写打送])/g, level: 2, desc_zh: '介词（给）', desc_en: 'Preposition (给)'},

  // ─── 时间表达 ───
  {pattern: /的时候/g, level: 2, desc_zh: '时间表达（…的时候）', desc_en: 'Time expression (…的时候)'},
  {pattern: /以前|以后/g, level: 2, desc_zh: '时间表达（以前/以后）', desc_en: 'Time expression (以前/以后)'},
  {pattern: /从[\u4e00-\u9fff0-9]{1,8}[开始起]/g, level: 2, desc_zh: '时间起点（从…起/开始）', desc_en: 'Time starting point (从…起/开始)'},
  {pattern: /到[\u4e00-\u9fff0-9]{1,12}为止/g, level: 2, desc_zh: '时间终点（到…为止）', desc_en: 'Time endpoint (到…为止)'},

  // ─── 自 + 时间（教学高频） ───
  {pattern: /自\d{4}年/g, level: 3, desc_zh: '自+时间（自+年份）', desc_en: '自+time (自+year)'},
  {pattern: /自\d{1,2}月/g, level: 3, desc_zh: '自+时间（自+月份）', desc_en: '自+time (自+month)'},
  {pattern: /自\d{1,2}日/g, level: 3, desc_zh: '自+时间（自+日期）', desc_en: '自+time (自+date)'},
  {pattern: /自\d{4}年\d{1,2}月\d{1,2}日/g, level: 3, desc_zh: '自+时间（自+年月日）', desc_en: '自+time (自+full date)'},
  {pattern: /自[前昨今明后][天日年月周]/g, level: 3, desc_zh: '自+时间（自+相对时间）', desc_en: '自+time (相对时间)'},
  {pattern: /自[春夏秋冬早晚夜间午初末]/g, level: 3, desc_zh: '自+时间（自+季节时段）', desc_en: '自+time (自+季节)'},
  {pattern: /自(?:过去|现在|将来|目前|当下|当时|如今|平时)/g, level: 3, desc_zh: '自+时间（自+时间名词）', desc_en: '自+time (自+时间名词)'},
  {pattern: /自[\u4e00-\u9fff0-9]{1,10}以来/g, level: 5, desc_zh: '自……以来', desc_en: '自…以来 (Since…)'},
  {pattern: /自[\u4e00-\u9fff0-9]{1,10}以后/g, level: 5, desc_zh: '自……以后', desc_en: '自…以后 (After…)'},
  {pattern: /自[\u4e00-\u9fff0-9]{1,10}起/g, level: 5, desc_zh: '自……起', desc_en: '自…起 (From…)'},
  {pattern: /自[\u4e00-\u9fff0-9]{1,8}/g, level: 3, desc_zh: '自+时间（通用）', desc_en: '自+time (general)'},

  // ─── 动量 / 动词重叠 ───
  {pattern: /[一二三四五六七八九十几多][次遍趟回场]/g, level: 2, desc_zh: '动量表达', desc_en: 'Verb frequency'},
  {pattern: /一下/g, level: 2, desc_zh: '动量补语（一下）', desc_en: 'Frequency complement (一下)'},

  // ─── "得"字补语初步 ───
  // 使用 negative lookbehind 排除非补语词
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要])(?<=[\u4e00-\u9fff])得(?!并不)[\u4e00-\u9fff]{1,4}/g, level: 2, desc_zh: '程度补语初步', desc_en: 'Degree complement (basic)'},
  // 结果补语：V+结果词（不含"好"，因为"好吃/好看"是形容词不是结果补语）
  // 要求：前面的动词至少1字 + 结果词本身 = 总匹配≥2字，避免"明"等单字误匹配
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要明天昨后])(?<=[\u4e00-\u9fff]{1,2})[到见完错对住懂透明白清楚干净走跑开](?=[的了着过\u4e00-\u9fff])/g, level: 2, desc_zh: '结果补语（V+结果）', desc_en: 'Result complement (V+result)'},
  {pattern: /看起来|看上去|看起来有点儿/g, level: 2, desc_zh: '情态副词（看起来/看上去）', desc_en: 'Modal adverb (看起来/看上去)'},
  {pattern: /一般来说|总的来说|现在看来/g, level: 3, desc_zh: '方式副词（一般来说）', desc_en: 'Manner adverb (一般来说)'},

  // ─── 新增：序数/疑问/选择连词（v5.4） ───
  {pattern: /第[一二三四五六七八九十百千\d]+[个次间位名回遍场面页节课章节期步天年月日代]?/g, level: 2, desc_zh: '序数表示法（第…）', desc_en: 'Ordinal number (第…)'},
  {pattern: /[\u4e00-\u9fff，]{2,20}[，]?(好吗|可以吗|行吗|怎么样)[？?]?/g, level: 2, desc_zh: '附加疑问（…好吗/可以吗/行吗/怎么样）', desc_en: 'Tag question (好吗/可以吗/行吗/怎么样)'},
  {pattern: /是不是[\u4e00-\u9fff]{1,15}/g, level: 2, desc_zh: '正反疑问（是不是+VP）', desc_en: 'A-not-A question (是不是+VP)'},
  {pattern: /[\u4e00-\u9fff，]{2,25}吧[？！?]/g, level: 2, desc_zh: '推测疑问（…吧？）', desc_en: 'Conjectural question (…吧?)'},
  {pattern: /(?<![许])或(?![者许然则])|或者/g, level: 2, desc_zh: '选择连词（或/或者）', desc_en: 'Alternative conjunction (或/或者)'},

  // ─── 新增：概数表示法（v5.4） ───
  {pattern: /几[十百千]?[多个只条张本件位次间块瓶杯双对群]/g, level: 2, desc_zh: '概数表示法（几十+量词）', desc_en: 'Approximate number (几+CL)'},
  {pattern: /\d+多[个只条张本件位次间块岁天年月周]|[一二三四五六七八九]十多[个只条张本件位次间块岁]/g, level: 2, desc_zh: '概数表示法（数+多+量词）', desc_en: 'Approximate number (N+多+CL)'},

  // ─── 新增：疑问代词扩展（v5.4） ───
  {pattern: /为什么|怎么样|怎样/g, level: 2, desc_zh: '疑问代词（为什么/怎么样/怎样）', desc_en: 'Interrogative (为什么/怎么样/怎样)'},
  {pattern: /什么时候|什么样/g, level: 2, desc_zh: '疑问代词（什么时候/什么样）', desc_en: 'Interrogative (什么时候/什么样)'},

  // ─── 新增：比较句扩展（v5.4） ───
  {pattern: /比[\u4e00-\u9fff]{1,12}[一些一点]/g, level: 2, desc_zh: '比较句（比…一些/一点）', desc_en: 'Comparative (比…一些/一点)'},

  // ─── 新增：口语格式/短时表达（v5.4） ───
  {pattern: /不一会儿/g, level: 2, desc_zh: '短时表达（不一会儿）', desc_en: 'Short time (不一会儿)'},
  {pattern: /还是[\u4e00-\u9fff]{1,15}吧/g, level: 2, desc_zh: '口语格式（还是…吧）', desc_en: 'Spoken format (还是…吧)'},

  // ─── 新增：趋向补语/状态补语（v5.4） ───
  {pattern: /(?<=[上下进出回过起])[来去](?![了着过\u4e00-\u9fff])/g, level: 2, desc_zh: '简单趋向补语（Vd+来/去）', desc_en: 'Simple directional complement (Vd+来/去)'},
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要])(?<=[\u4e00-\u9fff])得不[\u4e00-\u9fff]{1,4}/g, level: 2, desc_zh: '状态补语否定（V+得不+Adj）', desc_en: 'State complement negation (V+得不+Adj)'},

  // ─── 新增：特殊句式（v5.4） ───
  {pattern: /有(?:趣|用|名|道理|意义|关系|经验|能力|效果|办法|希望|信心|把握|必要|好处|坏处|价值|前途|出息|意思|帮助|影响|礼貌|教养|水平|责任|压力|可能|意见|问题)/g, level: 2, desc_zh: '"有"字句（有+抽象名词）', desc_en: '"有" sentence (abstract noun)'},
  {pattern: /[送给借还递发寄留交带卖退租赔赏奖派]给[\u4e00-\u9fff]{1,8}/g, level: 2, desc_zh: '双宾语句（V给+人+物）', desc_en: 'Double object (V给+N+thing)'},
  {pattern: /什么的(?!时候|样)/g, level: 2, desc_zh: '列举未尽（…什么的）', desc_en: 'Enumeration (什么的)'},

  // ─── 新增：紧缩复句/日期（v5.4） ───
  {pattern: /[\u4e00-\u9fff]{1,3}了(就|再|才|还|又|然后|接着|马上|立刻|便)[\u4e00-\u9fff]{1,8}/g, level: 2, desc_zh: '紧缩复句（V1了…V2）', desc_en: 'Condensed clause (V1了…V2)'},
  {pattern: /[数字序]?(\d{4}|\d{2}|\d{1})[年](\d{1,2})[月](\d{1,2})[日号]/g, level: 2, desc_zh: '日期表达（年月日 连写式）', desc_en: 'Date expression (year/month/day continuous)'},
  {pattern: /(?:\d{1,2}[年]|[一二三四五六七八九十\d]{1,2}[年])?(?:\d{1,2}[月]|[一二三四五六七八九十\d]{1,2}[月])(?:\d{1,2}[日号]|[一二三四五六七八九十\d]{1,2}[日号])/g, level: 2, desc_zh: '日期表达（年月日）', desc_en: 'Date expression'},
  // ═══════════════════════════════════════════════════════════════
  // Level 3 — 中级 Intermediate (HSK 3-4)
  // ═══════════════════════════════════════════════════════════════

  // ─── 因果复句 ───
  {pattern: /因为[\u4e00-\u9fff，]{1,20}所以/g, level: 3, desc_zh: '因为……所以', desc_en: '因为……所以 (Because…so)'},
  {pattern: /由于[\u4e00-\u9fff，]{1,20}[因此所以因而]/g, level: 3, desc_zh: '由于……因此', desc_en: '由于……因此 (Due to…)'},
  {pattern: /[\u4e00-\u9fff]{1,10}是因为/g, level: 3, desc_zh: '……是因为', desc_en: '…是因为 (…is because)'},
  {pattern: /因为[\u4e00-\u9fff，]{1,6}所以[\u4e00-\u9fff]{1,6}才/g, level: 4, desc_zh: '因果强调（因为…所以…才）', desc_en: 'Causal emphasis (因为…所以…才)'},

  // ─── 转折让步复句 ───
  {pattern: /虽然[\u4e00-\u9fff，]{1,20}但是/g, level: 3, desc_zh: '虽然……但是', desc_en: '虽然……但是 (Although…but)'},
  {pattern: /虽然[\u4e00-\u9fff，]{1,20}可是|虽然[\u4e00-\u9fff，]{1,20}不过/g, level: 3, desc_zh: '虽然……可是/不过', desc_en: '虽然……可是 (Although…however)'},
  {pattern: /但是|可是|不过/g, level: 3, desc_zh: '转折连词', desc_en: 'But (但是/可是/不过)'},
  {pattern: /[\u4e00-\u9fff]{1,8}是[\u4e00-\u9fff]{1,8}，就是/g, level: 3, desc_zh: '转折（A是A，就是…）', desc_en: 'Concessive (A是A, 就是…)'},

  // ─── 选择复句 ───
  {pattern: /不是[\u4e00-\u9fff，]{1,10}就是[\u4e00-\u9fff，]{1,10}/g, level: 3, desc_zh: '选择（不是…就是…）', desc_en: 'Alternative (不是…就是…)'},
  {pattern: /要么[\u4e00-\u9fff，]{1,10}要么/g, level: 4, desc_zh: '选择（要么…要么…）', desc_en: 'Alternative (要么…要么…)'},

  // ─── 承接复句 ───
  {pattern: /先[\u4e00-\u9fff，]{1,8}然后[\u4e00-\u9fff]{1,8}/g, level: 2, desc_zh: '承接（先…然后…）', desc_en: 'Sequential (先…然后…)'},

  // ─── 递进复句 ───
  {pattern: /并且[\u4e00-\u9fff]{0,8}/g, level: 3, desc_zh: '递进（并且）', desc_en: 'Progressive (并且)'},

  // ─── 条件假设复句 ───
  {pattern: /如果[\u4e00-\u9fff，]{1,20}就/g, level: 3, desc_zh: '如果……就', desc_en: '如果……就 (If…then)'},
  {pattern: /要是[\u4e00-\u9fff，]{1,20}就|假如[\u4e00-\u9fff，]{1,20}就/g, level: 3, desc_zh: '要是/假如……就', desc_en: '要是……就 (If…then)'},
  {pattern: /只有[\u4e00-\u9fff，]{1,15}才/g, level: 3, desc_zh: '只有……才', desc_en: '只有……才 (Only if…then)'},
  {pattern: /只要[\u4e00-\u9fff，]{1,15}就|只要[\u4e00-\u9fff，]{1,15}便/g, level: 3, desc_zh: '只要……就', desc_en: '只要……就 (As long as…then)'},
  {pattern: /无论[\u4e00-\u9fff，]{1,15}都|无论[\u4e00-\u9fff，]{1,15}也|不管[\u4e00-\u9fff，]{1,15}都|不管[\u4e00-\u9fff，]{1,15}也/g, level: 3, desc_zh: '无论/不管……都/也', desc_en: '无论……都 (No matter…)'},

  // ─── 递进并列复句 ───
  {pattern: /不但[\u4e00-\u9fff，]{1,15}而且|不但[\u4e00-\u9fff，]{1,15}还|不但[\u4e00-\u9fff，]{1,15}也/g, level: 3, desc_zh: '不但……而且/还/也', desc_en: '不但……而且 (Not only…)'},
  {pattern: /一边[\u4e00-\u9fff，]{1,10}一边/g, level: 3, desc_zh: '一边……一边', desc_en: '一边……一边 (Simultaneous)'},
  {pattern: /又[\u4e00-\u9fff，；]{1,8}又/g, level: 3, desc_zh: '又……又', desc_en: '又……又 (Both…and)'},
  {pattern: /越[\u4e00-\u9fff，]{1,8}越/g, level: 3, desc_zh: '越……越', desc_en: '越……越 (The more…the more)'},
  {pattern: /除了[\u4e00-\u9fff，]{1,12}以外|除了[\u4e00-\u9fff，]{1,12}之外/g, level: 3, desc_zh: '除了……以外', desc_en: '除了……以外 (Besides)'},
  {pattern: /除了[\u4e00-\u9fff，]{1,12}还|除了[\u4e00-\u9fff，]{1,12}也/g, level: 3, desc_zh: '除了……还/也', desc_en: '除了……还 (Besides…also)'},

  // ─── 目的复句 ───
  {pattern: /为了[\u4e00-\u9fff]{1,15}/g, level: 3, desc_zh: '目的（为了）', desc_en: 'Purpose (为了)'},

  // ─── 把字句完整形式 ───
  {pattern: /把[\u4e00-\u9fff]{2,15}得/g, level: 3, desc_zh: '把字句（把…得）', desc_en: '把-construction (把…得)'},
  {pattern: /把[\u4e00-\u9fff]{2,15}了/g, level: 3, desc_zh: '把字句（把…了）', desc_en: '把-construction (把…了)'},
  {pattern: /把[\u4e00-\u9fff]{2,15}[放在送给带给扔丢吃喝拿拉推搬翻收拾洗打扫收发寄]/g, level: 3, desc_zh: '把字句', desc_en: '把-construction'},

  // ─── 被字句完整形式 ───
  {pattern: /被[\u4e00-\u9fff]{1,12}[吃了打了发现了知道看见听到]/g, level: 3, desc_zh: '被字句', desc_en: '被-construction'},
  {pattern: /叫[\u4e00-\u9fff]{1,10}[给]?了|让[\u4e00-\u9fff]{1,10}[给]?了/g, level: 3, desc_zh: '被动（叫/让）', desc_en: 'Passive (叫/让)'},
  {pattern: /被[\u4e00-\u9fff]{1,10}给/g, level: 3, desc_zh: '被……给', desc_en: '被…给 (Passive with 给)'},

  // ─── 程度 / 结果补语 ───
  // 排除非补语词前缀（觉得→得不是补语标记）
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要])得[\u4e00-\u9fff]{1,12}[好快慢对错清楚漂亮干净厉害糟糕辛苦轻松]/g, level: 3, desc_zh: '程度补语（V+得+adj）', desc_en: 'Degree complement (V+得+adj)'},
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要])得[\u4e00-\u9fff；，]{1,8}[很非常太真]/g, level: 3, desc_zh: '程度补语（V+得+程度副词）', desc_en: 'Degree complement (V+得+degree)'},

  // ─── 趋向补语 ───
  // 动词+趋向词。排除"其他""尤其""一起"等组合
  {pattern: /(?<!一)(?<![其])(?<=[\u4e00-\u9fff]{2,4})(出来|进去|上去|下来|过来|过去|起来|回来|回去)/g, level: 3, desc_zh: '趋向补语', desc_en: 'Directional complement'},
  // 单字动词+趋向补语
  {pattern: /(?<![其一二三四五六七八九十])(?<=[\u4e00-\u9fff])(出来|进去|上去|下来|回来|回去)(?![\u4e00-\u9fff])/g, level: 3, desc_zh: '趋向补语', desc_en: 'Directional complement'},

  // ─── 结果补语 ───
  {pattern: /到[\u4e00-\u9fff]{1,10}了/g, level: 3, desc_zh: '结果补语（…到…了）', desc_en: 'Result complement (…到…了)'},
  {pattern: /(?<![觉懂晓获取赢记值懒免博得使显舍得忍要明天昨后])(?<=[\u4e00-\u9fff]{1,2})[到见完错对住懂透明白清楚干净走跑开](?=[的了着过\u4e00-\u9fff])/g, level: 2, desc_zh: '结果补语（V+结果）', desc_en: 'Result complement (V+result)'},


  // ─── 口语格式（中级） ───
  {pattern: /不了[了]/g, level: 3, desc_zh: '口语格式（…不了了）', desc_en: 'Spoken format'},
  {pattern: /不了|不起/g, level: 3, desc_zh: '可能补语否定', desc_en: 'Potential complement negation'},
  {pattern: /谁说[的呢]/g, level: 3, desc_zh: '口语格式（谁说…）', desc_en: 'Spoken format'},
  {pattern: /X就X(点儿)?吧/g, level: 3, desc_zh: '口语格式（X就X吧）', desc_en: 'Spoken format (X就X吧)'},
  {pattern: /X什么(啊)?/g, level: 3, desc_zh: '口语格式（X什么）', desc_en: 'Spoken format (X什么)'},

  // ─── 强调 / 固定格式 ───
  // "连……也（不/没）"由结构模式覆盖（更精确的gap匹配）
  {pattern: /值得/g, level: 3, desc_zh: '值得', desc_en: '值得 (Worth)'},
  {pattern: /来不及|来得及/g, level: 3, desc_zh: '来得及/来不及', desc_en: '来得及/来不及'},
  {pattern: /忍不住|不得不|不能不/g, level: 3, desc_zh: '双重否定/情态', desc_en: 'Double negation'},
  {pattern: /越来越[\u4e00-\u9fff]{1,6}/g, level: 3, desc_zh: '越来越', desc_en: '越来越 (More and more)'},
  {pattern: /对[\u4e00-\u9fff]{1,8}[感兴趣满意意思]/g, level: 3, desc_zh: '对……（感兴趣/满意）', desc_en: '对…(interested/satisfied)'},
  {pattern: /除了/g, level: 3, desc_zh: '介词（除了）', desc_en: 'Preposition (除了)'},
  // ─── 新增：程度补语扩展（v5.4） ───
  {pattern: /[\u4e00-\u9fff]{1,5}得很(?!好|多|快|大|小)/g, level: 3, desc_zh: '程度补语（…得很）', desc_en: 'Degree complement (…得很)'},
  {pattern: /[\u4e00-\u9fff]{1,5}极了/g, level: 3, desc_zh: '程度补语（…极了）', desc_en: 'Degree complement (…极了)'},
  {pattern: /(?<![打杀饥冻气急])([烦困累饿冻热涩酸痛妇忙涨贵穷])死了(?!心)/g, level: 3, desc_zh: '程度补语（…死了）', desc_en: 'Degree complement (…死了)'},

  // ─── 新增：比较句变体（v5.4） ───
  {pattern: /比[\u4e00-\u9fff]{1,8}[看听说读写做走跑吃喝玩乐睡学唱]得[\u4e00-\u9fff]{1,4}/g, level: 3, desc_zh: '比较句（比…V+得+Adj）', desc_en: 'Comparative (比…V+得+Adj)'},
  {pattern: /不比[\u4e00-\u9fff]{1,12}/g, level: 3, desc_zh: '比较句（A不比B+Adj）', desc_en: 'Comparative (不比…)'},
  {pattern: /[\u4e00-\u9fff]{1,4}得比[\u4e00-\u9fff]{1,8}[\u4e00-\u9fff]{1,4}/g, level: 3, desc_zh: '比较句（V+得+比+B+Adj）', desc_en: 'Comparative (V+得+比+B+Adj)'},
  {pattern: /比[\u4e00-\u9fff]{1,8}[多早晚少][\u4e00-\u9fff]{1,6}\d+[个次天年月周分钟钟头小时秒钟]/g, level: 3, desc_zh: '比较句（比…多/少/早/晚+V+数量）', desc_en: 'Comparative (比…多/少/早/晚+V+Num)'},

  // ─── 新增：把字句完整形式（v5.4） ───
  {pattern: /把[\u4e00-\u9fff]{1,10}[放挂摆贴写画寄送拿扔丢搬移藏][在到][\u4e00-\u9fff]{1,8}/g, level: 3, desc_zh: '把字句（把+N+V+在/到+处所）', desc_en: '把-construction (把+N+V+在/到+place)'},
  {pattern: /把[\u4e00-\u9fff]{1,8}[送交递还寄发卖退租借]给[\u4e00-\u9fff]{1,8}/g, level: 3, desc_zh: '把字句（把+N1+V+给+N2）', desc_en: '把-construction (把+N1+V+给+N2)'},
  {pattern: /把[\u4e00-\u9fff]{1,10}[打扫洗收拾整理修改检查翻译复习预习学习][干净好完清楚]/g, level: 3, desc_zh: '把字句（把+N+V+结果补语）', desc_en: '把-construction (把+N+V+result)'},

  // ─── 新增：被动句变体（v5.4） ───
  {pattern: /[叫让][\u4e00-\u9fff]{1,8}[给][\u4e00-\u9fff]{1,8}/g, level: 3, desc_zh: '被动句（叫/让…给+V）', desc_en: 'Passive (叫/让…给+V)'},

  // ─── 新增：复句格式（v5.4） ───
  {pattern: /一会儿[\u4e00-\u9fff]{1,8}一会儿[\u4e00-\u9fff]{1,8}/g, level: 3, desc_zh: '并列（一会儿…一会儿…）', desc_en: 'Alternating (一会儿…一会儿…)'},
  {pattern: /(?<![就才也还])[\u4e00-\u9fff]{1,4}是[\u4e00-\u9fff]{1,4}[，,]\s*[就是不过]/g, level: 3, desc_zh: '转折（X是X，就是/不过…）', desc_en: 'Concessive (X是X, 就是/不过…)'},
  {pattern: /不是[\u4e00-\u9fff，]{1,20}[吗么][？！?]/g, level: 3, desc_zh: '反问句（不是……吗？）', desc_en: 'Rhetorical question (不是…吗?)'},

  // ─── 新增：疑问代词非疑问用法（v5.4） ───
  {pattern: /什么[\u4e00-\u9fff]{0,3}[都也]/g, level: 3, desc_zh: '疑问代词任指（什么…都/也）', desc_en: 'Indefinite pronoun (什么…都/也)'},
  {pattern: /谁[\u4e00-\u9fff]{0,3}[都也]/g, level: 3, desc_zh: '疑问代词任指（谁…都/也）', desc_en: 'Indefinite pronoun (谁…都/也)'},
  {pattern: /哪[里儿][\u4e00-\u9fff]{0,3}[都也]/g, level: 3, desc_zh: '疑问代词任指（哪儿…都/也）', desc_en: 'Indefinite pronoun (哪儿…都/也)'},

  // ─── 新增：固定格式（v5.4） ───
  {pattern: /不[\u4e00-\u9fff]不[\u4e00-\u9fff]/g, level: 3, desc_zh: '固定格式（不A不B）', desc_en: 'Fixed format (不A不B)'},
  {pattern: /[\u4e00-\u9fff]{1,4}[了过]?\d+[天年月日小时分钟秒钟周]/g, level: 3, desc_zh: '数量补语（V+时量补语）', desc_en: 'Time-measure complement (V+duration)'},
  {pattern: /[\u4e00-\u9fff]得[上出下进回过起][来去]|[\u4e00-\u9fff]不[上出下进回过起][来去]/g, level: 3, desc_zh: '可能补语（V+得/不+趋向补语）', desc_en: 'Potential complement (V+得/不+directional)'},
  {pattern: /一[个只条张本件位次间块瓶杯双对群批套把台架支座种]一[个只条张本件位次间块瓶杯双对群批套把台架支座种]/g, level: 3, desc_zh: '数量重叠（一量+一量）', desc_en: 'Numeral-classifier reduplication (一CL一CL)'},

  // ─── 新增：紧缩复句与连动句（v5.4） ───
  {pattern: /[\u4e00-\u9fff]{1,4}[了]就[\u4e00-\u9fff]{1,8}/g, level: 3, desc_zh: '紧缩复句（V了就V）', desc_en: 'Condensed clause (V了就V)'},
  {pattern: /[来去][\u4e00-\u9fff]{1,10}(?![了着过地得个些])/g, level: 3, desc_zh: '连动句（来/去+V2 目的）', desc_en: 'Serial verb purpose (来/去+V2)'},
  {pattern: /(?<![在])[\u4e00-\u9fff]{1,3}着[\u4e00-\u9fff]{1,6}[\u4e00-\u9fff]{2,8}/g, level: 3, desc_zh: '连动句（V1着+V2 方式）', desc_en: 'Serial verb manner (V1着+V2)'},
  {pattern: /[看听说读写做走跑吃喝玩学][\u4e00-\u9fff]{1,4}[了](?![就就])[\u4e00-\u9fff]{1,10}[就再又才然后接着最后]/g, level: 3, desc_zh: '承接复句（V1了…V2）', desc_en: 'Sequential clause (V1了…V2)'},
  {pattern: /通过[\u4e00-\u9fff]{1,8}/g, level: 4, desc_zh: '介词（通过）', desc_en: 'Preposition (通过)'},
  {pattern: /按照[\u4e00-\u9fff]{1,8}/g, level: 4, desc_zh: '介词（按照）', desc_en: 'Preposition (按照)'},

  // ═══════════════════════════════════════════════════════════════
  // Level 4 — 中高级 Upper-Intermediate (HSK 4)
  // ═══════════════════════════════════════════════════════════════

  // ─── 让步转折进阶 ───
  {pattern: /尽管[\u4e00-\u9fff，]{1,18}但[是]?/g, level: 4, desc_zh: '尽管……但', desc_en: '尽管……但 (Despite…)'},
  {pattern: /即使[\u4e00-\u9fff，]{1,18}也[是]?/g, level: 4, desc_zh: '即使……也', desc_en: '即使……也 (Even if…)'},
  {pattern: /既然[\u4e00-\u9fff，]{1,15}就[是]?/g, level: 4, desc_zh: '既然……就', desc_en: '既然……就 (Since…then)'},
  {pattern: /与其[\u4e00-\u9fff，]{1,15}不如/g, level: 4, desc_zh: '与其……不如', desc_en: '与其……不如 (Rather than…)'},
  {pattern: /不是[\u4e00-\u9fff，]{1,12}而是/g, level: 4, desc_zh: '不是……而是', desc_en: '不是……而是 (Not…but rather)'},
  {pattern: /固然[\u4e00-\u9fff，；]{1,12}但/g, level: 4, desc_zh: '让步（固然……但）', desc_en: 'Concessive (固然…但)'},

  // ─── 条件假设变体 ───
  {pattern: /倘若[\u4e00-\u9fff，]{1,15}便|假若[\u4e00-\u9fff，]{1,15}则/g, level: 4, desc_zh: '假设（倘若/假若）', desc_en: 'Hypothetical (倘若/假若)'},
  {pattern: /的话[\u4e00-\u9fff，]{0,6}[那就]/g, level: 4, desc_zh: '假设（的话）', desc_en: 'Hypothetical (的话)'},

  // ─── 话语标记 ───
  {pattern: /换句话说|也就是说|换言之/g, level: 4, desc_zh: '话语标记（换言之）', desc_en: 'Discourse marker (换言之)'},
  {pattern: /例如|比如|举例来说/g, level: 4, desc_zh: '话语标记（例如）', desc_en: 'Discourse marker (例如)'},
  {pattern: /首先[\u4e00-\u9fff，]{1,12}其次|首先[\u4e00-\u9fff，]{1,12}然后|首先[\u4e00-\u9fff，]{1,12}接着/g, level: 4, desc_zh: '序数标记（首先…其次）', desc_en: 'Sequential marker'},
  {pattern: /总之|总的来说|一句话|简而言之/g, level: 4, desc_zh: '总结标记', desc_en: 'Summary marker'},
  {pattern: /具体来说|确切地说|准确地说/g, level: 4, desc_zh: '具体化标记', desc_en: 'Specification marker'},

  // ─── 强调 / 反问 ───
  {pattern: /正是|恰恰是|尤其是|特别是/g, level: 4, desc_zh: '强调（正是/尤其是）', desc_en: 'Emphasis (正是/尤其是)'},
  {pattern: /难道[\u4e00-\u9fff？?]{1,12}[？?]/g, level: 4, desc_zh: '反问（难道）', desc_en: 'Rhetorical question (难道)'},
  {pattern: /到底/g, level: 4, desc_zh: '强调疑问（到底）', desc_en: 'Emphatic question (到底)'},
  {pattern: /岂不是|何尝不是/g, level: 4, desc_zh: '反问（岂不是/何尝）', desc_en: 'Rhetorical question'},

  // ─── 因果 / 承接 ───
  {pattern: /因此[\u4e00-\u9fff]{0,10}/g, level: 4, desc_zh: '因果（因此）', desc_en: 'Causal (因此)'},
  {pattern: /于是|因而|故/g, level: 4, desc_zh: '承接（于是/因而）', desc_en: 'Sequential (于是/因而)'},

  // ─── 递进 / 对比 ───
  {pattern: /不仅[\u4e00-\u9fff，]{1,12}还|不仅[\u4e00-\u9fff，]{1,12}也|不仅[\u4e00-\u9fff，]{1,12}而且/g, level: 4, desc_zh: '不仅……还/也/而且', desc_en: '不仅…还 (Not only…)'},
  {pattern: /甚至[\u4e00-\u9fff，]{1,10}都|甚至于/g, level: 4, desc_zh: '递进（甚至）', desc_en: 'Progressive (甚至)'},
  {pattern: /之所以[\u4e00-\u9fff，]{1,18}是因为/g, level: 4, desc_zh: '之所以……是因为', desc_en: '之所以…是因为'},
  {pattern: /与其说[\u4e00-\u9fff，]{1,10}不如说/g, level: 4, desc_zh: '与其说……不如说', desc_en: '与其说…不如说'},

  // ─── 否定强调 ───
  {pattern: /并非|并不是|并没有/g, level: 4, desc_zh: '否定强调（并非）', desc_en: 'Emphatic negation (并非)'},

  // ─── 双重否定强调 ───
  {pattern: /没有[\u4e00-\u9fff]{0,4}不[\u4e00-\u9fff]{0,4}/g, level: 4, desc_zh: '双重否定（没有…不…）', desc_en: 'Double negation (没有…不…)'},

  // ─── 比喻 ───
  {pattern: /像[\u4e00-\u9fff，]{1,12}[一样一般似的]/g, level: 4, desc_zh: '比喻（像……一样）', desc_en: 'Simile (像…一样)'},
  {pattern: /好像[\u4e00-\u9fff，]{1,12}[一样]/g, level: 4, desc_zh: '比喻（好像……一样）', desc_en: 'Simile (好像…一样)'},

  // ─── 新增：把字句变体（v5.4） ───
  {pattern: /把[\u4e00-\u9fff]{1,8}给[\u4e00-\u9fff]{1,6}[了着]/g, level: 4, desc_zh: '把字句（把…给…了/着）', desc_en: '把-construction (把…给…了/着)'},

  // ─── 新增：被动句变体（v5.4） ───
  {pattern: /[被叫让][\u4e00-\u9fff]{1,8}给[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '被动句（被/叫/让…给…）', desc_en: 'Passive (被/叫/让…给…)'},

  // ─── 新增：趋向补语引申用法（v5.4） ───
  {pattern: /(?:关|锁|闭|穿|戴|盖|蒙|遮|补|填|加|装|系|捆|合)[上]/g, level: 4, desc_zh: '趋向补语引申（上：结果实现）', desc_en: 'Directional complement extended (上: result)'},
  {pattern: /(?:想|看|听|找|猜|认|觉察|分辨|领悟|感觉|发现|创造|研究|开发|制造|设计)[出]/g, level: 4, desc_zh: '趋向补语引申（出：从无到有）', desc_en: 'Directional complement extended (出: emergence)'},
  {pattern: /(?:想|记|建立|引|唤|勾|响|提|谈|聊|讨论|筹备|组织|发动|开展|发起|兴|掀)[起]/g, level: 4, desc_zh: '趋向补语引申（起：开始/涉及）', desc_en: 'Directional complement extended (起: initiation)'},
  {pattern: /(?:留|写|记|剩|存|订|录|省|收|买|租|摘|脱|放)[下]/g, level: 4, desc_zh: '趋向补语引申（下：留存/完成）', desc_en: 'Directional complement extended (下: retention)'},

  // ─── 新增：四字格格式（v5.4） ───
  {pattern: /大[\u4e00-\u9fff]大[\u4e00-\u9fff]/g, level: 4, desc_zh: '四字格（大A大B）', desc_en: 'Four-character pattern (大A大B)'},
  {pattern: /一[\u4e00-\u9fff]一[\u4e00-\u9fff]/g, level: 4, desc_zh: '四字格（一A一B）', desc_en: 'Four-character pattern (一A一B)'},

  // ─── 新增：复句关联词（v5.4） ───
  {pattern: /或者[\u4e00-\u9fff，]{1,15}或者/g, level: 4, desc_zh: '选择复句（或者…或者…）', desc_en: 'Alternative (或者…或者…)'},
  {pattern: /然而(?!说)/g, level: 4, desc_zh: '转折连词（然而）', desc_en: 'Contrastive conjunction (然而)'},
  {pattern: /否则[\u4e00-\u9fff，]{0,10}/g, level: 4, desc_zh: '条件否定（否则）', desc_en: 'Conditional negation (否则)'},

  // ─── 新增：副词扩展（v5.4） ───
  {pattern: /即将[\u4e00-\u9fff]{1,8}/g, level: 4, desc_zh: '时间副词（即将）', desc_en: 'Time adverb (即将)'},
  {pattern: /渐渐[\u4e00-\u9fff]{1,8}/g, level: 4, desc_zh: '时间副词（渐渐）', desc_en: 'Time adverb (渐渐)'},
  {pattern: /尽快[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '时间副词（尽快）', desc_en: 'Time adverb (尽快)'},
  {pattern: /一再[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '频率副词（一再）', desc_en: 'Frequency adverb (一再)'},
  {pattern: /再三[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '频率副词（再三）', desc_en: 'Frequency adverb (再三)'},
  {pattern: /几乎[\u4e00-\u9fff]{1,10}/g, level: 4, desc_zh: '程度副词（几乎）', desc_en: 'Degree adverb (几乎)'},
  {pattern: /极(?!其|为|了)[一-鿿]{0,6}/g, level: 4, desc_zh: '程度副词（极）', desc_en: 'Degree adverb (极)'},
  {pattern: /共[一-鿿]{0,8}/g, level: 4, desc_zh: '范围副词（共）', desc_en: 'Range adverb (共)'},
  {pattern: /按时[一-鿿]{0,6}/g, level: 4, desc_zh: '时间副词（按时）', desc_en: 'Time adverb (按时)'},
  {pattern: /似乎[\u4e00-\u9fff]{1,10}/g, level: 4, desc_zh: '情态副词（似乎）', desc_en: 'Modal adverb (似乎)'},
  {pattern: /的确[\u4e00-\u9fff]{1,8}/g, level: 4, desc_zh: '语气副词（的确）', desc_en: 'Modal adverb (的确)'},
  {pattern: /究竟[\u4e00-\u9fff]{1,12}/g, level: 4, desc_zh: '疑问副词（究竟）', desc_en: 'Interrogative adverb (究竟)'},

  // ─── 新增：连词/助词/固定短语（v5.4） ───
  {pattern: /以及/g, level: 4, desc_zh: '并列连词（以及）', desc_en: 'Coordinating conjunction (以及)'},
  {pattern: /此外/g, level: 4, desc_zh: '补充连词（此外）', desc_en: 'Additive conjunction (此外)'},
  {pattern: /[\u4e00-\u9fff]{1,10}似的/g, level: 4, desc_zh: '比拟助词（…似的）', desc_en: 'Simile particle (似的)'},
  {pattern: /说不定/g, level: 4, desc_zh: '固定短语（说不定）', desc_en: 'Fixed phrase (说不定)'},
  {pattern: /彼此/g, level: 4, desc_zh: '相互代词（彼此）', desc_en: 'Reciprocal pronoun (彼此)'},
  // ═══════════════════════════════════════════════════════════════
  // Level 5 — 高级 Advanced (HSK 5)
  // ═══════════════════════════════════════════════════════════════

  // ─── 转折 / 反预期 ───
  {pattern: /恰恰相反|恰恰/g, level: 5, desc_zh: '反预期（恰恰）', desc_en: 'Counter-expectation (恰恰)'},
  {pattern: /反而|反倒/g, level: 5, desc_zh: '反转（反而）', desc_en: 'Reversal (反而)'},
  {pattern: /不料|没想到|谁知|谁料/g, level: 5, desc_zh: '反预期（不料/没想到）', desc_en: 'Counter-expectation (不料)'},
  {pattern: /尽管如此|即便如此|虽然如此/g, level: 5, desc_zh: '让步总结', desc_en: 'Concessive summary'},
  {pattern: /即便[\u4e00-\u9fff，]{1,15}也/g, level: 5, desc_zh: '让步（即便…也）', desc_en: 'Concessive (即便…也)'},

  // ─── 目的 / 原因 ───
  {pattern: /旨在|意在|目的在于|目的就是/g, level: 5, desc_zh: '目的表达', desc_en: 'Purpose expression'},
  {pattern: /以致|以至于/g, level: 5, desc_zh: '结果（以致）', desc_en: 'Result (以致)'},
  {pattern: /鉴于|考虑到/g, level: 5, desc_zh: '原因（鉴于/考虑到）', desc_en: 'Reason (鉴于)'},

  // ─── 伴随 / 并存 ───
  {pattern: /与此同时|同时/g, level: 5, desc_zh: '并存（与此同时）', desc_en: 'Co-occurrence (与此同时)'},
  {pattern: /随着[\u4e00-\u9fff，]{1,15}[的增加的变化的发展的提高的进步的深入]/g, level: 5, desc_zh: '伴随（随着）', desc_en: 'Accompanying (随着)'},
  {pattern: /伴随着[\u4e00-\u9fff，]{1,10}/g, level: 5, desc_zh: '伴随（伴随着）', desc_en: 'Accompanying (伴随着)'},

  // ─── 介词结构 / 限定 ───
  {pattern: /以[\u4e00-\u9fff，]{1,10}为/g, level: 5, desc_zh: '介词结构（以…为）', desc_en: 'Prepositional structure (以…为)'},
  {pattern: /以[\u4e00-\u9fff，]{1,10}为基础|以[\u4e00-\u9fff，]{1,10}为中心|以[\u4e00-\u9fff，]{1,10}为代表/g, level: 5, desc_zh: '介词结构（以…为基础）', desc_en: 'Prepositional structure (以…为)'},
  {pattern: /对此|就此|对此而言|就此而言/g, level: 5, desc_zh: '指代（对此）', desc_en: 'Reference (对此)'},
  {pattern: /由[\u4e00-\u9fff，]{1,10}[的负责承担担任主持主导]/g, level: 5, desc_zh: '被动标记（由…的）', desc_en: 'Passive marker (由…)'},

  // ─── 强调断言 ───
  {pattern: /不可否认|毋庸置疑|不言而喻/g, level: 5, desc_zh: '强调断言', desc_en: 'Emphatic assertion'},
  {pattern: /不切实际|不约而同|不言而喻|不可思议|不自量力|不以为然|不知所措|不遗余力|不寒而栗|不以为意|不胫而走|不速之客|一尘不染|一举两得|一鸣惊人|一举成名|一帆风顺|一蹴而就|一分为二|一针见血|心不在焉|画蛇添足|守株待兔|亡羊补牢|揠苗助长|刻舟求剑|对牛弹琴|杯弓蛇影|叶公好龙|井底之蛙|自相矛盾|掩耳盗铃|塞翁失马|望梅止渴|纸上谈兵|破釜沉舟|卧薪尝胆|四面楚歌|负荆请罪|完璧归赵|毛遂自荐|三顾茅庐|狐假虎威|画龙点睛|胸有成竹|津津有味|小心翼翼|自言自语|自由自在|各种各样|名副其实|理直气壮|理所当然|有声有色|入乡随俗|见义勇为|取长补短|异口同声|千方百计|深思熟虑|从容不迫|持之以恒|自强不息|兢兢业业|废寝忘食|争先恐后|奋发图强|众志成城|万众一心|齐心协力|和衷共济|同舟共济|相辅相成|相得益彰|相映成趣|举一反三|触类旁通|融会贯通|豁然开朗|恍然大悟|喜出望外|目瞪口呆|哑口无言|啼笑皆非|哭笑不得|忍俊不禁|莞尔一笑|喜忧参半|悲喜交加|乐此不疲|乐在其中|津津乐道|赞不绝口|叹为观止|拍案叫绝|拍手称快|爱不释手|依依不舍|恋恋不舍|念念不忘|朝思暮想|魂牵梦萦|心驰神往|梦寐以求|望眼欲穿|翘首以盼/g, level: 5, desc_zh: '成语/四字格', desc_en: 'Idiom / Four-character expression'},
  {pattern: /所谓/g, level: 5, desc_zh: '话语标记（所谓）', desc_en: 'Discourse marker (所谓)'},

  // ─── 并列关联 ───
  // "一方面…另一方面"由结构模式覆盖（更精确的gap匹配）
  {pattern: /既[\u4e00-\u9fff，]{0,5}又[\u4e00-\u9fff，]{0,5}|既[\u4e00-\u9fff，]{0,5}也[\u4e00-\u9fff，]{0,5}/g, level: 5, desc_zh: '并列（既…又/也）', desc_en: 'Coordination (既…又)'},

  // ─── 书面否定 ───
  {pattern: /尚未|仍未|并未|无从|未必/g, level: 5, desc_zh: '书面否定（尚未/未必）', desc_en: 'Written negation (尚未)'},

  // ─── 高级时间表达 ───
  {pattern: /在[\u4e00-\u9fff，]{1,12}当天/g, level: 5, desc_zh: '时间表达（在…当天）', desc_en: 'Time expression (在…当天)'},
  {pattern: /在[\u4e00-\u9fff，]{1,12}那[天晚刻候]/g, level: 5, desc_zh: '时间表达（在…那天/晚）', desc_en: 'Time expression (在…那天/晚)'},
  {pattern: /在[\u4e00-\u9fff，]{1,12}此[时刻间天]/g, level: 5, desc_zh: '时间表达（在…此刻）', desc_en: 'Time expression (在…此刻)'},
  {pattern: /在[\u4e00-\u9fff，]{1,12}[之前之后期间]/g, level: 5, desc_zh: '时间表达（在…之前/后）', desc_en: 'Time expression (在…之前/后)'},
  {pattern: /在[\u4e00-\u9fff，]{1,12}时(?!候)/g, level: 5, desc_zh: '时间表达（在…时）', desc_en: 'Time expression (在…时)'},
  {pattern: /在[\u4e00-\u9fff，]{1,12}以前/g, level: 4, desc_zh: '时间表达（在…以前）', desc_en: 'Time expression (在…以前)'},
  {pattern: /当[\u4e00-\u9fff，]{1,18}时候/g, level: 2, desc_zh: '时间表达（当…时候）', desc_en: 'Time expression (当…时候)'},
  {pattern: /当[\u4e00-\u9fff，]{1,18}时(?!候)/g, level: 2, desc_zh: '时间表达（当…时）', desc_en: 'Time expression (当…时)'},
  {pattern: /自[\u4e00-\u9fff，]{1,8}以来/g, level: 5, desc_zh: '时间结构（自…以来）', desc_en: 'Time structure (自…以来)'},
  {pattern: /迄今为止|时至今日|至今|直到现在/g, level: 5, desc_zh: '时间表达（至今）', desc_en: 'Time expression (迄今)'},

  // ─── 书面程度副词 ───
  {pattern: /极为|极其|格外|分外|颇为|相当|十分|异常|尤为/g, level: 5, desc_zh: '书面程度副词', desc_en: 'Written degree adverb'},

  // ─── 高级介词 ───
  {pattern: /关于[\u4e00-\u9fff]{1,10}/g, level: 4, desc_zh: '介词（关于）', desc_en: 'Preposition (关于)'},
  {pattern: /对于[\u4e00-\u9fff]{1,10}/g, level: 4, desc_zh: '介词（对于）', desc_en: 'Preposition (对于)'},
  {pattern: /正[因由于为][\u4e00-\u9fff]{0,6}如此/g, level: 5, desc_zh: '因果（正因如此）', desc_en: 'Causal (正因为如此)'},

  // ─── 强调方法 ───
  {pattern: /再也不[一-鿿]/g, level: 5, desc_zh: '强调否定（再也不…）', desc_en: 'Emphatic negation (再也不…)'},
  {pattern: /再也没[一-鿿]/g, level: 5, desc_zh: '强调否定（再也没…）', desc_en: 'Emphatic negation (再也没…)'},
  {pattern: /可(?=[\u4e00-\u9fff]{1,4}[了啦啊呀呢吧])/g, level: 5, desc_zh: '强调（副词"可"）', desc_en: 'Emphasis (adverb 可)'},
  {pattern: /怎么都[\u4e00-\u9fff]{0,4}[不没]/g, level: 5, desc_zh: '强调否定（怎么都/也+不/没）', desc_en: 'Emphatic negation (怎么都/也+不/没)'},
  {pattern: /怎么也[\u4e00-\u9fff]{0,4}[不没]/g, level: 5, desc_zh: '强调否定（怎么都/也+不/没）', desc_en: 'Emphatic negation (怎么都/也+不/没)'},
  {pattern: /非[\u4e00-\u9fff，]{1,10}不可/g, level: 6, desc_zh: '强调（非…不可）', desc_en: 'Emphasis (非…不可)'},

  // ─── 新增：程度副词扩展（v5.4） ───
  {pattern: /过于[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '程度副词（过于）', desc_en: 'Degree adverb (过于)'},
  {pattern: /稍微[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '程度副词（稍微）', desc_en: 'Degree adverb (稍微)'},
  {pattern: /大都/g, level: 5, desc_zh: '范围副词（大都）', desc_en: 'Range adverb (大都)'},

  // ─── 新增：频率/持续/时间副词（v5.4） ───
  {pattern: /不时/g, level: 5, desc_zh: '频率副词（不时）', desc_en: 'Frequency adverb (不时)'},
  {pattern: /仍旧[\u4e00-\u9fff]{1,6}/g, level: 5, desc_zh: '持续副词（仍旧）', desc_en: 'Continuity adverb (仍旧)'},
  {pattern: /依旧[\u4e00-\u9fff]{1,6}/g, level: 5, desc_zh: '持续副词（依旧）', desc_en: 'Continuity adverb (依旧)'},
  {pattern: /一向[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '时间副词（一向）', desc_en: 'Time adverb (一向)'},
  {pattern: /再次[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '频率副词（再次）', desc_en: 'Frequency adverb (再次)'},
  {pattern: /偷偷[\u4e00-\u9fff]{1,6}/g, level: 5, desc_zh: '方式副词（偷偷）', desc_en: 'Manner adverb (偷偷)'},

  // ─── 新增：语气/情态副词（v5.4） ───
  {pattern: /毕竟/g, level: 5, desc_zh: '语气副词（毕竟）', desc_en: 'Modal adverb (毕竟)'},
  {pattern: /不免[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '语气副词（不免）', desc_en: 'Modal adverb (不免)'},
  {pattern: /差[一]?点儿/g, level: 5, desc_zh: '情态副词（差（一）点儿）', desc_en: 'Modal adverb (差（一）点儿)'},
  {pattern: /干脆[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '语气副词（干脆）', desc_en: 'Modal adverb (干脆)'},
  {pattern: /明明[\u4e00-\u9fff]{1,15}/g, level: 5, desc_zh: '语气副词（明明）', desc_en: 'Modal adverb (明明)'},
  {pattern: /总算[\u4e00-\u9fff]{1,10}/g, level: 5, desc_zh: '语气副词（总算）', desc_en: 'Modal adverb (总算)'},

  // ─── 新增：介词/连词（v5.4） ───
  {pattern: /凭[\u4e00-\u9fff]{1,12}/g, level: 5, desc_zh: '介词（凭）', desc_en: 'Preposition (凭)'},
  {pattern: /依据[\u4e00-\u9fff]{1,10}/g, level: 5, desc_zh: '介词（依据）', desc_en: 'Preposition (依据)'},
  {pattern: /加上[\u4e00-\u9fff]{1,8}/g, level: 5, desc_zh: '递进连词（加上）', desc_en: 'Additive conjunction (加上)'},

  // ─── 新增：程度补语扩展（v5.4） ───
  {pattern: /[\u4e00-\u9fff]{1,6}得不得了/g, level: 5, desc_zh: '程度补语（得+不得了）', desc_en: 'Degree complement (得+不得了)'},
  {pattern: /[\u4e00-\u9fff]{1,6}得慌/g, level: 5, desc_zh: '程度补语（得+慌）', desc_en: 'Degree complement (得+慌)'},
  {pattern: /[\u4e00-\u9fff]{1,4}得厉害/g, level: 5, desc_zh: '程度补语（得+厉害）', desc_en: 'Degree complement (得+厉害)'},
  {pattern: /[\u4e00-\u9fff]{1,4}(?:坏|透)了/g, level: 5, desc_zh: '程度补语（坏/透+了）', desc_en: 'Degree complement (坏/透+了)'},

  // ─── 新增：固定格式（v5.4） ───
  {pattern: /[\u4e00-\u9fff]{1,10}也好/g, level: 5, desc_zh: '让步语气（…也好）', desc_en: 'Concessive particle (也好)'},
  {pattern: /不敢当/g, level: 5, desc_zh: '固定短语（不敢当）', desc_en: 'Fixed phrase (不敢当)'},
  {pattern: /[\u4e00-\u9fff]来[\u4e00-\u9fff]去/g, level: 5, desc_zh: '固定格式（A来A去）', desc_en: 'Fixed pattern (A来A去)'},
  // ═══════════════════════════════════════════════════════════════════
  // Level 6 — 精通 Proficient (HSK 6 / Academic)
  // ═══════════════════════════════════════════════════════════════════

  // ─── 文言否定 ───
  {pattern: /而非|非但/g, level: 6, desc_zh: '文言否定（而非）', desc_en: 'Classical negation (而非)'},
  {pattern: /未[\u4e00-\u9fff]{0,4}[能可曾]|未尝|未曾/g, level: 6, desc_zh: '文言否定（未）', desc_en: 'Classical negation (未)'},

  // ─── 书面语介词/连词 ───
  {pattern: /则[\u4e00-\u9fff]?/g, level: 6, desc_zh: '书面语（则）', desc_en: 'Written (则)'},
  {pattern: /于[\u4e00-\u9fff]{1,6}/g, level: 6, desc_zh: '书面介词（于）', desc_en: 'Written prep (于)'},
  {pattern: /毕业于[\u4e00-\u9fff]{1,10}/g, level: 6, desc_zh: '书面语（毕业于）', desc_en: 'Written (毕业于)'},

  // ─── 文言成分 ───
  {pattern: /亦[\u4e00-\u9fff，]{0,6}[无不未是]/g, level: 6, desc_zh: '文言成分（亦）', desc_en: 'Classical element (亦)'},
  {pattern: /亦[\u4e00-\u9fff，]{0,3}是|亦是/g, level: 6, desc_zh: '文言判断（亦/亦是）', desc_en: 'Classical copula'},
  {pattern: /且[\u4e00-\u9fff，]{0,4}[不未]|且[\u4e00-\u9fff，]{0,8}而言/g, level: 6, desc_zh: '文言递进/限定', desc_en: 'Classical progressive'},
  {pattern: /若[\u4e00-\u9fff，]{0,6}则|若[\u4e00-\u9fff，]{0,6}便/g, level: 6, desc_zh: '文言条件（若…则）', desc_en: 'Classical conditional'},
  {pattern: /在此|于此|至此|届时/g, level: 6, desc_zh: '文言指示代词', desc_en: 'Classical demonstrative'},

  // ─── 高级让步 ───
  {pattern: /任凭|哪怕|纵然/g, level: 6, desc_zh: '高级让步', desc_en: 'Advanced concessive'},
  {pattern: /诚然[\u4e00-\u9fff，]{1,12}但[是]?/g, level: 6, desc_zh: '高级让步（诚然）', desc_en: 'Advanced concessive (诚然)'},
  {pattern: /尽管[\u4e00-\u9fff，；]{1,15}[如此仍然依旧依然还是]/g, level: 6, desc_zh: '高级让步（尽管…仍）', desc_en: 'Advanced concessive (尽管…仍)'},

  // ─── 高级总结 / 承接 ───
  {pattern: /归根结底|总而言之|综上所述|概而言之|总体而言|总的来说/g, level: 6, desc_zh: '总结标记', desc_en: 'Summary marker'},
  {pattern: /进而|从而|继而|随后/g, level: 6, desc_zh: '高级承接', desc_en: 'Advanced sequential'},

  // ─── 高级递进 ───
  {pattern: /乃至|甚至于|以至于/g, level: 6, desc_zh: '递进（乃至）', desc_en: 'Progressive (乃至)'},

  // ─── 评价表达 ───
  {pattern: /毋庸置疑|无可厚非|无可非议|不足为奇|不言而喻/g, level: 6, desc_zh: '评价表达', desc_en: 'Evaluation expression'},
  {pattern: /毋庸[讳言赘述置言质疑]/g, level: 6, desc_zh: '书面语（毋庸）', desc_en: 'Written (毋庸)'},

  // ─── 目的 / 结构 ───
  {pattern: /以期|旨在/g, level: 6, desc_zh: '目的（以期）', desc_en: 'Purpose (以期)'},
  {pattern: /处于[\u4e00-\u9fff，]{1,10}状态|处于[\u4e00-\u9fff，]{1,10}阶段/g, level: 6, desc_zh: '状态表达', desc_en: 'State expression'},

  // ─── 视角 / 限定表达 ───
  {pattern: /从[\u4e00-\u9fff，]{1,12}来看|从[\u4e00-\u9fff，]{1,12}而言|从[\u4e00-\u9fff，]{1,12}出发/g, level: 6, desc_zh: '视角标记', desc_en: 'Perspective marker'},
  {pattern: /对[\u4e00-\u9fff，]{1,12}而言|就[\u4e00-\u9fff，]{1,12}而言|在[\u4e00-\u9fff，]{1,12}看来/g, level: 6, desc_zh: '限定表达（…而言）', desc_en: 'Limiting expression (…而言)'},

  // ─── 高级介词结构 ───
  {pattern: /作为[\u4e00-\u9fff，]{1,10}[的重要的关键的核心的基础的主要]/g, level: 6, desc_zh: '作为…', desc_en: '作为… (As…)'},
  {pattern: /基于[\u4e00-\u9fff，]{1,10}/g, level: 6, desc_zh: '基于', desc_en: 'Based on (基于)'},

  // ─── 书面语连接 ───
  {pattern: /亦[\u4e00-\u9fff，]{0,6}/g, level: 6, desc_zh: '高级关联（亦）', desc_en: 'Advanced conjunction (亦)'},
  {pattern: /诚如[\u4e00-\u9fff，]{1,10}所言|正如[\u4e00-\u9fff，]{1,10}所说/g, level: 6, desc_zh: '引用标记（诚如/正如）', desc_en: 'Citation marker'},
  {pattern: /由此可见|综上可见|由此可知|由此看来/g, level: 6, desc_zh: '推论标记（由此可见）', desc_en: 'Inference marker'},

  // ─── 书面语副词 ───
  {pattern: /甚[\u4e00-\u9fff，]{0,3}/g, level: 6, desc_zh: '书面程度副词（甚）', desc_en: 'Written degree adverb (甚)'},
  {pattern: /往往|每每|时常/g, level: 6, desc_zh: '书面频率副词', desc_en: 'Written frequency adverb'},
  {pattern: /但凡|凡是/g, level: 6, desc_zh: '条件（但凡/凡是）', desc_en: 'Condition (但凡/凡是)'},
  {pattern: /竟[\u4e00-\u9fff，]{0,4}|竟然[\u4e00-\u9fff，]{0,6}|居然[\u4e00-\u9fff，]{0,6}/g, level: 6, desc_zh: '意外（竟然/居然）', desc_en: 'Unexpected (竟然/居然)'},

  // ═══════════════════════════════════════════════════════════════
  // v5.0 — 新增模式（来源：语法点检索表格 1488 条新例句）
  // ═══════════════════════════════════════════════════════════════

  // ─── 一+量词+比+一+量词（递进比较） ───
  {pattern: /一[\u4e00-\u9fff]{1,2}比一[\u4e00-\u9fff]{1,2}/g, level: 3, desc_zh: '递进比较（一X比一X）', desc_en: 'Progressive comparative (一X比一X)'},

  // ─── 有+量词+名（评价达到） ───
  {pattern: /有[\u4e00-\u9fff0-9]{1,4}(高|长|远|重|多|深|厚|宽|大|岁)/g, level: 2, desc_zh: '评价句（有…高/多）', desc_en: 'Evaluation (有…高)'},

  // ─── 对…来说 ───
  {pattern: /对[\u4e00-\u9fff]{1,8}来说/g, level: 3, desc_zh: '对…来说', desc_en: 'For… (对…来说)'},

  // ─── 马上 / 赶快 / 赶紧 ───
  {pattern: /马上|赶快|赶紧|立刻|连忙/g, level: 2, desc_zh: '时间副词（马上/赶快）', desc_en: 'Time adverb (马上/赶快)'},

  // ─── 故意 / 特意 ───
  {pattern: /故意|特意|专门/g, level: 3, desc_zh: '方式副词（故意/特意）', desc_en: 'Manner adverb (故意/特意)'},

  // ─── 互相 / 彼此 ───
  {pattern: /互相|彼此|相互/g, level: 3, desc_zh: '方式副词（互相）', desc_en: 'Manner adverb (互相)'},

  // ─── 只不过 / 倒 ───
  {pattern: /只不过|倒(?!是)/g, level: 4, desc_zh: '语气副词（只不过/倒）', desc_en: 'Modal adverb (只不过/倒)'},

  // ─── 也许 / 恐怕 / 大概 ───
  {pattern: /也许|恐怕|大概|可能(?!补)/g, level: 2, desc_zh: '情态副词（也许/大概）', desc_en: 'Modal adverb (也许/大概)'},

  // ─── 重新 / 继续 ───
  {pattern: /重新|继续|接着/g, level: 3, desc_zh: '时间副词（重新/继续）', desc_en: 'Time adverb (重新/继续)'},

  // ─── 紧缩复句（一…就…） ───
  {pattern: /一[\u4e00-\u9fff]{1,4}就[\u4e00-\u9fff]{1,4}/g, level: 3, desc_zh: '紧缩复句（一…就…）', desc_en: 'Condensed clause (一…就…)'},

  // ─── A是A / 一是一 / ───
  {pattern: /[\u4e00-\u9fff]{1,4}是[\u4e00-\u9fff]{1,4}，是/g, level: 3, desc_zh: '口语格式（A是A，是B）', desc_en: 'Spoken format (A是A, 是B)'},

  // ─── 用不着 / 犯不着 ───
  {pattern: /用不着|犯不着|犯不上|大不了/g, level: 3, desc_zh: '固定短语（用不着）', desc_en: 'Fixed phrase (用不着)'},

  // ─── 来得及 / 来不及 ───
  {pattern: /来不及|来得及/g, level: 2, desc_zh: '可能补语（来不及/来得及）', desc_en: 'Potential complement (来不及/来得及)'},

  // ─── 差不多 / 左右 / 上下 ───
  {pattern: /差不多|左右|前后|上下/g, level: 2, desc_zh: '概数表达', desc_en: 'Approximate number'},

  // ─── 各 / 每 ───
  {pattern: /各[\u4e00-\u9fff]{1,4}|每[\u4e00-\u9fff]{1,4}/g, level: 2, desc_zh: '范围代词（各/每）', desc_en: 'Distributive pronoun (各/每)'},

  // ─── 特殊结构 ───
  {pattern: /与其说[\u4e00-\u9fff，]{1,10}不如说/g, level: 5, desc_zh: '比喻（与其说…不如说）', desc_en: 'Rather (与其说…不如说)'},
  {pattern: /说是[\u4e00-\u9fff]{1,6}，其实/g, level: 4, desc_zh: '转折（说是…其实…）', desc_en: 'Concessive (说是…其实…)'},

  // ─── 口语高频补充（v5.3） ───
  // "别担心/别客气/别着急" 等含"别"的固定口语词组（优先匹配，列在通用 别+VP 之前）
  {pattern: /别担心|别客气|别着急|别介意|别见怪|别误会/g, level: 2, desc_zh: '口语短语（别+固定）', desc_en: 'Spoken phrase (别+fixed)'},
  // "算了/得了" 放弃/劝阻语气
  {pattern: /算了[吧呗]?|得了[吧]?/g, level: 2, desc_zh: '口语短语（算了/得了）', desc_en: 'Spoken phrase (算了/得了)'},
  // 双重否定（不得不/不能不）
  {pattern: /不得不[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '双重否定（不得不）', desc_en: 'Double negation (不得不)'},
  {pattern: /不能不[\u4e00-\u9fff]{1,6}/g, level: 4, desc_zh: '双重否定（不能不）', desc_en: 'Double negation (不能不)'},
  // 只要…就… 条件句
  {pattern: /只要[^，。？！；\n]{2,15}就[\u4e00-\u9fff]/g, level: 3, desc_zh: '条件句（只要…就…）', desc_en: 'Conditional (只要…就…)'},
  // 一边…一边…
  {pattern: /一边[\u4e00-\u9fff]{1,8}一边[\u4e00-\u9fff]{1,8}/g, level: 2, desc_zh: '并列状语（一边…一边…）', desc_en: 'Simultaneous action (一边…一边…)'},
  // 越来越…
  {pattern: /越来越[\u4e00-\u9fff]{1,6}/g, level: 2, desc_zh: '递进（越来越…）', desc_en: 'Progressive (越来越…)'},
  // 越…越…
  {pattern: /越[\u4e00-\u9fff]{1,6}越[\u4e00-\u9fff]{1,6}/g, level: 3, desc_zh: '递进（越…越…）', desc_en: 'Progressive (越…越…)'},

  // ─── 新增：趋向补语5引申用法（v5.4） ───
  {pattern: /[一-鿿]{1,4}(?:下来|下去|起来|过来)(?![一-鿿])/g, level: 6, desc_zh: '趋向补语5（V+下来/下去/起来/过来）', desc_en: 'Directional complement extended 5'},];


// ═══════════════════════════════════════════════════════════════
// STRUCTURAL PATTERNS (head-tail gap matching, for complex structures)
// Each: { head, tail, gap: {min, max}, exclude, level, desc_zh, desc_en }
// ═══════════════════════════════════════════════════════════════

const STRUCTURAL_PATTERNS = [
  // ── 比较/对比（多词尾） ──
  { head: '跟', tail: '差不多', gap: {min: 1, max: 10}, exclude: '，。？！；\n', level: 3, desc_zh: '比较句（跟…差不多）', desc_en: 'Comparative (跟…差不多)'},
  { head: '跟', tail: '不同', gap: {min: 1, max: 10}, exclude: '，。？！；\n', level: 3, desc_zh: '比较句（跟…不同）', desc_en: 'Comparative (跟…不同)'},
  { head: '与', tail: '不同', gap: {min: 1, max: 10}, exclude: '，。？！；\n', level: 4, desc_zh: '比较（与…不同）', desc_en: 'Comparative (与…不同)'},
  { head: '与', tail: '相比', gap: {min: 1, max: 10}, exclude: '，。？！；\n', level: 4, desc_zh: '比较（与…相比）', desc_en: 'Comparative (与…相比)'},

  // ── 强调结构 ──
  { head: '连', tail: '都', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 3, desc_zh: '连…都', desc_en: '连…都 (Even…)'},
  { head: '连', tail: '也', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 3, desc_zh: '连…也', desc_en: '连…也 (Even…)'},

  // ── 补语兜底 ──
  // 注意：看得见 (head"看得"+tail"见"，gap=0)；听得懂 (head"听"+tail"得懂"，gap=0)
  { head: '看得', tail: '见', gap: {min: 0, max: 0}, exclude: '，。？！；\n', level: 2, desc_zh: '可能补语（看得见）', desc_en: 'Potential complement (看得见)'},
  { head: '听', tail: '得懂', gap: {min: 0, max: 0}, exclude: '，。？！；\n', level: 2, desc_zh: '可能补语（听得懂）', desc_en: 'Potential complement (听得懂)'},

  // ── 自+时间兜底 ──
  { head: '自', tail: '开始', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 5, desc_zh: '时间结构（自…开始）', desc_en: 'Time structure (自…开始)'},
  { head: '自', tail: '结束', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 5, desc_zh: '时间结构（自…结束）', desc_en: 'Time structure (自…结束)'},

  // ═══ v5.0 新增（来源：语法点检索表格） ═══

  // ── 固定格式：一X也/都不… ──
  { head: '一', tail: '都不', gap: {min: 1, max: 8}, exclude: '，。？！；\n', level: 3, desc_zh: '强调否定（一…都不…）', desc_en: 'Emphatic negation (一…都不…)'},
  { head: '一', tail: '也不', gap: {min: 1, max: 8}, exclude: '，。？！；\n', level: 3, desc_zh: '强调否定（一…也不…）', desc_en: 'Emphatic negation (一…也不…)'},

  // ── 由…组成 ──
  { head: '由', tail: '组成', gap: {min: 2, max: 15}, exclude: '，。？！；\n', level: 4, desc_zh: '由…组成', desc_en: 'Composed of (由…组成)'},

  // ── 由…负责/担任/承担 ──
  { head: '由', tail: '负责', gap: {min: 2, max: 12}, exclude: '，。？！；\n', level: 5, desc_zh: '被动（由…负责）', desc_en: 'Passive (由…负责)'},

  // ── 是…的 强调句（完整结构） ──
  { head: '是', tail: '的', gap: {min: 3, max: 20}, exclude: '，。？！；\n', level: 4, desc_zh: '是…的强调句', desc_en: '是…的 cleft sentence'},

  // ── 除了…以外 ──
  { head: '除了', tail: '以外', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 3, desc_zh: '除了…以外', desc_en: 'Besides (除了…以外)'},

  // ── 除了…之外 ──
  { head: '除了', tail: '之外', gap: {min: 1, max: 12}, exclude: '，。？！；\n', level: 3, desc_zh: '除了…之外', desc_en: 'Besides (除了…之外)'},

  // ── 一方面…另一方面 ──
  { head: '一方面', tail: '另一方面', gap: {min: 3, max: 15}, exclude: '，。？！；\n', level: 5, desc_zh: '并列（一方面…另一方面）', desc_en: 'Coordination (一方面…另一方面)'},

  // ── 看起来/看上去 + 形容词 ──
  { head: '看起来', tail: '很', gap: {min: 0, max: 2}, exclude: '，。？！；\n', level: 2, desc_zh: '情态（看起来很…）', desc_en: 'Modal (看起来很…)'},
  { head: '看上去', tail: '很', gap: {min: 0, max: 2}, exclude: '，。？！；\n', level: 2, desc_zh: '情态（看上去很…）', desc_en: 'Modal (看上去很…)'},

  // ── 一量比一量 递进比较 ──
  { head: '一', tail: '比一', gap: {min: 1, max: 3}, exclude: new Set('，。？！；\n'), level: 3, desc_zh: '递进比较（一X比一X）', desc_en: 'Progressive comparative (一X比一X)'},

  // ── v5.3 新增 ──

  // 不管/无论…都/也
  { head: '不管', tail: '都', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 3, desc_zh: '条件（不管…都）', desc_en: 'Conditional (不管…都)'},
  { head: '不管', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 3, desc_zh: '条件（不管…也）', desc_en: 'Conditional (不管…也)'},
  { head: '无论', tail: '都', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '条件（无论…都）', desc_en: 'Conditional (无论…都)'},
  { head: '无论', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '条件（无论…也）', desc_en: 'Conditional (无论…也)'},

  // 宁可/宁愿…也不/也要
  { head: '宁可', tail: '也不', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '取舍（宁可…也不…）', desc_en: 'Trade-off (宁可…也不…)'},
  { head: '宁愿', tail: '也不', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '取舍（宁愿…也不…）', desc_en: 'Trade-off (宁愿…也不…)'},

  // 不是…而是…
  { head: '不是', tail: '而是', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '对比（不是…而是…）', desc_en: 'Contrast (不是…而是…)'},

  // 之所以…是因为…
  { head: '之所以', tail: '是因为', gap: {min: 1, max: 25}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '因果（之所以…是因为…）', desc_en: 'Causal (之所以…是因为…)'},

  // 与其…不如…
  { head: '与其', tail: '不如', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '取舍（与其…不如…）', desc_en: 'Trade-off (与其…不如…)'},

  // 即使/就算…也…
  { head: '即使', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '让步（即使…也…）', desc_en: 'Concessive (即使…也…)'},
  { head: '就算', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '让步（就算…也…）', desc_en: 'Concessive (就算…也…)'},

  // ── 复句关联词对 (Compound conjunction pairs) ──

  // Level 4 — 中高级
  { head: '首先', tail: '其次', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '承接（首先…其次…）', desc_en: 'Sequential (首先…其次…)' },
  { head: '既', tail: '又', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '并列（既…又…）', desc_en: 'Coordination (既…又…)' },
  { head: '既', tail: '也', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '并列（既…也…）', desc_en: 'Coordination (既…也…)' },
  { head: '假如', tail: '就', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '假设（假如…就…）', desc_en: 'Hypothetical (假如…就…)' },
  { head: '万一', tail: '就', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '假设（万一…就…）', desc_en: 'Hypothetical (万一…就…)' },
  { head: '既然', tail: '就', gap: {min: 1, max: 25}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '因果（既然…就…）', desc_en: 'Causal (既然…就…)' },
  { head: '哪怕', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '让步（哪怕…也…）', desc_en: 'Concessive (哪怕…也…)' },
  { head: '哪怕', tail: '还', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '让步（哪怕…还…）', desc_en: 'Concessive (哪怕…还…)' },

  // Level 5 — 高级
  { head: '尽管', tail: '但是', gap: {min: 1, max: 25}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '让步（尽管…但是…）', desc_en: 'Concessive (尽管…但是…)' },
  { head: '一旦', tail: '就', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '条件（一旦…就…）', desc_en: 'Conditional (一旦…就…)' },
  { head: '除非', tail: '才', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '条件（除非…才…）', desc_en: 'Conditional (除非…才…)' },
  { head: '除非', tail: '否则', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '条件（除非…否则…）', desc_en: 'Conditional (除非…否则…)' },
  { head: '再', tail: '也', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '让步（再…也…）', desc_en: 'Concessive (再…也…)' },

  // Level 6 — 精通
  { head: '凡是', tail: '都', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 6, desc_zh: '条件（凡是…都…）', desc_en: 'Conditional (凡是…都…)' },
  { head: '要么', tail: '要么', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 6, desc_zh: '选择（要么…要么…）', desc_en: 'Alternative (要么…要么…)' },
  { head: '不但不', tail: '反而', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 6, desc_zh: '递进反转（不但不…反而…）', desc_en: 'Contrastive (不但不…反而…)' },
  { head: '不但没', tail: '反而', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 6, desc_zh: '递进反转（不但没…反而…）', desc_en: 'Contrastive (不但没…反而…)' },

  // Level 7 — 高等
  { head: '固然', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '让步（固然…也…）', desc_en: 'Concessive (固然…也…)' },
  { head: '纵然', tail: '也', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '让步（纵然…也…）', desc_en: 'Concessive (纵然…也…)' },
  { head: '鉴于', tail: '应当', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '因果（鉴于…应当）', desc_en: 'Causal (鉴于…应当)' },
  { head: '鉴于', tail: '必须', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '因果（鉴于…必须）', desc_en: 'Causal (鉴于…必须)' },
  { head: '鉴于', tail: '需要', gap: {min: 1, max: 20}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '因果（鉴于…需要）', desc_en: 'Causal (鉴于…需要)' },

  // ── 固定格式 (Fixed format patterns) ──

  // Level 4 — 中高级
  { head: '在', tail: '上', gap: {min: 1, max: 12}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '固定格式（在…上）', desc_en: 'Fixed format (在…上)' },
  { head: '在', tail: '下', gap: {min: 1, max: 12}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '固定格式（在…下）', desc_en: 'Fixed format (在…下)' },
  { head: '在', tail: '中', gap: {min: 1, max: 12}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '固定格式（在…中）', desc_en: 'Fixed format (在…中)' },
  { head: '在', tail: '方面', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 4, desc_zh: '固定格式（在…方面）', desc_en: 'Fixed format (在…方面)' },

  // Level 5 — 高级
  { head: '够', tail: '的', gap: {min: 0, max: 8}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '固定格式（够…的）', desc_en: 'Fixed format (够…的)' },
  { head: '拿', tail: '来说', gap: {min: 1, max: 12}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '固定格式（拿…来说）', desc_en: 'Fixed format (拿…来说)' },
  { head: '在', tail: '看来', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 5, desc_zh: '固定格式（在…看来）', desc_en: 'Fixed format (在…看来)' },

  // Level 6 — 精通
  { head: '为了', tail: '而', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 6, desc_zh: '固定格式（为了…而…）', desc_en: 'Fixed format (为了…而…)' },

  // Level 7 — 高等
  { head: '无非', tail: '而已', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '固定格式（无非…而已）', desc_en: 'Fixed format (无非…而已)' },
  { head: '不过', tail: '而已', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '固定格式（不过…而已）', desc_en: 'Fixed format (不过…而已)' },
  { head: '以', tail: '为', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '固定格式（以…为…）', desc_en: 'Fixed format (以…为…)' },
  { head: '因', tail: '而', gap: {min: 1, max: 15}, exclude: new Set('。？！；\n'), level: 7, desc_zh: '固定格式（因…而…）', desc_en: 'Fixed format (因…而…)' },
];


// ═══════════════════════════════════════════════════════════════
// NON-COMPLEMENT WORDS (含"得"但不是补语结构的词)
// 来源: 结构助词：得 — 23个固定词中的"得"是构词语素非补语标记
// ═══════════════════════════════════════════════════════════════

const NON_COMPLEMENT_WORDS = ['觉得', '懂得', '晓得', '获得', '取得', '赢得', '记得', '值得', '懒得', '免得', '博得',
  '显得', '使得', '舍得', '不由得', '不得了', '不得已', '来得及', '来不及', '忍不住', '舍不得'];


// ═══════════════════════════════════════════════════════════════
// COMPOUND WORD EXCLUSIONS — 含语法标记字但实为构词语素的固定词
//
// 每个数组列出包含目标字但不承担语法功能的复合词。
// analyzer.js 使用这些列表过滤误匹配，避免将构词语素
// 当作独立的语法标记（如"认为"中的"为"不是介词）。
//
// 来源注释：
//   结构助词：的 + 指示代词边界
//   v5.4 重建 — 排除规则整合
// ═══════════════════════════════════════════════════════════════

const COMPOUND_WORD_EXCLUSIONS = {
  // 含"得"的构词语素 — 非补语标记 (来源: 结构助词：得)
  '得': NON_COMPLEMENT_WORDS,

  // 含"的"的构词语素 — 非结构助词 (来源: 结构助词：的 + 指示代词边界)
  '的': ['真的', '似的', '别的', '有的', '目的', '的确', '是的', '什么的', '的话', '的时候'],

  // 含"为"的构词语素 — "为"是词内语素非介词/动词
  '为': ['认为', '以为', '因为', '行为', '作为', '为何'],

  // 含"把"的构词语素 — "把"是词内语素非介词/量词标记
  '把': ['把玩', '把守', '把手', '一把'],

  // 含"被"的构词语素 — "被"是词内语素非被动标记
  '被': ['被动', '被告', '被迫', '被子', '棉被'],

  // 含"叫"的构词语素 — "叫"是词内语素非使役/被动标记
  '叫': ['叫做', '叫花子'],

  // 含"让"的构词语素 — "让"是词内语素非使役标记
  '让': ['让步', '让位'],

  // 含"是"的构词语素 — "是"是词内语素非判断动词
  '是': ['是非', '是否', '是不是'],

  // 含"在"的构词语素 — "在"是词内语素非介词/进行体标记
  '在': ['正在', '现在', '存在', '实在'],

  // 含"对"的构词语素 — "对"是词内语素非介词
  '对': ['对于', '绝对', '反对'],

  // 含"向"的构词语素 — "向"是词内语素非介词
  '向': ['向来', '风向', '走向', '向前看'],

  // 含"按"的构词语素 — "按"是词内语素非介词（"按照"本身是另一个语法点）
  '按': ['按照', '按期', '按理'],

  // 含"给"的构词语素 — 动词+给复合词，"给"是结果补语成分
  '给': ['送给', '交给']
};


// ═══════════════════════════════════════════════════════════════
// EXPORT — attach to window for traditional <script> loading
// ═══════════════════════════════════════════════════════════════

window.MoxiPatternsConfig = {
  builtinPatterns: BUILTIN_PATTERNS,
  structuralPatterns: STRUCTURAL_PATTERNS,
  nonComplementWords: NON_COMPLEMENT_WORDS,
  compoundWordExclusions: COMPOUND_WORD_EXCLUSIONS
};
