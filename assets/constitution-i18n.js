/* 九型體質獨立頁共用腳本：英文版跟返主站語言設定（localStorage zhiji_pref_lang_v1，
   與主站 STORAGE_KEYS.lang 相同）；頁首登入／語言／日夜／搜尋與頁尾跟首頁一致，
   語言與日夜（zhiji_pref_theme_v1）喺九頁切換會同步主站設定，經 storage 事件
   即時同步到其他已開啟頁面。中文版為 canonical，英文以同頁文字替換呈現，
   不改 canonical 與 sitemap。 */
(function () {
  "use strict";
  var LANG_KEY = "zhiji_pref_lang_v1";

  var SHARED = {
    "知己體質": "ZHIJI",
    "體質測試": "Assessment",
    "九型體質": "9 Constitutions",
    "節氣調養": "Solar Terms",
    "體質文章": "Articles",
    "我的體質": "My Profile",
    "30 天追蹤": "30-Day Tracking",
    "首頁": "Home",
    "／": " / ",
    "平和質": "Balanced (Pinghe)",
    "氣虛質": "Qi Deficiency",
    "陽虛質": "Yang Deficiency",
    "陰虛質": "Yin Deficiency",
    "痰濕質": "Phlegm-Dampness",
    "濕熱質": "Damp-Heat",
    "血瘀質": "Blood Stasis",
    "氣鬱質": "Qi Stagnation",
    "特稟質": "Inherited Special",
    "以上表現只作自我觀察參考；單憑一兩項不足以判斷體質，建議配合完整測評與日常感受一併查看。":
      "These signs are for self-observation only; one or two of them alone are not enough to determine your constitution. Consider them together with a full assessment and how you generally feel day to day.",
    "常用食療本草參考：": "Commonly referenced food-therapy botanicals: ",
    "。": ".",
    "日常食療茶飲參考": "Daily food-therapy drink reference",
    "體質調養亦要順應時令：可以查看": "Constitution care should also follow the seasons: see ",
    "二十四節氣順時調養": "Seasonal Care Through the 24 Solar Terms",
    "，按當令節氣調整作息與飲食。": " to adjust your routine and diet to the current solar term.",
    "哪些情況需要就醫？": "When should you see a doctor?",
    "不適持續數週、反覆出現或逐漸加重，不要只依靠茶飲與生活調整而拖延。":
      "If discomfort persists for weeks, keeps recurring or gradually worsens, do not rely on teas and lifestyle adjustments alone — seek medical care.",
    "出現發燒、胸痛、呼吸困難、暈厥或嚴重過敏反應，請立即求醫。":
      "Seek urgent medical care for fever, chest pain, difficulty breathing, fainting or a severe allergic reaction.",
    "孕婦、長期病患或正在服藥者，飲用草本茶飲前請先諮詢註冊中醫師或其他醫護人員。":
      "If you are pregnant, have a long-term condition or are taking medication, consult a registered TCM practitioner or other healthcare professional before drinking herbal teas.",
    "可以留意上方的常見表現，再進行知己體質的免費九型體質測評，了解自己的主體質傾向。測評按《中醫體質分類與判定》（GB/T 46939-2025）題項編製，只作體質傾向參考，並非診斷；體質亦會隨飲食、作息與節氣變化，並非一成不變。":
      "Look at the common signs above, then take the free ZHIJI nine-constitution assessment to understand your primary constitution tendency. The assessment is based on the items in the Classification and Determination of TCM Constitutions (GB/T 46939-2025) and is for constitution-tendency reference only — it is not a diagnosis. Constitution also changes with diet, routine and the seasons; it is not fixed for life.",
    "你是哪種體質？": "Which constitution type are you?",
    "進行一次免費九型體質測評，約 3–5 分鐘，了解自己的主體質傾向與日常調養方向。":
      "Take the free nine-constitution assessment — about 3–5 minutes — to understand your primary constitution tendency and everyday care direction.",
    "免費進行體質測評": "Take the free assessment",
    "其他體質介紹": "Other constitution types",
    "知己體質 · 香港上環。測評依據《中醫體質分類與判定》（GB/T 46939-2025）題項編製，只作體質傾向與日常養生參考，並非醫療診斷或處方；如有持續或嚴重不適，請諮詢註冊中醫師。":
      "ZHIJI · Sheung Wan, Hong Kong. The assessment is based on the items in the Classification and Determination of TCM Constitutions (GB/T 46939-2025) and is for constitution-tendency and everyday wellness reference only; it is not a medical diagnosis or prescription. If discomfort persists or is severe, please consult a registered TCM practitioner.",
    "返回主頁": "Back to homepage",
    "登入": "Sign In",
    "登出": "Sign Out",
    "登入／註冊": "Sign In / Register",
    "關閉": "Close",
    "小紅書": "Xiaohongshu",
    "東方九體辨識與節氣本草研習所": "Oriental Nine-Constitution & Seasonal Herbal Apothecary",
    "使用條款": "Terms of Use",
    "回到頂部": "Back to top",
    "搜尋體質、症狀或草本關鍵字": "Search constitutions, symptoms, or herbs",
    "免責聲明：知己體質 · 香港上環。本網站提供之《中醫體質分類與判定》（GB/T 46939-2025）測評與食療茶飲建議只作體質傾向與日常養生參考，不構成醫療診斷或處方。孕婦、長期病患或正在服藥者飲用草本茶飲前請先諮詢註冊中醫師；如身體出現嚴重或急性不適，請立即就醫。":
      "Disclaimer: ZHIJI · Sheung Wan, Hong Kong. The GB/T 46939-2025 assessment and dietary herbal infusions provided on this site are for constitution-tendency and general health education only and do not constitute medical diagnosis or prescription. Pregnant individuals, those with chronic conditions, or those taking medication should consult a registered Chinese medicine practitioner before consuming herbal infusions. Seek immediate medical attention for acute or severe symptoms.",
    "私隱政策": "Privacy Policy",
    "｜": "|"
  };

  var ATTR_SHARED = {
    "知己體質 logo": "ZHIJI logo",
    "主導覽連結": "Main navigation",
    "九型體質介紹": "The nine constitution types",
    "知己體質 Instagram 主頁 @knowmybodyconstitution": "ZHIJI Instagram profile @knowmybodyconstitution",
    "複製知己體質小紅書帳號 @zhiji.studio": "Copy ZHIJI Xiaohongshu handle @zhiji.studio",
    "搜尋體質、症狀或草本關鍵字": "Search constitutions, symptoms, or herbs"
  };

  var PAGES = {
    pinghe: {
      title: "What Is the Balanced (Pinghe) Constitution? Signs & Dietary Care | ZHIJI",
      desc: "The Balanced (Pinghe) type is one of the nine TCM constitution types, characterised by Yin-Yang harmony and abundant Qi and blood. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Balanced constitution,Pinghe constitution signs,Pinghe diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 平和質": "/ Balanced (Pinghe)",
        "平和質是甚麼？": "What is the Balanced (Pinghe) constitution?",
        "陰陽調和 · 氣血充盈 · Balanced (Pinghe)": "Yin-Yang Harmony · Abundant Qi & Blood",
        "平和質插圖": "Illustration of the Balanced (Pinghe) constitution",
        "平和質是中醫九型體質之一，特點是": "The Balanced (Pinghe) type is one of the nine constitution types in Chinese medicine, characterised by ",
        "陰陽調和 · 氣血充盈": "Yin-Yang harmony and abundant Qi and blood",
        "。面色潤澤、精力充沛、睡眠安穩、寒熱適中，對自然環境與季節變化適應力佳。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". A lustrous complexion, steady energy, restful sleep and balanced tolerance of heat and cold, with good adaptability to the environment and seasonal change. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "平和質特徵與常見表現": "Features and common signs of the Balanced (Pinghe) constitution",
        "面色潤澤，精力充沛": "Lustrous complexion and steady energy",
        "睡眠安穩，起床後精神清爽": "Restful sleep, waking refreshed",
        "寒熱適中，不特別怕冷或怕熱": "Balanced tolerance of heat and cold, not especially sensitive to either",
        "對季節與環境變化適應力較佳": "Adapts well to seasonal and environmental change",
        "平和質飲食調養": "Dietary care for the Balanced (Pinghe) constitution",
        "飲食以均衡、多樣為主，定時定量，不需要刻意進補；順應節氣調整食材即可。":
          "Eat a balanced, varied diet at regular times and in moderate amounts; there is no need for deliberate tonification — simply adjust ingredients with the seasons.",
        "茯苓、山藥、芡實、蓮子": "Poria, Chinese Yam, Euryale Seed, Lotus Seed",
        "四神平補溫飲（茯苓、山藥、芡實、蓮子）": "Four-Spirit Harmonizing Broth (Poria, Yam, Euryale, Lotus Seed)",
        "禁忌與不適宜人群：四神湯性質平和，一般人可適量食用；惟芡實、蓮子收澀，便秘或腹脹明顯者不宜多吃，急性腸胃炎期間亦應暫停。":
          "Cautions and who should avoid it: The Four-Spirit broth is mild and suitable for most people in moderation. However, euryale seed and lotus seed are astringent — those with constipation or marked bloating should not overeat it, and it should be paused during acute gastroenteritis.",
        "平和質起居建議": "Lifestyle guidance for the Balanced (Pinghe) constitution",
        "順應四時作息，飲食有節、不過飽過飢，維持適度伸展與散步即可。":
          "Follow seasonal sleep rhythms, eat moderately on schedule without overeating or going hungry, and maintain gentle stretching and walks.",
        "即使傾向平和，如出現持續疲倦、體重明顯變化或睡眠長期受擾，仍應求醫檢查，不要因為測評結果平和而延誤就醫。":
          "Even with a Balanced tendency, persistent fatigue, marked weight change or long-term sleep disturbance should be checked by a doctor — do not delay because an assessment result looked balanced.",
        "如何知道自己是否屬於平和質？": "How do I know if I have a Balanced (Pinghe) constitution?",
        "平和質飲食需要注意甚麼？": "What should I watch in my diet with a Balanced (Pinghe) constitution?",
        "飲食以均衡、多樣為主，定時定量，不需要刻意進補；順應節氣調整食材即可。日常食療茶飲可參考四神平補溫飲（茯苓、山藥、芡實、蓮子），但須留意禁忌：四神湯性質平和，一般人可適量食用；惟芡實、蓮子收澀，便秘或腹脹明顯者不宜多吃，急性腸胃炎期間亦應暫停。":
          "Eat a balanced, varied diet at regular times and in moderate amounts; there is no need for deliberate tonification — simply adjust ingredients with the seasons. For a daily food-therapy drink, see the Four-Spirit Harmonizing Broth (Poria, Yam, Euryale, Lotus Seed), but note the cautions: the broth is mild and suitable for most people in moderation, yet euryale seed and lotus seed are astringent, so those with constipation or marked bloating should not overeat it, and it should be paused during acute gastroenteritis."
      }
    },
    qixu: {
      title: "What Is the Qi Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Qi Deficiency is one of the nine TCM constitution types, characterised by low vital Qi and easy fatigue. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Qi Deficiency constitution,Qi Deficiency signs,Qi Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 氣虛質": "/ Qi Deficiency",
        "氣虛質是甚麼？": "What is the Qi Deficiency constitution?",
        "元氣不足 · 易感疲乏 · Qi Deficiency": "Low Vital Qi · Easily Fatigued",
        "氣虛質插圖": "Illustration of the Qi Deficiency constitution",
        "氣虛質是中醫九型體質之一，特點是": "Qi Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "元氣不足 · 易感疲乏": "low vital Qi and easy fatigue",
        "。說話聲音偏低、容易疲倦乏力、稍微活動便易出汗，換季時較容易受風寒。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". A soft voice, easy tiredness and lack of stamina, sweating upon mild exertion, and a tendency to catch chills when the seasons change. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "氣虛質特徵與常見表現": "Features and common signs of the Qi Deficiency constitution",
        "說話聲音偏低，氣力不足": "Soft voice and low stamina",
        "容易疲倦乏力，休息後仍覺不足": "Easily tired and lacking strength, still not recovered after rest",
        "稍微活動便容易出汗": "Sweats easily upon mild exertion",
        "換季時較容易受風寒、感冒": "Prone to chills and colds when the seasons change",
        "氣虛質飲食調養": "Dietary care for the Qi Deficiency constitution",
        "三餐定時、營養充足，避免長期節食；可選山藥、紅棗等平和食材，少食生冷以免傷脾胃。":
          "Eat three regular, sufficiently nourishing meals and avoid long-term dieting. Gentle ingredients such as Chinese yam and jujube are good choices; go easy on raw and cold foods so as not to burden the spleen and stomach.",
        "黃耆、黨參、白朮、紅棗、陳皮": "Astragalus, Codonopsis, Atractylodes, Jujube, Aged Tangerine Peel",
        "黃耆紅棗陳皮茶（溫潤補氣而不燥）": "Astragalus, Jujube & Aged Tangerine Peel Infusion (gently Qi-tonifying without dryness)",
        "禁忌與不適宜人群：感冒發熱、咽喉腫痛等實熱症狀期間不宜飲用；黃耆有升提之性，高血壓或正在服用降壓藥者飲用前應先諮詢註冊中醫師。":
          "Cautions and who should avoid it: Avoid during colds with fever, sore throat or other excess-heat symptoms. Astragalus has a lifting nature — people with high blood pressure or on antihypertensive medication should consult a registered TCM practitioner first.",
        "氣虛質起居建議": "Lifestyle guidance for the Qi Deficiency constitution",
        "避免過度勞累與大汗淋漓，適合八段錦、太極或慢走等和緩運動，午間可小憩15分鐘。":
          "Avoid overexertion and heavy sweating; gentle exercise such as Baduanjin, Tai Chi or slow walking suits you, with a 15-minute midday rest.",
        "如疲倦持續加重、伴隨氣短心慌、反覆感冒或體重下降，應盡快求醫，排除貧血、甲狀腺等其他原因。":
          "If fatigue keeps worsening, or comes with shortness of breath, palpitations, repeated colds or weight loss, see a doctor promptly to rule out other causes such as anaemia or thyroid problems.",
        "如何知道自己是否屬於氣虛質？": "How do I know if I have a Qi Deficiency constitution?",
        "氣虛質飲食需要注意甚麼？": "What should I watch in my diet with a Qi Deficiency constitution?",
        "三餐定時、營養充足，避免長期節食；可選山藥、紅棗等平和食材，少食生冷以免傷脾胃。日常食療茶飲可參考黃耆紅棗陳皮茶（溫潤補氣而不燥），但須留意禁忌：感冒發熱、咽喉腫痛等實熱症狀期間不宜飲用；黃耆有升提之性，高血壓或正在服用降壓藥者飲用前應先諮詢註冊中醫師。":
          "Eat three regular, sufficiently nourishing meals and avoid long-term dieting. Gentle ingredients such as Chinese yam and jujube are good choices; go easy on raw and cold foods so as not to burden the spleen and stomach. For a daily food-therapy drink, see the Astragalus, Jujube & Aged Tangerine Peel Infusion (gently Qi-tonifying without dryness), but note the cautions: avoid it during colds with fever, sore throat or other excess-heat symptoms, and as astragalus has a lifting nature, people with high blood pressure or on antihypertensive medication should consult a registered TCM practitioner first."
      }
    },
    yangxu: {
      title: "What Is the Yang Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Yang Deficiency is one of the nine TCM constitution types, characterised by low warming Yang and cold extremities. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Yang Deficiency constitution,Yang Deficiency signs,Yang Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 陽虛質": "/ Yang Deficiency",
        "陽虛質是甚麼？": "What is the Yang Deficiency constitution?",
        "陽氣偏弱 · 畏寒肢冷 · Yang Deficiency": "Low Warming Yang · Cold Extremities",
        "陽虛質插圖": "Illustration of the Yang Deficiency constitution",
        "陽虛質是中醫九型體質之一，特點是": "Yang Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "陽氣偏弱 · 畏寒肢冷": "low warming Yang and cold extremities",
        "。手腳常年偏涼、喜熱飲食、精神偏靜，吹風或進入冷氣房間時容易覺得背部發冷。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". Persistently cool hands and feet, a preference for warm food and drinks, a quiet demeanour, and a back that easily feels cold in wind or air-conditioning. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "陽虛質特徵與常見表現": "Features and common signs of the Yang Deficiency constitution",
        "手腳常年偏涼，冬天更明顯": "Hands and feet cool all year, more noticeably in winter",
        "喜歡熱食熱飲，怕吃生冷": "Prefers hot food and drinks, dislikes raw and cold food",
        "吹風或進入冷氣房間，背部容易發冷": "Back easily feels cold in wind or air-conditioning",
        "精神偏靜，不太喜歡活動": "Quiet demeanour, not fond of moving about",
        "陽虛質飲食調養": "Dietary care for the Yang Deficiency constitution",
        "飲食以溫熱、熟食為主，少食生冷瓜果、沙拉與冰飲；可適量使用薑、核桃等溫潤食材，不要一次吃太多燥熱之品。":
          "Favour warm, cooked food and go easy on raw fruit, salads and iced drinks. Warming ingredients such as ginger and walnut can be used in moderation, but avoid eating too many hot, drying foods at once.",
        "乾薑、肉桂、核桃、桂圓": "Dried Ginger, Cinnamon Bark, Walnut, Longan",
        "黑糖乾薑肉桂茶（暖胃溫陽、驅散寒氣）": "Dried Ginger, Cinnamon Bark & Brown Sugar Infusion (warms the stomach and Yang, dispels cold)",
        "禁忌與不適宜人群：本茶性溫熱，陰虛火旺、口乾咽痛或發熱者不宜；孕婦慎用肉桂；糖尿病或需控制血糖者請注意黑糖用量，或改以無糖版本。":
          "Cautions and who should avoid it: This warming infusion is unsuitable for those with Yin-deficiency heat, dry sore throat or fever. Cinnamon should be used with caution in pregnancy, and people with diabetes or managing blood sugar should mind the brown sugar or choose an unsweetened version.",
        "陽虛質起居建議": "Lifestyle guidance for the Yang Deficiency constitution",
        "注意腰腹與足踝保暖，睡前可用溫熱水泡腳15分鐘，少食生冷瓜果與冰飲。":
          "Keep your lower back, abdomen and ankles warm, soak your feet in warm water for 15 minutes before bed, and go easy on raw fruit and iced drinks.",
        "如怕冷伴隨明顯疲倦、體重增加、水腫或月經異常，應求醫檢查甲狀腺功能等可能原因。":
          "If cold sensitivity comes with marked fatigue, weight gain, swelling or menstrual irregularity, see a doctor to check possible causes such as thyroid function.",
        "如何知道自己是否屬於陽虛質？": "How do I know if I have a Yang Deficiency constitution?",
        "陽虛質飲食需要注意甚麼？": "What should I watch in my diet with a Yang Deficiency constitution?",
        "飲食以溫熱、熟食為主，少食生冷瓜果、沙拉與冰飲；可適量使用薑、核桃等溫潤食材，不要一次吃太多燥熱之品。日常食療茶飲可參考黑糖乾薑肉桂茶（暖胃溫陽、驅散寒氣），但須留意禁忌：本茶性溫熱，陰虛火旺、口乾咽痛或發熱者不宜；孕婦慎用肉桂；糖尿病或需控制血糖者請注意黑糖用量，或改以無糖版本。":
          "Favour warm, cooked food and go easy on raw fruit, salads and iced drinks. Warming ingredients such as ginger and walnut can be used in moderation, but avoid eating too many hot, drying foods at once. For a daily food-therapy drink, see the Dried Ginger, Cinnamon Bark & Brown Sugar Infusion (warms the stomach and Yang, dispels cold), but note the cautions: it is unsuitable for those with Yin-deficiency heat, dry sore throat or fever; cinnamon should be used with caution in pregnancy; and people with diabetes or managing blood sugar should mind the brown sugar or choose an unsweetened version."
      }
    },
    yinxu: {
      title: "What Is the Yin Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Yin Deficiency is one of the nine TCM constitution types, characterised by depleted Yin fluids and internal dryness. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Yin Deficiency constitution,Yin Deficiency signs,Yin Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 陰虛質": "/ Yin Deficiency",
        "陰虛質是甚麼？": "What is the Yin Deficiency constitution?",
        "陰液虧少 · 虛熱內生 · Yin Deficiency": "Depleted Yin Fluids · Internal Dryness",
        "陰虛質插圖": "Illustration of the Yin Deficiency constitution",
        "陰虛質是中醫九型體質之一，特點是": "Yin Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "陰液虧少 · 虛熱內生": "depleted Yin fluids and internal dryness-heat",
        "。手足心偏熱、口乾咽燥、夜間偶有盜汗、大便偏乾，性格較急躁或思慮較多。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". Warm palms and soles, a dry mouth and throat, occasional night sweats and dry stools, with a rather impatient temperament or a busy mind. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "陰虛質特徵與常見表現": "Features and common signs of the Yin Deficiency constitution",
        "手足心偏熱，夜晚更覺燥熱": "Warm palms and soles, feeling hotter and drier at night",
        "口乾咽燥，喝水仍覺不足": "Dry mouth and throat that drinking water does not relieve",
        "夜間偶有盜汗，醒後汗止": "Occasional night sweats that stop on waking",
        "大便偏乾，皮膚偏乾": "Dry stools and dry skin",
        "陰虛質飲食調養": "Dietary care for the Yin Deficiency constitution",
        "可選百合、玉竹、銀耳等滋潤食材，飲食清淡；少吃辛辣煎炸、燒烤與濃茶咖啡，不要使用大量溫補食材「補身」。":
          "Choose moistening ingredients such as lily bulb, polygonatum and snow fungus, and keep meals light. Go easy on spicy, fried and grilled food and strong tea or coffee, and do not try to \"build yourself up\" with large amounts of warming tonics.",
        "麥門冬、百合、玉竹、枸杞": "Ophiopogon, Lily Bulb, Polygonatum, Goji Berry",
        "百合麥冬枸杞露（滋陰潤燥、安神生津）": "Lily Bulb, Ophiopogon & Goji Berry Nectar (nourishes Yin, moistens dryness, calms the mind)",
        "禁忌與不適宜人群：麥門冬性微寒，脾胃虛寒、容易腹瀉便溏者不宜多飲；感冒未清、痰多咳嗽期間應暫停滋陰類飲品。":
          "Cautions and who should avoid it: Ophiopogon is slightly cold in nature — those with a cold, weak spleen-stomach or loose stools should drink sparingly. Pause Yin-nourishing drinks during an unresolved cold or a phlegmy cough.",
        "陰虛質起居建議": "Lifestyle guidance for the Yin Deficiency constitution",
        "務必減少熬夜（子時前入睡最為養陰），少吃辛辣煎炸與燒烤，適合靜坐與深呼吸。":
          "Avoid staying up late — sleeping before 11 p.m. best nourishes Yin. Eat less spicy, fried and grilled food; quiet sitting and deep breathing suit you.",
        "如盜汗頻繁、體重下降、持續低熱或咳嗽未癒，應盡快求醫，排除感染或其他疾病。":
          "Frequent night sweats, weight loss, persistent low-grade fever or a cough that will not clear should be seen by a doctor promptly to rule out infection or other illness.",
        "如何知道自己是否屬於陰虛質？": "How do I know if I have a Yin Deficiency constitution?",
        "陰虛質飲食需要注意甚麼？": "What should I watch in my diet with a Yin Deficiency constitution?",
        "可選百合、玉竹、銀耳等滋潤食材，飲食清淡；少吃辛辣煎炸、燒烤與濃茶咖啡，不要使用大量溫補食材「補身」。日常食療茶飲可參考百合麥冬枸杞露（滋陰潤燥、安神生津），但須留意禁忌：麥門冬性微寒，脾胃虛寒、容易腹瀉便溏者不宜多飲；感冒未清、痰多咳嗽期間應暫停滋陰類飲品。":
          "Choose moistening ingredients such as lily bulb, polygonatum and snow fungus, and keep meals light. Go easy on spicy, fried and grilled food and strong tea or coffee, and do not try to \"build yourself up\" with large amounts of warming tonics. For a daily food-therapy drink, see the Lily Bulb, Ophiopogon & Goji Berry Nectar (nourishes Yin, moistens dryness, calms the mind), but note the cautions: ophiopogon is slightly cold in nature, so those with a cold, weak spleen-stomach or loose stools should drink sparingly, and Yin-nourishing drinks should be paused during an unresolved cold or a phlegmy cough."
      }
    },
    tanshi: {
      title: "What Is the Phlegm-Dampness Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Phlegm-Dampness is one of the nine TCM constitution types, characterised by fluid stagnation and a heavy sensation. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Phlegm-Dampness constitution,Phlegm-Dampness signs,Phlegm-Dampness diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 痰濕質": "/ Phlegm-Dampness",
        "痰濕質是甚麼？": "What is the Phlegm-Dampness constitution?",
        "水液停聚 · 體態沈重 · Phlegm-Dampness": "Fluid Stagnation · Heavy Sensation",
        "痰濕質插圖": "Illustration of the Phlegm-Dampness constitution",
        "痰濕質是中醫九型體質之一，特點是": "Phlegm-Dampness is one of the nine constitution types in Chinese medicine, characterised by ",
        "水液停聚 · 體態沈重": "fluid stagnation and a heavy body sensation",
        "。身體易感沉重困倦、面部油脂較多、口中黏膩，梅雨季或潮濕天氣時格外不適。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". A heavy, sluggish body, oilier facial skin and a sticky sensation in the mouth, with particular discomfort in the rainy season or humid weather. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "痰濕質特徵與常見表現": "Features and common signs of the Phlegm-Dampness constitution",
        "身體沉重困倦，不想活動": "Heavy, sluggish body that does not feel like moving",
        "面部油脂較多，口中黏膩": "Oilier facial skin and a sticky mouth",
        "潮濕天氣或梅雨季特別不舒服": "Especially uncomfortable in humid weather or the rainy season",
        "腹部鬆軟，體重容易上升": "Soft abdomen and weight that rises easily",
        "痰濕質飲食調養": "Dietary care for the Phlegm-Dampness constitution",
        "飲食清淡，減少甜膩、油炸與含糖飲品；晚餐不要吃得太飽或太晚，配合規律運動至微出汗。":
          "Keep meals light and cut back on sweet, rich and fried food and sugary drinks. Do not eat dinner too late or too full, and exercise regularly until lightly sweating.",
        "陳皮、茯苓、薏苡仁、蒼朮": "Aged Tangerine Peel, Poria, Coix Seed, Atractylodes",
        "陳皮茯苓炒薏仁茶（健脾化濕、輕身理氣）": "Aged Tangerine Peel, Poria & Roasted Coix Tea (strengthens the spleen, resolves dampness)",
        "禁忌與不適宜人群：薏苡仁傳統上孕婦忌用，懷孕期間請勿飲用；陰虛津虧、口乾便秘者亦不宜長期大量飲用化濕茶飲。":
          "Cautions and who should avoid it: Coix seed is traditionally contraindicated in pregnancy — do not drink this tea if pregnant. Those with Yin-fluid deficiency, dry mouth or constipation should also avoid long-term, heavy use of dampness-resolving teas.",
        "痰濕質起居建議": "Lifestyle guidance for the Phlegm-Dampness constitution",
        "飲食宜清淡少甜膩，居住環境保持通風乾燥，每週維持三至四次微出汗的有氧運動。":
          "Favour light meals low in sweetness and richness, keep your living space airy and dry, and maintain aerobic exercise to a light sweat three to four times a week.",
        "如體重短期明顯上升、出現水腫、氣喘或睡眠窒息徵狀，應求醫評估代謝與心肺狀況。":
          "Marked short-term weight gain, swelling, breathlessness or signs of sleep apnoea should be assessed by a doctor for metabolic and cardiopulmonary health.",
        "如何知道自己是否屬於痰濕質？": "How do I know if I have a Phlegm-Dampness constitution?",
        "痰濕質飲食需要注意甚麼？": "What should I watch in my diet with a Phlegm-Dampness constitution?",
        "飲食清淡，減少甜膩、油炸與含糖飲品；晚餐不要吃得太飽或太晚，配合規律運動至微出汗。日常食療茶飲可參考陳皮茯苓炒薏仁茶（健脾化濕、輕身理氣），但須留意禁忌：薏苡仁傳統上孕婦忌用，懷孕期間請勿飲用；陰虛津虧、口乾便秘者亦不宜長期大量飲用化濕茶飲。":
          "Keep meals light and cut back on sweet, rich and fried food and sugary drinks. Do not eat dinner too late or too full, and exercise regularly until lightly sweating. For a daily food-therapy drink, see the Aged Tangerine Peel, Poria & Roasted Coix Tea (strengthens the spleen, resolves dampness), but note the cautions: coix seed is traditionally contraindicated in pregnancy, so do not drink it if pregnant, and those with Yin-fluid deficiency, dry mouth or constipation should avoid long-term, heavy use of dampness-resolving teas."
      }
    },
    shire: {
      title: "What Is the Damp-Heat Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Damp-Heat is one of the nine TCM constitution types, characterised by internal damp-heat and oily, blemish-prone skin. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Damp-Heat constitution,Damp-Heat signs,Damp-Heat diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 濕熱質": "/ Damp-Heat",
        "濕熱質是甚麼？": "What is the Damp-Heat constitution?",
        "濕熱內蘊 · 易生面垢 · Damp-Heat": "Internal Damp-Heat · Oily & Irritable",
        "濕熱質插圖": "Illustration of the Damp-Heat constitution",
        "濕熱質是中醫九型體質之一，特點是": "Damp-Heat is one of the nine constitution types in Chinese medicine, characterised by ",
        "濕熱內蘊 · 易生面垢": "internal damp-heat and skin prone to oil and blemishes",
        "。面鼻易出油光、口苦口乾、身重困倦、大便黏滯或偏乾，情緒較易煩躁。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". An oily, shiny face and nose, a bitter or dry taste in the mouth, heaviness and sluggishness, sticky or dry stools, and easily irritated emotions. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "濕熱質特徵與常見表現": "Features and common signs of the Damp-Heat constitution",
        "面鼻容易出油光，易生痘痘粉刺": "Oily, shiny face and nose, prone to spots and blackheads",
        "口苦口乾，口氣較重": "Bitter, dry mouth and stronger breath",
        "身重困倦，大便黏滯不暢": "Heavy, sluggish body and sticky, unsatisfying stools",
        "情緒較易煩躁，怕濕熱天氣": "Easily irritated, dislikes hot and humid weather",
        "濕熱質飲食調養": "Dietary care for the Damp-Heat constitution",
        "減少辛辣油膩、煎炸與酒精，飲食清淡多蔬果；不要因為「濕熱」便長期大量喝寒涼涼茶，以免傷脾胃。":
          "Cut back on spicy, greasy and fried food and alcohol; keep meals light with plenty of vegetables and fruit. Do not drink large amounts of cold herbal teas long-term just because of \"damp-heat\" — that can burden the spleen and stomach.",
        "荷葉、淡竹葉、赤小豆、甘草": "Lotus Leaf, Bamboo Leaf, Adzuki Bean, Licorice",
        "荷葉赤小豆甘草飲（清熱利濕、舒緩燥熱）": "Lotus Leaf, Adzuki Bean & Licorice Infusion (clears heat, drains dampness)",
        "禁忌與不適宜人群：本飲性偏寒涼，脾胃虛寒、容易腹瀉及孕婦慎用；甘草不宜長期大量服用，高血壓、心腎功能不全或正服用利尿劑者飲用前應先諮詢醫護人員。":
          "Cautions and who should avoid it: This cooling infusion should be used with caution by those with a cold, weak spleen-stomach, loose stools, or during pregnancy. Licorice is not for long-term heavy use — people with hypertension, heart or kidney conditions, or on diuretics should seek medical advice first.",
        "濕熱質起居建議": "Lifestyle guidance for the Damp-Heat constitution",
        "戒除煙酒與辛辣油膩，穿著透氣棉麻衣物，避免在濕熱環境中長時間停留。":
          "Avoid smoking, alcohol and spicy, greasy food; wear breathable cotton or linen, and avoid staying long in hot, humid environments.",
        "如皮膚問題反覆嚴重、尿道灼熱尿色深、黃疸或持續發熱，應盡快求醫，不要只依靠茶飲處理。":
          "Recurring severe skin problems, burning urination with dark urine, jaundice or persistent fever should be seen by a doctor promptly — do not rely on teas alone.",
        "如何知道自己是否屬於濕熱質？": "How do I know if I have a Damp-Heat constitution?",
        "濕熱質飲食需要注意甚麼？": "What should I watch in my diet with a Damp-Heat constitution?",
        "減少辛辣油膩、煎炸與酒精，飲食清淡多蔬果；不要因為「濕熱」便長期大量喝寒涼涼茶，以免傷脾胃。日常食療茶飲可參考荷葉赤小豆甘草飲（清熱利濕、舒緩燥熱），但須留意禁忌：本飲性偏寒涼，脾胃虛寒、容易腹瀉及孕婦慎用；甘草不宜長期大量服用，高血壓、心腎功能不全或正服用利尿劑者飲用前應先諮詢醫護人員。":
          "Cut back on spicy, greasy and fried food and alcohol; keep meals light with plenty of vegetables and fruit. Do not drink large amounts of cold herbal teas long-term just because of \"damp-heat\" — that can burden the spleen and stomach. For a daily food-therapy drink, see the Lotus Leaf, Adzuki Bean & Licorice Infusion (clears heat, drains dampness), but note the cautions: this cooling infusion should be used with caution by those with a cold, weak spleen-stomach, loose stools, or during pregnancy, and licorice is not for long-term heavy use — people with hypertension, heart or kidney conditions, or on diuretics should seek medical advice first."
      }
    },
    xueyu: {
      title: "What Is the Blood Stasis Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Blood Stasis is one of the nine TCM constitution types, characterised by sluggish circulation and a dull complexion. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Blood Stasis constitution,Blood Stasis signs,Blood Stasis diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 血瘀質": "/ Blood Stasis",
        "血瘀質是甚麼？": "What is the Blood Stasis constitution?",
        "血行不暢 · 膚色偏暗 · Blood Stasis": "Sluggish Circulation · Dull Tone",
        "血瘀質插圖": "Illustration of the Blood Stasis constitution",
        "血瘀質是中醫九型體質之一，特點是": "Blood Stasis is one of the nine constitution types in Chinese medicine, characterised by ",
        "血行不暢 · 膚色偏暗": "sluggish circulation and a dull complexion",
        "。膚色偏暗沉、眼周易有黑眼圈、肩頸或身體局部偶有固定痠痛感，健忘。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". A dull complexion, dark circles around the eyes, occasional fixed soreness in the neck, shoulders or elsewhere in the body, and forgetfulness. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "血瘀質特徵與常見表現": "Features and common signs of the Blood Stasis constitution",
        "膚色偏暗沉，唇色偏暗": "Dull complexion and darker lips",
        "眼周容易有黑眼圈": "Prone to dark circles around the eyes",
        "肩頸或身體局部有固定痠痛感": "Fixed soreness in the neck, shoulders or a specific part of the body",
        "容易健忘，精神不集中": "Forgetful and hard to concentrate",
        "血瘀質飲食調養": "Dietary care for the Blood Stasis constitution",
        "飲食均衡，適量山楂、玫瑰花等食材；避免長期久坐不動，配合伸展與散步促進循環。":
          "Eat a balanced diet, with ingredients such as hawthorn and rosebud in moderation. Avoid sitting still for long stretches; stretching and walking help circulation.",
        "山楂、玫瑰花、丹參、洛神花": "Hawthorn Berry, Rosebud, Salvia Root, Hibiscus",
        "洛神山楂玫瑰飲（活血理氣、疏通經絡）": "Hibiscus, Hawthorn & Rosebud Infusion (moves blood and Qi)",
        "禁忌與不適宜人群：本飲有活血行氣之效，孕婦忌用，月經量多者經期應暫停；山楂與洛神花味酸，胃酸過多或胃潰瘍者不宜空腹飲用。":
          "Cautions and who should avoid it: This blood-moving infusion is contraindicated in pregnancy and should be paused during heavy menstrual flow. Hawthorn and hibiscus are sour — those with excess stomach acid or gastric ulcers should not drink it on an empty stomach.",
        "血瘀質起居建議": "Lifestyle guidance for the Blood Stasis constitution",
        "避免久坐不動，每工作一小時站起伸展肩頸，保持心情舒暢、忌生悶氣。":
          "Avoid prolonged sitting; stand up every working hour to stretch your neck and shoulders, and keep your mood flowing freely rather than bottling things up.",
        "如出現不明原因瘀斑、固定位置持續疼痛、胸痛或月經量異常，應盡快求醫檢查。":
          "Unexplained bruising, persistent pain in a fixed spot, chest pain or abnormal menstrual flow should be checked by a doctor promptly.",
        "如何知道自己是否屬於血瘀質？": "How do I know if I have a Blood Stasis constitution?",
        "血瘀質飲食需要注意甚麼？": "What should I watch in my diet with a Blood Stasis constitution?",
        "飲食均衡，適量山楂、玫瑰花等食材；避免長期久坐不動，配合伸展與散步促進循環。日常食療茶飲可參考洛神山楂玫瑰飲（活血理氣、疏通經絡），但須留意禁忌：本飲有活血行氣之效，孕婦忌用，月經量多者經期應暫停；山楂與洛神花味酸，胃酸過多或胃潰瘍者不宜空腹飲用。":
          "Eat a balanced diet, with ingredients such as hawthorn and rosebud in moderation. Avoid sitting still for long stretches; stretching and walking help circulation. For a daily food-therapy drink, see the Hibiscus, Hawthorn & Rosebud Infusion (moves blood and Qi), but note the cautions: this blood-moving infusion is contraindicated in pregnancy and should be paused during heavy menstrual flow, and as hawthorn and hibiscus are sour, those with excess stomach acid or gastric ulcers should not drink it on an empty stomach."
      }
    },
    qiyu: {
      title: "What Is the Qi Stagnation Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Qi Stagnation is one of the nine TCM constitution types, characterised by constrained Qi and a sensitive, pensive nature. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Qi Stagnation constitution,Qi Stagnation signs,Qi Stagnation diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 氣鬱質": "/ Qi Stagnation",
        "氣鬱質是甚麼？": "What is the Qi Stagnation constitution?",
        "氣機鬱滯 · 敏感多慮 · Qi Stagnation": "Constrained Qi · Sensitive & Pensive",
        "氣鬱質插圖": "Illustration of the Qi Stagnation constitution",
        "氣鬱質是中醫九型體質之一，特點是": "Qi Stagnation is one of the nine constitution types in Chinese medicine, characterised by ",
        "氣機鬱滯 · 敏感多慮": "constrained Qi and a sensitive, pensive nature",
        "。情緒容易受環境影響、常不自覺嘆氣、胸脅或胃脘偶有脹悶感，入睡前思緒紛飛。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". Emotions easily affected by surroundings, frequent unconscious sighing, occasional fullness in the chest, ribs or stomach, and racing thoughts before sleep. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "氣鬱質特徵與常見表現": "Features and common signs of the Qi Stagnation constitution",
        "情緒容易受環境影響，敏感多慮": "Emotions easily affected by surroundings; sensitive and pensive",
        "常不自覺嘆氣，胸脅脹悶": "Frequent unconscious sighing and fullness in the chest and ribs",
        "胃脘偶有脹悶，食慾受情緒影響": "Occasional stomach fullness; appetite affected by mood",
        "入睡前思緒紛飛，難以放鬆": "Racing thoughts before sleep, hard to relax",
        "氣鬱質飲食調養": "Dietary care for the Qi Stagnation constitution",
        "飲食定時，適量佛手、玫瑰花、陳皮等芳香理氣食材；減少咖啡因與酒精，不要以暴食紓解壓力。":
          "Eat at regular times, with aromatic Qi-moving ingredients such as finger citron, rosebud and aged tangerine peel in moderation. Cut back on caffeine and alcohol, and do not use binge eating to relieve stress.",
        "佛手、玫瑰花、陳皮、合歡皮": "Finger Citron, Rosebud, Aged Tangerine Peel, Albizia Bark",
        "佛手玫瑰陳皮舒肝茶（疏肝解鬱、寬胸理氣）": "Finger Citron, Rosebud & Tangerine Peel Tea (soothes the liver, eases constraint)",
        "禁忌與不適宜人群：玫瑰花有活血之效，孕婦及月經量多者慎用；本茶以行氣為主，氣虛乏力明顯者不宜長期大量飲用。":
          "Cautions and who should avoid it: Rosebud moves blood — use with caution in pregnancy or with heavy menstrual flow. As this tea mainly moves Qi, those with marked Qi deficiency and fatigue should avoid long-term heavy use.",
        "氣鬱質起居建議": "Lifestyle guidance for the Qi Stagnation constitution",
        "多接觸自然山林與陽光，培養書寫、茶道或音樂等靜心嗜好，睡前遠離螢幕。":
          "Spend more time in nature and sunlight, cultivate calming pastimes such as journaling, tea or music, and keep away from screens before bed.",
        "如情緒低落或焦慮持續影響生活、睡眠與工作，甚至出現傷害自己的念頭，請立即尋求專業協助或致電緊急服務。":
          "If low mood or anxiety persistently affects your life, sleep and work — or if thoughts of harming yourself arise — seek professional help immediately or call emergency services.",
        "如何知道自己是否屬於氣鬱質？": "How do I know if I have a Qi Stagnation constitution?",
        "氣鬱質飲食需要注意甚麼？": "What should I watch in my diet with a Qi Stagnation constitution?",
        "飲食定時，適量佛手、玫瑰花、陳皮等芳香理氣食材；減少咖啡因與酒精，不要以暴食紓解壓力。日常食療茶飲可參考佛手玫瑰陳皮舒肝茶（疏肝解鬱、寬胸理氣），但須留意禁忌：玫瑰花有活血之效，孕婦及月經量多者慎用；本茶以行氣為主，氣虛乏力明顯者不宜長期大量飲用。":
          "Eat at regular times, with aromatic Qi-moving ingredients such as finger citron, rosebud and aged tangerine peel in moderation. Cut back on caffeine and alcohol, and do not use binge eating to relieve stress. For a daily food-therapy drink, see the Finger Citron, Rosebud & Tangerine Peel Tea (soothes the liver, eases constraint), but note the cautions: rosebud moves blood, so use it with caution in pregnancy or with heavy menstrual flow, and as this tea mainly moves Qi, those with marked Qi deficiency and fatigue should avoid long-term heavy use."
      }
    },
    tebing: {
      title: "What Is the Inherited Special Constitution? Signs & Dietary Care | ZHIJI",
      desc: "The Inherited Special type is one of the nine TCM constitution types, characterised by innate sensitivity and reactivity. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Inherited Special constitution,sensitive constitution signs,sensitive constitution diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 特稟質": "/ Inherited Special",
        "特稟質是甚麼？": "What is the Inherited Special constitution?",
        "先天敏感 · 易受外邪 · Inherited Special": "Innate Sensitivity · Reactive",
        "特稟質插圖": "Illustration of the Inherited Special constitution",
        "特稟質是中醫九型體質之一，特點是": "The Inherited Special type is one of the nine constitution types in Chinese medicine, characterised by ",
        "先天敏感 · 易受外邪": "innate sensitivity and reactivity to external triggers",
        "。對季節交替、花粉、塵蟎或特定食物較為敏感，晨起偶有打噴嚏、鼻癢或皮膚泛紅。體質是一種傾向，並非疾病診斷；一個人可以同時有主體質與兼夾傾向，亦會隨飲食、作息與節氣逐漸變化。":
          ". Sensitivity to seasonal change, pollen, dust mites or specific foods, with occasional morning sneezing, an itchy nose or reddened skin. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "特稟質特徵與常見表現": "Features and common signs of the Inherited Special constitution",
        "對季節交替、花粉、塵蟎較敏感": "Sensitive to seasonal change, pollen and dust mites",
        "晨起打噴嚏、鼻癢流鼻水": "Morning sneezing, itchy nose and runny nose",
        "皮膚容易泛紅、起風團": "Skin that easily reddens or breaks out in hives",
        "對特定食物或氣味反應較大": "Stronger reactions to specific foods or smells",
        "特稟質飲食調養": "Dietary care for the Inherited Special constitution",
        "飲食力求單純天然，留意自己的過敏原並避免接觸；新食材先少量試食，不要一次試多種。":
          "Keep your diet simple and natural, note your own allergens and avoid them. Try new ingredients in small amounts first, and do not try several at once.",
        "紫蘇葉、防風、烏梅、甘草": "Perilla Leaf, Saposhnikovia, Smoked Plum, Licorice",
        "紫蘇烏梅甘草飲（固表斂氣、溫潤護衛）": "Perilla Leaf, Smoked Plum & Licorice Infusion (supports the defensive Qi)",
        "禁忌與不適宜人群：特稟質人士對食材較敏感，首次飲用宜先少量試飲、無不適才續用；如已知對紫蘇或相關食材過敏，請勿飲用。甘草亦不宜長期大量服用。":
          "Cautions and who should avoid it: People with this sensitive constitution should trial a small amount first and continue only if well tolerated; do not drink if you are known to be allergic to perilla or related ingredients. Licorice is likewise not for long-term heavy use.",
        "特稟質起居建議": "Lifestyle guidance for the Inherited Special constitution",
        "居室勤換洗寢具、保持潔淨，換季時注意頭頸保暖並配戴口罩，飲食力求單純天然。":
          "Change and wash bedding often and keep your room clean; in seasonal transitions keep your head and neck warm and wear a mask, and keep your diet simple and natural.",
        "如出現呼吸困難、嘴唇腫脹、全身風團等嚴重過敏反應，請立即求醫或致電緊急服務；反覆鼻過敏或濕疹亦應求醫跟進。":
          "Difficulty breathing, swollen lips or hives all over the body are signs of a severe allergic reaction — seek medical care immediately or call emergency services. Recurring allergic rhinitis or eczema should also be followed up by a doctor.",
        "如何知道自己是否屬於特稟質？": "How do I know if I have an Inherited Special constitution?",
        "特稟質飲食需要注意甚麼？": "What should I watch in my diet with an Inherited Special constitution?",
        "飲食力求單純天然，留意自己的過敏原並避免接觸；新食材先少量試食，不要一次試多種。日常食療茶飲可參考紫蘇烏梅甘草飲（固表斂氣、溫潤護衛），但須留意禁忌：特稟質人士對食材較敏感，首次飲用宜先少量試飲、無不適才續用；如已知對紫蘇或相關食材過敏，請勿飲用。甘草亦不宜長期大量服用。":
          "Keep your diet simple and natural, note your own allergens and avoid them. Try new ingredients in small amounts first, and do not try several at once. For a daily food-therapy drink, see the Perilla Leaf, Smoked Plum & Licorice Infusion (supports the defensive Qi), but note the cautions: people with this sensitive constitution should trial a small amount first and continue only if well tolerated, do not drink it if you are known to be allergic to perilla or related ingredients, and licorice is likewise not for long-term heavy use."
      }
    }
  };

  function pageSlug() {
    var m = window.location.pathname.match(/(pinghe|qixu|yangxu|yinxu|tanshi|shire|xueyu|qiyu|tebing)\.html$/);
    return m ? m[1] : null;
  }

  var slug = pageSlug();
  var page = slug ? PAGES[slug] : null;
  var dict = {};
  var k;
  for (k in SHARED) dict[k] = SHARED[k];
  if (page) for (k in page.strings) dict[k] = page.strings[k];
  var attrDict = {};
  for (k in ATTR_SHARED) attrDict[k] = ATTR_SHARED[k];
  if (page) for (k in page.strings) attrDict[k] = page.strings[k];

  var originals = [];
  var applied = false;
  var origTitle = document.title;
  var origLang = document.documentElement.lang || "zh-Hant";
  var metaSelectors = [
    'meta[name="description"]', 'meta[name="keywords"]',
    'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:locale"]',
    'meta[name="twitter:title"]', 'meta[name="twitter:description"]'
  ];
  var origMeta = metaSelectors.map(function (sel) {
    var el = document.querySelector(sel);
    return el ? el.getAttribute("content") : null;
  });

  function setMeta(sel, value) {
    var el = document.querySelector(sel);
    if (el && value != null) el.setAttribute("content", value);
  }

  function translate() {
    if (applied || !page) return;
    applied = true;
    document.documentElement.lang = "en";
    document.title = page.title;
    setMeta('meta[name="description"]', page.desc);
    setMeta('meta[name="keywords"]', page.keywords);
    setMeta('meta[property="og:title"]', page.title);
    setMeta('meta[property="og:description"]', page.desc);
    setMeta('meta[property="og:locale"]', "en_HK");
    setMeta('meta[name="twitter:title"]', page.title);
    setMeta('meta[name="twitter:description"]', page.desc);

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p || p.nodeName === "SCRIPT" || p.nodeName === "STYLE") return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      var key = node.nodeValue.trim();
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        originals.push({ node: node, value: node.nodeValue });
        node.nodeValue = dict[key];
      }
    }
    var attrEls = document.querySelectorAll("[alt], [aria-label]");
    for (var i = 0; i < attrEls.length; i++) {
      ["alt", "aria-label"].forEach(function (attr) {
        var v = attrEls[i].getAttribute(attr);
        if (v && Object.prototype.hasOwnProperty.call(attrDict, v)) {
          originals.push({ el: attrEls[i], attr: attr, value: v });
          attrEls[i].setAttribute(attr, attrDict[v]);
        }
      });
    }
  }

  function restore() {
    if (!applied) return;
    applied = false;
    document.documentElement.lang = origLang;
    document.title = origTitle;
    metaSelectors.forEach(function (sel, i) { setMeta(sel, origMeta[i]); });
    originals.forEach(function (o) {
      if (o.node) o.node.nodeValue = o.value;
      else if (o.el) o.el.setAttribute(o.attr, o.value);
    });
    originals = [];
  }

  function applyLanguage() {
    var lang = null;
    try { lang = window.localStorage.getItem(LANG_KEY); } catch (e) { lang = null; }
    if (lang === "en") translate();
    else restore();
  }


  /* ==================== 頁首工具列與頁尾（跟首頁一致） ==================== */
  var THEME_KEY = "zhiji_pref_theme_v1";
  var HOME_URL = "https://www.knowmybodyconstitution.com/";
  var SUPABASE_URL = "https://qupygyommswmumnwndhf.supabase.co";
  var SUPABASE_PUBLISHABLE_KEY = "sb_publishable_S9B7Xk5f0mNG71y9BEk_9w_1xIR0Zr1";
  /* 搜尋資料與主站 constitutionsData 搜尋欄位一致，結果連去對應體質獨立頁 */
  var SEARCH_DATA = [{"id": "pinghe", "numeral": "壹", "numeralEn": "I", "name": "平和質", "nameEn": "Balanced (Pinghe)", "tendency": "陰陽調和 · 氣血充盈", "tendencyEn": "Yin-Yang Harmony · Abundant Qi & Blood", "traits": "面色潤澤、精力充沛、睡眠安穩、寒熱適中，對自然環境與季節變化適應力佳。", "traitsEn": "Lustrous complexion, steady energy, restful sleep, balanced thermal tolerance, and strong adaptability across seasons.", "herb": "茯苓、山藥、芡實、蓮子", "herbEn": "Poria, Chinese Yam, Euryale Seed, Lotus Seed", "tea": "四神平補溫飲（茯苓、山藥、芡實、蓮子）", "teaEn": "Four-Spirit Harmonizing Broth (Poria, Yam, Euryale, Lotus Seed)", "searchKeywords": "精力充沛 睡眠安穩 適應力強 正常 健康 均衡", "searchKeywordsEn": "energetic good sleep adaptable normal healthy balanced", "lifestyle": "順應四時作息，飲食有節、不過飽過飢，維持適度伸展與散步即可。", "lifestyleEn": "Follow seasonal sleep rhythms, eat moderately on schedule, and maintain daily walks or gentle stretching."}, {"id": "qixu", "numeral": "貳", "numeralEn": "II", "name": "氣虛質", "nameEn": "Qi Deficiency", "tendency": "元氣不足 · 易感疲乏", "tendencyEn": "Low Vital Qi · Easily Fatigued", "traits": "說話聲音偏低、容易疲倦乏力、稍微活動便易出汗，換季時較容易受風寒。", "traitsEn": "Soft voice, prone to fatigue and shortness of breath, sweats easily upon mild exertion, sensitive to seasonal drafts.", "herb": "黃耆、黨參、白朮、紅棗、陳皮", "herbEn": "Astragalus, Codonopsis, Atractylodes, Jujube, Aged Tangerine Peel", "tea": "黃耆紅棗陳皮茶（溫潤補氣而不燥）", "teaEn": "Astragalus, Jujube & Aged Tangerine Peel Infusion", "searchKeywords": "疲倦 乏力 氣短 容易感冒 自汗 聲音低 無力 易累", "searchKeywordsEn": "fatigue tired shortness of breath frequent colds spontaneous sweating low voice weak stamina", "lifestyle": "避免過度勞累與大汗淋漓，適合八段錦、太極或慢走等和緩運動，午間可小憩15分鐘。", "lifestyleEn": "Avoid overexertion and heavy sweating; practice Baduanjin, Tai Chi, or brisk walking, plus a 15-min midday rest."}, {"id": "yangxu", "numeral": "參", "numeralEn": "III", "name": "陽虛質", "nameEn": "Yang Deficiency", "tendency": "陽氣偏弱 · 畏寒肢冷", "tendencyEn": "Low Warming Yang · Cold Extremities", "traits": "手腳常年偏涼、喜熱飲食、精神偏靜，吹風或進入冷氣房間時容易覺得背部發冷。", "traitsEn": "Persistently cool hands and feet, prefers warm food and drinks, quiet demeanor, sensitive to air-conditioning on the back.", "herb": "乾薑、肉桂、核桃、桂圓", "herbEn": "Dried Ginger, Cinnamon Bark, Walnut, Longan", "tea": "黑糖乾薑肉桂茶（暖胃溫陽、驅散寒氣）", "teaEn": "Dried Ginger, Cinnamon Bark & Brown Sugar Infusion", "searchKeywords": "手腳冰冷 畏寒 怕冷 腰膝冷 背冷 冷氣房 大便稀溏 凍手凍腳", "searchKeywordsEn": "cold hands cold feet chills aversion to cold cold limbs cold sensitivity air conditioning", "lifestyle": "注意腰腹與足踝保暖，睡前可用溫熱水泡腳15分鐘，少食生冷瓜果與冰飲。", "lifestyleEn": "Keep lower back and ankles warm, soak feet in warm water for 15 mins before bed, and avoid iced drinks."}, {"id": "yinxu", "numeral": "肆", "numeralEn": "IV", "name": "陰虛質", "nameEn": "Yin Deficiency", "tendency": "陰液虧少 · 虛熱內生", "tendencyEn": "Depleted Yin Fluids · Internal Dryness", "traits": "手足心偏熱、口乾咽燥、夜間偶有盜汗、大便偏乾，性格較急躁或思慮較多。", "traitsEn": "Warm palms and soles, dry mouth and throat, occasional night sweats, dry stools, and a brisk or restless temperament.", "herb": "麥門冬、百合、玉竹、枸杞", "herbEn": "Ophiopogon, Lily Bulb, Polygonatum, Goji Berry", "tea": "百合麥冬枸杞露（滋陰潤燥、安神生津）", "teaEn": "Lily Bulb, Ophiopogon & Goji Berry Nectar", "searchKeywords": "手足心熱 口乾 盜汗 失眠 大便乾 潮熱 皮膚乾 燥熱", "searchKeywordsEn": "hot palms dry mouth night sweats insomnia constipation hot flashes dry skin restlessness", "lifestyle": "務必減少熬夜（子時前入睡最為養陰），少吃辛辣煎炸與燒烤，適合靜坐與深呼吸。", "lifestyleEn": "Sleep before 11 PM to replenish Yin, minimize spicy or grilled foods, and practice quiet breathing."}, {"id": "tanshi", "numeral": "伍", "numeralEn": "V", "name": "痰濕質", "nameEn": "Phlegm-Dampness", "tendency": "水液停聚 · 體態沈重", "tendencyEn": "Fluid Stagnation · Heavy Sensation", "traits": "身體易感沉重困倦、面部油脂較多、口中黏膩，梅雨季或潮濕天氣時格外不適。", "traitsEn": "Heavy, sluggish limbs, oily facial skin, sticky sensation in the mouth, heightened discomfort in humid weather.", "herb": "陳皮、茯苓、薏苡仁、蒼朮", "herbEn": "Aged Tangerine Peel, Poria, Coix Seed, Atractylodes", "tea": "陳皮茯苓炒薏仁茶（健脾化濕、輕身理氣）", "teaEn": "Aged Tangerine Peel, Poria & Roasted Coix Tea", "searchKeywords": "肥胖 水腫 痰多 身體沉重 困倦 口黏 油膩 濕重", "searchKeywordsEn": "obesity weight gain edema phlegm heavy body drowsiness sticky mouth dampness", "lifestyle": "飲食宜清淡少甜膩，居住環境保持通風乾燥，每週維持三至四次微出汗的有氧運動。", "lifestyleEn": "Favor light meals low in sugar and grease, keep living spaces airy, and exercise 3–4 times weekly."}, {"id": "shire", "numeral": "陸", "numeralEn": "VI", "name": "濕熱質", "nameEn": "Damp-Heat", "tendency": "濕熱內蘊 · 易生面垢", "tendencyEn": "Internal Damp-Heat · Oily & Irritable", "traits": "面鼻易出油光、口苦口乾、身重困倦、大便黏滯或偏乾，情緒較易煩躁。", "traitsEn": "Shiny oily T-zone, bitter or dry taste in the mouth, sluggish heaviness, sticky stools, and irritability.", "herb": "荷葉、淡竹葉、赤小豆、甘草", "herbEn": "Lotus Leaf, Bamboo Leaf, Adzuki Bean, Licorice", "tea": "荷葉赤小豆甘草飲（清熱利濕、舒緩燥熱）", "teaEn": "Lotus Leaf, Adzuki Bean & Licorice Infusion", "searchKeywords": "口苦 痘痘 痤瘡 出油 面油 大便黏 尿黃 煩躁 濕熱", "searchKeywordsEn": "bitter taste acne oily skin pimples sticky stool dark urine irritability damp heat", "lifestyle": "戒除煙酒與辛辣油膩，穿著透氣棉麻衣物，避免在濕熱環境中長時間停留。", "lifestyleEn": "Avoid smoking, alcohol, and spicy or fried foods; wear breathable linen or cotton and avoid prolonged heat exposure."}, {"id": "xueyu", "numeral": "柒", "numeralEn": "VII", "name": "血瘀質", "nameEn": "Blood Stasis", "tendency": "血行不暢 · 膚色偏暗", "tendencyEn": "Sluggish Circulation · Dull Tone", "traits": "膚色偏暗沉、眼周易有黑眼圈、肩頸或身體局部偶有固定痠痛感，健忘。", "traitsEn": "Dull complexion, dark under-eye circles, localized stiffness or fixed soreness in shoulders and neck.", "herb": "山楂、玫瑰花、丹參、洛神花", "herbEn": "Hawthorn Berry, Rosebud, Salvia Root, Hibiscus", "tea": "洛神山楂玫瑰飲（活血理氣、疏通經絡）", "teaEn": "Hibiscus, Hawthorn & Rosebud Infusion", "searchKeywords": "黑眼圈 痛經 刺痛 固定痛 瘀斑 膚色暗沉 健忘 唇色暗", "searchKeywordsEn": "dark circles bruising stabbing pain fixed pain dull complexion dark spots dysmenorrhea forgetfulness", "lifestyle": "避免久坐不動，每工作一小時站起伸展肩頸，保持心情舒暢、忌生悶氣。", "lifestyleEn": "Avoid prolonged sitting; stand and stretch shoulders every hour and keep emotions flowing freely."}, {"id": "qiyu", "numeral": "捌", "numeralEn": "VIII", "name": "氣鬱質", "nameEn": "Qi Stagnation", "tendency": "氣機鬱滯 · 敏感多慮", "tendencyEn": "Constrained Qi · Sensitive & Pensive", "traits": "情緒容易受環境影響、常不自覺嘆氣、胸脅或胃脘偶有脹悶感，入睡前思緒紛飛。", "traitsEn": "Emotionally sensitive to surroundings, frequent sighing, fullness in chest or ribs, racing thoughts before sleep.", "herb": "佛手、玫瑰花、陳皮、合歡皮", "herbEn": "Finger Citron, Rosebud, Aged Tangerine Peel, Albizia Bark", "tea": "佛手玫瑰陳皮舒肝茶（疏肝解鬱、寬胸理氣）", "teaEn": "Finger Citron, Rosebud & Tangerine Peel Tea", "searchKeywords": "憂鬱 焦慮 情緒低落 嘆氣 胸悶 脹悶 失眠 多慮 壓力", "searchKeywordsEn": "depression anxiety low mood sighing chest tightness stress insomnia overthinking", "lifestyle": "多接觸自然山林與陽光，培養書寫、茶道或音樂等靜心嗜好，睡前遠離螢幕。", "lifestyleEn": "Spend time in sunlight and nature, cultivate journaling or tea rituals, and unplug before bedtime."}, {"id": "tebing", "numeral": "玖", "numeralEn": "IX", "name": "特稟質", "nameEn": "Inherited Special", "tendency": "先天敏感 · 易受外邪", "tendencyEn": "Innate Sensitivity · Reactive", "traits": "對季節交替、花粉、塵蟎或特定食物較為敏感，晨起偶有打噴嚏、鼻癢或皮膚泛紅。", "traitsEn": "Sensitive to seasonal shifts, pollen, dust, or specific foods; prone to morning sneezing or skin redness.", "herb": "紫蘇葉、防風、烏梅、甘草", "herbEn": "Perilla Leaf, Saposhnikovia, Smoked Plum, Licorice", "tea": "紫蘇烏梅甘草飲（固表斂氣、溫潤護衛）", "teaEn": "Perilla Leaf, Smoked Plum & Licorice Infusion", "searchKeywords": "過敏 鼻敏感 打噴嚏 蕁麻疹 皮膚敏感 花粉 塵蟎 氣喘 易敏感", "searchKeywordsEn": "allergy allergic sneezing hives sensitive skin pollen dust mites asthma reactive", "lifestyle": "居室勤換洗寢具、保持潔淨，換季時注意頭頸保暖並配戴口罩，飲食力求單純天然。", "lifestyleEn": "Keep bedding fresh, protect neck and airways during seasonal transitions, and favor simple whole foods."}];

  function curLang() {
    try { return window.localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh"; }
    catch (e) { return "zh"; }
  }
  function isEn() { return curLang() === "en"; }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  var toastTimer = null;
  function showToast(message) {
    var box = document.getElementById("toastBox");
    var text = document.getElementById("toastText");
    if (!box || !text) return;
    text.textContent = message;
    box.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.add("hidden"); }, 2800);
  }

  /* ---- 日夜：跟主站 zhiji_pref_theme_v1，未設定時跟系統 ---- */
  function effectiveDark() {
    var root = document.documentElement;
    if (root.classList.contains("dark")) return true;
    if (root.classList.contains("light")) return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function applyThemeUI() {
    var dark = effectiveDark();
    var moon = document.getElementById("themeIconMoon");
    var sun = document.getElementById("themeIconSun");
    var btn = document.getElementById("themeToggleBtn");
    var meta = document.getElementById("metaThemeColor");
    if (moon) moon.classList.toggle("hidden", dark);
    if (sun) sun.classList.toggle("hidden", !dark);
    if (meta) meta.setAttribute("content", dark ? "#181715" : "#EAE8E3");
    if (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("title", dark
        ? (isEn() ? "Switch to Light Mode" : "切換至日間模式")
        : (isEn() ? "Switch to Dark Mode" : "切換至夜間模式"));
    }
  }
  function setTheme(dark, notify) {
    var root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    try { window.localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) {}
    applyThemeUI();
    if (notify) {
      showToast(dark
        ? (isEn() ? "Switched to Night Mode" : "已切換至夜間模式")
        : (isEn() ? "Switched to Daylight Mode" : "已切換至日間模式"));
    }
  }
  function applyStoredTheme() {
    var saved = null;
    try { saved = window.localStorage.getItem(THEME_KEY); } catch (e) { saved = null; }
    var root = document.documentElement;
    root.classList.toggle("dark", saved === "dark");
    root.classList.toggle("light", saved === "light");
    applyThemeUI();
  }

  /* ---- 導覽欄顯示規則（桌面＋手機抽屜、九頁同首頁一致） ----
     未登入＋未做過測評：唔顯示「我的體質」同「30 天追蹤」；
     未登入但本機有測評結果：只顯示「我的體質」，點擊直入主體質全版介紹頁；
     已登入：顯示兩者，連去主站對應版面。主體質 id 由主站完成測評時存本機
     （zhiji_quiz_primary_v1）；未有此鍵嘅舊用戶，由本機已完成答案按主站同一計分規則推算補回。 */
  var PRIMARY_KEY = "zhiji_quiz_primary_v1";
  var ANSWERS_KEY = "zhiji_quiz_answers_v1";
  var GENDER_KEY = "zhiji_quiz_gender_v1";
  var CONSTITUTION_PAGE_IDS = ["pinghe", "qixu", "yangxu", "yinxu", "tanshi", "shire", "xueyu", "qiyu", "tebing"];

  function readStoredPrimaryId() {
    try {
      var id = window.localStorage.getItem(PRIMARY_KEY);
      return CONSTITUTION_PAGE_IDS.indexOf(id) !== -1 ? id : null;
    } catch (e) { return null; }
  }
  function derivePrimaryIdFromAnswers() {
    var answers = null, gender = "F";
    try {
      answers = JSON.parse(window.localStorage.getItem(ANSWERS_KEY) || "null");
      if (window.localStorage.getItem(GENDER_KEY) === "M") gender = "M";
    } catch (e) { return null; }
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) return null;
    /* 題號分軸與主站 QUESTIONNAIRE_30 一致：平和 1-4（2-4 反向）、氣虛 5-7、陽虛 8-10、
       陰虛 11-13、痰濕 14-16、濕熱 17-18 加 19（女）／20（男）、血瘀 21-23、氣鬱 24-26、特稟 27-30；
       轉化分與主體質判定跟主站 computeQuestionnaireScores 同一公式，改計分時兩處要一併改。 */
    var axes = [
      ["pinghe", [1, 2, 3, 4]], ["qixu", [5, 6, 7]], ["yangxu", [8, 9, 10]], ["yinxu", [11, 12, 13]],
      ["tanshi", [14, 15, 16]], ["shire", [17, 18, gender === "M" ? 20 : 19]], ["xueyu", [21, 22, 23]],
      ["qiyu", [24, 25, 26]], ["tebing", [27, 28, 29, 30]]
    ];
    var scores = {};
    for (var i = 0; i < axes.length; i++) {
      var ids = axes[i][1], sum = 0;
      for (var j = 0; j < ids.length; j++) {
        var v = answers[ids[j]];
        if (v === undefined || v === null) return null;
        v = Number(v) || 1;
        sum += (ids[j] >= 2 && ids[j] <= 4) ? (6 - v) : v;
      }
      scores[axes[i][0]] = Math.round(((sum - ids.length) / (4 * ids.length)) * 100);
    }
    var patho = CONSTITUTION_PAGE_IDS.slice(1).sort(function (a, b) { return scores[b] - scores[a]; });
    var primary = "pinghe";
    if (scores.pinghe >= 60 && scores[patho[0]] < 30) primary = "pinghe";
    else if (scores[patho[0]] >= 30) primary = patho[0];
    try { window.localStorage.setItem(PRIMARY_KEY, primary); } catch (e) {}
    return primary;
  }
  function localPrimaryId() {
    return readStoredPrimaryId() || derivePrimaryIdFromAnswers();
  }
  function updateNavVisibility() {
    var primaryId = authUser ? null : localPrimaryId();
    var showMy = !!authUser || !!primaryId;
    var myHref = authUser
      ? HOME_URL + "#my-constitution"
      : (primaryId ? primaryId + ".html" : HOME_URL + "#my-constitution");
    document.querySelectorAll(".js-nav-my").forEach(function (el) {
      el.classList.toggle("nav-hidden", !showMy);
      el.setAttribute("href", myHref);
      if (!authUser && primaryId && window.location.pathname.endsWith("/" + primaryId + ".html")) {
        el.setAttribute("aria-current", "page");
      } else {
        el.removeAttribute("aria-current");
      }
    });
    document.querySelectorAll(".js-nav-tracking").forEach(function (el) {
      el.classList.toggle("nav-hidden", !authUser);
    });
  }

  /* ---- 登入狀態：同主站 Supabase session，未登入連去主站登入彈窗（#login 深連結） ---- */
  var authUser = null;
  var authProfileName = "";      /* profiles.display_name（用戶檔案顯示名），載入後優先顯示 */
  var authProfileNameFor = null; /* 上面個名屬於邊個 user id，避免切換帳號時串名 */
  var sbClient = null;
  var sbClientPromise = null;

  /* 導覽欄用戶名優先次序：profiles 顯示名 > 帳號 metadata 名 > 電郵 @ 前部分 */
  function authDisplayName(user) {
    if (!user) return "";
    if (authProfileNameFor === user.id && authProfileName) return authProfileName;
    var meta = user.user_metadata || {};
    var metaName = String(meta.display_name || meta.full_name || meta.name || "").trim();
    if (metaName) return metaName;
    var email = String(user.email || "");
    return email.indexOf("@") !== -1 ? email.split("@")[0] : email;
  }
  /* 切換入九頁／刷新時即時還原用戶名：先讀 Supabase 自己存喺本機嘅 session，
     唔使等非同步 getSession，導覽欄唔會先閃「登入」再變用戶名；
     之後 getSession／onAuthStateChange 會核實並修正。 */
  function readStoredAuthUser() {
    try {
      var ref = new URL(SUPABASE_URL).hostname.split(".")[0];
      var raw = window.localStorage.getItem("sb-" + ref + "-auth-token");
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      var user = parsed && parsed.user ? parsed.user : null;
      return (user && user.id && user.email) ? user : null;
    } catch (e) { return null; }
  }
  /* 載入 profiles.display_name 做導覽欄用戶名（查唔到就用 metadata／電郵前綴，靜默） */
  function refreshAuthProfileName() {
    var user = authUser;
    if (!user) return;
    loadSupabaseClient().then(function (client) {
      return client.from("profiles").select("display_name").eq("id", user.id).limit(1);
    }).then(function (res) {
      if (!res || res.error || !authUser || authUser.id !== user.id) return;
      var name = res.data && res.data[0] ? String(res.data[0].display_name || "").trim() : "";
      if (name && (authProfileName !== name || authProfileNameFor !== user.id)) {
        authProfileName = name;
        authProfileNameFor = user.id;
        renderAuth();
      }
    }).catch(function () { /* 保持 metadata／電郵前綴顯示 */ });
  }
  function resetAuthProfileNameIfNeeded() {
    if (!authUser || authProfileNameFor !== authUser.id) {
      authProfileName = "";
      authProfileNameFor = null;
    }
  }
  function renderAuth() {
    var en = isEn();
    var navArea = document.getElementById("authNavArea");
    var drawerArea = document.getElementById("authDrawerArea");
    if (navArea) {
      if (authUser) {
        /* 用戶名持續顯示，效果跟本頁原有導覽欄一致（11px 石色、桌面頂欄顯示、手機喺抽屜顯示）；撳入主站「我的體質」檔案頁 */
        navArea.innerHTML =
          '<a class="auth-name" href="' + HOME_URL + '#my-constitution" title="' +
          escapeHtml(authUser.email || "") + '" aria-label="' +
          (en ? "My Profile" : "我的體質") + "：" + escapeHtml(authDisplayName(authUser)) + '">' +
          escapeHtml(authDisplayName(authUser)) + "</a>" +
          '<button type="button" class="tool-pill logout js-logout">' + (en ? "Sign Out" : "登出") + "</button>";
      } else {
        navArea.innerHTML =
          '<a class="tool-pill" href="' + HOME_URL + '#login">' + (en ? "Sign In" : "登入") + "</a>";
      }
    }
    if (drawerArea) {
      if (authUser) {
        drawerArea.innerHTML =
          '<div class="auth-drawer-user"><a class="auth-drawer-name" href="' + HOME_URL +
          '#my-constitution" title="' + escapeHtml(authUser.email || "") + '" aria-label="' +
          (en ? "My Profile" : "我的體質") + "：" + escapeHtml(authDisplayName(authUser)) + '">' +
          escapeHtml(authDisplayName(authUser)) + "</a>" +
          '<button type="button" class="js-logout">' + (en ? "Sign Out" : "登出") + "</button></div>";
      } else {
        drawerArea.innerHTML =
          '<a class="auth-drawer-login" href="' + HOME_URL + '#login">' +
          (en ? "Sign In / Register" : "登入／註冊") + "</a>";
      }
    }
    updateNavVisibility();
  }
  function loadSupabaseClient() {
    if (sbClient) return Promise.resolve(sbClient);
    if (sbClientPromise) return sbClientPromise;
    var scriptEl = document.querySelector('script[src$="constitution-i18n.js"]');
    var localSrc = scriptEl ? new URL("supabase.min.js", scriptEl.src).href : "assets/supabase.min.js";
    function loadScript(src) {
      return new Promise(function (resolve, reject) {
        var el = document.createElement("script");
        el.src = src;
        el.onload = function () { resolve(); };
        el.onerror = function () { reject(new Error("supabase load failed")); };
        document.head.appendChild(el);
      });
    }
    var attempt = (async function () {
      var hasGlobal = function () {
        return typeof window.supabase !== "undefined" && window.supabase &&
          typeof window.supabase.createClient === "function";
      };
      if (!hasGlobal()) {
        /* 只載入站內本地託管的 supabase.min.js，不用第三方 CDN 後備 */
        await loadScript(localSrc);
      }
      if (!hasGlobal()) throw new Error("supabase global missing");
      sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      return sbClient;
    })();
    var timed = Promise.race([
      attempt,
      new Promise(function (resolve, reject) {
        setTimeout(function () { reject(new Error("supabase load timeout")); }, 8000);
      })
    ]);
    sbClientPromise = timed.catch(function (err) { sbClientPromise = null; throw err; });
    return sbClientPromise;
  }
  function initAuth() {
    if (!authUser) authUser = readStoredAuthUser();
    renderAuth();
    loadSupabaseClient().then(function (client) {
      return client.auth.getSession().then(function (res) {
        var session = res && res.data ? res.data.session : null;
        authUser = session ? session.user : null;
        resetAuthProfileNameIfNeeded();
        renderAuth();
        refreshAuthProfileName();
        client.auth.onAuthStateChange(function (event, newSession) {
          authUser = newSession ? newSession.user : null;
          resetAuthProfileNameIfNeeded();
          renderAuth();
          refreshAuthProfileName();
        });
      });
    }).catch(function () {
      /* 載入失敗保持「登入」連結，撳入主站再處理，唔假裝已登入 */
      renderAuth();
    });
  }
  function signOut() {
    loadSupabaseClient().then(function (client) {
      return client.auth.signOut();
    }).catch(function () {}).then(function () {
      authUser = null;
      authProfileName = "";
      authProfileNameFor = null;
      renderAuth();
    });
  }

  /* ---- 搜尋：跟首頁搜尋列行為，結果連去體質獨立頁 ---- */
  function closeDrawer() {
    var drawer = document.getElementById("mobileNavDrawer");
    var btn = document.getElementById("mobileMenuBtn");
    var openIcon = document.getElementById("menuIconOpen");
    var closeIcon = document.getElementById("menuIconClose");
    if (drawer) drawer.classList.add("hidden");
    if (openIcon) openIcon.classList.remove("hidden");
    if (closeIcon) closeIcon.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  function closeSearch() {
    var bar = document.getElementById("searchBar");
    var btn = document.getElementById("searchToggleBtn");
    if (bar && !bar.classList.contains("hidden")) {
      var focusInside = bar.contains(document.activeElement);
      bar.classList.add("hidden");
      if (btn) {
        btn.setAttribute("aria-expanded", "false");
        if (focusInside) btn.focus();
      }
    }
  }
  function toggleSearch() {
    var bar = document.getElementById("searchBar");
    var input = document.getElementById("searchInput");
    var btn = document.getElementById("searchToggleBtn");
    if (!bar) return;
    if (bar.classList.contains("hidden")) {
      closeDrawer();
      bar.classList.remove("hidden");
      if (btn) btn.setAttribute("aria-expanded", "true");
      if (input) setTimeout(function () { input.focus(); }, 50);
    } else {
      closeSearch();
    }
  }
  function handleSearch(keyword) {
    var wrap = document.getElementById("searchResults");
    var list = document.getElementById("searchResultsList");
    if (!wrap || !list) return;
    var query = keyword.trim().toLowerCase();
    var en = isEn();
    if (!query) {
      wrap.classList.add("hidden");
      list.innerHTML = "";
      return;
    }
    var matched = SEARCH_DATA.filter(function (item) {
      return [item.name, item.nameEn, item.tendency, item.tendencyEn, item.traits,
        item.traitsEn, item.herb, item.herbEn, item.tea, item.teaEn, item.lifestyle,
        item.lifestyleEn, item.searchKeywords, item.searchKeywordsEn]
        .some(function (v) { return (v || "").toLowerCase().indexOf(query) !== -1; });
    });
    wrap.classList.remove("hidden");
    if (matched.length === 0) {
      list.innerHTML = '<p class="search-none">' + (en
        ? 'No matching records for "' + escapeHtml(keyword) + '". Try "Qi", "Tangerine Peel", or start the Day 0 assessment.'
        : "找不到與「" + escapeHtml(keyword) + "」相符的紀錄，建議試試「氣虛」、「陳皮」或直接進行體質基線測評。") + "</p>";
      return;
    }
    list.innerHTML = matched.map(function (item) {
      return '<a class="search-result" href="' + item.id + '.html">' +
        '<span class="search-result-top">' +
        '<span class="search-result-name">' +
        escapeHtml(en ? item.numeralEn + " · " + item.nameEn : item.numeral + " · " + item.name) +
        '</span><span class="search-result-tendency">' +
        escapeHtml(en ? item.tendencyEn : item.tendency) + "</span></span>" +
        '<p class="search-result-herb">' +
        escapeHtml(en ? "Botanicals: " + item.herbEn : "調養本草：" + item.herb) + "</p></a>";
    }).join("");
  }

  /* ---- 語言切換後同步工具列／搜尋／登入區文字 ---- */
  function syncLangUI() {
    var en = isEn();
    var langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = en ? "繁中" : "EN";
      langBtn.setAttribute("aria-label", en ? "Switch Language" : "切換網站語言");
    }
    var themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.setAttribute("aria-label", en ? "Toggle Dark Mode" : "切換日間與夜間模式");
    var searchBtn = document.getElementById("searchToggleBtn");
    if (searchBtn) searchBtn.setAttribute("aria-label", en ? "Search constitutions and herbs" : "搜尋體質與草本");
    var menuBtn = document.getElementById("mobileMenuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-label", en ? "Toggle Navigation Menu" : "開啟導覽選單");
    ["constitutionSubmenuToggle", "constitutionSubmenuMobileToggle"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("aria-label", en ? "Nine constitution types submenu" : "九種體質次選單");
    });
    ["constitutionSubmenu", "constitutionSubmenuMobile"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("aria-label", en ? "The nine constitution types" : "九種體質介紹");
    });
    var input = document.getElementById("searchInput");
    if (input) {
      input.placeholder = en
        ? "Search symptoms, constitution types, or herbs (e.g., cold hands, Qi Deficiency, Tangerine Peel)..."
        : "輸入症狀、體質名稱或草本關鍵字（例如：手腳冰冷、氣虛、陳皮、枸杞）...";
      input.setAttribute("aria-label", en
        ? "Search constitutions, symptoms, or herbs" : "搜尋體質、症狀或草本關鍵字");
      if (input.value.trim()) handleSearch(input.value);
    }
    var closeBtn = document.getElementById("searchCloseBtn");
    if (closeBtn) closeBtn.textContent = en ? "Close" : "關閉";
    var copyBtn = document.getElementById("copySocialBtn");
    if (copyBtn) copyBtn.setAttribute("aria-label", en
      ? "Copy ZHIJI Xiaohongshu handle @zhiji.studio" : "複製知己體質小紅書帳號 @zhiji.studio");
    applyThemeUI();
    renderAuth();
  }

  function copyTextToClipboard(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy") === true; } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    }
    return Promise.resolve(fallback());
  }

  function initHeaderFooter() {
    var langBtn = document.getElementById("langToggleBtn");
    if (langBtn) langBtn.addEventListener("click", function () {
      try { window.localStorage.setItem(LANG_KEY, isEn() ? "zh" : "en"); } catch (e) {}
      applyLanguage();
      syncLangUI();
    });
    var themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      setTheme(!effectiveDark(), true);
    });
    var searchBtn = document.getElementById("searchToggleBtn");
    if (searchBtn) searchBtn.addEventListener("click", toggleSearch);
    var searchClose = document.getElementById("searchCloseBtn");
    if (searchClose) searchClose.addEventListener("click", closeSearch);
    var searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.addEventListener("input", function (e) {
      handleSearch(e.target.value);
    });
    /* 抽屜同搜尋列互斥：頁內原有抽屜腳本先行切換，之後若抽屜開啟就收合搜尋 */
    var menuBtn = document.getElementById("mobileMenuBtn");
    if (menuBtn) menuBtn.addEventListener("click", function () {
      var drawer = document.getElementById("mobileNavDrawer");
      if (drawer && !drawer.classList.contains("hidden")) closeSearch();
      if (drawer && drawer.classList.contains("hidden")) closeSubmenuMobile();
    });
    /* 導覽「九型體質」次選單：桌面懸停／聚焦由 CSS 展開，箭咀掣負責觸控與鍵盤開合；
       手機抽屜撳箭咀展開九種體質九宮格，點擊直入該體質全版介紹頁 */
    var submenuWrap = document.getElementById("constitutionSubmenuWrap");
    var submenuToggle = document.getElementById("constitutionSubmenuToggle");
    var submenuPanel = document.getElementById("constitutionSubmenu");
    function closeSubmenu() {
      if (submenuWrap) submenuWrap.classList.remove("submenu-open", "submenu-closed");
      if (submenuToggle) submenuToggle.setAttribute("aria-expanded", "false");
    }
    if (submenuWrap && submenuToggle && submenuPanel) {
      submenuToggle.addEventListener("click", function () {
        var visible = window.getComputedStyle(submenuPanel).visibility === "visible";
        if (visible) {
          submenuWrap.classList.remove("submenu-open");
          submenuWrap.classList.add("submenu-closed");
          submenuToggle.setAttribute("aria-expanded", "false");
        } else {
          submenuWrap.classList.remove("submenu-closed");
          submenuWrap.classList.add("submenu-open");
          submenuToggle.setAttribute("aria-expanded", "true");
        }
      });
      submenuWrap.addEventListener("mouseleave", closeSubmenu);
      document.addEventListener("click", function (e) {
        if (!submenuWrap.contains(e.target)) closeSubmenu();
      });
    }
    var submenuMobileToggle = document.getElementById("constitutionSubmenuMobileToggle");
    var submenuMobilePanel = document.getElementById("constitutionSubmenuMobile");
    function closeSubmenuMobile() {
      if (submenuMobilePanel) submenuMobilePanel.classList.add("hidden");
      if (submenuMobileToggle) {
        submenuMobileToggle.setAttribute("aria-expanded", "false");
        submenuMobileToggle.classList.remove("submenu-open");
      }
    }
    if (submenuMobileToggle && submenuMobilePanel) {
      submenuMobileToggle.addEventListener("click", function () {
        var willOpen = submenuMobilePanel.classList.contains("hidden");
        submenuMobilePanel.classList.toggle("hidden", !willOpen);
        submenuMobileToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
        submenuMobileToggle.classList.toggle("submenu-open", willOpen);
      });
    }
    document.addEventListener("click", function (e) {
      var el = e.target && typeof e.target.closest === "function"
        ? e.target.closest(".js-logout") : null;
      if (el) signOut();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeSearch(); closeSubmenu(); closeSubmenuMobile(); }
    });
    var copyBtn = document.getElementById("copySocialBtn");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      copyTextToClipboard("@zhiji.studio").then(function (ok) {
        showToast(ok
          ? (isEn() ? "Copied @zhiji.studio Xiaohongshu handle" : "已複製「知己體質 @zhiji.studio」小紅書帳號")
          : (isEn() ? "Copy failed — find us at @zhiji.studio" : "複製失敗，請手動搜尋 @zhiji.studio"));
      });
    });
    var topLink = document.getElementById("backToTopLink");
    if (topLink) topLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onScheme = function () {
        var root = document.documentElement;
        if (!root.classList.contains("dark") && !root.classList.contains("light")) applyThemeUI();
      };
      if (mq.addEventListener) mq.addEventListener("change", onScheme);
      else if (mq.addListener) mq.addListener(onScheme);
    }
    syncLangUI();
    applyThemeUI();
    initAuth();
  }

  applyLanguage();
  initHeaderFooter();
  window.addEventListener("storage", function (e) {
    if (e.key === LANG_KEY) { applyLanguage(); syncLangUI(); }
    if (e.key === THEME_KEY) applyStoredTheme();
    if (e.key === PRIMARY_KEY || e.key === ANSWERS_KEY || e.key === GENDER_KEY) updateNavVisibility();
  });
})();
