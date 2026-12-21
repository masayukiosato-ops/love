/* scenarios/year1.js — 1年生編（4月入学式〜戴帽式〜3月春休み）
   TODO(Step 2): A軸/B軸の加算値はStep 1仮置き。
   2・3年生編と合わせ、3年分の累計とエンディング閾値（BEST/NORMAL/SWEET）を整合させる。 */
(function () {
  'use strict';

  window.LoveSimYear1 = {
    axes: {
      yu:    { a: 'トーカちゃんの好感度', b: '看護力（合格ライン）' },
      toka:  { a: 'ゆうくんへのときめき', b: '心の余裕（無理防止）' },
      banso: { a: '指導者としての信頼',   b: '見守る距離感' }
    },

    routes: {
      /* ---------------- ゆうくん主人公編 ---------------- */
      yu: [
        {
          label: '1年生・4月｜入学式',
          speaker: 'toka',
expr: 'smile',
          text: 'はじめまして！　トーカです。同じクラスだね。看護師になりたい理由、聞いてもいい？',
          choices: [
            { text: '「全力で頑張ります！　理由は……人を助けたいからです！」', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ふふ、まっすぐだね。よろしく、ゆうくん！' },
            { text: '緊張して、名札を落としてしまう', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: 'はい、名札。入学式から落とし物は早いよ？　でも、そういうところ、嫌いじゃないかも。' },
            { text: '「まずは解剖生理を完璧にします！」と宣言する', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '意気込みはいい。だが完璧より、毎日続けることだ。考えろ。選べ。動け。' }
          ]
        },
        {
          label: '1年生・6月｜バイタルサイン演習',
          speaker: 'banso',
expr: 'smile',
          text: '血圧を測る前に、まず何を見る？　数値だけ読んでも看護にはならんぞ。',
          choices: [
            { text: '「顔色、呼吸、声の様子。まず患者さん全体を見ます」', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: 'よし。観察して、根拠を持って、次を考える。それが入口だ。' },
            { text: 'トーカちゃんの手技を横で必死にメモする', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'メモ、すごい量だね……。あとで一緒に復習しよっか。' },
            { text: '「正常値なら大丈夫です！」と即答する', a: 0, b: -2,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '正常値でも、その人のいつもと違えば意味が変わる。そこを考えろ。' }
          ]
        },
        {
          label: '1年生・7月｜前期試験',
          speaker: 'toka',
expr: 'serious',
          text: '試験範囲、広すぎない……？　ゆうくんはどうやって勉強してるの？',
          choices: [
            { text: '「分からない所を書き出して、1つずつ潰してる！」', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '何が分からないか分かるって、実は一番大事だよね。私も真似しよう。' },
            { text: '徹夜明けの顔で「気合いで乗り切ります……」', a: 1, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'だめだよ、寝ないと覚えたことも抜けちゃう。今日は早く帰って寝て。' },
            { text: '図書室で一緒に過去問を解こうと誘う', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'shy', reply: 'いいよ。間違えた理由を言い合うやつ、やろう。……なんか、ドキドキするね。' }
          ]
        },
        {
          label: '1年生・10月｜学園祭',
          speaker: 'toka',
expr: 'smile',
          text: '健康チェックのブース、思ったより人が来てる！　ゆうくん、受付お願いできる？',
          choices: [
            { text: '笑顔で来場者を案内し、待ち時間に声をかける', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ゆうくんの声かけ、みんな安心してたよ。そういうの、看護だね。' },
            { text: '血圧測定の列を仕切って、記録を正確に回す', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '段取りが見えてきたな。測るだけじゃなく、次につなげる視点を持て。' },
            { text: '休憩時間に、2人で屋台を回る', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'shy', reply: 'たこ焼き、半分こしよ。……今日は勉強の話、なしね。' }
          ]
        },
        {
          label: '1年生・2月｜戴帽式',
          speaker: 'banso',
expr: 'serious',
          text: '今日から、患者さんの前に立つ自覚が問われる。ゆうくん、何を誓う？',
          choices: [
            { text: '「分からないことを、分からないと言える看護師になります」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '……いい誓いだ。それが言える人間は、患者さんを守れる。' },
            { text: '隣のトーカちゃんの横顔に見とれてしまう', a: 4, b: -1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……ねえ、今こっち見てた？　集中、集中。でも、ありがと。' },
            { text: '緊張で手が震える。深呼吸して前を向く', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: '大丈夫。私も震えてる。一緒に、だよ。' }
          ]
        },
        {
          label: '1年生・3月｜春休み',
          speaker: 'toka',
expr: 'troubled',
          text: '1年、あっという間だったね。2年生は実習も本格的になるって。……不安？',
          choices: [
            { text: '「不安です。でも、トーカちゃんと一緒なら頑張れます！」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……うん。私も、ゆうくんと一緒なら。2年生も、よろしくね。' },
            { text: '春休みに解剖生理を復習する計画を立てる', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '休むことも計画に入れろよ。走り続けるには、緩める日も要る。' },
            { text: '「まずは全力で休みます！」と宣言する', a: 2, b: 2,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ふふ、それも大事。じゃあ休み明け、元気な顔見せてね。' }
          ]
        }
      ],

      /* ---------------- トーカちゃん主人公編 ---------------- */
      toka: [
        {
          label: '1年生・4月｜入学式',
          speaker: 'yu',
expr: 'troubled',
          text: 'は、はじめまして！　ゆうです！　全力で頑張ります！　……あ、プログラム落としちゃった！',
          choices: [
            { text: '拾って渡し、「よろしくね、ゆうくん」と笑う', a: 4, b: -1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'あ、ありがとうございます！　……トーカちゃん、優しいなあ。' },
            { text: '「看護師になりたい理由、聞かせて？」と尋ねる', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '人を助けたいからです！　理由はシンプルなんですけど、本気です！' },
            { text: '入学後の予定を手帳に整理して見せる', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'troubled', reply: '段取りの良さは武器になる。だが、抱え込みすぎるなよ。' }
          ]
        },
        {
          label: '1年生・6月｜バイタルサイン演習',
          speaker: 'yu',
expr: 'smile',
          text: 'トーカちゃん、血圧計の巻き方、もう一回教えて……？　空気が抜けちゃって。',
          choices: [
            { text: '手順を1つずつ、一緒に確認しながら教える', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '分かった！　順番にやればできるんだ。トーカちゃん、教えるの上手いね。' },
            { text: '「まず患者さんの様子を見てからね」と観察の視点を伝える', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '数値の前に人を見る。それを言葉にできるのは強いぞ。' },
            { text: '自分の練習を優先し、要点だけ伝える', a: -1, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'うん、ありがとう！　要点メモしたから、自分でやってみる！' }
          ]
        },
        {
          label: '1年生・7月｜前期試験',
          speaker: 'banso',
expr: 'serious',
          text: 'トーカ、みんなに頼られてるな。自分の勉強は進んでるか？',
          choices: [
            { text: '「……実は、少し追いついてなくて」と正直に言う', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '言えたな。弱さを見せるのも信頼だ。優先順位を一緒に整理しよう。' },
            { text: '「大丈夫です！」と笑顔で答える', a: 1, b: -2,
              replySpeaker: 'yu', replyExpr: 'troubled', reply: 'トーカちゃん、顔色少し疲れてない……？　無理しないでね。' },
            { text: 'ゆうくんと勉強会を開き、教え合いにする', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '教える側になると、自分の理解も深まるんだね！　ありがとう！' }
          ]
        },
        {
          label: '1年生・10月｜学園祭',
          speaker: 'yu',
expr: 'smile',
          text: '健康チェックブース、大盛況だね！　トーカちゃん、休憩取れてる？',
          choices: [
            { text: '「ありがとう、少し休むね」と素直に交代する', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'よし、ここは任せて！　……頼ってくれるの、嬉しいな。' },
            { text: '来場者の相談に、寄り添って耳を傾ける', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '聴く姿勢ができてる。答えを急がず、まず受け止める。それでいい。' },
            { text: '最後までブースを回し切り、片付けも引き受ける', a: 1, b: -1,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'トーカちゃん、頑張りすぎだよ……。片付けは半分こ、ね。' }
          ]
        },
        {
          label: '1年生・2月｜戴帽式',
          speaker: 'banso',
expr: 'serious',
          text: 'トーカ、今日の誓いを聞かせてくれ。どんな看護師になりたい？',
          choices: [
            { text: '「寄り添う看護を大切に。でも、自分も大切にします」', a: 0, b: 4,
              replySpeaker: 'banso', replyExpr: 'serious', reply: '……いい。自分を守れる人間が、患者さんも守れる。' },
            { text: '隣で緊張するゆうくんに、小さく「大丈夫」と声をかける', a: 4, b: -1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '……ありがとう。トーカちゃんの声で、落ち着いた。' },
            { text: '1年間のノートを思い出し、静かに前を向く', a: -1, b: 4,
              replySpeaker: 'yu', replyExpr: 'shy', reply: 'トーカちゃんの横顔、すごく凛々しいね。……見とれちゃった。' }
          ]
        },
        {
          label: '1年生・3月｜春休み',
          speaker: 'yu',
expr: 'troubled',
          text: '1年終わったね！　2年生の実習、不安もあるけど……トーカちゃんと一緒なら頑張れる気がする！',
          choices: [
            { text: '「私も。ゆうくんのまっすぐな所に、何度も救われたよ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'えっ……！　う、うん！　2年生も全力でいくから、よろしくね！' },
            { text: '春休みの復習計画と、休む日を両方手帳に入れる', a: -1, b: 4,
              replySpeaker: 'banso', replyExpr: 'smile', reply: '休む日まで計画に入れる。それが続けられる人間のやり方だ。' },
            { text: '「まずはゆっくり休もう」と笑う', a: 2, b: 2,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '賛成！　休み明け、元気なトーカちゃんに会えるの楽しみにしてる！' }
          ]
        }
      ],

      /* ---------------- ばんそうさん主人公編（見守り） ---------------- */
      banso: [
        {
          label: '1年生・4月｜入学式',
          speaker: 'yu',
expr: 'smile',
          text: 'ばんそうさん！　ゆうです！　全力で頑張ります！',
          choices: [
            { text: '「入口は一緒に見つけよう。考えろ。選べ。動け。」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'はいっ！　ついていきます！' },
            { text: '2人の自己紹介を、黙って最後まで聞く', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……先生、ちゃんと聞いてくれる人なんだ。安心しました。' },
            { text: '「まずは学校に慣れること。それが最初の課題だ」', a: -3, b: 4,
              replySpeaker: 'toka', replyExpr: 'troubled', reply: 'はい。焦らず、一歩ずつですね。' }
          ]
        },
        {
          label: '1年生・6月｜バイタルサイン演習',
          speaker: 'toka',
expr: 'smile',
          text: '先生、血圧の数値は正常なのに、患者役の顔色が悪くて……。どう考えればいいですか？',
          choices: [
            { text: '「いい違和感だ。数値と観察、両方を根拠に考えろ」', a: 4, b: 0,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'はい！　いつもとの違いを見るんですね。' },
            { text: '答えを言わず、「何が気になった？」と問い返す', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '自分で考えると、頭に残りますね……！' },
            { text: '手技の手順をその場で全部示してしまう', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ありがとうございます。……でも、次は自分で考えてみたいです。' }
          ]
        },
        {
          label: '1年生・7月｜前期試験',
          speaker: 'yu',
expr: 'smile',
          text: '先生、範囲が広すぎて、何から手をつければいいか分かりません……！',
          choices: [
            { text: '「分からない所を書き出せ。それが勉強の入口だ」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '書き出したら、意外と数が絞れました！　1つずつ潰します！' },
            { text: 'トーカちゃんの疲れた顔色に気づき、声をかける', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '……気づいてくれたんですね。少し、休みます。' },
            { text: '「気合いだ」とだけ言って背中を押す', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'は、はい！　……でも、具体的な方法も知りたいです！' }
          ]
        },
        {
          label: '1年生・10月｜学園祭',
          speaker: 'toka',
expr: 'smile',
          text: '健康チェックブース、来場者の方に喜んでもらえました！',
          choices: [
            { text: '2人の声かけの良さを、具体的に言葉にして伝える', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'やった！　見ててくれたんですね、先生！' },
            { text: 'あえて口を出さず、遠くから見守る', a: -3, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '自分たちで回せました。任せてもらえたのが嬉しかったです。' },
            { text: '休憩を取れていない学生に、交代を促す', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: 'ありがとうございます。休むのも仕事のうち、ですね。' }
          ]
        },
        {
          label: '1年生・2月｜戴帽式',
          speaker: 'yu',
expr: 'troubled',
          text: '先生……緊張して手が震えます。患者さんの前に立てるんでしょうか。',
          choices: [
            { text: '「震えるのは、真剣な証拠だ。分からないと言える勇気を持て」', a: 4, b: 0,
              replySpeaker: 'yu', replyExpr: 'serious', reply: '……はい！　分からない時は、必ず確認します！' },
            { text: '静かに頷き、2人の誓いを見守る', a: 0, b: 4,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '先生が見守ってくれてる。それだけで、背筋が伸びます。' },
            { text: '「考えろ。選べ。動け。……それで十分だ」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '考えて、選んで、動く。……よし、行ってきます！' }
          ]
        },
        {
          label: '1年生・3月｜春休み',
          speaker: 'toka',
expr: 'smile',
          text: '先生、1年間ありがとうございました。2年生もよろしくお願いします！',
          choices: [
            { text: '「よく頑張ったな。春休みは、しっかり休め」', a: 1, b: 1,
              replySpeaker: 'yu', replyExpr: 'smile', reply: 'はい！　休んで、2年生も全力でいきます！' },
            { text: '2人の成長を振り返り、次の課題を1つだけ渡す', a: 1, b: 1,
              replySpeaker: 'toka', replyExpr: 'smile', reply: '課題は1つだけ。……それなら、続けられそうです。' },
            { text: '何も言わず、去っていく2人の背中を見送る', a: -3, b: 4,
              replySpeaker: 'yu', replyExpr: 'smile', reply: '（先生、見送ってくれてる……。2年生も頑張ろう）' }
          ]
        }
      ]
    }
  };
})();
