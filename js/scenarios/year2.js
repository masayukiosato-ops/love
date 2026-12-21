/* scenarios/year2.js — 2年生編（領域別実習〜学園祭〜春休み）
   イベント構成は docs/schedule.md §2 に準拠。A軸/B軸の加算値はStep 1と同スケール。 */
(function () {
  'use strict';

  window.LoveSimYear2 = {
    routes: {
      yu: [
        {
          label: '2年生・4月｜領域別実習オリエンテーション',
          speaker: 'banso',
expr: 'serious',
          text: '2年生は領域別実習のローテーションだ。成人・老年・小児・母性・精神・在宅。ゆうくん、最初に何を準備する？',
          choices: [
            { text: '「各領域の観察ポイントを、事前に整理しておきます！」', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: 'よし。準備は、現場で考えるための土台だ。' },
            { text: 'トーカちゃんと実習グループの予定をすり合わせる', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ありがとう。予定が見えると、気持ちも落ち着くね。' },
            { text: '「全部全力でやります！」と気合いだけ入れる', a: 1, b: -1,
              replySpeaker: 'toka', replyExpr: 'serious', reply: '気合いは大事。でも、優先順位もつけようね。' }
          ]
        },
        {
          label: '2年生・6月｜領域別実習（前半）',
          speaker: 'toka',
expr: 'troubled',
          text: '記録、山になってない……？　カンファレンスで何を発表するか決まった？',
          choices: [
            { text: '「患者さんの変化と、その根拠を1つに絞って発表する！」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '絞れるようになったな。全部言おうとすると、何も伝わらん。' },
            { text: '放課後、トーカちゃんに記録の見直しを頼む', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'いいよ。でも、まず自分で書いた所を聞かせて。そこから一緒に直そう。' },
            { text: '徹夜で記録を仕上げようとする', a: 1, b: -2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '寝不足の観察は事故のもとだ。今日は寝ろ。記録は明日、頭を働かせて書け。' }
          ]
        },
        {
          label: '2年生・8月｜夏期・地域／災害学習',
          speaker: 'toka',
expr: 'smile',
          text: '地域の防災訓練、暑かったね……。避難所で看護師にできること、考えさせられた。',
          choices: [
            { text: '「まず安全と、困っている人の声を拾うことですね」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'そうだ。災害時ほど、観察と優先順位が命を守る。' },
            { text: '帰り道、冷たい飲み物を2人分買う', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ありがとう。……こういう気遣い、ゆうくんらしいね。' },
            { text: '疲れて、そのまま家で爆睡する', a: -1, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '休むのも大事。明日、学んだことをノートにまとめようね。' }
          ]
        },
        {
          label: '2年生・10月｜領域別実習（後半）',
          speaker: 'banso',
expr: 'serious',
          text: '在宅実習で見た患者さんの暮らし、どう受け止めた？　病気だけ見てないか？',
          choices: [
            { text: '「生活背景まで含めて、その人を見ることが看護ですね」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: 'いい視点だ。退院後の暮らしまで想像できて、初めて計画になる。' },
            { text: 'トーカちゃんの抱え込みに気づき、声をかける', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……気づいてくれたんだ。ありがとう、少し楽になった。' },
            { text: '「疾患の知識がまだ足りません……」と落ち込む', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '足りない所が分かるのは前進だよ。一緒に整理しよう。' }
          ]
        },
        {
          label: '2年生・12月｜学園祭・冬イベント',
          speaker: 'toka',
expr: 'serious',
          text: '実習の合間の学園祭、久しぶりに笑った気がする。集合写真、撮ろう？',
          choices: [
            { text: '2人で写真を撮り、来年も一緒に頑張ろうと約束する', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'shy', reply: 'うん。……この写真、宝物にしよ。' },
            { text: 'ブースの運営を最後まで手伝う', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '段取りも声かけも安定してきた。現場でもその調子だ。' },
            { text: '屋台を回って、思い切り息抜きする', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ふふ、ゆうくんの笑顔、久しぶり。息抜きも大事だね。' }
          ]
        },
        {
          label: '2年生・2月｜実習総括・ケーススタディ',
          speaker: 'banso',
expr: 'serious',
          text: 'ケーススタディ、自分の弱点と向き合えてるか？　きれいな言葉でごまかすなよ。',
          choices: [
            { text: '「観察が浅かった場面を、正直に書きました」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '正直に書ける人間は伸びる。次にどう変えるかまで書け。' },
            { text: 'トーカちゃんに相談し、視点を借りる', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '私の視点でよければ。でも、最後はゆうくんの言葉で書いてね。' },
            { text: '立派な文章を丸写ししたくなる衝動と戦う', a: 1, b: 1,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '自分の言葉で書け。拙くても、それがお前の看護だ。' }
          ]
        },
        {
          label: '2年生・3月｜2年次修了・春休み',
          speaker: 'toka',
expr: 'serious',
          text: 'いよいよ最高学年だね。統合実習に国試……。ゆうくん、正直どう？',
          choices: [
            { text: '「不安です。でも、トーカちゃんと一緒なら乗り切れます！」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……うん。私も、ゆうくんと一緒なら。最後まで、よろしくね。' },
            { text: '春休みの復習計画を立て、休む日も入れる', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '計画に休みを入れる。それが3年生を走り切るコツだ。' },
            { text: '帰り道の雨宿りで、少しだけ長話をする', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '雨、止まないね。……もう少しだけ、このままでいい？' }
          ]
        }
      ],

      toka: [
        {
          label: '2年生・4月｜領域別実習オリエンテーション',
          speaker: 'yu',
expr: 'serious',
          text: 'トーカちゃん、領域別実習のローテーション表見た？　すごい量だね……！',
          choices: [
            { text: '全体の流れを整理し、自分の課題を1つ決める', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '課題を絞れるのは強みだ。全部を完璧にしようとするなよ。' },
            { text: 'ゆうくんと準備物のチェックリストを作る', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '助かる！　トーカちゃんと一緒だと、落ち着いて準備できるね。' },
            { text: '全領域の事前学習を一気に始めようとする', a: 1, b: -2,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '最初から飛ばすと息切れする。順番に、だ。' }
          ]
        },
        {
          label: '2年生・6月｜領域別実習（前半）',
          speaker: 'banso',
expr: 'serious',
          text: 'トーカ、カンファレンスで周りの意見を引き出してたな。自分の記録は進んでるか？',
          choices: [
            { text: '「自分の分は後回しで……」と正直に相談する', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '言えたな。周りを支える前に、自分の足場を固めろ。' },
            { text: 'ゆうくんの発表準備を手伝いながら、自分のも進める', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'トーカちゃん、ありがとう。でも自分の分も大事にしてね。' },
            { text: '笑顔で「大丈夫です」と答え、夜に一人で抱える', a: 1, b: -3,
              replySpeaker: 'yu', replyExpr: 'troubled', reply: 'トーカちゃん、最近笑顔が疲れてる気がする……。' }
          ]
        },
        {
          label: '2年生・8月｜夏期・地域／災害学習',
          speaker: 'yu',
expr: 'troubled',
          text: '防災訓練、お疲れさま！　トーカちゃん、避難所の声かけすごく丁寧だったね。',
          choices: [
            { text: '「困っている人の声を拾うのが、看護の入口だと思う」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: 'その視点を持ち続けろ。災害時ほど、聴く力が効く。' },
            { text: '夜、ゆうくんと電話で本音を少し話す', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '話してくれてありがとう。俺でよければ、いつでも聞くから。' },
            { text: '疲れを隠して、翌日の準備まで済ませる', a: 1, b: -2,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '休む判断も看護師の仕事だ。自分を後回しにするな。' }
          ]
        },
        {
          label: '2年生・10月｜領域別実習（後半）',
          speaker: 'yu',
expr: 'serious',
          text: 'トーカちゃん、在宅実習どうだった？　患者さんの暮らしを見て、俺は考えさせられたよ。',
          choices: [
            { text: '生活背景を含めて看護を考える大切さを話す', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'serious', reply: 'うん、病気だけじゃなくて、その人の生活だね。勉強になる。' },
            { text: '抱え込んでいたことを、ゆうくんに打ち明ける', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……話してくれて嬉しい。全部一人で背負わなくていいんだよ。' },
            { text: '精神実習の記録を、完璧に仕上げようと夜更かしする', a: 1, b: -2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '完璧な記録より、明日の観察だ。今日は閉じろ。' }
          ]
        },
        {
          label: '2年生・12月｜学園祭・冬イベント',
          speaker: 'yu',
expr: 'smile',
          text: '学園祭、楽しかったね！　集合写真、トーカちゃんと撮りたいな。',
          choices: [
            { text: '2人で写真を撮り、「来年も一緒だね」と笑う', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'うん！　……この写真、待ち受けにしようかな。' },
            { text: 'ブースの片付けを、みんなで分担して終える', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '分担できるようになったな。それがチームで働く力だ。' },
            { text: '久しぶりに思い切り笑って、息抜きする', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'トーカちゃんの笑顔、やっぱり一番だね！' }
          ]
        },
        {
          label: '2年生・2月｜実習総括・ケーススタディ',
          speaker: 'banso',
expr: 'smile',
          text: 'ケーススタディ、自分の弱点は書けたか？　優等生の文章になってないか？',
          choices: [
            { text: '「頼られると断れない所を、正直に書きました」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '自分の傾向に気づけた。それが一番の学びだ。' },
            { text: 'ゆうくんに読んでもらい、感想をもらう', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'serious', reply: 'トーカちゃんの正直な文章、すごく伝わったよ。' },
            { text: 'きれいにまとめすぎて、自分の言葉が薄くなる', a: 1, b: 0,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '拙くても自分の言葉だ。そこを消すな。' }
          ]
        },
        {
          label: '2年生・3月｜2年次修了・春休み',
          speaker: 'yu',
expr: 'troubled',
          text: '最高学年かあ。統合実習に国試、不安もあるけど、トーカちゃんと一緒なら頑張れる！',
          choices: [
            { text: '「私も。弱音も言い合える関係で、最後まで行こう」', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'うん！　弱音も含めて、相棒だね！' },
            { text: '復習計画と休む日を、両方手帳に入れる', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '休む日まで計画に入れる。3年生の走り方が分かってきたな。' },
            { text: '雨宿りの帰り道、少しだけ長話をする', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '雨、止まないね。……この時間、なんだかいいね。' }
          ]
        }
      ],

      banso: [
        {
          label: '2年生・4月｜領域別実習オリエンテーション',
          speaker: 'toka',
expr: 'troubled',
          text: '先生、領域別実習のローテーション、準備が追いつくか不安です。',
          choices: [
            { text: '「全部を一度にやるな。領域ごとに課題を1つ決めろ」', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '課題を1つに絞るんですね。少し、見通しが立ちました。' },
            { text: '2人の準備状況を聞き、足りない所だけ助言する', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '全部教わるより、自分で考えた方が残りますね！' },
            { text: '細かい手順まで全部指示してしまう', a: 1, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ありがとうございます。……でも、自分でも考えてみます。' }
          ]
        },
        {
          label: '2年生・6月｜領域別実習（前半）',
          speaker: 'yu',
expr: 'serious',
          text: '先生、記録が山で、カンファレンスの発表もまとまりません……！',
          choices: [
            { text: '「患者さんの変化を1つ選べ。根拠とセットで話せ」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '1つに絞ったら、言いたいことが見えました！' },
            { text: 'あえて答えを言わず、問いを投げて見守る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '自分たちで整理できました。待ってもらえたのが大きかったです。' },
            { text: '徹夜を止め、「寝不足の観察は事故のもとだ」と伝える', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……はい。今日は寝て、明日頭を働かせます。' }
          ]
        },
        {
          label: '2年生・8月｜夏期・地域／災害学習',
          speaker: 'toka',
expr: 'smile',
          text: '防災訓練で、避難所での看護の役割を考えさせられました。',
          choices: [
            { text: '「安全の確保と、困っている人の声を拾うこと。そこが入口だ」', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'serious', reply: '観察と優先順位ですね。忘れないようにします。' },
            { text: '疲れの見える学生に、休む判断の大切さを伝える', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '休むのも仕事のうち、ですね。先生に言われると納得します。' },
            { text: '訓練の反省点を、学生同士で話し合わせる', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '自分たちで振り返ると、気づきが増えますね。' }
          ]
        },
        {
          label: '2年生・10月｜領域別実習（後半）',
          speaker: 'yu',
expr: 'serious',
          text: '先生、在宅実習で患者さんの暮らしを見て、看護の見方が変わりました。',
          choices: [
            { text: '「生活背景まで含めて、その人を見る。それが看護だ」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '退院後の暮らしまで想像するんですね。計画の立て方が変わりそうです。' },
            { text: '抱え込みがちなトーカちゃんに、そっと声をかける', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……気づいてくれたんですね。少し、肩の力が抜けました。' },
            { text: '学生同士で支え合う様子を、口を出さずに見守る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ゆうくんに声をかけてもらえて、助かりました。' }
          ]
        },
        {
          label: '2年生・12月｜学園祭・冬イベント',
          speaker: 'yu',
expr: 'smile',
          text: '先生、学園祭のブース、大盛況でした！　集合写真に入ってください！',
          choices: [
            { text: '笑って写真に入り、2人の成長を言葉にする', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '先生にそう言ってもらえると、頑張ってきてよかったと思います。' },
            { text: '学生たちの輪を、少し離れて見守る', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（先生、見守ってくれてる。……よし、来年も頑張ろう）' },
            { text: '片付けの分担を見て、チームの成長を認める', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'serious', reply: '分担できるようになったのは、実習のおかげです。' }
          ]
        },
        {
          label: '2年生・2月｜実習総括・ケーススタディ',
          speaker: 'toka',
expr: 'troubled',
          text: '先生、ケーススタディで自分の弱点を書くのが、思ったより難しいです。',
          choices: [
            { text: '「きれいな言葉でごまかすな。正直な振り返りが一番伸びる」', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'はい。自分の言葉で、書いてみます。' },
            { text: '問いだけを投げ、答えは学生に委ねる', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '自分で考えた分、頭に残ります。ありがとうございます！' },
            { text: '丸写しの誘惑に、「拙くても自分の言葉だ」と喝を入れる', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……はい！　自分の看護を、自分の言葉で書きます！' }
          ]
        },
        {
          label: '2年生・3月｜2年次修了・春休み',
          speaker: 'yu',
expr: 'smile',
          text: '先生、2年間ありがとうございました。いよいよ最高学年です！',
          choices: [
            { text: '「よくここまで来た。春休みはしっかり休め。それが3年生の準備だ」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'はい。休んで、最後の1年に備えます。' },
            { text: '次の課題を1つだけ渡し、背中を押す', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '課題は1つだけ。……よし、やり切ります！' },
            { text: '去っていく2人の背中を、黙って見送る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '（先生が見送ってくれてる。3年生も、頑張ろう）' }
          ]
        }
      ]
    }
  };
})();
