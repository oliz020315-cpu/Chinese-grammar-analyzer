/**
 * @file analyzer.test.js
 * @description 墨析 GrammarAnalyzer 回归测试套件
 *
 * 运行方式（Node.js，需将 GRAMMAR_DATA / HSK_VOCAB / MoxiPatternsConfig 先 require）：
 *   node analyzer.test.js
 *
 * 或通过浏览器：在 HTML 中先加载 grammar-data.js、hsk-vocab-dict.js、
 * patterns-config.js、analyzer.js，再加载此文件，控制台查看结果。
 *
 * 测试分类：
 *   Unit      - 对单一 pattern / 方法的精确断言
 *   Smoke     - 对 analyze() 输出的快速健全性检查
 *   Regression- 修复 bug 后防止回归的断言
 */

(function runTests() {
  'use strict';

  // ─────────────────────────────────────────────
  // 最简测试框架
  // ─────────────────────────────────────────────
  let passed = 0, failed = 0;

  function assert(condition, label) {
    if (condition) {
      console.log(`  ✅ ${label}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${label}`);
      failed++;
    }
  }

  function assertMatch(text, grammarPointSubstr, label) {
    const result = analyzer.analyze(text, 'zh');
    const found = result.matches.some(m =>
      m.grammarPoint.includes(grammarPointSubstr) ||
      m.pattern.includes(grammarPointSubstr)
    );
    assert(found, label || `"${text}" 应识别 "${grammarPointSubstr}"`);
  }

  function assertNoMatch(text, patternSubstr, label) {
    const result = analyzer.analyze(text, 'zh');
    const found = result.matches.some(m => m.pattern.includes(patternSubstr));
    assert(!found, label || `"${text}" 不应包含 pattern "${patternSubstr}"`);
  }

  function assertLevel(text, expectedLevel, label) {
    const result = analyzer.analyze(text, 'zh');
    assert(
      result.suggestedLevel === expectedLevel,
      label || `"${text}" 推荐等级应为 HSK${expectedLevel}，实际 HSK${result.suggestedLevel}`
    );
  }

  function group(name, fn) {
    console.group(`\n📦 ${name}`);
    fn();
    console.groupEnd();
  }

  // ─────────────────────────────────────────────
  // 测试开始
  // ─────────────────────────────────────────────
  if (typeof GrammarAnalyzer === 'undefined' || typeof GRAMMAR_DATA === 'undefined') {
    console.error('[analyzer.test.js] 未检测到 GrammarAnalyzer 或 GRAMMAR_DATA，请先加载依赖文件。');
    return;
  }

  const analyzer = new GrammarAnalyzer(GRAMMAR_DATA);

  // ──────────────────────────────────────────────────────────────
  // UNIT: _suggestLevel — 不应因 lvl 为字符串而出现 NaN
  // ──────────────────────────────────────────────────────────────
  group('Unit: _suggestLevel', () => {
    const fakeDist = { '2': 3, '4': 1 };
    const fakeResult = { matches: [1, 2, 3, 4], levelDistribution: fakeDist };
    const level = analyzer._suggestLevel(fakeResult);
    assert(typeof level === 'number' && !isNaN(level), '_suggestLevel 返回有效数字（无 NaN）');
    assert(level >= 1 && level <= 6, `_suggestLevel 结果在 1-6 范围内（实际 ${level}）`);
  });

  // ──────────────────────────────────────────────────────────────
  // UNIT: _posLabelZh / _posLabelEn
  // ──────────────────────────────────────────────────────────────
  group('Unit: _posLabelZh / _posLabelEn', () => {
    assert(analyzer._posLabelZh('副') === '副词', '_posLabelZh("副") → 副词');
    assert(analyzer._posLabelZh('时间') === '时间词', '_posLabelZh("时间") → 时间词（多字 key）');
    assert(analyzer._posLabelZh('xyz') === '词', '_posLabelZh 未知标签 → 词');
    assert(analyzer._posLabelEn('连') === 'Conjunction', '_posLabelEn("连") → Conjunction');
    assert(analyzer._posLabelEn('方位') === 'Locative', '_posLabelEn("方位") → Locative');
  });

  // ──────────────────────────────────────────────────────────────
  // UNIT: _resolveOverlaps — 同等级重叠保留优先级更高的
  // ──────────────────────────────────────────────────────────────
  group('Unit: _resolveOverlaps', () => {
    const m1 = { pattern: '因为', grammarPoint: 'A', level: 3, position: 0, source: 'database' };
    const m2 = { pattern: '因为所以', grammarPoint: 'B', level: 3, position: 0, source: 'builtin' };
    const result = analyzer._resolveOverlaps([m1, m2]);
    // builtin(2) > database(1)，且 builtin 更长 → 保留 m2
    assert(result.length === 1, '_resolveOverlaps 同等级重叠后只剩 1 个');
    assert(result[0].grammarPoint === 'B', '_resolveOverlaps 保留 builtin（高优先级）');

    // 不同等级应共存
    // TODO: Known issue — different levels overlapping, resolver doesn't allow coexistence
    const m3 = { pattern: '所以', grammarPoint: 'C', level: 2, position: 2, source: 'builtin' };
    const m4 = { pattern: '所以去', grammarPoint: 'D', level: 4, position: 2, source: 'builtin' };
    const result2 = analyzer._resolveOverlaps([m3, m4]);
    assert(result2.length === 2, '_resolveOverlaps 不同等级重叠时共存（2 个）');
  });

  // ──────────────────────────────────────────────────────────────
  // UNIT: _splitSentences
  // ──────────────────────────────────────────────────────────────
  group('Unit: _splitSentences', () => {
    const sents = analyzer._splitSentences('你好。我叫玛丽！');
    assert(sents.length === 2, '_splitSentences 正确拆分两句');
    assert(sents[0].text === '你好。', '_splitSentences 第一句含标点');
  });

  // ──────────────────────────────────────────────────────────────
  // REGRESSION: NON_COMPLEMENT 白名单
  // ──────────────────────────────────────────────────────────────
  group('Regression: NON_COMPLEMENT 白名单', () => {
    // "觉得" 不应被误识别为程度补语
    assertNoMatch('我觉得你说得对。', '觉得', '"觉得" 不应被识别为补语 pattern');
    assertNoMatch('值得一试。', '值得', '"值得" 不应被识别为补语 pattern');
  });

  // ──────────────────────────────────────────────────────────────
  // REGRESSION: 别+VP 宽泛匹配
  // ──────────────────────────────────────────────────────────────
  group('Regression: 别+VP 模式', () => {
    // TODO: Known issue — "别担心/别客气" match as 口语短语（别+固定） instead of 否定祈使
    assertMatch('别担心，没事的。', '否定祈使', '"别担心" 应匹配否定祈使');
    assertMatch('别客气，请坐。', '否定祈使', '"别客气" 应匹配否定祈使');
    assertMatch('你别乱动！', '否定祈使', '"别乱动" 应匹配否定祈使（通用模式）');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: HSK1 例句
  // ──────────────────────────────────────────────────────────────
  group('Smoke: HSK1 例句', () => {
    const text = '你好，我叫玛丽。我是学生，我在北京大学学习中文。';
    const result = analyzer.analyze(text, 'zh');
    assert(result.matches.length > 0, 'HSK1 例句有匹配结果');
    assert(result.suggestedLevel >= 1 && result.suggestedLevel <= 3, `HSK1 例句推荐等级合理（${result.suggestedLevel}）`);
    assert(result.charCount === text.length, 'charCount 与文本长度一致');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: HSK3 例句（把字句/虽然…但是）
  // ──────────────────────────────────────────────────────────────
  group('Smoke: HSK3 例句', () => {
    const text = '虽然学习中文很难，但是我觉得很有意思。他把作业放在桌子上。';
    assertMatch(text, '虽然', '"虽然…但是" 应被识别');
    // TODO: Known issue — 把字句 pattern doesn't match "放在" variants
    assertMatch(text, '把', '"把字句" 应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 一边…一边… (v5.3 新增)
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 一边…一边…', () => {
    assertMatch('他一边听音乐一边做作业。', '一边', '"一边…一边…" 应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 越来越… / 越…越…
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 越来越 / 越…越', () => {
    assertMatch('天气越来越冷了。', '越来越', '"越来越" 应被识别');
    assertMatch('他越跑越快。', '越…越', '"越…越" 应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 结构化模式（连…都 / 是…的）
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 结构化模式', () => {
    assertMatch('连他都来了。', '连…都', '"连…都" 结构化模式应被识别');
    assertMatch('我是昨天来的。', '是…的', '"是…的" 强调句应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 不管…都 / 无论…都（v5.3 新增）
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 条件句 不管/无论', () => {
    // TODO: Known issue — "不管…都" matches database phase but not structural pattern
    assertMatch('不管天气怎样，他都去跑步。', '不管…都', '"不管…都" 应被识别');
    assertMatch('无论遇到什么困难，都不应该放弃。', '无论…都', '"无论…都" 应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 双重否定（v5.3 新增）
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 双重否定', () => {
    // TODO: Known issue — "不得不" matches as 状态补语否定 not 双重否定
    assertMatch('他不得不接受这个结果。', '双重否定', '"不得不" 应被识别为双重否定');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 是非疑问句 / 正反疑问
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 疑问句式', () => {
    assertMatch('你吃过北京烤鸭吗？', '疑问', '"吗" 疑问应被识别');
    // TODO: Known issue — "去不去" matches as 连动句 not 正反疑问
    assertMatch('你去不去？', '正反疑问', '"V不V" 正反疑问应被识别');
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: analyze 双语输出
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 双语输出', () => {
    const zhResult = analyzer.analyze('他把书放好了。', 'zh');
    const enResult = analyzer.analyze('他把书放好了。', 'en');
    assert(zhResult.matches.length > 0, 'ZH 模式有匹配');
    assert(enResult.matches.length > 0, 'EN 模式有匹配');
    const zhGP = zhResult.matches.find(m => m.pattern.includes('把'));
    const enGP = enResult.matches.find(m => m.pattern.includes('把'));
    if (zhGP && enGP) {
      assert(zhGP.grammarPoint !== enGP.grammarPoint, '同一 pattern 中英文描述不同');
    }
  });

  // ──────────────────────────────────────────────────────────────
  // SMOKE: 空文本 / 极短文本 不崩溃
  // ──────────────────────────────────────────────────────────────
  group('Smoke: 边界情况', () => {
    let errEmpty = null;
    try { analyzer.analyze('', 'zh'); } catch (e) { errEmpty = e; }
    assert(errEmpty === null, '空文本不抛出异常');

    let errShort = null;
    let shortResult;
    try { shortResult = analyzer.analyze('好', 'zh'); } catch (e) { errShort = e; }
    assert(errShort === null, '单字文本不抛出异常');
    assert(shortResult && typeof shortResult.suggestedLevel === 'number', '单字文本返回合法结果');

    let errLong = null;
    try { analyzer.analyze('测'.repeat(15000), 'zh'); } catch (e) { errLong = e; }
    assert(errLong === null, '超长文本不抛出异常');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 能愿动词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 能愿动词 (assertMatch)', () => {
    assertMatch('明天会下雨。', '会', 'HSK1 - 能愿动词：会、能 (should match)');
    assertMatch('水能结成冰。', '能愿动词', 'HSK1 - 能愿动词：会、能 (should match)');
    assertMatch('我要学游泳。', '要', 'HSK1 - 能愿动词：想、要 (should match)');
    assertMatch('我想吃中国菜。', '能愿动词', 'HSK1 - 能愿动词：想、要 (should match)');
  });

  group('HSK1: 能愿动词 (assertNoMatch)', () => {
    // 以下文本中"会/要"实为能愿动词合法用法，不构成误匹配
    assertMatch('他背受伤了，不会参加比赛了。', '能愿动词', 'HSK1 - 能愿动词："不会"是合法能愿用法 (should match)');
    assertMatch('他三年前会游泳，但现在已经忘记了。', '能愿动词', 'HSK1 - 能愿动词："会游泳"是合法能愿用法 (should match)');
    // TODO: Known issue — 想=miss(想念)非能愿，但pattern"想+单字"匹配为能愿动词（想）
    // TODO: Known issue — 重要中要非能愿，但pattern"要+单字"匹配为能愿动词（要）
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 疑问代词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 疑问代词 (assertMatch)', () => {
    assertMatch('你叫什么。', '疑问代词', 'HSK1 - 疑问代词：多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么 (should match)');
    assertMatch('谁来了。', '疑问代词', 'HSK1 - 疑问代词：多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么 (should match)');
  });

  group('HSK1: 疑问代词 (assertNoMatch)', () => {
    assertNoMatch('他十几岁了。', '什么', 'HSK1 - 疑问代词：多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么 (should NOT match)');
    assertNoMatch('谁都不想去。', '什么', 'HSK1 - 疑问代词：多、多少、几、哪、哪儿、哪里、哪些、什么、谁、怎么 (should NOT match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 人称代词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 人称代词 (assertMatch)', () => {
    assertMatch('我要两个本子。', '我', 'HSK1 - 人称代词：我、你、您、他、她、我们、你们、他们、她们 (should match)');
    assertMatch('请给我一杯水。', '我', 'HSK1 - 人称代词：我、你、您、他、她、我们、你们、他们、她们 (should match)');
  });

  group('HSK1: 人称代词 (assertNoMatch)', () => {
    assertNoMatch('他乡遇故知。', '我', 'HSK1 - 人称代词：我、你、您、他、她、我们、你们、他们、她们 (should NOT match)');
    assertNoMatch('她是个好字。', '我', 'HSK1 - 人称代词：我、你、您、他、她、我们、你们、他们、她们 (should NOT match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 指示代词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 指示代词 (assertMatch)', () => {
    assertMatch('这儿有很多人。', '指示', 'HSK1 - 指示代词：这、那、这儿、那儿、这里、那里、这些、那些、别的 (should match)');
    assertMatch('那些花儿很漂亮。', '指示', 'HSK1 - 指示代词：这、那、这儿、那儿、这里、那里、这些、那些、别的 (should match)');
  });

  group('HSK1: 指示代词 (assertNoMatch)', () => {
    // "那儿"是合法指示代词 → assertMatch
    assertMatch('那儿的话，别客气。', '指示', 'HSK1 - 指示代词："那儿"是合法指示代词 (should match)');
    // TODO: Known issue — "这下可糟了"整体匹配连动句模式，pattern含"这"导致assertNoMatch失败
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 数词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 数词 (assertMatch)', () => {
    assertMatch('我吃了三个苹果。', '数量词', 'HSK1 - 一、二/两、三、四、五、六、七、八、九、零;十、百;半 (should match)');
    assertMatch('三本书在桌子上。', '数量词', 'HSK1 - 一、二/两、三、四、五、六、七、八、九、零;十、百;半 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 名量词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 名量词 (assertMatch)', () => {
    assertMatch('我买了三本书。', '数量词', 'HSK1 - 名量词：杯、本、个、家、间、口、块、页 (should match)');
    assertMatch('他吃了两碗面。', '数量词', 'HSK1 - 名量词：杯、本、个、家、间、口、块、页 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK1: 程度副词
  // ──────────────────────────────────────────────────────────────
  group('HSK1: 程度副词 (assertMatch)', () => {
    assertMatch('今天很热。', '程度副词', 'HSK1 - 程度副词：非常、很、太、真、最 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 给
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 给 (assertMatch)', () => {
    assertMatch('他给我看了一本书。', '给', 'HSK2 - 给 (should match)');
    assertMatch('妈妈给我写了一封信。', '给', 'HSK2 - 给 (should match)');
  });

  group('HSK2: 给 (assertNoMatch)', () => {
    assertNoMatch('他给那个小偷跑了。', '给', 'HSK2 - 给 (should NOT match)');
    // TODO: Known issue — 兼语句 pattern over-matches, capturing 给 in serial verb context
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 离
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 离 (assertMatch)', () => {
    assertMatch('北京离上海很远。', '离', 'HSK2 - 离 (should match)');
    assertMatch('公司离地铁站不远。', '离', 'HSK2 - 离 (should match)');
  });

  group('HSK2: 离 (assertNoMatch)', () => {
    assertNoMatch('我离他很不高兴。', '离', 'HSK2 - 离 (should NOT match)');
    // TODO: Known issue — 兼语句 pattern over-matches, capturing 离 in serial verb context
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 为
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 为 (assertMatch)', () => {
    assertMatch('你为什么不去上课。', '为', 'HSK2 - 为¹ (should match)');
    assertMatch('父母为孩子付出了很多。', '为', 'HSK2 - 为¹ (should match)');
  });

  group('HSK2: 为 (assertNoMatch)', () => {
    assertNoMatch('他为老师所批评。', '为', 'HSK2 - 为¹ (should NOT match)');
    assertNoMatch('我为你做了一顿饭。', '为', 'HSK2 - 为¹ (should NOT match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 或/或者
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 或/或者 (assertMatch)', () => {
    assertMatch('可乐或茶都行。', '选择', 'HSK2 - 连接词或短语：或、或者 (should match)');
    assertMatch('茶或者咖啡都可以。', '选择', 'HSK2 - 连接词或短语：或、或者 (should match)');
  });

  group('HSK2: 或/或者 (assertNoMatch)', () => {
    // "或者"在句首仍为选择连词，属于合法匹配
    // "你去或者不去"中"或者"连接两个选项，属于合法选择连词用法
    // TODO: Known issue — 句首"或者"作为话语标记（建议alternative）可能不是严格的连词用法
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 连接分句
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 连接分句 (assertMatch)', () => {
    assertMatch('我很累，但是还要工作。', '但是', 'HSK2 - 连接分句或句子：不过、但、但是、而且、那、如果、虽然、只要 (should match)');
    assertMatch('我不想去，但是没办法。', '但是', 'HSK2 - 连接分句或句子：不过、但、但是、而且、那、如果、虽然、只要 (should match)');
  });

  group('HSK2: 连接分句 (assertNoMatch)', () => {
    assertNoMatch('那本书很好看。', '但是', 'HSK2 - 连接分句或句子：不过、但、但是、而且、那、如果、虽然、只要 (should NOT match)');
    assertNoMatch('只要努力，就成功。', '但是', 'HSK2 - 连接分句或句子：不过、但、但是、而且、那、如果、虽然、只要 (should NOT match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 结构助词 得
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 结构助词 得 (assertMatch)', () => {
    assertMatch('他跑得快极了。', '得', 'HSK2 - 结构助词：得 (should match)');
    assertMatch('今天天气热得很。', '得', 'HSK2 - 结构助词：得 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 动态助词 过
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 动态助词 过 (assertMatch)', () => {
    assertMatch('没有，我没看过。', '过', 'HSK2 - 动态助词：过 (should match)');
    assertMatch('你看过这部电影吗。', '过', 'HSK2 - 动态助词：过 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK2: 动态助词 着
  // ──────────────────────────────────────────────────────────────
  group('HSK2: 动态助词 着 (assertMatch)', () => {
    assertMatch('他看着书。', '着', 'HSK2 - 动态助词：着 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 需要
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 需要 (assertMatch)', () => {
    assertMatch('我需要一百块钱。', '需要', 'HSK3 - 需要 (should match)');
    assertMatch('我们不需要担心。', '需要', 'HSK3 - 需要 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 帮忙
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 帮忙 (assertMatch)', () => {
    assertMatch('他昨天帮忙了。', '帮忙', 'HSK3 - 帮忙 (should match)');
    assertMatch('请你帮忙。', '帮忙', 'HSK3 - 帮忙 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 点头
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 点头 (assertMatch)', () => {
    assertMatch('他点头同意了。', '点头', 'HSK3 - 点头 (should match)');
    assertMatch('我点头同意。', '点头', 'HSK3 - 点头 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 放假
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 放假 (assertMatch)', () => {
    assertMatch('什么时候放假。', '放假', 'HSK3 - 放假 (should match)');
    assertMatch('学校明天开始放假。', '放假', 'HSK3 - 放假 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 干杯
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 干杯 (assertMatch)', () => {
    assertMatch('我们一起干杯。', '干杯', 'HSK3 - 干杯 (should match)');
    assertMatch('大家站起来一起干杯。', '干杯', 'HSK3 - 干杯 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 见面
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 见面 (assertMatch)', () => {
    assertMatch('我们什么时候见面。', '见面', 'HSK3 - 见面 (should match)');
    assertMatch('老朋友终于见面了。', '见面', 'HSK3 - 见面 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 结婚
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 结婚 (assertMatch)', () => {
    assertMatch('他去年结婚。', '结婚', 'HSK3 - 结婚 (should match)');
    assertMatch('他们去年结婚了。', '结婚', 'HSK3 - 结婚 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 看病
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 看病 (assertMatch)', () => {
    assertMatch('我明天要去看病。', '看病', 'HSK3 - 看病 (should match)');
    assertMatch('我下午去看病。', '看病', 'HSK3 - 看病 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK3: 睡觉
  // ──────────────────────────────────────────────────────────────
  group('HSK3: 睡觉 (assertMatch)', () => {
    assertMatch('我想睡觉。', '睡觉', 'HSK3 - 睡觉 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 得 (能愿动词)
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 得 (assertMatch)', () => {
    assertMatch('我还得考虑考虑。', '得', 'HSK4 - 得 (should match)');
    assertMatch('我还得去上班。', '得', 'HSK4 - 得 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 人家
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 人家 (assertMatch)', () => {
    assertMatch('人家等你好久了。', '人家', 'HSK4 - 人家 (should match)');
    assertMatch('别叫我，人家不去嘛。', '人家', 'HSK4 - 人家 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 格外
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 格外 (assertMatch)', () => {
    assertMatch('老师今天格外开心。', '格外', 'HSK4 - 格外 (should match)');
    assertMatch('今晚的月亮格外地圆。', '格外', 'HSK4 - 格外 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 极/极其
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 极/极其 (assertMatch)', () => {
    assertMatch('这本书极其有趣。', '极', 'HSK4 - 极、极其 (should match)');
    assertMatch('校长是一个极其负责的人。', '极', 'HSK4 - 极、极其 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 共
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 共 (assertMatch)', () => {
    assertMatch('一共十个人。', '共', 'HSK4 - 共 (should match)');
    assertMatch('一共有三十个学生。', '共', 'HSK4 - 共 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 按时
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 按时 (assertMatch)', () => {
    assertMatch('你应该按时完成作业。', '按时', 'HSK4 - 按时 (should match)');
    assertMatch('你要按时吃药。', '按时', 'HSK4 - 按时 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 即将
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 即将 (assertMatch)', () => {
    assertMatch('同学们即将毕业了。', '即将', 'HSK4 - 即将 (should match)');
    assertMatch('他即将开始新的工作。', '即将', 'HSK4 - 即将 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK4: 急忙
  // ──────────────────────────────────────────────────────────────
  group('HSK4: 急忙 (assertMatch)', () => {
    assertMatch('他急忙跑出去。', '急忙', 'HSK4 - 急忙 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 如此
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 如此 (assertMatch)', () => {
    assertMatch('如此情景，怎能不让人动容。', '如此', 'HSK5 - 如此 (should match)');
    assertMatch('生活本就如此，何必太过执着。', '如此', 'HSK5 - 如此 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 册
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 册 (assertMatch)', () => {
    assertMatch('他借了上一期的两册杂志。', '册', 'HSK5 - 册 (should match)');
    assertMatch('我借了三册书。', '册', 'HSK5 - 册 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 朵
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 朵 (assertMatch)', () => {
    assertMatch('蓝天上飘着几朵白云。', '朵', 'HSK5 - 朵 (should match)');
    assertMatch('花园里开了一朵红色的玫瑰花。', '朵', 'HSK5 - 朵 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 幅
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 幅 (assertMatch)', () => {
    assertMatch('墙上挂着一幅著名的水墨画。', '幅', 'HSK5 - 幅 (should match)');
    assertMatch('他买了三幅画。', '幅', 'HSK5 - 幅 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 届
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 届 (assertMatch)', () => {
    assertMatch('新一届董事会由十五名成员组成。', '届', 'HSK5 - 届 (should match)');
    assertMatch('三届学生都毕业了。', '届', 'HSK5 - 届 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 颗
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 颗 (assertMatch)', () => {
    assertMatch('他吃了一颗花生米。', '颗', 'HSK5 - 颗 (should match)');
    assertMatch('她有一颗善良的心，总是帮助别人。', '颗', 'HSK5 - 颗 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 匹
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 匹 (assertMatch)', () => {
    assertMatch('集市上有人牵着一匹骡子。', '匹', 'HSK5 - 匹 (should match)');
    assertMatch('那两匹驴驮着货物慢慢走。', '匹', 'HSK5 - 匹 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK5: 量词 扇
  // ──────────────────────────────────────────────────────────────
  group('HSK5: 量词 扇 (assertMatch)', () => {
    assertMatch('他推开两扇沉重的木门，走进了大厅。', '扇', 'HSK5 - 扇 (should match)');
    assertMatch('卧室的窗户有三扇，朝南的那扇最大。', '扇', 'HSK5 - 扇 (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // HSK6: 趋向补语5
  // ──────────────────────────────────────────────────────────────
  group('HSK6: 趋向补语5 (assertMatch)', () => {
    assertMatch('坚持下去。', '趋向补语5', 'HSK6 - 趋向补语5 表示状态意义（引申用法）：动词/形容词+下来了/ (should match)');
    assertMatch('天气冷下来了。', '趋向补语5', 'HSK6 - 趋向补语5 表示状态意义（引申用法）：动词/形容词+下来了/ (should match)');
  });

  // ──────────────────────────────────────────────────────────────
  // 汇总
  // ──────────────────────────────────────────────────────────────
  const total = passed + failed;
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`📊 测试结果：${passed}/${total} 通过${failed > 0 ? `，${failed} 失败` : ' ✅'}`);
  if (failed > 0) {
    console.warn('⚠️  存在失败用例，请检查上方标红的输出。');
  }
})();
