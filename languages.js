// Each part has a short label, title, highlight and explanation.
// Each exercise has a title and instructions.
const translations = {
  "zh": {
    "language": "语言",
    "structure": "产品结构",
    "assembly": "组装方式",
    "heart": "心跳",
    "top": "回到顶部",
    "hero": "能够感知你心跳的小耳夹",
    "subtitle": "实时感知你的心跳与 HRV，温柔读懂身体的节奏。",
    "explore": "看看我的心跳",
    "portrait": "耳垂上戴着白色绒毛小熊耳夹",
    "inside": "小熊里面有什么？",
    "hint": "轻点加号，看看每个零件的用途。",
    "diagram": "长款小熊耳夹的外观、夹盘内侧、底面和内部剖面",
    "book": "从一本书开始",
    "pages": "一页一页，把它组装起来。",
    "step1": "翻开书，找到带螺旋夹盘和感应窗的耳夹。",
    "step2": "依次取下蓝牙主板和充电电池，装进小熊。",
    "step3": "对准底部的 USB-C 开口，合好外壳，戴在耳边。",
    "app": "在 App 里，了解自己",
    "pause": "留一点时间，听听自己的感受。",
    "insights": "给自己的「读心术」",
    "question": "今天压力有点大，还是有点累？",
    "mood": "给心情挑个颜色",
    "moodBody": "选个贴切的词，记下感受有多强。也可以记一笔，今天运动了吗？工作压力大吗？",
    "rhythm": "听听心跳的节奏",
    "rhythmBody": "连接传感器，看看脉搏。把估算的心率变异性（HRV）和自己静坐时的记录比一比。",
    "week": "回看这一周",
    "weekBody": "工作压力大的那几天，夜里的 HRV 有什么不同？哪些事耗电，哪些事让你充满电？",
    "note": "压力和疲劳，要听你自己的感受。这些记录只供自我观察，不能用于医疗诊断。",
    "live": "实时心率变异性（HRV）",
    "connect": "连接设备",
    "disconnect": "断开连接",
    "demo": "体验示例数据",
    "stop": "停止体验",
    "pulse": "脉搏",
    "bpm": "次/分",
    "ms": "毫秒",
    "baseline": "保存静坐基线",
    "save": "保存本次记录",
    "records": "本地记录",
    "clear": "清空记录",
    "privacy": "数据只保存在这台设备的浏览器里，只供自我观察，不能用于医疗诊断。",
    "practice": "一起歇一会儿",
    "choose": "挑一个练习，按自己的节奏来。",
    "sample": "示例数据",
    "device": "设备数据",
    "interval": "近期脉搏间期 · 最近一次有效间期",
    "base": "静坐基线",
    "close": "接近基线",
    "higher": "高于基线",
    "lower": "低于基线",
    "sit": "安静坐一会儿，再保存静坐基线，方便以后比较。",
    "unsupported": "这个浏览器不能连接蓝牙。请用 Chrome 或 Edge 打开，或先体验示例数据。",
    "ready": "连接耳夹，或先体验示例数据。",
    "select": "请选择你的 MOND 耳夹。",
    "connecting": "正在连接设备…",
    "lost": "设备已断开，可以重新连接。",
    "invalid": "设备数据格式不符，请连接 MOND 耳夹。",
    "cancelled": "已取消选择，可以随时再试。",
    "failed": "未能连接，请检查蓝牙和设备后重试。",
    "stale": "暂时没有新信号，请检查设备。",
    "collecting": "正在收集，至少需要 1 分钟。",
    "updating": "实时更新中",
    "empty": "还没有保存的记录。",
    "baseSaved": "已保存静坐基线",
    "saved": "本次记录已保存在浏览器里。",
    "confirm": "清空所有本地记录？静坐基线会保留。",
    "cleared": "本地记录已清空。",
    "writeError": "无法保存更改，请检查浏览器的存储权限和空间。",
    "readError": "暂时无法读取本地记录，仍可实时查看。",
    "parts": [
      [
        "外观",
        "完整外观 · 长款垂坠",
        "轻轻垂在耳边",
        "纤细的吊杆连接耳夹和毛茸茸的长款小熊。"
      ],
      [
        "螺旋夹盘",
        "后侧螺旋夹盘",
        "贴合耳垂后侧",
        "香槟金色的螺旋夹盘与前方圆盘一起夹住耳垂。"
      ],
      [
        "感应窗",
        "贴肤感应窗",
        "用光感知脉搏",
        "圆盘内侧的深色小窗贴着皮肤，光学传感器（PPG）从这里读取脉搏信号。"
      ],
      [
        "底视图",
        "底视图 · 底部 USB-C 充电口",
        "接口藏在底面",
        "从下方看，小熊底部中央的椭圆形开口就是充电口。"
      ],
      [
        "蓝牙主板",
        "蓝牙主板",
        "把脉搏数据传到 App",
        "小熊上半部的绿色主板通过蓝牙将感应窗采集的数据传给连接的设备。"
      ],
      [
        "电池",
        "充电电池",
        "为耳夹供电",
        "主板下方的小电池为传感器和蓝牙主板供电，可以反复充电。"
      ],
      [
        "充电",
        "底部充电示意",
        "从下方接入 USB-C",
        "将 USB-C 插头对准小熊底部的接口，向上插入即可充电。"
      ]
    ],
    "exercises": [
      [
        "小小暂停",
        "把视线从屏幕上移开，松松肩膀。自然地呼吸，想停的时候就停。"
      ],
      [
        "五指呼吸",
        "摊开手，用另一只手的食指描一描轮廓。沿着手指向上吸气，向下呼气。慢慢描过其余手指，再回到平常的呼吸。"
      ],
      [
        "盒式呼吸",
        "用鼻子吸气 4 秒，停 4 秒。用嘴慢慢呼气 4 秒，再停 4 秒。如果不舒服，随时回到自然呼吸。"
      ],
      [
        "渐进式肌肉放松",
        "从额头到脚，一次选一个部位。吸气时轻轻收紧 5 秒，呼气时慢慢松开。感受一下松紧的变化，再换个部位。"
      ],
      [
        "五感锚定",
        "看 5 样东西，留意身体的 4 处接触。听听 3 种声音，闻闻 2 种气味。留意嘴里的 1 种味道，或感受呼吸。不用找齐，哪一步都可以跳过。"
      ],
      [
        "STOP · 留一个停顿",
        "先放下手里的事，按舒服的节奏呼吸。看看四周，留意身体、感受和念头。接下来，怎么做能照顾到自己和在意的事？"
      ],
      [
        "情绪急救 · 内在安全空间",
        "用 1 到 5 滴水表示现在有多难受。想象一朵云，给它涂上此刻心情的颜色。它有多大？摸起来怎样？再数一次，现在是几滴水？"
      ],
      [
        "FOREST · 森林",
        "想象自己是一棵树，双脚在土里扎了根。把心情画成一片树叶，给它取个名字。告诉自己，每片叶子都可以留在这里。"
      ]
    ],
    "appNav": "MOND App"
  },
  "en": {
    "language": "Language",
    "structure": "Design",
    "assembly": "Assembly",
    "heart": "Heartbeat",
    "top": "Back to top",
    "hero": "A little ear clip that senses your heartbeat",
    "subtitle": "Follow your heartbeat and HRV in real time. Get to know your own rhythm.",
    "explore": "See my heartbeat",
    "portrait": "A white fluffy bear hanging from an ear clip on the earlobe",
    "inside": "Inside the little bear",
    "hint": "Select a plus sign to explore each part.",
    "diagram": "Long bear pendant, open clip, underside and cutaway",
    "book": "It starts with a book",
    "pages": "Put it together, one page at a time.",
    "step1": "Open the book and find the clip with its spiral pad and sensor window.",
    "step2": "Lift out the Bluetooth board and rechargeable battery. Fit them inside the bear.",
    "step3": "Line up the USB-C port with the opening at the base. Close the shell and clip it on.",
    "app": "Get to know yourself with MOND",
    "pause": "Take a moment to notice how you feel.",
    "insights": "Read your own mind",
    "question": "Feeling stressed today, or just a little tired?",
    "mood": "Give your mood a color",
    "moodBody": "Choose a word and note how strongly you feel it. Did you exercise today? Was work stressful?",
    "rhythm": "Listen to your heartbeat",
    "rhythmBody": "Connect the sensor to see your pulse. Compare estimated heart rate variability (HRV) with your own seated readings.",
    "week": "Look back at your week",
    "weekBody": "How did your nighttime HRV change on stressful workdays? What drained you? What gave you energy?",
    "note": "Trust your own sense of stress and fatigue. These readings are for personal reflection only and cannot diagnose a medical condition.",
    "live": "Live heart rate variability (HRV)",
    "connect": "Connect device",
    "disconnect": "Disconnect",
    "demo": "Try sample data",
    "stop": "Stop demo",
    "pulse": "Pulse",
    "bpm": "bpm",
    "ms": "ms",
    "baseline": "Save seated baseline",
    "save": "Save reading",
    "records": "Local readings",
    "clear": "Clear readings",
    "privacy": "Readings stay in this browser on this device. For personal reflection only. No medical diagnosis.",
    "practice": "Take a little break",
    "choose": "Choose an exercise and go at your own pace.",
    "sample": "Sample data",
    "device": "Device data",
    "interval": "Recent pulse intervals · Last valid interval",
    "base": "Seated baseline",
    "close": "Near baseline",
    "higher": "Above baseline",
    "lower": "Below baseline",
    "sit": "Sit quietly for a moment, then save a seated baseline for comparison.",
    "unsupported": "Bluetooth is unavailable in this browser. Open in Chrome or Edge, or try sample data.",
    "ready": "Connect your ear clip or try sample data.",
    "select": "Choose your MOND ear clip.",
    "connecting": "Connecting…",
    "lost": "Device disconnected. You can reconnect.",
    "invalid": "Unexpected data format. Connect your MOND ear clip.",
    "cancelled": "Selection canceled. Try again anytime.",
    "failed": "Connection failed. Check Bluetooth and your device, then try again.",
    "stale": "No new signal. Check your device.",
    "collecting": "Collecting data for at least one minute…",
    "updating": "Updating live",
    "empty": "No readings saved yet.",
    "baseSaved": "Seated baseline saved",
    "saved": "Reading saved in this browser.",
    "confirm": "Clear all local readings? Your baselines will stay.",
    "cleared": "Local readings cleared.",
    "writeError": "Unable to save. Check browser storage permissions and available space.",
    "readError": "Local readings are unavailable. Live readings still work.",
    "parts": [
      [
        "Pendant",
        "The long bear pendant",
        "A soft drop at your ear",
        "A slender stem connects the ear clip to the long, fluffy bear."
      ],
      [
        "Spiral pad",
        "Rear spiral pad",
        "Behind the earlobe",
        "The champagne-gold spiral holds your earlobe against the front disc."
      ],
      [
        "Sensor",
        "Skin contact window",
        "Light picks up your pulse",
        "The dark window inside the disc rests against your skin. An optical sensor (PPG) reads your pulse through it."
      ],
      [
        "Underside",
        "USB-C port underneath",
        "Tucked into the base",
        "Look underneath the bear to find the oval charging port in the center."
      ],
      [
        "Board",
        "Bluetooth board",
        "Your pulse, sent to the app",
        "The green board in the upper half of the bear sends sensor readings to your connected device over Bluetooth."
      ],
      [
        "Battery",
        "Rechargeable battery",
        "Power for the clip",
        "The small battery just below the board powers the optical sensor and Bluetooth electronics."
      ],
      [
        "Charging",
        "Charging from below",
        "One USB-C connection",
        "Align the USB-C plug with the port at the base of the bear and slide it upward to charge."
      ]
    ],
    "exercises": [
      [
        "A short pause",
        "Look away from the screen and relax your shoulders. Breathe naturally. Stop whenever you like."
      ],
      [
        "Five-finger breathing",
        "Spread one hand. Trace each finger with the opposite index finger. Breathe in on the way up and out on the way down. Finish all five, then breathe normally."
      ],
      [
        "Box breathing",
        "Inhale through your nose for 4 seconds. Hold for 4. Exhale slowly through your mouth for 4 and pause for 4. Return to natural breathing if uncomfortable."
      ],
      [
        "Progressive muscle relaxation",
        "Work from forehead to feet, one area at a time. Tense gently for 5 seconds as you inhale. Release slowly as you exhale. Notice the difference before moving on."
      ],
      [
        "Grounding with five senses",
        "Notice 5 things you see, 4 points of contact, 3 sounds, 2 scents and 1 taste or your breath. Skip any step you like."
      ],
      [
        "STOP · Make room for a pause",
        "Set aside what you’re doing. Breathe comfortably. Look around and notice your body, feelings and thoughts. What next step would care for you and what matters to you?"
      ],
      [
        "Emotional first aid · A safe place within",
        "Use 1 to 5 drops of water to show how upset you feel. Imagine a cloud in the color of your mood. How big is it? How does it feel to touch? Count the drops again."
      ],
      [
        "FOREST · Among the trees",
        "Imagine you’re a tree with your feet rooted in the soil. Draw your feeling as a leaf and give it a name. Remind yourself that every leaf belongs here."
      ]
    ],
    "appNav": "MOND App"
  },
  "ko": {
    "language": "언어",
    "structure": "구조",
    "assembly": "조립",
    "heart": "심박",
    "top": "맨 위로",
    "hero": "심장 박동을 감지하는 작은 이어 클립",
    "subtitle": "심장 박동과 HRV를 실시간으로 살펴보며 내 몸의 리듬을 느껴 보세요.",
    "explore": "내 심장 박동 보기",
    "portrait": "귓불에 착용한 하얀 털 곰돌이 이어 클립",
    "inside": "곰돌이 안에는 무엇이 있을까요?",
    "hint": "더하기 기호를 눌러 각 부품의 역할을 알아보세요.",
    "diagram": "길쭉한 곰돌이의 외관과 열린 클립, 밑면, 내부 단면",
    "book": "한 권의 책에서 시작해요",
    "pages": "한 장씩 넘기며 직접 조립해 보세요.",
    "step1": "책을 펼쳐 나선형 패드와 센서 창이 달린 클립을 찾으세요.",
    "step2": "블루투스 기판과 충전지를 차례로 꺼내 곰돌이 안에 넣으세요.",
    "step3": "밑면의 구멍에 USB-C 단자를 맞추고 덮개를 닫아 귀에 착용하세요.",
    "app": "앱으로 나를 알아가는 시간",
    "pause": "잠시 시간을 내어 내 마음에 귀 기울여 보세요.",
    "insights": "내 마음을 읽는 법",
    "question": "오늘은 스트레스가 많았나요? 조금 피곤한가요?",
    "mood": "기분에 색을 입혀요",
    "moodBody": "꼭 맞는 단어를 골라 감정의 세기를 적어 보세요. 오늘 운동을 했나요? 업무 스트레스는 어땠나요?",
    "rhythm": "심장 박동에 귀 기울여요",
    "rhythmBody": "센서를 연결해 맥박을 확인하세요. 추정 심박 변이도(HRV)를 편안히 앉아 측정한 내 기록과 비교해 보세요.",
    "week": "한 주를 돌아봐요",
    "weekBody": "업무 스트레스가 많던 날 밤에는 HRV가 어떻게 달라졌나요? 무엇에 지치고 무엇으로 힘을 얻었나요?",
    "note": "스트레스와 피로는 자신의 느낌을 존중하세요. 이 기록은 자기 관찰용이며 의료 진단에 사용할 수 없습니다.",
    "live": "실시간 심박 변이도(HRV)",
    "connect": "기기 연결",
    "disconnect": "연결 해제",
    "demo": "예시 데이터 체험",
    "stop": "체험 종료",
    "pulse": "맥박",
    "bpm": "회/분",
    "ms": "밀리초",
    "baseline": "앉은 자세 기준값 저장",
    "save": "측정값 저장",
    "records": "기기 내 기록",
    "clear": "기록 지우기",
    "privacy": "데이터는 이 기기의 브라우저에만 저장됩니다. 자기 관찰용이며 의료 진단에 사용할 수 없습니다.",
    "practice": "잠시 쉬어 가요",
    "choose": "한 가지를 골라 내 속도에 맞게 해 보세요.",
    "sample": "예시 데이터",
    "device": "기기 데이터",
    "interval": "최근 맥박 간격 · 마지막 유효 간격",
    "base": "앉은 자세 기준값",
    "close": "기준값과 비슷함",
    "higher": "기준값보다 높음",
    "lower": "기준값보다 낮음",
    "sit": "잠시 편안히 앉아 있다가 비교할 기준값을 저장하세요.",
    "unsupported": "이 브라우저에서는 블루투스를 사용할 수 없습니다. Chrome이나 Edge로 열거나 예시 데이터를 체험하세요.",
    "ready": "이어 클립을 연결하거나 예시 데이터를 체험하세요.",
    "select": "MOND 이어 클립을 선택하세요.",
    "connecting": "연결 중…",
    "lost": "연결이 끊겼습니다. 다시 연결할 수 있습니다.",
    "invalid": "데이터 형식이 다릅니다. MOND 이어 클립을 연결하세요.",
    "cancelled": "선택을 취소했습니다. 언제든 다시 시도하세요.",
    "failed": "연결하지 못했습니다. 블루투스와 기기를 확인하고 다시 시도하세요.",
    "stale": "새 신호가 없습니다. 기기를 확인하세요.",
    "collecting": "측정 중입니다. 최소 1분이 필요합니다.",
    "updating": "실시간 업데이트 중",
    "empty": "저장된 기록이 없습니다.",
    "baseSaved": "앉은 자세 기준값을 저장했습니다",
    "saved": "이 브라우저에 기록을 저장했습니다.",
    "confirm": "기기 내 기록을 모두 지울까요? 기준값은 유지됩니다.",
    "cleared": "기기 내 기록을 지웠습니다.",
    "writeError": "저장하지 못했습니다. 브라우저 저장 권한과 여유 공간을 확인하세요.",
    "readError": "기록을 불러올 수 없습니다. 실시간 측정은 가능합니다.",
    "parts": [
      [
        "외관",
        "길게 늘어지는 곰돌이 펜던트",
        "귓가에 살며시",
        "가느다란 막대가 이어 클립과 길쭉하고 보송한 곰돌이를 이어요."
      ],
      [
        "패드",
        "뒤쪽 나선형 패드",
        "귓불 뒤에 밀착",
        "샴페인 골드 색상의 나선형 패드가 앞쪽 원판과 함께 귓불을 잡아 줘요."
      ],
      [
        "센서",
        "피부 접촉 센서 창",
        "빛으로 읽는 맥박",
        "원판 안쪽의 검은 창이 피부에 닿으면 광학 센서(PPG)가 창을 통해 맥박을 읽어요."
      ],
      [
        "밑면",
        "밑면 USB-C 충전 단자",
        "밑면에 숨은 연결부",
        "아래에서 보면 곰돌이 밑면 중앙에 타원형 충전 단자가 보여요."
      ],
      [
        "기판",
        "블루투스 기판",
        "맥박 데이터를 앱으로",
        "곰돌이 위쪽의 초록색 기판이 블루투스로 연결된 기기에 측정값을 보내요."
      ],
      [
        "충전지",
        "충전식 배터리",
        "이어 클립의 전원",
        "기판 바로 아래의 작은 충전지가 센서와 블루투스 기판에 전원을 공급해요."
      ],
      [
        "충전",
        "아래에서 충전하기",
        "USB-C로 연결",
        "곰돌이 밑면의 단자에 USB-C 플러그를 맞추고 아래에서 위로 꽂아 충전하세요."
      ]
    ],
    "exercises": [
      [
        "잠깐 멈추기",
        "화면에서 눈을 떼고 어깨의 힘을 풀어요. 자연스럽게 숨 쉬고 원할 때 멈추세요."
      ],
      [
        "다섯 손가락 호흡",
        "한 손을 펴고 반대편 검지로 손가락을 따라 그려요. 올라갈 때 들이쉬고 내려올 때 내쉬어요. 다섯 손가락을 마치면 평소 호흡으로 돌아와요."
      ],
      [
        "상자 호흡",
        "코로 4초간 들이쉬고 4초간 멈춰요. 입으로 4초간 천천히 내쉬고 4초간 쉬어요. 불편하면 자연스럽게 숨 쉬세요."
      ],
      [
        "점진적 근육 이완",
        "이마에서 발까지 한 부위씩 해요. 숨을 들이쉬며 5초간 살짝 힘을 주고 내쉬며 천천히 풀어요. 차이를 느끼고 다음으로 넘어가요."
      ],
      [
        "오감으로 현재 느끼기",
        "보이는 것 5개, 몸이 닿는 곳 4곳, 소리 3개, 냄새 2개, 맛 1개나 호흡을 느껴요. 어느 단계든 건너뛰어도 돼요."
      ],
      [
        "STOP · 잠시 멈추기",
        "하던 일을 내려놓고 편하게 숨 쉬어요. 주변을 보고 몸과 감정, 생각을 살펴요. 나와 소중한 것을 돌보기 위해 다음에 무엇을 할 수 있을까요?"
      ],
      [
        "마음 응급처치 · 내 안의 안전한 공간",
        "힘든 정도를 물방울 1~5개로 나타내요. 구름을 떠올려 지금 기분의 색을 칠해요. 크기와 촉감은 어떤가요? 다시 물방울을 세어 봐요."
      ],
      [
        "FOREST · 숲",
        "두 발로 땅에 뿌리내린 나무가 되었다고 상상해요. 감정을 나뭇잎으로 그려 이름을 붙여요. 모든 잎이 여기 있어도 된다고 말해 주세요."
      ]
    ],
    "appNav": "MOND 앱"
  },
  "ja": {
    "language": "言語",
    "structure": "構造",
    "assembly": "組み立て",
    "heart": "心拍",
    "top": "トップへ",
    "hero": "鼓動を感じ取る小さなイヤークリップ",
    "subtitle": "心拍とHRVをリアルタイムで。自分の体のリズムに、そっと耳を傾けて。",
    "explore": "心拍を見る",
    "portrait": "耳たぶに着けた白いくまのイヤークリップ",
    "inside": "くまの中をのぞいてみよう",
    "hint": "＋をタップすると、各パーツの役割がわかります。",
    "diagram": "縦長のくまの外観、開いたクリップ、底面、内部の断面",
    "book": "一冊の本から始まる",
    "pages": "ページをめくりながら、少しずつ組み立てます。",
    "step1": "本を開き、らせんパッドとセンサー窓の付いたクリップを見つけます。",
    "step2": "Bluetooth 基板と充電池を順に取り出し、くまの中に収めます。",
    "step3": "底面の穴に USB-C 端子を合わせ、カバーを閉じて耳に着けます。",
    "app": "アプリでもっと自分を知る",
    "pause": "少しだけ、自分の気持ちに耳を傾けてみましょう。",
    "insights": "自分の心を読むヒント",
    "question": "今日はストレスが多い？ それとも少し疲れている？",
    "mood": "気分に色をつける",
    "moodBody": "ぴったりの言葉を選び、気持ちの強さを記録。運動や仕事のストレスも書き添えてみましょう。",
    "rhythm": "心拍のリズムを感じる",
    "rhythmBody": "センサーをつないで脈拍を確認。心拍変動（HRV）の推定値を、静かに座って測った自分の記録と比べます。",
    "week": "一週間を振り返る",
    "weekBody": "仕事でストレスを感じた日は、夜の HRV にどんな変化がありましたか？ 何に疲れ、何で元気になりましたか？",
    "note": "ストレスや疲れは自分の感覚を大切に。記録は自己観察用で、医療診断には使えません。",
    "live": "心拍変動（HRV）をリアルタイムで",
    "connect": "デバイスを接続",
    "disconnect": "接続を解除",
    "demo": "サンプルデータを試す",
    "stop": "デモを終了",
    "pulse": "脈拍",
    "bpm": "回/分",
    "ms": "ミリ秒",
    "baseline": "座位の基準値を保存",
    "save": "今回の測定値を保存",
    "records": "端末内の記録",
    "clear": "記録を消去",
    "privacy": "記録はこの端末のブラウザ内にのみ保存されます。自己観察用で、医療診断には使えません。",
    "practice": "ひと息つきましょう",
    "choose": "好きな練習を選んで、自分のペースで。",
    "sample": "サンプルデータ",
    "device": "デバイスのデータ",
    "interval": "最近の脈拍間隔 · 直近の有効な間隔",
    "base": "座位の基準値",
    "close": "基準値に近い",
    "higher": "基準値より高い",
    "lower": "基準値より低い",
    "sit": "静かに座ってから、比較用の基準値を保存しましょう。",
    "unsupported": "このブラウザでは Bluetooth を使えません。Chrome か Edge で開くか、サンプルデータをお試しください。",
    "ready": "イヤークリップを接続するか、サンプルデータをお試しください。",
    "select": "MONDのイヤークリップを選んでください。",
    "connecting": "接続中…",
    "lost": "接続が切れました。再接続できます。",
    "invalid": "データ形式が違います。MOND イヤークリップを接続してください。",
    "cancelled": "選択を取り消しました。いつでもやり直せます。",
    "failed": "接続できません。Bluetooth とデバイスを確認して再試行してください。",
    "stale": "新しい信号がありません。デバイスを確認してください。",
    "collecting": "測定中です。少なくとも 1 分かかります。",
    "updating": "リアルタイム更新中",
    "empty": "保存した記録はありません。",
    "baseSaved": "座位の基準値を保存しました",
    "saved": "このブラウザに記録を保存しました。",
    "confirm": "端末内の全記録を消去しますか？ 基準値は残ります。",
    "cleared": "端末内の記録を消去しました。",
    "writeError": "保存できません。ブラウザの保存権限と空き容量を確認してください。",
    "readError": "記録を読み込めません。リアルタイム表示は利用できます。",
    "parts": [
      [
        "外観",
        "縦長のくまのペンダント",
        "耳もとでやさしく揺れる",
        "細い軸がクリップとふわふわの縦長のくまをつなぎます。"
      ],
      [
        "パッド",
        "背面のらせんパッド",
        "耳たぶの後ろにフィット",
        "シャンパンゴールドのらせんと前面の円盤で耳たぶを挟みます。"
      ],
      [
        "センサー",
        "肌に触れるセンサー窓",
        "光で脈拍を読み取る",
        "円盤の内側にある黒い窓が肌に触れ、光学センサー（PPG）が脈拍を読み取ります。"
      ],
      [
        "底面",
        "底面の USB-C 充電端子",
        "底にすっきり収まる",
        "下から見ると、くまの底面中央に楕円形の充電口があります。"
      ],
      [
        "基板",
        "Bluetooth 基板",
        "脈拍データをアプリへ",
        "くまの上部にある緑色の基板が、センサーの測定値を Bluetooth で接続先に送ります。"
      ],
      [
        "電池",
        "充電池",
        "クリップの電源",
        "基板の下の小さな充電池が、センサーと Bluetooth 基板に電力を供給します。"
      ],
      [
        "充電",
        "下から充電",
        "USB-C ケーブルで接続",
        "底面の端子に USB-C プラグを合わせ、下から差し込んで充電します。"
      ]
    ],
    "exercises": [
      [
        "小さな休憩",
        "画面から目を離し、肩の力を抜きます。自然に呼吸して、好きなときに終えましょう。"
      ],
      [
        "五本指呼吸",
        "片手を開き、反対の人差し指で輪郭をなぞります。指先に向かって吸い、下りながら吐きます。五本なぞったら普段の呼吸に戻ります。"
      ],
      [
        "ボックス呼吸",
        "鼻から 4 秒吸い、4 秒止めます。口から 4 秒かけて吐き、4 秒休みます。苦しければ自然な呼吸に戻しましょう。"
      ],
      [
        "漸進的筋弛緩法",
        "額から足まで一か所ずつ、息を吸いながら 5 秒軽く力を入れ、吐きながらゆっくり緩めます。違いを感じて次へ進みます。"
      ],
      [
        "五感で今に戻る",
        "見えるものを 5 つ、体が触れる場所を 4 つ、音を 3 つ、香りを 2 つ、味を 1 つ探します。味の代わりに呼吸でも。どれも飛ばせます。"
      ],
      [
        "STOP · いったん止まる",
        "手を止め、楽に呼吸します。周囲を見て、体や気持ち、考えに気づきましょう。自分と大切なもののために、次に何ができますか？"
      ],
      [
        "心の応急手当 · 内なる安心の場",
        "つらさを水滴 1〜5 個で表します。雲を思い浮かべ、今の気分の色をつけます。大きさや手触りは？ もう一度水滴を数えましょう。"
      ],
      [
        "FOREST · 森",
        "自分を土に根を張った木だと想像します。気持ちを葉に描いて名前をつけます。どの葉もここにあっていいと伝えましょう。"
      ]
    ],
    "appNav": "MOND アプリ"
  },
  "fr": {
    "language": "Langue",
    "structure": "Conception",
    "assembly": "Montage",
    "heart": "Pouls",
    "top": "Haut de page",
    "hero": "Un petit clip d’oreille qui capte les battements de votre cœur",
    "subtitle": "Suivez vos battements et votre HRV en temps réel. Découvrez votre propre rythme.",
    "explore": "Voir mon pouls",
    "portrait": "Un ourson blanc en peluche suspendu au lobe de l’oreille",
    "inside": "Dans le ventre de l’ourson",
    "hint": "Touchez un signe plus pour découvrir chaque pièce.",
    "diagram": "Pendentif allongé, clip ouvert, vue de dessous et coupe intérieure",
    "book": "Tout commence par un livre",
    "pages": "Assemblez votre ourson au fil des pages.",
    "step1": "Ouvrez le livre. Repérez le clip avec sa spirale et la fenêtre du capteur.",
    "step2": "Détachez la carte Bluetooth et la batterie rechargeable. Placez-les dans l’ourson.",
    "step3": "Alignez le port USB-C sur l’ouverture du bas. Refermez la coque et fixez le clip à votre oreille.",
    "app": "Apprenez à vous connaître avec MOND",
    "pause": "Prenez un instant pour écouter ce que vous ressentez.",
    "insights": "À l’écoute de vos émotions",
    "question": "Du stress aujourd’hui, ou un peu de fatigue ?",
    "mood": "Une couleur pour votre humeur",
    "moodBody": "Choisissez un mot et notez l’intensité de votre émotion. Avez-vous fait du sport ? Le travail était-il stressant ?",
    "rhythm": "Au rythme du cœur",
    "rhythmBody": "Connectez le capteur pour voir votre pouls. Comparez la variabilité estimée de votre fréquence cardiaque (HRV) à vos mesures en position assise.",
    "week": "Retour sur la semaine",
    "weekBody": "Après une journée stressante au travail, comment évolue votre HRV la nuit ? Qu’est-ce qui vous épuise ou vous redonne de l’énergie ?",
    "note": "Pour le stress et la fatigue, fiez-vous à votre ressenti. Ces mesures personnelles ne permettent aucun diagnostic médical.",
    "live": "Variabilité cardiaque en direct (HRV)",
    "connect": "Connecter le clip",
    "disconnect": "Déconnecter",
    "demo": "Essayer les données fictives",
    "stop": "Arrêter la démo",
    "pulse": "Pouls",
    "bpm": "batt./min",
    "ms": "ms",
    "baseline": "Définir la référence assise",
    "save": "Enregistrer la mesure",
    "records": "Mesures locales",
    "clear": "Effacer les mesures",
    "privacy": "Les mesures restent dans ce navigateur sur cet appareil. Elles servent à l’observation personnelle et ne permettent aucun diagnostic médical.",
    "practice": "Un moment de répit",
    "choose": "Choisissez un exercice et suivez votre rythme.",
    "sample": "Données fictives",
    "device": "Données du clip",
    "interval": "Intervalles récents · Dernier intervalle valide",
    "base": "Référence en position assise",
    "close": "Proche de la référence",
    "higher": "Au-dessus de la référence",
    "lower": "En dessous de la référence",
    "sit": "Asseyez-vous au calme, puis enregistrez une référence pour vos comparaisons.",
    "unsupported": "Bluetooth indisponible dans ce navigateur. Utilisez Chrome ou Edge, ou essayez les données fictives.",
    "ready": "Connectez votre clip ou essayez les données fictives.",
    "select": "Sélectionnez votre clip d’oreille MOND.",
    "connecting": "Connexion en cours…",
    "lost": "Appareil déconnecté. Vous pouvez le reconnecter.",
    "invalid": "Format inattendu. Connectez votre clip MOND.",
    "cancelled": "Sélection annulée. Réessayez à tout moment.",
    "failed": "Échec de la connexion. Vérifiez le Bluetooth et l’appareil, puis réessayez.",
    "stale": "Aucun nouveau signal. Vérifiez l’appareil.",
    "collecting": "Mesure en cours. Comptez au moins une minute.",
    "updating": "Mise à jour en direct",
    "empty": "Aucune mesure enregistrée.",
    "baseSaved": "Référence assise enregistrée",
    "saved": "Mesure enregistrée dans ce navigateur.",
    "confirm": "Effacer toutes les mesures locales ? Les références seront conservées.",
    "cleared": "Mesures locales effacées.",
    "writeError": "Enregistrement impossible. Vérifiez les autorisations de stockage et l’espace disponible.",
    "readError": "Mesures locales inaccessibles. Le suivi en direct reste disponible.",
    "parts": [
      [
        "Pendentif",
        "Un ourson tout en longueur",
        "Suspendu à votre oreille",
        "Une tige fine relie le clip au long pendentif en peluche."
      ],
      [
        "Spirale",
        "Spirale arrière",
        "Au creux du lobe",
        "La spirale dorée couleur champagne maintient le lobe contre le disque avant."
      ],
      [
        "Capteur",
        "Fenêtre au contact de la peau",
        "La lumière révèle le pouls",
        "La fenêtre sombre à l’intérieur du disque touche la peau. Le capteur optique (PPG) y lit votre pouls."
      ],
      [
        "Dessous",
        "Port USB-C sous l’ourson",
        "Discret, à la base",
        "Vu de dessous, le port de charge ovale apparaît au centre de la base."
      ],
      [
        "Carte",
        "Carte Bluetooth",
        "Votre pouls dans l’app",
        "La carte verte en haut de l’ourson transmet les mesures du capteur à votre appareil par Bluetooth."
      ],
      [
        "Batterie",
        "Batterie rechargeable",
        "L’énergie du clip",
        "Juste sous la carte, une petite batterie alimente le capteur et la carte Bluetooth."
      ],
      [
        "Recharge",
        "Recharge par le bas",
        "Une prise USB-C",
        "Alignez la fiche USB-C avec le port sous l’ourson et insérez-la vers le haut pour le recharger."
      ]
    ],
    "exercises": [
      [
        "Petite pause",
        "Détournez les yeux de l’écran. Relâchez les épaules et respirez naturellement. Arrêtez quand vous le souhaitez."
      ],
      [
        "Respiration des cinq doigts",
        "Ouvrez une main. Avec l’autre index, suivez le contour de chaque doigt. Inspirez en montant et expirez en descendant. Après le cinquième doigt, respirez normalement."
      ],
      [
        "Respiration carrée",
        "Inspirez par le nez pendant 4 secondes. Retenez votre souffle 4 secondes. Expirez doucement par la bouche pendant 4 secondes et attendez 4 secondes. En cas de gêne, reprenez votre souffle naturel."
      ],
      [
        "Relaxation musculaire progressive",
        "Du front aux pieds, choisissez une zone à la fois. Contractez-la doucement 5 secondes en inspirant, puis relâchez en expirant. Notez la différence avant de continuer."
      ],
      [
        "Ancrage par les cinq sens",
        "Repérez 5 choses à voir, 4 points de contact, 3 sons, 2 odeurs et 1 goût ou votre souffle. Vous pouvez sauter des étapes."
      ],
      [
        "STOP · Marquer une pause",
        "Posez ce que vous faites. Respirez à votre aise. Regardez autour de vous. Observez votre corps, vos émotions et vos pensées. Quel geste prendrait soin de vous et de ce qui compte pour vous ?"
      ],
      [
        "Premiers secours émotionnels · Un refuge intérieur",
        "Représentez votre malaise par 1 à 5 gouttes d’eau. Imaginez un nuage de la couleur de votre humeur. Quelle taille fait-il ? Quelle est sa texture ? Comptez à nouveau les gouttes."
      ],
      [
        "FOREST · Dans la forêt",
        "Imaginez que vous êtes un arbre, les pieds enracinés dans la terre. Dessinez votre émotion sous forme de feuille et nommez-la. Rappelez-vous que chaque feuille a sa place ici."
      ]
    ],
    "appNav": "App MOND"
  },
  "sv": {
    "language": "Språk",
    "structure": "Design",
    "assembly": "Montering",
    "heart": "Puls",
    "top": "Till toppen",
    "hero": "Ett litet öronclips som känner av dina hjärtslag",
    "subtitle": "Följ dina hjärtslag och din HRV i realtid. Lär känna kroppens egen rytm.",
    "explore": "Se min puls",
    "portrait": "En vit fluffig björn som hänger från örsnibben",
    "inside": "Inuti den lilla björnen",
    "hint": "Tryck på ett plustecken för att utforska delarna.",
    "diagram": "Avlång björn, öppet clips, undersida och genomskärning",
    "book": "Det börjar med en bok",
    "pages": "Sätt ihop björnen, sida för sida.",
    "step1": "Öppna boken och leta upp clipset med spiralen och sensorfönstret.",
    "step2": "Ta loss Bluetooth-kortet och det laddningsbara batteriet. Sätt dem i björnen.",
    "step3": "Passa in USB-C-porten i öppningen undertill. Stäng skalet och fäst clipset på örat.",
    "app": "Lär känna dig själv med MOND",
    "pause": "Ta en stund och känn efter hur du mår.",
    "insights": "Lyssna inåt",
    "question": "Känner du dig stressad i dag eller bara lite trött?",
    "mood": "Ge känslan en färg",
    "moodBody": "Välj ett ord och ange hur stark känslan är. Har du tränat i dag? Var det stressigt på jobbet?",
    "rhythm": "Lyssna på hjärtats rytm",
    "rhythmBody": "Anslut sensorn och se din puls. Jämför uppskattad hjärtfrekvensvariabilitet (HRV) med dina egna värden från sittande vila.",
    "week": "Se tillbaka på veckan",
    "weekBody": "Hur förändrades din HRV på natten efter stressiga arbetsdagar? Vad tog energi och vad gav dig kraft?",
    "note": "Lita på din egen upplevelse av stress och trötthet. Mätningarna är för egen reflektion och kan inte användas för medicinsk diagnos.",
    "live": "HRV i realtid",
    "connect": "Anslut enhet",
    "disconnect": "Koppla från",
    "demo": "Prova exempeldata",
    "stop": "Avsluta demo",
    "pulse": "Puls",
    "bpm": "slag/min",
    "ms": "ms",
    "baseline": "Spara vilovärde",
    "save": "Spara mätning",
    "records": "Lokala mätningar",
    "clear": "Rensa mätningar",
    "privacy": "Mätningarna sparas bara i den här webbläsaren på enheten. De är för egen reflektion och kan inte användas för medicinsk diagnos.",
    "practice": "Ta en liten paus",
    "choose": "Välj en övning och följ din egen takt.",
    "sample": "Exempeldata",
    "device": "Enhetsdata",
    "interval": "Senaste pulsintervall · Senast giltiga intervall",
    "base": "Vilovärde i sittande",
    "close": "Nära vilovärdet",
    "higher": "Över vilovärdet",
    "lower": "Under vilovärdet",
    "sit": "Sitt stilla en stund och spara sedan ett vilovärde att jämföra med.",
    "unsupported": "Bluetooth är inte tillgängligt i den här webbläsaren. Öppna i Chrome eller Edge eller prova exempeldata.",
    "ready": "Anslut öronclipset eller prova exempeldata.",
    "select": "Välj ditt öronclips från MOND.",
    "connecting": "Ansluter…",
    "lost": "Enheten kopplades från. Du kan ansluta igen.",
    "invalid": "Oväntat dataformat. Anslut ditt öronclips från MOND.",
    "cancelled": "Valet avbröts. Försök igen när du vill.",
    "failed": "Anslutningen misslyckades. Kontrollera Bluetooth och enheten och försök igen.",
    "stale": "Ingen ny signal. Kontrollera enheten.",
    "collecting": "Samlar in data i minst en minut…",
    "updating": "Uppdateras i realtid",
    "empty": "Inga sparade mätningar ännu.",
    "baseSaved": "Vilovärdet har sparats",
    "saved": "Mätningen har sparats i webbläsaren.",
    "confirm": "Rensa alla lokala mätningar? Vilovärdena finns kvar.",
    "cleared": "Lokala mätningar har rensats.",
    "writeError": "Det gick inte att spara. Kontrollera behörigheter och ledigt lagringsutrymme.",
    "readError": "Lokala mätningar kan inte läsas. Realtidsvyn fungerar fortfarande.",
    "parts": [
      [
        "Hänge",
        "Den avlånga björnen",
        "Hänger lätt vid örat",
        "En smal stav förbinder det avlånga, fluffiga hänget med öronclipset."
      ],
      [
        "Spiral",
        "Spiralen på baksidan",
        "Bakom örsnibben",
        "Den champagneguldfärgade spiralen håller örsnibben mot den främre skivan."
      ],
      [
        "Sensor",
        "Sensorfönster mot huden",
        "Ljus fångar pulsen",
        "Det mörka fönstret på skivans insida ligger mot huden. En optisk sensor (PPG) läser av pulsen genom fönstret."
      ],
      [
        "Undersida",
        "USB-C-port på undersidan",
        "Diskret placerad",
        "Underifrån ser du den ovala laddningsporten mitt på björnens undersida."
      ],
      [
        "Kretskort",
        "Bluetooth-kort",
        "Pulsen direkt till appen",
        "Det gröna kortet upptill i björnen skickar mätningar till din anslutna enhet via Bluetooth."
      ],
      [
        "Batteri",
        "Laddningsbart batteri",
        "Kraft till clipset",
        "Det lilla batteriet strax under kortet driver sensorn och Bluetooth-kortet."
      ],
      [
        "Laddning",
        "Ladda underifrån",
        "En USB-C-kontakt",
        "Rikta in USB-C-kontakten mot porten på undersidan och för den uppåt för att ladda."
      ]
    ],
    "exercises": [
      [
        "En kort paus",
        "Titta bort från skärmen och slappna av i axlarna. Andas naturligt. Sluta när du vill."
      ],
      [
        "Femfingerandning",
        "Spreta med fingrarna. Följ konturen med andra handens pekfinger. Andas in på väg upp och ut på väg ner. Gå igenom alla fem och andas sedan som vanligt."
      ],
      [
        "Fyrkantsandning",
        "Andas in genom näsan i 4 sekunder. Håll andan i 4. Andas långsamt ut genom munnen i 4 och pausa i 4. Andas som vanligt om det känns obehagligt."
      ],
      [
        "Progressiv muskelavslappning",
        "Gå från pannan till fötterna, en del i taget. Spänn lätt i 5 sekunder när du andas in. Slappna långsamt av när du andas ut. Känn skillnaden innan du fortsätter."
      ],
      [
        "Landa med fem sinnen",
        "Lägg märke till 5 saker du ser, 4 beröringspunkter, 3 ljud, 2 dofter och 1 smak eller ditt andetag. Hoppa över steg om du vill."
      ],
      [
        "STOP · Stanna upp",
        "Lägg det du gör åt sidan och andas lugnt. Se dig omkring och känn efter i kroppen. Lägg märke till känslor och tankar. Vad kan du göra nu för dig själv och det du bryr dig om?"
      ],
      [
        "Känslomässig första hjälpen · En trygg plats inom dig",
        "Visa hur jobbigt det känns med 1 till 5 vattendroppar. Föreställ dig ett moln i känslans färg. Hur stort är det? Hur känns det att röra vid? Räkna dropparna igen."
      ],
      [
        "FOREST · I skogen",
        "Tänk dig att du är ett träd med fötterna rotade i jorden. Rita känslan som ett löv och ge det ett namn. Påminn dig om att alla löv får vara här."
      ]
    ],
    "appNav": "MOND-appen"
  },
  "de": {
    "language": "Sprache",
    "structure": "Aufbau",
    "assembly": "Montage",
    "heart": "Puls",
    "top": "Nach oben",
    "hero": "Ein kleiner Ohrclip, der deinen Herzschlag spürt",
    "subtitle": "Verfolge deinen Herzschlag und deine HRV in Echtzeit. Lerne den Rhythmus deines Körpers kennen.",
    "explore": "Meinen Puls ansehen",
    "portrait": "Ein weißer Plüschbär am Ohrläppchen",
    "inside": "Was steckt im Bären?",
    "hint": "Tippe auf ein Pluszeichen, um die Teile kennenzulernen.",
    "diagram": "Länglicher Anhänger, offener Clip, Unterseite und Querschnitt",
    "book": "Es beginnt mit einem Buch",
    "pages": "Setze deinen Bären Seite für Seite zusammen.",
    "step1": "Öffne das Buch und suche den Clip mit Spirale und Sensorfenster.",
    "step2": "Löse die Bluetooth-Platine und den Akku heraus. Setze beide in den Bären ein.",
    "step3": "Richte den USB-C-Anschluss an der unteren Öffnung aus. Schließe das Gehäuse und steck den Clip ans Ohr.",
    "app": "Lerne dich mit MOND besser kennen",
    "pause": "Nimm dir einen Moment und spüre, wie es dir geht.",
    "insights": "Hör in dich hinein",
    "question": "Heute gestresst oder ein wenig müde?",
    "mood": "Gib deiner Stimmung eine Farbe",
    "moodBody": "Finde ein passendes Wort und notiere, wie stark das Gefühl ist. Hast du heute Sport gemacht? War die Arbeit stressig?",
    "rhythm": "Hör auf deinen Herzschlag",
    "rhythmBody": "Verbinde den Sensor und beobachte deinen Puls. Vergleiche die geschätzte Herzratenvariabilität (HRV) mit deinen eigenen Ruhewerten im Sitzen.",
    "week": "Deine Woche im Rückblick",
    "weekBody": "Wie hat sich deine nächtliche HRV nach stressigen Arbeitstagen verändert? Was hat dich Kraft gekostet, was hat dir Energie gegeben?",
    "note": "Vertraue bei Stress und Müdigkeit auf dein Gefühl. Die Werte dienen der Selbstbeobachtung und eignen sich nicht für medizinische Diagnosen.",
    "live": "Herzratenvariabilität (HRV) in Echtzeit",
    "connect": "Gerät verbinden",
    "disconnect": "Trennen",
    "demo": "Beispieldaten testen",
    "stop": "Demo beenden",
    "pulse": "Puls",
    "bpm": "Schläge/min",
    "ms": "ms",
    "baseline": "Ruhewert speichern",
    "save": "Messung speichern",
    "records": "Lokale Messungen",
    "clear": "Messungen löschen",
    "privacy": "Die Daten bleiben in diesem Browser auf diesem Gerät. Sie dienen der Selbstbeobachtung und eignen sich nicht für medizinische Diagnosen.",
    "practice": "Zeit für eine kleine Pause",
    "choose": "Wähle eine Übung und folge deinem eigenen Tempo.",
    "sample": "Beispieldaten",
    "device": "Gerätedaten",
    "interval": "Letzte Pulsintervalle · Letztes gültiges Intervall",
    "base": "Ruhewert im Sitzen",
    "close": "Nahe am Ruhewert",
    "higher": "Über dem Ruhewert",
    "lower": "Unter dem Ruhewert",
    "sit": "Setz dich kurz in Ruhe hin und speichere dann deinen Ruhewert zum Vergleich.",
    "unsupported": "Bluetooth ist in diesem Browser nicht verfügbar. Öffne die Seite in Chrome oder Edge oder teste die Beispieldaten.",
    "ready": "Verbinde deinen Ohrclip oder teste die Beispieldaten.",
    "select": "Wähle deinen MOND Ohrclip aus.",
    "connecting": "Verbindung wird hergestellt…",
    "lost": "Verbindung getrennt. Du kannst das Gerät neu verbinden.",
    "invalid": "Unerwartetes Datenformat. Verbinde deinen MOND Ohrclip.",
    "cancelled": "Auswahl abgebrochen. Du kannst es jederzeit erneut versuchen.",
    "failed": "Verbindung fehlgeschlagen. Prüfe Bluetooth und dein Gerät und versuche es erneut.",
    "stale": "Kein neues Signal. Prüfe dein Gerät.",
    "collecting": "Die Messung dauert mindestens eine Minute.",
    "updating": "Live-Aktualisierung",
    "empty": "Noch keine Messungen gespeichert.",
    "baseSaved": "Ruhewert gespeichert",
    "saved": "Messung in diesem Browser gespeichert.",
    "confirm": "Alle lokalen Messungen löschen? Die Ruhewerte bleiben erhalten.",
    "cleared": "Lokale Messungen gelöscht.",
    "writeError": "Speichern fehlgeschlagen. Prüfe die Speicherberechtigungen und den freien Platz.",
    "readError": "Lokale Messungen sind nicht verfügbar. Die Live-Anzeige funktioniert weiterhin.",
    "parts": [
      [
        "Anhänger",
        "Der lange Bärenanhänger",
        "Sanft am Ohr",
        "Ein feiner Stab verbindet den Ohrclip mit dem länglichen, flauschigen Bären."
      ],
      [
        "Spirale",
        "Spirale auf der Rückseite",
        "Hinter dem Ohrläppchen",
        "Die champagnergoldene Spirale hält dein Ohrläppchen an der vorderen Scheibe."
      ],
      [
        "Sensor",
        "Sensorfenster mit Hautkontakt",
        "Licht erfasst deinen Puls",
        "Das dunkle Fenster innen an der Scheibe liegt auf der Haut. Ein optischer Sensor (PPG) misst dadurch deinen Puls."
      ],
      [
        "Unterseite",
        "USB-C-Anschluss unten",
        "Dezent an der Unterseite",
        "Von unten siehst du die ovale Ladebuchse in der Mitte des Bären."
      ],
      [
        "Platine",
        "Bluetooth-Platine",
        "Dein Puls in der App",
        "Die grüne Platine oben im Bären sendet die Messwerte per Bluetooth an dein verbundenes Gerät."
      ],
      [
        "Akku",
        "Wiederaufladbarer Akku",
        "Strom für den Clip",
        "Der kleine Akku direkt unter der Platine versorgt den Sensor und die Bluetooth-Platine mit Strom."
      ],
      [
        "Laden",
        "Von unten laden",
        "Ein USB-C-Stecker",
        "Richte den USB-C-Stecker an der Buchse unten am Bären aus und schiebe ihn zum Laden nach oben hinein."
      ]
    ],
    "exercises": [
      [
        "Kurze Pause",
        "Schau vom Bildschirm weg und lockere die Schultern. Atme natürlich. Hör auf, wann immer du möchtest."
      ],
      [
        "Fünf-Finger-Atmung",
        "Spreize die Finger einer Hand. Fahre mit dem anderen Zeigefinger die Umrisse nach. Atme aufwärts ein und abwärts aus. Atme nach dem fünften Finger wieder wie gewohnt."
      ],
      [
        "Quadratatmung",
        "Atme 4 Sekunden durch die Nase ein. Halte den Atem 4 Sekunden an. Atme 4 Sekunden langsam durch den Mund aus und warte 4 Sekunden. Atme normal weiter, falls es unangenehm wird."
      ],
      [
        "Progressive Muskelentspannung",
        "Gehe von der Stirn bis zu den Füßen eine Muskelgruppe nach der anderen durch. Spanne sie beim Einatmen 5 Sekunden sanft an. Lass beim Ausatmen langsam los. Spüre den Unterschied."
      ],
      [
        "Mit fünf Sinnen ankommen",
        "Achte auf 5 Dinge, die du siehst, 4 Berührungspunkte, 3 Geräusche, 2 Düfte und 1 Geschmack oder deinen Atem. Du kannst Schritte auslassen."
      ],
      [
        "STOP · Kurz innehalten",
        "Leg deine Tätigkeit zur Seite und atme entspannt. Schau dich um. Nimm deinen Körper, deine Gefühle und Gedanken wahr. Was kannst du jetzt für dich und das tun, was dir wichtig ist?"
      ],
      [
        "Emotionale Erste Hilfe · Ein sicherer Ort in dir",
        "Zeige mit 1 bis 5 Wassertropfen, wie belastet du dich fühlst. Stell dir eine Wolke in der Farbe deiner Stimmung vor. Wie groß ist sie? Wie fühlt sie sich an? Zähle die Tropfen erneut."
      ],
      [
        "FOREST · Im Wald",
        "Stell dir vor, du bist ein Baum und deine Füße wurzeln in der Erde. Zeichne dein Gefühl als Blatt und gib ihm einen Namen. Sag dir, dass jedes Blatt hier sein darf."
      ]
    ],
    "appNav": "MOND App"
  }
};
