// Dữ liệu từ vựng (khớp 100% với 19 slide Buổi 2–20) và bài Nghe – Đọc tương tác.
window.COURSE_DATA = {
  lessons: [
    { buoi: 2, title: "Who are you? (to be)", type: "teach" },
    { buoi: 3, title: "What’s this? (a/an, số nhiều)", type: "teach" },
    { buoi: 4, title: "This or that? (Màu sắc, quần áo · KT1)", type: "teach" },
    { buoi: 5, title: "My family (my/his/her, ’s)", type: "teach" },
    { buoi: 6, title: "How much is it? (Số 20–100, giá tiền)", type: "teach" },
    { buoi: 7, title: "My home (there is/are)", type: "teach" },
    { buoi: 8, title: "Review & test 2 (Ôn Buổi 5–7)", type: "review", range: [5, 7] },
    { buoi: 9, title: "I can swim! (can / can’t)", type: "teach" },
    { buoi: 10, title: "What time is it? (Giờ, thứ, tháng)", type: "teach" },
    { buoi: 11, title: "My day (Hiện tại đơn I/you/we/they)", type: "teach" },
    { buoi: 12, title: "He gets up at six (-s/-es · KT3)", type: "teach" },
    { buoi: 13, title: "Food and drink (don’t / doesn’t)", type: "teach" },
    { buoi: 14, title: "Do you like it? (Do/Does, like + V-ing)", type: "teach" },
    { buoi: 15, title: "What do you do? (Nghề, câu hỏi Wh-)", type: "teach" },
    { buoi: 16, title: "How often? (Trạng từ tần suất · KT4)", type: "teach" },
    { buoi: 17, title: "Getting around (Phương tiện, địa điểm)", type: "teach" },
    { buoi: 18, title: "What’s the weather like? (Thời tiết, mùa)", type: "teach" },
    { buoi: 19, title: "Review: phase 1a (Ôn tổng hợp)", type: "review", range: [2, 18] },
    { buoi: 20, title: "Kiểm tra cuối giai đoạn 1a", type: "review", range: [2, 18] }
  ],

  cards: [
    // ===== BUỔI 2: Who are you? (to be) =====
    { id: "b2_name", buoi: 2, en: "name", speakText: "name", vi: "tên", ipa: "/neɪm/", example: "My name is Lan." },
    { id: "b2_years_old", buoi: 2, en: "years old", speakText: "sixteen years old", vi: "tuổi", ipa: "/jɪəz əʊld/", tip: "Chú ý nối âm /z/ sang old: years‿old. Đừng bỏ âm -s ở years!", example: "I’m sixteen years old." },
    { id: "b2_student", buoi: 2, en: "student", speakText: "student", vi: "học sinh, sinh viên", ipa: "/ˈstjuːdənt/", example: "I’m a student." },
    { id: "b2_job", buoi: 2, en: "job", speakText: "job", vi: "nghề, công việc", ipa: "/dʒɒb/", example: "What’s your job?" },
    { id: "b2_doctor", buoi: 2, en: "doctor", speakText: "doctor", vi: "bác sĩ", ipa: "/ˈdɒktə/", example: "He’s a doctor." },
    { id: "b2_from", buoi: 2, en: "from", speakText: "from", vi: "đến từ (quê ở)", ipa: "/frɒm/", example: "I’m from Da Nang." },
    { id: "b2_live", buoi: 2, en: "live", speakText: "live", vi: "sống", ipa: "/lɪv/", tip: "Âm /ɪ/ ngắn, đọc gọn rồi bật nhẹ âm /v/ cuối.", example: "I live in Ha Noi." },
    { id: "b2_city", buoi: 2, en: "city", speakText: "city", vi: "thành phố", ipa: "/ˈsɪti/", example: "Ha Noi is a big city." },
    { id: "b2_family", buoi: 2, en: "family", speakText: "family", vi: "gia đình", ipa: "/ˈfæməli/", example: "My family is small." },
    { id: "b2_brother", buoi: 2, en: "brother", speakText: "brother", vi: "anh trai, em trai", ipa: "/ˈbrʌðə/", example: "He’s my brother." },
    { id: "b2_sister", buoi: 2, en: "sister", speakText: "sister", vi: "chị gái, em gái", ipa: "/ˈsɪstə/", example: "She’s my sister." },
    { id: "b2_friend", buoi: 2, en: "friend", speakText: "friend", vi: "bạn", ipa: "/frend/", example: "Hoa is my friend." },
    { id: "b2_p1", buoi: 2, en: "Nice to meet you.", speakText: "Nice to meet you.", vi: "Rất vui được gặp bạn.", ipa: "/naɪs tə miːt juː/", tip: "Học thuộc cả cụm, không cần tách ngữ pháp.", example: "Hi, I’m Quan. Nice to meet you." },
    { id: "b2_p2", buoi: 2, en: "How do you spell that?", speakText: "How do you spell that?", vi: "Bạn đánh vần thế nào?", ipa: "/haʊ duː juː spel ðæt/", example: "How do you spell that? — D-A-N-G." },
    { id: "b2_p3", buoi: 2, en: "Sorry, can you say that again?", speakText: "Sorry, can you say that again?", vi: "Xin lỗi, bạn nói lại được không?", ipa: "/ˈsɒri kæn juː seɪ ðæt əˈɡen/", example: "Sorry, can you say that again?" },
    { id: "b2_theyre", buoi: 2, en: "they’re", speakText: "they're", vi: "họ là / chúng là (they are)", ipa: "/ðeə/", tip: "Đọc gọn 1 âm GIỐNG HỆT chữ “there” (/ðeə/). Đừng đọc thành “thây-rơ”!", example: "They’re my keys." },

    // ===== BUỔI 3: What's this? (a/an & số nhiều) =====
    { id: "b3_book", buoi: 3, en: "a book", speakText: "a book", vi: "quyển sách", ipa: "/ə bʊk/", example: "It’s a book." },
    { id: "b3_pen", buoi: 3, en: "a pen", speakText: "a pen", vi: "cái bút", ipa: "/ə pen/", example: "This is a pen." },
    { id: "b3_bag", buoi: 3, en: "a bag", speakText: "a bag", vi: "cái túi, cặp", ipa: "/ə bæɡ/", example: "This is my bag." },
    { id: "b3_phone", buoi: 3, en: "a phone", speakText: "a phone", vi: "điện thoại", ipa: "/ə fəʊn/", example: "It’s a phone." },
    { id: "b3_key", buoi: 3, en: "a key", speakText: "a key", vi: "chìa khóa", ipa: "/ə kiː/", example: "It’s a key." },
    { id: "b3_cup", buoi: 3, en: "a cup", speakText: "a cup", vi: "cái cốc", ipa: "/ə kʌp/", example: "It’s a cup." },
    { id: "b3_box", buoi: 3, en: "a box", speakText: "a box", vi: "cái hộp", ipa: "/ə bɒks/", tip: "Số nhiều thêm -es: two boxes /ˈbɒksɪz/ (2 âm tiết).", example: "Two boxes are on the table." },
    { id: "b3_watch", buoi: 3, en: "a watch", speakText: "a watch", vi: "đồng hồ đeo tay", ipa: "/ə wɒtʃ/", tip: "Số nhiều thêm -es: three watches /ˈwɒtʃɪz/ (2 âm tiết).", example: "Three watches." },
    { id: "b3_chair", buoi: 3, en: "a chair", speakText: "a chair", vi: "cái ghế", ipa: "/ə tʃeə/", example: "It’s a chair." },
    { id: "b3_umbrella", buoi: 3, en: "an umbrella", speakText: "an umbrella", vi: "cái ô", ipa: "/æn ʌmˈbrelə/", tip: "Bắt đầu bằng âm nguyên âm “u” → BẮT BUỘC dùng “an” (an‿umbrella), KHÔNG nói “a umbrella”!", example: "It’s an umbrella." },
    { id: "b3_apple", buoi: 3, en: "an apple", speakText: "an apple", vi: "quả táo", ipa: "/æn ˈæpəl/", tip: "Đọc nối: an‿apple.", example: "I have an apple." },
    { id: "b3_egg", buoi: 3, en: "an egg", speakText: "an egg", vi: "quả trứng", ipa: "/æn eɡ/", tip: "Đọc nối: an‿egg.", example: "It’s an egg." },
    { id: "b3_books", buoi: 3, en: "books / keys / pens", speakText: "books, keys, pens", vi: "những quyển sách / chìa khóa / bút", ipa: "/bʊks · kiːz · penz/", tip: "Khi đọc CẢ CÂU nhớ xì nhẹ âm -s/-z cuối từng từ số nhiều!", example: "Two pens and three books." },
    { id: "b3_boxes", buoi: 3, en: "boxes / watches", speakText: "boxes, watches", vi: "những cái hộp / đồng hồ", ipa: "/ˈbɒksɪz · ˈwɒtʃɪz/", tip: "Đuôi -es thêm 1 âm tiết: vỗ tay 2 lần (box-es, watch-es).", example: "Two boxes and three watches." },
    { id: "b3_teens", buoi: 3, en: "thirteen / fifteen / eighteen", speakText: "thirteen, fifteen, eighteen", vi: "13 / 15 / 18", ipa: "/θɜːˈtiːn · fɪfˈtiːn · eɪˈtiːn/", tip: "Nhấn trọng âm vào đuôi -TEEN.", example: "I’m fifteen years old." },

    // ===== BUỔI 4: Colours, clothes & this/that/these/those =====
    { id: "b4_red", buoi: 4, en: "red", speakText: "red", vi: "màu đỏ", ipa: "/red/", example: "That’s a red hat." },
    { id: "b4_blue", buoi: 4, en: "blue", speakText: "blue", vi: "màu xanh dương", ipa: "/bluː/", example: "My T-shirt is blue." },
    { id: "b4_green", buoi: 4, en: "green", speakText: "green", vi: "màu xanh lá", ipa: "/ɡriːn/", tip: "Âm /iː/ dài giống sheep, seat.", example: "Those are green boxes." },
    { id: "b4_yellow", buoi: 4, en: "yellow", speakText: "yellow", vi: "màu vàng", ipa: "/ˈjeləʊ/", example: "It’s a yellow cup." },
    { id: "b4_black", buoi: 4, en: "black", speakText: "black", vi: "màu đen", ipa: "/blæk/", example: "They’re black shoes." },
    { id: "b4_white", buoi: 4, en: "white", speakText: "white", vi: "màu trắng", ipa: "/waɪt/", example: "Those white shoes aren’t mine." },
    { id: "b4_shirt", buoi: 4, en: "a shirt", speakText: "a shirt", vi: "áo sơ mi", ipa: "/ə ʃɜːt/", example: "It’s a white shirt." },
    { id: "b4_tshirt", buoi: 4, en: "a T-shirt", speakText: "a T-shirt", vi: "áo phông", ipa: "/ə ˈtiːʃɜːt/", example: "My T-shirt is blue." },
    { id: "b4_shoes", buoi: 4, en: "shoes", speakText: "shoes", vi: "đôi giày (luôn số nhiều)", ipa: "/ʃuːz/", tip: "Shoes luôn đi với are / they’re và có âm /z/ cuối!", example: "These are my black shoes." },
    { id: "b4_hat", buoi: 4, en: "a hat", speakText: "a hat", vi: "cái mũ", ipa: "/ə hæt/", example: "That’s a red hat." },
    { id: "b4_jacket", buoi: 4, en: "a jacket", speakText: "a jacket", vi: "áo khoác", ipa: "/ə ˈdʒækɪt/", example: "It’s a black jacket." },
    { id: "b4_dress", buoi: 4, en: "a dress", speakText: "a dress", vi: "váy liền", ipa: "/ə dres/", example: "It’s a yellow dress." },
    { id: "b4_this", buoi: 4, en: "this", speakText: "this", vi: "cái này (gần, 1 cái)", ipa: "/ðɪs/", tip: "Âm /ɪ/ ngắn, kết thúc bằng /s/.", example: "This is my pen." },
    { id: "b4_that", buoi: 4, en: "that", speakText: "that", vi: "cái kia (xa, 1 cái)", ipa: "/ðæt/", example: "That is a red hat." },
    { id: "b4_these", buoi: 4, en: "these", speakText: "these", vi: "những cái này (gần, nhiều cái)", ipa: "/ðiːz/", tip: "Khác “this”: âm /iː/ dài + đuôi /z/ cuối!", example: "These are my keys." },
    { id: "b4_those", buoi: 4, en: "those", speakText: "those", vi: "những cái kia (xa, nhiều cái)", ipa: "/ðəʊz/", tip: "Có âm /z/ cuối, luôn đi với “are”.", example: "Those are your shoes." },

    // ===== BUỔI 5: Family =====
    { id: "b5_mother", buoi: 5, en: "mother", speakText: "mother", vi: "mẹ", example: "My mother’s name is Hoa." },
    { id: "b5_father", buoi: 5, en: "father", speakText: "father", vi: "bố", example: "His father is a driver." },
    { id: "b5_parents", buoi: 5, en: "parents", speakText: "parents", vi: "bố mẹ", example: "My parents live in Ha Noi." },
    { id: "b5_son", buoi: 5, en: "son", speakText: "son", vi: "con trai", example: "He’s their son." },
    { id: "b5_daughter", buoi: 5, en: "daughter", speakText: "daughter", vi: "con gái", example: "She’s our daughter." },
    { id: "b5_grandmother", buoi: 5, en: "grandmother", speakText: "grandmother", vi: "bà", example: "My grandmother is seventy." },
    { id: "b5_grandfather", buoi: 5, en: "grandfather", speakText: "grandfather", vi: "ông", example: "My grandfather is kind." },
    { id: "b5_uncle", buoi: 5, en: "uncle", speakText: "uncle", vi: "chú, bác, cậu", example: "This is my uncle." },
    { id: "b5_aunt", buoi: 5, en: "aunt", speakText: "aunt", vi: "cô, dì, bác gái", example: "Her aunt is a nurse." },
    { id: "b5_cousin", buoi: 5, en: "cousin", speakText: "cousin", vi: "anh chị em họ", example: "Nam is my cousin." },
    { id: "b5_husband", buoi: 5, en: "husband", speakText: "husband", vi: "chồng", example: "He’s her husband." },
    { id: "b5_wife", buoi: 5, en: "wife", speakText: "wife", vi: "vợ", example: "She’s his wife." },

    // ===== BUỔI 6: Shopping & prices =====
    { id: "b6_thousand", buoi: 6, en: "thousand", speakText: "thousand", vi: "nghìn", example: "Fifty thousand dong." },
    { id: "b6_money", buoi: 6, en: "money", speakText: "money", vi: "tiền", example: "How much money do you have?" },
    { id: "b6_price", buoi: 6, en: "price", speakText: "price", vi: "giá", example: "What’s the price?" },
    { id: "b6_shop", buoi: 6, en: "shop", speakText: "shop", vi: "cửa hàng", example: "It’s a small shop." },
    { id: "b6_market", buoi: 6, en: "market", speakText: "market", vi: "chợ", example: "I buy fruit at the market." },
    { id: "b6_cheap", buoi: 6, en: "cheap", speakText: "cheap", vi: "rẻ", example: "That’s very cheap!" },
    { id: "b6_expensive", buoi: 6, en: "expensive", speakText: "expensive", vi: "đắt", example: "This jacket is expensive." },
    { id: "b6_bread", buoi: 6, en: "bread", speakText: "bread", vi: "bánh mì", example: "How much is the bread?" },
    { id: "b6_water", buoi: 6, en: "water", speakText: "water", vi: "nước", example: "I’d like water, please." },
    { id: "b6_milk", buoi: 6, en: "milk", speakText: "milk", vi: "sữa", example: "The milk is thirty thousand dong." },
    { id: "b6_coffee", buoi: 6, en: "coffee", speakText: "coffee", vi: "cà phê", example: "How much is a cup of coffee?" },
    { id: "b6_kilo", buoi: 6, en: "kilo", speakText: "kilo", vi: "cân, ki-lô-gam", example: "One kilo of apples." },

    // ===== BUỔI 7: My home =====
    { id: "b7_house", buoi: 7, en: "house", speakText: "house", vi: "nhà", example: "I live in a house." },
    { id: "b7_flat", buoi: 7, en: "flat", speakText: "flat", vi: "căn hộ", example: "There are two rooms in my flat." },
    { id: "b7_living", buoi: 7, en: "living room", speakText: "living room", vi: "phòng khách", example: "There’s a sofa in the living room." },
    { id: "b7_bedroom", buoi: 7, en: "bedroom", speakText: "bedroom", vi: "phòng ngủ", example: "There are three bedrooms." },
    { id: "b7_kitchen", buoi: 7, en: "kitchen", speakText: "kitchen", vi: "bếp", example: "The kitchen is next to the bathroom." },
    { id: "b7_bathroom", buoi: 7, en: "bathroom", speakText: "bathroom", vi: "phòng tắm", example: "There’s a small bathroom." },
    { id: "b7_table", buoi: 7, en: "table", speakText: "table", vi: "cái bàn", example: "The keys are on the table." },
    { id: "b7_chair", buoi: 7, en: "chair", speakText: "chair", vi: "cái ghế", example: "There are four chairs." },
    { id: "b7_sofa", buoi: 7, en: "sofa", speakText: "sofa", vi: "ghế sofa", example: "The cat is under the sofa." },
    { id: "b7_bed", buoi: 7, en: "bed", speakText: "bed", vi: "giường", example: "My bag is on the bed." },
    { id: "b7_window", buoi: 7, en: "window", speakText: "window", vi: "cửa sổ", example: "My desk is next to the window." },
    { id: "b7_door", buoi: 7, en: "door", speakText: "door", vi: "cửa ra vào", example: "The shoes are by the door." },

    // ===== BUỔI 9: can / can't =====
    { id: "b9_swim", buoi: 9, en: "swim", speakText: "swim", vi: "bơi", example: "I can swim." },
    { id: "b9_cook", buoi: 9, en: "cook", speakText: "cook", vi: "nấu ăn", example: "She can cook very well." },
    { id: "b9_sing", buoi: 9, en: "sing", speakText: "sing", vi: "hát", example: "Can you sing?" },
    { id: "b9_dance", buoi: 9, en: "dance", speakText: "dance", vi: "nhảy, múa", example: "I can’t dance." },
    { id: "b9_drive", buoi: 9, en: "drive", speakText: "drive", vi: "lái ô tô", example: "My father can drive." },
    { id: "b9_ride", buoi: 9, en: "ride a bike", speakText: "ride a bike", vi: "đi xe đạp", example: "I can ride a bike." },
    { id: "b9_football", buoi: 9, en: "play football", speakText: "play football", vi: "chơi bóng đá", example: "They can play football." },
    { id: "b9_guitar", buoi: 9, en: "play the guitar", speakText: "play the guitar", vi: "chơi đàn ghi-ta", example: "He can play the guitar." },
    { id: "b9_english", buoi: 9, en: "speak English", speakText: "speak English", vi: "nói tiếng Anh", example: "We can speak English." },
    { id: "b9_draw", buoi: 9, en: "draw", speakText: "draw", vi: "vẽ", example: "She can draw well." },
    { id: "b9_run", buoi: 9, en: "run", speakText: "run", vi: "chạy", example: "He can run fast." },
    { id: "b9_read", buoi: 9, en: "read", speakText: "read", vi: "đọc", example: "I can read English books." },

    // ===== BUỔI 10: Time, days, parts of day =====
    { id: "b10_mon", buoi: 10, en: "Monday", speakText: "Monday", vi: "thứ Hai", example: "On Monday, I go to school." },
    { id: "b10_tue", buoi: 10, en: "Tuesday", speakText: "Tuesday", vi: "thứ Ba", example: "My class is on Tuesday." },
    { id: "b10_wed", buoi: 10, en: "Wednesday", speakText: "Wednesday", vi: "thứ Tư", example: "Today is Wednesday." },
    { id: "b10_thu", buoi: 10, en: "Thursday", speakText: "Thursday", vi: "thứ Năm", example: "On Thursday evening." },
    { id: "b10_fri", buoi: 10, en: "Friday", speakText: "Friday", vi: "thứ Sáu", example: "See you on Friday." },
    { id: "b10_sat", buoi: 10, en: "Saturday", speakText: "Saturday", vi: "thứ Bảy", example: "Our class is on Saturday." },
    { id: "b10_sun", buoi: 10, en: "Sunday", speakText: "Sunday", vi: "Chủ nhật", example: "I stay home on Sunday." },
    { id: "b10_weekend", buoi: 10, en: "weekend", speakText: "weekend", vi: "cuối tuần", example: "At the weekend." },
    { id: "b10_morning", buoi: 10, en: "morning", speakText: "morning", vi: "buổi sáng", example: "In the morning." },
    { id: "b10_afternoon", buoi: 10, en: "afternoon", speakText: "afternoon", vi: "buổi chiều", example: "In the afternoon." },
    { id: "b10_evening", buoi: 10, en: "evening", speakText: "evening", vi: "buổi tối", example: "In the evening." },
    { id: "b10_birthday", buoi: 10, en: "birthday", speakText: "birthday", vi: "sinh nhật", example: "When is your birthday?" },

    // ===== BUỔI 11: My day =====
    { id: "b11_getup", buoi: 11, en: "get up", speakText: "get up", vi: "thức dậy", example: "I get up at six." },
    { id: "b11_breakfast", buoi: 11, en: "have breakfast", speakText: "have breakfast", vi: "ăn sáng", example: "I have breakfast at seven." },
    { id: "b11_school", buoi: 11, en: "go to school", speakText: "go to school", vi: "đi học", example: "We go to school by bike." },
    { id: "b11_work", buoi: 11, en: "go to work", speakText: "go to work", vi: "đi làm", example: "They go to work at eight." },
    { id: "b11_lunch", buoi: 11, en: "have lunch", speakText: "have lunch", vi: "ăn trưa", example: "I have lunch at twelve." },
    { id: "b11_finish", buoi: 11, en: "finish work", speakText: "finish work", vi: "tan làm", example: "I finish work at five." },
    { id: "b11_home", buoi: 11, en: "go home", speakText: "go home", vi: "về nhà", example: "I go home at five thirty." },
    { id: "b11_hw", buoi: 11, en: "do homework", speakText: "do homework", vi: "làm bài tập", example: "I do homework in the evening." },
    { id: "b11_tv", buoi: 11, en: "watch TV", speakText: "watch TV", vi: "xem ti-vi", example: "We watch TV after dinner." },
    { id: "b11_dinner", buoi: 11, en: "have dinner", speakText: "have dinner", vi: "ăn tối", example: "We have dinner at seven." },
    { id: "b11_shower", buoi: 11, en: "take a shower", speakText: "take a shower", vi: "tắm", example: "I take a shower every evening." },
    { id: "b11_bed", buoi: 11, en: "go to bed", speakText: "go to bed", vi: "đi ngủ", example: "I go to bed at ten." },

    // ===== BUỔI 12: He / she + -s / -es =====
    { id: "b12_works", buoi: 12, en: "works", speakText: "works", vi: "làm việc (he/she)", example: "He works in an office." },
    { id: "b12_lives", buoi: 12, en: "lives", speakText: "lives", vi: "sống (he/she)", example: "She lives in Hue." },
    { id: "b12_plays", buoi: 12, en: "plays", speakText: "plays", vi: "chơi (he/she)", example: "He plays football." },
    { id: "b12_reads", buoi: 12, en: "reads", speakText: "reads", vi: "đọc (he/she)", example: "She reads every day." },
    { id: "b12_watches", buoi: 12, en: "watches", speakText: "watches", vi: "xem (he/she)", example: "He watches TV at night." },
    { id: "b12_washes", buoi: 12, en: "washes", speakText: "washes", vi: "rửa, giặt (he/she)", example: "She washes her car." },
    { id: "b12_finishes", buoi: 12, en: "finishes", speakText: "finishes", vi: "kết thúc (he/she)", example: "She finishes work at five." },
    { id: "b12_goes", buoi: 12, en: "goes", speakText: "goes", vi: "đi (he/she)", example: "He goes to school." },
    { id: "b12_does", buoi: 12, en: "does", speakText: "does", vi: "làm (he/she)", example: "She does homework." },
    { id: "b12_studies", buoi: 12, en: "studies", speakText: "studies", vi: "học (he/she)", example: "He studies English." },
    { id: "b12_has", buoi: 12, en: "has", speakText: "has", vi: "có, ăn bữa (he/she)", example: "She has breakfast at six." },
    { id: "b12_teaches", buoi: 12, en: "teaches", speakText: "teaches", vi: "dạy (he/she)", example: "He teaches English." },

    // ===== BUỔI 13: Food and drink =====
    { id: "b13_rice", buoi: 13, en: "rice", speakText: "rice", vi: "cơm, gạo", example: "I eat rice every day." },
    { id: "b13_noodles", buoi: 13, en: "noodles", speakText: "noodles", vi: "mì, phở, bún", example: "He doesn’t eat noodles." },
    { id: "b13_chicken", buoi: 13, en: "chicken", speakText: "chicken", vi: "thịt gà", example: "I like chicken." },
    { id: "b13_beef", buoi: 13, en: "beef", speakText: "beef", vi: "thịt bò", example: "She doesn’t eat beef." },
    { id: "b13_pork", buoi: 13, en: "pork", speakText: "pork", vi: "thịt lợn", example: "We eat pork and rice." },
    { id: "b13_fish", buoi: 13, en: "fish", speakText: "fish", vi: "cá", example: "Fish is good for you." },
    { id: "b13_veg", buoi: 13, en: "vegetables", speakText: "vegetables", vi: "rau", example: "Eat more vegetables." },
    { id: "b13_fruit", buoi: 13, en: "fruit", speakText: "fruit", vi: "hoa quả", example: "I eat fruit every morning." },
    { id: "b13_tea", buoi: 13, en: "tea", speakText: "tea", vi: "trà", example: "She drinks tea." },
    { id: "b13_juice", buoi: 13, en: "juice", speakText: "juice", vi: "nước ép", example: "I like orange juice." },
    { id: "b13_cake", buoi: 13, en: "cake", speakText: "cake", vi: "bánh ngọt", example: "He doesn’t like cake." },
    { id: "b13_eatdrink", buoi: 13, en: "eat / drink", speakText: "eat, drink", vi: "ăn / uống", example: "I eat rice and drink tea." },

    // ===== BUỔI 14: Hobbies =====
    { id: "b14_read", buoi: 14, en: "reading books", speakText: "reading books", vi: "đọc sách", example: "I like reading books." },
    { id: "b14_music", buoi: 14, en: "listening to music", speakText: "listening to music", vi: "nghe nhạc", example: "She likes listening to music." },
    { id: "b14_films", buoi: 14, en: "watching films", speakText: "watching films", vi: "xem phim", example: "Do you like watching films?" },
    { id: "b14_games", buoi: 14, en: "playing games", speakText: "playing games", vi: "chơi trò chơi", example: "He likes playing games." },
    { id: "b14_photos", buoi: 14, en: "taking photos", speakText: "taking photos", vi: "chụp ảnh", example: "She likes taking photos." },
    { id: "b14_shopping", buoi: 14, en: "going shopping", speakText: "going shopping", vi: "đi mua sắm", example: "They like going shopping." },
    { id: "b14_travel", buoi: 14, en: "travelling", speakText: "travelling", vi: "đi du lịch", example: "I like travelling." },
    { id: "b14_cooking", buoi: 14, en: "cooking", speakText: "cooking", vi: "nấu ăn", example: "Does he like cooking?" },
    { id: "b14_swimming", buoi: 14, en: "swimming", speakText: "swimming", vi: "bơi", example: "I like swimming." },
    { id: "b14_singing", buoi: 14, en: "singing", speakText: "singing", vi: "hát", example: "She likes singing." },
    { id: "b14_drawing", buoi: 14, en: "drawing", speakText: "drawing", vi: "vẽ", example: "He likes drawing." },
    { id: "b14_sports", buoi: 14, en: "playing sports", speakText: "playing sports", vi: "chơi thể thao", example: "We like playing sports." },

    // ===== BUỔI 15: Jobs & workplaces =====
    { id: "b15_nurse", buoi: 15, en: "nurse", speakText: "nurse", vi: "y tá", example: "She’s a nurse." },
    { id: "b15_engineer", buoi: 15, en: "engineer", speakText: "engineer", vi: "kỹ sư", example: "He’s an engineer." },
    { id: "b15_farmer", buoi: 15, en: "farmer", speakText: "farmer", vi: "nông dân", example: "My uncle is a farmer." },
    { id: "b15_driver", buoi: 15, en: "driver", speakText: "driver", vi: "tài xế", example: "He’s a bus driver." },
    { id: "b15_cook", buoi: 15, en: "cook", speakText: "cook", vi: "đầu bếp", example: "She’s a cook in a restaurant." },
    { id: "b15_shopass", buoi: 15, en: "shop assistant", speakText: "shop assistant", vi: "nhân viên bán hàng", example: "He’s a shop assistant." },
    { id: "b15_officew", buoi: 15, en: "office worker", speakText: "office worker", vi: "nhân viên văn phòng", example: "She’s an office worker." },
    { id: "b15_police", buoi: 15, en: "police officer", speakText: "police officer", vi: "cảnh sát", example: "My brother is a police officer." },
    { id: "b15_hospital", buoi: 15, en: "hospital", speakText: "hospital", vi: "bệnh viện", example: "Where does she work? — In a hospital." },
    { id: "b15_office", buoi: 15, en: "office", speakText: "office", vi: "văn phòng", example: "He works in an office." },
    { id: "b15_factory", buoi: 15, en: "factory", speakText: "factory", vi: "nhà máy", example: "They work in a factory." },
    { id: "b15_rest", buoi: 15, en: "restaurant", speakText: "restaurant", vi: "nhà hàng", example: "She works in a restaurant." },

    // ===== BUỔI 16: Frequency adverbs =====
    { id: "b16_always", buoi: 16, en: "always", speakText: "always", vi: "luôn luôn (100%)", example: "I always get up at six." },
    { id: "b16_usually", buoi: 16, en: "usually", speakText: "usually", vi: "thường thường", example: "I usually go by bus." },
    { id: "b16_often", buoi: 16, en: "often", speakText: "often", vi: "thường, hay", example: "We often play football." },
    { id: "b16_sometimes", buoi: 16, en: "sometimes", speakText: "sometimes", vi: "thỉnh thoảng", example: "He’s sometimes late." },
    { id: "b16_never", buoi: 16, en: "never", speakText: "never", vi: "không bao giờ (0%)", example: "I never drink coffee." },
    { id: "b16_everyday", buoi: 16, en: "every day", speakText: "every day", vi: "mỗi ngày", example: "I study English every day." },
    { id: "b16_once", buoi: 16, en: "once a week", speakText: "once a week", vi: "một lần một tuần", example: "I swim once a week." },
    { id: "b16_twice", buoi: 16, en: "twice a week", speakText: "twice a week", vi: "hai lần một tuần", example: "We have class twice a week." },
    { id: "b16_three", buoi: 16, en: "three times a week", speakText: "three times a week", vi: "ba lần một tuần", example: "He runs three times a week." },
    { id: "b16_howoften", buoi: 16, en: "How often…?", speakText: "How often?", vi: "bao lâu một lần?", example: "How often do you read?" },
    { id: "b16_late", buoi: 16, en: "late", speakText: "late", vi: "muộn", example: "He’s never late." },
    { id: "b16_early", buoi: 16, en: "early", speakText: "early", vi: "sớm", example: "I always get up early." },

    // ===== BUỔI 17: Getting around =====
    { id: "b17_motorbike", buoi: 17, en: "motorbike", speakText: "motorbike", vi: "xe máy", example: "I go to work by motorbike." },
    { id: "b17_bike", buoi: 17, en: "bike", speakText: "bike", vi: "xe đạp", example: "He goes to school by bike." },
    { id: "b17_bus", buoi: 17, en: "bus", speakText: "bus", vi: "xe buýt", example: "She goes by bus." },
    { id: "b17_car", buoi: 17, en: "car", speakText: "car", vi: "ô tô", example: "They go by car." },
    { id: "b17_taxi", buoi: 17, en: "taxi", speakText: "taxi", vi: "taxi", example: "Let’s take a taxi." },
    { id: "b17_train", buoi: 17, en: "train", speakText: "train", vi: "tàu hỏa", example: "I travel by train." },
    { id: "b17_onfoot", buoi: 17, en: "on foot", speakText: "on foot", vi: "đi bộ", example: "I go to school on foot." },
    { id: "b17_busstop", buoi: 17, en: "bus stop", speakText: "bus stop", vi: "bến xe buýt", example: "The bus stop is near here." },
    { id: "b17_bank", buoi: 17, en: "bank", speakText: "bank", vi: "ngân hàng", example: "She works at a bank." },
    { id: "b17_super", buoi: 17, en: "supermarket", speakText: "supermarket", vi: "siêu thị", example: "I go to the supermarket." },
    { id: "b17_park", buoi: 17, en: "park", speakText: "park", vi: "công viên", example: "We walk in the park." },
    { id: "b17_street", buoi: 17, en: "street", speakText: "street", vi: "đường phố", example: "My house is on this street." },

    // ===== BUỔI 18: Weather and seasons =====
    { id: "b18_sunny", buoi: 18, en: "sunny", speakText: "sunny", vi: "nắng", example: "It’s sunny today." },
    { id: "b18_rainy", buoi: 18, en: "rainy", speakText: "rainy", vi: "mưa", example: "It’s rainy in summer." },
    { id: "b18_cloudy", buoi: 18, en: "cloudy", speakText: "cloudy", vi: "nhiều mây", example: "It’s cloudy now." },
    { id: "b18_windy", buoi: 18, en: "windy", speakText: "windy", vi: "nhiều gió", example: "It’s cold and windy." },
    { id: "b18_hot", buoi: 18, en: "hot", speakText: "hot", vi: "nóng", example: "Summer is very hot." },
    { id: "b18_cold", buoi: 18, en: "cold", speakText: "cold", vi: "lạnh", example: "Winter is cold." },
    { id: "b18_warm", buoi: 18, en: "warm", speakText: "warm", vi: "ấm", example: "Spring is warm." },
    { id: "b18_cool", buoi: 18, en: "cool", speakText: "cool", vi: "mát", example: "Autumn is cool." },
    { id: "b18_spring", buoi: 18, en: "spring", speakText: "spring", vi: "mùa xuân", example: "I like spring." },
    { id: "b18_summer", buoi: 18, en: "summer", speakText: "summer", vi: "mùa hè", example: "It’s hot in summer." },
    { id: "b18_autumn", buoi: 18, en: "autumn", speakText: "autumn", vi: "mùa thu", example: "Autumn is my favourite season." },
    { id: "b18_winter", buoi: 18, en: "winter", speakText: "winter", vi: "mùa đông", example: "It’s cold in winter." }
  ],

  readings: {
    2: {
      buoi: 2,
      title: "Meet Lan",
      vocabNote: "Ôn động từ to be, years‿old và âm ’s cuối (He’s, She’s).",
      sentences: [
        { text: "Hi! My name is Lan.", html: "Hi! My name is Lan." },
        { text: "I’m sixteen years old and I’m a student.", html: "I’m sixteen year<span class=\"end-s\">s</span>‿old and I’m a student." },
        { text: "I’m from Da Nang, but I live in Ha Noi now.", html: "I’m from Da Nang, but I live in Ha Noi now." },
        { text: "My family is small.", html: "My family is small." },
        { text: "My brother is Nam.", html: "My brother is Nam." },
        { text: "He’s twenty-six.", html: "He<span class=\"end-s\">’s</span> twenty-six." },
        { text: "He isn’t a student.", html: "He isn<span class=\"end-s\">’t</span> a student." },
        { text: "He’s a doctor.", html: "He<span class=\"end-s\">’s</span> a doctor." },
        { text: "My friend is Hoa.", html: "My friend is Hoa." },
        { text: "She’s a student, too.", html: "She<span class=\"end-s\">’s</span> a student, too." }
      ],
      preListen: [
        {
          q: "1. How old is Lan?",
          options: ["16 (sixteen)", "26 (twenty-six)"],
          answer: 0
        },
        {
          q: "2. What is Nam’s job?",
          options: ["student", "doctor"],
          answer: 1
        }
      ],
      questions: [
        { q: "1. How old is Lan?", options: ["She’s sixteen.", "She’s twenty-six."], answer: 0, explain: "I’m sixteen years old." },
        { q: "2. Where is she from?", options: ["She’s from Ha Noi.", "She’s from Da Nang."], answer: 1, explain: "I’m from Da Nang, but I live in Ha Noi now." },
        { q: "3. Is Nam a student?", options: ["Yes, he is.", "No, he isn’t. He’s a doctor."], answer: 1, explain: "He isn’t a student. He’s a doctor." },
        { q: "4. Is Hoa a student?", options: ["Yes, she is.", "No, she isn’t."], answer: 0, explain: "She’s a student, too." }
      ]
    },
    3: {
      buoi: 3,
      title: "Lan’s bag",
      vocabNote: "Từ mới: lunch = bữa trưa · Chú ý đọc rõ âm -s ở pens, books, keys và nối âm an‿apple, an‿egg.",
      sentences: [
        { text: "Hi, I’m Lan.", html: "Hi, I’m Lan." },
        { text: "This is my bag.", html: "This is my bag." },
        { text: "What’s in my bag?", html: "What<span class=\"end-s\">’s</span> in my bag?" },
        { text: "A phone, two pens and three books.", html: "A phone, two pen<span class=\"end-s\">s</span> and three book<span class=\"end-s\">s</span>." },
        { text: "An apple and an egg — they’re my lunch.", html: "An‿apple and an‿egg — <span class=\"end-s\">they’re</span> my lunch." },
        { text: "My keys? They’re in my bag, too.", html: "My key<span class=\"end-s\">s</span>? <span class=\"end-s\">They’re</span> in my bag, too." },
        { text: "And this? It’s an umbrella.", html: "And this? It<span class=\"end-s\">’s</span> an‿umbrella." }
      ],
      preListen: [
        {
          q: "1. How many pens are in Lan’s bag?",
          options: ["Two (2)", "Three (3)"],
          answer: 0
        },
        {
          q: "2. What is Lan’s lunch?",
          options: ["An apple and an egg", "A book and a pen"],
          answer: 0
        }
      ],
      questions: [
        { q: "1. How many pens are in Lan’s bag?", options: ["Two.", "Three."], answer: 0, explain: "Two pens." },
        { q: "2. How many books are in her bag?", options: ["Two.", "Three."], answer: 1, explain: "Three books." },
        { q: "3. What’s her lunch?", options: ["An apple and an egg.", "An umbrella."], answer: 0, explain: "An apple and an egg — they’re my lunch." },
        { q: "4. Is the umbrella in her bag?", options: ["Yes, it is.", "No, it isn’t."], answer: 0, explain: "And this? It’s an umbrella." }
      ]
    },
    4: {
      buoi: 4,
      title: "Lan’s room",
      vocabNote: "Từ mới: room = phòng · bed = giường · on = ở trên · Chú ý âm cuối tô cam và đọc they’re = /ðeə/.",
      sentences: [
        { text: "This is my room.", html: "This is my room." },
        { text: "This is my bed, and these are my books.", html: "This is my bed, and <span class=\"end-s\">these</span> are my book<span class=\"end-s\">s</span>." },
        { text: "My T-shirt is blue — it’s on the bed.", html: "My T-shirt is blue — it<span class=\"end-s\">’s</span> on the bed." },
        { text: "These are my black shoes.", html: "<span class=\"end-s\">These</span> are my black shoe<span class=\"end-s\">s</span>." },
        { text: "That’s a red hat. It isn’t my hat!", html: "That<span class=\"end-s\">’s</span> a red hat. It isn<span class=\"end-s\">’t</span> my hat!" },
        { text: "And those white shoes? They aren’t my shoes!", html: "And <span class=\"end-s\">those</span> white shoe<span class=\"end-s\">s</span>? They aren<span class=\"end-s\">’t</span> my shoe<span class=\"end-s\">s</span>!" }
      ],
      preListen: [
        {
          q: "1. What colour is Lan’s T-shirt?",
          options: ["blue", "white"],
          answer: 0
        },
        {
          q: "2. Are Lan’s shoes black or white?",
          options: ["black", "white"],
          answer: 0
        }
      ],
      questions: [
        { q: "1. Lan’s T-shirt is blue.", options: ["True", "False"], answer: 0, explain: "Đúng — My T-shirt is blue." },
        { q: "2. Her shoes are white.", options: ["True", "False"], answer: 1, explain: "Sai — Sửa: They’re black. (Those white shoes aren’t her shoes!)" },
        { q: "3. The hat is red.", options: ["True", "False"], answer: 0, explain: "Đúng — That’s a red hat." },
        { q: "4. The red hat is her hat.", options: ["True", "False"], answer: 1, explain: "Sai — Sửa: It isn’t her hat." }
      ]
    }
  }
};
