/* 九型體質獨立頁英文版：跟返主站語言設定（localStorage zhiji_pref_lang_v1，
   與主站 STORAGE_KEYS.lang 相同），主站揀英文時自動顯示英文、揀中文顯示中文。
   九頁本身不設切換掣；切換只在主站進行，經 storage 事件即時同步到已開啟的體質頁。
   中文版為 canonical，英文以同頁文字替換呈現，不改 canonical 與 sitemap。 */
(function () {
  "use strict";
  var LANG_KEY = "zhiji_pref_lang_v1";

  var SHARED = {
    "知己體質": "ZHIJI",
    "體質測試": "Assessment",
    "九型體質": "9 Constitutions",
    "節氣調養": "Solar Terms",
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
    "以上表現只作自我觀察參考；單憑一兩項唔足以判斷體質，建議配合完整測評同日常感受一齊睇。":
      "These signs are for self-observation only; one or two of them alone are not enough to determine your constitution. Consider them together with a full assessment and how you generally feel day to day.",
    "常用食療本草參考：": "Commonly referenced food-therapy botanicals: ",
    "。": ".",
    "日常食療茶飲參考": "Daily food-therapy drink reference",
    "體質調養亦要順時：可以睇下": "Constitution care should also follow the seasons: see ",
    "二十四節氣順時調養": "Seasonal Care Through the 24 Solar Terms",
    "，按當令節氣調整作息同飲食。": " to adjust your routine and diet to the current solar term.",
    "邊啲情況要睇醫生？": "When should you see a doctor?",
    "不適持續數週、反覆出現或逐漸加重，唔好只靠茶飲同生活調整拖延。":
      "If discomfort persists for weeks, keeps recurring or gradually worsens, do not rely on teas and lifestyle adjustments alone — seek medical care.",
    "出現發燒、胸痛、呼吸困難、暈厥或嚴重過敏反應，請即刻求醫。":
      "Seek urgent medical care for fever, chest pain, difficulty breathing, fainting or a severe allergic reaction.",
    "孕婦、長期病患或正在服藥者，飲用草本茶飲前請先諮詢註冊中醫師或其他醫護人員。":
      "If you are pregnant, have a long-term condition or are taking medication, consult a registered TCM practitioner or other healthcare professional before drinking herbal teas.",
    "可以留意上面嘅常見表現，再做知己體質嘅免費九型體質測評，了解自己嘅主體質傾向。測評按《中醫體質分類與判定》（GB/T 46939-2025）題項編製，只作體質傾向參考，並非診斷；體質亦會隨飲食作息同節氣變化，唔係一成不變。":
      "Look at the common signs above, then take the free ZHIJI nine-constitution assessment to understand your primary constitution tendency. The assessment is based on the items in the Classification and Determination of TCM Constitutions (GB/T 46939-2025) and is for constitution-tendency reference only — it is not a diagnosis. Constitution also changes with diet, routine and the seasons; it is not fixed for life.",
    "你係邊種體質？": "Which constitution type are you?",
    "做個免費九型體質測評，約 3–5 分鐘，了解自己嘅主體質傾向同日常調養方向。":
      "Take the free nine-constitution assessment — about 3–5 minutes — to understand your primary constitution tendency and everyday care direction.",
    "免費做體質測評": "Take the free assessment",
    "其他體質介紹": "Other constitution types",
    "知己體質 · 香港上環。測評依據《中醫體質分類與判定》（GB/T 46939-2025）題項編製，只作體質傾向與日常養生參考，並非醫療診斷或處方；如有持續或嚴重不適，請諮詢註冊中醫師。":
      "ZHIJI · Sheung Wan, Hong Kong. The assessment is based on the items in the Classification and Determination of TCM Constitutions (GB/T 46939-2025) and is for constitution-tendency and everyday wellness reference only; it is not a medical diagnosis or prescription. If discomfort persists or is severe, please consult a registered TCM practitioner.",
    "返回主頁": "Back to homepage",
    "私隱政策": "Privacy Policy",
    "｜": "|"
  };

  var ATTR_SHARED = {
    "知己體質 logo": "ZHIJI logo",
    "主導覽連結": "Main navigation",
    "九型體質介紹": "The nine constitution types"
  };

  var PAGES = {
    pinghe: {
      title: "What Is the Balanced (Pinghe) Constitution? Signs & Dietary Care | ZHIJI",
      desc: "The Balanced (Pinghe) type is one of the nine TCM constitution types, characterised by Yin-Yang harmony and abundant Qi and blood. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Balanced constitution,Pinghe constitution signs,Pinghe diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 平和質": "/ Balanced (Pinghe)",
        "平和質係咩？": "What is the Balanced (Pinghe) constitution?",
        "陰陽調和 · 氣血充盈 · Balanced (Pinghe)": "Yin-Yang Harmony · Abundant Qi & Blood",
        "平和質插圖": "Illustration of the Balanced (Pinghe) constitution",
        "平和質係中醫九型體質之一，特點係": "The Balanced (Pinghe) type is one of the nine constitution types in Chinese medicine, characterised by ",
        "陰陽調和 · 氣血充盈": "Yin-Yang harmony and abundant Qi and blood",
        "。面色潤澤、精力充沛、睡眠安穩、寒熱適中，對自然環境與季節變化適應力佳。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". A lustrous complexion, steady energy, restful sleep and balanced tolerance of heat and cold, with good adaptability to the environment and seasonal change. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "平和質特徵與常見表現": "Features and common signs of the Balanced (Pinghe) constitution",
        "面色潤澤，精力充沛": "Lustrous complexion and steady energy",
        "睡眠安穩，起床後精神清爽": "Restful sleep, waking refreshed",
        "寒熱適中，唔特別怕冷或怕熱": "Balanced tolerance of heat and cold, not especially sensitive to either",
        "對季節同環境變化適應力較佳": "Adapts well to seasonal and environmental change",
        "平和質飲食調養": "Dietary care for the Balanced (Pinghe) constitution",
        "飲食以均衡、多樣為主，定時定量，唔需要刻意進補；順應節氣調整食材即可。":
          "Eat a balanced, varied diet at regular times and in moderate amounts; there is no need for deliberate tonification — simply adjust ingredients with the seasons.",
        "茯苓、山藥、芡實、蓮子": "Poria, Chinese Yam, Euryale Seed, Lotus Seed",
        "四神平補溫飲（茯苓、山藥、芡實、蓮子）": "Four-Spirit Harmonizing Broth (Poria, Yam, Euryale, Lotus Seed)",
        "禁忌與不適宜人群：四神湯性質平和，一般人可適量食用；惟芡實、蓮子收澀，便秘或腹脹明顯者不宜多吃，急性腸胃炎期間亦應暫停。":
          "Cautions and who should avoid it: The Four-Spirit broth is mild and suitable for most people in moderation. However, euryale seed and lotus seed are astringent — those with constipation or marked bloating should not overeat it, and it should be paused during acute gastroenteritis.",
        "平和質起居建議": "Lifestyle guidance for the Balanced (Pinghe) constitution",
        "順應四時作息，飲食有節、不過飽過飢，維持適度伸展與散步即可。":
          "Follow seasonal sleep rhythms, eat moderately on schedule without overeating or going hungry, and maintain gentle stretching and walks.",
        "即使傾向平和，如出現持續疲倦、體重明顯變化或睡眠長期受擾，仍應求醫檢查，唔好因為測評結果平和而延誤。":
          "Even with a Balanced tendency, persistent fatigue, marked weight change or long-term sleep disturbance should be checked by a doctor — do not delay because an assessment result looked balanced.",
        "點知自己係唔係平和質？": "How do I know if I have a Balanced (Pinghe) constitution?",
        "平和質飲食要留意咩？": "What should I watch in my diet with a Balanced (Pinghe) constitution?",
        "飲食以均衡、多樣為主，定時定量，唔需要刻意進補；順應節氣調整食材即可。日常食療茶飲可參考四神平補溫飲（茯苓、山藥、芡實、蓮子），但要留意禁忌：四神湯性質平和，一般人可適量食用；惟芡實、蓮子收澀，便秘或腹脹明顯者不宜多吃，急性腸胃炎期間亦應暫停。":
          "Eat a balanced, varied diet at regular times and in moderate amounts; there is no need for deliberate tonification — simply adjust ingredients with the seasons. For a daily food-therapy drink, see the Four-Spirit Harmonizing Broth (Poria, Yam, Euryale, Lotus Seed), but note the cautions: the broth is mild and suitable for most people in moderation, yet euryale seed and lotus seed are astringent, so those with constipation or marked bloating should not overeat it, and it should be paused during acute gastroenteritis."
      }
    },
    qixu: {
      title: "What Is the Qi Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Qi Deficiency is one of the nine TCM constitution types, characterised by low vital Qi and easy fatigue. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Qi Deficiency constitution,Qi Deficiency signs,Qi Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 氣虛質": "/ Qi Deficiency",
        "氣虛質係咩？": "What is the Qi Deficiency constitution?",
        "元氣不足 · 易感疲乏 · Qi Deficiency": "Low Vital Qi · Easily Fatigued",
        "氣虛質插圖": "Illustration of the Qi Deficiency constitution",
        "氣虛質係中醫九型體質之一，特點係": "Qi Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "元氣不足 · 易感疲乏": "low vital Qi and easy fatigue",
        "。說話聲音偏低、容易疲倦乏力、稍微活動便易出汗，換季時較容易受風著涼。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". A soft voice, easy tiredness and lack of stamina, sweating upon mild exertion, and a tendency to catch chills when the seasons change. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "氣虛質特徵與常見表現": "Features and common signs of the Qi Deficiency constitution",
        "說話聲音偏低，氣力不足": "Soft voice and low stamina",
        "容易疲倦乏力，休息後仍覺唔夠": "Easily tired and lacking strength, still not recovered after rest",
        "稍微活動便容易出汗": "Sweats easily upon mild exertion",
        "換季時較容易受風著涼、感冒": "Prone to chills and colds when the seasons change",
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
        "點知自己係唔係氣虛質？": "How do I know if I have a Qi Deficiency constitution?",
        "氣虛質飲食要留意咩？": "What should I watch in my diet with a Qi Deficiency constitution?",
        "三餐定時、營養充足，避免長期節食；可選山藥、紅棗等平和食材，少食生冷以免傷脾胃。日常食療茶飲可參考黃耆紅棗陳皮茶（溫潤補氣而不燥），但要留意禁忌：感冒發熱、咽喉腫痛等實熱症狀期間不宜飲用；黃耆有升提之性，高血壓或正在服用降壓藥者飲用前應先諮詢註冊中醫師。":
          "Eat three regular, sufficiently nourishing meals and avoid long-term dieting. Gentle ingredients such as Chinese yam and jujube are good choices; go easy on raw and cold foods so as not to burden the spleen and stomach. For a daily food-therapy drink, see the Astragalus, Jujube & Aged Tangerine Peel Infusion (gently Qi-tonifying without dryness), but note the cautions: avoid it during colds with fever, sore throat or other excess-heat symptoms, and as astragalus has a lifting nature, people with high blood pressure or on antihypertensive medication should consult a registered TCM practitioner first."
      }
    },
    yangxu: {
      title: "What Is the Yang Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Yang Deficiency is one of the nine TCM constitution types, characterised by low warming Yang and cold extremities. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Yang Deficiency constitution,Yang Deficiency signs,Yang Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 陽虛質": "/ Yang Deficiency",
        "陽虛質係咩？": "What is the Yang Deficiency constitution?",
        "陽氣偏弱 · 畏寒肢冷 · Yang Deficiency": "Low Warming Yang · Cold Extremities",
        "陽虛質插圖": "Illustration of the Yang Deficiency constitution",
        "陽虛質係中醫九型體質之一，特點係": "Yang Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "陽氣偏弱 · 畏寒肢冷": "low warming Yang and cold extremities",
        "。手腳常年偏涼、喜熱飲食、精神偏靜，吹風或進入冷氣房時容易覺得背部發冷。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". Persistently cool hands and feet, a preference for warm food and drinks, a quiet demeanour, and a back that easily feels cold in wind or air-conditioning. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "陽虛質特徵與常見表現": "Features and common signs of the Yang Deficiency constitution",
        "手腳常年偏涼，冬天更明顯": "Hands and feet cool all year, more noticeably in winter",
        "喜歡熱食熱飲，怕食生冷": "Prefers hot food and drinks, dislikes raw and cold food",
        "吹風或入冷氣房，背部容易發冷": "Back easily feels cold in wind or air-conditioning",
        "精神偏靜，唔太鍾意郁動": "Quiet demeanour, not fond of moving about",
        "陽虛質飲食調養": "Dietary care for the Yang Deficiency constitution",
        "飲食以溫熱、熟食為主，少食生冷瓜果、沙律同冰飲；可適量用薑、核桃等溫潤食材，唔好一次過食太多燥熱之品。":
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
        "點知自己係唔係陽虛質？": "How do I know if I have a Yang Deficiency constitution?",
        "陽虛質飲食要留意咩？": "What should I watch in my diet with a Yang Deficiency constitution?",
        "飲食以溫熱、熟食為主，少食生冷瓜果、沙律同冰飲；可適量用薑、核桃等溫潤食材，唔好一次過食太多燥熱之品。日常食療茶飲可參考黑糖乾薑肉桂茶（暖胃溫陽、驅散寒氣），但要留意禁忌：本茶性溫熱，陰虛火旺、口乾咽痛或發熱者不宜；孕婦慎用肉桂；糖尿病或需控制血糖者請注意黑糖用量，或改以無糖版本。":
          "Favour warm, cooked food and go easy on raw fruit, salads and iced drinks. Warming ingredients such as ginger and walnut can be used in moderation, but avoid eating too many hot, drying foods at once. For a daily food-therapy drink, see the Dried Ginger, Cinnamon Bark & Brown Sugar Infusion (warms the stomach and Yang, dispels cold), but note the cautions: it is unsuitable for those with Yin-deficiency heat, dry sore throat or fever; cinnamon should be used with caution in pregnancy; and people with diabetes or managing blood sugar should mind the brown sugar or choose an unsweetened version."
      }
    },
    yinxu: {
      title: "What Is the Yin Deficiency Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Yin Deficiency is one of the nine TCM constitution types, characterised by depleted Yin fluids and internal dryness. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Yin Deficiency constitution,Yin Deficiency signs,Yin Deficiency diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 陰虛質": "/ Yin Deficiency",
        "陰虛質係咩？": "What is the Yin Deficiency constitution?",
        "陰液虧少 · 虛熱內生 · Yin Deficiency": "Depleted Yin Fluids · Internal Dryness",
        "陰虛質插圖": "Illustration of the Yin Deficiency constitution",
        "陰虛質係中醫九型體質之一，特點係": "Yin Deficiency is one of the nine constitution types in Chinese medicine, characterised by ",
        "陰液虧少 · 虛熱內生": "depleted Yin fluids and internal dryness-heat",
        "。手足心偏熱、口乾咽燥、夜間偶有盜汗、大便偏乾，性格較急躁或思慮較多。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". Warm palms and soles, a dry mouth and throat, occasional night sweats and dry stools, with a rather impatient temperament or a busy mind. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "陰虛質特徵與常見表現": "Features and common signs of the Yin Deficiency constitution",
        "手足心偏熱，夜晚更覺燥熱": "Warm palms and soles, feeling hotter and drier at night",
        "口乾咽燥，飲水仍覺唔夠": "Dry mouth and throat that drinking water does not relieve",
        "夜間偶有盜汗，醒後汗止": "Occasional night sweats that stop on waking",
        "大便偏乾，皮膚偏乾": "Dry stools and dry skin",
        "陰虛質飲食調養": "Dietary care for the Yin Deficiency constitution",
        "可選百合、玉竹、銀耳等滋潤食材，飲食清淡；少辛辣煎炸、燒烤同濃茶咖啡，唔好用大量溫補食材「補身」。":
          "Choose moistening ingredients such as lily bulb, polygonatum and snow fungus, and keep meals light. Go easy on spicy, fried and grilled food and strong tea or coffee, and do not try to \"build yourself up\" with large amounts of warming tonics.",
        "麥門冬、百合、玉竹、枸杞": "Ophiopogon, Lily Bulb, Polygonatum, Goji Berry",
        "百合麥冬枸杞露（滋陰潤燥、安神生津）": "Lily Bulb, Ophiopogon & Goji Berry Nectar (nourishes Yin, moistens dryness, calms the mind)",
        "禁忌與不適宜人群：麥門冬性微寒，脾胃虛寒、容易腹瀉便溏者不宜多飲；感冒未清、痰多咳嗽期間應暫停滋陰類飲品。":
          "Cautions and who should avoid it: Ophiopogon is slightly cold in nature — those with a cold, weak spleen-stomach or loose stools should drink sparingly. Pause Yin-nourishing drinks during an unresolved cold or a phlegmy cough.",
        "陰虛質起居建議": "Lifestyle guidance for the Yin Deficiency constitution",
        "務必減少熬夜（子時前入睡最為養陰），少吃辛辣煎炸與燒烤，適合靜坐與深呼吸。":
          "Avoid staying up late — sleeping before 11 p.m. best nourishes Yin. Eat less spicy, fried and grilled food; quiet sitting and deep breathing suit you.",
        "如盜汗頻繁、體重下降、持續低熱或咳嗽唔好，應盡快求醫，排除感染或其他疾病。":
          "Frequent night sweats, weight loss, persistent low-grade fever or a cough that will not clear should be seen by a doctor promptly to rule out infection or other illness.",
        "點知自己係唔係陰虛質？": "How do I know if I have a Yin Deficiency constitution?",
        "陰虛質飲食要留意咩？": "What should I watch in my diet with a Yin Deficiency constitution?",
        "可選百合、玉竹、銀耳等滋潤食材，飲食清淡；少辛辣煎炸、燒烤同濃茶咖啡，唔好用大量溫補食材「補身」。日常食療茶飲可參考百合麥冬枸杞露（滋陰潤燥、安神生津），但要留意禁忌：麥門冬性微寒，脾胃虛寒、容易腹瀉便溏者不宜多飲；感冒未清、痰多咳嗽期間應暫停滋陰類飲品。":
          "Choose moistening ingredients such as lily bulb, polygonatum and snow fungus, and keep meals light. Go easy on spicy, fried and grilled food and strong tea or coffee, and do not try to \"build yourself up\" with large amounts of warming tonics. For a daily food-therapy drink, see the Lily Bulb, Ophiopogon & Goji Berry Nectar (nourishes Yin, moistens dryness, calms the mind), but note the cautions: ophiopogon is slightly cold in nature, so those with a cold, weak spleen-stomach or loose stools should drink sparingly, and Yin-nourishing drinks should be paused during an unresolved cold or a phlegmy cough."
      }
    },
    tanshi: {
      title: "What Is the Phlegm-Dampness Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Phlegm-Dampness is one of the nine TCM constitution types, characterised by fluid stagnation and a heavy sensation. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Phlegm-Dampness constitution,Phlegm-Dampness signs,Phlegm-Dampness diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 痰濕質": "/ Phlegm-Dampness",
        "痰濕質係咩？": "What is the Phlegm-Dampness constitution?",
        "水液停聚 · 體態沈重 · Phlegm-Dampness": "Fluid Stagnation · Heavy Sensation",
        "痰濕質插圖": "Illustration of the Phlegm-Dampness constitution",
        "痰濕質係中醫九型體質之一，特點係": "Phlegm-Dampness is one of the nine constitution types in Chinese medicine, characterised by ",
        "水液停聚 · 體態沈重": "fluid stagnation and a heavy body sensation",
        "。身體易感沉重困倦、面部油脂較多、口中黏膩，梅雨季或潮濕天氣時格外不適。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". A heavy, sluggish body, oilier facial skin and a sticky sensation in the mouth, with particular discomfort in the rainy season or humid weather. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "痰濕質特徵與常見表現": "Features and common signs of the Phlegm-Dampness constitution",
        "身體沉重困倦，唔想郁": "Heavy, sluggish body that does not feel like moving",
        "面部油脂較多，口中黏膩": "Oilier facial skin and a sticky mouth",
        "潮濕天氣或梅雨季特別唔舒服": "Especially uncomfortable in humid weather or the rainy season",
        "腹部鬆軟，體重容易上升": "Soft abdomen and weight that rises easily",
        "痰濕質飲食調養": "Dietary care for the Phlegm-Dampness constitution",
        "飲食清淡，減少甜膩、油炸同含糖飲品；晚餐唔好太飽太夜，配合規律運動至微出汗。":
          "Keep meals light and cut back on sweet, rich and fried food and sugary drinks. Do not eat dinner too late or too full, and exercise regularly until lightly sweating.",
        "陳皮、茯苓、薏苡仁、蒼朮": "Aged Tangerine Peel, Poria, Coix Seed, Atractylodes",
        "陳皮茯苓炒薏仁茶（健脾化濕、輕身理氣）": "Aged Tangerine Peel, Poria & Roasted Coix Tea (strengthens the spleen, resolves dampness)",
        "禁忌與不適宜人群：薏苡仁傳統上孕婦忌用，懷孕期間請勿飲用；陰虛津虧、口乾便秘者亦不宜長期大量飲用化濕茶飲。":
          "Cautions and who should avoid it: Coix seed is traditionally contraindicated in pregnancy — do not drink this tea if pregnant. Those with Yin-fluid deficiency, dry mouth or constipation should also avoid long-term, heavy use of dampness-resolving teas.",
        "痰濕質起居建議": "Lifestyle guidance for the Phlegm-Dampness constitution",
        "飲食宜清淡少甜膩，居住環境保持通風乾燥，每週維持三至四次微出汗的有氧運動。":
          "Favour light meals low in sweetness and richness, keep your living space airy and dry, and maintain aerobic exercise to a light sweat three to four times a week.",
        "如體重短期明顯上升、出現水腫、氣喘或睡眠窒息徵狀，應求醫評估代謝同心肺狀況。":
          "Marked short-term weight gain, swelling, breathlessness or signs of sleep apnoea should be assessed by a doctor for metabolic and cardiopulmonary health.",
        "點知自己係唔係痰濕質？": "How do I know if I have a Phlegm-Dampness constitution?",
        "痰濕質飲食要留意咩？": "What should I watch in my diet with a Phlegm-Dampness constitution?",
        "飲食清淡，減少甜膩、油炸同含糖飲品；晚餐唔好太飽太夜，配合規律運動至微出汗。日常食療茶飲可參考陳皮茯苓炒薏仁茶（健脾化濕、輕身理氣），但要留意禁忌：薏苡仁傳統上孕婦忌用，懷孕期間請勿飲用；陰虛津虧、口乾便秘者亦不宜長期大量飲用化濕茶飲。":
          "Keep meals light and cut back on sweet, rich and fried food and sugary drinks. Do not eat dinner too late or too full, and exercise regularly until lightly sweating. For a daily food-therapy drink, see the Aged Tangerine Peel, Poria & Roasted Coix Tea (strengthens the spleen, resolves dampness), but note the cautions: coix seed is traditionally contraindicated in pregnancy, so do not drink it if pregnant, and those with Yin-fluid deficiency, dry mouth or constipation should avoid long-term, heavy use of dampness-resolving teas."
      }
    },
    shire: {
      title: "What Is the Damp-Heat Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Damp-Heat is one of the nine TCM constitution types, characterised by internal damp-heat and oily, blemish-prone skin. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Damp-Heat constitution,Damp-Heat signs,Damp-Heat diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 濕熱質": "/ Damp-Heat",
        "濕熱質係咩？": "What is the Damp-Heat constitution?",
        "濕熱內蘊 · 易生面垢 · Damp-Heat": "Internal Damp-Heat · Oily & Irritable",
        "濕熱質插圖": "Illustration of the Damp-Heat constitution",
        "濕熱質係中醫九型體質之一，特點係": "Damp-Heat is one of the nine constitution types in Chinese medicine, characterised by ",
        "濕熱內蘊 · 易生面垢": "internal damp-heat and skin prone to oil and blemishes",
        "。面鼻易出油光、口苦口乾、身重困倦、大便黏滯或偏乾，情緒較易煩躁。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". An oily, shiny face and nose, a bitter or dry taste in the mouth, heaviness and sluggishness, sticky or dry stools, and easily irritated emotions. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "濕熱質特徵與常見表現": "Features and common signs of the Damp-Heat constitution",
        "面鼻容易出油光，易生痘痘粉刺": "Oily, shiny face and nose, prone to spots and blackheads",
        "口苦口乾，口氣較重": "Bitter, dry mouth and stronger breath",
        "身重困倦，大便黏滯唔爽": "Heavy, sluggish body and sticky, unsatisfying stools",
        "情緒較易煩躁，怕濕熱天氣": "Easily irritated, dislikes hot and humid weather",
        "濕熱質飲食調養": "Dietary care for the Damp-Heat constitution",
        "減少辛辣油膩、煎炸同酒精，飲食清淡多蔬果；唔好因為「濕熱」就長期大量飲寒涼涼茶，以免傷脾胃。":
          "Cut back on spicy, greasy and fried food and alcohol; keep meals light with plenty of vegetables and fruit. Do not drink large amounts of cold herbal teas long-term just because of \"damp-heat\" — that can burden the spleen and stomach.",
        "荷葉、淡竹葉、赤小豆、甘草": "Lotus Leaf, Bamboo Leaf, Adzuki Bean, Licorice",
        "荷葉赤小豆甘草飲（清熱利濕、舒緩燥熱）": "Lotus Leaf, Adzuki Bean & Licorice Infusion (clears heat, drains dampness)",
        "禁忌與不適宜人群：本飲性偏寒涼，脾胃虛寒、容易腹瀉及孕婦慎用；甘草不宜長期大量服用，高血壓、心腎功能不全或正服用利尿劑者飲用前應先諮詢醫護人員。":
          "Cautions and who should avoid it: This cooling infusion should be used with caution by those with a cold, weak spleen-stomach, loose stools, or during pregnancy. Licorice is not for long-term heavy use — people with hypertension, heart or kidney conditions, or on diuretics should seek medical advice first.",
        "濕熱質起居建議": "Lifestyle guidance for the Damp-Heat constitution",
        "戒除煙酒與辛辣油膩，穿著透氣棉麻衣物，避免在濕熱環境中長時間停留。":
          "Avoid smoking, alcohol and spicy, greasy food; wear breathable cotton or linen, and avoid staying long in hot, humid environments.",
        "如皮膚問題反覆嚴重、尿道灼熱尿色深、黃疸或持續發熱，應盡快求醫，唔好只靠茶飲處理。":
          "Recurring severe skin problems, burning urination with dark urine, jaundice or persistent fever should be seen by a doctor promptly — do not rely on teas alone.",
        "點知自己係唔係濕熱質？": "How do I know if I have a Damp-Heat constitution?",
        "濕熱質飲食要留意咩？": "What should I watch in my diet with a Damp-Heat constitution?",
        "減少辛辣油膩、煎炸同酒精，飲食清淡多蔬果；唔好因為「濕熱」就長期大量飲寒涼涼茶，以免傷脾胃。日常食療茶飲可參考荷葉赤小豆甘草飲（清熱利濕、舒緩燥熱），但要留意禁忌：本飲性偏寒涼，脾胃虛寒、容易腹瀉及孕婦慎用；甘草不宜長期大量服用，高血壓、心腎功能不全或正服用利尿劑者飲用前應先諮詢醫護人員。":
          "Cut back on spicy, greasy and fried food and alcohol; keep meals light with plenty of vegetables and fruit. Do not drink large amounts of cold herbal teas long-term just because of \"damp-heat\" — that can burden the spleen and stomach. For a daily food-therapy drink, see the Lotus Leaf, Adzuki Bean & Licorice Infusion (clears heat, drains dampness), but note the cautions: this cooling infusion should be used with caution by those with a cold, weak spleen-stomach, loose stools, or during pregnancy, and licorice is not for long-term heavy use — people with hypertension, heart or kidney conditions, or on diuretics should seek medical advice first."
      }
    },
    xueyu: {
      title: "What Is the Blood Stasis Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Blood Stasis is one of the nine TCM constitution types, characterised by sluggish circulation and a dull complexion. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Blood Stasis constitution,Blood Stasis signs,Blood Stasis diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 血瘀質": "/ Blood Stasis",
        "血瘀質係咩？": "What is the Blood Stasis constitution?",
        "血行不暢 · 膚色偏暗 · Blood Stasis": "Sluggish Circulation · Dull Tone",
        "血瘀質插圖": "Illustration of the Blood Stasis constitution",
        "血瘀質係中醫九型體質之一，特點係": "Blood Stasis is one of the nine constitution types in Chinese medicine, characterised by ",
        "血行不暢 · 膚色偏暗": "sluggish circulation and a dull complexion",
        "。膚色偏暗沉、眼周易有黑眼圈、肩頸或身體局部偶有固定痠痛感，健忘。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". A dull complexion, dark circles around the eyes, occasional fixed soreness in the neck, shoulders or elsewhere in the body, and forgetfulness. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "血瘀質特徵與常見表現": "Features and common signs of the Blood Stasis constitution",
        "膚色偏暗沉，唇色偏暗": "Dull complexion and darker lips",
        "眼周容易有黑眼圈": "Prone to dark circles around the eyes",
        "肩頸或身體局部有固定痠痛感": "Fixed soreness in the neck, shoulders or a specific part of the body",
        "容易健忘，精神唔集中": "Forgetful and hard to concentrate",
        "血瘀質飲食調養": "Dietary care for the Blood Stasis constitution",
        "飲食均衡，適量山楂、玫瑰花等食材；避免長期久坐唔郁，配合伸展同散步促進循環。":
          "Eat a balanced diet, with ingredients such as hawthorn and rosebud in moderation. Avoid sitting still for long stretches; stretching and walking help circulation.",
        "山楂、玫瑰花、丹參、洛神花": "Hawthorn Berry, Rosebud, Salvia Root, Hibiscus",
        "洛神山楂玫瑰飲（活血理氣、疏通經絡）": "Hibiscus, Hawthorn & Rosebud Infusion (moves blood and Qi)",
        "禁忌與不適宜人群：本飲有活血行氣之效，孕婦忌用，月經量多者經期應暫停；山楂與洛神花味酸，胃酸過多或胃潰瘍者不宜空腹飲用。":
          "Cautions and who should avoid it: This blood-moving infusion is contraindicated in pregnancy and should be paused during heavy menstrual flow. Hawthorn and hibiscus are sour — those with excess stomach acid or gastric ulcers should not drink it on an empty stomach.",
        "血瘀質起居建議": "Lifestyle guidance for the Blood Stasis constitution",
        "避免久坐不動，每工作一小時起身伸展肩頸，保持心情舒暢、忌生悶氣。":
          "Avoid prolonged sitting; stand up every working hour to stretch your neck and shoulders, and keep your mood flowing freely rather than bottling things up.",
        "如出現不明原因瘀斑、固定位置持續疼痛、胸痛或月經量異常，應盡快求醫檢查。":
          "Unexplained bruising, persistent pain in a fixed spot, chest pain or abnormal menstrual flow should be checked by a doctor promptly.",
        "點知自己係唔係血瘀質？": "How do I know if I have a Blood Stasis constitution?",
        "血瘀質飲食要留意咩？": "What should I watch in my diet with a Blood Stasis constitution?",
        "飲食均衡，適量山楂、玫瑰花等食材；避免長期久坐唔郁，配合伸展同散步促進循環。日常食療茶飲可參考洛神山楂玫瑰飲（活血理氣、疏通經絡），但要留意禁忌：本飲有活血行氣之效，孕婦忌用，月經量多者經期應暫停；山楂與洛神花味酸，胃酸過多或胃潰瘍者不宜空腹飲用。":
          "Eat a balanced diet, with ingredients such as hawthorn and rosebud in moderation. Avoid sitting still for long stretches; stretching and walking help circulation. For a daily food-therapy drink, see the Hibiscus, Hawthorn & Rosebud Infusion (moves blood and Qi), but note the cautions: this blood-moving infusion is contraindicated in pregnancy and should be paused during heavy menstrual flow, and as hawthorn and hibiscus are sour, those with excess stomach acid or gastric ulcers should not drink it on an empty stomach."
      }
    },
    qiyu: {
      title: "What Is the Qi Stagnation Constitution? Signs & Dietary Care | ZHIJI",
      desc: "Qi Stagnation is one of the nine TCM constitution types, characterised by constrained Qi and a sensitive, pensive nature. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Qi Stagnation constitution,Qi Stagnation signs,Qi Stagnation diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 氣鬱質": "/ Qi Stagnation",
        "氣鬱質係咩？": "What is the Qi Stagnation constitution?",
        "氣機鬱滯 · 敏感多慮 · Qi Stagnation": "Constrained Qi · Sensitive & Pensive",
        "氣鬱質插圖": "Illustration of the Qi Stagnation constitution",
        "氣鬱質係中醫九型體質之一，特點係": "Qi Stagnation is one of the nine constitution types in Chinese medicine, characterised by ",
        "氣機鬱滯 · 敏感多慮": "constrained Qi and a sensitive, pensive nature",
        "。情緒容易受環境影響、常不自覺嘆氣、胸脅或胃脘偶有脹悶感，入睡前思緒紛飛。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". Emotions easily affected by surroundings, frequent unconscious sighing, occasional fullness in the chest, ribs or stomach, and racing thoughts before sleep. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "氣鬱質特徵與常見表現": "Features and common signs of the Qi Stagnation constitution",
        "情緒容易受環境影響，敏感多慮": "Emotions easily affected by surroundings; sensitive and pensive",
        "常不自覺嘆氣，胸脅脹悶": "Frequent unconscious sighing and fullness in the chest and ribs",
        "胃脘偶有脹悶，食慾受情緒影響": "Occasional stomach fullness; appetite affected by mood",
        "入睡前思緒紛飛，難以放鬆": "Racing thoughts before sleep, hard to relax",
        "氣鬱質飲食調養": "Dietary care for the Qi Stagnation constitution",
        "飲食定時，適量佛手、玫瑰花、陳皮等芳香理氣食材；減少咖啡因同酒精，唔好用暴食紓壓。":
          "Eat at regular times, with aromatic Qi-moving ingredients such as finger citron, rosebud and aged tangerine peel in moderation. Cut back on caffeine and alcohol, and do not use binge eating to relieve stress.",
        "佛手、玫瑰花、陳皮、合歡皮": "Finger Citron, Rosebud, Aged Tangerine Peel, Albizia Bark",
        "佛手玫瑰陳皮舒肝茶（疏肝解鬱、寬胸理氣）": "Finger Citron, Rosebud & Tangerine Peel Tea (soothes the liver, eases constraint)",
        "禁忌與不適宜人群：玫瑰花有活血之效，孕婦及月經量多者慎用；本茶以行氣為主，氣虛乏力明顯者不宜長期大量飲用。":
          "Cautions and who should avoid it: Rosebud moves blood — use with caution in pregnancy or with heavy menstrual flow. As this tea mainly moves Qi, those with marked Qi deficiency and fatigue should avoid long-term heavy use.",
        "氣鬱質起居建議": "Lifestyle guidance for the Qi Stagnation constitution",
        "多接觸自然山林與陽光，培養書寫、茶道或音樂等靜心嗜好，睡前遠離螢幕。":
          "Spend more time in nature and sunlight, cultivate calming pastimes such as journaling, tea or music, and keep away from screens before bed.",
        "如情緒低落或焦慮持續影響生活、睡眠同工作，甚至出現傷害自己嘅念頭，請即刻尋求專業協助或致電緊急服務。":
          "If low mood or anxiety persistently affects your life, sleep and work — or if thoughts of harming yourself arise — seek professional help immediately or call emergency services.",
        "點知自己係唔係氣鬱質？": "How do I know if I have a Qi Stagnation constitution?",
        "氣鬱質飲食要留意咩？": "What should I watch in my diet with a Qi Stagnation constitution?",
        "飲食定時，適量佛手、玫瑰花、陳皮等芳香理氣食材；減少咖啡因同酒精，唔好用暴食紓壓。日常食療茶飲可參考佛手玫瑰陳皮舒肝茶（疏肝解鬱、寬胸理氣），但要留意禁忌：玫瑰花有活血之效，孕婦及月經量多者慎用；本茶以行氣為主，氣虛乏力明顯者不宜長期大量飲用。":
          "Eat at regular times, with aromatic Qi-moving ingredients such as finger citron, rosebud and aged tangerine peel in moderation. Cut back on caffeine and alcohol, and do not use binge eating to relieve stress. For a daily food-therapy drink, see the Finger Citron, Rosebud & Tangerine Peel Tea (soothes the liver, eases constraint), but note the cautions: rosebud moves blood, so use it with caution in pregnancy or with heavy menstrual flow, and as this tea mainly moves Qi, those with marked Qi deficiency and fatigue should avoid long-term heavy use."
      }
    },
    tebing: {
      title: "What Is the Inherited Special Constitution? Signs & Dietary Care | ZHIJI",
      desc: "The Inherited Special type is one of the nine TCM constitution types, characterised by innate sensitivity and reactivity. Learn its common signs, diet and lifestyle guidance and a tea reference, then take the free constitution assessment to see your own tendency. The assessment is for tendency reference only, not a diagnosis.",
      keywords: "Inherited Special constitution,sensitive constitution signs,sensitive constitution diet,nine constitution types,constitution assessment,ZHIJI",
      strings: {
        "／ 特稟質": "/ Inherited Special",
        "特稟質係咩？": "What is the Inherited Special constitution?",
        "先天敏感 · 易受外邪 · Inherited Special": "Innate Sensitivity · Reactive",
        "特稟質插圖": "Illustration of the Inherited Special constitution",
        "特稟質係中醫九型體質之一，特點係": "The Inherited Special type is one of the nine constitution types in Chinese medicine, characterised by ",
        "先天敏感 · 易受外邪": "innate sensitivity and reactivity to external triggers",
        "。對季節交替、花粉、塵蟎或特定食物較為敏感，晨起偶有打噴嚏、鼻癢或皮膚泛紅。體質係一種傾向，唔係疾病診斷；一個人可以同時有主體質同兼夾傾向，亦會隨飲食、作息同節氣慢慢變化。":
          ". Sensitivity to seasonal change, pollen, dust mites or specific foods, with occasional morning sneezing, an itchy nose or reddened skin. A constitution is a tendency, not a disease diagnosis; a person can have a primary constitution alongside secondary tendencies, and it can shift gradually with diet, routine and the seasons.",
        "特稟質特徵與常見表現": "Features and common signs of the Inherited Special constitution",
        "對季節交替、花粉、塵蟎較敏感": "Sensitive to seasonal change, pollen and dust mites",
        "晨起打噴嚏、鼻癢流鼻水": "Morning sneezing, itchy nose and runny nose",
        "皮膚容易泛紅、起風癩": "Skin that easily reddens or breaks out in hives",
        "對特定食物或氣味反應較大": "Stronger reactions to specific foods or smells",
        "特稟質飲食調養": "Dietary care for the Inherited Special constitution",
        "飲食力求單純天然，留意自己嘅過敏原並避免接觸；新食材先少量試食，唔好一次試多種。":
          "Keep your diet simple and natural, note your own allergens and avoid them. Try new ingredients in small amounts first, and do not try several at once.",
        "紫蘇葉、防風、烏梅、甘草": "Perilla Leaf, Saposhnikovia, Smoked Plum, Licorice",
        "紫蘇烏梅甘草飲（固表斂氣、溫潤護衛）": "Perilla Leaf, Smoked Plum & Licorice Infusion (supports the defensive Qi)",
        "禁忌與不適宜人群：特稟質人士對食材較敏感，首次飲用宜先少量試飲、無不適才續用；如已知對紫蘇或相關食材過敏，請勿飲用。甘草同樣不宜長期大量服用。":
          "Cautions and who should avoid it: People with this sensitive constitution should trial a small amount first and continue only if well tolerated; do not drink if you are known to be allergic to perilla or related ingredients. Licorice is likewise not for long-term heavy use.",
        "特稟質起居建議": "Lifestyle guidance for the Inherited Special constitution",
        "居室勤換洗寢具、保持潔淨，換季時注意頭頸保暖並配戴口罩，飲食力求單純天然。":
          "Change and wash bedding often and keep your room clean; in seasonal transitions keep your head and neck warm and wear a mask, and keep your diet simple and natural.",
        "如出現呼吸困難、嘴唇腫脹、全身風癩等嚴重過敏反應，請即刻求醫或致電緊急服務；反覆鼻敏感或濕疹亦應求醫跟進。":
          "Difficulty breathing, swollen lips or hives all over the body are signs of a severe allergic reaction — seek medical care immediately or call emergency services. Recurring allergic rhinitis or eczema should also be followed up by a doctor.",
        "點知自己係唔係特稟質？": "How do I know if I have an Inherited Special constitution?",
        "特稟質飲食要留意咩？": "What should I watch in my diet with an Inherited Special constitution?",
        "飲食力求單純天然，留意自己嘅過敏原並避免接觸；新食材先少量試食，唔好一次試多種。日常食療茶飲可參考紫蘇烏梅甘草飲（固表斂氣、溫潤護衛），但要留意禁忌：特稟質人士對食材較敏感，首次飲用宜先少量試飲、無不適才續用；如已知對紫蘇或相關食材過敏，請勿飲用。甘草同樣不宜長期大量服用。":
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

  applyLanguage();
  window.addEventListener("storage", function (e) {
    if (e.key === LANG_KEY) applyLanguage();
  });
})();
