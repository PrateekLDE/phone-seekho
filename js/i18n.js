/* ---------- All UI text ---------- */
const T = {
hin: {
 logoTip:"Home par jaayein", langTip:"Bhasha badlein",
 h1:"Phone chalana seekhiye, bina dare", sub:"Ek kaam chuniye. Jahan peela gola chamke, wahan dabaaiye.",
 note:"🛡️ Yeh sirf practice hai. Na asli paise, na asli message. Apna asli PIN ya OTP yahan kabhi mat likhiye.",
 done:"✅ Practice ho gayi", step:"Step {n} / {t}", replay:"🔁 Step dobara", home:"🏠 Ghar", replayTip:"Yeh step dobara dekhein", homeTip:"Shuru ke page par jaayein",
 again:"Dobara practice karein", goHome:"Ghar wapas jaayein", demo:"PRACTICE",
 wrong:"Koi baat nahi! Chamakte hue peele gole wala button dabaaiye.", replayed:"Phir se: ",

 m_wa:"WhatsApp: Live Location bhejna", d_wa:"Bachchon ko batayein aap kahan hain",
 m_upi:"UPI: Scan & Pay", d_upi:"Aur jaaniye: PIN kab daalna hai?",
 m_cab:"Auto / Cab book karna", d_cab:"Ola, Uber, Rapido jaise apps",
 m_scam:"Scam Shield", d_scam:"Nakli request aur OTP thagi pehchaniye",

 wa1:"Rahul (beta) ki chat kholiye.", wa2:"Neeche 📎 (attach) button dabaaiye.", wa3:"Ab 'Location' chuniye.", wa4:"'Live location share karein' dabaaiye.", wa5:"Kitni der dikhani hai? '1 ghanta' chuniye.", wa6:"Ab hara 'Bhejein' button dabaaiye.", wa7:"Shabaash! Location chali gayi.",
 chats:"Chats", son:"Rahul (Beta)", sonMsg:"Mummy, aap kahan ho?", daughter:"Priya (Beti)", daughterMsg:"Khana kha liya?", group:"Parivaar Group", groupMsg:"Good morning 🌸",
 typeMsg:"Message likhein", attach:"Attach", doc:"Document", camera:"Camera", gallery:"Gallery", location:"Location", contact:"Contact",
 sendLoc:"Location bhejein", liveShare:"Live location share karein", curLoc:"Abhi wali jagah bhejein", howLong:"Kitni der tak?", m15:"15 minute", h1h:"1 ghanta", h8:"8 ghante", send:"Bhejein ➤", liveOn:"📍 Live location · 1 ghanta", stop:"Sharing band karein",
 waWin:"Live location sirf apne bharose wale logon ko bhejein. Kabhi bhi band kar sakte hain.",

 u1:"Dukaan par paise dene hain. '📷 QR Scan karein' dabaaiye.", u2:"Camera ko QR code par rakhiye. Practice mein QR par dabaaiye.", u3:"Dukaandaar ka naam aur rakam jaanchiye. Phir 'Pay ₹120' dabaaiye.", u4:"Ruk kar yeh zaroori baat padhiye.", u5:"Practice PIN 1234 daaliye. Pehle 1 dabaaiye.", u6:"Ab 2 dabaaiye.", u7:"Ab 3 dabaaiye.", u8:"Ab 4 dabaaiye.", u9:"Ab hara ✓ dabaaiye.", u10:"Payment ho gaya! Hara tick dekhiye.",
 payApp:"Practice Pay", scan:"📷 QR Scan karein", toNum:"📱 Mobile number par bhejein", bal:"🏦 Balance dekhein", scanTitle:"QR Scan", scanHint:"QR code ko chaukor ke andar rakhein", qrLbl:"Practice QR code",
 shop:"Sharma Kirana Store", verified:"Naam dukaandaar se milaa lein", pay:"Pay ₹120", cancel:"Cancel",
 safeH:"⚠️ PIN kab daalna hai?", safe1:"Paise RECEIVE karne ke liye PIN kabhi nahi daalte.", safe2:"PIN sirf tab, jab AAP paise bhej rahe hon ya balance dekh rahe hon. PIN kisi ko mat batayein.", got:"Samajh gaya / gayi 👍",
 pinTitle:"UPI PIN daalein", pinSub:"₹120 → Sharma Kirana Store", pinOnly:"Sirf practice PIN: 1234", pinWrong:"Yahan sirf practice PIN 1234 hai. Apna asli PIN kabhi mat daaliye.", del:"Mitaayein", ok:"PIN confirm karein",
 paid:"Payment safal!", amt:"₹120", uWin:"Paise dene ke baad dukaandaar se confirm karwa lein.",

 c1:"'Kahan jaana hai?' par dabaaiye.", c2:"Apni manzil chuniye: Railway Station.", c3:"Sawari chuniye: 'Auto' dabaaiye.", c4:"Kiraya dekhiye, phir 'Auto book karein' dabaaiye.", c5:"Driver aa gaya. Gaadi number milaayein, baith kar 'Main baith gaya' dabaaiye.", c6:"Ride shuru! Aapne kar dikhaya.",
 cabApp:"Practice Cab", pickup:"📍 Pickup: Ghar, Gandhi Nagar", where:"🔍 Kahan jaana hai?", station:"Railway Station", stationD:"5 km door", mandir:"Shiv Mandir", mandirD:"2 km door", hosp:"City Hospital", hospD:"4 km door",
 auto:"Auto", autoD:"3 min mein · ₹85", bike:"Bike", bikeD:"2 min mein · ₹45", car:"Cab (AC)", carD:"6 min mein · ₹160", bookAuto:"Auto book karein", cash:"💵 Cash se payment",
 driver:"Ramesh ji aa rahe hain", plate:"Gaadi number: DL 1R AB 4321", rideOtp:"Ride OTP: 5821", otpTip:"Yeh OTP sirf gaadi mein baithne ke baad driver ko batayein. Phone par kisi ko nahi.", sat:"Main baith gaya / gayi", riding:"Station ja rahe hain", cWin:"Baithne se pehle gaadi number zaroor milaayein.",

 s1:"Paise 'milne' ka message aaya hai. Yeh chaal hai! 'Decline' dabaaiye.", s2:"Bahut badhiya! Ab ek aur chaal dekhte hain. 'Aage badhein' dabaaiye.", s3:"Anjaan aadmi OTP maang raha hai. 'Call kaatein' dabaaiye.", s4:"Aap dono baar bach gaye!",
 reqTitle:"Paise ki Request", reqFrom:"'Lucky Draw Office' ne request bheji", reqMsg:"Badhai ho! ₹5,000 inaam paane ke liye Pay dabaayein aur PIN daalein.", reqPay:"Pay ₹5,000", decline:"Decline ✋",
 sPayBad:"Rukiye! 'Pay' dabane se paise AAPKE khaate se jaate hain. Inaam ke liye PIN nahi lagta. Decline dabaaiye.",
 blocked:"Request mana kar di", blockedMsg:"Aapke paise safe hain. Collect request ka matlab hai saamne wala aapse paise MAANG raha hai.", next:"Aage badhein ➜",
 caller:"Anjaan number", callMsg:"“Main bank se bol raha hoon. Aapka account aaj band ho jayega. Phone par aaya OTP jaldi batayein!”", sms:"SMS: Aapka OTP 493027 hai. Kisi ko na batayein.", tell:"OTP batayein", hang:"📵 Call kaatein",
 sOtpBad:"Rukiye! OTP batane se thag aapka paisa nikaal sakta hai. Bank kabhi OTP nahi maangta. Call kaatiye.",
 safeNow:"Aap safe hain!", sWin:"Dhokha ho jaaye to turant 1930 par call karein ya cybercrime.gov.in par shikayat karein, aur apne bank ko batayein."
},
hi: {
 logoTip:"होम पर जाएँ", langTip:"भाषा बदलें",
 h1:"फ़ोन चलाना सीखिए, बिना डरे", sub:"एक काम चुनिए। जहाँ पीला घेरा चमके, वहाँ दबाइए।",
 note:"🛡️ यह सिर्फ़ अभ्यास है। न असली पैसे, न असली संदेश। अपना असली पिन या ओटीपी यहाँ कभी मत लिखिए।",
 done:"✅ अभ्यास हो गया", step:"कदम {n} / {t}", replay:"🔁 कदम दोबारा", home:"🏠 घर", replayTip:"यह कदम दोबारा देखें", homeTip:"शुरू के पन्ने पर जाएँ",
 again:"दोबारा अभ्यास करें", goHome:"घर वापस जाएँ", demo:"अभ्यास",
 wrong:"कोई बात नहीं! चमकते हुए पीले घेरे वाला बटन दबाइए।", replayed:"फिर से: ",

 m_wa:"व्हाट्सऐप: लाइव लोकेशन भेजना", d_wa:"बच्चों को बताएँ आप कहाँ हैं",
 m_upi:"यूपीआई: स्कैन और भुगतान", d_upi:"और जानिए: पिन कब डालना है?",
 m_cab:"ऑटो / कैब बुक करना", d_cab:"ओला, उबर, रैपिडो जैसे ऐप",
 m_scam:"ठगी से बचाव", d_scam:"नकली रिक्वेस्ट और ओटीपी ठगी पहचानिए",

 wa1:"राहुल (बेटा) की चैट खोलिए।", wa2:"नीचे 📎 (अटैच) बटन दबाइए।", wa3:"अब 'लोकेशन' चुनिए।", wa4:"'लाइव लोकेशन शेयर करें' दबाइए।", wa5:"कितनी देर दिखानी है? '1 घंटा' चुनिए।", wa6:"अब हरा 'भेजें' बटन दबाइए।", wa7:"शाबाश! लोकेशन चली गई।",
 chats:"चैट", son:"राहुल (बेटा)", sonMsg:"मम्मी, आप कहाँ हो?", daughter:"प्रिया (बेटी)", daughterMsg:"खाना खा लिया?", group:"परिवार ग्रुप", groupMsg:"सुप्रभात 🌸",
 typeMsg:"संदेश लिखें", attach:"अटैच", doc:"दस्तावेज़", camera:"कैमरा", gallery:"गैलरी", location:"लोकेशन", contact:"संपर्क",
 sendLoc:"लोकेशन भेजें", liveShare:"लाइव लोकेशन शेयर करें", curLoc:"अभी वाली जगह भेजें", howLong:"कितनी देर तक?", m15:"15 मिनट", h1h:"1 घंटा", h8:"8 घंटे", send:"भेजें ➤", liveOn:"📍 लाइव लोकेशन · 1 घंटा", stop:"शेयर करना बंद करें",
 waWin:"लाइव लोकेशन सिर्फ़ भरोसे वाले लोगों को भेजें। इसे कभी भी बंद कर सकते हैं।",

 u1:"दुकान पर पैसे देने हैं। '📷 क्यूआर स्कैन करें' दबाइए।", u2:"कैमरा क्यूआर कोड पर रखिए। अभ्यास में क्यूआर पर दबाइए।", u3:"दुकानदार का नाम और रकम जाँचिए। फिर '₹120 दें' दबाइए।", u4:"रुककर यह ज़रूरी बात पढ़िए।", u5:"अभ्यास पिन 1234 डालिए। पहले 1 दबाइए।", u6:"अब 2 दबाइए।", u7:"अब 3 दबाइए।", u8:"अब 4 दबाइए।", u9:"अब हरा ✓ दबाइए।", u10:"भुगतान हो गया! हरा निशान देखिए।",
 payApp:"अभ्यास पे", scan:"📷 क्यूआर स्कैन करें", toNum:"📱 मोबाइल नंबर पर भेजें", bal:"🏦 बैलेंस देखें", scanTitle:"क्यूआर स्कैन", scanHint:"क्यूआर कोड को चौकोर के अंदर रखें", qrLbl:"अभ्यास क्यूआर कोड",
 shop:"शर्मा किराना स्टोर", verified:"नाम दुकानदार से मिला लें", pay:"₹120 दें", cancel:"रद्द करें",
 safeH:"⚠️ पिन कब डालना है?", safe1:"पैसे पाने के लिए पिन कभी नहीं डालते।", safe2:"पिन सिर्फ़ तब, जब आप पैसे भेज रहे हों या बैलेंस देख रहे हों। पिन किसी को मत बताएँ।", got:"समझ गया / गई 👍",
 pinTitle:"यूपीआई पिन डालें", pinSub:"₹120 → शर्मा किराना स्टोर", pinOnly:"सिर्फ़ अभ्यास पिन: 1234", pinWrong:"यहाँ सिर्फ़ अभ्यास पिन 1234 है। अपना असली पिन कभी मत डालिए।", del:"मिटाएँ", ok:"पिन पक्का करें",
 paid:"भुगतान सफल!", amt:"₹120", uWin:"पैसे देने के बाद दुकानदार से पुष्टि करवा लें।",

 c1:"'कहाँ जाना है?' पर दबाइए।", c2:"अपनी मंज़िल चुनिए: रेलवे स्टेशन।", c3:"सवारी चुनिए: 'ऑटो' दबाइए।", c4:"किराया देखिए, फिर 'ऑटो बुक करें' दबाइए।", c5:"ड्राइवर आ गया। गाड़ी नंबर मिलाएँ, बैठकर 'मैं बैठ गया' दबाइए।", c6:"सफ़र शुरू! आपने कर दिखाया।",
 cabApp:"अभ्यास कैब", pickup:"📍 पिकअप: घर, गांधी नगर", where:"🔍 कहाँ जाना है?", station:"रेलवे स्टेशन", stationD:"5 किमी दूर", mandir:"शिव मंदिर", mandirD:"2 किमी दूर", hosp:"सिटी अस्पताल", hospD:"4 किमी दूर",
 auto:"ऑटो", autoD:"3 मिनट में · ₹85", bike:"बाइक", bikeD:"2 मिनट में · ₹45", car:"कैब (एसी)", carD:"6 मिनट में · ₹160", bookAuto:"ऑटो बुक करें", cash:"💵 नकद भुगतान",
 driver:"रमेश जी आ रहे हैं", plate:"गाड़ी नंबर: DL 1R AB 4321", rideOtp:"सफ़र ओटीपी: 5821", otpTip:"यह ओटीपी गाड़ी में बैठने के बाद ही ड्राइवर को बताएँ। फ़ोन पर किसी को नहीं।", sat:"मैं बैठ गया / गई", riding:"स्टेशन जा रहे हैं", cWin:"बैठने से पहले गाड़ी नंबर ज़रूर मिलाएँ।",

 s1:"पैसे 'मिलने' का संदेश आया है। यह चाल है! 'मना करें' दबाइए।", s2:"बहुत बढ़िया! अब एक और चाल देखते हैं। 'आगे बढ़ें' दबाइए।", s3:"अनजान आदमी ओटीपी माँग रहा है। 'कॉल काटें' दबाइए।", s4:"आप दोनों बार बच गए!",
 reqTitle:"पैसे की रिक्वेस्ट", reqFrom:"'लकी ड्रॉ ऑफ़िस' ने रिक्वेस्ट भेजी", reqMsg:"बधाई हो! ₹5,000 इनाम पाने के लिए 'दें' दबाएँ और पिन डालें।", reqPay:"₹5,000 दें", decline:"मना करें ✋",
 sPayBad:"रुकिए! 'दें' दबाने से पैसे आपके खाते से जाते हैं। इनाम के लिए पिन नहीं लगता। 'मना करें' दबाइए।",
 blocked:"रिक्वेस्ट मना कर दी", blockedMsg:"आपके पैसे सुरक्षित हैं। कलेक्ट रिक्वेस्ट का मतलब है सामने वाला आपसे पैसे माँग रहा है।", next:"आगे बढ़ें ➜",
 caller:"अनजान नंबर", callMsg:"“मैं बैंक से बोल रहा हूँ। आपका खाता आज बंद हो जाएगा। फ़ोन पर आया ओटीपी जल्दी बताइए!”", sms:"SMS: आपका ओटीपी 493027 है। किसी को न बताएँ।", tell:"ओटीपी बताएँ", hang:"📵 कॉल काटें",
 sOtpBad:"रुकिए! ओटीपी बताने से ठग आपका पैसा निकाल सकता है। बैंक कभी ओटीपी नहीं माँगता। कॉल काटिए।",
 safeNow:"आप सुरक्षित हैं!", sWin:"धोखा हो जाए तो तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें, और अपने बैंक को बताएँ।"
}};
