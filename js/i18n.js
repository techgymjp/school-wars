// 表示言語（15 言語）。端末の言語に合わせ、対応していない言語なら英語。タイトル画面で切り替えも可能
// 日本語・英語はこのファイル、ほかの 13 言語は js/i18n-more.js（先に読み込む）
const I18N = (() => {
  const dict = {
    ja: {
      'doc.title': '廊下爆走伝',
      'title.eyebrow': '昭和59年 ・ 某県立高校 ・ 1階から屋上まで',
      'title.name': '廊下爆走伝',
      'title.tagline': 'ガラスを割れ。生徒は轢くな。',
      'title.lead': '放課後の廊下を族車で駆け抜けて、窓ガラスを木刀で割りまくれ。',
      'title.start': 'エンジン始動',
      'title.howto': '遊び方',
      'title.best': '自己ベスト {n}点（{rank}）',
      'tile.glass': 'ガラスを割る', 'tile.glassD': '壁ぎわを走れば木刀で割れる',
      'tile.teacher': '先生は減速', 'tile.teacherD': 'ぶつかると遅くなる',
      'tile.rival': '他校の暴走族', 'tile.rivalD': '木刀ではじき返せ（2周目から）', 'tile.boss': 'ボス教師', 'tile.bossD': 'ゴール前で立ちはだかる（3周目から）',
      'tile.student': '生徒はアウト', 'tile.studentD': '絶対に轢かない',
      'howto.title': '遊び方', 'howto.back': 'もどる',
      'h.goal.t': 'ゴールまで走り抜ける',
      'h.goal.d': 'バイクは何もしなくても前に進みます。ダッシュを押すと加速し、離すと自然に減速。各面のゴールに早く着くほど、タイムボーナスが増えます。',
      'h.glass.t': '壁ぎわを走ってガラスを割る',
      'h.glass.d': '床がうっすら青くなっている帯（奥の壁ぎわ・手前の壁ぎわ）を走ると、木刀を自動で振って窓を割ります。1枚 +100点（2階の特別教室の窓は +200点）。続けて割るとコンボで最大3倍。',
      'h.teacher.t': '先生にぶつかると減速',
      'h.teacher.d': '赤いジャージの先生は、通せんぼしに寄ってきます。ぶつかるとスピードが大きく落ち、コンボも途切れます。',
      'h.student.t': '生徒を轢いたら一発アウト',
      'h.student.d': '学生服やセーラー服の生徒は、絶対に轢かないこと。轢いたらその場でゲームオーバー。それまでに走り切った面の点数が記録になります。',
      'h.horn.t': 'パラリラで道をあける',
      'h.horn.d': 'ホーンを鳴らすと、前にいる生徒が悲鳴を上げて逃げ出し、廊下からいなくなります。逃がした生徒1人につき +50点。3.5秒ごとに使えます。',
      'h.ctl.t': '操作',
      'c.move': '廊下の奥へ／手前へ', 'c.accel': 'ダッシュ（離すと自然に減速）',
      'c.horn': 'パラリラ（生徒が逃げ出す）', 'c.pause': '一時停止', 'c.auto': '木刀は、壁ぎわのレーンに入ったときと、暴走族が目の前に来たときに自動で振ります。', 'c.sound': '音のオンオフ',
      'h.score.t': 'スコアと称号',
      'h.score.d': '面ごとに「ガラス得点＋ボーナス＋タイムボーナス」が入り、全部の面の合計で称号が決まります。',
      'h.rankFrom': '{n}点〜',
      'lap': '{n}周目', 'stageNo': '第{n}面',
      'stage.f1': '1階・昇降口', 'stage.f2': '2階・特別教室棟', 'stage.f3': '三階廊下', 'stage.gym': '体育館への渡り廊下', 'stage.roof': '屋上',
      'intro.f1': '下駄箱も壊せる。生徒が多い', 'intro.f2': '特別教室の窓は2倍の点。白衣の理科の先生に注意', 'intro.f3': '職員室の前は先生だらけ',
      'intro.gym': '体育教師は足が速く、追い越しても追ってくる', 'intro.roof': 'ラグビー部監督を振り切ってゴールへ',
      'hz.rival': '他校の暴走族が突っ込んでくる！木刀ではじき返せ', 'hz.wax': '床はワックスがけ直後でツルツル',
      'hz.lunch': '昼休み。廊下は生徒だらけ', 'hz.night': '停電中。ライトの先しか見えない', 'hz.boss': 'ゴール前でボス教師が「おまえらー！」と立ちはだかる',
      'rooms.f1': '昇降口|購買部|保健室|事務室|放送室|校長室|職員玄関|用務員室',
      'rooms.f2': '理科室|理科準備室|音楽室|美術室|家庭科室|図書室|視聴覚室|技術室',
      'reach.at': '{lap}周目・{name}', 'reach.all': '全面制覇',
      'clear.head': '面クリア！', 'clear.eyebrow': '{lap}周目 第{n}面「{name}」', 'clear.next': '次の面へ',
      'clear.nextIs': '次は {name}', 'clear.lapUp': '{n}周目に突入！',
      'clear.lap2': 'ここから他校の暴走族とワックスがけの床が加わる', 'clear.lap3': 'さらに昼休みの人混み・停電・ゴール前のボス教師が加わる',
      'st.bonusPts': 'ボーナス', 'st.runTotal': 'ここまでの合計', 'st.reach': '到達', 'st.runTime': '走行時間',
      'st.glassN': '{n} 枚', 'st.fled': '逃がした生徒', 'st.fledV': '{n} 人',
      'res.allclear': '全面制覇！', 'res.allEyebrow': '3周・全15面を走破', 'res.allNote': '1階から屋上まで、3周を {t} 秒で駆け抜けた。',
      'pop.flee': '逃がした +{n}', 'pop.rival': 'ぶっとばした！ +{n}', 'pop.rammed': '体当たりされた', 'pop.tackle': 'タックルされた', 'pop.pass': '振り切った！ +{n}',
      'say.rival': 'どけどけー!', 'say.rivalOut': 'ぐえっ!', 'say.science': 'こら、実験中だ!', 'say.pe': '待てーっ!',
      'say.coach': '待たんかー!|まだまだぁ!|ここは通さん!', 'say.boss': 'おまえらー!',
      'smash.locker': 'バコン!|ガコン!|ドカッ!',
      'h.stages.t': '5つの面を3周する',
      'h.stages.d': '1階の昇降口から屋上まで、5つの面を走り抜けると1周。2周目からは他校の暴走族（木刀ではじき返すと +300点）とワックスがけの床、3周目からはさらに昼休みの人混みと停電（ライトの先しか見えない）が加わり、各面のゴール前でボス教師（振り切ると +1000点）が立ちはだかります。',
      'legal.privacy': 'プライバシーポリシー',
      'legal.adSettings': '広告の設定',
      'url.privacy': 'https://techgym.jp/privacy-policy/',
      // web-only:start（Web 版だけ。アプリのビルドでは取り除く）
      'url.play': 'https://play.google.com/store/apps/details?id=jp.techgym.schoolwars&hl=ja',
      'store.play': 'Android アプリ（Google Play）',
      // web-only:end
      'sound.on': '音：ON', 'sound.off': '音：OFF',
      'aria.game': 'ゲーム画面：学校の廊下',
      'tb.up': '奥へ', 'tb.down': '手前へ', 'tb.horn': 'パラリラ', 'tb.accel': 'ダッシュ',
      'rot.title': 'スマホを横にしてください',
      'rot.lead': '廊下爆走伝は横画面で遊ぶゲームです。画面の向きのロックを外して、横向きにしてください。',
      'rot.full': '全画面で横にする', 'rot.stay': '縦のまま遊ぶ',
      // web-only:start
      'foot': 'ドラマ「スクール☆ウォーズ」の名場面をモチーフにしたファンメイドのゲームです。現実の廊下では走らないでください。',
      // web-only:end
      'cont.eyebrow': '生徒を轢いてしまった',
      'cont.lead': '広告を見ると、その場から1回だけ走り直せます。',
      'cont.watch': '広告を見て続行', 'cont.giveUp': 'あきらめる',
      'cont.loading': '広告を読み込み中…', 'cont.fail': '広告を読み込めませんでした',
      'cont.restart': '再出発！',
      'res.again': 'もう一回', 'res.back': 'タイトルへ', 'res.stats': '成績',
      'res.goal': 'ゴール！', 'res.out': 'アウト！',
      'res.goalEyebrow': '三階廊下 走破', 'res.outEyebrow': '生徒を轢いてしまった',
      'res.goalNote': '廊下 140m を {t} 秒で駆け抜けた。',
      'res.outNote': '{reach}でアウト。ここまでに走り切った面の点数が記録になります。',
      'res.rankLabel': '称号',
      'st.time': 'タイム', 'st.timeV': '{t} 秒',
      'st.glass': '割ったガラス', 'st.glassV': '{n} ／ {all} 枚',
      'st.combo': '最大コンボ', 'st.comboV': '{n} 連続',
      'st.teacher': '先生にぶつかった', 'st.teacherV': '{n} 回',
      'st.glassScore': 'ガラス得点', 'st.bonus': 'タイムボーナス', 'st.pts': '{n} 点',
      'st.total': '合計', 'st.dq': '失格',
      'board.title': '番付（この端末）',
      'board.empty': 'まだ記録がありません。ゴールまで走り切ると記録されます。',
      'board.score': '{n}点', 'board.sub': '{reach} ／ ガラス{n}枚',
      'rank.0': 'パシリ', 'rank.1': '下っ端', 'rank.2': '特攻隊長', 'rank.3': '親衛隊長', 'rank.4': '伝説の総長',
      'rank.out': '無期停学',
      'share.label': '結果をシェア', 'share.x': '𝕏 でポスト', 'share.line': 'LINE で送る',
      'share.copy': '結果をコピー', 'share.copied': 'コピーしました', 'share.copyFail': 'コピーできませんでした',
      'share.more': 'その他', 'share.native': 'シェア', 'share.dialog': '結果をシェア',
      'share.title': '廊下爆走伝', 'share.tag': '#廊下爆走伝 #techgym',
      'share.goal': '【廊下爆走伝】3周・全15面を制覇！合計{score}点で称号「{rank}」',
      'share.out': '【廊下爆走伝】{reach}で生徒を轢いてアウト……合計{score}点で称号「{rank}」',
      'hud.time': 'タイム', 'hud.glass': 'ガラス', 'hud.score': '得点',
      'hud.floor': '三階廊下', 'hud.left': '残り {m}m', 'hud.staff': '職員室',
      'hud.slow': '減速中', 'hud.horn': 'パラリラ', 'hud.combo': '{n} コンボ',
      'hint.kb': '壁ぎわを走ると木刀でガラスを割る ／ 生徒はよけろ', 'hint.tc': '壁ぎわを走ると木刀でガラスを割る ／ 生徒はよけろ',
      'big.out': 'アウト！', 'big.goal': 'ゴール！', 'big.pause': '一時停止',
      'pause.kb': 'Esc か P で再開', 'pause.tc': '画面をタップで再開',
      'pop.slow': 'スピードダウン', 'pop.horn': 'パラリラ〜♪',
      'smash': 'ガシャーン!|パリーン!|バリバリッ!|ガチャン!|パリン!',
      'say.scream': 'キャー!|ひぃっ!', 'say.oof': 'ぐはっ!', 'say.whoa': 'うわっ!', 'say.hey': 'コラーッ!',
      'rooms': '1年1組|1年2組|1年3組|2年1組|2年2組|2年3組|3年1組|3年2組|3年3組|生徒指導室|職員室',
      'sign.goal': 'ゴール', 'sign.exit': '非常口',
    },
    en: {
      'doc.title': 'Hallway Rampage - 廊下爆走伝',
      'title.eyebrow': '1984 ・ Public high school ・ 1F to the rooftop',
      'title.name': 'Hallway Rampage',
      'title.tagline': "Smash the glass. Don't hit the students.",
      'title.lead': 'Ride a gang bike down the school hallway after class and smash every window with a wooden sword.',
      'title.start': 'Start engine',
      'title.howto': 'How to play',
      'title.best': 'Your best: {n} pts ({rank})',
      'tile.glass': 'Smash glass', 'tile.glassD': 'Ride along a wall to smash',
      'tile.teacher': 'Teachers slow you', 'tile.teacherD': 'Hitting one costs speed',
      'tile.rival': 'Rival gang', 'tile.rivalD': 'Knock them back (from lap 2)', 'tile.boss': 'Boss teacher', 'tile.bossD': 'Blocks the goal (from lap 3)',
      'tile.student': 'Students: OUT', 'tile.studentD': 'Never hit one',
      'howto.title': 'How to play', 'howto.back': 'Back',
      'h.goal.t': 'Race to the goal',
      'h.goal.d': 'The bike moves forward on its own. Hold DASH to speed up; let go to slow down. The sooner you reach each goal, the bigger your time bonus.',
      'h.glass.t': 'Ride along a wall to smash windows',
      'h.glass.d': 'Ride in the faint blue band along the far or near wall and you swing your sword automatically to smash the windows. +100 per window (+200 for the 2F special rooms), up to triple with combos.',
      'h.teacher.t': 'Teachers slow you down',
      'h.teacher.d': 'Teachers in red tracksuits move in to block you. Hitting one cuts your speed and breaks your combo.',
      'h.student.t': "Hit a student and you're out",
      'h.student.d': 'Never hit students in school uniforms. If you do, the game ends right there; your score from the stages you finished is recorded.',
      'h.horn.t': 'Honk to clear the way',
      'h.horn.d': 'Honk and the students ahead scream and run off the hallway. +50 for each student you clear. You can use it every 3.5 seconds.',
      'h.ctl.t': 'Controls',
      'c.move': 'Move to the far / near wall', 'c.accel': 'Dash (let go to slow down)',
      'c.horn': 'Horn (students run away)', 'c.pause': 'Pause', 'c.auto': 'Your sword swings by itself when you ride in a wall lane or a rival bike gets close.', 'c.sound': 'Sound on/off',
      'h.score.t': 'Score and ranks',
      'h.score.d': 'Each stage adds glass points + bonuses + a time bonus. Your total across all stages earns you a rank.',
      'h.rankFrom': '{n}+ pts',
      'lap': 'Lap {n}', 'stageNo': 'Stage {n}',
      'stage.f1': '1F Entrance', 'stage.f2': '2F Special classrooms', 'stage.f3': '3F Hallway', 'stage.gym': 'Walkway to the gym', 'stage.roof': 'Rooftop',
      'intro.f1': 'Shoe lockers break too. Lots of students', 'intro.f2': 'Special-room windows score double. Watch for teachers in lab coats', 'intro.f3': 'Teachers crowd the staff room',
      'intro.gym': "The PE teacher is fast and chases you even after you pass", 'intro.roof': 'Shake off the rugby coach and reach the goal',
      'hz.rival': 'A rival gang charges at you! Knock them back with your sword', 'hz.wax': 'Freshly waxed floor: slippery',
      'hz.lunch': 'Lunch break: the hallway is packed', 'hz.night': 'Blackout: you can only see what your headlight hits', 'hz.boss': 'A boss teacher blocks the way before the goal',
      'rooms.f1': 'Entrance|Store|Nurse|Office|Broadcast|Principal|Staff door|Janitor',
      'rooms.f2': 'Science lab|Lab prep|Music room|Art room|Home ec|Library|AV room|Shop',
      'reach.at': 'Lap {lap}: {name}', 'reach.all': 'All clear',
      'clear.head': 'STAGE CLEAR!', 'clear.eyebrow': 'Lap {lap}, stage {n}: {name}', 'clear.next': 'Next stage',
      'clear.nextIs': 'Next: {name}', 'clear.lapUp': 'Entering lap {n}!',
      'clear.lap2': 'Rival gangs and waxed floors join in from here', 'clear.lap3': 'Plus lunch crowds, blackouts, and a boss teacher before every goal',
      'st.bonusPts': 'Bonus', 'st.runTotal': 'Total so far', 'st.reach': 'Reached', 'st.runTime': 'Riding time',
      'st.glassN': '{n}', 'st.fled': 'Students cleared', 'st.fledV': '{n}',
      'res.allclear': 'ALL CLEAR!', 'res.allEyebrow': 'All 3 laps, 15 stages', 'res.allNote': 'From 1F to the rooftop, three laps in {t} seconds.',
      'pop.flee': 'Cleared +{n}', 'pop.rival': 'Knocked out! +{n}', 'pop.rammed': 'Rammed!', 'pop.tackle': 'Tackled!', 'pop.pass': 'Shook him off! +{n}',
      'say.rival': 'Outta my way!', 'say.rivalOut': 'Gah!', 'say.science': 'Not in my lab!', 'say.pe': 'Get back here!',
      'say.coach': 'Hold it!|Get back here!|Not yet!', 'say.boss': 'You punks!',
      'smash.locker': 'BANG!|CLONK!|WHAM!',
      'h.stages.t': 'Five stages, three laps',
      'h.stages.d': 'Ride from the 1F entrance to the rooftop: five stages make one lap. From lap 2, rival gangs (+300 for knocking one back with your sword) and waxed floors join in. From lap 3, lunch crowds and blackouts (you only see what your headlight hits) are added, and a boss teacher (+1000 for getting past) blocks the way before every goal.',
      'legal.privacy': 'Privacy policy',
      'legal.adSettings': 'Ad settings',
      'url.privacy': 'https://techgym.jp/privacy-policy-en/',
      // web-only:start（Web 版だけ。アプリのビルドでは取り除く）
      'url.play': 'https://play.google.com/store/apps/details?id=jp.techgym.schoolwars&hl=en',
      'store.play': 'Get it on Google Play (Android)',
      // web-only:end
      'sound.on': 'Sound: ON', 'sound.off': 'Sound: OFF',
      'aria.game': 'Game screen: a school hallway',
      'tb.up': 'Far wall', 'tb.down': 'Near wall', 'tb.horn': 'HORN', 'tb.accel': 'DASH',
      'rot.title': 'Turn your phone sideways',
      'rot.lead': 'Hallway Rampage is played in landscape. Turn off rotation lock and turn your phone sideways.',
      'rot.full': 'Go full screen', 'rot.stay': 'Play in portrait',
      // web-only:start
      'foot': 'A fan-made game inspired by a famous scene from the Japanese TV drama "School Wars". Please don\'t run in real hallways.',
      // web-only:end
      'cont.eyebrow': 'You hit a student',
      'cont.lead': 'Watch an ad to get back on the bike once, right where you crashed.',
      'cont.watch': 'Watch ad to continue', 'cont.giveUp': 'Give up',
      'cont.loading': 'Loading ad…', 'cont.fail': "Couldn't load the ad",
      'cont.restart': 'Back on the bike!',
      'res.again': 'Play again', 'res.back': 'Title', 'res.stats': 'Results',
      'res.goal': 'GOAL!', 'res.out': 'OUT!',
      'res.goalEyebrow': '3rd-floor hallway cleared', 'res.outEyebrow': 'You hit a student',
      'res.goalNote': 'You tore through the 140 m hallway in {t} seconds.',
      'res.outNote': 'Out at {reach}. Your score from the stages you finished is recorded.',
      'res.rankLabel': 'Rank',
      'st.time': 'Time', 'st.timeV': '{t} s',
      'st.glass': 'Windows broken', 'st.glassV': '{n} / {all}',
      'st.combo': 'Best combo', 'st.comboV': '{n} in a row',
      'st.teacher': 'Teachers hit', 'st.teacherV': '{n}',
      'st.glassScore': 'Glass points', 'st.bonus': 'Time bonus', 'st.pts': '{n} pts',
      'st.total': 'Total', 'st.dq': 'Disqualified',
      'board.title': 'Best runs (this device)',
      'board.empty': 'No records yet. Make it to the goal to get on the board.',
      'board.score': '{n} pts', 'board.sub': '{reach} / {n} windows',
      'rank.0': 'Errand Boy', 'rank.1': 'Underling', 'rank.2': 'Raid Captain', 'rank.3': 'Guard Captain', 'rank.4': 'Legendary Boss',
      'rank.out': 'Suspended Indefinitely',
      'share.label': 'Share your result', 'share.x': 'Post on 𝕏', 'share.line': 'Send on LINE',
      'share.copy': 'Copy result', 'share.copied': 'Copied', 'share.copyFail': "Couldn't copy",
      'share.more': 'More', 'share.native': 'Share', 'share.dialog': 'Share your result',
      'share.title': 'Hallway Rampage', 'share.tag': '#廊下爆走伝 #techgym',
      'share.goal': '[Hallway Rampage] Cleared all 15 stages over 3 laps! {score} pts. Rank: {rank}',
      'share.out': '[Hallway Rampage] Hit a student at {reach}… {score} pts. Rank: {rank}',
      'hud.time': 'TIME', 'hud.glass': 'GLASS', 'hud.score': 'SCORE',
      'hud.floor': '3F HALLWAY', 'hud.left': '{m}m to go', 'hud.staff': 'Staff room',
      'hud.slow': 'SLOWED', 'hud.horn': 'HORN', 'hud.combo': '{n} COMBO',
      'hint.kb': 'Ride along a wall to smash glass / dodge the students', 'hint.tc': 'Ride along a wall to smash glass / dodge the students',
      'big.out': 'OUT!', 'big.goal': 'GOAL!', 'big.pause': 'PAUSED',
      'pause.kb': 'Press Esc or P to resume', 'pause.tc': 'Tap the screen to resume',
      'pop.slow': 'SLOW DOWN', 'pop.horn': 'Honk honk♪',
      'smash': 'CRASH!|SMASH!|SHATTER!|CLANG!|TINKLE!',
      'say.scream': 'Eek!|Yikes!', 'say.oof': 'Oof!', 'say.whoa': 'Whoa!', 'say.hey': 'HEY!',
      'rooms': 'Class 1-1|Class 1-2|Class 1-3|Class 2-1|Class 2-2|Class 2-3|Class 3-1|Class 3-2|Class 3-3|Guidance|Staff room',
      'sign.goal': 'GOAL', 'sign.exit': 'EXIT',
    },
  };

  Object.assign(dict, window.I18N_MORE || {});
  // 言語の選択肢（その言語での名前）
  const LANGS = [
    ['ja', '日本語'], ['en', 'English'], ['es', 'Español'], ['pt-BR', 'Português'], ['de', 'Deutsch'],
    ['fr', 'Français'], ['it', 'Italiano'], ['ko', '한국어'], ['zh-TW', '繁體中文'], ['id', 'Bahasa Indonesia'],
    ['ru', 'Русский'], ['vi', 'Tiếng Việt'], ['tr', 'Türkçe'], ['th', 'ไทย'], ['ar', 'العربية'],
  ].filter(([c]) => dict[c]);
  const RTL = { ar: true };
  // 端末の言語（例：pt-PT・zh-CN・in）を、対応している言語のどれかに寄せる。なければ英語
  function pick(tag) {
    const t = String(tag || '').toLowerCase().replace('_', '-');
    const base = t.split('-')[0];
    if (base === 'zh') return 'zh-TW';
    if (base === 'pt') return 'pt-BR';
    if (base === 'in') return 'id';
    const hit = LANGS.find(([c]) => c.toLowerCase() === base);
    return hit ? hit[0] : null;
  }

  const STORE_KEY = 'rokabakuso.lang';
  let saved = null;
  try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* 保存不可 */ }
  const deviceLangs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
  let lang = dict[saved] ? saved : (deviceLangs.map(pick).find(Boolean) || 'en');
  const listeners = [];

  // t('res.goalNote', { t: '32.15' }) → '廊下 140m を 32.15 秒で駆け抜けた。'
  function t(key, vars) {
    let s = dict[lang][key];
    if (s === undefined) s = dict.en[key];
    if (s === undefined) s = dict.ja[key];
    if (s === undefined) return key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    // 右から左の言語は、ゲーム画面（左から右）に描いても語順が崩れないよう、右から左のひとかたまりにしておく
    return RTL[lang] && !key.startsWith('url.') && key !== 'share.tag' ? '\u202B' + s + '\u202C' : s;
  }
  // 「|」で区切った候補の一覧
  function list(key) { return t(key).replace(/^\u202B|\u202C$/g, '').split('|').map(x => (RTL[lang] ? '\u202B' + x + '\u202C' : x)); }

  // data-i18n（文字）/ data-i18n-html（タグを含む）/ data-i18n-href（リンク先）/ data-i18n-aria（読み上げ名）の付いた要素を書き換える
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    document.title = t('doc.title');
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-href]').forEach(el => { el.href = t(el.dataset.i18nHref); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('select[data-lang-select]').forEach(el => { el.value = lang; });
  }

  function setLang(l) {
    if (!dict[l] || l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) { /* 保存不可 */ }
    apply();
    listeners.forEach(f => f(l));
  }

  return {
    t, list, apply, setLang, langs: LANGS,
    get lang() { return lang; },
    onChange(f) { listeners.push(f); },
  };
})();
