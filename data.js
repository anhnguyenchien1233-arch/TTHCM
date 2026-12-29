// Toàn bộ dữ liệu 8 phần & 100 câu hỏi Tư tưởng Hồ Chí Minh (đã đồng bộ Câu 4 & Câu 5 PDF)
const DATA = {
  "sections": [
    {
      "id": 1,
      "title": "Phần 1: Khái niệm & Ý nghĩa học tập TTHCM",
      "short": "Khái niệm & Ý nghĩa",
      "note": "Gửi ánh: 1 câu hỏi",
      "desc": "Định nghĩa Đại hội XI (2011) và 3 ý nghĩa học tập môn học."
    },
    {
      "id": 2,
      "title": "Phần 2: Cơ sở & Quá trình hình thành TTHCM",
      "short": "Cơ sở & Quá trình",
      "note": "Gửi ánh: 3 câu hỏi",
      "desc": "Cơ sở thực tiễn, cơ sở lý luận, nhân tố chủ quan và 5 thời kỳ (trước 1911 – 1969)."
    },
    {
      "id": 3,
      "title": "Phần 3: Độc lập dân tộc & CMGPDT",
      "short": "Độc lập DT & CMGPDT",
      "note": "Gửi ánh: 4 + 5 luận điểm",
      "desc": "4 luận điểm độc lập dân tộc & 5 luận điểm cách mạng giải phóng dân tộc."
    },
    {
      "id": 4,
      "title": "Phần 4: Xây dựng CNXH ở Việt Nam",
      "short": "Xây dựng CNXH",
      "note": "Gửi ánh: 1 câu (chuẩn PDF)",
      "desc": "4 mục tiêu (chính trị, kinh tế, văn hóa, xã hội) & động lực CNXH (3 động lực hàng đầu, tổ chức, con người)."
    },
    {
      "id": 5,
      "title": "Phần 5: Đảng Cộng sản Việt Nam",
      "short": "Đảng CSVN",
      "note": "Gửi ánh: mỗi gạch 1 câu (chuẩn PDF)",
      "desc": "Tính tất yếu & vai trò lãnh đạo, Đảng là đạo đức – văn minh, 8 nguyên tắc & đội ngũ cán bộ, đảng viên."
    },
    {
      "id": 6,
      "title": "Phần 6: Nhà nước của, do, vì nhân dân",
      "short": "Nhà nước dân chủ",
      "note": "Gửi ánh: 1 câu",
      "desc": "Bản chất giai cấp, Của – Do – Vì dân, kiểm soát quyền lực & chống tiêu cực."
    },
    {
      "id": 7,
      "title": "Phần 7: Đại đoàn kết toàn dân tộc",
      "short": "Đại đoàn kết",
      "note": "Gửi ánh: linh hoạt 1 gạch/cả bài",
      "desc": "Vai trò, chủ thể – nền tảng công nông trí, 4 điều kiện, Mặt trận & 3 nguyên tắc."
    },
    {
      "id": 8,
      "title": "Phần 8: Đạo đức cách mạng",
      "short": "Đạo đức CM",
      "note": "Gửi ánh: mỗi gạch 1 câu",
      "desc": "Đạo đức là gốc, Đức – Tài, 4 chuẩn mực đạo đức & 3 nguyên tắc rèn luyện."
    }
  ],
  "questions": [
    {
      "id": 1,
      "sec": 1,
      "type": "mcq",
      "q": "Theo khái niệm nêu tại Đại hội XI (2011) của Đảng Cộng sản Việt Nam, đâu là cơ sở lý luận cơ bản nhất hình thành Tư tưởng Hồ Chí Minh?",
      "opts": [
        "Truyền thống yêu nước tốt đẹp của dân tộc Việt Nam",
        "Chủ nghĩa Mác – Lênin",
        "Tinh hoa văn hóa phương Đông (Nho giáo, Phật giáo, Lão giáo)",
        "Tư tưởng dân chủ tư sản phương Tây"
      ],
      "ans": 1,
      "why": "Đại hội XI (2011) khẳng định Tư tưởng Hồ Chí Minh là 'kết quả của sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của nước ta'. Truyền thống dân tộc và tinh hoa văn hóa nhân loại là những nguồn gốc quan trọng, nhưng chính chủ nghĩa Mác – Lênin mới là cơ sở lý luận cơ bản nhất, cung cấp thế giới quan và phương pháp luận khoa học giúp Hồ Chí Minh tạo ra bước nhảy vọt về chất.",
      "essayTip": "Khi phân tích khái niệm Đại hội XI (2011), phải tách rõ 3 nội hàm: (1) Bản chất khoa học – cách mạng & nội dung cơ bản; (2) Cơ sở hình thành (đặc biệt nhấn mạnh Mác – Lênin là cơ bản nhất); (3) Ý nghĩa (tài sản tinh thần vô cùng to lớn, nền tảng tư tưởng & kim chỉ nam).",
      "sourceRef": "Phần 1 – Khái niệm TTHCM (Đại hội XI, 2011)"
    },
    {
      "id": 2,
      "sec": 1,
      "type": "quote",
      "quote": "“Tư tưởng Hồ Chí Minh là một hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam... mãi mãi soi đường cho sự nghiệp cách mạng của nhân dân ta giành thắng lợi.”",
      "q": "Đoạn trích trên được nêu chính thức tại kỳ Đại hội nào của Đảng Cộng sản Việt Nam?",
      "opts": [
        "Đại hội VII (1991)",
        "Đại hội IX (2001)",
        "Đại hội XI (2011)",
        "Đại hội XIII (2021)"
      ],
      "ans": 2,
      "why": "Đây là nguyên văn khái niệm Tư tưởng Hồ Chí Minh được Đại hội đại biểu toàn quốc lần thứ XI (năm 2011) của Đảng nêu ra. So với các mốc trước, khái niệm này chỉ rõ toàn diện cả 3 phương diện: bản chất khoa học – cách mạng, cơ sở hình thành (Mác – Lênin, truyền thống dân tộc, tinh hoa văn hóa nhân loại) và ý nghĩa lâu dài đối với Đảng và dân tộc.",
      "essayTip": "Thi tự luận rất dễ mất điểm nếu chép sai số Đại hội hoặc năm. Mẹo nhớ: 'XI – 2011' (số 11 lặp lại). Ghi trọn vẹn định nghĩa mở đầu câu 1 sẽ gây ấn tượng cực tốt với giám khảo.",
      "sourceRef": "Phần 1 – Khái niệm TTHCM"
    },
    {
      "id": 3,
      "sec": 1,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo đề cương, Tư tưởng Hồ Chí Minh đứng độc lập hoàn toàn với chủ nghĩa Mác – Lênin khi làm nền tảng tư tưởng cho Đảng Cộng sản Việt Nam.",
      "ans": false,
      "why": "SAI. Đề cương khẳng định rõ: 'Cùng với chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh là một bộ phận cấu thành làm nên nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng và cách mạng Việt Nam'. Tư tưởng Hồ Chí Minh là sự vận dụng và phát triển sáng tạo chủ nghĩa Mác – Lênin vào thực tiễn Việt Nam, không hề tách rời hay đứng độc lập.",
      "essayTip": "Cụm từ ăn điểm: 'một bộ phận cấu thành làm nên nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng'.",
      "sourceRef": "Phần 1 – Ý nghĩa của khái niệm TTHCM"
    },
    {
      "id": 4,
      "sec": 1,
      "type": "mcq",
      "q": "Tại sao nói việc học tập môn Tư tưởng Hồ Chí Minh góp phần 'nâng cao năng lực tư duy lý luận' cho sinh viên?",
      "opts": [
        "Vì môn học giúp sinh viên thuộc lòng toàn bộ các tác phẩm lịch sử mà không cần liên hệ thực tiễn",
        "Vì môn học trang bị tri thức khoa học về hệ thống quan điểm toàn diện, giúp kiên định mục tiêu, đấu tranh phản bác quan điểm sai trái và biết vận dụng giải quyết vấn đề thực tiễn",
        "Vì môn học thay thế hoàn toàn các môn chuyên ngành khoa học tự nhiên và kỹ thuật",
        "Vì môn học chỉ nhằm đào tạo kỹ năng diễn thuyết trước đám đông"
      ],
      "ans": 1,
      "why": "Học tập TTHCM không phải học thuộc máy móc. Nó bồi đắp năng lực tư duy lý luận bằng cách trang bị thế giới quan khoa học, củng cố lập trường trên nền tảng Mác – Lênin và TTHCM, giúp sinh viên kiên định mục tiêu 'độc lập dân tộc gắn liền với chủ nghĩa xã hội', chủ động phản bác quan điểm sai trái và biết vận dụng vào cuộc sống để xây dựng xã hội 'dân giàu, nước mạnh, dân chủ, công bằng, văn minh'.",
      "essayTip": "Khi viết ý 1 phần 'Ý nghĩa học tập TTHCM', hãy gắn chặt 4 hành động: trang bị tri thức → củng cố lập trường → đấu tranh phản bác quan điểm sai trái → vận dụng giải quyết vấn đề thực tiễn.",
      "sourceRef": "Phần 1 – Ý nghĩa học tập (Ý 1)"
    },
    {
      "id": 5,
      "sec": 1,
      "type": "fill",
      "q": "Trong phần ý nghĩa học tập TTHCM (mục Xây dựng, rèn luyện phương pháp và phong cách công tác), đề cương nêu phương châm Hồ Chí Minh để vận dụng linh hoạt cho từng lúc, từng nơi là: '________'.",
      "answers": [
        "dĩ bất biến, ứng vạn biến",
        "dĩ bất biến ứng vạn biến",
        "di bat bien ung van bien",
        "di bat bien, ung van bien"
      ],
      "hint": "Gồm 6 chữ, nghĩa là lấy cái không thay đổi để ứng phó với muôn vàn sự thay đổi.",
      "why": "'Dĩ bất biến, ứng vạn biến' là phương châm xử thế và công tác sâu sắc của Hồ Chí Minh: giữ vững mục tiêu, nguyên tắc cốt lõi (cái 'bất biến' – độc lập dân tộc, lợi ích nhân dân), đồng thời linh hoạt về sách lược, phương pháp, phong cách diễn đạt, làm việc, ứng xử (cái 'vạn biến') sao cho phù hợp từng hoàn cảnh, từng đối tượng.",
      "essayTip": "Dẫn thêm câu này vào ý 3 ('Xây dựng, rèn luyện phương pháp và phong cách công tác') giúp bài tự luận có chiều sâu lý luận và gắn thực tiễn sinh viên.",
      "sourceRef": "Phần 1 – Ý nghĩa học tập (Ý 3)"
    },
    {
      "id": 6,
      "sec": 1,
      "type": "quote",
      "quote": "“Chống ‘giặc nội xâm’ để lập thân, lập nghiệp, sống có ích cho xã hội, yêu và làm những điều thiện, ghét và tránh cái xấu, cái ác...”",
      "q": "Ý tưởng này gắn trực tiếp với nội dung nào trong phần Ý nghĩa của việc học tập môn Tư tưởng Hồ Chí Minh?",
      "opts": [
        "Góp phần nâng cao năng lực tư duy lý luận",
        "Giáo dục và định hướng thực hành đạo đức cách mạng, củng cố niềm tin khoa học gắn với trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước",
        "Xây dựng, rèn luyện phương pháp và phong cách công tác",
        "Phân tích bối cảnh quốc tế đầu thế kỷ XX"
      ],
      "ans": 1,
      "why": "Cụm 'giặc nội xâm' (mà đề cương đặt cạnh chống chủ nghĩa cá nhân) nằm đúng trong ý 2 của Ý nghĩa học tập TTHCM: giáo dục, định hướng thực hành đạo đức cách mạng. Học TTHCM giúp sinh viên biết tự rèn mình, chống chủ nghĩa cá nhân, hướng thiện, nâng cao lòng tự hào dân tộc và ý thức trách nhiệm công dân.",
      "essayTip": "Nhớ khẩu hiệu gắn liền ở cuối ý 2: 'Sống, chiến đấu, lao động, học tập theo gương Bác Hồ vĩ đại'.",
      "sourceRef": "Phần 1 – Ý nghĩa học tập (Ý 2)"
    },
    {
      "id": 7,
      "sec": 1,
      "type": "match",
      "q": "Ghép 3 nội dung chính trong khái niệm Tư tưởng Hồ Chí Minh (Đại hội XI, 2011) với ý nghĩa tương ứng:",
      "pairs": [
        {
          "left": "Nội dung 1: Bản chất khoa học – cách mạng",
          "right": "Hệ thống quan điểm toàn diện, sâu sắc, phản ánh quy luật CMVN"
        },
        {
          "left": "Nội dung 2: Cơ sở hình thành",
          "right": "Mác – Lênin (cơ bản nhất) + truyền thống dân tộc + tinh hoa nhân loại"
        },
        {
          "left": "Nội dung 3: Ý nghĩa",
          "right": "Tài sản tinh thần to lớn, soi đường & cấu thành nền tảng tư tưởng của Đảng"
        }
      ],
      "why": "Khi phân tích định nghĩa của Đại hội XI (2011) trong bài tự luận, chia làm 3 ý ('Một là... Hai là... Ba là...') đúng như đề cương giúp bài viết mạch lạc, đủ 100% ý chấm điểm mà không bị lan man.",
      "essayTip": "Đây chính là khung dàn ý chuẩn 3 đoạn để phân tích câu 'Khái niệm TTHCM'.",
      "sourceRef": "Phần 1 – 3 nội hàm khái niệm TTHCM"
    },
    {
      "id": 8,
      "sec": 1,
      "type": "mcq",
      "q": "Trong 3 ý nghĩa của việc học tập TTHCM, mục đích 'nâng cao bản lĩnh chính trị, kiên định ý thức và trách nhiệm công dân' thuộc ý nào?",
      "opts": [
        "Ý 1: Nâng cao năng lực tư duy lý luận",
        "Ý 2: Giáo dục và định hướng thực hành đạo đức cách mạng, củng cố niềm tin khoa học gắn với trau dồi tình cảm cách mạng, bồi dưỡng lòng yêu nước",
        "Ý 3: Xây dựng, rèn luyện phương pháp và phong cách công tác",
        "Không thuộc ý nghĩa học tập, mà thuộc phần Đạo đức"
      ],
      "ans": 1,
      "why": "Trong đề cương, đoạn 'thông qua việc nghiên cứu môn học TTHCM, sinh viên sẽ nâng cao bản lĩnh chính trị, kiên định ý thức và trách nhiệm công dân...' nằm trực tiếp ở phần kết của Ý 2, gắn liền việc thực hành đạo đức cách mạng với bồi dưỡng tình cảm cách mạng và lòng yêu nước.",
      "essayTip": "Đừng nhầm bản lĩnh chính trị chỉ ở ý 1: ý 1 nhấn vào 'tư duy lý luận, phương pháp, phản bác sai trái', ý 2 nhấn vào 'đạo đức, chống cá nhân, lòng yêu nước, bản lĩnh chính trị & trách nhiệm công dân'.",
      "sourceRef": "Phần 1 – Ý nghĩa học tập (Ý 2)"
    },
    {
      "id": 9,
      "sec": 1,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo đề cương, việc học tập TTHCM chỉ rèn luyện phương pháp học tập trên ghế nhà trường, không liên quan đến phong cách diễn đạt hay phong cách sinh hoạt.",
      "ans": false,
      "why": "SAI. Đề cương liệt kê rõ ở ý 3: 'Người học có thể vận dụng xây dựng phong cách tư duy, phong cách diễn đạt, phong cách làm việc, phong cách ứng xử, phong cách sinh hoạt... phù hợp với từng lúc, từng nơi, theo phương châm Dĩ bất biến ứng vạn biến.'",
      "essayTip": "Liệt kê đủ chuỗi 5 'phong cách' (tư duy, diễn đạt, làm việc, ứng xử, sinh hoạt) sẽ giúp bài tự luận rất sát đề cương.",
      "sourceRef": "Phần 1 – Ý nghĩa học tập (Ý 3)"
    },
    {
      "id": 10,
      "sec": 1,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 1] Trình bày khái niệm Tư tưởng Hồ Chí Minh (Đại hội XI, 2011) và phân tích ý nghĩa của việc học tập môn học Tư tưởng Hồ Chí Minh đối với sinh viên.",
      "outline": [
        "1. Khái niệm TTHCM (trích nguyên văn Đại hội XI – 2011): hệ thống quan điểm toàn diện và sâu sắc; vận dụng & phát triển sáng tạo Mác – Lênin; kế thừa truyền thống dân tộc & tinh hoa nhân loại; tài sản tinh thần vô cùng to lớn, mãi mãi soi đường.",
        "2. Phân tích 3 nội hàm của khái niệm: (a) Bản chất khoa học và cách mạng, phản ánh tính quy luật của CMVN; (b) Cơ sở lý luận (Mác – Lênin là cơ bản nhất + truyền thống dân tộc + tinh hoa văn hóa nhân loại); (c) Ý nghĩa (cùng với Mác – Lênin cấu thành nền tảng tư tưởng và kim chỉ nam của Đảng).",
        "3. Ý nghĩa học tập (3 ý lớn): (a) Nâng cao năng lực tư duy lý luận (kiên định mục tiêu ĐLDT gắn liền CNXH, phản bác quan điểm sai trái, vận dụng vào thực tiễn); (b) Giáo dục & định hướng thực hành đạo đức cách mạng, chống chủ nghĩa cá nhân ('giặc nội xâm'), bồi dưỡng lòng yêu nước & bản lĩnh chính trị; (c) Xây dựng, rèn luyện phương pháp & phong cách công tác (tư duy, diễn đạt, làm việc, ứng xử, sinh hoạt theo phương châm 'Dĩ bất biến ứng vạn biến').",
        "4. Liên hệ bản thân sinh viên: rèn luyện học tập, tu dưỡng theo gương Bác, góp phần xây dựng đất nước 'đàng hoàng hơn, to đẹp hơn'."
      ],
      "why": "Đây chính là dạng đề trọn vẹn 1 câu hỏi của Phần 1 theo file 'gửi ánh'. Cách viết đạt điểm cao nhất là không chỉ chép lại định nghĩa mà phải tách 3 nội hàm để phân tích 'tại sao lại nói như vậy' và gắn ví dụ sinh viên thực tế ở phần liên hệ.",
      "essayTip": "Cân đối thời gian: định nghĩa + 3 nội hàm (~40% dung lượng), 3 ý nghĩa (~45%), liên hệ sinh viên (~15%).",
      "sourceRef": "Phần 1 – Toàn bộ Câu 1 đề cương",
      "rubric": [
        {
          "label": "Mốc & bản chất khái niệm Đại hội XI (2011)",
          "points": 2.0,
          "groups": [
            [
              "đại hội xi",
              "2011",
              "đại hội 11"
            ],
            [
              "toàn diện",
              "sâu sắc",
              "hệ thống quan điểm"
            ],
            [
              "quy luật",
              "khoa học",
              "cách mạng"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu rõ khái niệm của Đại hội XI (2011): hệ thống quan điểm toàn diện và sâu sắc về những vấn đề cơ bản của CMVN, phản ánh tính quy luật."
        },
        {
          "label": "Cơ sở hình thành (Mác – Lênin, dân tộc, nhân loại)",
          "points": 2.0,
          "groups": [
            [
              "mác",
              "lênin",
              "lenin"
            ],
            [
              "truyền thống",
              "dân tộc"
            ],
            [
              "tinh hoa",
              "văn hóa nhân loại",
              "nhân loại"
            ]
          ],
          "minHits": 2,
          "feedback": "Nhấn mạnh đủ 3 nguồn: chủ nghĩa Mác – Lênin (cơ bản nhất), truyền thống tốt đẹp dân tộc và tinh hoa văn hóa nhân loại."
        },
        {
          "label": "Ý nghĩa của khái niệm TTHCM",
          "points": 1.5,
          "groups": [
            [
              "tài sản tinh thần",
              "vô cùng to lớn"
            ],
            [
              "soi đường",
              "kim chỉ nam",
              "nền tảng tư tưởng"
            ]
          ],
          "minHits": 1,
          "feedback": "Bổ sung: tài sản tinh thần vô cùng to lớn; cùng với Mác – Lênin cấu thành nền tảng tư tưởng và kim chỉ nam cho hành động của Đảng."
        },
        {
          "label": "Ý nghĩa học tập 1: Nâng cao năng lực tư duy lý luận",
          "points": 1.5,
          "groups": [
            [
              "tư duy lý luận",
              "lý luận"
            ],
            [
              "phản bác",
              "sai trái",
              "kiên định",
              "vận dụng"
            ]
          ],
          "minHits": 1,
          "feedback": "Cần nêu ý 1: trang bị tri thức khoa học, củng cố lập trường, kiên định ĐLDT gắn liền CNXH, phản bác quan điểm sai trái."
        },
        {
          "label": "Ý nghĩa học tập 2: Đạo đức, lòng yêu nước & bản lĩnh",
          "points": 1.5,
          "groups": [
            [
              "đạo đức",
              "giặc nội xâm",
              "chủ nghĩa cá nhân"
            ],
            [
              "yêu nước",
              "bản lĩnh chính trị",
              "trách nhiệm công dân"
            ]
          ],
          "minHits": 1,
          "feedback": "Cần nêu ý 2: thực hành đạo đức cách mạng, chống chủ nghĩa cá nhân ('giặc nội xâm'), bồi dưỡng lòng yêu nước & bản lĩnh chính trị."
        },
        {
          "label": "Ý nghĩa học tập 3: Phương pháp, phong cách & liên hệ sinh viên",
          "points": 1.5,
          "groups": [
            [
              "phong cách",
              "phương pháp",
              "dĩ bất biến",
              "ứng vạn biến"
            ],
            [
              "sinh viên",
              "bản thân",
              "liên hệ",
              "đàng hoàng hơn"
            ]
          ],
          "minHits": 1,
          "feedback": "Cần nêu ý 3: rèn luyện 5 phong cách theo phương châm 'Dĩ bất biến, ứng vạn biến' và liên hệ thực tế bản thân sinh viên."
        }
      ]
    },
    {
      "id": 11,
      "sec": 2,
      "type": "mcq",
      "q": "Khi thực dân Pháp khai thác thuộc địa lần thứ nhất biến Việt Nam thành nước thuộc địa nửa phong kiến, những mâu thuẫn mới nào đã nảy sinh bên cạnh mâu thuẫn cơ bản cũ (nông dân với địa chủ phong kiến)?",
      "opts": [
        "Chỉ có mâu thuẫn giữa nông dân với tư sản nước ngoài",
        "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản, và mâu thuẫn giữa toàn thể nhân dân Việt Nam với chủ nghĩa đế quốc Pháp",
        "Mâu thuẫn giữa các vua quan nhà Nguyễn với nhau",
        "Mâu thuẫn giữa thợ thủ công với tiểu thương"
      ],
      "ans": 1,
      "why": "Cuối thế kỷ XIX – đầu thế kỷ XX, chính sách khai thác thuộc địa của Pháp làm xuất hiện các giai tầng mới (công nhân, tư sản, tiểu tư sản). Do đó, bên cạnh mâu thuẫn cũ (nông dân – địa chủ), xuất hiện hai mâu thuẫn mới gay gắt: (1) công nhân – tư sản, và (2) toàn thể nhân dân Việt Nam – chủ nghĩa đế quốc Pháp (đây là mâu thuẫn dân tộc chủ yếu đòi hỏi phải giải quyết hàng đầu).",
      "essayTip": "Phải phân biệt rõ: mâu thuẫn cũ (nông dân vs địa chủ) và 2 mâu thuẫn mới (công nhân vs tư sản; toàn thể dân tộc VN vs đế quốc Pháp) để lý giải VÌ SAO các phong trào cũ thất bại và cần con đường cứu nước mới.",
      "sourceRef": "Phần 2 – Cơ sở thực tiễn trong nước"
    },
    {
      "id": 12,
      "sec": 2,
      "type": "mcq",
      "q": "Tại sao sự thất bại của phong trào Cần Vương và các phong trào yêu nước khuynh hướng dân chủ tư sản (Đông Du, Duy Tân) lại thúc đẩy Nguyễn Tất Thành ra đi tìm đường cứu nước mới?",
      "opts": [
        "Vì các phong trào đó không có lòng yêu nước",
        "Vì chúng chứng tỏ cả hệ tư tưởng phong kiến lẫn khuynh hướng dân chủ tư sản đều đã bất lực trước nhiệm vụ bảo vệ và giành độc lập dân tộc, tạo nên khủng hoảng đường lối cứu nước",
        "Vì Pháp đã hoàn toàn rút quân khỏi Việt Nam đầu thế kỷ XX",
        "Vì nhân dân không muốn đấu tranh giành độc lập"
      ],
      "ans": 1,
      "why": "Nhân dân ta rất yêu nước, anh dũng nhưng cả hai con đường cứu nước trước đó đều bế tắc: ngọn cờ Cần Vương thất bại chứng tỏ giai cấp phong kiến và hệ tư tưởng phong kiến đã suy tàn; Đông Du (Phan Bội Châu, 1905–1909) và Duy Tân (Phan Châu Trinh, 1906–1908) thất bại cho thấy khuynh hướng dân chủ tư sản không đáp ứng được yêu cầu lịch sử. Chính sự khủng hoảng đó đặt ra đòi hỏi khách quan phải tìm một con đường mới triệt để hơn.",
      "essayTip": "Dùng đúng từ khóa: 'bế tắc, khủng hoảng về đường lối cứu nước'. Ghi chính xác mốc năm: Đông Du (1905–1909), Duy Tân (1906–1908), Pháp xâm lược (1858).",
      "sourceRef": "Phần 2 – Cơ sở thực tiễn trong nước"
    },
    {
      "id": 13,
      "sec": 2,
      "type": "fill",
      "q": "Sự kiện thế giới nào năm 1917 đã mở ra thời đại mới trong lịch sử loài người – thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội trên phạm vi toàn thế giới?",
      "answers": [
        "cách mạng tháng mười nga",
        "cách mạng tháng 10 nga",
        "cach mang thang muoi nga",
        "cach mang thang 10 nga",
        "cm tháng mười nga"
      ],
      "hint": "Cuộc cách mạng do Lênin lãnh đạo ở nước Nga năm 1917.",
      "why": "Cách mạng Tháng Mười Nga (1917) thắng lợi và sự ra đời của Quốc tế Cộng sản (2/3/1919 tại Mátxcơva) đã tạo điều kiện và ảnh hưởng sâu sắc đến hành trình tìm đường cứu nước của Hồ Chí Minh, mở ra con đường giải phóng cho các dân tộc bị áp bức trên thế giới.",
      "essayTip": "Nhớ ghép cặp 2 mốc quốc tế cốt lõi: Cách mạng Tháng Mười Nga (1917) + Quốc tế Cộng sản thành lập (2/3/1919 tại Mátxcơva).",
      "sourceRef": "Phần 2 – Cơ sở thực tiễn thế giới"
    },
    {
      "id": 14,
      "sec": 2,
      "type": "mcq",
      "q": "Trong các giá trị truyền thống tốt đẹp của dân tộc Việt Nam, giá trị nào được đề cương xác định là 'nền tảng tư tưởng, điểm xuất phát và động lực thúc đẩy Hồ Chí Minh ra đi tìm đường cứu nước'?",
      "opts": [
        "Tinh thần lạc quan, yêu đời",
        "Chủ nghĩa yêu nước",
        "Truyền thống hiếu học",
        "Tình cảm gia đình, làng xã"
      ],
      "ans": 1,
      "why": "Đề cương viết nguyên văn: 'Chủ nghĩa yêu nước là giá trị xuyên suốt trong những truyền thống tốt đẹp của dân tộc Việt Nam. Chính chủ nghĩa yêu nước là nền tảng tư tưởng, điểm xuất phát và động lực thúc đẩy Hồ Chí Minh ra đi tìm đường cứu nước, tìm thấy ở chủ nghĩa Mác – Lênin con đường cứu nước, cứu dân.'",
      "essayTip": "Nếu hỏi 'Vì sao Bác lại đến được với chủ nghĩa Mác – Lênin?', hãy bắt đầu bằng động lực nội sinh: Chủ nghĩa yêu nước chân chính.",
      "sourceRef": "Phần 2 – Cơ sở lý luận (Giá trị truyền thống dân tộc)"
    },
    {
      "id": 15,
      "sec": 2,
      "type": "match",
      "q": "Ghép 3 học thuyết lớn của văn hóa phương Đông với những giá trị Hồ Chí Minh đã kế thừa và đổi mới:",
      "pairs": [
        {
          "left": "Nho giáo",
          "right": "Tư tưởng dùng nhân trị, đức trị; tu dưỡng rèn luyện đạo đức & xây dựng Đảng về đạo đức"
        },
        {
          "left": "Phật giáo",
          "right": "Tư tưởng từ bi, vị tha, yêu thương con người, khuyến khích làm thiện, bình đẳng"
        },
        {
          "left": "Lão giáo (Đạo giáo)",
          "right": "Sống gắn bó với thiên nhiên, hòa đồng với thiên nhiên, bảo vệ môi trường sống"
        }
      ],
      "why": "Hồ Chí Minh không tiếp thu máy móc mà kế thừa có chọn lọc, đổi mới theo lập trường cách mạng: lấy đức trị, tu dưỡng của Nho giáo cho rèn luyện cán bộ; lấy tinh thần vị tha, nhân bản của Phật giáo để xây dựng con người mới; lấy tư tưởng thuận thiên nhiên của Lão giáo gắn với ý thức bảo vệ môi trường.",
      "essayTip": "Chú ý từ 'kế thừa và đổi mới' — Người gạn đục khơi trong, bỏ yếu tố bảo thủ, lạc hậu của từng học thuyết.",
      "sourceRef": "Phần 2 – Tinh hoa văn hóa phương Đông"
    },
    {
      "id": 16,
      "sec": 2,
      "type": "mcq",
      "q": "Hồ Chí Minh đã kế thừa và phát triển những văn kiện nào của phương Tây để đề xuất quyền mưu cầu độc lập, tự do, hạnh phúc của các dân tộc?",
      "opts": [
        "Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Pháp (1791)",
        "Chỉ có Hiến pháp Anh và Đức",
        "Hiệp ước Vécxây (1919) và Hiệp định Giơnevơ (1954)",
        "Chỉ có tác phẩm của Vonte"
      ],
      "ans": 0,
      "why": "Đề cương nêu rõ: Người đã kế thừa, phát triển các quan điểm nhân quyền, dân quyền trong Tuyên ngôn Độc lập của Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền của Pháp (1791), nâng từ quyền con người cá nhân thành quyền của các dân tộc bị áp bức. Ngoài ra Người còn nghiên cứu tư tưởng nhân văn, dân chủ, nhà nước pháp quyền của Vonte, Rutxô, Môngtétxkiơ.",
      "essayTip": "Đây là chi tiết cực kỳ đắt giá để liên kết Phần 2 (Cơ sở lý luận) sang Phần 3 (Độc lập dân tộc) — khi Bác mở đầu Tuyên ngôn Độc lập 1945!",
      "sourceRef": "Phần 2 – Tinh hoa văn hóa phương Tây"
    },
    {
      "id": 17,
      "sec": 2,
      "type": "quote",
      "quote": "“Bây giờ học thuyết nhiều, chủ nghĩa nhiều, nhưng chủ nghĩa chân chính nhất, chắc chắn nhất, cách mạng nhất là chủ nghĩa Lênin.”",
      "q": "Câu nói trên khẳng định vai trò gì trong cơ sở hình thành Tư tưởng Hồ Chí Minh?",
      "opts": [
        "Chủ nghĩa Mác – Lênin chỉ là tài liệu tham khảo phụ",
        "Chủ nghĩa Mác – Lênin là cơ sở lý luận quyết định bước phát triển mới về chất trong Tư tưởng Hồ Chí Minh",
        "Truyền thống dân tộc thay thế được lý luận cách mạng hiện đại",
        "Phải kết hợp mọi học thuyết tư sản để cứu nước"
      ],
      "ans": 1,
      "why": "Ngay từ cuối những năm 20 của thế kỷ XX, Hồ Chí Minh đã khẳng định tính đúng đắn tối ưu của chủ nghĩa Lênin. Đối với Người, chủ nghĩa Mác – Lênin là 'thế giới quan, phương pháp luận trong nhận thức và hoạt động cách mạng', quyết định bước chuyển về chất giúp Người vượt hẳn lên trước các nhà yêu nước cùng thời.",
      "essayTip": "Trích câu nói này vào bài 'Cơ sở lý luận' (Phần 2) VÀ cả bài 'Xây dựng Đảng về tư tưởng' (Phần 5) đều đúng và ăn điểm tuyệt đối!",
      "sourceRef": "Phần 2 – Cơ sở lý luận (Chủ nghĩa Mác – Lênin)"
    },
    {
      "id": 18,
      "sec": 2,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo đề cương, chỉ cần có cơ sở thực tiễn và cơ sở lý luận là đủ hình thành Tư tưởng Hồ Chí Minh, không cần nhân tố chủ quan.",
      "ans": false,
      "why": "SAI. Đề cương liệt kê 3 nhóm cơ sở hình thành TTHCM: (1) Cơ sở thực tiễn, (2) Cơ sở lý luận, (3) Nhân tố chủ quan Hồ Chí Minh (gồm phẩm chất cá nhân: lý tưởng, nghị lực, tư duy độc lập tự chủ, tầm nhìn chiến lược, tận trung với nước tận hiếu với dân; và tài năng hoạt động, tổng kết thực tiễn, là nhà tổ chức vĩ đại). Thiếu nhân tố chủ quan thì không lý giải được VÌ SAO trong cùng bối cảnh lịch sử ấy, lại là Hồ Chí Minh chứ không phải người khác sáng lập ra hệ thống tư tưởng này.",
      "essayTip": "Khi làm tự luận câu 'Cơ sở hình thành', tuyệt đối không bỏ sót phần 3 (Nhân tố chủ quan) vì đây chính là phần trả lời câu hỏi 'Tại sao là Hồ Chí Minh?'.",
      "sourceRef": "Phần 2 – Nhân tố chủ quan Hồ Chí Minh"
    },
    {
      "id": 19,
      "sec": 2,
      "type": "mcq",
      "q": "Đặc điểm nổi bật của tuổi trẻ Hồ Chí Minh trong thời kỳ trước năm 1911 là gì?",
      "opts": [
        "Tán thành hoàn toàn con đường của Phan Bội Châu và đi theo Đông Du",
        "Tuy rất khâm phục tinh thần yêu nước của các vị tiền bối như Phan Bội Châu, Phan Châu Trinh, Hoàng Hoa Thám... nhưng Người sáng suốt phê phán, không tán thành và không đi theo phương pháp cứu nước của họ",
        "Đã sáng lập Đảng Cộng sản Việt Nam tại Huế",
        "Đã nghiên cứu sâu sắc luận cương của Lênin"
      ],
      "ans": 1,
      "why": "Trước 1911, Hồ Chí Minh sớm có tư tưởng yêu nước nhờ truyền thống gia đình, quê hương và sách báo tiến bộ ở Vinh, Huế. Điểm đặc biệt thể hiện tư duy độc lập từ trẻ là Người rất trân trọng lòng yêu nước của các bậc tiền bối (Phan Bội Châu, Phan Châu Trinh, Hoàng Hoa Thám) nhưng thấy rõ hạn chế trong đường lối nên quyết định tìm hướng đi mới (sang phương Tây thay vì sang phương Đông).",
      "essayTip": "Nhấn mạnh cụm từ: 'khâm phục tinh thần yêu nước nhưng không tán thành phương pháp cứu nước cũ'.",
      "sourceRef": "Phần 2 – Thời kỳ trước năm 1911"
    },
    {
      "id": 20,
      "sec": 2,
      "type": "fill",
      "q": "Sự kiện năm 1920 đánh dấu bước chuyển biến về chất trong tư tưởng Hồ Chí Minh (từ người yêu nước trở thành người cộng sản) là khi Người nghiên cứu văn kiện 'Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa' của ________.",
      "answers": [
        "lênin",
        "lenin",
        "v.i. lênin",
        "v.i.lenin",
        "vi lenin"
      ],
      "hint": "Vị lãnh tụ vĩ đại của Cách mạng Tháng Mười Nga.",
      "why": "Tháng 7/1920, đọc Luận cương của Lênin, Nguyễn Ái Quốc tìm thấy lời giải đáp rõ ràng cho con đường giải phóng dân tộc (cách mạng vô sản). Cũng năm 1920, Người bỏ phiếu tán thành Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp, đánh dấu bước ngoặt từ chủ nghĩa yêu nước đến chủ nghĩa cộng sản.",
      "essayTip": "Đừng quên sự kiện năm 1919 trước đó: gửi 'Bản Yêu sách của nhân dân An Nam' tới Hội nghị Vécxây.",
      "sourceRef": "Phần 2 – Thời kỳ 1911–1920"
    },
    {
      "id": 21,
      "sec": 2,
      "type": "mcq",
      "q": "Hai tác phẩm tiêu biểu của Nguyễn Ái Quốc trong thời kỳ 1920–1930 được đề cương nêu tên trực tiếp là gì?",
      "opts": [
        "Tuyên ngôn Độc lập (1945) và Di chúc (1969)",
        "Bản án chế độ thực dân Pháp (1925) và Đường Kách mệnh (1927)",
        "Đạo đức cách mạng (1955) và Lời kêu gọi toàn quốc kháng chiến (1946)",
        "Bản Yêu sách của nhân dân An Nam (1919) và Thư gửi đồng bào Nam Bộ (1946)"
      ],
      "ans": 1,
      "why": "Trong thời kỳ 1920–1930 (Hình thành những nội dung cơ bản tư tưởng về CMVN), Người tích cực dùng báo chí tố cáo thực dân Pháp và viết 'Bản án chế độ thực dân Pháp' (1925), 'Đường Kách mệnh' (1927), tiến tới chủ trì hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam (2/1930), chấm dứt khủng hoảng đường lối.",
      "essayTip": "Mốc vàng thời kỳ 1920–1930: 1925 (Bản án) → 1927 (Đường Kách mệnh) → 2/1930 (thành lập ĐCSVN & Cương lĩnh chính trị đầu tiên).",
      "sourceRef": "Phần 2 – Thời kỳ 1920–1930"
    },
    {
      "id": 22,
      "sec": 2,
      "type": "mcq",
      "q": "Tại sao thời kỳ 1930–1941 lại được gọi là giai đoạn 'Vượt qua thử thách, giữ vững đường lối, phương pháp cách mạng Việt Nam đúng đắn, sáng tạo'?",
      "opts": [
        "Vì lúc đó thực dân Pháp không còn đàn áp phong trào cách mạng nữa",
        "Vì tư tưởng mới mẻ, sáng tạo của Hồ Chí Minh trong Cương lĩnh đầu tiên từng bị một số người trong Quốc tế Cộng sản và ĐCSVN hiểu lầm, phê phán là 'hữu khuynh', 'dân tộc chủ nghĩa' và bị Hội nghị TW 10/1930 thủ tiêu Cương lĩnh",
        "Vì Hồ Chí Minh từ bỏ hoàn toàn con đường cách mạng vô sản",
        "Vì đất nước đã thống nhất hoàn toàn vào năm 1935"
      ],
      "ans": 1,
      "why": "Do ảnh hưởng của quan điểm giáo điều tả khuynh từ Đại hội VI Quốc tế Cộng sản, Hội nghị TW 10/1930 phê phán Hội nghị hợp nhất do Nguyễn Ái Quốc chủ trì là 'chỉ lo đến việc phản đế mà quên mất lợi ích giai cấp tranh đấu', thủ tiêu Chánh cương, sách lược vắn tắt và đổi tên Đảng thành ĐCS Đông Dương. Mãi đến Hội nghị TW 11/1939 và 5/1941, Đảng mới thực chất trở về với quan điểm đúng đắn, sáng tạo mà Hồ Chí Minh đã nêu từ 2/1930.",
      "essayTip": "Từ khóa ăn điểm: 'bị hiểu lầm là hữu khuynh, dân tộc chủ nghĩa' → 'kiên định giữ vững' → 'TW 5/1941 khẳng định sự trở về với Cương lĩnh đầu tiên'.",
      "sourceRef": "Phần 2 – Thời kỳ 1930–1941"
    },
    {
      "id": 23,
      "sec": 2,
      "type": "match",
      "q": "Ghép các mốc thời gian trong thời kỳ 1941–1969 với sự kiện lịch sử tương ứng:",
      "pairs": [
        {
          "left": "19/5/1941",
          "right": "Sáng lập Mặt trận Việt Minh"
        },
        {
          "left": "22/12/1944",
          "right": "Sáng lập Đội Việt Nam Tuyên truyền Giải phóng quân"
        },
        {
          "left": "18/8/1945",
          "right": "Ra Lời kêu gọi Tổng khởi nghĩa giành chính quyền"
        },
        {
          "left": "17/7/1966",
          "right": "Ra Lời kêu gọi đồng bào và chiến sĩ cả nước ('Không có gì quý hơn độc lập, tự do')"
        }
      ],
      "why": "Thời kỳ 1941–1969 là giai đoạn TTHCM và đường lối của Đảng cơ bản thống nhất, dẫn dắt dân tộc đi từ thắng lợi Cách mạng Tháng Tám (2/9/1945), kháng chiến chống Pháp (1946–1954), đồng thời thực hiện hai nhiệm vụ chiến lược (1954–1969: xây dựng CNXH miền Bắc và CM dân tộc dân chủ nhân dân miền Nam).",
      "essayTip": "Học thuộc chính xác ngày tháng 4 mốc này giúp bạn dùng làm dẫn chứng siêu thuyết phục ở cả Phần 2, Phần 3 và Phần 7.",
      "sourceRef": "Phần 2 – Thời kỳ 1941–1969"
    },
    {
      "id": 24,
      "sec": 2,
      "type": "quote",
      "quote": "“Chỉ lo đến việc phản đế mà quên mất lợi ích giai cấp tranh đấu, ấy là một sự rất nguy hiểm.”",
      "q": "Nhận định sai lầm này xuất hiện ở văn kiện nào trong thời kỳ 1930–1941?",
      "opts": [
        "Cương lĩnh chính trị đầu tiên của Đảng (2/1930)",
        "Nghị quyết Hội nghị Trung ương Đảng tháng 10/1930",
        "Nghị quyết Hội nghị Trung ương Đảng tháng 5/1941",
        "Bản Di chúc năm 1969"
      ],
      "ans": 1,
      "why": "Đây là phê phán giáo điều, tả khuynh của Hội nghị Trung ương tháng 10/1930 nhắm vào Cương lĩnh chính trị đầu tiên của Nguyễn Ái Quốc. Thực tế, lịch sử đã chứng minh quan điểm đặt nhiệm vụ giải phóng dân tộc lên hàng đầu của Hồ Chí Minh mới là đúng đắn và sáng tạo.",
      "essayTip": "Nhớ tương phản: 2/1930 (sáng tạo, đúng đắn) ↔ 10/1930 (tả khuynh, giáo điều) ↔ 5/1941 (khẳng định lại 2/1930).",
      "sourceRef": "Phần 2 – Thời kỳ 1930–1941"
    },
    {
      "id": 25,
      "sec": 2,
      "type": "truefalse",
      "q": "Đúng hay Sai: Thời kỳ 1954–1969, Hồ Chí Minh xác định cách mạng Việt Nam thực hiện cùng lúc hai nhiệm vụ chiến lược ở hai miền Nam – Bắc.",
      "ans": true,
      "why": "ĐÚNG. Từ sau chiến thắng 1954 (hòa bình lập lại ở miền Bắc), Hồ Chí Minh xác định và lãnh đạo thực hiện đồng thời hai nhiệm vụ chiến lược: xây dựng chủ nghĩa xã hội ở miền Bắc và tiếp tục cuộc cách mạng dân tộc dân chủ nhân dân ở miền Nam, tất cả nhằm mục tiêu hòa bình, độc lập, thống nhất nước nhà.",
      "essayTip": "Bổ sung thêm ý này vào cuối thời kỳ 1941–1969 cùng với việc Người để lại 'Di chúc' (văn kiện lịch sử vô giá).",
      "sourceRef": "Phần 2 – Thời kỳ 1941–1969"
    },
    {
      "id": 26,
      "sec": 2,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 2] Phân tích cơ sở lý luận hình thành Tư tưởng Hồ Chí Minh (nhấn mạnh vai trò của từng nguồn gốc) và khái quát 5 thời kỳ hình thành, phát triển TTHCM.",
      "outline": [
        "1. Cơ sở lý luận (3 nguồn gốc): (a) Giá trị truyền thống tốt đẹp của dân tộc VN — chủ nghĩa yêu nước là nền tảng, điểm xuất phát và động lực thúc đẩy; (b) Tinh hoa văn hóa nhân loại — Phương Đông (Nho giáo, Phật giáo, Lão giáo) và Phương Tây (Tuyên ngôn Độc lập Mỹ 1776, Tuyên ngôn Pháp 1791, Vonte, Rutxô, Môngtétxkiơ); (c) Chủ nghĩa Mác – Lênin — cơ sở lý luận cơ bản nhất, có vai trò QUYẾT ĐỊNH bước phát triển mới về chất.",
        "2. Khái quát 5 thời kỳ: (1) Trước 1911: hình thành tư tưởng yêu nước & chí hướng tìm đường cứu nước mới; (2) 1911–1920: hình thành tư tưởng cứu nước, GPDT theo con đường CMVS (đỉnh cao 1920 đọc Luận cương Lênin); (3) 1920–1930: hình thành nội dung cơ bản về CMVN (Bản án 1925, Đường Kách mệnh 1927, ĐCSVN 2/1930); (4) 1930–1941: vượt qua thử thách, giữ vững đường lối sáng tạo (bị hiểu lầm 10/1930 → khẳng định lại TW 5/1941); (5) 1941–1969: tiếp tục phát triển, soi đường cho Đảng và nhân dân (CMT8, 2 kháng chiến, 2 nhiệm vụ chiến lược, Di chúc)."
      ],
      "why": "File 'gửi ánh' ghi rõ Phần 2 có tới 3 câu hỏi (Cơ sở thực tiễn, Cơ sở lý luận, Quá trình hình thành). Nắm chắc khung 3 nguồn lý luận + 5 thời kỳ với mốc năm chính xác là ăn chắc ít nhất 2–3 câu trong đề thi!",
      "essayTip": "Lưu ý: Khi hỏi 'cơ sở thực tiễn' thì nhấn sâu bối cảnh VN cuối XIX – đầu XX và thế giới; khi hỏi 'cơ sở lý luận' thì luôn giải thích rõ 'tại sao Mác – Lênin có vai trò quyết định'.",
      "sourceRef": "Phần 2 – Toàn bộ Câu 2 đề cương",
      "rubric": [
        {
          "label": "Truyền thống dân tộc (chủ nghĩa yêu nước)",
          "points": 1.5,
          "groups": [
            [
              "truyền thống",
              "dân tộc"
            ],
            [
              "yêu nước",
              "chủ nghĩa yêu nước"
            ]
          ],
          "minHits": 2,
          "feedback": "Phải chỉ rõ chủ nghĩa yêu nước là nền tảng tư tưởng, điểm xuất phát và động lực thúc đẩy Bác ra đi tìm đường cứu nước."
        },
        {
          "label": "Tinh hoa văn hóa phương Đông (Nho, Phật, Lão)",
          "points": 1.5,
          "groups": [
            [
              "nho giáo"
            ],
            [
              "phật giáo"
            ],
            [
              "lão giáo",
              "đạo giáo"
            ],
            [
              "phương đông"
            ]
          ],
          "minHits": 2,
          "feedback": "Liệt kê cụ thể cả Nho giáo (đức trị, tu dưỡng), Phật giáo (từ bi, vị tha, làm thiện) và Lão giáo (hòa đồng thiên nhiên)."
        },
        {
          "label": "Tinh hoa văn hóa phương Tây",
          "points": 1.0,
          "groups": [
            [
              "phương tây"
            ],
            [
              "1776",
              "mỹ"
            ],
            [
              "1791",
              "pháp"
            ],
            [
              "vonte",
              "rutxô",
              "môngtétxkiơ",
              "tuyên ngôn"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu Tuyên ngôn Độc lập Mỹ (1776), Tuyên ngôn Nhân quyền và Dân quyền Pháp (1791), và các nhà khai sáng Vonte, Rutxô, Môngtétxkiơ."
        },
        {
          "label": "Chủ nghĩa Mác – Lênin (vai trò quyết định)",
          "points": 2.0,
          "groups": [
            [
              "mác",
              "lênin",
              "lenin"
            ],
            [
              "quyết định",
              "bước phát triển mới về chất",
              "cơ bản nhất",
              "thế giới quan"
            ]
          ],
          "minHits": 2,
          "feedback": "Phải nhấn mạnh chủ nghĩa Mác – Lênin là cơ sở lý luận cơ bản nhất, có vai trò QUYẾT ĐỊNH bước phát triển mới về chất."
        },
        {
          "label": "Các thời kỳ đầu: Trước 1911, 1911–1920, 1920–1930",
          "points": 2.0,
          "groups": [
            [
              "trước 1911",
              "1911"
            ],
            [
              "1920",
              "luận cương"
            ],
            [
              "1930",
              "đường kách mệnh",
              "bản án",
              "cương lĩnh"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu mốc và nội dung chính: Trước 1911 (chí hướng mới) → 1911–1920 (tìm thấy CMVS, 1920 đọc Luận cương) → 1920–1930 (Bản án 1925, Đường Kách mệnh 1927, ĐCSVN 2/1930)."
        },
        {
          "label": "Các thời kỳ sau: 1930–1941 và 1941–1969",
          "points": 2.0,
          "groups": [
            [
              "1930",
              "1941",
              "hữu khuynh",
              "tả khuynh",
              "vượt qua thử thách",
              "tháng 5/1941",
              "5/1941"
            ],
            [
              "1969",
              "di chúc",
              "1945",
              "1954",
              "soi đường"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu rõ 1930–1941 (vượt thử thách, TW 5/1941 trở về Cương lĩnh đầu tiên) và 1941–1969 (tiếp tục phát triển, soi đường, Di chúc)."
        }
      ]
    },
    {
      "id": 27,
      "sec": 3,
      "type": "quote",
      "quote": "“Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do... Đó là những lẽ phải không ai chối cãi được.”",
      "q": "Câu nói kinh điển này thể hiện trực tiếp luận điểm nào trong Tư tưởng Hồ Chí Minh về vấn đề độc lập dân tộc?",
      "opts": [
        "Độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm của tất cả các dân tộc",
        "Độc lập dân tộc chỉ là đặc quyền của các nước lớn",
        "Độc lập dân tộc không cần gắn với quyền con người",
        "Cách mạng giải phóng dân tộc phải đi theo con đường tư sản"
      ],
      "ans": 0,
      "why": "Mở đầu Tuyên ngôn Độc lập (1945), Hồ Chí Minh đã khéo léo suy rộng từ quyền con người (trong Tuyên ngôn Mỹ 1776 và Pháp 1791) lên thành quyền dân tộc: 'tất cả các dân tộc đều sinh ra bình đẳng'. Điều này khẳng định độc lập, tự do là quyền thiêng liêng, bất khả xâm phạm, không ai có quyền tước bỏ.",
      "essayTip": "Nhớ kèm chuỗi trích dẫn cùng luận điểm: Yêu sách An Nam (1919) → Chánh cương vắn tắt (1930) → Tuyên ngôn Độc lập (1945) → Lời kêu gọi toàn quốc kháng chiến (19/12/1946) → 'Không có gì quý hơn độc lập, tự do' (1966).",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 1)"
    },
    {
      "id": 28,
      "sec": 3,
      "type": "quote",
      "quote": "“Nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì.”",
      "q": "Câu nói này gắn liền trực tiếp với luận điểm nào trong Tư tưởng Hồ Chí Minh?",
      "opts": [
        "Độc lập dân tộc phải gắn liền tự do, cơm no, áo ấm và hạnh phúc của nhân dân",
        "Độc lập dân tộc gắn liền với thống nhất lãnh thổ",
        "Cách mạng giải phóng dân tộc cần bạo lực cách mạng",
        "Xây dựng Đảng về tổ chức"
      ],
      "ans": 0,
      "why": "Ngay sau thắng lợi Cách mạng Tháng Tám 1945, trước cảnh đói rét, mù chữ của nhân dân, Hồ Chí Minh nêu rõ mục tiêu tối hậu của độc lập là phục vụ nhân dân: 'Làm cho dân có ăn / Làm cho dân có mặc / Làm cho dân có chỗ ở / Làm cho dân có học hành'. Độc lập không chỉ là quốc hiệu, mà phải đem lại tự do, cơm no, áo ấm thực sự cho người dân.",
      "essayTip": "Trích thêm 4 yêu cầu cụ thể (có ăn, có mặc, có chỗ ở, có học hành) sẽ làm rõ sắc nét luận điểm 2.",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 2)"
    },
    {
      "id": 29,
      "sec": 3,
      "type": "mcq",
      "q": "Vì sao Hồ Chí Minh khẳng định 'Độc lập dân tộc phải là nền độc lập thực sự, hoàn toàn và triệt để'?",
      "opts": [
        "Vì bọn đế quốc hay dùng chiêu bài mị dân, lập chính phủ bù nhìn bản xứ để tuyên truyền 'độc lập giả hiệu' che đậy bản chất áp bức",
        "Vì độc lập chỉ cần có lá cờ riêng là đủ",
        "Vì Việt Nam không cần ngoại giao hay quân đội riêng",
        "Vì các nước thuộc địa không có khả năng tự quản lý tài chính"
      ],
      "ans": 0,
      "why": "Theo Hồ Chí Minh, độc lập mà dân không có quyền tự quyết về ngoại giao, không có quân đội riêng, không có nền tài chính riêng... thì chỉ là 'độc lập giả hiệu' của các chính phủ bù nhìn. Độc lập thực sự phải hoàn toàn và triệt để trên mọi lĩnh vực chính trị, quân sự, ngoại giao, tài chính — như Hiệp định Sơ bộ 6/3/1946 đã công nhận VNDCCH là quốc gia tự do có Chính phủ, Nghị viện, quân đội, tài chính của mình.",
      "essayTip": "Dẫn chứng vàng cho luận điểm này: Hiệp định Sơ bộ ngày 6/3/1946!",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 3)"
    },
    {
      "id": 30,
      "sec": 3,
      "type": "quote",
      "quote": "“Đồng bào Nam Bộ là dân nước Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi.”",
      "q": "Hồ Chí Minh viết câu này trong văn kiện nào và để khẳng định điều gì?",
      "opts": [
        "Trong Thư gửi đồng bào Nam Bộ (1946), khẳng định độc lập dân tộc gắn liền với thống nhất và toàn vẹn lãnh thổ",
        "Trong Đường Kách mệnh (1927), khẳng định vai trò của Đảng",
        "Trong Di chúc (1969), dặn dò về đạo đức cách mạng",
        "Trong Bản Yêu sách Vécxây (1919), đòi quyền bình đẳng pháp lý"
      ],
      "ans": 0,
      "why": "Trước âm mưu chia cắt đất nước của thực dân Pháp ('Nam Kỳ tự trị'), năm 1946 Hồ Chí Minh viết 'Thư gửi đồng bào Nam Bộ' khẳng định chân lý bất biến về sự thống nhất và toàn vẹn lãnh thổ. Đến tháng 2/1958 Người lại khẳng định 'Nước Việt Nam là một, dân tộc Việt Nam là một', và trong Di chúc thể hiện niềm tin tất thắng vào thống nhất đất nước.",
      "essayTip": "Dùng cặp 3 dẫn chứng: Thư Nam Bộ (1946) + Khẳng định 2/1958 + Di chúc (1969).",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 4)"
    },
    {
      "id": 31,
      "sec": 3,
      "type": "mcq",
      "q": "Tại sao Hồ Chí Minh không lựa chọn con đường cách mạng tư sản (như cách mạng Pháp, cách mạng Mỹ) cho cuộc cách mạng giải phóng dân tộc ở Việt Nam?",
      "opts": [
        "Vì Người đánh giá cách mạng tư sản là 'cách mệnh không đến nơi', tiếng là cộng hòa dân chủ nhưng kỳ thực trong thì áp bức công nông, ngoài thì tước lục thuộc địa",
        "Vì cách mạng tư sản chưa từng diễn ra trong lịch sử thế giới",
        "Vì Việt Nam không có người dân nào ở thành thị",
        "Vì cách mạng Pháp và Mỹ đều thất bại trước phong kiến"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh nghiên cứu sâu sắc và chỉ rõ hạn chế bản chất của cách mạng tư sản: 'Cách mệnh Pháp cũng như cách mệnh Mỹ, nghĩa là cách mệnh tư bản, cách mệnh không đến nơi... Cách mệnh đã 4 lần rồi, mà nay công nông Pháp hãng còn phải mưu cách mệnh lần nữa mới hòng thoát khỏi vòng áp bức.' Chỉ có con đường cách mạng vô sản mới giải phóng triệt để dân tộc và nhân dân lao động.",
      "essayTip": "Đây là câu lý giải 'tại sao phải đi theo con đường CMVS' rất hay được chấm sâu trong tự luận!",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 1)"
    },
    {
      "id": 32,
      "sec": 3,
      "type": "fill",
      "q": "Theo Mác – Ăngghen, con đường ở châu Âu là: giải phóng giai cấp – giải phóng dân tộc – giải phóng xã hội – giải phóng con người. Còn theo Hồ Chí Minh, ở Việt Nam và các nước thuộc địa thứ tự phải là: ________ – giải phóng xã hội – giải phóng giai cấp – giải phóng con người.",
      "answers": [
        "giải phóng dân tộc",
        "giai phong dan toc"
      ],
      "hint": "Mâu thuẫn chủ yếu nhất ở nước thuộc địa là mâu thuẫn gì?",
      "why": "Do hoàn cảnh lịch sử – chính trị ở nước thuộc địa khác châu Âu (nhân dân trước hết mất nước, chịu ách thực dân), Hồ Chí Minh vận dụng sáng tạo Mác – Lênin khi đặt 'giải phóng dân tộc' lên trước hết, trên hết, gắn liền với giải phóng xã hội, giải phóng giai cấp và giải phóng con người.",
      "essayTip": "So sánh 2 chuỗi này trong bài tự luận sẽ cho thấy rõ sự 'vận dụng sáng tạo' của Hồ Chí Minh!",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 1)"
    },
    {
      "id": 33,
      "sec": 3,
      "type": "quote",
      "quote": "“Cách mệnh trước hết phải có cái gì? Trước hết phải có đảng cách mệnh, để trong thì vận động và tổ chức dân chúng, ngoài thì liên lạc với các dân tộc bị áp bức và vô sản giai cấp mọi nơi.”",
      "q": "Đoạn trích này nằm trong tác phẩm nào của Hồ Chí Minh và phục vụ luận điểm nào?",
      "opts": [
        "Đường Kách mệnh (1927) – CMGPDT muốn thắng lợi phải do Đảng Cộng sản lãnh đạo",
        "Bản án chế độ thực dân Pháp (1925) – Bạo lực cách mạng",
        "Đạo đức cách mạng (1955) – Phẩm chất cần kiệm liêm chính",
        "Di chúc (1969) – Đại đoàn kết toàn dân tộc"
      ],
      "ans": 0,
      "why": "Trong tác phẩm 'Đường Kách mệnh' (1927), Hồ Chí Minh khẳng định vai trò quyết định của Đảng cách mạng — như 'người cầm lái' cho con thuyền cách mạng. 'Đảng có vững cách mệnh mới thành công'. Đây là luận điểm 2 trong tư tưởng về CMGPDT.",
      "essayTip": "Trích thêm ý sáng tạo của Người (Đại hội II, 1951): Đảng Lao động Việt Nam vừa là đội tiên phong của giai cấp công nhân, vừa là của nhân dân lao động và của CẢ DÂN TỘC Việt Nam.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 2)"
    },
    {
      "id": 34,
      "sec": 3,
      "type": "mcq",
      "q": "Trong luận điểm 'CMGPDT phải dựa trên lực lượng đại đoàn kết toàn dân tộc, lấy liên minh công – nông làm nền tảng', tại sao Hồ Chí Minh gọi công – nông là 'tay không chân rồi'?",
      "opts": [
        "Vì họ không có công việc làm ăn",
        "Vì họ là hai giai cấp đông đảo nhất, cách mạng nhất và bị bóc lột nặng nề nhất; 'nếu thua thì chỉ mất một cái kiếp khổ, nếu được thì được cả thế giới, cho nên họ gan góc'",
        "Vì họ không tham gia cách mạng",
        "Vì chỉ có công – nông mới biết đọc chữ"
      ],
      "ans": 1,
      "why": "Hồ Chí Minh chỉ rõ vai trò gốc rễ của liên minh công – nông: số lượng đông đảo nhất, bị áp bức nặng nề nhất nên có tinh thần cách mạng triệt để và gan góc nhất. Tuy vậy, lực lượng cách mạng vẫn phải là 'đại đoàn kết toàn dân tộc' (không phân biệt giai tầng, dân tộc, tôn giáo, đảng phái yêu nước) lấy công – nông làm nền tảng vững chắc.",
      "essayTip": "Nhớ câu dẫn: 'cách mệnh là việc chung cả dân chúng chứ không phải việc một hai người' và Sách lược vắn tắt 1930.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 3)"
    },
    {
      "id": 35,
      "sec": 3,
      "type": "quote",
      "quote": "“Chủ nghĩa tư bản là một con đỉa có một cái vòi bám vào giai cấp vô sản ở chính quốc và một cái vòi khác bám vào giai cấp vô sản ở thuộc địa. Nếu muốn giết con vật ấy, người ta phải đồng thời cắt cả hai vòi...”",
      "q": "Hình ảnh nổi tiếng này trích từ tác phẩm nào và dùng để minh họa cho luận điểm nào?",
      "opts": [
        "Bản án chế độ thực dân Pháp (1925) – Quan hệ bình đẳng, khắng khít giữa CM thuộc địa và CM vô sản chính quốc; CMGPDT có thể giành thắng lợi trước",
        "Đường Kách mệnh (1927) – Nguyên tắc tự phê bình và phê bình",
        "Tuyên ngôn Độc lập (1945) – Độc lập gắn liền cơm no áo ấm",
        "Đạo đức cách mạng (1955) – Tinh thần quốc tế trong sáng"
      ],
      "ans": 0,
      "why": "Trích từ 'Bản án chế độ thực dân Pháp' (1925), hình ảnh 'con đỉa hai vòi' chỉ rõ chủ nghĩa đế quốc hút máu cả vô sản chính quốc lẫn nhân dân thuộc địa. Hai cuộc cách mạng có mối quan hệ bình đẳng, không lệ thuộc, tác động qua lại lẫn nhau — từ đó Người đưa ra luận điểm độc đáo, sáng tạo: CMGPDT ở thuộc địa có thể nổ ra sớm hơn và giành thắng lợi TRƯỚC CM vô sản ở chính quốc.",
      "essayTip": "Nêu rõ 2 cơ sở khiến Người đưa ra luận điểm sáng tạo này: (1) thuộc địa là 'món mồi béo bở', vị trí đặc biệt quan trọng của đế quốc; (2) tinh thần đấu tranh của các dân tộc thuộc địa khi được giác ngộ sẽ bùng lên thành 'lực lượng khổng lồ'.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 4)"
    },
    {
      "id": 36,
      "sec": 3,
      "type": "truefalse",
      "q": "Đúng hay Sai: Thực tiễn Cách mạng Tháng Tám 1945 ở Việt Nam và phong trào giải phóng dân tộc trên thế giới những năm 60 đã chứng minh luận điểm 'CMGPDT ở thuộc địa có thể thắng lợi trước CM vô sản ở chính quốc' là hoàn toàn đúng đắn.",
      "ans": true,
      "why": "ĐÚNG. Cách mạng Tháng Tám 1945 ở Việt Nam thắng lợi và hàng loạt nước thuộc địa giành độc lập trong những năm 1960 diễn ra ngay khi cách mạng vô sản ở chính quốc (Pháp, Anh...) chưa nổ ra và chưa thắng lợi. Điều đó khẳng định giá trị lý luận và thực tiễn to lớn của luận điểm sáng tạo của Hồ Chí Minh.",
      "essayTip": "Luôn kết thúc luận điểm 4 bằng bằng chứng thực tiễn 'CMT8 1945 & phong trào GPDT thế giới những năm 60'.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 4)"
    },
    {
      "id": 37,
      "sec": 3,
      "type": "mcq",
      "q": "Vì sao Hồ Chí Minh khẳng định CMGPDT phải được tiến hành bằng phương pháp bạo lực cách mạng?",
      "opts": [
        "Vì Người thích chiến tranh hơn hòa bình",
        "Vì 'chế độ thực dân, tự bản thân nó, đã là một hành động bạo lực của kẻ mạnh đối với kẻ yếu rồi' — bọn thực dân dùng bạo lực đàn áp đẫm máu nên muốn đánh đổ phải dùng bạo lực cách mạng chống lại bạo lực phản cách mạng",
        "Vì không cần đấu tranh chính trị của quần chúng",
        "Vì các nước thuộc địa không bao giờ muốn thương lượng"
      ],
      "ans": 1,
      "why": "Theo đề cương, việc dùng bạo lực cách mạng là tất yếu khách quan bởi kẻ thù đã dùng bạo lực phản cách mạng (xâm lược, đàn áp dã man, thủ tiêu mọi tự do dân chủ). Theo Hồ Chí Minh, bạo lực cách mạng là bạo lực của quần chúng với 2 lực lượng (chính trị và quân sự) và 2 hình thức đấu tranh (chính trị và vũ trang), kết hợp linh hoạt tùy hoàn cảnh.",
      "essayTip": "Nhớ rõ: Bạo lực cách mạng ≠ chỉ có súng đạn! Đó là sự kết hợp giữa đấu tranh chính trị (cơ sở, nền tảng) + đấu tranh vũ trang (quyết định tiêu diệt lực lượng quân sự địch). Dẫn chứng CMT8 1945!",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 5)"
    },
    {
      "id": 38,
      "sec": 3,
      "type": "match",
      "q": "Ghép 5 luận điểm về Cách mạng giải phóng dân tộc với từ khóa cốt lõi nhất:",
      "pairs": [
        {
          "left": "Luận điểm 1: Con đường",
          "right": "Đi theo con đường cách mạng vô sản"
        },
        {
          "left": "Luận điểm 2: Lãnh đạo",
          "right": "Đảng Cộng sản lãnh đạo ('người cầm lái')"
        },
        {
          "left": "Luận điểm 3: Lực lượng",
          "right": "Đại đoàn kết toàn dân tộc, nền tảng công – nông"
        },
        {
          "left": "Luận điểm 4: Tính chủ động",
          "right": "Có thể nổ ra & thắng lợi trước CM chính quốc"
        },
        {
          "left": "Luận điểm 5: Phương pháp",
          "right": "Bạo lực cách mạng (chính trị + vũ trang)"
        }
      ],
      "why": "5 luận điểm này khớp đúng 5 gạch đầu dòng trong file 'gửi ánh' về CMGPDT. Nhớ theo thứ tự logic: Con đường → Lãnh đạo → Lực lượng → Chủ động/Sáng tạo → Phương pháp thì khi thi tự luận không bao giờ sót ý!",
      "essayTip": "Ghi nhớ mẹo: 'Đường – Đảng – Dân – Trước – Bạo'.",
      "sourceRef": "Phần 3 – Tổng quan 5 luận điểm CMGPDT"
    },
    {
      "id": 39,
      "sec": 3,
      "type": "quote",
      "quote": "“Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”",
      "q": "Lời hiệu triệu đanh thép này nằm trong văn kiện nào?",
      "opts": [
        "Lời kêu gọi toàn quốc kháng chiến (19/12/1946)",
        "Chánh cương vắn tắt (2/1930)",
        "Tuyên ngôn Độc lập (2/9/1945)",
        "Thư gửi Liên hợp quốc (1946)"
      ],
      "ans": 0,
      "why": "Khi thực dân Pháp tiến hành xâm lược Việt Nam lần thứ hai, ngày 19/12/1946 Hồ Chí Minh ra 'Lời kêu gọi toàn quốc kháng chiến', thể hiện ý chí sắt đá bảo vệ nền độc lập vừa giành được.",
      "essayTip": "Đừng nhầm với 'Không có gì quý hơn độc lập, tự do' (17/7/1966 – kháng chiến chống Mỹ)!",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 1)"
    },
    {
      "id": 40,
      "sec": 3,
      "type": "fill",
      "q": "Theo tư tưởng Hồ Chí Minh, trong 'Thư gửi Liên hợp quốc' (1946), Người khẳng định: 'Nhân dân chúng tôi thành thật mong muốn ________. Nhưng nhân dân chúng tôi cũng kiên quyết chiến đấu đến cùng để bảo vệ những quyền thiêng liêng nhất.'",
      "answers": [
        "hòa bình",
        "hoa binh"
      ],
      "hint": "Trạng thái đối lập với chiến tranh.",
      "why": "Bức thư gửi Liên hợp quốc năm 1946 thể hiện tinh thần nhân văn và yêu chuộng hòa bình nhưng không bao giờ nhân nhượng độc lập, chủ quyền: hòa bình chân chính phải gắn liền với toàn vẹn lãnh thổ và độc lập đất nước.",
      "essayTip": "Chi tiết này giúp phân tích sâu tinh thần nhân đạo trong chiến đấu của Hồ Chí Minh.",
      "sourceRef": "Phần 3 – Độc lập dân tộc (Luận điểm 1)"
    },
    {
      "id": 41,
      "sec": 3,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo Hồ Chí Minh, trong đấu tranh bạo lực cách mạng, đấu tranh chính trị và lực lượng chính trị là cơ sở, nền tảng cho việc xây dựng lực lượng vũ trang và đấu tranh vũ trang.",
      "ans": true,
      "why": "ĐÚNG. Đề cương viết rõ: 'chính trị và đấu tranh chính trị của quần chúng là cơ sở, nền tảng cho việc xây dựng lực lượng vũ trang và đấu tranh vũ trang; đấu tranh vũ trang có ý nghĩa quyết định đối với việc tiêu diệt lực lượng quân sự và âm mưu thôn tính của thực dân đế quốc'. Trong Cách mạng Tháng Tám 1945, ta thắng lợi chủ yếu dựa vào lực lượng chính trị kết hợp với lực lượng vũ trang.",
      "essayTip": "Chỉ rõ vai trò khác nhau nhưng bổ trợ của cả hai hình thức đấu tranh.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 5)"
    },
    {
      "id": 42,
      "sec": 3,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 3] Phân tích luận điểm sáng tạo của Hồ Chí Minh: 'Cách mạng giải phóng dân tộc cần chủ động, sáng tạo, có khả năng giành thắng lợi trước cách mạng vô sản ở chính quốc'.",
      "outline": [
        "1. Bối cảnh & quan điểm chung: Quán triệt quan điểm Lênin về mối quan hệ khắng khít giữa CM thuộc địa và CM vô sản chính quốc (quan hệ bình đẳng, không lệ thuộc, tác động qua lại).",
        "2. Luận chứng hình ảnh (trích dẫn): Đại hội V QTCS (1924) & hình ảnh 'con đỉa hai vòi' trong Bản án chế độ thực dân Pháp (1925) — phải đồng thời cắt cả hai vòi.",
        "3. Hai cơ sở khoa học của luận điểm: (a) Thuộc địa là vị trí chiến lược, 'món mồi béo bở' duy trì sự tồn tại của đế quốc; (b) Tinh thần đấu tranh quật cường của các dân tộc thuộc địa khi được tập hợp, giác ngộ sẽ tạo 'lực lượng khổng lồ'.",
        "4. Kiểm chứng thực tiễn & ý nghĩa: CMT8 1945 ở Việt Nam và phong trào GPDT thế giới những năm 1960 nổ ra, thắng lợi khi CM vô sản ở chính quốc chưa thành công. Khẳng định tầm nhìn độc lập, sáng tạo, làm phong phú kho tàng lý luận Mác – Lênin."
      ],
      "why": "Đây là luận điểm độc đáo và sáng tạo bậc nhất của Hồ Chí Minh trong Phần 3, giảng viên rất thích ra đề riêng vì đòi hỏi giải thích rõ 'TẠI SAO có thể thắng lợi trước?'.",
      "essayTip": "Nếu có hình ảnh 'con đỉa hai vòi' + 2 cơ sở + bằng chứng CMT8 1945 thì gần như chắc chắn đạt điểm tối đa.",
      "sourceRef": "Phần 3 – CMGPDT (Luận điểm 4)",
      "rubric": [
        {
          "label": "Quan hệ khắng khít, bình đẳng giữa CM thuộc địa & chính quốc",
          "points": 2.0,
          "groups": [
            [
              "bình đẳng",
              "không lệ thuộc",
              "tác động qua lại",
              "khắng khít"
            ],
            [
              "chính quốc",
              "thuộc địa"
            ]
          ],
          "minHits": 2,
          "feedback": "Khẳng định hai cuộc cách mạng có quan hệ bình đẳng, khắng khít, tác động qua lại chứ không phải quan hệ lệ thuộc một chiều."
        },
        {
          "label": "Luận chứng & hình ảnh 'con đỉa hai vòi' (1925)",
          "points": 2.0,
          "groups": [
            [
              "con đỉa",
              "hai vòi"
            ],
            [
              "bản án chế độ thực dân",
              "1925",
              "1924",
              "đại hội v"
            ]
          ],
          "minHits": 1,
          "feedback": "Trích dẫn Đại hội V QTCS (1924) hoặc hình ảnh 'con đỉa có hai vòi' trong Bản án chế độ thực dân Pháp (1925) — phải cắt cả hai vòi."
        },
        {
          "label": "Cơ sở 1: Vị trí chiến lược của thuộc địa đối với đế quốc",
          "points": 2.0,
          "groups": [
            [
              "món mồi béo bở",
              "vị trí",
              "quan trọng",
              "nuôi sống",
              "duy trì"
            ],
            [
              "đế quốc",
              "tư bản"
            ]
          ],
          "minHits": 1,
          "feedback": "Giải thích rõ: thuộc địa là nơi duy trì sự tồn tại, phát triển, là 'món mồi béo bở' của chủ nghĩa đế quốc."
        },
        {
          "label": "Cơ sở 2: Tinh thần đấu tranh quật cường của dân tộc thuộc địa",
          "points": 2.0,
          "groups": [
            [
              "tinh thần đấu tranh",
              "lực lượng khổng lồ",
              "bùng lên",
              "giác ngộ",
              "quật cường"
            ]
          ],
          "minHits": 1,
          "feedback": "Nêu rõ khi được tập hợp, hướng dẫn và giác ngộ cách mạng, tinh thần đấu tranh của các dân tộc thuộc địa sẽ tạo 'lực lượng khổng lồ'."
        },
        {
          "label": "Kiểm chứng thực tiễn & giá trị lý luận",
          "points": 2.0,
          "groups": [
            [
              "tháng tám",
              "1945",
              "cmt8"
            ],
            [
              "những năm 60",
              "1960",
              "thế giới"
            ],
            [
              "độc đáo",
              "sáng tạo",
              "giá trị"
            ]
          ],
          "minHits": 2,
          "feedback": "Dẫn chứng CMT8 1945 ở Việt Nam và phong trào GPDT thế giới những năm 60 nổ ra, thắng lợi khi CM vô sản chính quốc chưa thành công."
        }
      ]
    },
    {
      "id": 43,
      "sec": 4,
      "type": "mcq",
      "q": "Theo Tư tưởng Hồ Chí Minh (tài liệu Câu 4), mục tiêu về CHẾ ĐỘ CHÍNH TRỊ của chủ nghĩa xã hội ở Việt Nam là gì?",
      "opts": [
        "Phải xây dựng được chế độ dân chủ — tức là nhân dân làm chủ, địa vị cao nhất là dân",
        "Tập trung toàn bộ quyền lực vào một cá nhân duy nhất",
        "Chỉ ưu tiên tăng trưởng kinh tế, không cần xây dựng dân chủ",
        "Sao chép nguyên xi mô hình chính trị phương Tây"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh khẳng định: 'Chế độ ta là chế độ dân chủ. Tức là nhân dân làm chủ', 'Nước ta là nước dân chủ, địa vị cao nhất là dân, vì dân là chủ'. Người chỉ rõ: tất cả lợi ích đều vì dân, quyền hạn đều của dân, công cuộc đổi mới là trách nhiệm của dân, các cấp chính quyền do dân cử ra, các đoàn thể do dân tổ chức nên — quyền hành và lực lượng đều ở nơi dân.",
      "essayTip": "Khi viết mục tiêu chính trị, hãy trích trọn chuỗi 5 vế: vì dân – của dân – trách nhiệm của dân – công việc của dân – do dân cử ra/tổ chức nên.",
      "sourceRef": "Phần 4 – Mục tiêu CNXH (Chế độ chính trị)"
    },
    {
      "id": 44,
      "sec": 4,
      "type": "mcq",
      "q": "Trong mục tiêu về KINH TẾ của CNXH ở Việt Nam, hai hình thức sở hữu chủ đạo làm nền tảng cho 'một nền kinh tế thuần nhất' theo Hồ Chí Minh là gì?",
      "opts": [
        "Sở hữu toàn dân (kinh tế quốc doanh) và sở hữu tập thể (kinh tế hợp tác xã)",
        "Chỉ có sở hữu tư nhân cá thể",
        "Chỉ có sở hữu nước ngoài",
        "Sở hữu phong kiến địa chủ"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh xác định nền kinh tế XHCN phải phát triển cao 'với công nghiệp và nông nghiệp hiện đại, khoa học và kỹ thuật tiên tiến', dựa trên chế độ sở hữu toàn dân (kinh tế quốc doanh — giữ vai trò lãnh đạo, Nhà nước bảo đảm phát triển ưu tiên) và sở hữu tập thể (kinh tế hợp tác xã — Nhà nước đặc biệt khuyến khích, hướng dẫn và giúp đỡ phát triển).",
      "essayTip": "Nêu rõ vì sao kinh tế gắn chặt chính trị: 'nhằm thực hiện đầy đủ quyền dân chủ của nhân dân, trên cơ sở kinh tế xã hội chủ nghĩa ngày càng phát triển'.",
      "sourceRef": "Phần 4 – Mục tiêu CNXH (Kinh tế)"
    },
    {
      "id": 45,
      "sec": 4,
      "type": "quote",
      "quote": "“Xã hội thế nào, văn nghệ thế ấy” và “Có thực mới vực được đạo; vì thế kinh tế phải đi trước.”",
      "q": "Hai nhận định trên được Hồ Chí Minh nêu nhằm làm rõ nội dung nào trong mục tiêu về VĂN HÓA của CNXH ở Việt Nam?",
      "opts": [
        "Mối quan hệ biện chứng giữa văn hóa với chính trị và kinh tế — chính trị, kinh tế là nền tảng quyết định tính chất văn hóa; văn hóa góp phần thực hiện mục tiêu chính trị, kinh tế",
        "Văn hóa hoàn toàn tách rời kinh tế và chính trị",
        "Chỉ cần xây dựng văn hóa, không cần phát triển kinh tế",
        "Văn hóa chỉ phục vụ giải trí cá nhân"
      ],
      "ans": 0,
      "why": "Mục tiêu văn hóa là xây dựng nền văn hóa mang tính dân tộc, khoa học, đại chúng và tiếp thu tinh hoa văn hóa nhân loại. 'Để phục vụ sự nghiệp cách mạng XHCN thì văn hóa phải xã hội chủ nghĩa về nội dung và dân tộc về hình thức', đồng thời tẩy trừ mọi di tích thuộc địa và ảnh hưởng nô dịch của văn hóa đế quốc.",
      "essayTip": "Cặp ý ăn điểm: 'XHCN về nội dung, dân tộc về hình thức' + 3 tính chất 'dân tộc, khoa học, đại chúng'.",
      "sourceRef": "Phần 4 – Mục tiêu CNXH (Văn hóa)"
    },
    {
      "id": 46,
      "sec": 4,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo mục tiêu về quan hệ xã hội của CNXH ở Việt Nam, Nhà nước bảo đảm quyền tự do dân chủ cho công dân, nhưng nghiêm cấm lợi dụng các quyền đó để xâm phạm lợi ích của Nhà nước, của nhân dân.",
      "ans": true,
      "why": "ĐÚNG. Mục tiêu quan hệ xã hội là bảo đảm dân chủ, công bằng, văn minh: mọi công dân đều có quyền làm việc, nghỉ ngơi, học tập, tự do thân thể, ngôn luận, báo chí, hội họp, tín ngưỡng, bầu cử, ứng cử và bình đẳng trước pháp luật — đi đôi với nghĩa vụ tôn trọng lợi ích chung của Nhà nước, nhân dân và hài hòa lợi ích cá nhân đúng đắn với tập thể.",
      "essayTip": "Luôn nêu cả 2 vế: quyền tự do dân chủ rộng rãi ↔ cấm lợi dụng xâm phạm lợi ích Nhà nước, nhân dân.",
      "sourceRef": "Phần 4 – Mục tiêu CNXH (Quan hệ xã hội)"
    },
    {
      "id": 47,
      "sec": 4,
      "type": "fill",
      "q": "Trong hệ thống động lực của CNXH ở Việt Nam, yếu tố giữ vai trò QUYẾT ĐỊNH là nội lực dân tộc, là nhân dân; do đó ba động lực hàng đầu là: lợi ích của dân, ________ của dân, và sức mạnh ________ toàn dân.",
      "answers": [
        "dân chủ - đoàn kết",
        "dân chủ, đoàn kết",
        "dan chu - doan ket",
        "dan chu, doan ket",
        "dân chủ đoàn kết"
      ],
      "hint": "Hai cụm 2 chữ: quyền làm chủ của nhân dân và sự gắn bó thành một khối.",
      "why": "Hệ thống động lực gồm cả quá khứ/hiện tại/tương lai, vật chất/tinh thần, nội lực/ngoại lực — nhưng quyết định nhất là nội lực dân tộc (nhân dân). Ba động lực hàng đầu gắn bó hữu cơ, là tiền đề của nhau: lợi ích của dân ('việc gì có lợi cho dân phải hết sức làm'), dân chủ của dân ('của quý báu nhất'), và sức mạnh đoàn kết toàn dân ('lực lượng mạnh nhất').",
      "essayTip": "Nhớ câu chốt: 3 động lực hàng đầu này không thể tách rời nhau và chỉ phát huy qua các TỔ CHỨC + CON NGƯỜI Việt Nam cụ thể.",
      "sourceRef": "Phần 4 – Động lực của CNXH"
    },
    {
      "id": 48,
      "sec": 4,
      "type": "quote",
      "quote": "“Muốn xây dựng chủ nghĩa xã hội, trước hết cần có những con người xã hội chủ nghĩa.”",
      "q": "Trong bài nói chuyện tại Hội nghị bồi dưỡng cán bộ lãnh đạo toàn miền Bắc (13–21/3/1961), Hồ Chí Minh xác định 'tư tưởng và tác phong XHCN' gồm những điểm cốt lõi nào?",
      "opts": [
        "Ý thức làm chủ nhà nước, tinh thần tập thể 'mình vì mọi người, mọi người vì mình', quan điểm 'tất cả phục vụ sản xuất', cần kiệm xây dựng nước nhà, tiến nhanh – mạnh – vững chắc lên CNXH",
        "Làm việc cầm chừng, bảo thủ, rụt rè",
        "Đặt lợi ích cá nhân lên trên lợi ích tập thể",
        "Chỉ chú trọng lý thuyết, xa rời sản xuất"
      ],
      "ans": 0,
      "why": "Cùng với việc bồi dưỡng các tư tưởng và tác phong XHCN mới nêu trên, Hồ Chí Minh yêu cầu kiên quyết chống lại các tư tưởng, tác phong xấu (lực cản của động lực): chủ nghĩa cá nhân; quan liêu, mệnh lệnh; tham ô, lãng phí; bảo thủ, rụt rè.",
      "essayTip": "Dẫn thêm mốc '13–21/3/1961' và khẩu hiệu 'mình vì mọi người, mọi người vì mình' sẽ cực kỳ thuyết phục.",
      "sourceRef": "Phần 4 – Động lực CNXH (Con người VN)"
    },
    {
      "id": 49,
      "sec": 4,
      "type": "match",
      "q": "Ghép các chủ thể tổ chức trong động lực của CNXH ở Việt Nam (tài liệu Câu 4) với vai trò chuẩn:",
      "pairs": [
        {
          "left": "Đảng Cộng sản",
          "right": "Giữ vai trò quyết định ('như người cầm lái, người cầm lái có vững thì thuyền mới chạy')"
        },
        {
          "left": "Nhà nước",
          "right": "Đại diện ý chí và quyền lực của nhân dân, quản lý xã hội biến đường lối thành hiện thực"
        },
        {
          "left": "Các tổ chức chính trị – xã hội",
          "right": "Tổ chức quần chúng hoạt động thống nhất dưới sự lãnh đạo của Đảng, quản lý của Nhà nước"
        },
        {
          "left": "Quan điểm xuyên suốt",
          "right": "‘Xây’ đi đôi với ‘chống’ — loại trừ lực cản (chủ nghĩa cá nhân, quan liêu, tham ô...)"
        }
      ],
      "why": "Để 3 động lực hàng đầu (lợi ích, dân chủ, đoàn kết) đi vào cuộc sống, phải phát huy đồng bộ hoạt động của Đảng, Nhà nước, các đoàn thể và từng con người Việt Nam cụ thể, đồng thời luôn cảnh giác chống kẻ địch bên ngoài lẫn bên trong ('chủ nghĩa cá nhân', tư tưởng 'làm quan cách mạng').",
      "essayTip": "Khép lại phần Động lực bằng ý 'Xây đi đôi với chống' đúng như kết luận của giáo trình tr. 97.",
      "sourceRef": "Phần 4 – Động lực CNXH (Tổ chức & Xây đi đôi chống)"
    },
    {
      "id": 50,
      "sec": 4,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 4] Phân tích Tư tưởng Hồ Chí Minh về mục tiêu và động lực của chủ nghĩa xã hội ở Việt Nam.",
      "outline": [
        "1. Mục tiêu của CNXH ở Việt Nam (4 lĩnh vực): (a) Chính trị: xây dựng chế độ dân chủ ('dân là chủ', 'dân làm chủ'; vì dân – của dân – trách nhiệm của dân – công việc của dân – do dân cử ra); (b) Kinh tế: công nghiệp & nông nghiệp hiện đại, KHKT tiên tiến, sở hữu toàn dân (quốc doanh ưu tiên) & sở hữu tập thể (hợp tác xã); (c) Văn hóa: dân tộc, khoa học, đại chúng, tiếp thu tinh hoa nhân loại, 'XHCN về nội dung – dân tộc về hình thức'; (d) Quan hệ xã hội: dân chủ, công bằng, văn minh, bảo đảm quyền công dân bình đẳng trước pháp luật, hài hòa lợi ích cá nhân đúng đắn với tập thể.",
        "2. Động lực của CNXH ở Việt Nam: (a) Khái quát: hệ thống động lực phong phú, quyết định nhất là nội lực dân tộc, là nhân dân; (b) 3 động lực hàng đầu gắn bó hữu cơ: lợi ích của dân ('việc gì có lợi cho dân phải hết sức làm'), dân chủ của dân ('của quý báu nhất'), sức mạnh đoàn kết toàn dân ('lực lượng mạnh nhất'); (c) Phát huy qua các tổ chức (Đảng – người cầm lái, Nhà nước – quản lý, tổ chức CT-XH) và con người Việt Nam cụ thể ('trước hết cần có những con người XHCN', hội nghị 13–21/3/1961); (d) Quan điểm xuyên suốt: 'xây' đi đôi với 'chống' (loại trừ chủ nghĩa cá nhân, 'làm quan cách mạng', quan liêu, tham ô, bảo thủ)."
      ],
      "why": "Đây là câu hỏi chuẩn 100% theo file 'gửi ánh' và sách giáo khoa Câu 4.pdf (tr. 91–97). Trình bày tách rõ 2 mục lớn (a) Mục tiêu (4 mặt) và (b) Động lực (3 động lực hàng đầu + tổ chức + con người + xây đi đôi chống) sẽ đạt trọn điểm.",
      "essayTip": "Giữ đúng cặp từ khóa mở/kết: Chính trị (chế độ dân chủ) ↔ Kinh tế (sở hữu toàn dân & tập thể) ↔ Văn hóa (dân tộc, khoa học, đại chúng) ↔ Quan hệ xã hội (dân chủ, công bằng, văn minh).",
      "sourceRef": "Phần 4 – Chuẩn Câu 4.pdf (tr. 91–97)",
      "rubric": [
        {
          "label": "Mục tiêu Chính trị & Kinh tế",
          "points": 2.5,
          "groups": [
            [
              "chế độ dân chủ",
              "dân là chủ",
              "nhân dân làm chủ",
              "vì dân"
            ],
            [
              "công nghiệp",
              "nông nghiệp hiện đại",
              "sở hữu toàn dân",
              "sở hữu tập thể",
              "quốc doanh",
              "hợp tác xã"
            ]
          ],
          "minHits": 2,
          "feedback": "Chính trị: chế độ dân chủ ('dân là chủ', 'dân làm chủ', quyền hành ở nơi dân). Kinh tế: công – nông nghiệp hiện đại, sở hữu toàn dân (quốc doanh ưu tiên) & sở hữu tập thể (hợp tác xã)."
        },
        {
          "label": "Mục tiêu Văn hóa & Quan hệ xã hội",
          "points": 2.5,
          "groups": [
            [
              "dân tộc",
              "khoa học",
              "đại chúng",
              "nội dung",
              "hình thức"
            ],
            [
              "công bằng",
              "văn minh",
              "quyền",
              "bình đẳng trước pháp luật",
              "hài hòa"
            ]
          ],
          "minHits": 2,
          "feedback": "Văn hóa: dân tộc, khoa học, đại chúng, 'XHCN về nội dung và dân tộc về hình thức'. Quan hệ xã hội: dân chủ, công bằng, văn minh, đảm bảo quyền công dân và hài hòa lợi ích cá nhân – tập thể."
        },
        {
          "label": "Động lực hàng đầu: Lợi ích, Dân chủ, Đoàn kết toàn dân",
          "points": 2.5,
          "groups": [
            [
              "lợi ích của dân",
              "có lợi cho dân",
              "lợi ích"
            ],
            [
              "dân chủ của dân",
              "của quý báu nhất",
              "dân chủ"
            ],
            [
              "đoàn kết toàn dân",
              "đoàn kết",
              "lực lượng mạnh nhất"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu rõ nội lực dân tộc (nhân dân) giữ vai trò quyết định với 3 động lực hàng đầu gắn bó hữu cơ: lợi ích của dân, dân chủ của dân, sức mạnh đoàn kết toàn dân."
        },
        {
          "label": "Phát huy qua Tổ chức, Con người XHCN & Xây đi đôi chống",
          "points": 2.5,
          "groups": [
            [
              "đảng",
              "người cầm lái",
              "nhà nước",
              "tổ chức chính trị"
            ],
            [
              "con người xã hội chủ nghĩa",
              "1961",
              "mình vì mọi người",
              "chủ nghĩa cá nhân"
            ],
            [
              "xây",
              "chống",
              "lực cản"
            ]
          ],
          "minHits": 2,
          "feedback": "Bổ sung: hoạt động của tổ chức (Đảng – người cầm lái, Nhà nước, tổ chức CT-XH), con người XHCN ('mình vì mọi người, mọi người vì mình') và quan điểm 'xây đi đôi với chống'."
        }
      ]
    },
    {
      "id": 51,
      "sec": 5,
      "type": "fill",
      "q": "Vận dụng sáng tạo học thuyết Mác – Lênin về đảng kiểu mới vào điều kiện Việt Nam, Hồ Chí Minh khẳng định sự ra đời của Đảng Cộng sản Việt Nam là kết quả kết hợp của: chủ nghĩa Mác – Lênin + phong trào công nhân + ________.",
      "answers": [
        "phong trào yêu nước",
        "phong trao yeu nuoc"
      ],
      "hint": "Yếu tố đặc thù xuất phát từ bối cảnh nước thuộc địa có mâu thuẫn dân tộc sâu sắc.",
      "why": "Học thuyết Mác – Lênin nêu quy luật ra đời đảng cộng sản là kết hợp CNXH khoa học + phong trào công nhân. Ở Việt Nam (xã hội thuộc địa nửa phong kiến), đấu tranh giai cấp hòa quyện với đấu tranh dân tộc nên Hồ Chí Minh bổ sung yếu tố thứ ba là PHONG TRÀO YÊU NƯỚC. Sự lãnh đạo của Đảng là một tất yếu, là nguyên tắc vận hành của xã hội Việt Nam từ đầu năm 1930.",
      "essayTip": "Đây là điểm sáng tạo cực lớn của Hồ Chí Minh — khi thi tự luận luôn so sánh công thức Mác – Lênin (2 yếu tố) với công thức Việt Nam (3 yếu tố).",
      "sourceRef": "Phần 5 – Tính tất yếu & vai trò lãnh đạo của ĐCSVN"
    },
    {
      "id": 52,
      "sec": 5,
      "type": "quote",
      "quote": "“Đảng có vững, cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.”",
      "q": "Câu nói này trích từ tác phẩm nào và khẳng định nội dung gì?",
      "opts": [
        "Đường cách mệnh (1927) – Tính tất yếu và vai trò lãnh đạo của Đảng Cộng sản Việt Nam",
        "Bản án chế độ thực dân Pháp (1925) – Chống tham ô, lãng phí",
        "Di chúc (1969) – Đoàn kết quốc tế",
        "Sửa đổi lối làm việc (1947) – Điều 9 và Điều 10"
      ],
      "ans": 0,
      "why": "Trong tác phẩm 'Đường cách mệnh' (năm 1927), Hồ Chí Minh ví Đảng Cộng sản như 'người cầm lái' cho con thuyền cách mạng — đó là quan điểm nhất quán về vai trò lãnh đạo của Đảng trong suốt cả cách mạng dân tộc dân chủ nhân dân lẫn cách mạng xã hội chủ nghĩa.",
      "essayTip": "Mở bài Phần 5 trích ngay câu 'Trước hết phải có đảng cách mệnh... người cầm lái có vững thuyền mới chạy' là chuẩn sách giáo khoa!",
      "sourceRef": "Phần 5 – Tính tất yếu & vai trò lãnh đạo"
    },
    {
      "id": 53,
      "sec": 5,
      "type": "mcq",
      "q": "Câu khẳng định nổi tiếng 'Đảng ta là đạo đức, là văn minh' được Hồ Chí Minh nêu tại sự kiện nào?",
      "opts": [
        "Bài nói tại Lễ kỷ niệm 30 năm Ngày thành lập Đảng (năm 1960)",
        "Hội nghị thành lập Đảng (năm 1930)",
        "Tuyên ngôn Độc lập (năm 1945)",
        "Đại hội XI của Đảng (năm 2011)"
      ],
      "ans": 0,
      "why": "Tại Lễ kỷ niệm 30 năm Ngày thành lập Đảng (1960), Hồ Chí Minh khẳng định 'Đảng ta là đạo đức, là văn minh'. Đạo đức của Đảng thể hiện ở 3 điểm: (1) Mục đích GPDT – GPXH – GPGC – GP con người; (2) Cương lĩnh, đường lối trung thành với lợi ích toàn dân tộc, không có mục đích riêng; (3) Đội ngũ đảng viên thấm nhuần đạo đức cách mạng, suốt đời phấn đấu vì dân vì nước.",
      "essayTip": "Nhớ mốc 1960 (30 năm thành lập Đảng: 1930 + 30 = 1960) rất dễ thuộc!",
      "sourceRef": "Phần 5 – Đảng là đạo đức, là văn minh"
    },
    {
      "id": 54,
      "sec": 5,
      "type": "mcq",
      "q": "Trong 6 nội dung thể hiện 'Đảng văn minh' ('một đảng cách mạng chân chính') theo Câu 5.pdf, nội dung THỨ TƯ khẳng định điều gì?",
      "opts": [
        "Đảng hoạt động trong khuôn khổ Hiến pháp và pháp luật; Đảng không phải là tổ chức đứng trên dân tộc",
        "Đảng được quyền đứng trên pháp luật",
        "Đảng chỉ quan tâm đến lợi ích riêng của đảng viên",
        "Đảng không cần quan hệ quốc tế"
      ],
      "ans": 0,
      "why": "6 nội dung Đảng văn minh gồm: (1) Tiêu biểu lương tâm, trí tuệ, danh dự dân tộc; (2) Ra đời tất yếu, đặt lợi ích tối cao dân tộc làm trọng; (3) Trong sạch vững mạnh, chống tiêu cực; (4) Hoạt động trong khuôn khổ Hiến pháp & pháp luật, không đứng trên dân tộc; (5) Đội ngũ đảng viên tiên phong gương mẫu; (6) Quan hệ quốc tế trong sáng, tôn trọng chủ quyền nước khác.",
      "essayTip": "Thuộc đúng cụm 'lương tâm, trí tuệ và danh dự của dân tộc' (ý 1) và 'hoạt động trong khuôn khổ Hiến pháp và pháp luật' (ý 4).",
      "sourceRef": "Phần 5 – Đảng văn minh (6 nội dung)"
    },
    {
      "id": 55,
      "sec": 5,
      "type": "quote",
      "quote": "“Một dân tộc, một đảng và mỗi con người, ngày hôm qua là vĩ đại, có sức hấp dẫn lớn, không nhất định hôm nay và ngày mai vẫn được mọi người yêu mến và ca ngợi, nếu lòng dạ không trong sáng nữa, nếu sa vào chủ nghĩa cá nhân.”",
      "q": "Hồ Chí Minh đưa ra cảnh báo này để nhấn mạnh điều gì?",
      "opts": [
        "Nếu Đảng không giữ được đạo đức, văn minh mà để thoái hóa, biến chất, sa vào chủ nghĩa cá nhân thì sẽ mất quyền lãnh đạo và tiêu tan thành quả cách mạng",
        "Thành tựu trong quá khứ đảm bảo vĩnh viễn sự ủng hộ của nhân dân",
        "Chủ nghĩa cá nhân không ảnh hưởng đến uy tín của Đảng",
        "Đảng chỉ cần giữ gìn đạo đức lúc mới thành lập"
      ],
      "ans": 0,
      "why": "Đây là lời cảnh tỉnh sâu sắc khép lại mục 'Đảng là đạo đức, là văn minh': uy tín lãnh đạo không phải bất biến mà phải được giữ gìn hằng ngày bằng sự trong sạch, chống chủ nghĩa cá nhân.",
      "essayTip": "Trích câu này làm câu kết cho bài 'Đảng là đạo đức, là văn minh' sẽ rất sâu sắc và gây ấn tượng mạnh.",
      "sourceRef": "Phần 5 – Đảng là đạo đức, là văn minh"
    },
    {
      "id": 56,
      "sec": 5,
      "type": "match",
      "q": "Ghép nhóm 4 nguyên tắc ĐẦU trong 8 nguyên tắc hoạt động của Đảng (chuẩn Câu 5.pdf) với nội dung cốt lõi:",
      "pairs": [
        {
          "left": "1. Nền tảng Mác – Lênin",
          "right": "‘Không có chủ nghĩa cũng như người không có trí khôn, tàu không có bàn chỉ nam’"
        },
        {
          "left": "2. Tập trung dân chủ",
          "right": "Tập trung trên nền tảng dân chủ; gắn với ‘tập thể lãnh đạo, cá nhân phụ trách’"
        },
        {
          "left": "3. Tự phê bình và phê bình",
          "right": "‘Như mỗi ngày phải rửa mặt’; ‘thang thuốc’ tốt nhất; có tình đồng chí"
        },
        {
          "left": "4. Kỷ luật nghiêm minh, tự giác",
          "right": "‘Không có kỷ luật sắt không có Đảng’; tuy đông nhưng tiến đánh như một người"
        }
      ],
      "why": "Đây là 4 nguyên tắc đầu trong đúng 8 gạch đầu dòng ở mục b) Những vấn đề nguyên tắc trong hoạt động của Đảng (giáo trình tr. 121–123).",
      "essayTip": "Lưu ý: Trong sách giáo khoa Câu 5.pdf, 'tập thể lãnh đạo, cá nhân phụ trách' được trình bày ngay dưới nguyên tắc 'Tập trung dân chủ'!",
      "sourceRef": "Phần 5 – 8 nguyên tắc (1–4)"
    },
    {
      "id": 57,
      "sec": 5,
      "type": "match",
      "q": "Ghép nhóm 4 nguyên tắc SAU (5–8) trong 8 nguyên tắc hoạt động của Đảng (chuẩn Câu 5.pdf) với nội dung cốt lõi:",
      "pairs": [
        {
          "left": "5. Thường xuyên tự chỉnh đốn",
          "right": "Không để làm quan phát tài; Điều 9 & 10 trong ‘Sửa đổi lối làm việc’"
        },
        {
          "left": "6. Đoàn kết, thống nhất trong Đảng",
          "right": "Giữ gìn như ‘con ngươi của mắt mình’ (Di chúc)"
        },
        {
          "left": "7. Liên hệ mật thiết với nhân dân",
          "right": "‘Đảng không phải trên trời sa xuống’; coi trọng chữ TÍN; không theo đuôi quần chúng"
        },
        {
          "left": "8. Đoàn kết quốc tế",
          "right": "Quan hệ quốc tế trong sáng; CMVN là bộ phận khăng khít của CM thế giới"
        }
      ],
      "why": "Nhớ đủ cả 2 nhóm (1–4 và 5–8) giúp bạn liệt kê chính xác trọn vẹn 8 nguyên tắc theo chuẩn giáo trình và file 'gửi ánh'.",
      "essayTip": "Mẹo nhớ 8 nguyên tắc: 'Mác – Tập – Tự (phê bình) – Kỷ – Chỉnh – Đoàn (kết Đảng) – Dân – Quốc (tế)'.",
      "sourceRef": "Phần 5 – 8 nguyên tắc (5–8)"
    },
    {
      "id": 58,
      "sec": 5,
      "type": "quote",
      "quote": "“Đảng muốn vững thì phải có chủ nghĩa làm cốt, trong đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy. Đảng mà không có chủ nghĩa cũng như người không có trí khôn, tàu không có bàn chỉ nam.”",
      "q": "Trích dẫn trên thuộc nguyên tắc nào trong 8 nguyên tắc hoạt động của Đảng?",
      "opts": [
        "Nguyên tắc 1: Đảng lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng và kim chỉ nam cho hành động",
        "Nguyên tắc 4: Kỷ luật nghiêm minh, tự giác",
        "Nguyên tắc 7: Liên hệ mật thiết với nhân dân",
        "Nguyên tắc 8: Đoàn kết quốc tế"
      ],
      "ans": 0,
      "why": "Trích từ tác phẩm 'Đường cách mệnh', câu nói ví chủ nghĩa lý luận như 'trí khôn' của con người và 'bàn chỉ nam' (la bàn) của con tàu. Người nhấn mạnh phải trung thành với chủ nghĩa Mác – Lênin nhưng phải vận dụng sáng tạo phù hợp hoàn cảnh từng lúc từng nơi, không giáo điều.",
      "essayTip": "Nếu nhớ được cả hình ảnh 'người không có trí khôn, tàu không có bàn chỉ nam' thì đoạn nguyên tắc 1 sẽ cực sáng.",
      "sourceRef": "Phần 5 – Nguyên tắc 1"
    },
    {
      "id": 59,
      "sec": 5,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo nguyên tắc 'Tập thể lãnh đạo, cá nhân phụ trách' (trình bày dưới nguyên tắc Tập trung dân chủ), Hồ Chí Minh lưu ý tránh hai bệnh là: độc đoán chuyên quyền coi thường tập thể VÀ dựa dẫm tập thể, không dám quyết đoán.",
      "ans": true,
      "why": "ĐÚNG. Giáo trình tr. 122 nêu rõ: có lúc Hồ Chí Minh coi 'tập thể lãnh đạo là dân chủ, cá nhân phụ trách là tập trung'. Hai vế phải luôn đi đôi với nhau để tránh cả bệnh độc đoán, chuyên quyền lẫn bệnh dựa dẫm tập thể, không dám quyết đoán, không chịu trách nhiệm.",
      "essayTip": "Cặp song song: tập thể lãnh đạo = dân chủ; cá nhân phụ trách = tập trung.",
      "sourceRef": "Phần 5 – Nguyên tắc 2 (Tập trung dân chủ)"
    },
    {
      "id": 60,
      "sec": 5,
      "type": "mcq",
      "q": "Trong tác phẩm 'Sửa đổi lối làm việc', hai điều nào được giáo trình Câu 5.pdf dẫn để minh họa cho nguyên tắc thứ 5 ('Đảng phải thường xuyên tự chỉnh đốn')?",
      "opts": [
        "Điều 9 (chọn lựa người trung thành, hăng hái thành nhóm trung kiên lãnh đạo) và Điều 10 (luôn tẩy bỏ phần tử hủ hóa ra ngoài)",
        "Điều 1 và Điều 2 về tài chính",
        "Điều 5 và Điều 6 về ngoại giao",
        "Điều 12 về quân sự"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh coi quyền lực của Đảng do nhân dân giao phó, Đảng không phải tổ chức để làm quan phát tài. Ngay sau khi kháng chiến chống Mỹ thắng lợi, Người dặn 'việc cần phải làm trước tiên là chỉnh đốn lại Đảng', kết hợp chọn người trung kiên (Điều 9) và tẩy bỏ phần tử hủ hóa (Điều 10) để Đảng luôn lớn mạnh cả số lượng và chất lượng.",
      "essayTip": "Chi tiết Điều 9 & Điều 10 trong 'Sửa đổi lối làm việc' rất đắt giá để phân tích nguyên tắc 5!",
      "sourceRef": "Phần 5 – Nguyên tắc 5 (Thường xuyên tự chỉnh đốn)"
    },
    {
      "id": 61,
      "sec": 5,
      "type": "quote",
      "quote": "“Đảng không phải làm quan, sai khiến quần chúng mà phải làm đầy tớ cho quần chúng và phải làm cho ra trò, nếu không quần chúng sẽ đá đít.”",
      "q": "Câu nói thẳng thắn này (Hội nghị TW chuẩn bị Đại hội II, ngày 10/5/1950) thể hiện nguyên tắc nào trong hoạt động của Đảng?",
      "opts": [
        "Đảng phải liên hệ mật thiết với nhân dân",
        "Đoàn kết quốc tế",
        "Đảng lấy Mác – Lênin làm nền tảng",
        "Kỷ luật nghiêm minh, tự giác"
      ],
      "ans": 0,
      "why": "Trong nguyên tắc thứ 7 ('Đảng phải liên hệ mật thiết với nhân dân'), Hồ Chí Minh phê phán thói 'vác mặt quan cách mạng', 'ăn cỗ đi trước, lội nước đi sau'; nhấn mạnh 'tiếng dân chính là truyền lại ý trời', 'cách xa dân chúng cũng như đứng lơ lửng giữa trời, nhất định thất bại', phải coi trọng chữ TÍN và 'học hỏi quần chúng nhưng không theo đuôi quần chúng'.",
      "essayTip": "Nhớ vế cân bằng cuối: 'học hỏi quần chúng nhưng không theo đuôi quần chúng, phải chú ý nâng cao dân chúng'.",
      "sourceRef": "Phần 5 – Nguyên tắc 7 (Liên hệ mật thiết với nhân dân)"
    },
    {
      "id": 62,
      "sec": 5,
      "type": "mcq",
      "q": "Trong phần Xây dựng đội ngũ cán bộ, đảng viên (Câu 5.pdf, tr. 127–128), Hồ Chí Minh nêu bao nhiêu yêu cầu chủ yếu đối với cán bộ, đảng viên?",
      "opts": [
        "7 yêu cầu chủ yếu (trung thành với Đảng; thực hiện Cương lĩnh/nguyên tắc; tu dưỡng đạo đức; học tập nâng trình độ; liên hệ mật thiết nhân dân; chịu trách nhiệm năng động sáng tạo; phòng chống tiêu cực)",
        "Chỉ 2 yêu cầu là học tập và đóng đảng phí",
        "Chỉ yêu cầu sức khỏe tốt",
        "Chỉ yêu cầu không phạm pháp"
      ],
      "ans": 0,
      "why": "Để xây dựng đội ngũ vừa có đức vừa có tài, vừa 'hồng' vừa 'chuyên', giáo trình nêu 7 yêu cầu chủ yếu. Đặc biệt lưu ý yêu cầu 5 ('đảng viên đi trước, làng nước theo sau'), yêu cầu 6 ('thắng không kiêu, bại không nản'), và yêu cầu 7 (chống tham ô, lãng phí, quan liêu — 'giặc nội xâm', 'địch bên trong đáng sợ hơn vì nó phá hoại từ trong phá ra').",
      "essayTip": "Trích thêm bài báo 'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân' (báo Nhân dân số 5409, ngày 3/2/1969).",
      "sourceRef": "Phần 5 – Xây dựng đội ngũ cán bộ, đảng viên"
    },
    {
      "id": 63,
      "sec": 5,
      "type": "fill",
      "q": "Trong công tác cán bộ (Câu 5.pdf, tr. 130–131), Hồ Chí Minh coi cán bộ là gốc của mọi công việc: 'muôn việc thành công hoặc thất bại, đều do cán bộ ________ hoặc ________'.",
      "answers": [
        "tốt - kém",
        "tốt, kém",
        "tot - kem",
        "tot, kem",
        "tốt hay kém"
      ],
      "hint": "Cặp tính từ đối lập ngắn gọn chỉ chất lượng cán bộ.",
      "why": "Cán bộ là cầu nối đem chính sách giải thích cho dân hiểu rõ và thi hành, đồng thời báo cáo tình hình dân chúng cho Đảng, Chính phủ. Công tác cán bộ gồm nhiều yêu cầu cụ thể: hiểu & đánh giá đúng; huấn luyện thiết thực; đề bạt, sắp xếp đúng; kết hợp cán bộ trên phái đến với địa phương; chống địa phương cục bộ; kết hợp cán bộ trẻ với cũ; phòng chống tiêu cực; thường xuyên kiểm tra, giúp đỡ.",
      "essayTip": "Câu này kết nối cực chặt với Phần 5 mục c) và là câu chốt tuyệt vời khi bàn về chất lượng bộ máy hiện nay.",
      "sourceRef": "Phần 5 – Công tác cán bộ"
    },
    {
      "id": 64,
      "sec": 5,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 5] Phân tích Tư tưởng Hồ Chí Minh về những vấn đề nguyên tắc trong hoạt động của Đảng Cộng sản Việt Nam (8 nguyên tắc) và xây dựng đội ngũ cán bộ, đảng viên.",
      "outline": [
        "1. Tám nguyên tắc hoạt động của Đảng (chuẩn Câu 5.pdf): (1) Lấy chủ nghĩa Mác – Lênin làm nền tảng tư tưởng và kim chỉ nam (không giáo điều); (2) Tập trung dân chủ (gắn với 'tập thể lãnh đạo, cá nhân phụ trách' — tránh độc đoán và tránh dựa dẫm); (3) Tự phê bình và phê bình ('như mỗi ngày phải rửa mặt', 'thang thuốc', có tình đồng chí); (4) Kỷ luật nghiêm minh, tự giác ('không có kỷ luật sắt không có Đảng'); (5) Đảng phải thường xuyên tự chỉnh đốn (Điều 9 & 10 Sửa đổi lối làm việc); (6) Đoàn kết, thống nhất trong Đảng ('như giữ gìn con ngươi của mắt mình'); (7) Đảng phải liên hệ mật thiết với nhân dân ('đầy tớ làm cho ra trò', chữ TÍN, không theo đuôi quần chúng); (8) Đoàn kết quốc tế (trong sáng, CMVN gắn bó CM thế giới).",
        "2. Xây dựng đội ngũ cán bộ, đảng viên (vừa 'hồng' vừa 'chuyên'): 7 yêu cầu chủ yếu (tuyệt đối trung thành; nghiêm chỉnh thực hiện Cương lĩnh & nguyên tắc; tu dưỡng đạo đức; học tập nâng trình độ; liên hệ mật thiết nhân dân — 'đảng viên đi trước, làng nước theo sau'; chịu trách nhiệm năng động sáng tạo — 'thắng không kiêu, bại không nản'; phòng chống tiêu cực — 'giặc nội xâm').",
        "3. Thái độ xử lý khuyết điểm ('công bình, chính trực', vừa lý vừa tình, nghiêm khắc và độ lượng) & công tác cán bộ ('muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém')."
      ],
      "why": "Đã cập nhật 100% chuẩn theo giáo trình Câu 5.pdf (tr. 121–131) và file 'gửi ánh' (8 nguyên tắc đầy đủ + 7 yêu cầu cán bộ đảng viên).",
      "essayTip": "Nếu đề thi chỉ hỏi 1 gạch đầu dòng (vd: 'Đảng là đạo đức, là văn minh' hoặc '8 nguyên tắc'), hãy triển khai sâu các trích dẫn kinh điển gắn với đúng mục đó.",
      "sourceRef": "Phần 5 – Chuẩn Câu 5.pdf (tr. 115–131)",
      "rubric": [
        {
          "label": "Nguyên tắc 1–2: Mác – Lênin & Tập trung dân chủ (tập thể/cá nhân)",
          "points": 2.0,
          "groups": [
            [
              "mác",
              "lênin",
              "bàn chỉ nam",
              "kim chỉ nam"
            ],
            [
              "tập trung dân chủ",
              "tập thể lãnh đạo",
              "cá nhân phụ trách",
              "độc đoán",
              "dựa dẫm"
            ]
          ],
          "minHits": 2,
          "feedback": "Nguyên tắc 1: nền tảng Mác – Lênin (sáng tạo, không giáo điều). Nguyên tắc 2: Tập trung dân chủ gắn với 'tập thể lãnh đạo, cá nhân phụ trách'."
        },
        {
          "label": "Nguyên tắc 3–4: Tự phê bình/phê bình & Kỷ luật nghiêm minh, tự giác",
          "points": 2.0,
          "groups": [
            [
              "tự phê bình",
              "phê bình",
              "rửa mặt",
              "hoa mùa xuân",
              "thang thuốc"
            ],
            [
              "kỷ luật",
              "nghiêm minh",
              "tự giác",
              "kỷ luật sắt"
            ]
          ],
          "minHits": 2,
          "feedback": "Nguyên tắc 3: Tự phê bình và phê bình ('như mỗi ngày phải rửa mặt'). Nguyên tắc 4: Kỷ luật nghiêm minh, tự giác ('không có kỷ luật sắt không có Đảng')."
        },
        {
          "label": "Nguyên tắc 5–6: Thường xuyên tự chỉnh đốn & Đoàn kết thống nhất",
          "points": 2.0,
          "groups": [
            [
              "tự chỉnh đốn",
              "chỉnh đốn",
              "sửa đổi lối làm việc",
              "điều 9",
              "điều 10"
            ],
            [
              "đoàn kết",
              "thống nhất",
              "con ngươi của mắt mình"
            ]
          ],
          "minHits": 2,
          "feedback": "Nguyên tắc 5: Thường xuyên tự chỉnh đốn (Điều 9 & 10 Sửa đổi lối làm việc). Nguyên tắc 6: Đoàn kết, thống nhất trong Đảng ('như giữ gìn con ngươi của mắt mình')."
        },
        {
          "label": "Nguyên tắc 7–8: Liên hệ mật thiết nhân dân & Đoàn kết quốc tế",
          "points": 2.0,
          "groups": [
            [
              "liên hệ mật thiết",
              "nhân dân",
              "đầy tớ",
              "chữ tín",
              "theo đuôi"
            ],
            [
              "đoàn kết quốc tế",
              "quốc tế trong sáng",
              "cách mạng thế giới"
            ]
          ],
          "minHits": 2,
          "feedback": "Nguyên tắc 7: Liên hệ mật thiết với nhân dân ('đầy tớ làm cho ra trò', chữ TÍN). Nguyên tắc 8: Đoàn kết quốc tế trong sáng."
        },
        {
          "label": "Xây dựng đội ngũ cán bộ, đảng viên & Công tác cán bộ",
          "points": 2.0,
          "groups": [
            [
              "trung thành",
              "hồng",
              "chuyên",
              "đi trước",
              "thắng không kiêu",
              "giặc nội xâm",
              "tiêu cực"
            ],
            [
              "gốc của mọi công việc",
              "tốt hoặc kém",
              "công bình",
              "chính trực"
            ]
          ],
          "minHits": 1,
          "feedback": "Nêu các yêu cầu đối với cán bộ, đảng viên (7 yêu cầu, vừa 'hồng' vừa 'chuyên', 'giặc nội xâm') và công tác cán bộ ('muôn việc thành công hoặc thất bại đều do cán bộ tốt hoặc kém')."
        }
      ]
    },
    {
      "id": 65,
      "sec": 6,
      "type": "mcq",
      "q": "Theo Tư tưởng Hồ Chí Minh, bản chất giai cấp của Nhà nước Việt Nam mới là gì?",
      "opts": [
        "Nhà nước toàn dân phi giai cấp",
        "Nhà nước mang bản chất giai cấp công nhân, nhưng thống nhất với tính nhân dân và tính dân tộc",
        "Nhà nước của giai cấp địa chủ phong kiến",
        "Nhà nước tư sản pháp quyền phương Tây"
      ],
      "ans": 1,
      "why": "Đề cương nhấn mạnh: tuyệt nhiên không phải 'Nhà nước toàn dân' phi giai cấp, mà mang bản chất giai cấp công nhân (thể hiện ở 3 mặt: Đảng giữ vai trò cầm quyền; định hướng xã hội chủ nghĩa; nguyên tắc tổ chức tập trung dân chủ). Đồng thời bản chất giai cấp công nhân thống nhất với tính nhân dân và tính dân tộc (ra đời từ đấu tranh của cả dân tộc; lấy quyền lợi nhân dân làm nền tảng; tổ chức kháng chiến và xây dựng đất nước).",
      "essayTip": "Nêu đủ 3 biểu hiện của bản chất giai cấp công nhân + 3 biểu hiện của sự thống nhất với tính nhân dân và dân tộc!",
      "sourceRef": "Phần 6 – Bản chất giai cấp của nhà nước"
    },
    {
      "id": 66,
      "sec": 6,
      "type": "mcq",
      "q": "Trong bộ ba 'Nhà nước của nhân dân – do nhân dân – vì nhân dân', cụm từ nào xác định vị thế 'dân là chủ', tất cả quyền lực đều thuộc về nhân dân?",
      "opts": [
        "Nhà nước của nhân dân",
        "Nhà nước do nhân dân",
        "Nhà nước vì nhân dân",
        "Cả ba đều giống hệt nhau, không có sắc thái riêng"
      ],
      "ans": 0,
      "why": "Phân biệt chuẩn xác theo đề cương: (1) 'Của nhân dân' = xác định VỊ THẾ quyền lực ('dân là chủ', quyền lực nhà nước là 'thừa ủy quyền' của dân); (2) 'Do nhân dân' = nhấn mạnh quyền lợi và NGHĨA VỤ của người làm chủ ('dân làm chủ', do dân lập nên, tuân pháp luật, đóng thuế, bảo vệ Tổ quốc); (3) 'Vì nhân dân' = MỤC ĐÍCH phục vụ lợi ích, nguyện vọng của nhân dân, không đặc quyền đặc lợi.",
      "essayTip": "Phân biệt 'dân là chủ' (vị thế – Của dân) ↔ 'dân làm chủ' (quyền lợi & nghĩa vụ – Do dân) là điểm ăn điểm cực mạnh!",
      "sourceRef": "Phần 6 – Nhà nước của, do, vì nhân dân"
    },
    {
      "id": 67,
      "sec": 6,
      "type": "fill",
      "q": "Trong hình thức dân chủ gián tiếp (dân chủ đại diện) ở Nhà nước của nhân dân, Hồ Chí Minh xác định quyền lực nhà nước là '________' của nhân dân.",
      "answers": [
        "thừa ủy quyền",
        "thua uy quyen"
      ],
      "hint": "Cụm 3 chữ chỉ việc được nhân dân giao phó quyền lực để thay mặt dân thực thi.",
      "why": "Vì quyền lực là 'thừa ủy quyền' của nhân dân nên nhân dân có toàn quyền kiểm soát, phê bình nhà nước, có quyền bãi miễn những đại biểu họ đã bầu ra nếu đại biểu không xứng đáng, và thậm chí có quyền giải tán những thiết chế quyền lực mà họ lập nên.",
      "essayTip": "Nhớ ghép cặp: Quyền lực là 'thừa ủy quyền' → Luật pháp dân chủ là 'công cụ quyền lực của nhân dân'.",
      "sourceRef": "Phần 6 – Nhà nước của nhân dân"
    },
    {
      "id": 68,
      "sec": 6,
      "type": "mcq",
      "q": "Theo Hồ Chí Minh, để thực thi đúng vai trò 'vừa là đầy tớ, vừa là người lãnh đạo nhân dân' trong Nhà nước vì nhân dân, người cán bộ cần có phẩm chất nào?",
      "opts": [
        "Là đầy tớ thì phải trung thành, tận tụy, cần kiệm liêm chính, chí công vô tư, lo trước thiên hạ vui sau thiên hạ; là người lãnh đạo thì phải có trí tuệ hơn người, minh mẫn, sáng suốt, nhìn xa trông rộng, gần gũi nhân dân, trọng dụng hiền tài",
        "Là người lãnh đạo thì được quyền quát mắng, ra lệnh oai cho dân",
        "Là đầy tớ thì chỉ cần làm theo ý mình không cần hỏi dân",
        "Chỉ cần tài giỏi, không cần đạo đức"
      ],
      "ans": 0,
      "why": "Đề cương giải thích sâu sắc cả hai mặt: làm 'đầy tớ' (không phải tôi tớ luồn cúi mà là phục vụ hết lòng) cần Đức (trung thành, tận tụy, liêm chính, chí công vô tư); làm 'người lãnh đạo' (hướng dẫn, tổ chức dân) cần Tài và Đức (trí tuệ hơn người, minh mẫn, sáng suốt, trọng dụng hiền tài) — tóm lại là 'vừa hiền lại vừa minh'.",
      "essayTip": "Cụm từ vàng: 'làm người thay mặt nhân dân phải gồm đủ cả đức và tài, phải vừa hiền lại vừa minh'.",
      "sourceRef": "Phần 6 – Nhà nước vì nhân dân"
    },
    {
      "id": 69,
      "sec": 6,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo Hồ Chí Minh, trong 'Nhà nước do nhân dân', nhân dân chỉ có quyền lợi hưởng thụ mà không có nghĩa vụ đóng thuế hay tuân theo pháp luật.",
      "ans": false,
      "why": "SAI. Đề cương nêu rõ 'dân làm chủ' gắn liền cả quyền lợi VÀ nghĩa vụ: phải tuân theo pháp luật của Nhà nước, tuân theo kỷ luật lao động, giữ gìn trật tự chung, đóng góp (nộp thuế) đúng kỳ đúng số để xây dựng lợi ích chung, hăng hái tham gia công việc chung và bảo vệ tài sản công cộng, bảo vệ Tổ quốc.",
      "essayTip": "Ghi rõ trách nhiệm hai chiều: Dân (tuân thủ, đóng góp, tự nâng năng lực) ↔ Nhà nước (tạo mọi điều kiện để dân thực thi quyền làm chủ).",
      "sourceRef": "Phần 6 – Nhà nước do nhân dân"
    },
    {
      "id": 70,
      "sec": 6,
      "type": "quote",
      "quote": "“Tham ô, lãng phí và bệnh quan liêu, dù cố ý hay không, cũng là bạn đồng minh của thực dân và phong kiến... Tội lỗi ấy cũng nặng như tội lỗi Việt gian, mật thám.”",
      "q": "Hồ Chí Minh gọi bộ ba 'tham ô, lãng phí, quan liêu' bằng hình ảnh nào trong phần Phòng, chống tiêu cực trong Nhà nước?",
      "opts": [
        "‘Giặc nội xâm’, ‘giặc ở trong lòng’",
        "‘Con đỉa hai vòi’",
        "‘Cái dây chuyền’",
        "‘Dĩ bất biến’"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh coi tham ô, lãng phí, quan liêu là 'giặc nội xâm', 'giặc ở trong lòng' — thứ giặc nguy hiểm hơn giặc ngoại xâm vì nó phá hoại từ bên trong lòng bộ máy, làm mất uy tín của Đảng và Nhà nước. Đặc biệt Người chỉ rõ bệnh quan liêu là 'bệnh gốc sinh ra các bệnh tham ô, lãng phí'.",
      "essayTip": "Nhớ mối quan hệ nhân quả: muốn trừ sạch tham ô, lãng phí thì trước hết phải tẩy sạch bệnh quan liêu!",
      "sourceRef": "Phần 6 – Phòng, chống tiêu cực trong Nhà nước"
    },
    {
      "id": 71,
      "sec": 6,
      "type": "mcq",
      "q": "Theo Hồ Chí Minh, căn bệnh nào là 'bệnh mẹ', là nguyên nhân chủ quan sâu xa đẻ ra các tiêu cực như đặc quyền đặc lợi, tham ô, lãng phí, tư túng, chia rẽ, kiêu ngạo trong bộ máy nhà nước?",
      "opts": [
        "Chủ nghĩa cá nhân",
        "Tinh thần tự lực cánh sinh",
        "Chủ nghĩa yêu nước",
        "Tư duy sáng tạo"
      ],
      "ans": 0,
      "why": "Đề cương viết rõ: 'nguyên nhân chủ quan, bắt nguồn từ căn bệnh mẹ là chủ nghĩa cá nhân, từ sự thiếu tu dưỡng, rèn luyện của bản thân cán bộ.' Bên cạnh đó có các nguyên nhân khách quan (công tác cán bộ chưa tốt, phối hợp Đảng – Nhà nước chưa khoa học, tàn dư thực dân phong kiến, âm mưu phá hoại của địch...).",
      "essayTip": "Khi viết câu 'phòng chống tiêu cực', phải chia rõ: (1) Các biểu hiện tiêu cực; (2) Nguyên nhân chủ quan & khách quan; (3) 5 giải pháp khắc phục.",
      "sourceRef": "Phần 6 – Nguyên nhân tiêu cực trong Nhà nước"
    },
    {
      "id": 72,
      "sec": 6,
      "type": "mcq",
      "q": "Theo Hồ Chí Minh, hình thức kiểm soát quyền lực nhà nước nào gồm cả vai trò của Đảng, cơ chế phân công trong bộ máy và đặc biệt là sự kiểm soát của ai?",
      "opts": [
        "Kiểm soát của nhân dân",
        "Kiểm soát của các thế lực ngoại bang",
        "Chỉ tự kiểm soát nội bộ mà không cho dân biết",
        "Không cần kiểm soát quyền lực"
      ],
      "ans": 0,
      "why": "Vì nhân dân là chủ thể tối cao của quyền lực nhà nước, nên nhân dân có quyền kiểm soát quyền lực Nhà nước. Hồ Chí Minh nhấn mạnh: 'Phải tổ chức sự kiểm soát, mà muốn kiểm soát đúng thì cũng phải có quần chúng giúp mới được.'",
      "essayTip": "Trả lời đủ 3 hình thức kiểm soát: (1) Đảng Cộng sản; (2) Cơ chế tổ chức, phân công giữa các cơ quan nhà nước; (3) Nhân dân.",
      "sourceRef": "Phần 6 – Kiểm soát quyền lực nhà nước"
    },
    {
      "id": 73,
      "sec": 6,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo Hồ Chí Minh, bệnh 'tư túng' là việc chỉ lo cho con cháu, họ hàng, kéo bè kéo cánh dù bất tài, còn người có tài đức không vừa lòng thì đẩy ra ngoài.",
      "ans": true,
      "why": "ĐÚNG. Đề cương miêu tả nguyên văn: Hồ Chí Minh kịch liệt lên án tệ kéo bè, kéo cánh, tệ nạn bà con bạn hữu mình không tài năng gì cũng kéo vào chức này chức nọ; người có tài đức không vừa lòng thì đẩy ra ngoài. Điều đó gây mất đoàn kết, cậy thế, kiêu ngạo, làm mất uy tín Chính phủ.",
      "essayTip": "Kể tên đủ 4 nhóm tiêu cực trong đề cương: (1) Đặc quyền, đặc lợi; (2) Tham ô, lãng phí, quan liêu; (3) Tư túng, chia rẽ, kiêu ngạo.",
      "sourceRef": "Phần 6 – Phòng, chống tiêu cực trong Nhà nước"
    },
    {
      "id": 74,
      "sec": 6,
      "type": "fill",
      "q": "Trong 5 giải pháp phòng, chống tiêu cực trong Nhà nước, giải pháp đầu tiên (được đánh giá là căn bản và có ý nghĩa lâu dài) là: 'nâng cao trình độ ________ trong xã hội, thực hành ________ rộng rãi, phát huy quyền làm chủ của nhân dân'.",
      "answers": [
        "dân chủ",
        "dan chu"
      ],
      "hint": "Cả hai chỗ trống cùng là một từ gồm 2 tiếng, nghĩa là quyền lực thuộc về nhân dân.",
      "why": "Thực hành dân chủ rộng rãi là giải pháp căn bản, lâu dài để chống tiêu cực vì khi nhân dân thực sự có quyền làm chủ, biết giám sát, phê bình thì cán bộ khó có thể lạm quyền, tham ô hay quan liêu.",
      "essayTip": "5 giải pháp: (1) Nâng cao dân chủ; (2) Pháp luật – kỷ luật nghiêm minh; (3) Giáo dục, cảm hóa làm chủ yếu; (4) Cán bộ đi trước làm gương; (5) Huy động sức mạnh chủ nghĩa yêu nước.",
      "sourceRef": "Phần 6 – 5 giải pháp phòng, chống tiêu cực"
    },
    {
      "id": 75,
      "sec": 6,
      "type": "match",
      "q": "Ghép 3 yếu tố của Nhà nước dân chủ Hồ Chí Minh với ý nghĩa ngắn gọn nhất:",
      "pairs": [
        {
          "left": "Nhà nước của nhân dân",
          "right": "Dân là chủ; quyền lực là 'thừa ủy quyền' của dân"
        },
        {
          "left": "Nhà nước do nhân dân",
          "right": "Dân lập nên; 'dân làm chủ' (quyền lợi đi kèm nghĩa vụ)"
        },
        {
          "left": "Nhà nước vì nhân dân",
          "right": "Phục vụ lợi ích, nguyện vọng của dân; cán bộ 'vừa hiền lại vừa minh'"
        }
      ],
      "why": "3 thành tố này tạo thành một chỉnh thể thống nhất khẳng định bản chất dân chủ thực chất của Nhà nước Việt Nam kiểu mới.",
      "essayTip": "Luôn mở bài Phần 6 bằng việc phân tích bản chất giai cấp công nhân thống nhất với tính nhân dân – dân tộc, rồi mới đi vào 3 ý Của – Do – Vì.",
      "sourceRef": "Phần 6 – Nhà nước dân chủ"
    },
    {
      "id": 76,
      "sec": 6,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 6] Phân tích Tư tưởng Hồ Chí Minh về Nhà nước của nhân dân, do nhân dân, vì nhân dân.",
      "outline": [
        "1. Khái quát bản chất giai cấp của Nhà nước VN: mang bản chất giai cấp công nhân (3 biểu hiện) thống nhất với tính nhân dân và tính dân tộc (3 biểu hiện).",
        "2. Nhà nước CỦA nhân dân: mọi quyền lực thuộc về nhân dân ('dân là chủ'); thực thi qua dân chủ trực tiếp và gián tiếp; quyền lực nhà nước là 'thừa ủy quyền' của dân; dân có quyền kiểm soát, phê bình, bãi miễn đại biểu, giải tán thiết chế; luật pháp dân chủ là công cụ quyền lực của dân.",
        "3. Nhà nước DO nhân dân: do dân lập nên sau thắng lợi CM; nhấn mạnh 'dân làm chủ' (quyền lợi gắn với nghĩa vụ: tuân pháp luật, đóng thuế, giữ trật tự, bảo vệ Tổ quốc); Nhà nước tạo điều kiện, giáo dục dân thực thi quyền làm chủ.",
        "4. Nhà nước VÌ nhân dân: phục vụ lợi ích, nguyện vọng nhân dân, không đặc quyền đặc lợi; cán bộ vừa là 'đầy tớ' (trung thành, tận tụy, cần kiệm liêm chính) vừa là 'người lãnh đạo' (trí tuệ, sáng suốt, trọng hiền tài) — 'vừa hiền lại vừa minh'.",
        "5. Liên hệ: Để giữ vững Nhà nước của, do, vì dân cần kiểm soát quyền lực và phòng chống tiêu cực (tham ô, lãng phí, quan liêu — 'giặc nội xâm')."
      ],
      "why": "Đề bài Phần 6 trong file 'gửi ánh' thường hỏi trọn gói cả 3 vế Của – Do – Vì kèm ý bản chất Nhà nước dân chủ.",
      "essayTip": "Đừng viết gộp chung 3 ý Của – Do – Vì; hãy tách riêng 3 mục nhỏ và nhấn rõ từ khóa phân biệt từng mục.",
      "sourceRef": "Phần 6 – Toàn bộ Câu 6 đề cương",
      "rubric": [
        {
          "label": "Bản chất giai cấp công nhân & thống nhất tính nhân dân, dân tộc",
          "points": 2.0,
          "groups": [
            [
              "giai cấp công nhân",
              "bản chất giai cấp"
            ],
            [
              "nhân dân",
              "dân tộc",
              "thống nhất"
            ]
          ],
          "minHits": 2,
          "feedback": "Mở bài cần khẳng định: mang bản chất giai cấp công nhân (3 biểu hiện) thống nhất với tính nhân dân và tính dân tộc — không phải nhà nước phi giai cấp."
        },
        {
          "label": "Nhà nước CỦA nhân dân",
          "points": 2.25,
          "groups": [
            [
              "của nhân dân",
              "của dân"
            ],
            [
              "dân là chủ",
              "thừa ủy quyền",
              "bãi miễn",
              "kiểm soát",
              "công cụ quyền lực"
            ]
          ],
          "minHits": 2,
          "feedback": "Của nhân dân: xác định 'dân là chủ', quyền lực là 'thừa ủy quyền' của dân; dân có quyền kiểm soát, phê bình, bãi miễn đại biểu; pháp luật là công cụ của dân."
        },
        {
          "label": "Nhà nước DO nhân dân",
          "points": 2.25,
          "groups": [
            [
              "do nhân dân",
              "do dân"
            ],
            [
              "dân làm chủ",
              "nghĩa vụ",
              "đóng thuế",
              "tuân theo pháp luật",
              "tạo điều kiện"
            ]
          ],
          "minHits": 2,
          "feedback": "Do nhân dân: nhấn mạnh 'dân làm chủ' (quyền lợi gắn nghĩa vụ: tuân pháp luật, đóng thuế, bảo vệ Tổ quốc) và Nhà nước phải tạo điều kiện, giáo dục dân."
        },
        {
          "label": "Nhà nước VÌ nhân dân",
          "points": 2.25,
          "groups": [
            [
              "vì nhân dân",
              "vì dân"
            ],
            [
              "đầy tớ",
              "lãnh đạo",
              "vừa hiền lại vừa minh",
              "đặc quyền",
              "phục vụ"
            ]
          ],
          "minHits": 2,
          "feedback": "Vì nhân dân: phục vụ lợi ích nguyện vọng của dân, không đặc quyền đặc lợi; cán bộ vừa là 'đầy tớ' trung thành vừa là 'người lãnh đạo' sáng suốt ('vừa hiền lại vừa minh')."
        },
        {
          "label": "Liên hệ kiểm soát quyền lực & chống tiêu cực",
          "points": 1.25,
          "groups": [
            [
              "kiểm soát quyền lực",
              "tiêu cực",
              "tham ô",
              "lãng phí",
              "quan liêu",
              "giặc nội xâm"
            ]
          ],
          "minHits": 1,
          "feedback": "Liên hệ cuối bài: muốn giữ bản chất Của – Do – Vì dân cần kiểm soát quyền lực và phòng chống tham ô, lãng phí, quan liêu ('giặc nội xâm')."
        }
      ]
    },
    {
      "id": 77,
      "sec": 7,
      "type": "quote",
      "quote": "“Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công.”",
      "q": "Câu kết nổi tiếng này tổng kết luận điểm nào trong Tư tưởng Hồ Chí Minh về đại đoàn kết toàn dân tộc?",
      "opts": [
        "Đại đoàn kết toàn dân tộc là vấn đề có ý nghĩa chiến lược, quyết định thành công của cách mạng",
        "Đại đoàn kết chỉ là sách lược tạm thời khi gặp khó khăn",
        "Đại đoàn kết chỉ áp dụng trong thời chiến, không cần trong thời bình",
        "Chỉ cần đoàn kết trong một giai cấp duy nhất"
      ],
      "ans": 0,
      "why": "Trong Tư tưởng Hồ Chí Minh, đại đoàn kết toàn dân tộc KHÔNG phải sách lược hay thủ đoạn chính trị nhất thời, mà là 'chiến lược lâu dài, nhất quán' mang tính sống còn của cả cách mạng dân tộc dân chủ nhân dân lẫn cách mạng xã hội chủ nghĩa.",
      "essayTip": "Câu tương phản ăn điểm: 'không phải sách lược/thủ đoạn nhất thời → là chiến lược lâu dài, nhất quán'.",
      "sourceRef": "Phần 7 – Vai trò của Đại đoàn kết toàn dân tộc"
    },
    {
      "id": 78,
      "sec": 7,
      "type": "mcq",
      "q": "Theo Hồ Chí Minh, chủ thể của khối đại đoàn kết toàn dân tộc là ai?",
      "opts": [
        "Toàn thể nhân dân (mọi người Việt Nam yêu nước không phân biệt giai tầng, dân tộc, tôn giáo, đảng phái, lứa tuổi, giới tính, trong nước hay ngoài nước)",
        "Chỉ riêng giai cấp công nhân",
        "Chỉ riêng cán bộ, đảng viên",
        "Chỉ riêng nông dân ở miền Bắc"
      ],
      "ans": 0,
      "why": "Trong TTHCM, 'nhân dân' vừa là con người Việt Nam cụ thể, vừa là tập hợp đông đảo quần chúng nhân dân. Nguyên tắc tập hợp của Bác rất rộng mở: 'ai có tài, có đức, có sức, có lòng phụng sự Tổ quốc và phục vụ nhân dân thì ta đoàn kết với họ'.",
      "essayTip": "Đừng nhầm giữa 'Chủ thể' (toàn thể nhân dân) và 'Nền tảng' (công – nông – trí)!",
      "sourceRef": "Phần 7 – Lực lượng khối Đại ĐKTDT (Chủ thể)"
    },
    {
      "id": 79,
      "sec": 7,
      "type": "fill",
      "q": "Theo đề cương (Câu 7), lực lượng làm NỀN TẢNG cho khối đại đoàn kết toàn dân tộc gồm 3 lực lượng: ________ – ________ – ________.",
      "answers": [
        "công - nông - trí",
        "công, nông, trí",
        "công – nông – trí",
        "cong - nong - tri",
        "công nông trí"
      ],
      "hint": "Giai cấp công nhân, giai cấp nông dân và tầng lớp...",
      "why": "Hồ Chí Minh xác định nền tảng khối đại đoàn kết toàn dân tộc là liên minh công – nông – trí thức. Nền tảng càng vững chắc thì khối đại đoàn kết càng mở rộng được. Và yếu tố 'hạt nhân' của khối đại đoàn kết chính là sự đoàn kết, thống nhất trong Đảng!",
      "essayTip": "Lưu ý phân biệt tinh tế: Ở Phần 3 (CMGPDT) nền tảng là 'liên minh công – nông'; ở Phần 7 (Đại ĐKTDT) nền tảng được mở rộng đầy đủ là 'công – nông – trí'.",
      "sourceRef": "Phần 7 – Lực lượng khối Đại ĐKTDT (Nền tảng)"
    },
    {
      "id": 80,
      "sec": 7,
      "type": "truefalse",
      "q": "Đúng hay Sai: Yếu tố 'hạt nhân' trong khối đại đoàn kết toàn dân tộc theo Hồ Chí Minh là sự đoàn kết và thống nhất trong Đảng.",
      "ans": true,
      "why": "ĐÚNG. Đề cương khẳng định rõ: 'Trong khối đại đoàn kết toàn dân tộc, phải đặc biệt chú trọng yếu tố hạt nhân là sự đoàn kết và thống nhất trong Đảng vì đó là điều kiện cho sự đoàn kết ngoài xã hội.'",
      "essayTip": "Liên hệ câu này với Phần 5 ('giữ gìn sự đoàn kết trong Đảng như giữ gìn con ngươi của mắt mình').",
      "sourceRef": "Phần 7 – Lực lượng khối Đại ĐKTDT"
    },
    {
      "id": 81,
      "sec": 7,
      "type": "mcq",
      "q": "Điều kiện nào KHÔNG nằm trong 4 điều kiện xây dựng khối đại đoàn kết toàn dân tộc theo đề cương?",
      "opts": [
        "Lấy lợi ích chung làm điểm quy tụ, đồng thời tôn trọng lợi ích khác biệt chính đáng",
        "Kế thừa truyền thống yêu nước, nhân nghĩa, đoàn kết của dân tộc",
        "Có lòng khoan dung, độ lượng với con người",
        "Loại bỏ hoàn toàn những người từng có khuyết điểm hoặc khác biệt nhỏ"
      ],
      "ans": 3,
      "why": "4 điều kiện xây dựng khối Đại ĐKTDT trong đề cương gồm: (1) Lấy lợi ích chung làm điểm quy tụ, tôn trọng lợi ích khác biệt chính đáng; (2) Kế thừa truyền thống yêu nước, nhân nghĩa, đoàn kết; (3) Có lòng khoan dung, độ lượng với con người (trân trọng phần thiện dù nhỏ nhất); (4) Có niềm tin vào nhân dân ('Nước lấy dân làm gốc', 'Chở thuyền và lật thuyền cũng là dân').",
      "essayTip": "Nhớ câu dẫn dân gian đắt giá ở điều kiện 4: 'Chở thuyền và lật thuyền cũng là dân'!",
      "sourceRef": "Phần 7 – Điều kiện xây dựng khối Đại ĐKTDT"
    },
    {
      "id": 82,
      "sec": 7,
      "type": "quote",
      "quote": "“Bây giờ còn một điểm rất quan trọng, cũng là điểm mẹ. Điểm này mà thực hiện tốt thì đẻ ra con cháu đều tốt: Đó là đoàn kết.”",
      "q": "Câu nói này nhấn mạnh vai trò gì của đại đoàn kết?",
      "opts": [
        "Đoàn kết là sức mạnh, là then chốt của thành công, là 'điểm mẹ' sinh ra mọi thắng lợi khác",
        "Đoàn kết chỉ quan trọng trong kinh tế",
        "Đoàn kết chỉ là khẩu hiệu tuyên truyền",
        "Đoàn kết thay thế được vai trò lãnh đạo của Đảng"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh ví đoàn kết là 'điểm mẹ' vì khi mọi tầng lớp đồng lòng, thống nhất ý chí và hành động thì mọi khó khăn đều vượt qua, mọi chủ trương đúng đắn đều thành hiện thực ('đẻ ra con cháu đều tốt').",
      "essayTip": "Trích thêm chuỗi câu ngắn của Bác: 'Đoàn kết là sức mạnh, đoàn kết là thắng lợi'; 'Đoàn kết là sức mạnh, là then chốt của thành công'.",
      "sourceRef": "Phần 7 – Vai trò Đại ĐKTDT"
    },
    {
      "id": 83,
      "sec": 7,
      "type": "mcq",
      "q": "Hình thức tổ chức vững chắc để quy tụ, tập hợp mọi tổ chức và cá nhân yêu nước trong khối đại đoàn kết toàn dân tộc là gì?",
      "opts": [
        "Mặt trận dân tộc thống nhất",
        "Các hội nhóm tự phát không có tổ chức",
        "Chỉ riêng quân đội",
        "Chỉ riêng chính quyền trung ương"
      ],
      "ans": 0,
      "why": "Đề cương nêu rõ: khối đại đoàn kết toàn dân tộc chỉ trở thành lực lượng to lớn khi được tổ chức lại thành 'Mặt trận dân tộc thống nhất'. Tùy từng giai đoạn lịch sử, Mặt trận có các tên gọi khác nhau: Hội Phản đế đồng minh (1930), Mặt trận dân chủ Đông Dương (1936), Mặt trận Việt Minh (1941), Mặt trận Liên Việt (1951), Mặt trận DTGP miền Nam VN (1960), Mặt trận Tổ quốc VN (1955, 1976)...",
      "essayTip": "Ghi nhớ ít nhất 4 tên gọi + năm của Mặt trận để chứng minh tính linh hoạt theo từng thời kỳ!",
      "sourceRef": "Phần 7 – Hình thức tổ chức khối Đại ĐKTDT"
    },
    {
      "id": 84,
      "sec": 7,
      "type": "fill",
      "q": "Trong nguyên tắc thứ ba xây dựng Mặt trận dân tộc thống nhất, Hồ Chí Minh nhấn mạnh phương châm '________', nghĩa là lấy cái chung để hạn chế cái riêng, cái khác biệt.",
      "answers": [
        "cầu đồng tồn dị",
        "cau dong ton di"
      ],
      "hint": "Thành ngữ Hán Việt 4 chữ: tìm điểm tương đồng, giữ lại điều khác biệt.",
      "why": "'Cầu đồng tồn dị' (tìm kiếm sự đồng thuận chung, tôn trọng/chấp nhận những khác biệt không đối kháng) là nghệ thuật đoàn kết đỉnh cao của Hồ Chí Minh. Đồng thời Người nêu rõ đoàn kết thực sự là 'vừa đoàn kết, vừa đấu tranh, học những cái tốt của nhau, phê bình những cái sai trên lập trường thân ái, vì nước, vì dân'.",
      "essayTip": "Đây là câu nói kinh điển hay được hỏi trong phần nguyên tắc hoạt động Mặt trận!",
      "sourceRef": "Phần 7 – Nguyên tắc Mặt trận dân tộc thống nhất"
    },
    {
      "id": 85,
      "sec": 7,
      "type": "mcq",
      "q": "Nguyên tắc hoạt động của Mặt trận dân tộc thống nhất nhằm loại trừ mọi sự áp đặt hay dân chủ hình thức là gì?",
      "opts": [
        "Hiệp thương dân chủ",
        "Ra lệnh hành chính từ trên xuống",
        "Thiểu số tự quyết không bàn bạc",
        "Đóng kín thông tin"
      ],
      "ans": 0,
      "why": "Nguyên tắc thứ 2 của Mặt trận là 'hiệp thương dân chủ': mọi vấn đề phải được đem ra bàn bạc công khai giữa các thành viên để đi đến nhất trí, tôn trọng lợi ích riêng chính đáng phù hợp lợi ích chung của đất nước.",
      "essayTip": "3 nguyên tắc Mặt trận: (1) Nền tảng công – nông – trí dưới sự lãnh đạo của Đảng; (2) Hiệp thương dân chủ; (3) Đoàn kết lâu dài, chặt chẽ, chân thành, thân ái ('cầu đồng tồn dị').",
      "sourceRef": "Phần 7 – Nguyên tắc Mặt trận dân tộc thống nhất"
    },
    {
      "id": 86,
      "sec": 7,
      "type": "match",
      "q": "Ghép tên gọi của Mặt trận dân tộc thống nhất với năm ra đời tương ứng:",
      "pairs": [
        {
          "left": "Hội Phản đế đồng minh",
          "right": "Năm 1930"
        },
        {
          "left": "Mặt trận Việt Minh",
          "right": "Năm 1941"
        },
        {
          "left": "Mặt trận Liên Việt",
          "right": "Năm 1951"
        },
        {
          "left": "Mặt trận Tổ quốc Việt Nam",
          "right": "Năm 1955, 1976"
        }
      ],
      "why": "Dù mang nhiều tên gọi khác nhau tùy hoàn cảnh từng chặng đường cách mạng, bản chất của Mặt trận luôn là tổ chức chính trị – xã hội rộng rãi tập hợp đông đảo các giai tầng yêu nước vì độc lập, tự do, hạnh phúc của nhân dân.",
      "essayTip": "Đọc kỹ các năm để không nhầm Việt Minh (1941) với Liên Việt (1951)!",
      "sourceRef": "Phần 7 – Hình thức Mặt trận dân tộc thống nhất"
    },
    {
      "id": 87,
      "sec": 7,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo đề cương, để làm tốt công tác vận động quần chúng (Dân vận), chỉ cần dùng một phương pháp tuyên truyền giống hệt nhau cho mọi đối tượng, không cần quan tâm trình độ dân trí hay phong tục địa phương.",
      "ans": false,
      "why": "SAI. Đề cương nhấn mạnh: 'mọi phương pháp tiếp cận và vận động quần chúng đều phải phù hợp với tâm tư, nguyện vọng của quần chúng; đồng thời phải xuất phát từ thực tế trình độ dân trí và văn hóa, bao gồm cả phong tục, tập quán và cụ thể đối với từng địa phương, từng đối tượng của nhân dân.'",
      "essayTip": "Đề cập thêm 3 phương thức xây dựng khối đại đoàn kết: (1) Công tác dân vận; (2) Thành lập đoàn thể quần chúng phù hợp; (3) Tập hợp trong Mặt trận dân tộc thống nhất.",
      "sourceRef": "Phần 7 – Phương thức xây dựng khối Đại ĐKTDT"
    },
    {
      "id": 88,
      "sec": 7,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 7] Phân tích vai trò, lực lượng, điều kiện và nguyên tắc tổ chức của khối đại đoàn kết toàn dân tộc theo Tư tưởng Hồ Chí Minh.",
      "outline": [
        "1. Vai trò (2 ý): (a) Vấn đề có ý nghĩa chiến lược, quyết định thành công của CM (lâu dài, nhất quán — không phải sách lược); (b) Mục tiêu, nhiệm vụ hàng đầu của CMVN ('Đoàn kết, đoàn kết, đại đoàn kết...').",
        "2. Lực lượng: Chủ thể = toàn thể nhân dân VN yêu nước ('ai có tài, có đức, có sức...'); Nền tảng = công – nông – trí; Hạt nhân = đoàn kết thống nhất trong Đảng.",
        "3. Điều kiện (4 điều kiện): (1) Lợi ích chung làm điểm quy tụ, tôn trọng lợi ích khác biệt chính đáng; (2) Kế thừa truyền thống yêu nước, nhân nghĩa; (3) Khoan dung, độ lượng; (4) Tin vào nhân dân ('Chở thuyền và lật thuyền cũng là dân').",
        "4. Hình thức & nguyên tắc tổ chức: Mặt trận dân tộc thống nhất (các tên gọi qua các thời kỳ). 3 nguyên tắc: (1) Nền tảng công – nông – trí, Đảng lãnh đạo; (2) Hiệp thương dân chủ; (3) Đoàn kết lâu dài, chân thành, thân ái ('cầu đồng tồn dị')."
      ],
      "why": "File 'gửi ánh' lưu ý Phần 7 có năm hỏi 1 gạch đầu dòng, có năm hỏi cả — học theo khung 4 phần này giúp bạn xoay kiểu nào cũng vững!",
      "essayTip": "Nếu đề chỉ hỏi 1 ý nhỏ (vd: chỉ hỏi 'Điều kiện'), hãy viết sâu từng điều kiện kèm ví dụ thực tế thời chống Pháp/Mỹ hoặc hiện nay.",
      "sourceRef": "Phần 7 – Toàn bộ Câu 7 đề cương",
      "rubric": [
        {
          "label": "Vai trò chiến lược & mục tiêu hàng đầu",
          "points": 2.0,
          "groups": [
            [
              "chiến lược",
              "quyết định thành công",
              "không phải sách lược",
              "mục tiêu"
            ],
            [
              "đại thành công",
              "điểm mẹ",
              "lâu dài"
            ]
          ],
          "minHits": 1,
          "feedback": "Nhấn mạnh đại đoàn kết là CHIẾN LƯỢC lâu dài, nhất quán (không phải sách lược) và là mục tiêu, nhiệm vụ hàng đầu; trích 'Đoàn kết, đoàn kết, đại đoàn kết...'."
        },
        {
          "label": "Chủ thể, nền tảng & hạt nhân của khối đại đoàn kết",
          "points": 2.0,
          "groups": [
            [
              "nhân dân",
              "chủ thể"
            ],
            [
              "công",
              "nông",
              "trí",
              "nền tảng"
            ],
            [
              "hạt nhân",
              "trong đảng"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu đủ 3 lớp: Chủ thể = toàn thể nhân dân yêu nước; Nền tảng = công – nông – trí; Hạt nhân = đoàn kết thống nhất trong Đảng."
        },
        {
          "label": "4 điều kiện xây dựng khối đại đoàn kết",
          "points": 2.5,
          "groups": [
            [
              "lợi ích chung",
              "điểm quy tụ"
            ],
            [
              "truyền thống",
              "nhân nghĩa"
            ],
            [
              "khoan dung",
              "độ lượng"
            ],
            [
              "tin vào nhân dân",
              "chở thuyền",
              "lật thuyền"
            ]
          ],
          "minHits": 3,
          "feedback": "Cần đủ 4 điều kiện: (1) Lợi ích chung làm điểm quy tụ; (2) Kế thừa truyền thống yêu nước nhân nghĩa; (3) Khoan dung, độ lượng; (4) Tin vào nhân dân ('Chở thuyền và lật thuyền cũng là dân')."
        },
        {
          "label": "Hình thức: Mặt trận dân tộc thống nhất",
          "points": 1.5,
          "groups": [
            [
              "mặt trận",
              "dân tộc thống nhất"
            ],
            [
              "việt minh",
              "liên việt",
              "tổ quốc",
              "phản đế",
              "1941",
              "1955"
            ]
          ],
          "minHits": 1,
          "feedback": "Nêu hình thức tổ chức là Mặt trận dân tộc thống nhất và kể tên vài mốc lịch sử (Phản đế đồng minh 1930, Việt Minh 1941, Liên Việt 1951, MTTQ VN 1955/1976)."
        },
        {
          "label": "3 nguyên tắc tổ chức & hoạt động của Mặt trận",
          "points": 2.0,
          "groups": [
            [
              "công",
              "nông",
              "trí",
              "đảng lãnh đạo"
            ],
            [
              "hiệp thương dân chủ"
            ],
            [
              "cầu đồng tồn dị",
              "lâu dài",
              "thân ái"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu đủ 3 nguyên tắc: (1) Nền tảng công – nông – trí, Đảng lãnh đạo; (2) Hiệp thương dân chủ; (3) Đoàn kết lâu dài, chân thành, thân ái ('cầu đồng tồn dị')."
        }
      ]
    },
    {
      "id": 89,
      "sec": 8,
      "type": "quote",
      "quote": "“Trước mặt quần chúng, không phải ta cứ viết lên trán chữ ‘cộng sản’ mà ta được họ yêu mến. Quần chúng chỉ quý mến những người có tư cách, đạo đức.”",
      "q": "Câu nói trên khẳng định nội dung nào trong Tư tưởng Hồ Chí Minh về đạo đức?",
      "opts": [
        "Đạo đức là gốc, là nền tảng tinh thần của xã hội và của người cách mạng; muốn được dân tin, dân phục phải có tư cách đạo đức",
        "Chức vụ càng cao thì tự động được nhân dân quý mến",
        "Người cộng sản chỉ cần học thuộc lý luận mà không cần tu dưỡng đạo đức",
        "Đạo đức chỉ quan trọng trong quá khứ"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh ví đạo đức cách mạng như 'gốc của cây, ngọn nguồn của sông, suối'. Uy tín của cán bộ, đảng viên trước nhân dân không đến từ danh xưng hay chức quyền, mà đến từ tư cách, đạo đức thực tế — và cũng là cơ sở cho nguyên tắc 'nêu gương về đạo đức'.",
      "essayTip": "Trích câu này dùng được ở CẢ mục 1 ('Đạo đức là gốc') lẫn mục 3 ('Nêu gương về đạo đức')!",
      "sourceRef": "Phần 8 – Đạo đức là gốc"
    },
    {
      "id": 90,
      "sec": 8,
      "type": "mcq",
      "q": "Theo Hồ Chí Minh, mối quan hệ giữa 'Đức' và 'Tài' (hồng và chuyên) được xác định như thế nào?",
      "opts": [
        "Đức là gốc, là nền tảng (tiêu chuẩn mục đích hành động); Tài là phương tiện thực hiện mục đích — 'có tài mà không có đức thì vô dụng, thậm chí có hại'",
        "Tài là gốc, Đức có hay không cũng được",
        "Đức và Tài hoàn toàn tách biệt, không liên quan nhau",
        "Chỉ cần có Đức, không cần học tập nâng cao Tài"
      ],
      "ans": 0,
      "why": "Trong TTHCM, Đức và Tài thống nhất làm một: có Đức mà không có Tài thì làm việc gì cũng khó, nhưng có Tài mà không có Đức thì 'vô dụng, thậm chí có hại'. Vì vậy Bác căn dặn phải dạy và học chú trọng cả tài lẫn đức, trong đó đức là cái gốc.",
      "essayTip": "Đây là ý cực dễ liên hệ cho sinh viên trong phần kết bài tự luận về Đạo đức!",
      "sourceRef": "Phần 8 – Đạo đức là gốc (Đức và Tài)"
    },
    {
      "id": 91,
      "sec": 8,
      "type": "quote",
      "quote": "“Đạo đức cũ như người đầu ngược xuống đất chân chổng lên trời. Đạo đức mới như người hai chân đứng vững được dưới đất, đầu ngẩng lên trời.”",
      "q": "Hồ Chí Minh dùng hình ảnh so sánh sắc sảo này để làm nổi bật sự đổi mới nào trong chuẩn mực đạo đức cách mạng?",
      "opts": [
        "Chuyển từ ‘trung với vua, hiếu với cha mẹ’ sang ‘trung với nước, hiếu với dân’",
        "Chuyển từ sống giản dị sang sống xa hoa",
        "Từ bỏ hoàn toàn truyền thống yêu nước",
        "Không cần tôn trọng pháp luật"
      ],
      "ans": 0,
      "why": "'Trung với vua, hiếu với cha mẹ' là đạo đức cũ gắn với chế độ phong kiến. Hồ Chí Minh tạo ra một cuộc cách mạng sâu sắc về đạo đức khi giữ lại phạm trù quen thuộc nhưng thổi vào đó nội dung hoàn toàn mới, rộng lớn: 'Trung với nước, hiếu với dân' — trung thành với sự nghiệp dựng nước và giữ nước; yêu thương, kính trọng, dựa vào dân và phục vụ dân.",
      "essayTip": "Ghi kèm câu hỏi đặt vấn đề của Bác: 'Bao nhiêu lợi ích đều vì dân... Bao nhiêu quyền hạn đều của dân'.",
      "sourceRef": "Phần 8 – Chuẩn mực 1: Trung với nước, hiếu với dân"
    },
    {
      "id": 92,
      "sec": 8,
      "type": "truefalse",
      "q": "Đúng hay Sai: Theo Hồ Chí Minh, 'Tiết kiệm' nghĩa là bủn xỉn — không dám tiêu tiền ngay cả đối với những việc ích lợi cho đồng bào, Tổ quốc.",
      "ans": false,
      "why": "SAI. Hồ Chí Minh phân biệt cực rõ: 'Tiết kiệm không phải là bủn xỉn.' Khi không nên tiêu xài thì một đồng xu cũng không nên tiêu; nhưng 'khi có việc đáng làm, việc ích lợi cho đồng bào, cho Tổ quốc, thì dù bao nhiêu công, tốn bao nhiêu của, cũng vui lòng.' Tiết kiệm là không xa xỉ, không hoang phí, không phô trương hình thức (gồm cả tiết kiệm sức lao động, thì giờ, tiền của).",
      "essayTip": "Cặp phân biệt 'Tiết kiệm ≠ Bủn xỉn' là ví dụ kinh điển giúp bài viết sâu sắc hơn hẳn!",
      "sourceRef": "Phần 8 – Chuẩn mực 2: Cần, kiệm, liêm, chính, chí công vô tư"
    },
    {
      "id": 93,
      "sec": 8,
      "type": "match",
      "q": "Ghép 5 phẩm chất trong chuẩn mực đạo đức cốt lõi thứ 2 với định nghĩa chuẩn của Hồ Chí Minh:",
      "pairs": [
        {
          "left": "Cần",
          "right": "Siêng năng, chăm chỉ, có kế hoạch, sáng tạo, năng suất cao, không lười biếng"
        },
        {
          "left": "Kiệm",
          "right": "Tiết kiệm sức lao động, thì giờ, tiền của; không xa xỉ, không bủn xỉn"
        },
        {
          "left": "Liêm",
          "right": "Trong sạch, không tham địa vị, tiền tài, sung sướng, tâng bốc"
        },
        {
          "left": "Chính",
          "right": "Không tà, thẳng thắn, đứng đắn (với mình, với người, với việc)"
        },
        {
          "left": "Chí công vô tư",
          "right": "Hoàn toàn vì lợi ích chung, 'lo trước thiên hạ, vui sau thiên hạ'"
        }
      ],
      "why": "Bác coi cần, kiệm, liêm, chính như 'bốn mùa của trời, bốn phương của đất', 'thiếu một đức thì không thành người', còn chí công vô tư là sự tiếp nối và đỉnh cao của bốn đức ấy (đối lập với chủ nghĩa cá nhân).",
      "essayTip": "Nêu rõ mối quan hệ gắn bó: Cần đi đôi với Kiệm (như hai chân); có Kiệm mới Liêm được; Chính thể hiện ở cả 3 mối quan hệ (với mình, với người, với việc).",
      "sourceRef": "Phần 8 – Chuẩn mực 2"
    },
    {
      "id": 94,
      "sec": 8,
      "type": "mcq",
      "q": "Trong chuẩn mực 'Chính', 3 mối quan hệ mà mỗi người phải rèn luyện thái độ ngay thẳng, đứng đắn là gì?",
      "opts": [
        "Đối với mình – Đối với người – Đối với việc",
        "Đối với quá khứ – Đối với hiện tại – Đối với tương lai",
        "Đối với cấp trên – Đối với bạn bè – Đối với nước ngoài",
        "Chỉ cần đối với cấp trên"
      ],
      "ans": 0,
      "why": "Đề cương nêu rõ 3 mối quan hệ của chữ Chính: (1) Đối với mình: chớ tự kiêu, tự đại; (2) Đối với người: chớ nịnh hót người trên, chớ khinh người dưới, phải chân thành, khiêm tốn, bác ái; (3) Đối với việc: để công việc nước lên trước việc tư, việc nhà, 'việc thiện thì dù nhỏ mấy cũng làm, việc ác thì dù nhỏ mấy cũng tránh'.",
      "essayTip": "Ghi nhớ từng cặp cấm/nên trong 3 mối quan hệ này giúp bài tự luận cực kỳ chi tiết và chặt chẽ.",
      "sourceRef": "Phần 8 – Chuẩn mực 2 (Chữ Chính)"
    },
    {
      "id": 95,
      "sec": 8,
      "type": "quote",
      "quote": "“Hiểu chủ nghĩa Mác – Lênin là phải sống với nhau có tình có nghĩa.”",
      "q": "Câu nói này gắn trực tiếp với chuẩn mực đạo đức cách mạng nào của Hồ Chí Minh?",
      "opts": [
        "Thương yêu con người, sống có tình có nghĩa",
        "Cần, kiệm, liêm, chính",
        "Xây đi đôi với chống",
        "Trung với nước, hiếu với dân"
      ],
      "ans": 0,
      "why": "Tình yêu thương con người trong TTHCM không phải tình thương chung chung ủy mị mà xây dựng trên lập trường giai cấp công nhân: trước hết dành cho người nghèo, người bị mất quyền, bị áp bức; nghiêm khắc với mình, rộng rãi độ lượng với người, nâng đỡ người lầm lạc vươn lên chứ không phải 'dĩ hòa vi quý'.",
      "essayTip": "Nhớ phân biệt: thương yêu đúng cách = nâng con người lên, giúp sửa sai ≠ 'dĩ hòa vi quý' che giấu khuyết điểm.",
      "sourceRef": "Phần 8 – Chuẩn mực 3: Thương yêu con người, sống có tình có nghĩa"
    },
    {
      "id": 96,
      "sec": 8,
      "type": "mcq",
      "q": "Chuẩn mực đạo đức cách mạng thứ 4 'Tinh thần quốc tế trong sáng' đòi hỏi chống lại những biểu hiện sai trái nào?",
      "opts": [
        "Chủ nghĩa dân tộc hẹp hòi, sôvanh, biệt lập và chủ nghĩa bành trướng bá quyền",
        "Chủ nghĩa yêu nước chân chính",
        "Tinh thần hợp tác hữu nghị quốc tế",
        "Tôn trọng bình đẳng giữa các dân tộc"
      ],
      "ans": 0,
      "why": "Hồ Chí Minh kết hợp nhuần nhuyễn chủ nghĩa yêu nước chân chính với chủ nghĩa quốc tế vô sản: đoàn kết với vô sản thế giới, các dân tộc bị áp bức và nhân dân tiến bộ toàn cầu; kiên quyết chống chia rẽ, hận thù, bất bình đẳng, phân biệt chủng tộc, dân tộc hẹp hòi, sôvanh, biệt lập, bành trướng bá quyền; xây dựng kiểu quan hệ mới 'đối thoại thay cho đối đầu'.",
      "essayTip": "Chốt lại 4 chuẩn mực đạo đức CM theo thứ tự: (1) Trung với nước, hiếu với dân; (2) Cần, kiệm, liêm, chính, chí công vô tư; (3) Thương yêu con người, sống có tình có nghĩa; (4) Tinh thần quốc tế trong sáng.",
      "sourceRef": "Phần 8 – Chuẩn mực 4: Tinh thần quốc tế trong sáng"
    },
    {
      "id": 97,
      "sec": 8,
      "type": "fill",
      "q": "Ba nguyên tắc xây dựng đạo đức cách mạng theo Hồ Chí Minh là: (1) ________; (2) ________; (3) Tu dưỡng đạo đức suốt đời.",
      "answers": [
        "nói đi đôi với làm, nêu gương về đạo đức - xây đi đôi với chống",
        "nói đi đôi với làm - xây đi đôi với chống",
        "noi di doi voi lam - xay di doi voi chong",
        "nói đi đôi với làm"
      ],
      "hint": "Nguyên tắc 1 về sự thống nhất giữa lời nói và hành động (+ nêu gương); nguyên tắc 2 là 'xây đi đôi với...'.",
      "why": "Ba nguyên tắc xây dựng đạo đức cách mạng tạo thành chu trình bền vững: (1) Nói đi đôi với làm, phải nêu gương về đạo đức (nguyên tắc quan trọng bậc nhất, đối lập với thói đạo đức giả); (2) Xây đi đôi với chống (xây chuẩn mực mới, chống thói vô đạo đức/chủ nghĩa cá nhân — lấy xây làm chính); (3) Tu dưỡng đạo đức suốt đời (tự giác, kiên trì, liên tục, đặc biệt là tuổi trẻ).",
      "essayTip": "Nhớ rõ 'Nói đi đôi với làm' là nguyên tắc QUAN TRỌNG BẬC NHẤT trong xây dựng nền đạo đức mới.",
      "sourceRef": "Phần 8 – 3 nguyên tắc xây dựng đạo đức cách mạng"
    },
    {
      "id": 98,
      "sec": 8,
      "type": "truefalse",
      "q": "Đúng hay Sai: Trong nguyên tắc 'Xây đi đôi với chống', Hồ Chí Minh khẳng định muốn xây dựng đạo đức mới phải lấy 'chống' làm chính, còn 'xây' chỉ là phụ.",
      "ans": false,
      "why": "SAI. Đề cương viết rõ: 'Việc xây dựng đạo đức mới, đạo đức cách mạng phải được tiến hành bằng việc giáo dục những phẩm chất, những chuẩn mực đạo đức mới... lấy xây làm chính.' Phải chống thói xấu, vô đạo đức, chủ nghĩa cá nhân NHẰM MỤC ĐÍCH xây dựng cái tốt đẹp.",
      "essayTip": "Cụm từ ăn điểm: 'lấy xây làm chính, chống nhằm mục đích xây'.",
      "sourceRef": "Phần 8 – Nguyên tắc 2: Xây đi đôi với chống"
    },
    {
      "id": 99,
      "sec": 8,
      "type": "mcq",
      "q": "Vì sao Hồ Chí Minh coi 'Tu dưỡng đạo đức suốt đời' là một cuộc cách mạng trường kỳ, gian khổ?",
      "opts": [
        "Vì đạo đức không tự nhiên mà có, không phải rèn một lần là xong mãi; mỗi người phải kiên trì tự giác rèn luyện qua thực tiễn, nhìn thẳng vào mình để phát huy cái tốt và khắc phục cái xấu liên tục — đặc biệt quan trọng trong tuổi trẻ",
        "Vì chỉ người già mới cần tu dưỡng đạo đức",
        "Vì rèn luyện đạo đức chỉ mất 1 tuần là hoàn thành vĩnh viễn",
        "Vì có thể ép buộc bên ngoài mà không cần tự giác"
      ],
      "ans": 0,
      "why": "Đề cương nêu rõ: trong đời sống hằng ngày và trong chính mỗi con người luôn đan xen tốt – xấu, đúng – sai ('không có ai cái gì cũng tốt, cái gì cũng hay'). Do đó nếu ngừng tu dưỡng thì cái xấu sẽ lấn át cái tốt. Phải nhìn thẳng vào mình, không tự lừa dối, rèn luyện kiên trì suốt đời.",
      "essayTip": "Kết nối câu nói 'một dân tộc biết cần, kiệm, biết liêm, là một dân tộc giàu về vật chất, mạnh về tinh thần...' để nâng tầm bài viết.",
      "sourceRef": "Phần 8 – Nguyên tắc 3: Tu dưỡng đạo đức suốt đời"
    },
    {
      "id": 100,
      "sec": 8,
      "type": "essay",
      "q": "[TỰ LUẬN CHUẨN – PHẦN 8] Phân tích quan điểm của Hồ Chí Minh về 4 chuẩn mực đạo đức cách mạng và 3 nguyên tắc xây dựng đạo đức cách mạng. Liên hệ bản thân sinh viên.",
      "outline": [
        "1. Khái quát: Đạo đức là gốc, là nền tảng tinh thần của xã hội và người CM; Đức và Tài thống nhất (Đức là gốc).",
        "2. Bốn chuẩn mực đạo đức CM: (1) Trung với nước, hiếu với dân (cách mạng hóa đạo đức cũ 'trung với vua, hiếu với cha mẹ'); (2) Cần, kiệm, liêm, chính, chí công vô tư (giải thích từng đức, phân biệt tiết kiệm ≠ bủn xỉn, chữ Chính 3 mối quan hệ); (3) Thương yêu con người, sống có tình có nghĩa (trên lập trường giai cấp, không 'dĩ hòa vi quý'); (4) Tinh thần quốc tế trong sáng (chống dân tộc hẹp hòi, sôvanh, bành trướng; 'đối thoại thay cho đối đầu').",
        "3. Ba nguyên tắc xây dựng đạo đức CM: (1) Nói đi đôi với làm, nêu gương về đạo đức (quan trọng bậc nhất); (2) Xây đi đôi với chống (lấy xây làm chính); (3) Tu dưỡng đạo đức suốt đời (tự giác, liên tục, đặc biệt tuổi trẻ).",
        "4. Liên hệ sinh viên: học tập rèn cả Đức lẫn Tài, trung thực trong thi cử, tiết kiệm, yêu thương cộng đồng, nói đi đôi với làm."
      ],
      "why": "Đây là câu chốt tổng hợp trọn vẹn Phần 8 (mỗi gạch đầu dòng trong file 'gửi ánh' là 1 câu hỏi). Làm chắc câu 100 này là bạn đã đi qua toàn bộ 100% phạm vi ôn thi!",
      "essayTip": "Mẹo phân bổ trang giấy: Nếu đề chỉ hỏi '4 chuẩn mực', dành 75% cho 4 chuẩn mực + 15% liên hệ bản thân + 10% mở/kết. Chúc bạn thi tốt!",
      "sourceRef": "Phần 8 – Toàn bộ Câu 8 đề cương",
      "rubric": [
        {
          "label": "Đạo đức là gốc & quan hệ Đức – Tài",
          "points": 1.5,
          "groups": [
            [
              "gốc",
              "nền tảng tinh thần",
              "sông",
              "suối"
            ],
            [
              "đức",
              "tài",
              "hồng",
              "chuyên",
              "vô dụng"
            ]
          ],
          "minHits": 2,
          "feedback": "Nêu rõ đạo đức là gốc, nền tảng tinh thần; Đức và Tài thống nhất làm một (Đức là gốc, có tài không đức thì vô dụng/có hại)."
        },
        {
          "label": "Chuẩn mực 1: Trung với nước, hiếu với dân",
          "points": 1.5,
          "groups": [
            [
              "trung với nước",
              "hiếu với dân"
            ],
            [
              "trung với vua",
              "hiếu với cha mẹ",
              "đạo đức cũ",
              "đạo đức mới"
            ]
          ],
          "minHits": 1,
          "feedback": "Nêu sự cách mạng hóa từ đạo đức cũ ('trung với vua, hiếu với cha mẹ') sang đạo đức mới ('trung với nước, hiếu với dân')."
        },
        {
          "label": "Chuẩn mực 2: Cần, kiệm, liêm, chính, chí công vô tư",
          "points": 2.0,
          "groups": [
            [
              "cần",
              "kiệm",
              "liêm",
              "chính"
            ],
            [
              "chí công vô tư"
            ],
            [
              "bủn xỉn",
              "với mình",
              "với người",
              "với việc"
            ]
          ],
          "minHits": 2,
          "feedback": "Giải thích từng phẩm chất cần, kiệm, liêm, chính, chí công vô tư (nhấn mạnh tiết kiệm ≠ bủn xỉn; chữ Chính trong 3 mối quan hệ)."
        },
        {
          "label": "Chuẩn mực 3 & 4: Thương yêu con người & Quốc tế trong sáng",
          "points": 2.0,
          "groups": [
            [
              "thương yêu con người",
              "có tình có nghĩa",
              "dĩ hòa vi quý"
            ],
            [
              "quốc tế trong sáng",
              "sôvanh",
              "hẹp hòi",
              "đối thoại"
            ]
          ],
          "minHits": 2,
          "feedback": "Đủ cả chuẩn mực 3 (thương yêu con người trên lập trường giai cấp, không dĩ hòa vi quý) và chuẩn mực 4 (quốc tế trong sáng, chống sôvanh/bành trướng)."
        },
        {
          "label": "3 nguyên tắc xây dựng đạo đức cách mạng",
          "points": 2.0,
          "groups": [
            [
              "nói đi đôi với làm",
              "nêu gương"
            ],
            [
              "xây đi đôi với chống",
              "lấy xây làm chính"
            ],
            [
              "tu dưỡng",
              "suốt đời",
              "tuổi trẻ"
            ]
          ],
          "minHits": 2,
          "feedback": "Liệt kê đủ 3 nguyên tắc: (1) Nói đi đôi với làm, nêu gương (bậc nhất); (2) Xây đi đôi với chống (lấy xây làm chính); (3) Tu dưỡng đạo đức suốt đời."
        },
        {
          "label": "Liên hệ thực tiễn bản thân sinh viên",
          "points": 1.0,
          "groups": [
            [
              "sinh viên",
              "bản thân",
              "liên hệ",
              "trung thực",
              "học tập",
              "thi cử"
            ]
          ],
          "minHits": 1,
          "feedback": "Thêm 1 đoạn ngắn liên hệ bản thân sinh viên: rèn cả Đức lẫn Tài, trung thực trong thi cử, tiết kiệm, nói đi đôi với làm."
        }
      ]
    }
  ]
};
