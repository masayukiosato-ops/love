/* scenarios/year3.js — 3年生編（統合実習・国試・卒業式・合格発表）
   イベント構成は docs/schedule.md §3 に準拠。
   エンディング判定は engine.js（BEST: 合計150以上 / NORMAL: B軸≧A軸 / SWEET: その他）。 */
(function () {
  'use strict';

  window.LoveSimYear3 = {
    routes: {
      yu: [
        {
          label: '3年生・5月｜統合実習・看護研究スタート',
          speaker: 'banso',
expr: 'serious',
          text: '統合実習はチームで動く。自分の受け持ちだけ見てればいい、じゃないぞ。',
          choices: [
            { text: '「チーム全体の優先順位を見て、声をかけ合います！」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: 'よし。それが現場で求められる視点だ。' },
            { text: '研究テーマをトーカちゃんと相談して決める', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'いいテーマだね。調べる理由がはっきりしてる。' },
            { text: '自分の受け持ちで手一杯になり、周りが見えなくなる', a: 1, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ゆうくん、深呼吸。困ったら声に出してね。' }
          ]
        },
        {
          label: '3年生・7月｜夏期模試・研究中間発表',
          speaker: 'toka',
expr: 'smile',
          text: '模試に研究に、睡眠不足だね……。ゆうくん、必修の対策は進んでる？',
          choices: [
            { text: '「必修は落とせないから、毎日少しずつ固めてる！」', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '必修8割の壁、越えようね。私も毎日やる。' },
            { text: '研究発表の練習に付き合ってもらう', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '聞くよ。……伝わりやすくなったね、自信持って。' },
            { text: '睡眠を削って詰め込もうとする', a: 1, b: -2,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '寝ないと覚えたことが定着せん。今日は寝ろ。' }
          ]
        },
        {
          label: '3年生・9月｜卒業研究まとめ・勉強会',
          speaker: 'toka',
expr: 'shy',
          text: '勉強会、みんなで机を並べる時間もあと少しだね。……弱音、言ってもいい？',
          choices: [
            { text: '「もちろん！　俺も不安だよ。一緒に乗り切ろう」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'shy', reply: 'ありがとう。弱音を言える相手がいるって、大きいね。' },
            { text: '間違えた問題の理由を、2人で言語化し合う', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '理由を言えるようになると、次は間違えないね。' },
            { text: '計算問題の手順を、単位から確認し直す', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '計算は順番だ。単位をそろえて、逆算で確かめろ。' }
          ]
        },
        {
          label: '3年生・11月｜国試対策・模試ラッシュ',
          speaker: 'banso',
expr: 'troubled',
          text: '状況設定問題、焦って選択肢に飛びついてないか？　まず何を読む？',
          choices: [
            { text: '「患者さんの状態と、今一番の危険を読み取ります」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'そうだ。状況設定は、優先順位を問う問題だ。' },
            { text: '模試の結果に落ち込むトーカちゃんを励ます', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: '……ありがとう。落ち込む時間も、次に進む力に変えるね。' },
            { text: '焦って、勉強法をコロコロ変えてしまう', a: 1, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '今のやり方を信じよう。変えるなら、理由を決めてからだよ。' }
          ]
        },
        {
          label: '3年生・12月｜年末・激励会',
          speaker: 'banso',
expr: 'serious',
          text: 'ここまでよく来た。お守り代わりに一言だけ。考えろ。選べ。動け。……それで十分だ。',
          choices: [
            { text: '「先生の言葉、試験会場でも思い出します！」', a: 2, b: 2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '思い出すのは言葉じゃなく、積み重ねた自分だ。胸を張れ。' },
            { text: 'トーカちゃんとメッセージカードを交換する', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……大切にするね。合格したら、一番に伝え合おう。' },
            { text: '年末も計画通りに復習し、休む日も守る', a: -1, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '休む日を守れるの、すごいことだよ。' }
          ]
        },
        {
          label: '3年生・2月｜看護師国家試験・本番',
          speaker: 'toka',
expr: 'serious',
          text: '試験会場で会えたね。……緊張してるけど、ここまで来たんだもんね。',
          choices: [
            { text: '「全力で頑張ります！　終わったら、真っ先に伝えたいことがある！」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'えっ……うん、待ってる。絶対、一緒に合格しようね。' },
            { text: '深呼吸して、いつもの手順で問題に向き合う', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '（いつもの自分で立て。それでいい）' },
            { text: '分からない問題で焦り、時間をかけすぎそうになる', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: '（ゆうくん、落ち着いて。1問に固執しないで）' }
          ]
        },
        {
          label: '3年生・3月上旬｜卒業式・謝恩会',
          speaker: 'toka',
expr: 'troubled',
          text: '卒業だね。入学式の日に名札を落としたゆうくんが、こんなに立派になって……。',
          choices: [
            { text: '「トーカちゃんのおかげです。これからも、一緒にいたいです」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'shy', reply: '……私も。看護師になっても、隣にいてね。' },
            { text: 'ばんそうさんに、3年間の感謝を伝える', a: 2, b: 2,
              replySpeaker: 'banso', replyExpr: 'smile', reply: 'よく頑張ったな。現場でも、考えて、選んで、動けよ。' },
            { text: '涙をこらえきれず、みんなで笑って泣く', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ふふ、泣き笑いだね。……いい卒業式だね。' }
          ]
        },
        {
          label: '3年生・3月下旬｜合格発表・エピローグ',
          speaker: 'toka',
expr: 'smile',
          text: '合格発表の日。……番号、あった。ゆうくん、私たち、看護師だね。',
          choices: [
            { text: '「やった！　真っ先に伝えるって約束、果たせました！」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'うん、一番に聞けた。これからも、よろしくね。' },
            { text: 'ばんそうさんに合格を報告する', a: 2, b: 2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'おめでとう。ここからが本当のスタートだ。患者さんの前に、胸を張って立て。' },
            { text: '看護師1年目への決意を、静かに固める', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'serious', reply: '分からないことは分からないと言う。それが私たちの約束だね。' }
          ]
        }
      ],

      toka: [
        {
          label: '3年生・5月｜統合実習・看護研究スタート',
          speaker: 'yu',
expr: 'troubled',
          text: '統合実習、チームで動くの難しいね。トーカちゃん、研究テーマ決まった？',
          choices: [
            { text: 'チームの役割分担を整理し、自分の担当を明確にする', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '役割が見えると、チームは回る。いい整理だ。' },
            { text: 'ゆうくんと研究テーマを相談し合う', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'トーカちゃんと話すと、テーマがはっきりするね！' },
            { text: 'チームの仕事まで全部引き受けようとする', a: 1, b: -3,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'トーカちゃん、それ全部やるの？　分担しようよ。' }
          ]
        },
        {
          label: '3年生・7月｜夏期模試・研究中間発表',
          speaker: 'banso',
expr: 'smile',
          text: 'トーカ、模試と研究の両立はどうだ。睡眠は取れてるか？',
          choices: [
            { text: '「必修対策は毎日少しずつ。睡眠も守っています」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '必修8割の壁は、毎日の積み重ねで越える。それでいい。' },
            { text: 'ゆうくんに研究発表の練習を聞いてもらう', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'すごく伝わったよ！　自信持って発表してね。' },
            { text: '「大丈夫です」と笑い、夜に一人で詰め込む', a: 1, b: -3,
              replySpeaker: 'yu', replyExpr: 'troubled', reply: 'トーカちゃん、無理してない？　顔色が心配だよ。' }
          ]
        },
        {
          label: '3年生・9月｜卒業研究まとめ・勉強会',
          speaker: 'yu',
expr: 'shy',
          text: '勉強会もあと少しだね。トーカちゃん、弱音言ってもいいんだよ？',
          choices: [
            { text: '「……ありがとう。実は、不安でいっぱいなの」', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '言ってくれて嬉しい。一緒に乗り切ろうね。' },
            { text: '間違えた理由を2人で言語化し、次に活かす', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '理由が分かると、同じ間違いをしなくなるね！' },
            { text: '計算問題は単位をそろえる手順を徹底する', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '計算は順番だ。逆算で確かめる癖をつけろ。' }
          ]
        },
        {
          label: '3年生・11月｜国試対策・模試ラッシュ',
          speaker: 'yu',
expr: 'troubled',
          text: '状況設定問題、長くて焦っちゃう。トーカちゃんはどう読んでるの？',
          choices: [
            { text: '「患者さんの状態と、一番の危険を先に読み取るよ」', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'serious', reply: '優先順位だね！　その読み方、真似する！' },
            { text: '模試で落ち込むゆうくんと、立て直し方を話す', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'troubled', reply: 'ありがとう。落ち込むより、次に何をするかだね。' },
            { text: '焦って、周りの勉強法に振り回される', a: 1, b: -1,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '自分の積み重ねを信じろ。変えるなら理由を決めてからだ。' }
          ]
        },
        {
          label: '3年生・12月｜年末・激励会',
          speaker: 'banso',
expr: 'smile',
          text: 'トーカ、ここまでよく来た。自分を大切にすることも、看護のうちだぞ。',
          choices: [
            { text: '「はい。寄り添う看護と、自分を守ること、両方大切にします」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '……いい答えだ。それが言える看護師は、長く続けられる。' },
            { text: 'ゆうくんとメッセージカードを交換する', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '大切にするね。合格したら、一番に伝え合おう！' },
            { text: '年末の計画に、休む日をしっかり入れる', a: -1, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '休む日を守れるトーカちゃん、かっこいいね。' }
          ]
        },
        {
          label: '3年生・2月｜看護師国家試験・本番',
          speaker: 'yu',
expr: 'serious',
          text: '試験会場で会えた！　トーカちゃん、緊張してる？　俺もだよ。',
          choices: [
            { text: '「一緒にここまで来たんだもん。大丈夫、行こう」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'うん！　終わったら、真っ先に伝えたいことがあるんだ。' },
            { text: '深呼吸して、いつもの手順で問題に向き合う', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '（いつもの自分で立て。それでいい）' },
            { text: '分からない問題に固執しそうになり、切り替える', a: -1, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（トーカちゃん、落ち着いてる。俺も見習おう）' }
          ]
        },
        {
          label: '3年生・3月上旬｜卒業式・謝恩会',
          speaker: 'yu',
expr: 'shy',
          text: '卒業だね。トーカちゃん、3年間ありがとう。……これからも、隣にいてほしいな。',
          choices: [
            { text: '「私も。看護師になっても、一緒に頑張ろうね」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'やった……！　全力で、大切にするからね！' },
            { text: 'ばんそうさんに3年間の感謝を伝える', a: 2, b: 2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'よく頑張ったな。自分を大切に、患者さんに寄り添え。' },
            { text: 'みんなで泣いて笑って、写真を撮る', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'いい卒業式だね。……この写真、宝物だね。' }
          ]
        },
        {
          label: '3年生・3月下旬｜合格発表・エピローグ',
          speaker: 'yu',
expr: 'smile',
          text: '合格発表、番号あったよ！　トーカちゃん、私たち看護師だね！',
          choices: [
            { text: '「一番に伝え合う約束、果たせたね。これからもよろしく」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'うん！　看護師1年目も、全力でいくからね！' },
            { text: 'ばんそうさんに合格を報告する', a: 2, b: 2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'おめでとう。ここからが本当のスタートだ。胸を張って立て。' },
            { text: '看護師1年目への決意を静かに固める', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'serious', reply: '分からないことは分からないと言う。それが約束だね。' }
          ]
        }
      ],

      banso: [
        {
          label: '3年生・5月｜統合実習・看護研究スタート',
          speaker: 'toka',
expr: 'serious',
          text: '先生、統合実習でチームの役割分担がうまくいかなくて……。',
          choices: [
            { text: '「誰が何を担うか、言葉にして確認しろ。それがチームだ」', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '言葉にしたら、動きやすくなりました。' },
            { text: '学生同士で話し合う場を作り、見守る', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '自分たちで決めた分、責任感が違いますね！' },
            { text: '研究テーマの絞り方だけ、助言する', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '調べる理由がはっきりしました。ありがとうございます。' }
          ]
        },
        {
          label: '3年生・7月｜夏期模試・研究中間発表',
          speaker: 'yu',
expr: 'troubled',
          text: '先生、模試と研究で睡眠不足です。必修も心配で……。',
          choices: [
            { text: '「必修は毎日少しずつ。寝ないと定着せん。今日は寝ろ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……はい。寝て、明日また積み重ねます。' },
            { text: '2人の発表練習を聞き、良い所を具体的に伝える', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '具体的に言ってもらえると、自信になります。' },
            { text: '疲れのサインに気づき、休む判断を後押しする', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '休むのも準備のうち、ですね。ありがとうございます。' }
          ]
        },
        {
          label: '3年生・9月｜卒業研究まとめ・勉強会',
          speaker: 'toka',
expr: 'serious',
          text: '先生、勉強会で間違えた理由を言い合うようにしたら、理解が深まりました。',
          choices: [
            { text: '「理由を言語化できる人間は、現場でも強い」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'serious', reply: '根拠を言える看護師になります！' },
            { text: '弱音を言い合える2人の関係を、黙って見守る', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（トーカちゃんと支え合えてる。先生、見守ってくれてるな）' },
            { text: '計算問題の手順を確認し、逆算の癖をつけさせる', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '単位をそろえて、逆算で確かめる。徹底します。' }
          ]
        },
        {
          label: '3年生・11月｜国試対策・模試ラッシュ',
          speaker: 'yu',
expr: 'troubled',
          text: '先生、状況設定問題で焦って選択肢に飛びついてしまいます……。',
          choices: [
            { text: '「まず患者さんの状態と、一番の危険を読め。優先順位だ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '読み方が変わりました！　落ち着いて解けます！' },
            { text: '模試の結果に揺れる2人に、立て直し方を伝える', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: '落ち込むより、次に何をするか。ですね。' },
            { text: '焦って勉強法を変える学生に、「積み重ねを信じろ」と言う', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……はい。今のやり方を、最後まで信じます。' }
          ]
        },
        {
          label: '3年生・12月｜年末・激励会',
          speaker: 'toka',
expr: 'smile',
          text: '先生、激励会ありがとうございます。あと少し、頑張ります。',
          choices: [
            { text: '「考えろ。選べ。動け。……積み重ねた自分を信じろ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'serious', reply: '先生の言葉、試験会場でも思い出します！' },
            { text: 'メッセージカードを渡し、静かに見守る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……大切にします。ありがとうございます。' },
            { text: '年末も休む日を守るよう、念を押す', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '休む日も計画のうち、ですね！' }
          ]
        },
        {
          label: '3年生・2月｜看護師国家試験・本番',
          speaker: 'yu',
expr: 'smile',
          text: '先生、行ってきます！　全力で頑張ります！',
          choices: [
            { text: '「いつもの自分で立て。それで十分だ」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'serious', reply: 'はい。胸を張って、行ってきます。' },
            { text: '何も言わず、親指を立てて見送る', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（先生……！　よし、行ってきます！）' },
            { text: '2人の背中を見送り、静かに頷く', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '（見守ってくれてる。それだけで、落ち着きます）' }
          ]
        },
        {
          label: '3年生・3月上旬｜卒業式・謝恩会',
          speaker: 'toka',
expr: 'smile',
          text: '先生、3年間ありがとうございました。私たち、卒業します。',
          choices: [
            { text: '「よく頑張ったな。現場でも、考えて、選んで、動けよ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'serious', reply: 'はい！　患者さんの前に、胸を張って立ちます！' },
            { text: '2人の門出を、少し離れて見守る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '（先生の見守りが、私たちを育ててくれました）' },
            { text: '成長した2人の姿を、具体的な言葉で認める', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '先生にそう言ってもらえるなんて……！　ありがとうございます！' }
          ]
        },
        {
          label: '3年生・3月下旬｜合格発表・エピローグ',
          speaker: 'yu',
expr: 'smile',
          text: '先生！　合格しました！　私たち、看護師です！',
          choices: [
            { text: '「おめでとう。ここからが本当のスタートだ」', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'serious', reply: 'はい。分からないことは分からないと言う看護師になります。' },
            { text: '旅立つ2人を、静かに見送る', a: 0, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（先生、ありがとうございました。行ってきます！）' },
            { text: '「患者さんの前に、胸を張って立て」と最後の一言を贈る', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'その言葉を胸に、看護師1年目を始めます。' }
          ]
        }
      ]
    }
  };
})();
