// Source strings are kept in zh-HK. Japanese punchlines and the title art stay intact.
;(() => {
  'use strict'
  const languages = ['zh-HK', 'ja', 'en']
  const key = 'tool48:hiyuka12:lang'
  const hashLang = () => location.hash.match(/^#lang=(zh-HK|ja|en)$/)?.[1]
  function deviceLanguage() {
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
    for (const locale of preferred) {
      const code = String(locale).toLowerCase().split(/[-_]/)[0]
      if (code === 'zh' || code === 'yue') return 'zh-HK'
      if (code === 'ja' || code === 'en') return code
    }
    return 'en'
  }
  // Only a deliberate switch is stored. An automatic choice follows the browser on the next visit.
  let saved
  try {
    saved = localStorage.getItem(key)
  } catch {}
  let current = hashLang() || (languages.includes(saved) ? saved : deviceLanguage())
  document.documentElement.lang = current
  Object.defineProperty(window, 'lang', {
    configurable: true,
    get() { return current },
    set(value) {
      if (!languages.includes(value)) return
      current = document.documentElement.lang = value
      try { localStorage.setItem(key, value) } catch {}
    }
  })
  window.switchLanguage = () => {
    window.lang = languages[(languages.indexOf(current) + 1) % languages.length]
    let useHash = !!hashLang()
    try { useHash ||= localStorage.getItem(key) !== current } catch { useHash = true }
    if (useHash) location.hash = 'lang=' + current
    location.reload()
  }

  // Each row holds the source, Japanese and English, in that order.
  const labels = new Map(`遊戲|ゲーム|Games
工具一覽|ツール一覧|Tools
私隱及須知|プライバシー|Privacy & notes
聯絡我們|お問い合わせ|Contact
此非官方遊戲由粉絲 ゴメン先生(gomensensei) 製作，與 AKB48、DH 及主辦單位並無關聯。|ファンのゴメン先生(gomensensei)が制作した非公式ゲームです。AKB48・DH・主催者とは関係ありません。|An unofficial fan game by ゴメン先生(gomensensei). Independent of AKB48, DH and event organisers.
三輪挑戰 10 → 20 → 30 層|3ラウンドで10 → 20 → 30段|3 rounds of 10, 20 and 30
看最底層，按相同顏色。三輪各打飛 10、20、30 層。按錯整座塔就會倒下，重試時由本輪開始。|一番下の色を押して、10段、20段、30段と進もう。間違えたら塔が倒れるよ。そのラウンドから再挑戦！|Match the bottom colour to clear 10, 20, then 30 blocks. One wrong tap topples the stack. Retry from that round.
三輪完成！共 60 層|3ラウンド、計60段クリア！|All 60 blocks cleared!
按住畫圓，在金色範圍放手。用不同速度滑過四次，再依次選出「Speak nice speak」。|長押しで円を描き、金色で離そう。速さの違う「スイー」を4回決めたら、順に「Speak nice speak」を選ぼう。|Hold to draw. Release on gold at four different speeds, then pick “Speak nice speak” in order.
按住畫圓，留意四次不同的速度。|長押しで円を描こう。4回とも速さが違うよ。|Hold to draw. The speed changes every slide.
兩圈重合時按一下。第 40 跳起黃區會伸縮，第 50 跳起改為左右移動，第 60 跳起兩種變化同時出現。|輪が重なったら押そう。40回目から黄帯の幅が変わり、50回目からは左右に移動。60回目からは両方！|Tap when the rings meet. The gold zone changes width from jump 40, shifts sideways from 50 and does both from 60.
吃完 80 口沙律|サラダを80口で完食！|Finish 80 bites of salad
記住四輪鏡頭次序|4ラウンドのカメラ順を覚えよう|Copy four sequences
記住導播提示，斷訊後依序切換。四輪分別有 3、4、5、6 個鏡頭，提示愈來愈快。按錯會扣分。|指示を覚えて、中断したら順番通りに押そう。3、4、5、6カットと増えてどんどん加速。間違えると減点！|Watch and repeat after the cut. The four rounds have 3, 4, 5 and 6 cues, each round faster. Mistakes cost points.
看暱稱，選出陽香寫的下一句。選項保留影片的日文原句，每題 8 秒，答對過半即可過關。|あだ名に続く陽香の替え歌を、動画の字幕から選ぼう。1問8秒、半分を超えればクリア！|Match each nickname to Hiyuka’s original Japanese line from the video. You have 8 seconds each. Get more than half right.
選出接在暱稱後的日文原句。|あだ名の続きはどれ？|Pick the original Japanese line.
每次揭幕快慢不同。跟着兩下提示音，在第三拍心形到達白線時蓋印。五次中蓋中三次過關。|幕が上がる速さは毎回変わるよ。合図を2回聞いて、3拍目にハートが白線に重なったら押そう。5回中3回で成功！|The tempo changes each time. Listen for two cues, then stamp on beat three as the heart hits the white line. Hit 3 of 5.
跟着兩下提示音，心形到白線時蓋印。|合図を2回聞いて、白線でスタンプ！|Hear two cues. Stamp on the white line.
首次遊玩會跟隨瀏覽器的語言偏好。每關開始及重試時，請等到「GO!」才按鍵。|初回はブラウザの言語設定に合わせて表示します。スタートも再挑戦も「GO!」の合図で操作開始！|The game follows your browser’s language preferences on your first visit. Wait for GO! at the start of each stage and retry.
對準白圈，試按亮起的鍵。16 拍中踏中 12 拍即可過關。|白い輪で光るボタンを押してみよう！本番は16拍中12拍でクリア。|Try the lit button at the white ring. Hit 12 of 16 beats to win the race.
二人三足可在起跑前試按橙藍兩鍵。「意思の大木」加闊了雙色按鈕，方便左右拇指交替連按。|二人三脚はスタート前にオレンジと青のボタンで練習できます。「意思の大木」のボタンも両手の親指で交互に連打しやすいように広げました。|Try the orange and blue buttons before the three-legged race. The Big Tree now has a wider button so you can tap with both thumbs.
標記進入白圈時，按相同顏色的鍵。留意休拍和連拍，16 拍中踏中 12 拍即可衝線。|白い輪で同じ色のボタンを押そう。休みや連打に注意！16拍中12拍でゴール。|Match the colour at the white ring. Watch for rests and quick pairs. Hit 12 of 16 beats.
羚海說話忽快忽慢，指針有時還會彈回。等指針進入黃區才吐槽。五次中命中三次過關。對白為遊戲原創。|羚海の話す速さは毎回違うよ。針が戻るフェイントに注意！黄色に入ったらツッコミ。5回中3回で成功。セリフはゲーム用の創作です。|Remi changes pace and the needle sometimes springs back. Wait for yellow to fire off a retort. Hit 3 of 5. Dialogue written for this game.
提防假動作，進入黃區才出手。|フェイントに注意！黄色でツッコミ。|Watch for feints. Tap in yellow.
連打讓大樹長高！|連打で大木を育てよう！|Tap to grow the tree!
60 秒內連按橙藍按鈕、空白鍵或遊戲畫面。停手就停止生長。150 下過關，平均每秒 8 下，按滿 480 下就能抵達太陽！|ボタン、画面、スペースキーのどれかを60秒間連打！押した分だけ木が伸びるよ。150回でクリア、毎秒8回のペースで480回押すと太陽へ！|Tap the button, the scene or Space for 60 seconds. The tree stops when you stop. Clear at 150 taps. Average 8 taps per second to reach the sun at 480!
150 下過關，480 下見太陽！|150回でクリア、480回で太陽へ！|150 taps to clear, 480 to reach the sun!
橙藍連打|オレンジと青のボタンを連打|Tap the orange-and-blue button
已達標！|クリア達成！|Goal met!
星空盛放！|星空で満開！|Star bloom!
太陽滿開！|太陽で満開！|Solar bloom!
滿分！|満点！|Max score!
新增三輪積木、四次滑圓和變化跳繩。劇場鏡頭逐輪加速，成員題改用日文原句。太空旅程新增十個星球。150 下過關，480 下才會見到太陽！進度只儲存在此瀏覽器。|積み木は3ラウンド、スイーは4回。大縄の判定と劇場のテンポも変化！あるあるは原文で出題。新たに10個の星が登場。150回でクリア、480回で太陽へ！進行状況はこのブラウザのみに保存されます。|Three tower rounds, four slides, moving jump targets and a faster theatre tour. Match the original Japanese lines. Explore ten new planets. Clear with 150 taps or reach the sun with 480! Progress stays in this browser.
返回首頁|タイトルへ|Home
回首頁|タイトルへ|Home
首頁|ホーム|Home
音效|サウンド|Sound
開啟音效|音を出す|Unmute
靜音|消音|Mute
遊戲說明|遊び方|How to play
暫停|一時停止|Pause
遊戲畫面|ゲーム画面|Game screen
坂川陽香・打招呼|坂川陽香にあいさつ|Say hi to Hiyuka
徳永羚海・打招呼|徳永羚海にあいさつ|Say hi to Remi
開始挑戰|挑戦する|Start
自由選關|ステージ選択|Pick a stage
選關|ステージ選択|Stages
自由練習|フリー練習|Practice
單獨練習任一關，不會影響闖關進度。|どのステージでも練習できます。挑戦中の記録はそのままです。|Practice any stage without changing your run.
練習|練習|Practice
準備就緒|準備OK|Ready
開始遊戲|スタート|Play
開始！|スタート！|Go!
挑戰中|挑戦中|Play
過關！|クリア！|Clear!
再接再厲|もう一度|Try again
再試一次|再挑戦|Try again
再玩一次|もう一度|Retry
返首頁|ホーム|Home
下一關|次へ|Next
查看總成績|成績発表|Results
全關制霸|全クリア|All clear
十二關完成|全12ステージ制覇|All 12 clear
全關完成|全クリア|All clear
特別篇|特別編|Final
再挑戰十二關|もう一周|Play again
再挑戰|再挑戦|Retry
遊戲暫停|一時停止|Paused
減少畫面震動及粒子|画面の揺れとエフェクトを減らす|Reduce shake and effects
繼續遊戲|再開|Resume
重新挑戰本關|最初からやり直す|Restart stage
返回選關|ステージ選択へ|Stages
關閉|閉じる|Close
背景音樂|BGM|Music
播放背景音樂|BGMを再生|Play music
關閉背景音樂|BGMをオフ|Mute music
開啟背景音樂|BGMをオン|Play music
音樂|音楽|Music
音量|音量|Volume
語言|言語|Language
按畫面按鈕或鍵盤 A、S、D 操作。兩鍵關卡用 A、D，單鍵關卡可按空白鍵或遊戲畫面。按 Esc 暫停。|画面のボタンか A・S・D キーで操作。ボタンが2つなら A・D、1つならスペースキーか画面タップでも遊べます。Esc で一時停止。|Tap the buttons or press A, S and D. For two buttons, use A and D. For one, press Space or tap the game screen. Press Esc to pause.
陽香原聲與節目片段|陽香の声と番組の映像|Voice and video
福井自介|自己紹介|Intro
武道館 MC 原帖|武道館MCの投稿|Budokan post
あるある 影片|あるある動画|Member video
臉部蓋印 09:43|顔スタンプ 09:43|Face stamp 09:43
第 12 集吐槽 07:47|第12回のツッコミ 07:47|Episode 12 retort 07:47
自訂語音及答題片段|音声・回答映像の追加|Custom clips
正在檢查檔案…|ファイルを確認中…|Checking files…
已移除遊戲內的副本，原檔不受影響。|ゲーム内のコピーを削除しました。元のファイルは残っています。|Game copy removed. The original file is unchanged.
移除失敗，請稍後再試。|削除できませんでした。後でもう一度お試しください。|Could not remove this file. Please try again later.
檔案只儲存在此瀏覽器，不會上傳。|ファイルはこのブラウザにのみ保存し、アップロードしません。|Files stay in this browser and are never uploaded.
檔案不會上傳，重新載入頁面後須再次匯入。|アップロードしません。再読み込みのたびに追加してください。|Files stay on this device. Add them again after reloading.
移除|削除|Remove
請先剪好片段，每段最多播放 7 秒。可同時選取多個 MP3、WAV、MP4 或 WebM 檔案。同名片段會被取代。|7秒以内のクリップを用意してください。MP3、WAV、MP4、WebMを複数選べます。同名のクリップは上書きされます。|Trim clips first. Each plays for up to 7 seconds. Select one or more MP3, WAV, MP4 or WebM files. Matching names replace previous clips.
答對後播放的片段請以題目暱稱命名，例如「れみたん.mp4」。「さん」可以省略。|正解時のクリップは「れみたん.mp4」のようにニックネームで保存してください。「さん」は省略できます。|Name each answer clip after the nickname, e.g. れみたん.mp4. You can omit さん.
選取本機片段|端末からクリップを選ぶ|Choose local clips
時間到了|時間切れ|Time’s up
時間到了！|時間切れ！|Time’s up!
下次再試！|次こそ！|Try again!
再試一次！|もう一回！|Try again!
太早了！|早すぎる！|Too soon!
太遲了！|遅すぎる！|Too late!
差一點！|惜しい！|So close!
慢了！|遅い！|Too late!
稍等！|まだ！|Wait!
早了一點！|ちょっと早い！|Too soon!
慢了一點！|ちょっと遅い！|Too late!
かに、恐竜、ひゆか|かに、恐竜、ひゆか|Crab, Dino, Hiyuka
福井三寶|福井の3つの宝|Fukui Trio
かに|かに|Crab
恐竜|恐竜|Dino
只看最底層，一次按一個顏色。|一番下の色を1つずつ押そう。|Match the bottom block.
倒下了！|崩れた！|Crash!
看清最底層再出手|一番下の色を見よう|Check the bottom block
從這裏開始|ここから|Start here
一般常識テスト|一般常識テスト|Class quiz
常識測驗|常識テスト|Class quiz
重現陽香的兩個答案|陽香の珍回答を2つ再現|Copy both answers
畫圓 → 放手|円を描いて離す|Hold → release
畫出一個圓|円を描こう|Draw a circle
再看一次！|もう一度見て！|Look again!
第 1 題　円すい|第1問　円すい|Q1 · Cone
按住蓄力|長押しでためる|Hold to charge
放手！|離して！|Release!
過頭了！|行き過ぎ！|Too much!
還差一點！|もう少し！|Too short!
太遠了！|遠すぎる！|Too far!
第 2 題|第2問|Q2
SNS 是甚麼的縮寫？|SNSは何の略？|What’s SNS?
重現陽香的答案，依次按「Speak nice speak」。|陽香と同じ「Speak nice speak」の順に押そう。|Copy Hiyuka. Pick “Speak nice speak” in order.
下課鐘響了！|チャイムが鳴った！|Class dismissed!
問 1|問 1|Q1
問 2|問 2|Q2
SNS は何の略？|SNS は何の略？|What’s SNS short for?
円すいを書きなさい|円すいを書きなさい|Draw a cone
えんすい　→　円＋スイー|えんすい　→　円＋スイー|Ensui → circle + swoosh
蓄力中…|ためて…|Charge…
11人の大縄跳び|11人の大縄跳び|Team jump rope
跳大繩|大縄跳び|Jump rope
11 人一起跳 80 下|11人で80回跳ぼう|80 team jumps
11 人一起跳 8 下|11人で8回跳ぼう|8 team jumps
跳！|跳ぶ！|Jump!
主持登場！|司会登場！|MCs arrive!
兩位主持出現了！|司会の2人だ！|The MCs are here!
點一下閃閃發光的主持。|光っている司会の2人をタップ！|Tap the glowing hosts.
點主持！|司会をタップ！|Tap us!
拜託了！|お願い！|Please!
11 人，準備！|11人、準備はいい？|All 11 ready?
一起按下金色按鈕。|金色のボタンを押そう。|Tap the gold button.
新メンバー 11人|新メンバー 11人|11 new members
最終試験　大縄跳び|最終試験　大縄跳び|Final test · Jump rope
11 人一起跳！|11人で跳ぼう！|Jump together!
預備…|用意…|Ready…
橙圈與白圈重合時按一下|輪が重なったら押そう|Tap when the rings meet
橙圈與白圈重合時按一下。|輪が重なったら押そう。|Tap when the rings meet.
橙圈縮至與白圈重合時按一下。|輪が重なったら押そう。|Tap when the rings meet.
大成功！|大成功！|You did it!
せーの…！|せーの…！|All together!
もう一度…|もう一度…|One more try…
11 人一起|11人一緒に|All 11
向兩位主持拜託一下…|司会の2人にお願いしよう…|Ask the hosts for a break…
かがやき GO！|かがやき GO！|Kagayaki GO!
新幹線|新幹線|Train
單車|自転車|Bike
加速|加速|Speed up
滑行|惰行|Coast
煞車|ブレーキ|Brake
準時停在月台|定刻に停まろう|Stop on time
按住紅鍵加速，放開滑行，按住藍鍵煞車。讓預計停車點落在綠區，誤差須在 9 m 及 3.5 秒內。|赤で加速、離して惰行、青でブレーキ。星を緑に合わせて誤差9m、3.5秒以内で停まろう。|Hold red to speed up. Release to coast. Hold blue to brake. Aim for green, within 9 m and 3.5 s.
按住加速或煞車，讓黃星停在綠區。|加速とブレーキで星を緑に。|Brake when the star reaches green.
駛過月台了|通り過ぎた！|Overshot the stop!
未能準時停車|間に合わなかった|Missed the deadline
按住紅鍵出發|赤を長押しして出発|Hold red to start
按紅鍵加速|赤で加速|Red to speed up
輕按煞車減速|軽くブレーキ|Tap the brake
放開按鈕滑行|ボタンを離して惰行|Let go to coast
按住煞車直到停車|停まるまでブレーキ|Keep braking until you stop
立即煞車！|今だ、ブレーキ！|Brake now!
準時到站！|定刻到着！|On time!
福井|福井|Fukui
越前たけふ|越前たけふ|Echizen Takefu
敦賀|敦賀|Tsuruga
芦原温泉|芦原温泉|Awara Onsen
サラダ坂川|サラダ坂川|Salad Feast
大口吃！|食べる！|Bite!
連按「大口吃」或空白鍵，吃掉整座沙律山。雞胸、番茄、生菜，愈快吃完分數愈高！|ボタンかスペースを連打！チキン、トマト、レタスをパクパク食べよう。速いほど高得点！|Tap Bite or Space as fast as you can. Race through chicken, tomatoes and lettuce. Finish faster for more points!
連按按鈕，愈快吃完分數愈高！|ボタンを連打！速いほど高得点！|Tap fast for more points!
完食！|完食！|All gone!
サラダ！|サラダ！|Salad!
相片牆|壁写真|Photos
儲物櫃|ロッカー|Lockers
座椅試蛋|卵の実験|Egg test
新劇場介紹|新劇場リポート|Theatre tour
新劇場直播|劇場中継|Theatre
記住提示，等斷訊後再按。|順番を覚えて、映像が切れたら押そう。|Watch first. Tap after the cut.
切錯鏡頭！|違うカメラ！|Wrong shot!
直播大成功！|中継大成功！|Great broadcast!
直播時間到了|放送時間終了|Off the air
斷訊！輪到你|中断！出番だよ|Your turn!
AKB あるある|AKB あるある|AKB あるある
成員あるある|あるある|Member quiz
暱稱配對大會|ニックネームで当てよう|Match the nickname
武道館  •  MC|武道館  •  MC|Budokan MC
坂川陽香的蟹鉗大挑戰|坂川陽香のカニチャレンジ|Crab pose
蟹鉗大挑戰|カニチャレンジ|Crab pose
快門|シャッター|Snap!
拍中兩次雙 V|ダブルピースを2回撮ろう|Snap 2 double Vs
等雙手手指完全張開才按快門，每次只可拍一張。三張中有兩張成功，即可挑戰恐龍張嘴加賽。|両手のピースが開いたら1回撮ろう。3枚中2枚成功すると恐竜のボーナス！|Snap once when both Vs open wide. Get 2 of 3 to unlock a dinosaur bonus!
手指打開，按一次快門。|指が開いたら1回撮ろう。|Snap when both Vs open.
恐龍加賽|恐竜ボーナス|Dino bonus
拍到了！|撮れた！|Got it!
下次等手指張開|指が開くまで待とう|Wait for both Vs
恐竜タイム！|恐竜タイム！|Dino time!
だ〜いちゅき|だ〜いちゅき|Face stamp
蓋印！|スタンプ！|Stamp!
蓋中 3 個心形印章|ハートを3回押そう|Stamp 3 hearts
今！|今！|Now!
れみひゅー 二人三足|れみひゅー 二人三脚|Three-legged race
二人三足|二人三脚|Team race
外腳|外側|Outer
綁腳|内側|Tied
合拍跑出 12 步|リズムに乗って12歩|Hit 12 beats
看白圈，跟着橙藍標記按鍵。|白い輪でオレンジと青を押し分けよう。|Match the colour in the white ring.
另一隻腳！|逆の足！|Other foot!
一起衝線！|一緒にゴール！|Across the line!
綁|内|T
外|外|O
跟着拍子|リズムに乗って|Find the beat
蟹鉗要多少隻腳？|カニの足は何本？|How many legs on a crab?
當然是 48 隻！|もちろん48本！|48, of course!
福井的恐龍…|福井の恐竜はね…|Dinosaurs in Fukui…
也有握手券！|握手券も持ってる！|…have handshake tickets!
兩人三足的下一步…|二人三脚の次は…|Two people, three legs…
是三人兩足！|三人二脚！|…then three people, two legs!
我的沙律…|私のサラダ…|My salad is…
只有漢堡包！|ハンバーガーだけ！|…just burgers!
今天的電台嘉賓…|今日のゲストは…|Today’s special guest…
是收音機！|ラジオです！|…a radio!
AKB48れみひゅーレディオ!!|れみひゅーレディオ!!|RemiHyu Radio
電台吐槽|ラジオ|Radio
吐槽！|ツッコミ！|Retort!
把握 3 次吐槽時機|ツッコミを3回決めよう|Land 3 comebacks
還未說完！|まだ話してるよ！|Still talking!
意思の大木|意思の大木|The Big Tree
陽光|日差し|Sun
肥料|肥料|Feed
澆水|水やり|Water
紅色|赤|Red
綠色|緑|Green
藍色|青|Blue
紅鍵|赤ボタン|Red
綠鍵|緑ボタン|Green
藍鍵|青ボタン|Blue
紅|赤|Red
綠|緑|Green
藍|青|Blue
満開！|満開！|In bloom!
もう少し！|もう少し！|So close!
坂柳陽香の部屋|坂柳陽香の部屋|Hiyuka’s Room
20歳 ＆ お披露目7周年|20歳 ＆ お披露目7周年|20 years old · 7 years on stage
ひゆか、おめでとう！|ひゆか、おめでとう！|Congrats, Hiyuka!
2019.12.28　陽香以 Team 8 福井縣代表身分首次登台。說到福井，你會想起甚麼？|2019.12.28　チーム8の福井県代表として初舞台に立った陽香。福井といえば？|2019.12.28　Hiyuka debuted as Team 8’s Fukui rep. What comes to mind when you hear Fukui?
「円」畫成一個圓，再讓它「スイー」滑過去。SNS 的答案則是 Speak nice speak！|「円」を描いて「スイー」と滑らせたら円すい。SNSはもちろん Speak nice speak！|Her take on ensui (cone)? Draw an en (circle) and slide it, suii! SNS? Speak nice speak!
十一位新成員的大繩挑戰。八十次的目標，原來還可以跟主持人商量。|新メンバー11人で大縄跳びに挑戦。目標の80回、実は司会の2人に交渉できるとか…|Eleven rookies, one rope and 80 jumps. Maybe the hosts will cut them a deal…
戴上藍白車頭帽，綁起雙馬尾。福井放送的「かがやきちゃん」出發！|青と白の新幹線の帽子にツインテール。福井放送の「かがやきちゃん」、出発進行！|Twin tails and a blue and white train cap. Fukui Broadcasting’s Kagayaki-chan is ready to roll!
從福井到東京，手上總有一盒沙律。「サラダ坂川」這個暱稱就是這樣來的。|福井から東京へ、いつも片手にサラダ。ついたあだ名は「サラダ坂川」！|She always brought a salad on the trip from Fukui to Tokyo. That’s how she became “Salad Sakagawa”!
陽香拿起咪高峰，獨自介紹新劇場。從相片牆到座椅，全場都是她的舞台。|マイク片手に新劇場を一人で案内する陽香。壁写から客席まで、どこでも彼女のステージ！|Mic in hand, Hiyuka gives a solo tour of the new theatre. Even the seats are part of the show!
2025.12.04　日本武道館。陽香把平日留意到的成員小習慣，變成全場一起笑的 MC。|2025.12.04　日本武道館。陽香が見つけたメンバーの小さな癖が、MCで会場中の笑いに！|2025.12.04　Hiyuka had the whole Budokan laughing at the little habits she’d noticed in her bandmates.
「ひゆか」加上「かに」，就是「ひゆかに」！這次只用三張相紙，還有機會遇到恐龍。|「ひゆか」と「かに」で「ひゆかに」！フィルムは3枚だけ。恐竜にも会えるかも？|Hiyuka + kani (crab) = Hiyukani! You’ve got three shots and a chance to see a dinosaur.
《全力エンタメ学園》的臉部印章挑戰。這個表情，值得再蓋一次！|『全力エンタメ学園』の顔スタンプに挑戦。あの表情、もう一度見たい！|Remember the face stamp on Zenryoku Entame Gakuen? That expression deserves another stamp!
陽香穿深藍，羚海穿亮藍。這次讓水上競技的造型走進運動會，兩人一起衝線。|紺の陽香と水色の羚海。水上アスレチックのジャージで今度は運動会。2人でゴール！|Hiyuka in navy, Remi in bright blue. They’ve taken their water course outfits to the track for sports day!
兩人的冠名節目《AKB48れみひゅーレディオ!!》。在這間錄音室，接話的時機由你決定。|2人の冠番組『AKB48れみひゅーレディオ!!』。今夜のツッコミのタイミングはあなた次第！|It’s their own show, AKB48 RemiHyu Radio!! Tonight you decide when Hiyuka gets a word in.
2025.08.13　《意思の大木》發行。陽香與羚海同站雙中心，一起為七年的回憶開花。|2025.08.13　『意思の大木』発売。ダブルセンターの陽香と羚海が7年分の思い出を咲かせます。|2025.08.13　Hiyuka and Remi shared center stage on “Ishi no Taiboku”. Let seven years of memories bloom!
十二番勝負！|十二番勝負！|12 Challenges!
依次挑戰十二關，失手可以重試。每關最高 1,000 分，總分上限 12,000 分。自由選關只更新單關紀錄。|全12ステージ。失敗しても再挑戦できます。各1,000点、合計12,000点満点。フリープレイで更新されるのは各ステージの記録だけです。|Play all 12 stages in order. Retry as often as you like. Score up to 1,000 per stage, 12,000 in total. Free play only updates individual records.
「あるある」取自陽香錄音前的熱身。答對後會顯示成員插圖，並播放該句原聲。第十一關使用陽香在《全力エンタメ学園》第 12 集的吐槽原聲。第九關蓋印使用第 32 集的「だ〜いちゅき」原聲。|「あるある」は陽香の収録前のウォーミングアップから。正解するとイラストとそのメンバーの音声が流れます。第11戦のツッコミは『全力エンタメ学園』第12回の陽香の声です。第9戦の「だ〜いちゅき」は第32回の陽香の声です。|“Aru aru” comes from Hiyuka’s warm-up. Correct answers reveal an illustration and play the matching audio. Stage 11 features Hiyuka’s retort from episode 12 of Zenryoku Entame Gakuen. The face stamp plays Hiyuka’s line from episode 32.
自訂語音及答題片段（選用）|音声・映像の追加（任意）|Custom clips (optional)
坂柳陽香|坂柳陽香|Hiyuka Sakayanagi`.split(/\r?\n/).map(line => {
    const row = line.split('|')
    return [row[0], row]
  }))

  const templates = [
    [/^還差 (\d+) 下$/, 'あと $1 回', '$1 to go'],
    [/^連打 (\d+) 下$/, '$1 回連打', '$1 taps'],
    [/^繼續第 (\d+) 關 ›$/, '第$1戦から ›', 'Resume $1 ›'],
    [/^最高總分 (.+) pt$/, '最高得点 $1 pt', 'Best $1 pt'],
    [/^第 (\d+) 關$/, '第$1戦', 'Stage $1'],
    [/^練習 (\d+)$/, '練習 $1', 'P $1'],
    [/^本關 (.+) pt\s*・\s*最佳 (.+) pt$/, '今回 $1 pt ・ 最高 $2 pt', 'Score $1 pt · Best $2 pt'],
    [/^本關 (.+) pt\s*・\s*累計 (.+) pt$/, '今回 $1 pt ・ 合計 $2 pt', 'Score $1 pt · Total $2 pt'],
    [/^時限 ([\d.]+) s$/, '残り $1 s', '$1 s left'],
    [/^遊戲日記 · (.+)$/, '更新日記 · $1', 'Game diary · $1'],
    [/^(.+)（靜音）$/, (_, label) => L(label) + '（消音中）', (_, label) => L(label) + ' (muted)'],
    [/^自訂語音及答題片段（(\d+)）$/, '音声・映像の追加（$1）', 'Custom clips ($1)'],
    [/^無法播放「(.+)」，請檢查檔案及瀏覽器支援的格式。$/, '「$1」を再生できません。ファイルとブラウザの対応形式を確認してください。', 'Can’t play “$1”. Check the file and your browser’s supported formats.'],
    [/^已匯入 (\d+) 個檔案。未能匯入「(.+)」，請檢查格式及可用空間。$/, '$1件追加しました。「$2」は追加できません。形式と空き容量を確認してください。', 'Imported $1. Couldn’t import “$2”. Check format and free space.'],
    [/^已匯入 (\d+) 個檔案。$/, '$1件追加しました。', 'Imported $1.'],
    [/^移除 (.+)$/, '$1 を削除', 'Remove $1'],
    [/^(\d+ \/ \d+) 層$/, '$1 段', '$1 blocks'],
    [/^第 (\d+) 次失敗$/, '$1回目の失敗', 'Miss $1'],
    [/^挑戰\s+(\d+) 回$/, '挑戦 $1回', 'Goal $1'],
    [/^救濟\s+(\d+) 回$/, '救済 $1回', 'Easy $1'],
    [/^(\d+ \/ \d+) [下回]$/, '$1 回', '$1 jumps'],
    [/^早了一點！\s+(\d+ \/ \d+) 下$/, '早い！ $1 回', 'Early! $1'],
    [/^慢了一點！\s+(\d+ \/ \d+) 下$/, '遅い！ $1 回', 'Late! $1'],
    [/^11 人成功跳過 (\d+) 下！$/, '11人で$1回達成！', 'All 11 cleared $1 jumps!'],
    [/^到站前 ([\d.]+) s$/, '到着まで $1 s', 'Due in $1 s'],
    [/^逾時 ([\d.]+) s$/, '遅れ $1 s', '$1 s late'],
    [/^早到 ([\d.]+) s ・ 相差 ([\d.]+) m$/, '$1秒早着・誤差 $2 m', '$1 s early · $2 m off'],
    [/^遲到 ([\d.]+) s ・ 相差 ([\d.]+) m$/, '$1秒遅れ・誤差 $2 m', '$1 s late · $2 m off'],
    [/^(福井|越前たけふ|芦原温泉)\s*→\s*(福井|敦賀|越前たけふ)$/, '$1 → $2', (_, from, to) => L(from) + ' → ' + L(to)],
    [/^尚餘 ([-\d.]+) m$/, '残り $1 m', '$1 m left'],
    [/^★ 立即煞車將相差 ([\d.]+) m$/, '★ 今止めると $1 m 手前', '★ Brake now → $1 m short'],
    [/^★ 立即煞車將超出 ([\d.]+) m$/, '★ 今止めると $1 m 通過', '★ Brake now → $1 m over'],
    [/^剩下 (\d+) 份$/, 'あと $1 食', '$1 left'],
    [/^還有 (\d+) 份！$/, 'あと $1 食！', '$1 left!'],
    [/^(\d+) 份$/, '$1 食', '$1 left'],
    [/^已切換 (\d+ \/ \d+)$/, '切替 $1', 'Shots $1'],
    [/^導播提示\s+(\d+ \/ \d+)$/, '指示 $1', 'Cue $1'],
    [/^第 (\d+ \/ \d+) 題$/, '第 $1 問', 'Q $1'],
    [/^答中 (\d+ \/ \d+) 題$/, '$1 問正解', '$1 correct'],
    [/^第 (\d+ \/ \d+) 張$/, '$1 枚目', 'Photo $1'],
    [/^蓋中 (\d+ \/ \d+)( 次)?$/, '成功 $1', 'Hits $1'],
    [/^(\d+ \/ \d+) 步$/, '$1 歩', '$1 steps'],
    [/^還差 (\d+) 步$/, 'あと $1 歩', '$1 to go'],
    [/^(\d+ \/ \d+) 次吐槽$/, 'ツッコミ $1', 'Hits $1'],
    [/^成功吐槽 (\d+) 次$/, 'ツッコミ $1回成功', '$1 of 5 on time!'],
    [/^([\d.]+ m)\s*・\s*(\d+) 組(?:三色)?( ✓)?$/, '$1 ・ $2組$3', '$1 · $2 sets$3'],
    [/^陽 (\d+)$/, '光 $1', 'Sun $1'],
    [/^肥 (\d+)$/, '肥 $1', 'Feed $1'],
    [/^水 (\d+)$/, '水 $1', 'H₂O $1'],
    [/^(.+) (\d+) pt$/, (_, title, score) => L(title) + ' ' + score + ' pt', (_, title, score) => L(title) + ' ' + score + ' pt']
  ]
  function L(raw) {
    if (current === 'zh-HK' || typeof raw !== 'string' || !/[ぁ-ヿ㐀-鿿]/.test(raw)) return raw
    const text = raw.trim()
    const column = current === 'ja' ? 1 : 2
    const match = labels.get(text)
    if (match) return raw.replace(text, () => match[column])
    for (const row of templates) {
      if (row[0].test(text)) return raw.replace(text, () => text.replace(row[0], row[column]))
    }
    return raw
  }
  window.L = L

  // Localize only text and accessibility labels. Keep event handlers and keyboard hints.
  const attributes = ['aria-label', 'title', 'placeholder']
  const skip = 'script,style,svg,kbd,textarea,h1[lang=ja],#pads.quiz span,#stampTake,#language'
  function localize(node = document.body) {
    if (!node || current === 'zh-HK') return
    if (node.nodeType === 3) {
      if (!node.parentElement || node.parentElement.closest(skip) || node.parentElement.matches('[data-files] > div')) return
      const value = L(node.data)
      if (value !== node.data) node.data = value
      return
    }
    if (node.nodeType === 1) {
      if (node.matches(skip)) return
      for (const key of attributes) {
        const value = node.getAttribute(key)
        const translated = L(value)
        if (translated !== value) node.setAttribute(key, translated)
      }
    }
    for (const child of node.childNodes) localize(child)
  }
  window.localize = localize
  function install() {
    const button = document.getElementById('language')
    if (button) {
      const i = languages.indexOf(current)
      button.textContent = ['繁', '日', 'EN'][i]
      button.title = ['語言 · 日本語 / English', '言語 · English / 中文', 'Language · 中文 / 日本語'][i]
      button.setAttribute('aria-label', button.title)
      if (!button.onclick) button.onclick = window.switchLanguage
    }
    if (current === 'zh-HK') return
    localize(document.body)
    new MutationObserver(changes => {
      for (const change of changes) {
        if (change.type === 'childList') {
          for (const added of change.addedNodes) localize(added)
        } else localize(change.target)
      }
    }).observe(document.body, {
      subtree: true, childList: true, characterData: true, attributeFilter: attributes
    })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once: true})
  else install()
})()
