/* RMAL Cú Đà Lạt — Dữ liệu học tập chuẩn xác theo _nguon/BRIEF.md, syllabus.txt và 08 Bảng thuật ngữ.md */
const DATA = {
  meta: {
    appName: "RMAL Cú Đà Lạt",
    subtitle: "Ôn nhẹ mỗi tối • Tự tin lên lớp & bảo vệ đề cương",
    course: "Research Methods in Applied Linguistics (RMAL)",
    university: "Đại học Đà Lạt — Fall 2026",
    instructor: "TS. Huỳnh Quang Minh",
    aiRule: "Bài nộp phải là lời của chị (quy định AI của môn). Ứng dụng chỉ hỗ trợ ôn tập, đếm từ và rà soát cấu trúc, không viết hộ bài nộp."
  },

  grades: [
    { item: "Individual Research Proposal", vi: "Đề cương cá nhân (4–8 trang gồm References; Phụ lục không tính • Hạn mới 18/01/2027)", weight: 40, status: "Thầy đã duyệt 1 RQ & thang 0–3 ✓ (cần rút ≤ 8 trang sau 27/12)" },
    { item: "Individual Proposal Presentation", vi: "Thuyết trình đề cương (14 slide 15' + 10–15' Q&A = 25–30'; Rubric 2)", weight: 20, status: "Sáng CN 27/12 (Class 13, lượt thứ 4 / 7 sáng)" },
    { item: "Individual Research Abstract", vi: "Tóm tắt đề cương (≤ 250 từ, đi kèm Proposal)", weight: 10, status: "225 từ chuẩn xong ✓ (nộp cùng hạn 18/01/2027)" },
    { item: "Group Annotated Bibliography", vi: "Danh mục chú giải nhóm Group I (22 nguồn + 4 câu tích hợp)", weight: 10, status: "22 nguồn chuẩn PDF • Dời hạn 18/01/2027" },
    { item: "Group Leading Article Discussion (LAD)", vi: "Dẫn thảo luận bài báo theo nhóm", weight: 20, status: "Đã xong 29/11 ✓" }
  ],

  deadlines: [
    {
      id: "dl-class9-10-done",
      date: "2026-12-20",
      label: "19–20/12 — Class 9 & 10 (Đã chốt với thầy Minh ✓)",
      title: "Thầy Minh đã duyệt 1 RQ định lượng + Thang chấm 0–3 tự thiết kế",
      detail: "Ghi âm 1–1 sáng 20/12: Thầy đồng ý thang 0–3 tự thiết kế (chỉ cần giải thích cách xây dựng: AS-unit Foster et al., 2000 + expert review + pilot + 2 raters ICC Koo & Li, 2016) và đồng ý giữ 1 RQ định lượng. Không nộp tài liệu trước buổi thuyết trình.",
      conflict: null,
      isClass9: true
    },
    {
      id: "dl-present",
      date: "2026-12-27",
      label: "CN 27/12 (Sáng) — Class 13 • MỤC TIÊU SỐ 1 TUẦN NÀY",
      title: "Thuyết trình đề cương cá nhân (Lượt thứ 4 / 7 người buổi sáng)",
      detail: "Thầy dặn sáng 20/12: 7 người sáng, 6 người chiều, chạy liên tục ~3,5 tiếng không nghỉ giải lao. Mỗi người 25–30 phút (15 phút trình bày 14 slide + 10–15 phút Live Q&A); chấm theo Rubric 2 (GV & bạn học cùng chấm, 20%).",
      conflict: null
    },
    {
      id: "dl-all-final-jan18",
      date: "2027-01-18",
      label: "17–18/01/2027 — HẠN MỚI THẦY CHỐT TRƯA 20/12",
      title: "Nộp đồng loạt: Proposal FINAL (4–8 trang) + Abstract + Annotated Bibliography nhóm (60% điểm)",
      detail: "3 tuần sau ngày kết thúc khóa 27/12: thầy sẽ gửi 2 Google Form mới SAU buổi thuyết trình (1 Form đánh giá đóng góp thành viên nhóm + 1 Form nộp toàn bộ tài liệu). CỰC QUAN TRỌNG: Proposal tối đa 8 trang (4–8 trang BAO GỒM CẢ REFERENCES; Appendices không giới hạn trang), trình bày theo checklist trang 16–18 của bản Vietnamese Guide trên Classroom.",
      conflict: "Cập nhật chính thức từ lời giảng trực tiếp của TS. Huỳnh Quang Minh sáng 20/12 (thay cho các mốc cũ 20/12 và 18/01/2027 trong syllabus)."
    }
  ],

  sourceHierarchy: [
    "1. Thông báo / văn bản mới nhất của TS. Huỳnh Quang Minh trên Google Classroom",
    "2. Syllabus Fall 2026 chính thức",
    "3. LAD Guidelines & Rubric 1–5",
    "4. Khi hai nguồn lệch nhau: luôn ghi rõ (1) mâu thuẫn gì, (2) chọn mốc nào, (3) vì sao."
  ],

  rubric3Checklist: [
    { id: "r3-problem", label: "Problem / Context", vi: "Bối cảnh lớp 6/1 & 6/2 (~90 HS, Global Success 6) và vấn đề HS hay đáp 1 từ như 'Football.'" },
    { id: "r3-lit", label: "Literature / Gap", vi: "Nghiên cứu trước (Purba & Zaki, 2021 — PDF ghi Zaki, Crossref ghi Marsevani; không có nhóm đối chứng) + 3 trụ cột lý thuyết (Scaffolding, Output Hypothesis, Skill Acquisition Theory)" },
    { id: "r3-method", label: "Method", vi: "Bán thực nghiệm 2 lớp 6 nguyên vẹn, 10 tuần (30 buổi × 10 phút), thi nói 1-1 ghi âm (~180 file mã S01, thang 0–3, tổng 0–30), 2 người chấm độc lập (đồng nghiệp chỉ mù lớp/nhóm (blind to class only); chị Hồng có thể nhận ra giọng HS ở Limitations), ICC ≥ .75 & ANCOVA trên JASP" },
    { id: "r3-results", label: "Expected results", vi: "Kết quả dự kiến thận trọng (hedged): nhóm thực nghiệm có thể cao hơn sau khi kiểm soát pre-test; độ chính xác ngữ pháp có thể tiến chậm hơn" },
    { id: "r3-implications", label: "Implications", vi: "Ý nghĩa thực tiễn cho giáo viên THCS dạy lớp đông, dễ áp dụng trong 10 phút đầu giờ; lịch 19 tuần (2027) & kinh phí 685.000 VNĐ" }
  ],

  proposalSummary: {
    title: "Effects of a Sentence-Frame Speaking Routine on Grade 6 Students’ Complete-Sentence Answers",
    problem: "Many of my Grade 6 students understand oral questions, but they answer with one word or a short phrase, for example, “Football.” Large classes give each student little time to build full sentences.",
    rq: "What is the effect of a 10-minute sentence-frame speaking routine, used at the start of every English lesson for 10 weeks, on Grade 6 students’ ability to answer questions in complete sentences?",
    paradigm: "Postpositivist",
    methodology: "Quantitative",
    design: "Quasi-experimental pre-test/post-test design with 2 intact Grade 6 classes (6/1 & 6/2, ~45 HS/lớp, tổng ~90 HS) tại 1 trường THCS công lập ở Lâm Đồng, sách Global Success 6 (3 tiết/tuần); bốc thăm chọn 1 lớp thực nghiệm, 1 lớp đối chứng",
    iv: "Có / không có 10-minute sentence-frame speaking routine (30 buổi / 10 tuần: Tuần 1–4 đủ khung → 5–7 gợi ý một phần → 8–10 không khung; lớp đối chứng khởi động SGK thường lệ cùng 10 phút, có teaching log & fidelity checklist)",
    dv: "Điểm trả lời câu đầy đủ 0–30 (10 câu chủ đề Global Success 6, mỗi câu 0–3: 0=không đáp/1 từ, 1=cụm từ thiếu C-V, 2=đủ C-V còn lỗi, 3=câu hoàn chỉnh đúng ngữ pháp), kiểm tra nói 1-1 có ghi âm (Form A tiền kiểm, Form B hậu kiểm), không nhìn khung",
    analysis: "~180 bản ghi âm gán mã S01; 2 người chấm độc lập: đồng nghiệp tổ Tiếng Anh chỉ mù lớp/nhóm (blind to class only, không mù đợt thi vì đề A/B khác câu hỏi), chị Hồng dạy cả 2 lớp nên có thể nhận ra một số giọng HS (nêu trung thực ở Limitations). Chạy JASP: ICC (two-way random, absolute agreement, mục tiêu ≥ .75), mô tả, ANCOVA (post-test, pre-test làm covariate) + partial eta-squared, kiểm 4 giả định.",
    theory: "Scaffolding (Wood, Bruner, & Ross, 1976), Output Hypothesis (Swain, 1985), & Skill Acquisition Theory (DeKeyser, 2007)",
    priorStudy: "Purba & Zaki (2021) (PDF ghi Zaki, tr. 154–164; Crossref ghi Marsevani) — 25 HS lớp 7 Indonesia, không nhóm đối chứng",
    timelineBudget: "19 tuần: 15/02/2027 – 25/06/2027 (sau Tết 4–10/02/2027; pilot ~10 HS lớp 6 khác); kinh phí tự túc ước tính 685.000 VNĐ (chưa báo giá)."
  },

  learningScience: [
    {
      name: "Retrieval Practice — Thực hành gợi nhớ chủ động",
      cite: "Roediger & Karpicke (2006)",
      how: "Não ghi nhớ sâu khi phải TỰ LÔI thông tin ra, không phải khi đọc đi đọc lại thụ động.",
      inApp: "Thẻ nhớ bắt tự nhẩm trước khi lật; ô Đổ não 5 ý ẩn toàn bộ bài học rồi mới mở đối chiếu."
    },
    {
      name: "Spacing Effect — Ôn giãn cách",
      cite: "Cepeda et al. (2006)",
      how: "Chia nhỏ thời gian ôn theo khoảng cách tăng dần bền hơn rất nhiều so với học dồn một tối.",
      inApp: "Lịch thẻ nhớ tự đẩy theo bậc 0 → 1 → 3 → 7 → 14 ngày dựa trên mức chị tự đánh giá."
    },
    {
      name: "High-Utility Techniques — Chọn kỹ thuật hiệu quả cao",
      cite: "Dunlosky et al. (2013)",
      how: "Tự kiểm tra (practice testing) và ôn phân tán (distributed practice) được đánh giá hiệu quả cao nhất; gạch chân hay đọc lại nhiều lần có hiệu quả thấp.",
      inApp: "App cắt bỏ lý thuyết dài dòng, tập trung hoàn toàn vào câu hỏi đoán, thẻ tự kiểm tra và tình huống thám tử."
    },
    {
      name: "Pretesting Effect — Đoán trước khi học",
      cite: "Pan & Sana (2021)",
      how: "Thử đoán đáp án trước khi đọc tài liệu — dù đoán sai — giúp não mở 'móc treo' để bám ý chính tốt hơn hẳn.",
      inApp: "3 câu đoán trước trong Bản đồ trước buổi yêu cầu chị gõ suy đoán rồi mới mở gợi ý."
    },
    {
      name: "Metacognitive Listening (4 bước)",
      cite: "Vandergrift & Goh (2012)",
      how: "Nghe học thuật hiệu quả theo chu trình 4 bước: Plan (đoán chủ đề) → Monitor (theo dõi từ khoá) → Solve (gỡ chỗ hụt) → Evaluate (đối chiếu lời).",
      inApp: "Phòng Luyện tai chỉ bắt điền từ khoá, không chép cả câu; đoạn giảng ngắn yêu cầu bắt 3 từ khoá rồi mới mở lời."
    },
    {
      name: "If-Then Plans — Kế hoạch Nếu-Thì",
      cite: "Gollwitzer (1999)",
      how: "Khi mệt hoặc bận, não dễ bỏ cuộc hoàn toàn. Có sẵn 'phương án tối thiểu 15 phút' giúp giữ chuỗi không đứt.",
      inApp: "Công tắc 'Ngày bận 15 phút' và nút 'Bắt đầu 15 phút' (5 thẻ → 3 câu nghe → 1 câu hỏi đáp) giúp tối nào cũng xong gọn."
    },
    {
      name: "Hypercorrection Effect — Hiệu ứng siêu sửa lỗi ⚡",
      cite: "Butterfield & Metcalfe (2001)",
      how: "Khi người học RẤT CHẮC CHẮN nhưng lại trả lời sai, cú 'giật mình' nhận thức giúp não chú ý mạnh và sửa lỗi sâu hơn — miễn là được phản hồi đúng và hỏi lại sớm.",
      inApp: "Trong 'Học một bài', mỗi mẩu yêu cầu chọn độ chắc (đoán mò / hơi chắc / chắc chắn). Câu nào 'chắc chắn mà sai' sẽ gắn ⚡ và được đưa lên hỏi lại sớm."
    },
    {
      name: "Successive Relearning — Học lại nối tiếp tới mốc nhớ",
      cite: "Rawson & Dunlosky",
      how: "Kết hợp tự nhớ cho đến khi đạt chuẩn trong cùng một buổi (nhớ đúng được ít nhất 1 lần) rồi lặp lại giãn cách qua nhiều buổi giúp trí nhớ bền vững vượt trội so với chỉ xem qua 1 lượt.",
      inApp: "Trong phòng Thẻ nhớ, thẻ nào chị bấm 'Quên' sẽ tự động quay lại ngay trong phiên đó cho đến khi chị tự nhớ được ít nhất 1 lần mới kết thúc phiên."
    },
    {
      name: "Interleaving — Ôn xen kẽ để phân biệt loại dễ nhầm",
      cite: "Brunmair & Richter (2019)",
      how: "Tổng hợp phân tích cho thấy trộn xen kẽ nhiều chủ đề phát huy hiệu quả rõ nhất khi cần phân biệt các khái niệm/loại gần giống nhau (như phân biệt các thiết kế nghiên cứu), chứ không phải mọi kiểu học đều như nhau.",
      inApp: "Vòng 'Trận Trùm' trên hành trình Leo đỉnh Langbiang trộn ngẫu nhiên các thiết kế nghiên cứu, lỗi overclaim và câu hỏi của nhiều Class để rèn phản xạ phân biệt."
    },
    {
      name: "Gamification — Trò chơi hoá có chừng mực",
      cite: "Sailer & Homner (2020)",
      how: "Phân tích gộp cho thấy trò chơi hoá mang lại tác động tích cực ở mức nhỏ đến vừa lên động lực và kết quả học tập — hữu ích như chất xúc tác chứ không thay thế được việc tự nhớ thật.",
      inApp: "Hành trình Leo đỉnh Langbiang CHỈ cộng điểm khi chị tự nhớ/tự nói/tự giải thích (không cộng khi chỉ đọc), có combo và huy hiệu khích lệ, và KHÔNG phạt khi nghỉ 1 ngày."
    }
  ],

  schedule: {
    "2026-12-14": {
      label: "Thứ 2, 14/12",
      focus: "Khởi động nhẹ & ôn Class 8",
      tasks: [
        "Đọc khung W-L-S trong Vòng nhận xét (5 phút)",
        "Đổ não 5 ý Class 8: Discourse Analysis & Corpus (10 phút)",
        "Ôn 10 thẻ nhớ đến hạn + 5 câu Luyện tai (20 phút)"
      ],
      busyTasks: [
        "Đổ não nhanh 3–5 ý Class 8 và ghép thử 1 câu W-L-S (15 phút)"
      ]
    },
    "2026-12-15": {
      label: "Thứ 3, 15/12",
      focus: "Gộp Introduction + RQ + Lit Review & ôn Class 7",
      tasks: [
        "Gộp phần Introduction + RQ + Literature Review vào 1 file proposal",
        "Đọc lại Bản đồ Class 7 (Ethnography & Reflexivity)",
        "Làm 5 tình huống Thám tử thiết kế"
      ],
      busyTasks: [
        "Gộp khung mục lục Introduction + RQ + Lit Review (15 phút)"
      ]
    },
    "2026-12-16": {
      label: "Thứ 4, 16/12",
      focus: "Design & Method + Implementation plan",
      tasks: [
        "Viết/rá soát phần Design & Method (quasi-experiment, 2 intact classes, ANCOVA, ICC)",
        "Hoàn thiện Implementation plan (lịch 10 tuần, teaching log, ethics)",
        "Nộp form Design & Method (nếu Classroom yêu cầu)"
      ],
      busyTasks: [
        "Rà đủ 5 mục Design & Method: IV, DV, 2 lớp nguyên vẹn, ANCOVA, Ethics (15 phút)"
      ]
    },
    "2026-12-17": {
      label: "Thứ 5, 17/12",
      focus: "Abstract final (≤250 từ) + Phần AB của chị",
      tasks: [
        "Chốt Abstract final ≤ 250 từ bằng công cụ đếm từ + kiểm đủ 5 phần Rubric 3",
        "Hoàn thiện 7–8 nguồn phần Annotated Bibliography của chị (chuẩn APA 7)",
        "Gửi phần AB lên nhóm để khớp đủ ≥ 20 nguồn"
      ],
      busyTasks: [
        "Dán Abstract vào công cụ đếm từ, chỉnh gọn ≤ 250 từ & đủ 5 mục Rubric 3 (15 phút)"
      ]
    },
    "2026-12-18": {
      label: "Thứ 6, 18/12",
      focus: "Chuẩn bị Class 9 (Mixed Methods & Action Research)",
      tasks: [
        "Đọc Bản đồ trước buổi Class 9 + trả lời 3 câu đoán trước",
        "Học 10 thẻ thuật ngữ Class 9 (triangulation, pragmatism, action research cycle...)",
        "Chuẩn bị sẵn 1 câu W trong Vòng nhận xét để mở miệng trên lớp"
      ],
      busyTasks: [
        "Đọc 5 ý chính Class 9 + ghép sẵn 1 câu W (What worked) (15 phút)"
      ]
    },
    "2026-12-19": {
      label: "Thứ 7, 19/12 — CLASS 9",
      focus: "Học Class 9 (19/12) + Nộp Abstract & Draft 1 + Đổ não",
      tasks: [
        "Nộp Abstract final (250 từ) & Proposal full draft 1",
        "Ghi mốc '? giờ:phút' trên lớp nếu có chỗ nghe lạc",
        "Tối về đổ não 5 ý Class 9 ngay khi còn nóng",
        "Đọc lướt Bản đồ Class 10 (Systematic Reviews) cho sáng mai"
      ],
      busyTasks: [
        "Nộp bài đúng hạn + đổ não 5 ý Class 9 trong 10 phút"
      ]
    },
    "2026-12-20": {
      label: "Chủ nhật, 20/12 — CLASS 10",
      focus: "Học Class 10 (Systematic Reviews) + Chốt AB nhóm",
      tasks: [
        "Tham gia Class 10 & Proposal workshop (2), ghi nhận góp ý của thầy và bạn",
        "Kiểm tra nộp Annotated Bibliography nhóm (≥20 nguồn) theo mốc Checklist",
        "Đổ não 5 ý Class 10 sau buổi học"
      ],
      busyTasks: [
        "Đổ não 5 ý Class 10 + ghi 3 gạch đầu dòng cần sửa trong Proposal (15 phút)"
      ]
    },
    "2026-12-21": {
      label: "Thứ 2, 21/12",
      focus: "Sửa Proposal theo góp ý Workshop",
      tasks: [
        "Sửa các điểm thầy và bạn góp ý cho Proposal (RQ, threats, ANCOVA, ethics)",
        "Rà soát lỗi nói quá (hedging: may, is expected to, suggests)",
        "Chạy vòng Bắt lỗi nói quá trong Thám tử thiết kế"
      ],
      busyTasks: [
        "Sửa 1 mục quan trọng nhất trong Proposal theo góp ý thầy (15 phút)"
      ]
    },
    "2026-12-22": {
      label: "Thứ 3, 22/12",
      focus: "Dựng bộ 14 Slide (15 phút)",
      tasks: [
        "Dựng 14 slide gọn chữ: Title (≤15 từ) → Problem & RQ → Lit/Gap & 3 trụ cột lý thuyết → Design (6/1 & 6/2) → 10-min Routine & 3-stage Scaffolding → Rubric 0–3 & 180 file S01 → ICC (≥.75) & ANCOVA (4 giả định) → Lịch 19 tuần (2027) & Ngân sách 685.000 VNĐ → Đạo đức & Limitations",
        "Kiểm tra chữ to rõ, không chép đoạn văn dài lên slide",
        "Khớp nhịp thời gian 15 phút (3' – 6' – 12' – 15') trên từng cụm slide"
      ],
      busyTasks: [
        "Chốt dàn ý 14 slide và 3 gạch đầu dòng mỗi slide (15 phút)"
      ]
    },
    "2026-12-23": {
      label: "Thứ 4, 23/12",
      focus: "Lời nói tiếng Anh B2 & bấm giờ 15 phút",
      tasks: [
        "Viết ghi chú lời nói (cue cards) tiếng Anh B2 ngắn gọn, tự nhiên cho 14 slide",
        "Tập Bài nói 30 giây che dần từ (100% → 30%) trong Phòng Bảo Vệ",
        "Chạy thử Đồng hồ thuyết trình 15 phút xem có kịp mốc 3' – 6' – 12' – 15' không"
      ],
      busyTasks: [
        "Tập thuộc Bài nói mở đầu 30 giây tới mức che 60% (15 phút)"
      ]
    },
    "2026-12-24": {
      label: "Thứ 5, 24/12",
      focus: "Luyện câu Hỏi – Đáp bảo vệ (10–15 phút Q&A)",
      tasks: [
        "Chạy 10 câu hỏi-đáp với Thầy Cú (đếm giờ 60 giây/câu)",
        "Ghi âm lại các câu khó: Why ANCOVA & 4 assumptions?, Why only colleague is 100% blind?, Budget 685k & 19-week 2027 plan?",
        "Đánh dấu các câu 'Chưa vững' để mai ôn lại"
      ],
      busyTasks: [
        "Luyện nói 3 câu hỏi-đáp quan trọng nhất với đồng hồ 60 giây (15 phút)"
      ]
    },
    "2026-12-25": {
      label: "Thứ 6, 25/12",
      focus: "Tổng duyệt 14 slide (15 phút) & quay video tự xem",
      tasks: [
        "Tập trình bày trọn 14 slide trong 15 phút lần 1 với Đồng hồ thuyết trình",
        "Tập lần 2 và quay video/ghi âm để kiểm tra tốc độ nói & ánh mắt",
        "Ôn lại các câu hỏi-đáp còn yếu trong Phòng Bảo Vệ (chuẩn bị cho Q&A 10–15 phút)"
      ],
      busyTasks: [
        "Chạy nhanh 1 lượt khớp 14 slide + 3 câu Q&A yếu nhất (15 phút)"
      ]
    },
    "2026-12-26": {
      label: "Thứ 7, 26/12 — CLASSES 11 & 12 (THUYẾT TRÌNH 1 & 2)",
      focus: "Nghe bạn trình bày & nhận xét theo W-L-S (Rubric 2)",
      tasks: [
        "Tham gia Classes 11–12, nghe bạn trình bày và ghi nhanh ý W-L-S vào Vòng nhận xét (lớp cùng chấm Rubric 2)",
        "Mở màn hình chữ to để phát biểu tự tin 1 lần (30–45 giây)",
        "Tối ngủ sớm giữ giọng, xem lại Bài nói 30 giây cho sáng mai Class 13"
      ],
      busyTasks: [
        "Ghép 1 lời nhận xét W-L-S để nói trong lớp + ngủ sớm trước ngày thi (15 phút)"
      ]
    },
    "2026-12-27": {
      label: "Chủ nhật, 27/12 — CLASS 13 (SÁNG) & CLASS 14 (CHIỀU)",
      focus: "Pinky trình bày sáng CN 27/12 (Class 13, lượt thứ 4): 14 slide (15') + 10–15' Q&A!",
      tasks: [
        "Khởi động giọng 2 phút bằng Bài nói 30 giây trước khi lên trình bày ở Class 13",
        "Trình bày 14 slide (15 phút) vững vàng theo mốc 3' – 6' – 12' – 15' + 10–15 phút Q&A bình tĩnh theo khung Câu ngắn → Lý do → Ví dụ",
        "Ghi lại toàn bộ góp ý của TS. Huỳnh Quang Minh và bạn học ngay sau khi xong để sửa trong 28/12–18/01/2027"
      ],
      busyTasks: [
        "Hít sâu, đọc lại 3 câu mở đầu 30 giây và ghi chép góp ý của thầy sau khi trình bày"
      ]
    },
    "2026-12-28": {
      label: "Thứ 2, 28/12 — CLASS 15 (ZOOM) & BẮT ĐẦU SỬA PROPOSAL",
      focus: "Tham gia Class 15 (Zoom 19:00–22:00) & tổng hợp góp ý buổi 27/12",
      tasks: [
        "Lập danh sách toàn bộ góp ý của thầy và lớp từ buổi thuyết trình 27/12",
        "Bắt đầu chỉnh sửa Proposal (RQ, Design, Limitations về người chấm, ANCOVA, lịch 2027)",
        "Tham gia Class 15 (Zoom tối 19:00–22:00) — nghe và góp ý cho các bạn cuối đợt"
      ],
      busyTasks: [
        "Chốt danh sách 3–5 điểm cần sửa trong Proposal sau buổi thuyết trình 27/12 (15 phút)"
      ]
    },
    "2026-12-29": {
      label: "Thứ 3, 29/12 — SỬA PROPOSAL (NGÀY 2)",
      focus: "Cập nhật nội dung chuyên môn & đối chiếu số liệu chốt",
      tasks: [
        "Chỉnh sửa các mục Literature Review, Method & Limitations theo góp ý ngày 27/12",
        "Đối chiếu khớp 100%: thang 0–3 (0–30), ~180 file mã S01, đồng nghiệp chỉ mù lớp/nhóm (blind to class only) (chị Hồng nêu Limitations), ICC ≥ .75, ANCOVA 4 giả định",
        "Rà lại lịch 19 tuần (15/02–25/06/2027) và kinh phí 685.000 VNĐ"
      ],
      busyTasks: [
        "Hoàn thành chỉnh sửa phần Method & Limitations trong Proposal (15 phút)"
      ]
    },
    "2026-12-30": {
      label: "Thứ 4, 30/12 — RÀ SOÁT APA 7 & HEDGING",
      focus: "Chuẩn hoá văn phong, bảng biểu & tài liệu tham khảo",
      tasks: [
        "Kiểm tra APA 7 (Pankeaw & Roungda 2026; Purba & Zaki 2021 theo PDF; Wood et al. 1976; Swain 1985; DeKeyser 2007)",
        "Rà soát ngôn ngữ thận trọng (hedging: may, is expected to, suggests), không overclaim",
        "Kiểm tra định dạng bảng biểu, chính tả và mục Ethics trước khi chốt bản FINAL"
      ],
      busyTasks: [
        "Rà APA 7 và lỗi hedging trong phần Expected Results & Limitations (15 phút)"
      ]
    },
    "2026-12-31": {
      label: "Thứ 5, 18/01/2027 — NỘP PROPOSAL FINAL (40%)",
      focus: "Nộp Proposal FINAL đúng hạn 18/01/2027 & khép lại môn RMAL!",
      tasks: [
        "Đọc lướt lần cuối toàn bộ Proposal FINAL để chắc chắn không còn lỗi trình bày",
        "Nộp Proposal FINAL trên Google Classroom và kiểm tra trạng thái 'Turned in'",
        "Sao lưu toàn bộ bài nộp + xuất file JSON tiến độ học từ ứng dụng, tự thưởng một buổi tối thảnh thơi!"
      ],
      busyTasks: [
        "Kiểm tra trạng thái 'Turned in' của Proposal FINAL trên Google Classroom (10 phút)"
      ]
    }
  },

  fallbackSchedule: {
    label: "Chế độ ôn duy trì (ngoài khoảng 14–18/01/2027)",
    focus: "Ôn thẻ giãn cách & giữ phản xạ tiếng Anh học thuật",
    tasks: [
      "Ôn hết thẻ nhớ đến hạn hôm nay trong phòng Thẻ Nhớ",
      "Luyện 5 câu nghe ở tốc độ mục tiêu trong phòng Luyện Tai",
      "Chơi 3 tình huống trong Thám Tử Thiết Kế để giữ phản xạ phương pháp"
    ],
    busyTasks: [
      "Bấm 'Bắt đầu 15 phút': 5 thẻ đến hạn → 3 câu nghe → 1 câu hỏi đáp"
    ]
  },

  classMaps: [
    {
      num: 1,
      date: "26/9",
      title: "Introduction & Research Ethics",
      titleVi: "Giới thiệu môn học & Đạo đức nghiên cứu",
      depth: "concise",
      readings: "P&P Ch. 14; M&R Ch. 10; Nguyen (2020) — Oral corrective feedback & ethical issues",
      bigQuestion: "Nghiên cứu ngôn ngữ có người tham gia (đặc biệt là học sinh nhỏ tuổi) cần tuân thủ những nguyên tắc đạo đức nào để bảo vệ họ?",
      keyPoints: [
        "Đạo đức nghiên cứu không chỉ là ký giấy xin phép mà là quá trình tôn trọng người tham gia xuyên suốt nghiên cứu.",
        "Ba nguyên tắc đạo đức nền tảng: tôn trọng con người (respect for persons), tối đa hoá lợi ích và giảm tác hại (beneficence/non-maleficence), công bằng (justice). Consent và bảo mật là các biện pháp thực hiện.",
        "Với học sinh THCS (11–15 tuổi): bắt buộc có cả sự đồng ý của phụ huynh (parental consent) và sự đồng thuận của học sinh (student assent).",
        "Nguyen (2020) nhấn mạnh khoảng cách giữa nguyên tắc đạo đức phổ quát (universal principles) và bối cảnh văn hoá Việt Nam (quan hệ thầy-trò, nể nang).",
        "Điểm bài kiểm tra nghiên cứu không được ảnh hưởng đến điểm học tập chính thức của học sinh."
      ],
      terms: [
        { term: "informed consent", vi: "sự đồng ý có hiểu biết (phụ huynh/người lớn)" },
        { term: "assent", vi: "sự đồng thuận của trẻ em/học sinh dưới 18 tuổi" },
        { term: "confidentiality", vi: "bảo mật thông tin cá nhân" },
        { term: "anonymity", vi: "ẩn danh hoàn toàn" },
        { term: "ethical clearance", vi: "phê duyệt đạo đức nghiên cứu" },
        { term: "voluntary participation", vi: "tham gia tự nguyện, được quyền rút lui" },
        { term: "power relation", vi: "quan hệ quyền lực (giáo viên – học sinh)" },
        { term: "non-maleficence", vi: "nguyên tắc không gây hại" },
        { term: "data coding", vi: "mã hoá dữ liệu (thay tên bằng mã số)" },
        { term: "original work", vi: "bài làm gốc tự thực hiện (quy định AI)" }
      ],
      predictions: [
        {
          q: "Nếu chị là giáo viên chủ nhiệm lớp 6 và muốn nghiên cứu chính lớp mình, rủi ro đạo đức lớn nhất là gì?",
          hint: "Quan hệ quyền lực (power relation): học sinh hoặc phụ huynh có thể ngại từ chối vì sợ ảnh hưởng điểm số. Giải pháp là giải thích rõ bài đo không tính điểm học và được quyền rút lui."
        },
        {
          q: "Khác nhau giữa 'informed consent' và 'assent' khi nghiên cứu lớp 6 là gì?",
          hint: "Phụ huynh/người giám hộ ký 'informed consent' về mặt pháp lý; học sinh 11–12 tuổi bày tỏ 'assent' (đồng thuận theo cách hiểu phù hợp lứa tuổi)."
        },
        {
          q: "Vì sao không nên lưu tên thật của học sinh trên file ghi âm bài nói?",
          hint: "Để đảm bảo tính bảo mật (confidentiality): cần mã hoá thành S01, S02… và lưu riêng danh sách đối chiếu."
        }
      ]
    },
    {
      num: 2,
      date: "7/11",
      title: "Paradigms, Designs & Research Questions",
      titleVi: "Hệ hình nghiên cứu, Thiết kế & Câu hỏi nghiên cứu",
      depth: "concise",
      readings: "P&P Ch. 1 & Ch. 15; To (2018) — Linguistic complexity in Vietnamese textbooks",
      bigQuestion: "Thế giới quan (paradigm) của nhà nghiên cứu định hình câu hỏi nghiên cứu (RQ) và cách chọn thiết kế như thế nào?",
      keyPoints: [
        "Paradigm gồm bản thể luận (ontology: thực tại là gì) và nhận thức luận (epistemology: làm sao biết được thực tại).",
        "Ba paradigm hay gặp: Postpositivism (thực tại khách quan nhưng đo không bao giờ hoàn hảo → hay đi với định lượng), Constructivism/Interpretivism (ý nghĩa được kiến tạo qua trải nghiệm → định tính), Pragmatism (ưu tiên giải quyết vấn đề thực tiễn → hỗn hợp).",
        "Câu hỏi nghiên cứu (RQ) phải cụ thể, trả lời được bằng dữ liệu (researchable), và khớp chặt với thiết kế.",
        "Một đề cương tốt có sự nhất quán (alignment): Problem → RQ → Paradigm → Design → Instruments → Analysis.",
        "To (2018) minh hoạ việc phân tích độ phức tạp ngôn ngữ trong sách giáo khoa tiếng Anh phổ biến ở Việt Nam."
      ],
      terms: [
        { term: "paradigm", vi: "hệ hình nghiên cứu (thế giới quan)" },
        { term: "postpositivism", vi: "hậu thực chứng (đo khách quan nhưng chấp nhận sai số)" },
        { term: "constructivism", vi: "thuyết kiến tạo (nhiều góc nhìn chủ quan)" },
        { term: "pragmatism", vi: "thuyết thực dụng (chọn công cụ phù hợp câu hỏi)" },
        { term: "research question (RQ)", vi: "câu hỏi nghiên cứu" },
        { term: "hypothesis", vi: "giả thuyết nghiên cứu" },
        { term: "ontology", vi: "bản thể luận (bản chất của thực tại)" },
        { term: "epistemology", vi: "nhận thức luận (cách tiếp cận tri thức)" },
        { term: "research proposal", vi: "đề cương nghiên cứu" },
        { term: "annotated bibliography", vi: "danh mục tài liệu có chú giải" }
      ],
      predictions: [
        {
          q: "Vì sao đề tài đo điểm nói lớp 6 của chị chọn Postpositivism chứ không chọn Positivism tuyệt đối?",
          hint: "Vì trong lớp học thật, đo lường hành vi con người không bao giờ chính xác tuyệt đối 100%; postpositivism thừa nhận sai số, cố kiểm soát tối đa và báo cáo giới hạn trung thực."
        },
        {
          q: "Câu hỏi 'Is English important for Grade 6 students?' có phải một RQ tốt không?",
          hint: "Không — quá rộng và kiểu Có/Không. RQ tốt cần nêu rõ đối tượng, biến số hoặc hiện tượng cụ thể đo được (như câu hỏi về 10-minute sentence-frame routine trong 10 tuần)."
        },
        {
          q: "Trong đề cương, RQ nên đặt ra trước hay sau khi chọn phương pháp phân tích?",
          hint: "Đặt ra trước! Câu hỏi nghiên cứu dẫn dắt việc chọn thiết kế và công cụ thu thập dữ liệu, không làm ngược lại."
        }
      ]
    },
    {
      num: 3,
      date: "14/11",
      title: "Quantitative & Qualitative Designs",
      titleVi: "Thiết kế Định lượng & Định tính",
      depth: "concise",
      readings: "P&P Ch. 2–3; Dang (2026) — Reading anxiety (mixed); Nguyen & Hamid (2019) — Language choice & identity",
      bigQuestion: "Định lượng và định tính khác nhau ở mục tiêu, dữ liệu và tiêu chí chất lượng ra sao?",
      keyPoints: [
        "Định lượng (Quantitative): kiểm định mối quan hệ hoặc tác động giữa các biến bằng con số và thống kê; mẫu thường lớn hơn; hướng đến khả năng khái quát.",
        "Định tính (Qualitative): khám phá sâu ý nghĩa, trải nghiệm, bản sắc trong bối cảnh tự nhiên qua phỏng vấn, quan sát, văn bản; không nhằm khái quát thống kê.",
        "Định lượng đánh giá chất lượng bằng reliability (độ tin cậy) và validity (độ giá trị); định tính thường dùng trustworthiness (credibility, transferability, dependability, confirmability).",
        "Lọc tài liệu cho Literature Review cần chiến lược tìm kiếm và tiêu chí chọn/loại rõ ràng (inclusion/exclusion criteria).",
        "Dang (2026) và Nguyen & Hamid (2019) cho thấy cùng bối cảnh Việt Nam nhưng câu hỏi khác nhau sẽ chọn phương pháp khác nhau."
      ],
      terms: [
        { term: "quantitative research", vi: "nghiên cứu định lượng" },
        { term: "qualitative research", vi: "nghiên cứu định tính" },
        { term: "variable", vi: "biến số" },
        { term: "generalizability", vi: "khả năng khái quát hoá" },
        { term: "trustworthiness", vi: "độ tin cậy của nghiên cứu định tính" },
        { term: "inclusion criteria", vi: "tiêu chí đưa vào (chọn tài liệu/mẫu)" },
        { term: "exclusion criteria", vi: "tiêu chí loại trừ" },
        { term: "abstract", vi: "bản tóm tắt nghiên cứu" },
        { term: "literature review", vi: "tổng quan tài liệu" },
        { term: "transferability", vi: "khả năng chuyển giao sang bối cảnh tương tự" }
      ],
      predictions: [
        {
          q: "Nếu muốn biết HS lớp 6 CẢM THẤY thế nào khi bị gọi nói tiếng Anh, nên chọn định lượng hay định tính?",
          hint: "Định tính (phỏng vấn sâu, nhật ký học tập) phù hợp để hiểu cảm xúc, lý do và trải nghiệm bên trong."
        },
        {
          q: "Nếu muốn kiểm tra một thói quen dạy học 10 phút có làm TĂNG điểm nói câu đầy đủ hay không, nên chọn hướng nào?",
          hint: "Định lượng (cụ thể là bán thực nghiệm đo pre/post-test và so sánh nhóm)."
        },
        {
          q: "Khi tìm bài báo cho Literature Review, vì sao phải ghi rõ inclusion/exclusion criteria?",
          hint: "Để người đọc thấy chị chọn tài liệu có hệ thống, minh bạch, tránh chọn ngẫu hứng chỉ để chiều ý mình."
        }
      ]
    },
    {
      num: 4,
      date: "29/11",
      title: "Experimental Design",
      titleVi: "Thiết kế Thực nghiệm & Bán thực nghiệm",
      depth: "concise",
      readings: "P&P Ch. 6; M&R Ch. 11; Nguyen (2026) — Appraisal framework instruction (bài LAD của nhóm chị!)",
      bigQuestion: "Làm sao thiết kế một can thiệp lớp học đủ chặt chẽ để lập luận về tác động (effect) khi không thể chia ngẫu nhiên từng học sinh?",
      keyPoints: [
        "True experiment có phân nhóm ngẫu nhiên (random assignment) ở cấp cá nhân hoặc cấp cụm/lớp; Quasi-experiment thiếu phân bổ ngẫu nhiên vào điều kiện. Intact classes tự nó không quyết định loại thiết kế.",
        "Cấu trúc kinh điển: Pre-test → Intervention (nhóm thực nghiệm EG) vs. Comparison/Control (CG) → Post-test (và lý tưởng là có Delayed post-test).",
        "Kiểm soát sai lệch ban đầu giữa 2 lớp nguyên vẹn bằng ANCOVA (lấy điểm pre-test làm covariate) và báo cáo cả p-value lẫn effect size (ví dụ partial η²).",
        "Các mối đe doạ internal validity hay gặp: selection bias, maturation, testing/practice effect, attrition, diffusion, researcher/rater bias.",
        "Nguyen (2026) dạy khung Appraisal cho SV đại học Việt Nam là ví dụ gần sát với thiết kế quasi-experimental pre/post-test + ANCOVA + ICC."
      ],
      terms: [
        { term: "quasi-experiment", vi: "thiết kế bán thực nghiệm" },
        { term: "true experiment", vi: "thực nghiệm thật (có chia ngẫu nhiên)" },
        { term: "intact classes", vi: "các lớp nguyên vẹn do trường xếp sẵn" },
        { term: "independent variable (IV)", vi: "biến độc lập (can thiệp dạy học)" },
        { term: "dependent variable (DV)", vi: "biến phụ thuộc (điểm đầu ra được đo)" },
        { term: "covariate", vi: "biến đồng biến (điểm pre-test trong ANCOVA)" },
        { term: "ANCOVA", vi: "phân tích hiệp phương sai" },
        { term: "effect size", vi: "độ lớn hiệu ứng (chênh lệch lớn cỡ nào)" },
        { term: "internal validity", vi: "độ giá trị nội tại (kết luận tác động có vững không)" },
        { term: "ICC", vi: "hệ số tương quan nội lớp (độ nhất quán người chấm)" }
      ],
      predictions: [
        {
          q: "Tại sao trong bán thực nghiệm 2 lớp có sẵn, ANCOVA lại tốt hơn t-test thông thường?",
          hint: "Vì 2 lớp nguyên vẹn có thể chênh trình độ ngay từ đầu; ANCOVA dùng điểm pre-test làm covariate để so sánh công bằng hơn."
        },
        {
          q: "Làm sao giảm lỗi 'practice effect' (HS làm tốt hơn chỉ vì quen đề cũ) giữa pre-test và post-test?",
          hint: "Dùng 2 đề song song (parallel forms) tương đương độ khó và cấu trúc, thay vì lặp nguyên xi 1 đề."
        },
        {
          q: "Nếu lớp đối chứng cũng tăng điểm sau 10 tuần, điều đó có nghĩa can thiệp vô tác dụng không?",
          hint: "Chưa chắc! Cả hai lớp đều lớn lên và học thêm chương trình chính khoá (maturation). Cần xem nhóm thực nghiệm có tăng NHIỀU HƠN đáng kể so với nhóm đối chứng không."
        }
      ]
    },
    {
      num: 5,
      date: "5/12",
      title: "Survey Design",
      titleVi: "Thiết kế Khảo sát (Bảng hỏi)",
      depth: "concise",
      readings: "P&P Ch. 5; Trang (2025) — Validation of a Vietnamese questionnaire on English learning investment",
      bigQuestion: "Làm sao thiết kế và thẩm định (validate) một bảng hỏi để kết quả thực sự đo đúng điều nhà nghiên cứu muốn đo?",
      keyPoints: [
        "Survey phù hợp để thu thập thái độ, niềm tin, tần suất thói quen của mẫu lớn một cách hiệu quả.",
        "Câu hỏi bảng hỏi cần tránh: hỏi gộp 2 ý (double-barreled), dẫn dụ (leading), thuật ngữ khó hiểu hoặc phủ định kép.",
        "Khi dịch hoặc điều chỉnh bảng hỏi sang tiếng Việt cần kiểm định lại độ tin cậy (Cronbach's alpha) và độ giá trị cấu trúc (construct validity), như Trang (2025).",
        "Bắt buộc chạy thử (piloting) trên nhóm tương tự trước khi phát chính thức.",
        "Hạn chế cố hữu của survey: dữ liệu tự báo cáo (self-report bias) và xu hướng trả lời cho đẹp lòng (social desirability bias)."
      ],
      terms: [
        { term: "survey design", vi: "thiết kế khảo sát" },
        { term: "questionnaire", vi: "bảng câu hỏi khảo sát" },
        { term: "Likert scale", vi: "thang đo Likert (1–5 mức độ đồng ý)" },
        { term: "piloting", vi: "chạy thử công cụ đo trước khi dùng chính thức" },
        { term: "Cronbach's alpha", vi: "hệ số tin cậy nhất quán nội tại của bảng hỏi" },
        { term: "construct validity", vi: "độ giá trị cấu trúc (đo đúng khái niệm)" },
        { term: "double-barreled item", vi: "câu hỏi gộp 2 ý gây nhiễu" },
        { term: "social desirability bias", vi: "thiên lệch trả lời theo điều xã hội thích nghe" },
        { term: "response rate", vi: "tỷ lệ phản hồi bảng hỏi" },
        { term: "sampling", vi: "chọn mẫu nghiên cứu" }
      ],
      predictions: [
        {
          q: "Câu hỏi 'Do you enjoy English lessons and find the textbook easy?' có lỗi gì?",
          hint: "Lỗi double-barreled (hỏi gộp 2 ý): học sinh có thể thích tiết học nhưng thấy sách khó, không biết chọn Đồng ý hay Không đồng ý."
        },
        {
          q: "Nếu chị dùng bảng hỏi tự đánh giá thay vì thi nói 1-1 cho đề tài lớp 6, hạn chế lớn nhất là gì?",
          hint: "Self-report bias: học sinh nghĩ mình nói câu đầy đủ nhưng thực tế chưa chắc làm được — thi nói 1-1 ghi âm đo năng lực thực tế chính xác hơn."
        },
        {
          q: "Vì sao phải pilot bảng hỏi hoặc bài kiểm tra ở một lớp 6 khác trước khi chạy thật?",
          hint: "Để phát hiện câu hỏi tối nghĩa, kiểm tra độ khó, thời lượng và sửa kịp trước khi thu dữ liệu chính thức."
        }
      ]
    },
    {
      num: 6,
      date: "6/12",
      title: "Case Studies & Grounded Theory",
      titleVi: "Nghiên cứu Trường hợp & Lý thuyết Nền",
      depth: "concise",
      readings: "P&P Ch. 7; M&R Ch. 12 & 22; Le & Pham (2024) — Ethical dimensions in EFL teaching",
      bigQuestion: "Khi nào ta cần đào sâu một vài trường hợp cụ thể (Case Study) hoặc xây lý thuyết mới từ chính dữ liệu (Grounded Theory)?",
      keyPoints: [
        "Case study nghiên cứu sâu một 'hệ thống có ranh giới' (bounded system: 1 HS, 1 lớp, 1 trường) trong bối cảnh thật, thường kết hợp nhiều nguồn dữ liệu (phỏng vấn, quan sát, bài làm).",
        "Case study mạnh về chiều sâu ('how' & 'why') nhưng không nhằm khái quát thống kê; thay vào đó hướng tới analytic generalization / transferability.",
        "Grounded theory (GT) không bắt đầu bằng việc kiểm định lý thuyết có sẵn, mà xây dựng lý thuyết mới nổi lên từ dữ liệu qua mã hoá từng vòng.",
        "Quy trình cốt lõi của GT: so sánh liên tục (constant comparison), chọn mẫu lý thuyết (theoretical sampling), mã hoá mở → trục → chọn lọc (theo truyền thống Strauss & Corbin) cho tới khi bão hoà lý thuyết (theoretical saturation).",
        "Le & Pham (2024) khai thác góc nhìn đạo đức của giảng viên tiếng Anh Việt Nam theo hướng định tính."
      ],
      terms: [
        { term: "case study", vi: "nghiên cứu trường hợp" },
        { term: "bounded system", vi: "hệ thống có ranh giới rõ (1 lớp, 1 người, 1 trường)" },
        { term: "grounded theory", vi: "lý thuyết nền (xây lý thuyết từ dữ liệu)" },
        { term: "open coding", vi: "mã hoá mở (gắn nhãn ban đầu cho dữ liệu)" },
        { term: "axial coding", vi: "mã hoá trục (nối các nhóm mã liên quan)" },
        { term: "constant comparison", vi: "so sánh liên tục giữa dữ liệu mới và cũ" },
        { term: "data saturation", vi: "bão hoà dữ liệu (thu thêm không ra ý mới)" },
        { term: "theoretical sampling", vi: "chọn mẫu theo hướng lý thuyết đang nổi lên" },
        { term: "thick description", vi: "mô tả dày, giàu chi tiết bối cảnh" },
        { term: "purposive sampling", vi: "chọn mẫu có chủ đích" }
      ],
      predictions: [
        {
          q: "Theo dõi sâu 2 học sinh lớp 6 rất rụt rè trong 1 học kỳ qua phỏng vấn, quan sát và vở ghi là thiết kế gì?",
          hint: "Case study (nghiên cứu trường hợp): tập trung sâu vào 2 trường hợp có ranh giới rõ với nhiều nguồn dữ liệu."
        },
        {
          q: "Điểm khác biệt cốt lõi của Grounded Theory so với nghiên cứu định tính thông thường là gì?",
          hint: "Mục tiêu cuối cùng của GT là tạo ra một mô hình/lý thuyết giải thích quy trình từ dưới lên (từ dữ liệu), dùng constant comparison và theoretical sampling."
        },
        {
          q: "Một bạn nói 'Case study 1 lớp không có giá trị vì không khái quát được cho cả nước' — nhận xét này đúng hay sai?",
          hint: "Chưa đúng về mục tiêu! Case study không nhằm khái quát thống kê mà nhằm hiểu sâu cơ chế và cung cấp mô tả dày để giáo viên ở bối cảnh tương tự tham khảo (transferability)."
        }
      ]
    },
    {
      num: 7,
      date: "12/12",
      title: "Ethnography",
      titleVi: "Nghiên cứu Dân tộc học",
      depth: "concise",
      readings: "P&P Ch. 8; M&R Ch. 13; Dang-Tran et al. (2026) — Collaborative autoethnography of 3 language teachers",
      bigQuestion: "Làm sao hiểu được văn hoá thực sự của một lớp học hay cộng đồng ngôn ngữ từ góc nhìn 'người trong cuộc'?",
      keyPoints: [
        "Ethnography đòi hỏi nhà nghiên cứu đắm mình dài hạn (prolonged engagement) trong cộng đồng để hiểu quy tắc ngầm, văn hoá và thực hành ngôn ngữ.",
        "Công cụ chủ đạo: quan sát tham dự (participant observation), ghi chép thực địa (field notes), phỏng vấn tự nhiên và thu thập hiện vật.",
        "Phân biệt góc nhìn emic (người trong cuộc) và etic (người ngoài cuộc quan sát/phân tích).",
        "Reflexivity (tính phản tư) là bắt buộc: nhà nghiên cứu phải soi lại vị thế, định kiến của chính mình ảnh hưởng thế nào đến dữ liệu.",
        "Dang-Tran et al. (2026) là nghiên cứu tự dân tộc học hợp tác (collaborative autoethnography) của 3 giáo viên ngôn ngữ Việt Nam."
      ],
      terms: [
        { term: "ethnography", vi: "nghiên cứu dân tộc học" },
        { term: "autoethnography", vi: "tự dân tộc học (phân tích trải nghiệm chính mình)" },
        { term: "reflexivity", vi: "tính phản tư (ý thức về vai trò & thiên kiến của mình)" },
        { term: "participant observation", vi: "quan sát tham dự" },
        { term: "field notes", vi: "ghi chép thực địa" },
        { term: "emic perspective", vi: "góc nhìn người trong cuộc" },
        { term: "etic perspective", vi: "góc nhìn người ngoài cuộc" },
        { term: "prolonged engagement", vi: "gắn bó dài hạn tại thực địa" },
        { term: "positionality", vi: "vị thế xã hội/nghề nghiệp của nhà nghiên cứu" },
        { term: "member checking", vi: "kiểm chứng lại diễn giải với người tham gia" }
      ],
      predictions: [
        {
          q: "Chỉ vào dự giờ một lớp học đúng 1 tiết 45 phút rồi viết bài về văn hoá lớp học — đó có phải Ethnography không?",
          hint: "Không! Ethnography đòi hỏi gắn bó dài hạn (prolonged engagement) để hiểu văn hoá và thực hành tự nhiên, không thể làm trong 1 tiết."
        },
        {
          q: "Vì sao 'reflexivity' (tính phản tư) lại tối quan trọng trong Ethnography?",
          hint: "Vì chính nhà nghiên cứu là công cụ thu thập và diễn giải dữ liệu; cần minh bạch vai trò, niềm tin của bản thân để tăng tính tin cậy."
        },
        {
          q: "Góc nhìn 'emic' trong lớp học tiếng Anh nghĩa là góc nhìn của ai?",
          hint: "Góc nhìn của chính người trong cuộc — tức học sinh và giáo viên sống trong văn hoá lớp học đó."
        }
      ]
    },
    {
      num: 8,
      date: "13/12",
      title: "Discourse Analysis & Corpus-Based Research",
      titleVi: "Phân tích Diễn ngôn & Nghiên cứu Ngữ liệu (Corpus)",
      depth: "concise",
      readings: "P&P Ch. 12; M&R Ch. 17; Nguyen (2018) — Corpus-based study on hedges by Vietnamese vs. native English authors",
      bigQuestion: "Ngôn ngữ trong ngữ cảnh thật (diễn ngôn) và mẫu lặp lại trên kho văn bản lớn (corpus) tiết lộ điều gì khác nhau?",
      keyPoints: [
        "SFL (Halliday) chia 3 siêu chức năng (metafunctions): Ideational (field — nói về cái gì), Interpersonal (tenor, mood — quan hệ/thái độ người nói), Textual (mode — tổ chức văn bản, Theme/Rheme).",
        "CDA (Phân tích diễn ngôn phê phán) phân tích 3 tầng: Text (văn bản) → Discursive practice (cách tạo & tiếp nhận) → Social practice (quyền lực, hệ tư tưởng xã hội).",
        "Corpus-based research dùng máy tính quét kho văn bản lớn để xem frequency (tần suất), concordance/KWIC (từ trong ngữ cảnh), collocation (kết hợp từ), semantic prosody (sắc thái ngữ nghĩa đi kèm) và n-grams.",
        "Đánh đổi cốt lõi: DA sâu – định tính – mẫu nhỏ (rủi ro cherry-picking, chọn ví dụ hợp ý); Corpus rộng – định lượng – khách quan hơn nhưng dễ mất ngữ cảnh sâu.",
        "Nguyen (2018) dùng corpus so sánh cách dùng từ rào đón (hedges) giữa tác giả Việt Nam và tác giả bản ngữ."
      ],
      terms: [
        { term: "discourse analysis (DA)", vi: "phân tích diễn ngôn" },
        { term: "SFL (3 metafunctions)", vi: "Ngữ pháp chức năng hệ thống: ideational, interpersonal, textual" },
        { term: "Critical Discourse Analysis (CDA)", vi: "phân tích diễn ngôn phê phán (text – discursive – social practice)" },
        { term: "corpus", vi: "kho ngữ liệu điện tử đại diện" },
        { term: "concordance / KWIC", vi: "dòng ngữ cảnh (Key Word In Context)" },
        { term: "collocation", vi: "cụm từ thường đi cùng nhau" },
        { term: "semantic prosody", vi: "sắc thái ngữ nghĩa tích cực/tiêu cực lan toả từ từ đi kèm" },
        { term: "n-grams", vi: "chuỗi n từ xuất hiện liên tiếp thường xuyên" },
        { term: "cherry-picking", vi: "chọn ví dụ thiên vị cho khớp lập luận mình muốn" },
        { term: "hedging", vi: "ngôn ngữ rào đón, thận trọng học thuật" }
      ],
      predictions: [
        {
          q: "Trong SFL của Halliday, việc giáo viên dùng câu mệnh lệnh ('Sit down!') thay vì đề nghị ('Could you sit down?') thuộc siêu chức năng nào?",
          hint: "Interpersonal metafunction (tenor, mood): thể hiện vai vế, khoảng cách và thái độ giữa người nói và người nghe."
        },
        {
          q: "Rủi ro lớn nhất của Discourse Analysis mẫu nhỏ và của Corpus mẫu lớn là gì?",
          hint: "DA mẫu nhỏ dễ bị cherry-picking (chỉ nhặt trích dẫn ủng hộ ý mình); Corpus rộng dễ bị mất ngữ cảnh xã hội và sắc thái giao tiếp cụ thể."
        },
        {
          q: "Nếu muốn biết cụm từ 'I think that' xuất hiện bao nhiêu lần trong 500 bài luận HS Việt Nam, chị dùng công cụ gì trong corpus?",
          hint: "Frequency (tần suất) kết hợp n-grams (chuỗi 3 từ) và concordance/KWIC để xem cách dùng trong câu."
        }
      ]
    },
    {
      num: 9,
      date: "19/12",
      title: "Mixed Methods & Action Research",
      titleVi: "Phương pháp Hỗn hợp & Nghiên cứu Hành động",
      depth: "deep",
      readings: "P&P Ch. 4 & Ch. 11; M&R Ch. 15 & Ch. 18; Dinh et al. (2025) — Acceptance of AI tools, communication strategies & vocabulary adaptation among Vietnamese English majors",
      bigQuestion: "Khi nào cần kết hợp định lượng + định tính (Mixed Methods), và làm sao giáo viên tự nghiên cứu để cải thiện ngay lớp mình (Action Research)?",
      keyPoints: [
        "Mixed Methods (Pragmatism — dùng công cụ phù hợp giải quyết vấn đề) có 5 lý do kết hợp: Triangulation (kiểm chứng chéo), Complementarity (bổ trợ), Development (bước 1 giúp thiết kế bước 2), Initiation (khơi gợi mâu thuẫn mới), Expansion (mở rộng phạm vi).",
        "4 chiều thiết kế Mixed Methods (theo bài giảng Class 9): (1) Strands (ít nhất 2 nhánh QUAN & QUAL), (2) Timing (Concurrent song song vs. Sequential nối tiếp: Exploratory QUAL→QUAN hoặc Explanatory QUAN→QUAL), (3) Weighting (Equal cân bằng vs. Unequal ưu tiên 1 nhánh), (4) Mixing (Combining, Connecting, hay Merging dữ liệu).",
        "Action Research (Transformative paradigm — tạo ra thay đổi) có 3 chiều cốt lõi: (1) Context (bối cảnh lớp học/cơ quan), (2) Agents (giáo viên, người học, nhà quản lý), (3) Issue (vấn đề cần giải quyết); vận hành theo chu trình vòng lặp: Plan → Act → Observe → Reflect → quay lại Plan.",
        "Khác biệt với Experimental: Experimental thử trên 2 nhóm (can thiệp vs. đối chứng) để kiểm định mối quan hệ giữa phương pháp và kết quả; Action Research đề xuất giải pháp cho vấn đề ngay trong bối cảnh thực tế và đánh giá giải pháp đó hoạt động ra sao.",
        "Hướng dẫn viết Proposal (Workshop Class 9): Tiêu đề tối đa ≤ 15 từ, chính xác, tránh từ mơ hồ như 'perception' (trong Problem Statement & RQ phải nói rõ đo/ghi nhận 'perception' bằng cách nào). Nhắc nộp abstract tới hội thảo/workshop/symposium và báo lại kết quả chấp nhận."
      ],
      comparisonTable: {
        title: "Bảng so sánh Mixed Methods vs. Action Research vs. Experimental (theo ghi âm Class 9)",
        headers: ["Tiêu chí", "Mixed Methods", "Action Research", "Experimental"],
        rows: [
          [
            "Hệ hình nền tảng",
            "Pragmatism (Thực dụng — giải quyết vấn đề bằng công cụ phù hợp)",
            "Transformative paradigm (Chuyển hoá — tạo ra sự thay đổi)",
            "Positivism / Postpositivism (Kiểm định quan hệ bằng đo lường)"
          ],
          [
            "Mục tiêu (Goal)",
            "Hiểu toàn diện hiện tượng (comprehensive understanding)",
            "Tạo ra thay đổi tích cực trong bối cảnh thực tế",
            "Kiểm định mối quan hệ / hiệu quả bằng cách so sánh các điều kiện"
          ],
          [
            "Vai trò người nghiên cứu",
            "Người quan sát, phân tích, thiết kế (observer, analyst, designer)",
            "Người tham gia trực tiếp / tác nhân tạo thay đổi (participant, agent)",
            "Người thiết kế & kiểm soát điều kiện can thiệp – đối chứng"
          ],
          [
            "Quy trình (Sequence)",
            "Tuyến tính (linear): Concurrent (song song) hoặc Sequential (nối tiếp)",
            "Vòng tròn xoắn ốc (circular): Plan → Act → Observe → Reflect → Plan",
            "Tuyến tính có cấu trúc: Pre-test → Can thiệp / Đối chứng → Post-test"
          ],
          [
            "Tiêu chí Rigor / Validity",
            "Độ mạnh từng nhánh (QUAN & QUAL) và mức độ tích hợp (integration)",
            "Triangulation (nhiều nguồn/cách đo), thử nghiệm thực tế (practical testing), tương thích bối cảnh (compatibility)",
            "Kiểm soát nhiễu, độ tin cậy phép đo (reliability) & độ giá trị (internal/external)"
          ]
        ]
      },
      terms: [
        { term: "mixed methods research", vi: "nghiên cứu phương pháp hỗn hợp (tích hợp QUAN + QUAL)" },
        { term: "pragmatism", vi: "thuyết thực dụng (hệ hình của Mixed Methods)" },
        { term: "4 MM dimensions (Strands–Timing–Weighting–Mixing)", vi: "4 chiều thiết kế MM: nhánh, thời điểm, trọng số, cách tích hợp" },
        { term: "concurrent vs. sequential (explanatory / exploratory)", vi: "song song vs. nối tiếp (QUAN→QUAL giải thích / QUAL→QUAN khám phá)" },
        { term: "triangulation & complementarity", vi: "tam giác hoá (kiểm chứng chéo) & bổ trợ lẫn nhau" },
        { term: "transformative paradigm", vi: "hệ hình chuyển hoá (hướng tới tạo thay đổi — gắn với AR)" },
        { term: "3 AR dimensions (Context–Agents–Issue)", vi: "3 chiều Action Research: bối cảnh, tác nhân tham gia, vấn đề" },
        { term: "AR cycle (Plan–Act–Observe–Reflect)", vi: "chu trình vòng tròn lặp: Lập kế hoạch – Hành động – Quan sát – Phản tư" },
        { term: "AR rigor (triangulation, practical testing, compatibility)", vi: "tiêu chí chặt chẽ của AR: đối chiếu nguồn, thử thực tế, tương thích bối cảnh" },
        { term: "title ≤ 15 words & operationalizing 'perception'", vi: "quy tắc tiêu đề ≤ 15 từ, tránh từ mơ hồ, nói rõ cách đo/ghi nhận" }
      ],
      predictions: [
        {
          q: "Nếu một nghiên cứu phát bảng hỏi rồi phỏng vấn thêm 5 HS nhưng hai phần viết rời rạc không liên kết gì với nhau — đó có phải Mixed Methods tốt không?",
          hint: "Không! Mixed Methods thực thụ phải có lý do kết hợp rõ ràng (rationale) và tích hợp kết quả (integration/mixing: combining, connecting hoặc merging) — ví dụ dùng phỏng vấn để giải thích vì sao điểm số ở bảng hỏi cao hay thấp."
        },
        {
          q: "Đề tài lớp 6 của chị (quasi-experiment 2 lớp) khác gì với Action Research nếu chị cũng tự dạy lớp mình?",
          hint: "Quasi-experiment của chị so sánh 2 nhóm (thực nghiệm vs. đối chứng) để kiểm định hiệu quả của routine bằng ANCOVA. Action Research không kiểm định so sánh 2 nhóm như thực nghiệm mà đề xuất giải pháp cho vấn đề ngay trong bối cảnh thực tế theo chu trình tròn Plan→Act→Observe→Reflect."
        },
        {
          q: "Theo thầy Minh ở Workshop Class 9, vì sao nên tránh từ mơ hồ như 'perception' trong tiêu đề và RQ, và tiêu đề nên dài tối đa bao nhiêu từ?",
          hint: "Tiêu đề tối đa ≤ 15 từ và tránh từ chung chung như 'perception' nếu không nói rõ đo hay ghi nhận bằng gì. Tiêu đề của chị (12 từ): 'Effects of a Sentence-Frame Speaking Routine on Grade 6 Students’ Complete-Sentence Answers' — đạt chuẩn ≤ 15 từ!"
        }
      ]
    },
    {
      num: 10,
      date: "20/12",
      title: "Systematic Reviews & Meta-Analysis (Slide + Ghi âm thầy Minh 20/12)",
      titleVi: "Tổng quan Hệ thống, Phân tích Gộp & Tổng hợp Định tính (Đầy đủ lời giảng 20/12)",
      depth: "deep",
      readings: "P&P Ch. 13; M&R Ch. 19; Gough, Oliver, & Thomas (UCL); Ngo, Bui, Nguyen & Huynh (2025) — Bridging or breaking? Generative AI & equity in foreign language education (Group E)",
      bigQuestion: "3 câu hỏi thầy Minh viết trên bảng sáng 20/12: (1) Research syntheses / Systematic reviews là gì? (2) Meta-analyses là gì? (3) Chúng khác gì với Traditional literature review?",
      keyPoints: [
        "Primary vs. Secondary Research cho Luận văn MA/PhD: Hầu hết các trường ĐH không nhận Traditional Literature Review làm luận văn, nhưng ngày càng nhiều trường quốc tế CHẤP NHẬN Systematic Review (nghiên cứu thứ cấp chặt chẽ) làm luận văn/luận án.",
        "3 vòng tròn đồng tâm thầy giảng: (1) Vòng ngoài — Traditional Literature Review: tóm tắt tự sự ('tell a story', như ví dụ dạy từ vựng Lớp 9 bằng Duolingo), chọn bài theo nhận định cá nhân → dễ thiên lệch (bias); (2) Vòng giữa — Research Synthesis / Systematic Review: theo hệ thống ('system = established steps, structures, or procedures': searching → selecting → screening → coding) minh bạch, lặp lại được (reproducible) để giảm tối đa bias; (3) Vòng trong cùng — Meta-Analysis (nhánh ĐỊNH LƯỢNG tính effect sizes, ví dụ 1.000 bác sĩ trị 1 bệnh hoặc 2.000 GV so sánh CLT vs. Grammar-Translation) đối lập với Meta-Synthesis (nhánh ĐỊNH TÍNH: ví dụ 40 nghiên cứu về khó khăn học tiếng Anh của HS dân tộc thiểu số miền Bắc VN, gồm Meta-ethnography & Critical Interpretive Synthesis về equity/justice).",
        "Quy trình tìm kiếm toàn diện & File-drawer problem: Phải tìm bằng máy trên CSDL lớn (ERIC, LLBA, ProQuest, SSCI) + tìm thủ công (hand-searching tạp chí & danh mục tham khảo) + tìm Grey Literature (luận án tiến sĩ, kỷ yếu hội thảo, báo cáo chính phủ — đối lập với 'black-and-white published literature') để khắc phục File-drawer problem (chỉ thấy phần nổi đã đăng báo, bỏ sót nghiên cứu chưa công bố bên dưới).",
        "Số liệu thực tế từ bài Ngo, Bui, Nguyen, & Huynh (2025 — thầy Minh đồng tác giả, nhóm E trình bày): Tìm 5 CSDL + 100 kết quả đầu Google Scholar, dùng Covidence & PRISMA 2020: 430 (413) bài → bỏ 41 trùng còn 389 → loại 342 ở screening còn 47 → đọc toàn văn còn 22 bài (59% định tính; chủ yếu China, Iran, US). Kết quả: 5 mặt Bridging (59.1% hỗ trợ cá nhân hoá, tăng tự tin, hỗ trợ GV, HS yếu thế, hoà nhập văn hoá) vs. 5 mặt Breaking (thiên lệch ngôn ngữ/văn hoá tiếng Anh, thiếu AI literacy, lệ thuộc, khoảng cách thiết bị/mạng, và AI detector gắn cờ nhầm >60% bài viết TOEFL của người không bản ngữ!). Dùng khung 3Rs của Nancy Fraser (Redistribution, Recognition, Representation), mô hình EDI-AI phi thứ bậc, và ẩn dụ chiếc xe ô tô cần dạy 'bằng lái AI' thay vì cấm đường.",
        "Chốt 4 quy định cuối khoá thầy Minh dặn ngày 20/12: (1) Duyệt 1 RQ định lượng + thang 0–3 tự thiết kế của Hồng; (2) Proposal dài 4–8 trang TỐI ĐA BAO GỒM CẢ REFERENCES (Appendices không tính trang, theo Vietnamese Guide trang 16–18); (3) Bảo vệ tuần sau: 7 sáng / 6 chiều, 25–30 phút/người không nghỉ giải lao (Hồng #4 sáng 27/12); (4) Dời hạn nộp cả 3 bài (Proposal + Abstract + AB nhóm) sang 18/01/2027 (3 tuần sau 27/12) qua 2 Google Form mới thầy gửi sau buổi thuyết trình."
      ],
      comparisonTable: {
        title: "Bảng đối chiếu 3 loại Tổng quan theo bài giảng của TS. Huỳnh Quang Minh (20/12)",
        headers: ["Tiêu chí", "Traditional Literature Review", "Systematic Review (Research Synthesis)", "Meta-Analysis vs. Meta-Synthesis"],
        rows: [
          ["Bản chất", "Tự sự, diễn giải cá nhân ('tell a story')", "Nghiên cứu thứ cấp có hệ thống (established steps & protocol)", "2 nhánh con nằm bên trong Systematic Review"],
          ["Cách chọn bài", "Chọn theo hiểu biết/sở thích người viết (không công khai lý do loại)", "Tìm toàn diện (CSDL + tìm tay + grey literature) & lọc bằng inclusion/exclusion criteria", "Meta-analysis lọc bài có số liệu tương đồng; Meta-synthesis lọc bài định tính"],
          ["Độ thiên lệch & Lặp lại", "Chủ quan, dễ selection bias, người khác không lặp lại y hệt được", "Giảm tối đa bias (không thể = 0 nhưng nhỏ nhất), lặp lại được (replicable)", "Cần chú ý file-drawer problem / publication bias"],
          ["Cách phân tích & Ví dụ thầy giảng", "Tóm tắt câu chuyện (VD: dùng Duolingo dạy từ vựng Lớp 9)", "Sàng lọc 430 → 389 → 47 → 22 bài & mã hoá (VD: Ngo et al., 2025)", "Meta-analysis (QUANT): gộp effect sizes 1.000 bác sĩ / 2.000 GV dạy CLT • Meta-synthesis (QUAL): gộp 40 bài HS dân tộc thiểu số miền Bắc VN"]
        ]
      },
      terms: [
        { term: "systematic review / research synthesis", vi: "tổng quan hệ thống theo quy trình tường minh, lặp lại được" },
        { term: "traditional narrative review", vi: "tổng quan tự sự truyền thống ('tell a story', dễ thiên lệch chủ quan)" },
        { term: "meta-analysis (quantitative subset)", vi: "phân tích gộp định lượng (tính effect sizes từ nhiều nghiên cứu số)" },
        { term: "meta-synthesis & meta-ethnography (qualitative)", vi: "tổng hợp hệ thống định tính & tổng hợp dân tộc học về 1 nhóm người" },
        { term: "critical interpretive synthesis", vi: "tổng hợp diễn giải phê phán (xoay quanh equity, equality, justice)" },
        { term: "grey literature vs. black-and-white literature", vi: "tài liệu xám (luận án, kỷ yếu, báo cáo CP) vs. bài tạp chí đã xuất bản" },
        { term: "file-drawer problem (publication bias)", vi: "vấn đề ngăn kéo hồ sơ: bài không công bố nằm chìm dưới bề nổi" },
        { term: "PRISMA 2020 & Covidence (430→389→47→22)", vi: "chuẩn báo cáo sàng lọc & phần mềm loại trùng trong Ngo et al. (2025)" },
        { term: "Fraser's 3Rs (Redistribution–Recognition–Representation)", vi: "khung 3 chiều công bằng xã hội: phân phối lại – công nhận – đại diện" },
        { term: "Gough, Oliver, & Thomas (UCL book)", vi: "sách nhập môn Systematic Review thầy Minh khuyên đọc" }
      ],
      predictions: [
        {
          q: "Câu 1 & 3 thầy hỏi trên bảng sáng 20/12: 'What is a systematic review, and how does it differ from a traditional literature review?'",
          hint: "Trả lời B2 gọn chuẩn: 'A systematic review answers a focused research question by following established, transparent, and reproducible steps for searching, screening, and coding studies to minimize bias. In contrast, a traditional review tells a narrative story based on the writer's own selection and judgment, so it is more subjective.'"
        },
        {
          q: "Câu 2 thầy hỏi trên bảng: 'What is the difference between meta-analysis and meta-synthesis?'",
          hint: "Trả lời B2 gọn chuẩn: 'Both are subsets of systematic reviews, but meta-analysis is quantitative and pools statistical effect sizes across studies, whereas meta-synthesis is qualitative and codes themes across qualitative studies, such as challenges faced by ethnic minority learners.'"
        },
        {
          q: "Nếu thầy hỏi: 'What is the file-drawer problem, and how can reviewers reduce it?'",
          hint: "Trả lời B2 gọn chuẩn: 'The file-drawer problem happens because we only see published articles on the surface while unpublished studies stay hidden. Reviewers try to reduce it by searching grey literature, including doctoral dissertations, conference proceedings, and government reports.'"
        }
      ]
    },
    {
      num: 11,
      date: "26/12 AM",
      title: "Proposal Presentations (1)",
      titleVi: "Thuyết trình Đề cương — Buổi 1 (Proposals 1–6)",
      depth: "deep",
      readings: "Syllabus (Classes 11–15); Rubric 2 (giảng viên & bạn học cùng chấm, 20% điểm môn)",
      bigQuestion: "Buổi mở đầu chuỗi thuyết trình (26–28/12): quan sát cách bạn trình bày và luyện nhận xét mang tính xây dựng theo Rubric 2.",
      keyPoints: [
        "Lịch thuyết trình đề cương diễn ra từ Class 11 đến Class 15 (26–28/12); Class 11 là lượt Proposals 1–6 sáng Thứ 7 (26/12).",
        "Bài thuyết trình chiếm 20% điểm cuối kỳ, được đánh giá bởi cả giảng viên (TS. Huỳnh Quang Minh) và bạn học bằng Rubric 2 (5 tiêu chí, mỗi tiêu chí 1–4: chuẩn bị, nội dung, cách trình bày, độ thuyết phục, Q&A — xem bảng ở Class 13).",
        "Khi nghe bạn trình bày ở Class 11, tập ghi chú theo khung W–L–S (What worked – What we learned – Small suggestion) để đóng góp tự nhiên trong phần Q&A.",
        "Chú ý cách các bạn phân bổ thời gian giữa Bối cảnh/RQ, Literature/Gap, Method và Expected Results để rút kinh nghiệm cho lượt của mình sáng CN 27/12."
      ],
      terms: [
        { term: "Rubric 2 (20%)", vi: "bảng đánh giá thuyết trình đề cương (5 tiêu chí × 1–4 điểm; GV & bạn học cùng chấm)" },
        { term: "peer evaluation", vi: "đánh giá đồng đẳng của bạn học trong buổi thuyết trình" },
        { term: "W–L–S feedback", vi: "khung nhận xét: Điểm hay – Điều học được – Gợi ý nhỏ" }
      ],
      predictions: [
        {
          q: "Ai là người chấm điểm phần Proposal Presentation (20%) trong Classes 11–15?",
          hint: "Cả giảng viên và bạn học cùng chấm bằng Rubric 2 (20% điểm cuối kỳ)."
        },
        {
          q: "Khi đặt câu hỏi Q&A cho bạn ở Class 11, cách mở lời nào vừa lịch sự vừa học thuật?",
          hint: "Dùng công thức: Khen điểm cụ thể (What worked) → Rào đón nhẹ (I wonder / It seems) → Hỏi rõ 1 điểm (ví dụ cách đo biến hoặc kiểm soát nhiễu)."
        }
      ]
    },
    {
      num: 12,
      date: "26/12 PM",
      title: "Proposal Presentations (2)",
      titleVi: "Thuyết trình Đề cương — Buổi 2 (Proposals 7–12)",
      depth: "deep",
      readings: "Syllabus (Classes 11–15); Ghi chú góp ý của TS. Huỳnh Quang Minh ở Class 11–12",
      bigQuestion: "Buổi chiều Thứ 7 (26/12): nhận diện các câu hỏi thầy Minh hay đặt cho thiết kế nghiên cứu để rà lại bài mình tối nay.",
      keyPoints: [
        "Class 12 tiếp tục lượt Proposals 7–12 chiều Thứ 7 (26/12).",
        "Ghi lại những điểm thầy Minh thường hỏi sâu ở phần Method (tính khả thi, công cụ đo, đạo đức, cách phân tích dữ liệu, tránh từ mơ hồ).",
        "Tối 26/12 sau Class 12: chạy nháp 14 slide (15 phút) của chị lần cuối và ngủ sớm giữ giọng cho sáng CN 27/12 (Class 13, lượt thứ 4)."
      ],
      terms: [
        { term: "methodological alignment", vi: "sự khớp nối giữa RQ – Thiết kế – Công cụ đo – Phân tích" },
        { term: "feasibility", vi: "tính khả thi về thời gian, nhân sự và ngân sách" }
      ],
      predictions: [
        {
          q: "Nếu thầy hỏi 'Làm sao đo được khái niệm này?' như ở Workshop Class 9, bài của chị trả lời thế nào?",
          hint: "Trả lời thẳng: đo bằng điểm nói 1–1 (0–30 điểm, 10 câu × thang 0–3), ghi âm không nhìn khung, 2 người chấm độc lập (ICC ≥ .75)."
        }
      ]
    },
    {
      num: 13,
      date: "27/12 AM",
      title: "Proposal Presentations (3) — Pinky",
      titleVi: "Thuyết trình Đề cương — Buổi 3 (Sáng CN 27/12 • Lượt thứ 4: chị Hồng!)",
      depth: "deep",
      readings: "Guide for Classes 11–15 (12/12): 14 slide (15 phút) + Live Q&A 10–15 phút; Rubric 2 (20%) • Thứ tự Class 13: (1) Nghiêm Thị Minh Thư, (2) Trần Gia Huy, (3) Nguyễn Thị Thu Phương, (4) Bùi Nguyễn Thảo Hồng, (5) Võ Duy Tuấn, (6) Võ Ngọc Bích Huyền, (7) Nguyễn Dương Cát Uyên",
      bigQuestion: "Sáng CN 27/12 (lượt thứ 4): trình bày mạch lạc 14 slide (15 phút) đề tài khung câu lớp 6 và trả lời Live Q&A (10–15 phút) bình tĩnh, trung thực.",
      keyPoints: [
        "Cấu trúc 14 slide (15 phút) của chị Hồng: Context & Problem (2–3', Slide 1–3) → Theoretical Framework & Gap (3', Slide 4–5: Purba & Zaki 2021; Scaffolding 1976, Output Hypothesis 1985, Skill Acquisition 2007) → RQ & Methodological Design (5–6', Slide 6–10: Quasi-experiment 6/1 & 6/2, ~90 HS, Global Success 6).",
        "Quy trình & Công cụ: 10 phút đầu giờ × 30 buổi (10 tuần, rút dần khung tuần 1–4 / 5–7 / 8–10); thi nói 1-1 không nhìn khung (Form A/B), ~180 file mã S01, thang 0–3 (0–30).",
        "Chấm điểm & Phân tích: 2 người chấm độc lập — đồng nghiệp tổ Tiếng Anh chỉ mù lớp/nhóm (không mù đợt thi vì Form A/B khác câu hỏi); chị Hồng dạy 2 lớp nên có thể nhận ra một số giọng HS (nêu trung thực ở Limitations). Chạy JASP: ICC (two-way random, absolute agreement ≥ .75), ANCOVA + partial η² (4 giả định).",
        "Lịch & Kinh phí & Đạo đức: 19 tuần (15/02/2027 – 25/06/2027, sau Tết 4–10/02/2027; pilot ~10 HS lớp 6 khác); kinh phí tự túc ước tính 685.000 VNĐ; xin phép Hiệu trưởng, giấy đồng ý phụ huynh, đồng thuận HS, xóa file sau 1 năm, dạy bù lớp đối chứng."
      ],
      terms: [
        { term: "14 slides (15 min) + 10–15 min Q&A", vi: "kế hoạch trình bày của Pinky sáng CN 27/12 (lượt thứ 4)" },
        { term: "3 theoretical pillars", vi: "Scaffolding (1976), Output Hypothesis (1985), Skill Acquisition (2007)" },
        { term: "single-blind colleague rater", vi: "đồng nghiệp chỉ mù lớp/nhóm (blind to class only); GV-NC nêu hạn chế nhận giọng ở Limitations" },
        { term: "19-week 2027 timeline & 685,000 VND", vi: "lịch 15/02–25/06/2027 & kinh phí tự túc ước tính 685.000 VNĐ" }
      ],
      predictions: [
        {
          q: "Nếu thầy hỏi: 'Vì sao chị không nói cả 2 người đều chấm mù 100%?'",
          hint: "Trả lời trung thực: Đồng nghiệp tổ Tiếng Anh chấm mù hoàn toàn trên file mã S01; còn chị dạy trực tiếp cả 2 lớp nên có thể nhận ra giọng một số học sinh — chị đưa thẳng điều này vào phần Limitations."
        },
        {
          q: "Nếu ANCOVA vi phạm một trong 4 giả định (chuẩn phần dư, Levene, tuyến tính, đồng nhất độ dốc hồi quy) thì xử lý sao?",
          hint: "Dùng phương pháp thay thế bền vững/phi tham số (robust hoặc non-parametric) theo kế hoạch phân tích đã chốt."
        }
      ]
    },
    {
      num: 14,
      date: "27/12 PM",
      title: "Proposal Presentations (4)",
      titleVi: "Thuyết trình Đề cương — Buổi 4 (Proposals 19–24)",
      depth: "deep",
      readings: "Syllabus (Classes 11–15); Ghi chú góp ý sáng 27/12",
      bigQuestion: "Buổi chiều CN 27/12: tiếp tục lắng nghe, chấm Rubric 2 cho bạn và hệ thống hoá danh sách điểm cần sửa trong Proposal của mình.",
      keyPoints: [
        "Class 14 diễn ra chiều CN 27/12 (Proposals 19–24).",
        "Sau khi đã hoàn thành lượt trình bày sáng 27/12, giữ tinh thần thoải mái để nghe và góp ý công tâm cho các bạn.",
        "Phân loại ngay các góp ý nhận được sáng 27/12 thành 3 nhóm: (1) Sửa RQ/Lý thuyết, (2) Sửa Method/Phân tích/Limitations, (3) Sửa trình bày/APA 7."
      ],
      terms: [
        { term: "post-presentation revision log", vi: "nhật ký tổng hợp góp ý sau buổi thuyết trình" }
      ],
      predictions: [
        {
          q: "Nên bắt đầu sửa Proposal khi nào sau khi thuyết trình xong?",
          hint: "Ghi ngay mọi góp ý trong ngày 27/12 khi trí nhớ còn mới, rồi sửa có hệ thống trong 28/12–18/01/2027 để nộp Proposal FINAL (4–8 trang gồm References) hạn 18/01/2027."
        }
      ]
    },
    {
      num: 15,
      date: "28/12 (Zoom)",
      title: "Proposal Presentations (5) & Final Revision",
      titleVi: "Thuyết trình Đề cương — Buổi 5 (Zoom 19:00–22:00) & Chốt 28/12–18/01/2027",
      depth: "deep",
      readings: "Syllabus (Class 15 online Zoom 832247, 19:00–22:00); Lộ trình nộp Proposal FINAL 18/01/2027 (40%)",
      bigQuestion: "Buổi học cuối cùng (online Zoom) và chặng nước rút 28/12–18/01/2027 để hoàn thiện Proposal FINAL (40% điểm môn) nộp ngày 18/01/2027.",
      keyPoints: [
        "Class 15 là buổi duy nhất học trực tuyến qua Zoom (tối Thứ 2, 28/12, 19:00–22:00), trình bày Proposals 25–30.",
        "Từ 28/12 đến 18/01/2027: cập nhật toàn bộ góp ý từ buổi thuyết trình 27/12 vào Proposal.",
        "Đối chiếu 100% số liệu trước khi nộp 18/01/2027: Title 12 từ, thang 0–3 (0–30), ~180 file mã S01, đồng nghiệp chỉ mù lớp/nhóm (blind to class only) (nêu hạn chế giọng HS của chị Hồng), ICC ≥ .75, ANCOVA 4 giả định, lịch 19 tuần (15/02–25/06/2027), kinh phí 685.000 VNĐ.",
        "Nộp Proposal FINAL (40% điểm môn) ngày 18/01/2027 trên Google Classroom và kiểm tra trạng thái 'Turned in'."
      ],
      terms: [
        { term: "Proposal FINAL (40%)", vi: "đề cương hoàn chỉnh nộp ngày 18/01/2027 sau khi sửa theo góp ý" },
        { term: "28/12–18/01/2027 revision sprint", vi: "4 ngày nước rút sửa đề cương và rà chuẩn APA 7" }
      ],
      predictions: [
        {
          q: "Trước khi bấm nộp Proposal FINAL (4–8 trang gồm References) hạn 18/01/2027, 3 lỗi hay gặp nhất cần rà lại là gì?",
          hint: "(1) Số liệu lệch giữa các phần (vd: lịch 19 tuần 2027, 685.000 VNĐ, thang 0–3), (2) Nói quá (overclaim) thiếu hedging, (3) Ghi nhầm cả 2 người chấm đều mù 100%."
        }
      ]
    }
  ],

  /* 84 thẻ nhớ (≥80 theo yêu cầu), phủ đủ _nguon/08 Bảng thuật ngữ.md + toàn bộ Class 1–10 */
  flashcards: [
    // Class 1: Intro, Abbreviations & Ethics (10 cards)
    { id: "fc-01", classNum: 1, term: "RMAL", ipa: "/ˌɑːr em eɪ ˈel/", vi: "Phương pháp nghiên cứu trong Ngôn ngữ học ứng dụng", explain: "Viết tắt của Research Methods in Applied Linguistics — tên môn học.", example: "Trong môn RMAL, chị thiết kế đề cương dạy nói câu đầy đủ cho HS lớp 6." },
    { id: "fc-02", classNum: 1, term: "LAD", ipa: "/ˈliːdɪŋ ˈɑːtɪkl dɪˈskʌʃn/", vi: "Nhóm dẫn thảo luận bài báo", explain: "Leading Article Discussion: nhóm đọc sâu 1 bài báo và tổ chức lớp thảo luận (45 phút, 20% điểm).", example: "Nhóm chị đã hoàn thành LAD bài Nguyen (2026) ngày 29/11." },
    { id: "fc-03", classNum: 1, term: "CQ & DQ", ipa: "/ˌkɒmprɪˈhenʃn/ & /dɪˈskʌʃn ˈkwestʃən/", vi: "Câu hỏi hiểu bài & Câu hỏi thảo luận", explain: "CQ (Comprehension Question) có đáp án sẵn trong bài; DQ (Discussion Question) là câu mở để bàn luận.", example: "CQ: 'Bài có mấy nhóm?' — DQ: 'Cách này có áp dụng cho lớp 6 đông HS không?'" },
    { id: "fc-04", classNum: 1, term: "AB (Annotated Bibliography)", ipa: "/ˈænəteɪtɪd ˌbɪbliˈɒɡrəfi/", vi: "Danh mục tài liệu có chú giải", explain: "Danh sách tài liệu chuẩn APA 7, mỗi mục kèm vài câu tóm tắt nội dung và lý do liên quan đề tài.", example: "Nhóm chị cần ít nhất 20 nguồn (7–8 nguồn/người) liên quan đến dạy nói và viết tiếng Anh." },
    { id: "fc-05", classNum: 1, term: "informed consent", ipa: "/ɪnˈfɔːmd kənˈsent/", vi: "Sự đồng ý có hiểu biết (phụ huynh)", explain: "Người tham gia (hoặc phụ huynh của HS dưới 18 tuổi) ký đồng ý sau khi hiểu rõ mục đích, rủi ro và quyền rút lui.", example: "Chị gửi phiếu xin phép để phụ huynh lớp 6 ký đồng ý cho con tham gia ghi âm bài nói." },
    { id: "fc-06", classNum: 1, term: "assent", ipa: "/əˈsent/", vi: "Sự đồng thuận của học sinh", explain: "Sự đồng ý tự nguyện của chính học sinh nhỏ tuổi (11–15 tuổi), được giải thích bằng ngôn ngữ dễ hiểu.", example: "Ngoài chữ ký phụ huynh, chị hỏi rõ từng em lớp 6 xem em có thoải mái tham gia không." },
    { id: "fc-07", classNum: 1, term: "confidentiality", ipa: "/ˌkɒnfɪˌdenʃiˈæləti/", vi: "Tính bảo mật thông tin", explain: "Nhà nghiên cứu biết danh tính người tham gia nhưng giữ kín, mã hoá tên khi báo cáo dữ liệu.", example: "File ghi âm nói của HS lớp 6 được đặt tên mã S01, S02 thay vì ghi họ tên thật." },
    { id: "fc-08", classNum: 1, term: "anonymity", ipa: "/ˌænəˈnɪməti/", vi: "Tính ẩn danh hoàn toàn", explain: "Ngay cả nhà nghiên cứu cũng không biết câu trả lời thuộc về ai (thường dùng trong bảng hỏi không ghi tên).", example: "Khảo sát cảm nhận cuối kỳ không ghi tên giúp HS lớp 6 góp ý thật lòng." },
    { id: "fc-09", classNum: 1, term: "power relation", ipa: "/ˈpaʊə rɪˈleɪʃn/", vi: "Quan hệ quyền lực", explain: "Sự chênh lệch vị thế (như giáo viên – học sinh) có thể khiến người tham gia ngại từ chối.", example: "Để giảm áp lực quyền lực, chị thông báo rõ điểm bài thi nói nghiên cứu không tính vào sổ điểm lớp 6." },
    { id: "fc-10", classNum: 1, term: "synthesis", ipa: "/ˈsɪnθəsɪs/", vi: "Tổng hợp ý", explain: "Kết nối nhiều nguồn hoặc nhiều ý thành một bức tranh mạch lạc thay vì liệt kê rời rạc.", example: "Cuối buổi thảo luận, mỗi thành viên chốt 1 câu tổng hợp phần mình." },

    // Class 2: Paradigms, Designs & RQs (9 cards)
    { id: "fc-11", classNum: 2, term: "RQ (Research Question)", ipa: "/rɪˈsɜːtʃ ˈkwestʃən/", vi: "Câu hỏi nghiên cứu", explain: "Câu hỏi trọng tâm mà toàn bộ thiết kế và dữ liệu nhằm trả lời.", example: "RQ của chị hỏi tác động của thói quen khung câu 10 phút trong 10 tuần lên khả năng nói câu đầy đủ của HS lớp 6." },
    { id: "fc-12", classNum: 2, term: "paradigm", ipa: "/ˈpærədaɪm/", vi: "Hệ hình nghiên cứu", explain: "Khung niềm tin nền tảng về bản chất thực tại và cách tạo ra tri thức khoa học.", example: "Đề tài đo điểm nói của chị đứng trên hệ hình postpositivism." },
    { id: "fc-13", classNum: 2, term: "postpositivism", ipa: "/ˌpəʊstˈpɒzətɪvɪzəm/", vi: "Thuyết hậu thực chứng", explain: "Tin có thực tại khách quan để đo đạc, nhưng thừa nhận phép đo không bao giờ hoàn hảo nên phải kiểm soát sai số và báo cáo giới hạn.", example: "Chị dùng postpositivism: đồng nghiệp chấm mù độc lập trên file mã S01, nhưng vẫn báo cáo giới hạn mẫu 1 trường và việc GV-NC có thể nhận ra giọng HS." },
    { id: "fc-14", classNum: 2, term: "positivism", ipa: "/ˈpɒzətɪvɪzəm/", vi: "Thuyết thực chứng", explain: "Quan điểm tin rằng có thể đo lường thực tại xã hội một cách khách quan tuyệt đối như vật lý.", example: "Trong lớp học lớp 6 có nhiều yếu tố con người nên khó áp dụng positivism tuyệt đối." },
    { id: "fc-15", classNum: 2, term: "constructivism", ipa: "/kənˈstrʌktɪvɪzəm/", vi: "Thuyết kiến tạo", explain: "Cho rằng ý nghĩa và tri thức được mỗi cá nhân kiến tạo từ trải nghiệm xã hội; gắn với định tính.", example: "Tìm hiểu cách từng em lớp 6 nhìn nhận nỗi sợ nói tiếng Anh phù hợp với constructivism." },
    { id: "fc-16", classNum: 2, term: "ontology", ipa: "/ɒnˈtɒlədʒi/", vi: "Bản thể luận", explain: "Câu hỏi triết học: 'Thực tại là gì? Có một thực tại duy nhất hay nhiều thực tại chủ quan?'", example: "Ontology của hậu thực chứng tin năng lực nói câu đầy đủ tồn tại khách quan nhưng chỉ đo được gần đúng." },
    { id: "fc-17", classNum: 2, term: "epistemology", ipa: "/ɪˌpɪstəˈmɒlədʒi/", vi: "Nhận thức luận", explain: "Câu hỏi: 'Làm sao chúng ta biết được điều mình biết? Quan hệ giữa nhà nghiên cứu và dữ liệu ra sao?'", example: "Để giữ tính khách quan theo nhận thức luận hậu thực chứng, bài ghi âm lớp 6 được chấm mù." },
    { id: "fc-18", classNum: 2, term: "hypothesis", ipa: "/haɪˈpɒθəsɪs/", vi: "Giả thuyết nghiên cứu", explain: "Dự đoán có cơ sở lý thuyết về mối quan hệ hoặc kết quả trước khi thu dữ liệu.", example: "Giả thuyết: nhóm lớp 6 học khung câu có điểm nói cao hơn nhóm so sánh sau khi kiểm soát pre-test." },
    { id: "fc-19", classNum: 2, term: "scaffolding", ipa: "/ˈskæfəldɪŋ/", vi: "Giàn giáo hỗ trợ học tập", explain: "Hỗ trợ tạm thời giúp người học làm được việc vượt nhẹ sức mình rồi rút dần (Wood, Bruner & Ross, 1976).", example: "Cho HS lớp 6 luyện với khung câu 'My favourite sport is ___' trong 10 tuần, nhưng khi thi không cho nhìn khung." },

    // Class 3: Quant vs Qual & Lit Review (9 cards)
    { id: "fc-20", classNum: 3, term: "quantitative research", ipa: "/ˈkwɒntɪtətɪv rɪˈsɜːtʃ/", vi: "Nghiên cứu định lượng", explain: "Thu dữ liệu dạng số và dùng thống kê để kiểm định giả thuyết, đo tác động hoặc mối liên hệ.", example: "Đề tài của chị là định lượng vì dữ liệu là điểm bài nói 0–30 phân tích bằng ANCOVA." },
    { id: "fc-21", classNum: 3, term: "qualitative research", ipa: "/ˈkwɒlɪtətɪv rɪˈsɜːtʃ/", vi: "Nghiên cứu định tính", explain: "Thu dữ liệu phi số (phỏng vấn, quan sát, văn bản) để hiểu sâu ý nghĩa và bối cảnh.", example: "Phỏng vấn 6 HS lớp 6 xem vì sao các em hay ngập ngừng khi nói trước lớp." },
    { id: "fc-22", classNum: 3, term: "comprehensible output", ipa: "/ˌkɒmprɪˈhensəbl ˈaʊtpʊt/", vi: "Đầu ra dễ hiểu (Swain, 1985)", explain: "Lý thuyết cho rằng buộc người học tự tạo lời nói/viết giúp họ chú ý ngữ pháp và biến kiến thức thành kỹ năng.", example: "HS lớp 6 tự nói trọn câu thay vì đáp 1 từ 'Football.' chính là thực hành comprehensible output." },
    { id: "fc-23", classNum: 3, term: "inclusion / exclusion criteria", ipa: "/ɪnˈkluːʒn/ & /ɪkˈskluːʒn kraɪˈtɪəriə/", vi: "Tiêu chí chọn / loại tài liệu", explain: "Bộ quy tắc nói rõ nghiên cứu nào được đưa vào hoặc bị loại khỏi tổng quan tài liệu.", example: "Chỉ chọn bài báo từ 2015–2026 về kỹ năng nói tiếng Anh cho HS phổ thông, loại bài dạy tiếng mẹ đẻ." },
    { id: "fc-24", classNum: 3, term: "trustworthiness", ipa: "/ˈtrʌstwɜːðinəs/", vi: "Độ tin cậy (trong định tính)", explain: "Hệ tiêu chí chất lượng của nghiên cứu định tính gồm credibility, transferability, dependability, confirmability.", example: "Kiểm chứng lại bản phỏng vấn với HS giúp tăng trustworthiness." },
    { id: "fc-25", classNum: 3, term: "transferability", ipa: "/trænsˌfɜːrəˈbɪləti/", vi: "Khả năng chuyển giao bối cảnh", explain: "Người đọc ở môi trường khác tự đánh giá xem kết quả định tính có áp dụng được cho lớp mình không nhờ mô tả chi tiết.", example: "Mô tả rõ sĩ số, thời lượng tiết học lớp 6 ở Đà Lạt để giáo viên trường khác đối chiếu." },
    { id: "fc-26", classNum: 3, term: "overclaim", ipa: "/ˌəʊvəˈkleɪm/", vi: "Nói quá bằng chứng", explain: "Đưa ra kết luận mạnh hơn những gì dữ liệu và thiết kế thực sự chứng minh được.", example: "Nói 'nghiên cứu 1 trường chứng minh phương pháp hiệu quả cho mọi HS Việt Nam' là overclaim." },
    { id: "fc-27", classNum: 3, term: "hedging", ipa: "/ˈhedʒɪŋ/", vi: "Ngôn ngữ rào đón, thận trọng", explain: "Dùng từ ngữ thận trọng học thuật như 'suggests', 'may', 'is expected to', 'is associated with'.", example: "Thay vì 'proves', chị viết 'The routine is expected to improve Grade 6 students' complete-sentence answers.'" },
    { id: "fc-28", classNum: 3, term: "rubric", ipa: "/ˈruːbrɪk/", vi: "Thang tiêu chí chấm điểm", explain: "Bảng mô tả rõ từng tiêu chí và mức điểm để việc chấm bài nhất quán, minh bạch.", example: "Mỗi câu trả lời trong 10 câu thi nói lớp 6 được chấm từ 0 đến 3 điểm theo rubric rõ ràng." },

    // Class 4: Experimental Design & Statistics (22 cards — trọng tâm đề tài Pinky!)
    { id: "fc-29", classNum: 4, term: "quasi-experiment", ipa: "/ˌkweɪzaɪ ɪkˈsperɪmənt/", vi: "Thiết kế bán thực nghiệm", explain: "Có can thiệp nhưng thiếu phân bổ ngẫu nhiên vào điều kiện; dùng lớp có sẵn không tự động đồng nghĩa với bán thực nghiệm.", example: "Chị dùng 2 lớp 6 nguyên vẹn có sẵn của trường và bốc thăm lớp nhận routine khung câu." },
    { id: "fc-30", classNum: 4, term: "true experiment", ipa: "/truː ɪkˈsperɪmənt/", vi: "Thực nghiệm thật", explain: "Phân ngẫu nhiên ở cấp cá nhân hoặc cụm/lớp vào các điều kiện; số cụm và cách phân tích quyết định độ vững của suy luận.", example: "Bốc thăm từng em vào 2 nhóm là một ví dụ true experiment; cũng có thể phân ngẫu nhiên cả lớp (cluster randomization)." },
    { id: "fc-31", classNum: 4, term: "random assignment", ipa: "/ˈrændəm əˈsaɪnmənt/", vi: "Phân nhóm ngẫu nhiên", explain: "Phân người hoặc cụm/lớp ngẫu nhiên vào điều kiện để giảm khác biệt có hệ thống; không bảo đảm hai nhóm tương đương hoàn toàn, nhất là khi có ít cụm.", example: "Không chia ngẫu nhiên từng HS được nên chị bốc thăm ngẫu nhiên ở cấp lớp (lớp nào nhận routine)." },
    { id: "fc-32", classNum: 4, term: "intact classes", ipa: "/ɪnˈtækt ˈklɑːsɪz/", vi: "Các lớp nguyên vẹn có sẵn", explain: "Lớp học đã được nhà trường biên chế sẵn từ đầu năm, nhà nghiên cứu không chia lại.", example: "Lớp 6A và 6B là hai intact classes trong đề cương của chị." },
    { id: "fc-33", classNum: 4, term: "IV (Independent Variable)", ipa: "/ˌɪndɪˈpendənt ˈveəriəbl/", vi: "Biến độc lập", explain: "Yếu tố nhà nghiên cứu chủ động tác động hoặc thay đổi (nguyên nhân được thử nghiệm).", example: "IV trong đề tài Pinky: có hay không có 10-minute sentence-frame speaking routine." },
    { id: "fc-34", classNum: 4, term: "DV (Dependent Variable)", ipa: "/dɪˈpendənt ˈveəriəbl/", vi: "Biến phụ thuộc", explain: "Kết quả đầu ra được đo lường để xem có thay đổi theo biến độc lập hay không.", example: "DV của chị: điểm nói câu đầy đủ thang 0–30 (10 câu × 0–3 điểm)." },
    { id: "fc-35", classNum: 4, term: "EG & CG", ipa: "/ɪkˌsperɪˈmentl/ & /kənˈtrəʊl ɡruːp/", vi: "Nhóm thực nghiệm & Nhóm đối chứng/so sánh", explain: "EG (Experimental Group) nhận can thiệp mới; CG (Control/Comparison Group) học hoạt động thường cùng thời lượng.", example: "Lớp thực nghiệm học khung câu 10 phút; lớp so sánh làm warm-up thường cũng 10 phút." },
    { id: "fc-36", classNum: 4, term: "pre-test / post-test", ipa: "/ˈpriːtest/ & /ˈpəʊsttest/", vi: "Kiểm tra trước / sau can thiệp", explain: "Đo năng lực trước khi bắt đầu và sau khi kết thúc can thiệp để đánh giá mức tiến bộ.", example: "Cả 2 lớp 6 đều làm bài thi nói 1-1 trước tuần 1 và sau tuần 10." },
    { id: "fc-37", classNum: 4, term: "delayed post-test", ipa: "/dɪˈleɪd ˈpəʊsttest/", vi: "Kiểm tra sau trì hoãn", explain: "Đo lại sau khi kết thúc can thiệp vài tuần để xem hiệu quả có bền vững không.", example: "Nguyen (2026) không có delayed post-test — đây là giới hạn hay được nêu khi nhận xét." },
    { id: "fc-38", classNum: 4, term: "covariate", ipa: "/kəʊˈveəriət/", vi: "Biến đồng biến", explain: "Biến nền có thể ảnh hưởng đến kết quả đầu ra nên được đưa vào ANCOVA để kiểm soát thống kê.", example: "Điểm pre-test của HS lớp 6 là covariate trong phân tích ANCOVA." },
    { id: "fc-39", classNum: 4, term: "ANCOVA", ipa: "/ænˈkəʊvə/", vi: "Phân tích hiệp phương sai", explain: "Analysis of Covariance: so sánh điểm post-test của 2 nhóm sau khi điều chỉnh sự chênh lệch điểm pre-test ban đầu.", example: "Chị chạy ANCOVA trên JASP để 2 lớp 6 được so sánh 'như thể xuất phát cùng vạch'." },
    { id: "fc-40", classNum: 4, term: "ICC", ipa: "/ˌɪntrəklɑːs ˌkɒrəˈleɪʃn/", vi: "Hệ số tương quan nội lớp", explain: "Intraclass Correlation Coefficient: đo mức độ thống nhất giữa hai hoặc nhiều người chấm điểm.", example: "Hai giáo viên chấm mù file ghi âm lớp 6 rồi tính ICC để chứng minh độ tin cậy chấm điểm." },
    { id: "fc-41", classNum: 4, term: "p-value", ipa: "/ˈpiː ˌvæljuː/", vi: "Giá trị p", explain: "Giả sử H0 và các giả định mô hình đúng, p là xác suất thu được thống kê kiểm định bằng hoặc cực đoan hơn giá trị quan sát. So p với mức ý nghĩa đã chọn (thường .05).", example: "Lưu ý: p > .05 không có nghĩa 2 lớp giống hệt nhau, chỉ là chưa đủ bằng chứng bác bỏ giả thuyết không." },
    { id: "fc-42", classNum: 4, term: "effect size (partial η²)", ipa: "/ɪˈfekt saɪz/", vi: "Độ lớn hiệu ứng", explain: "Cho biết mức khác biệt LỚN CỠ NÀO trong thực tế, không chỉ dừng ở câu hỏi có/không của p-value.", example: "Trong Nguyen (2026), partial η² = .177 cho thấy độ lớn hiệu ứng khá rõ." },
    { id: "fc-43", classNum: 4, term: "SD (Standard Deviation)", ipa: "/ˌstændəd ˌdiːviˈeɪʃn/", vi: "Độ lệch chuẩn", explain: "Đo mức độ phân tán của điểm số quanh giá trị trung bình (lớp đồng đều hay chênh lệch nhiều).", example: "SD lớn ở lớp 6 cho thấy có em nói rất tốt nhưng cũng có em còn yếu." },
    { id: "fc-44", classNum: 4, term: "reliability", ipa: "/rɪˌlaɪəˈbɪləti/", vi: "Độ tin cậy của phép đo", explain: "Đo nhiều lần hoặc nhiều người chấm có cho kết quả nhất quán, ổn định không.", example: "Chấm mù bởi 2 giám khảo và kiểm tra ICC giúp đảm bảo inter-rater reliability." },
    { id: "fc-45", classNum: 4, term: "validity (internal / external)", ipa: "/vəˈlɪdəti/", vi: "Độ giá trị (nội tại / ngoại tại)", explain: "Internal: kết luận nhân quả có vững không; External: kết quả khái quát ra lớp/trường khác được tới đâu.", example: "Bán thực nghiệm lớp thật có ecological validity cao nhưng external validity giới hạn ở các lớp 6 tương tự." },
    { id: "fc-46", classNum: 4, term: "ecological validity", ipa: "/ˌiːkəˈlɒdʒɪkl vəˈlɪdəti/", vi: "Độ giá trị sinh thái", explain: "Mức độ gần gũi của điều kiện nghiên cứu với môi trường lớp học thực tế hằng ngày.", example: "Áp dụng 10 phút đầu giờ ngay trong tiết học thật ở trường THCS tạo ecological validity cao." },
    { id: "fc-47", classNum: 4, term: "practice / testing effect", ipa: "/ˈpræktɪs ɪˈfekt/", vi: "Hiệu ứng luyện tập / quen đề", explain: "Người học làm bài post-test tốt hơn đơn giản vì đã từng làm chính đề đó ở pre-test.", example: "Chị dùng 2 bộ đề nói song song (parallel forms) ở pre-test và post-test để giảm testing effect." },
    { id: "fc-48", classNum: 4, term: "confounding factor", ipa: "/kənˈfaʊndɪŋ ˈfæktə/", vi: "Yếu tố gây nhiễu", explain: "Biến thứ ba tác động cùng lúc, có thể giải thích thay cho biến độc lập (ví dụ trình độ ban đầu, học thêm).", example: "Trình độ ban đầu khác nhau giữa 2 lớp 6 là confounding factor, được kiểm soát bằng pre-test + ANCOVA." },
    { id: "fc-49", classNum: 4, term: "maturation & diffusion", ipa: "/ˌmætʃəˈreɪʃn/ & /dɪˈfjuːʒn/", vi: "Sự trưởng thành tự nhiên & Lan truyền can thiệp", explain: "Maturation: HS tự giỏi lên theo thời gian; Diffusion: HS lớp thực nghiệm chia sẻ tài liệu cho lớp so sánh.", example: "Có lớp so sánh giúp tách maturation; không phát tờ khung câu mang về nhà giúp giảm diffusion." },
    { id: "fc-50", classNum: 4, term: "correlation ≠ causation", ipa: "/ˌkɒrəˈleɪʃn/ ≠ /kɔːˈzeɪʃn/", vi: "Tương quan không đồng nghĩa nhân quả", explain: "Hai biến tăng giảm cùng nhau không chứng minh biến này gây ra biến kia.", example: "Thấy điểm đọc và điểm nói tương quan cao (r = .80) không chứng minh đọc nhiều làm tăng điểm nói." },

    // Class 5: Survey & Sampling (7 cards)
    { id: "fc-51", classNum: 5, term: "convenience sampling", ipa: "/kənˈviːniəns ˈsɑːmplɪŋ/", vi: "Chọn mẫu thuận tiện (phi xác suất)", explain: "Non-probability sampling: chọn những lớp/người sẵn có và tiếp cận được trong thực tế.", example: "Chị chọn 2 lớp 6 tại trường mình đang dạy là non-probability convenience sampling." },
    { id: "fc-52", classNum: 5, term: "piloting", ipa: "/ˈpaɪlətɪŋ/", vi: "Chạy thử công cụ đo", explain: "Thử nghiệm trước bài kiểm tra hoặc bảng hỏi trên một nhóm nhỏ tương tự để chỉnh sửa lỗi.", example: "Chị pilot bộ 10 câu hỏi thi nói 1-1 trên một lớp 6 khác trước khi đo chính thức." },
    { id: "fc-53", classNum: 5, term: "Likert scale", ipa: "/ˈlaɪkət skeɪl/", vi: "Thang đo Likert", explain: "Thang đo mức độ đồng ý (thường 4 hoặc 5 bậc từ Hoàn toàn không đồng ý đến Hoàn toàn đồng ý).", example: "Bảng hỏi khảo sát thái độ HS dùng thang Likert 5 bậc." },
    { id: "fc-54", classNum: 5, term: "Cronbach's alpha", ipa: "/ˈkrɒnbæks ˈælfə/", vi: "Hệ số Cronbach's alpha", explain: "Chỉ số đo độ nhất quán nội tại của các câu hỏi cùng đo một khái niệm trong bảng hỏi (thường ≥ .70).", example: "Trang (2025) kiểm tra độ tin cậy thang đo đầu tư học tiếng Anh bằng các chỉ số thẩm định." },
    { id: "fc-55", classNum: 5, term: "construct validity", ipa: "/ˈkɒnstrʌkt vəˈlɪdəti/", vi: "Độ giá trị cấu trúc", explain: "Mức độ công cụ thực sự đo đúng khái niệm lý thuyết dự định đo chứ không đo nhầm cái khác.", example: "Bài thi nói không cho xem khung câu để đo đúng khả năng tự tạo câu đầy đủ chứ không phải kỹ năng đọc to." },
    { id: "fc-56", classNum: 5, term: "social desirability bias", ipa: "/ˌsəʊʃl dɪˌzaɪərəˈbɪləti ˈbaɪəs/", vi: "Thiên lệch trả lời cho đẹp lòng", explain: "Người trả lời chọn đáp án khiến mình trông ngoan/giỏi hơn thay vì thực tế.", example: "HS lớp 6 có thể tick 'Em luôn nói câu đầy đủ' để làm cô vui dù thực tế vẫn trả lời 1 từ." },
    { id: "fc-57", classNum: 5, term: "extraneous variable", ipa: "/ɪkˈstreɪniəs ˈveəriəbl/", vi: "Biến ngoại lai", explain: "Các yếu tố ngoài ý muốn trong bối cảnh (giờ học, nghỉ lễ, vắng mặt) cần theo dõi để tránh làm nhiễu kết quả.", example: "Chị ghi teaching log để theo dõi sĩ số vắng, tiết buổi sáng/chiều và sự kiện trường." },

    // Class 6: Case Study & Grounded Theory (6 cards)
    { id: "fc-58", classNum: 6, term: "case study", ipa: "/ˈkeɪs ˌstʌdi/", vi: "Nghiên cứu trường hợp", explain: "Khảo sát sâu một trường hợp cụ thể có ranh giới rõ (1 HS, 1 lớp, 1 trường) trong bối cảnh tự nhiên.", example: "Theo dõi sâu quá trình tiến bộ nói của 3 HS lớp 6 nhút nhát suốt 1 học kỳ." },
    { id: "fc-59", classNum: 6, term: "bounded system", ipa: "/ˈbaʊndɪd ˈsɪstəm/", vi: "Hệ thống có ranh giới", explain: "Đơn vị nghiên cứu được xác định rõ giới hạn về người, nơi chốn và thời gian trong case study.", example: "Một lớp 6A tại một trường THCS trong học kỳ I là một bounded system." },
    { id: "fc-60", classNum: 6, term: "grounded theory", ipa: "/ˌɡraʊndɪd ˈθɪəri/", vi: "Lý thuyết nền", explain: "Thiết kế định tính xây dựng lý thuyết mới trực tiếp từ dữ liệu thông qua mã hoá và so sánh liên tục.", example: "Phỏng vấn nhiều giáo viên THCS để xây dựng mô hình giải thích cách họ xử lý lớp học ít nói." },
    { id: "fc-61", classNum: 6, term: "constant comparison", ipa: "/ˈkɒnstənt kəmˈpærɪsn/", vi: "So sánh liên tục", explain: "Kỹ thuật cốt lõi của Grounded Theory: liên tục đối chiếu dữ liệu mới thu với các mã và nhóm khái niệm trước đó.", example: "Sau mỗi cuộc phỏng vấn giáo viên, nhà nghiên cứu mã hoá ngay và so sánh với bản phỏng vấn trước." },
    { id: "fc-62", classNum: 6, term: "data saturation", ipa: "/ˈdeɪtə ˌsætʃəˈreɪʃn/", vi: "Bão hoà dữ liệu", explain: "Thời điểm thu thêm dữ liệu mới không còn xuất hiện chủ đề hay khái niệm mới nào nữa.", example: "Đến giáo viên thứ 14 không thấy chiến lược mới nào xuất hiện, nghiên cứu đạt data saturation." },
    { id: "fc-63", classNum: 6, term: "thick description", ipa: "/θɪk dɪˈskrɪpʃn/", vi: "Mô tả dày, giàu ngữ cảnh", explain: "Mô tả chi tiết hành vi cùng ý nghĩa văn hoá và bối cảnh xung quanh nó trong nghiên cứu định tính.", example: "Ghi rõ không chỉ lời HS nói mà cả ánh mắt, tiếng cười của lớp và nhịp tương tác với cô." },

    // Class 7: Ethnography (5 cards)
    { id: "fc-64", classNum: 7, term: "ethnography", ipa: "/eθˈnɒɡrəfi/", vi: "Nghiên cứu dân tộc học", explain: "Nghiên cứu sâu văn hoá và thực hành của một cộng đồng bằng cách đắm mình quan sát dài hạn.", example: "Dự giờ và sinh hoạt cùng một lớp học song ngữ suốt cả năm học để hiểu văn hoá chuyển mã ngôn ngữ." },
    { id: "fc-65", classNum: 7, term: "autoethnography", ipa: "/ˌɔːtəʊeθˈnɒɡrəfi/", vi: "Tự dân tộc học", explain: "Nhà nghiên cứu phân tích có hệ thống trải nghiệm cá nhân của chính mình để soi rọi bối cảnh văn hoá – nghề nghiệp.", example: "Dang-Tran et al. (2026) là collaborative autoethnography của 3 giáo viên ngôn ngữ Việt Nam." },
    { id: "fc-66", classNum: 7, term: "reflexivity", ipa: "/ˌriːflekˈsɪvəti/", vi: "Tính phản tư", explain: "Quá trình nhà nghiên cứu tự soi chiếu xem niềm tin, vai trò và vị thế của mình tác động ra sao đến dữ liệu.", example: "Giáo viên tự ghi nhật ký phản tư để nhận ra mình có đang vô tình chỉ gọi HS khá giơ tay hay không." },
    { id: "fc-67", classNum: 7, term: "emic vs. etic", ipa: "/ˈiːmɪk/ vs. /ˈetɪk/", vi: "Góc nhìn trong cuộc vs. ngoài cuộc", explain: "Emic là cách hiểu của chính thành viên cộng đồng; Etic là khung phân tích của nhà nghiên cứu từ bên ngoài.", example: "HS lớp 6 im lặng vì sợ bạn cười (emic), còn người quan sát có thể mã hoá thành 'low willingness to communicate' (etic)." },
    { id: "fc-68", classNum: 7, term: "field notes", ipa: "/ˈfiːld nəʊts/", vi: "Ghi chép thực địa", explain: "Ghi chép chi tiết những gì quan sát được tại lớp/thực địa kèm suy ngẫm ban đầu của nhà nghiên cứu.", example: "Ghi lại ngay sau tiết dạy những chi tiết tương tác thực tế của HS lớp 6." },

    // Class 8: Discourse Analysis, SFL, Appraisal & Corpus (10 cards)
    { id: "fc-69", classNum: 8, term: "SFL", ipa: "/sɪˈstemɪk ˈfʌŋkʃənl lɪŋˈɡwɪstɪks/", vi: "Ngữ pháp chức năng hệ thống (Halliday)", explain: "Nhìn ngôn ngữ như hệ thống lựa chọn tạo nghĩa theo 3 siêu chức năng: ideational, interpersonal, textual.", example: "SFL là nền tảng lý thuyết cho khung Appraisal trong bài Nguyen (2026)." },
    { id: "fc-70", classNum: 8, term: "3 metafunctions (Field-Tenor-Mode)", ipa: "/ˌmetəˈfʌŋkʃnz/", vi: "3 siêu chức năng ngôn ngữ", explain: "Ideational (field: nội dung sự việc), Interpersonal (tenor, mood: quan hệ/thái độ), Textual (mode: tổ chức văn bản, foreground/background).", example: "Phân tích câu nói của giáo viên lớp 6 xem cô truyền đạt kiến thức (field) và tạo thân thiện (tenor) ra sao." },
    { id: "fc-71", classNum: 8, term: "Appraisal (Attitude-Graduation-Engagement)", ipa: "/əˈpreɪzl/", vi: "Khung Đánh giá (Martin & White)", explain: "Bộ công cụ phân tích cách người viết/nói bày tỏ thái độ: Attitude (Affect, Judgement, Appreciation), Graduation (Force, Focus), Engagement.", example: "'I was bored' (Affect), 'He is lazy' (Judgement), 'The lesson was boring' (Appreciation); 'very' (Force), 'kind of a friend' (Focus)." },
    { id: "fc-72", classNum: 8, term: "CDA (3 levels)", ipa: "/ˌkrɪtɪkl ˈdɪskɔːs əˈnæləsɪs/", vi: "Phân tích diễn ngôn phê phán", explain: "Kết nối 3 tầng: Text (ngôn từ văn bản) – Discursive practice (tạo/đọc văn bản) – Social practice (quyền lực xã hội).", example: "Phân tích sách giáo khoa tiếng Anh xem vai trò giới được miêu tả như thế nào qua từ ngữ và tranh ảnh." },
    { id: "fc-73", classNum: 8, term: "corpus", ipa: "/ˈkɔːpəs/", vi: "Kho ngữ liệu điện tử", explain: "Tập hợp văn bản thật có quy mô lớn lưu trên máy tính để phân tích định lượng mẫu hình ngôn ngữ.", example: "Xây dựng một corpus gồm 300 bài viết tiếng Anh của HS THCS để xem lỗi giới từ hay gặp nhất." },
    { id: "fc-74", classNum: 8, term: "concordance / KWIC", ipa: "/kənˈkɔːdns/", vi: "Dòng ngữ cảnh (Key Word In Context)", explain: "Hiển thị từ khoá ở chính giữa cùng các từ đứng ngay trước và sau nó trên hàng trăm dòng ngữ liệu.", example: "Tra KWIC của từ 'because' trong bài viết lớp 6 để xem HS hay viết câu cụt ra sao." },
    { id: "fc-75", classNum: 8, term: "collocation", ipa: "/ˌkɒləˈkeɪʃn/", vi: "Kết hợp từ tự nhiên", explain: "Các từ có xu hướng đi cùng nhau thường xuyên hơn ngẫu nhiên (như 'make a mistake', 'heavy rain').", example: "Corpus giúp giáo viên biết HS lớp 6 hay viết nhầm 'do a mistake' thay vì collocation 'make a mistake'." },
    { id: "fc-76", classNum: 8, term: "semantic prosody", ipa: "/sɪˈmæntɪk ˈprɒsədi/", vi: "Sắc thái ngữ nghĩa lan toả", explain: "Sắc thái tích cực hoặc tiêu cực ngầm gắn với một từ do những từ thường xuyên đi kèm nó (vd 'cause' hay đi với chuyện xấu).", example: "Dạy HS nhận ra 'cause' thường đi với 'problems/trouble' thay vì 'happiness'." },
    { id: "fc-77", classNum: 8, term: "n-grams", ipa: "/ˈen ɡræmz/", vi: "Chuỗi n từ liên tiếp", explain: "Chuỗi n từ liên tiếp (n có thể là 2, 3, 4 hoặc hơn); ví dụ 3-grams: 'I think that', 'in my opinion'. Không cần đạt ngưỡng tần suất để được gọi là n-gram.", example: "Tìm 3-grams phổ biến giúp chị chọn các khung câu (sentence frames) tự nhiên nhất cho lớp 6." },
    { id: "fc-78", classNum: 8, term: "cherry-picking", ipa: "/ˈtʃeri ˌpɪkɪŋ/", vi: "Chọn lọc ví dụ thiên vị", explain: "Rủi ro của phân tích diễn ngôn mẫu nhỏ: chỉ chọn trích dẫn khớp định kiến của mình và bỏ qua trường hợp ngược lại.", example: "Tránh cherry-picking bằng cách minh bạch tiêu chí chọn đoạn hội thoại lớp học để phân tích." },

    // Class 9: Mixed Methods & Action Research (4 cards)
    { id: "fc-79", classNum: 9, term: "mixed methods & 5 rationales", ipa: "/mɪkst ˈmeθədz/", vi: "Phương pháp hỗn hợp & 5 lý do kết hợp", explain: "Tích hợp QUAN + QUAL có chủ đích vì 1 trong 5 lý do: triangulation, complementarity, development, initiation, expansion.", example: "Đo điểm nói (QUAN) rồi phỏng vấn HS (QUAL) để hiểu vì sao các em vẫn ngại nói (complementarity)." },
    { id: "fc-80", classNum: 9, term: "pragmatism", ipa: "/ˈpræɡmətɪzəm/", vi: "Thuyết thực dụng", explain: "Hệ hình phổ biến của Mixed Methods: không cứng nhắc một phe, chọn phương pháp nào giải quyết câu hỏi thực tiễn tốt nhất.", example: "Giáo viên chọn pragmatism khi vừa cần con số điểm thi vừa cần tiếng nói trải nghiệm của HS." },
    { id: "fc-81", classNum: 9, term: "triangulation", ipa: "/traɪˌæŋɡjuˈleɪʃn/", vi: "Tam giác hoá (đối chiếu chéo)", explain: "Kết hợp nhiều nguồn dữ liệu, phương pháp hoặc người quan sát để kiểm chứng và làm dày kết quả.", example: "Đối chiếu điểm nói, ghi âm lớp học và nhật ký giảng dạy để hiểu rõ tiến bộ của HS lớp 6." },
    { id: "fc-82", classNum: 9, term: "action research (Plan–Act–Observe–Reflect)", ipa: "/ˈækʃn rɪˈsɜːtʃ/", vi: "Nghiên cứu hành động (4 bước lặp)", explain: "Nghiên cứu do chính giáo viên thực hiện tại lớp mình qua chu trình lặp: Lập kế hoạch → Hành động → Quan sát → Phản tư.", example: "Cô giáo lớp 6 thử trò chơi khởi động mới, quan sát phản ứng HS, phản tư rồi điều chỉnh cho tuần sau." },

    // Class 10: Systematic Reviews (2 cards)
    { id: "fc-83", classNum: 10, term: "systematic review", ipa: "/ˌsɪstəˈmætɪk rɪˈvjuː/", vi: "Tổng quan hệ thống", explain: "Tổng hợp các nghiên cứu trước theo quy trình tìm kiếm, sàng lọc và đánh giá minh bạch, lặp lại được.", example: "Ngo et al. (2025) làm systematic review về cách Generative AI tác động đến công bằng trong giáo dục ngoại ngữ." },
    { id: "fc-84", classNum: 10, term: "meta-analysis", ipa: "/ˌmetə əˈnæləsɪs/", vi: "Phân tích gộp (định lượng)", explain: "Phương pháp thống kê gộp effect size từ nhiều nghiên cứu định lượng đủ tương đồng để ước tính hiệu quả chung; có thể dùng trong systematic review.", example: "Gộp 25 nghiên cứu thực nghiệm về dạy nói có khung câu để tính độ lớn hiệu ứng trung bình." },

    // Class 9 bổ sung từ ghi âm 19/12 (6 cards)
    { id: "fc-85", classNum: 9, term: "4 MM dimensions", ipa: "/strændz ˈtaɪmɪŋ ˈweɪtɪŋ ˈmɪksɪŋ/", vi: "4 chiều thiết kế Mixed Methods", explain: "Strands (ít nhất 2 nhánh QUAN & QUAL), Timing (Concurrent / Sequential), Weighting (Equal / Unequal), Mixing (Combining / Connecting / Merging).", example: "Thiết kế Sequential Explanatory có 2 strands, timing nối tiếp (QUAN trước QUAL sau), weighting có thể ưu tiên QUAN." },
    { id: "fc-86", classNum: 9, term: "sequential explanatory vs. exploratory", ipa: "/ɪkˈsplænətri/ vs. /ɪkˈsplɔːrətri/", vi: "Nối tiếp giải thích vs. Nối tiếp khám phá", explain: "Explanatory: làm QUAN trước để tìm mẫu hình rồi dùng QUAL giải thích. Exploratory: làm QUAL trước để khám phá vấn đề rồi dùng QUAN kiểm định.", example: "Đo điểm nói (QUAN) rồi phỏng vấn HS lý do ngại nói (QUAL) là sequential explanatory." },
    { id: "fc-87", classNum: 9, term: "3 AR dimensions", ipa: "/ˈkɒntekst ˈeɪdʒənts ˈɪʃuː/", vi: "3 chiều của Action Research", explain: "Context (bối cảnh thực tế như lớp học/trường), Agents (giáo viên, người học, nhà quản lý tham gia), Issue (vấn đề cụ thể cần giải quyết).", example: "Context: lớp 6 THCS; Agents: cô giáo & HS lớp 6; Issue: HS ngại nói tiếng Anh." },
    { id: "fc-88", classNum: 9, term: "transformative paradigm", ipa: "/trænsˈfɔːmətɪv ˈpærədaɪm/", vi: "Hệ hình chuyển hoá (Action Research)", explain: "Hệ hình định hướng nghiên cứu nhằm tạo ra sự thay đổi tích cực và trao quyền trong bối cảnh thực tế.", example: "Giáo viên làm Action Research theo transformative paradigm để cải thiện trực tiếp việc học nói của HS." },
    { id: "fc-89", classNum: 9, term: "AR rigor vs. MM rigor", ipa: "/ˈrɪɡə/", vi: "Tiêu chí chặt chẽ của AR và MM", explain: "MM đánh giá độ mạnh từng nhánh và mức tích hợp. AR đánh giá bằng triangulation (nhiều nguồn/cách đo), practical testing (thử thực tế) và compatibility (tương thích bối cảnh).", example: "Khi làm AR, giáo viên đối chiếu điểm kiểm tra, quan sát lớp và phỏng vấn ngắn (triangulation)." },
    { id: "fc-90", classNum: 9, term: "15-word title rule & vague terms", ipa: "/ˈveɪɡ tɜːmz/", vi: "Quy tắc tiêu đề ≤ 15 từ & tránh từ mơ hồ", explain: "Tiêu đề proposal tối đa 15 từ, chính xác; tránh từ mơ hồ như 'perception' nếu không nói rõ cách đo/ghi nhận trong Problem Statement và RQ.", example: "Tiêu đề của chị dài đúng 12 từ: 'Effects of a Sentence-Frame Speaking Routine on Grade 6 Students’ Complete-Sentence Answers'." },

    // Classes 11–15: Proposal Presentations & Final Submission (8 cards)
    { id: "fc-91", classNum: 13, term: "Rubric 2 (Presentation 20%)", ipa: "/ˈruːbrɪk tuː/", vi: "Bảng đánh giá thuyết trình (Classes 11–15)", explain: "Dùng để đánh giá phần thuyết trình đề cương (20% điểm môn), do giảng viên và bạn học cùng chấm (chưa công bố bảng tiêu chí chi tiết).", example: "Sáng CN 27/12 (Class 13, lượt thứ 4), phần trình bày 14 slide (15 phút) của chị được chấm theo Rubric 2." },
    { id: "fc-92", classNum: 13, term: "Skill Acquisition Theory (DeKeyser, 2007)", ipa: "/skɪl ˌækwɪˈzɪʃn ˈθɪəri/", vi: "Lý thuyết Thụ đắc Kỹ năng", explain: "Trụ cột lý thuyết thứ 3 của chị: luyện tập lặp lại có mục đích (10 phút × 30 buổi) giúp kiến thức ngữ pháp chuyển thành phản xạ nói tự động.", example: "Cùng với Scaffolding (1976) và Output Hypothesis (1985), DeKeyser (2007) giải thích vì sao routine 10 phút đầu giờ hiệu quả." },
    { id: "fc-93", classNum: 13, term: "0–3 analytic speaking scale", ipa: "/ˌænəˈlɪtɪk skeɪl/", vi: "Thang chấm nói phân tích 0–3 điểm/câu", explain: "10 câu hỏi nói 1-1 (tổng 0–30): 0 = không đáp/1 từ; 1 = cụm từ thiếu C-V; 2 = đủ C-V còn lỗi; 3 = câu hoàn chỉnh đúng ngữ pháp.", example: "'Football.' được 0 điểm; 'Play football.' được 1; 'I plays football at break.' được 2; 'I play football at break time.' được 3." },
    { id: "fc-94", classNum: 13, term: "single-blind colleague rater", ipa: "/ˈsɪŋɡl blaɪnd ˈreɪtə/", vi: "Đồng nghiệp chỉ mù lớp/nhóm (blind to class only) (vs. GV-NC)", explain: "Trên ~180 file ghi âm mã S01: đồng nghiệp tổ Tiếng Anh chỉ mù lớp/nhóm (không mù đợt thi vì Form A/B khác câu hỏi); chị Hồng dạy 2 lớp có thể nhận ra giọng một số HS (nêu trung thực ở Limitations).", example: "Không hứa cả 2 người đều mù 100% — chỉ khẳng định đồng nghiệp chỉ mù lớp/nhóm (blind to class only)." },
    { id: "fc-95", classNum: 13, term: "ICC (two-way random, absolute agreement)", ipa: "/ˌɪntrəklɑːs ˌkɒrəˈleɪʃn/", vi: "Kiểm tra đồng thuận người chấm (mục tiêu ≥ .75)", explain: "Chạy trên JASP bằng mô hình two-way random, absolute agreement để kiểm tra độ nhất quán giữa 2 người chấm độc lập.", example: "Mục tiêu ICC ≥ .75 giúp chứng minh thang điểm 0–30 được chấm nhất quán giữa chị và đồng nghiệp." },
    { id: "fc-96", classNum: 13, term: "4 ANCOVA assumptions", ipa: "/əˈsʌmpʃnz/", vi: "4 giả định cần kiểm tra của ANCOVA", explain: "Chuẩn phần dư, đồng nhất phương sai (Levene), tuyến tính và đồng nhất độ dốc hồi quy; nếu vi phạm sẽ chuyển sang phương pháp robust/non-parametric.", example: "Chạy ANCOVA trên JASP (post-test, pre-test làm covariate) kèm partial eta-squared và kiểm đủ 4 giả định." },
    { id: "fc-97", classNum: 13, term: "19-week 2027 schedule & 685k VND", ipa: "/ˈskedʒuːl/ & /ˈbʌdʒɪt/", vi: "Lịch 19 tuần (2027) & Ngân sách 685.000 VNĐ", explain: "Từ 15/02/2027 (sau Tết) đến 25/06/2027: 2 tuần pilot (~10 HS lớp 6 khác) → Tuần 3 pre-test → Tuần 4–13 can thiệp 30 buổi → Tuần 14 post-test → Tuần 15–19 chấm & viết.", example: "Kinh phí tự túc ước tính 685.000 VNĐ (chưa báo giá), lưu dữ liệu offline cài mật khẩu và xóa sau 1 năm." },
    { id: "fc-98", classNum: 15, term: "Proposal FINAL (18/01/2027)", ipa: "/ˈfaɪnl prəˈpəʊzl/", vi: "Đề cương bản cuối (40% điểm môn)", explain: "Nộp ngày 18/01/2027 sau giai đoạn chỉnh sửa 28/12–18/01/2027 dựa trên góp ý của thầy Minh và bạn học từ buổi thuyết trình 27/12.", example: "Sau Class 15 (Zoom 28/12), chị dành 28/12–18/01/2027 rà lại toàn bộ số liệu và APA 7 để nộp Proposal FINAL 18/01/2027." }
  ],

  /* LUYỆN TAI: 36 câu điền/chọn từ khoá + 30 câu "Thầy hỏi gì?" = 66 câu nghe (≥60) + 8 đoạn giảng ngắn */
  listening: {
    cloze: [
      { id: "lc-01", classNum: 4, before: "Because we cannot randomly assign individual students, we use two ", answer: "intact classes", after: " at the same school.", choices: ["intact classes", "random samples", "field notes", "meta-analyses"], vi: "Vì không thể chia ngẫu nhiên từng học sinh, chúng ta dùng hai lớp nguyên vẹn ở cùng một trường." },
      { id: "lc-02", classNum: 4, before: "Why is this study ", answer: "quasi-experimental", after: " rather than a true experiment?", choices: ["quasi-experimental", "ethnographic", "corpus-based", "autoethnographic"], vi: "Tại sao nghiên cứu này là bán thực nghiệm chứ không phải thực nghiệm thật?" },
      { id: "lc-03", classNum: 4, before: "We use ", answer: "ANCOVA", after: " with the pre-test score as a covariate to control for initial differences.", choices: ["ANCOVA", "concordance", "triangulation", "saturation"], vi: "Chúng ta dùng ANCOVA với điểm pre-test làm biến đồng biến để kiểm soát chênh lệch ban đầu." },
      { id: "lc-04", classNum: 4, before: "Remember that ", answer: "correlation", after: " does not mean causation in quantitative research.", choices: ["correlation", "scaffolding", "reflexivity", "assent"], vi: "Hãy nhớ rằng tương quan không đồng nghĩa với nhân quả trong nghiên cứu định lượng." },
      { id: "lc-05", classNum: 4, before: "To check inter-rater ", answer: "reliability", after: ", two independent raters—including a blind colleague—score the coded speaking recordings.", choices: ["reliability", "reflexivity", "prosody", "maturation"], vi: "Để kiểm tra độ tin cậy giữa người chấm, hai người chấm độc lập (gồm đồng nghiệp chấm mù) chấm các bản ghi âm nói đã mã hoá." },
      { id: "lc-06", classNum: 4, before: "In addition to the p-value, you should always report the ", answer: "effect size", after: " to show how large the difference is.", choices: ["effect size", "field note", "search string", "rubric score"], vi: "Ngoài giá trị p, chị nên luôn báo cáo độ lớn hiệu ứng để cho thấy mức chênh lệch lớn cỡ nào." },
      { id: "lc-07", classNum: 4, before: "Using two parallel test forms helps reduce the ", answer: "testing effect", after: " between pre-test and post-test.", choices: ["testing effect", "social practice", "Likert scale", "open coding"], vi: "Dùng hai đề song song giúp giảm hiệu ứng quen đề giữa pre-test và post-test." },
      { id: "lc-08", classNum: 4, before: "Both classes may improve over ten weeks simply because of ", answer: "maturation", after: " and regular lessons.", choices: ["maturation", "collocation", "anonymity", "pragmatism"], vi: "Cả hai lớp đều có thể tiến bộ sau 10 tuần đơn giản vì sự trưởng thành tự nhiên và tiết học chính khoá." },
      { id: "lc-09", classNum: 4, before: "A real classroom study has high ", answer: "ecological validity", after: ", even when the sample is small.", choices: ["ecological validity", "publication bias", "semantic prosody", "open coding"], vi: "Nghiên cứu trong lớp học thật có độ giá trị sinh thái cao, dù mẫu nhỏ." },
      { id: "lc-10", classNum: 4, before: "The sentence-frame routine is your ", answer: "independent variable", after: ", and the speaking score is your dependent variable.", choices: ["independent variable", "confounding factor", "bounded system", "search string"], vi: "Thói quen khung câu là biến độc lập của chị, còn điểm nói là biến phụ thuộc." },
      { id: "lc-11", classNum: 1, before: "When working with Grade 6 learners, you need parental consent and student ", answer: "assent", after: ".", choices: ["assent", "attrition", "appraisal", "analysis"], vi: "Khi nghiên cứu học sinh lớp 6, chị cần sự đồng ý của phụ huynh và sự đồng thuận của học sinh." },
      { id: "lc-12", classNum: 1, before: "We replace student names with codes to protect their ", answer: "confidentiality", after: ".", choices: ["confidentiality", "complementarity", "generalizability", "replicability"], vi: "Chúng ta thay tên học sinh bằng mã số để bảo vệ tính bảo mật." },
      { id: "lc-13", classNum: 2, before: "My study follows a ", answer: "postpositivist", after: " paradigm because measurement in classrooms is never perfect.", choices: ["postpositivist", "constructivist", "ethnographic", "narrative"], vi: "Nghiên cứu của tôi theo hệ hình hậu thực chứng vì phép đo trong lớp học không bao giờ hoàn hảo tuyệt đối." },
      { id: "lc-14", classNum: 2, before: "Your research design must closely align with your ", answer: "research question", after: ".", choices: ["research question", "publication bias", "teaching log", "delayed test"], vi: "Thiết kế nghiên cứu phải khớp chặt với câu hỏi nghiên cứu của chị." },
      { id: "lc-15", classNum: 3, before: "Saying your small study proves effectiveness for all students is an ", answer: "overclaim", after: ".", choices: ["overclaim", "open code", "intact class", "n-gram"], vi: "Nói nghiên cứu mẫu nhỏ chứng minh hiệu quả cho mọi học sinh là lỗi nói quá." },
      { id: "lc-16", classNum: 3, before: "Good academic writers use ", answer: "hedging", after: " verbs such as 'suggests' or 'may indicate'.", choices: ["hedging", "coding", "piloting", "screening"], vi: "Người viết học thuật tốt dùng động từ rào đón như 'suggests' hoặc 'may indicate'." },
      { id: "lc-17", classNum: 5, before: "Choosing two classes at the school where you teach is ", answer: "convenience sampling", after: ".", choices: ["convenience sampling", "random assignment", "theoretical sampling", "systematic review"], vi: "Chọn hai lớp tại trường mình đang dạy là chọn mẫu thuận tiện." },
      { id: "lc-18", classNum: 5, before: "Before collecting real data, you should run ", answer: "piloting", after: " with another Grade 6 class.", choices: ["piloting", "hedging", "diffusion", "saturation"], vi: "Trước khi thu dữ liệu thật, chị nên chạy thử với một lớp 6 khác." },
      { id: "lc-19", classNum: 5, before: "In questionnaires, ", answer: "social desirability", after: " bias happens when students answer to please the teacher.", choices: ["social desirability", "ecological validity", "constant comparison", "semantic prosody"], vi: "Trong bảng hỏi, thiên lệch làm đẹp lòng xảy ra khi học sinh trả lời để cô vui." },
      { id: "lc-20", classNum: 6, before: "A ", answer: "case study", after: " investigates a bounded system in depth within its real-life context.", choices: ["case study", "meta-analysis", "survey design", "true experiment"], vi: "Nghiên cứu trường hợp khảo sát sâu một hệ thống có ranh giới trong bối cảnh thật." },
      { id: "lc-21", classNum: 6, before: "In grounded theory, researchers stop collecting data once they reach ", answer: "saturation", after: ".", choices: ["saturation", "maturation", "diffusion", "validation"], vi: "Trong lý thuyết nền, nhà nghiên cứu dừng thu dữ liệu khi đạt đến bão hoà lý thuyết." },
      { id: "lc-22", classNum: 6, before: "Grounded theory relies on ", answer: "constant comparison", after: " between new data and emerging categories.", choices: ["constant comparison", "random assignment", "blind rating", "parallel testing"], vi: "Lý thuyết nền dựa trên so sánh liên tục giữa dữ liệu mới và các nhóm mã đang nổi lên." },
      { id: "lc-23", classNum: 7, before: "Ethnographers practice ", answer: "reflexivity", after: " to examine how their own beliefs shape the research.", choices: ["reflexivity", "replicability", "reliability", "anonymity"], vi: "Nhà dân tộc học thực hành tính phản tư để soi lại niềm tin của mình ảnh hưởng đến nghiên cứu thế nào." },
      { id: "lc-24", classNum: 7, before: "An ", answer: "emic", after: " perspective tries to understand classroom culture from the insiders' point of view.", choices: ["emic", "etic", "exact", "experimental"], vi: "Góc nhìn emic cố gắng hiểu văn hoá lớp học từ góc độ người trong cuộc." },
      { id: "lc-25", classNum: 8, before: "In Halliday's SFL, tenor and mood belong to the ", answer: "interpersonal", after: " metafunction.", choices: ["interpersonal", "ideational", "textual", "experimental"], vi: "Trong SFL của Halliday, tenor và mood thuộc siêu chức năng liên nhân." },
      { id: "lc-26", classNum: 8, before: "A major risk of small-scale discourse analysis is ", answer: "cherry-picking", after: " examples that fit your claim.", choices: ["cherry-picking", "blind rating", "member checking", "data coding"], vi: "Rủi ro lớn của phân tích diễn ngôn quy mô nhỏ là chọn lọc ví dụ thiên vị khớp lập luận mình muốn." },
      { id: "lc-27", classNum: 8, before: "Corpus linguists look at ", answer: "concordance", after: " lines to see a keyword in context.", choices: ["concordance", "covariate", "construct", "convenience"], vi: "Nhà ngôn ngữ học ngữ liệu xem các dòng concordance để thấy từ khoá trong ngữ cảnh." },
      { id: "lc-28", classNum: 8, before: "Critical Discourse Analysis links text, discursive practice, and ", answer: "social practice", after: ".", choices: ["social practice", "teaching log", "control group", "search string"], vi: "Phân tích diễn ngôn phê phán liên kết văn bản, thực hành diễn ngôn và thực hành xã hội." },
      { id: "lc-29", classNum: 9, before: "Mixed methods research is often linked to ", answer: "pragmatism", after: " because it focuses on solving practical problems.", choices: ["pragmatism", "positivism", "ethnography", "appreciation"], vi: "Nghiên cứu phương pháp hỗn hợp thường gắn với thuyết thực dụng vì tập trung giải quyết vấn đề thực tiễn." },
      { id: "lc-30", classNum: 9, before: "You must have a clear rationale for mixing, such as ", answer: "triangulation", after: " or complementarity.", choices: ["triangulation", "maturation", "diffusion", "attrition"], vi: "Chị phải có lý do rõ ràng khi kết hợp, chẳng hạn tam giác hoá hoặc bổ trợ." },
      { id: "lc-31", classNum: 9, before: "Action research follows a cycle of plan, act, observe, and ", answer: "reflect", after: ".", choices: ["reflect", "randomize", "replicate", "regress"], vi: "Nghiên cứu hành động đi theo chu trình lập kế hoạch, hành động, quan sát và phản tư." },
      { id: "lc-32", classNum: 9, before: "When qualitative interviews help explain quantitative test scores, that rationale is ", answer: "complementarity", after: ".", choices: ["complementarity", "confidentiality", "generalizability", "reliability"], vi: "Khi phỏng vấn định tính giúp giải thích điểm số định lượng, lý do kết hợp đó là tính bổ trợ." },
      { id: "lc-33", classNum: 10, before: "Unlike a narrative review, a ", answer: "systematic review", after: " follows an explicit and replicable protocol.", choices: ["systematic review", "case study", "convenience sample", "delayed post-test"], vi: "Khác với tổng quan tường thuật, tổng quan hệ thống tuân theo quy trình rõ ràng và lặp lại được." },
      { id: "lc-34", classNum: 10, before: "A ", answer: "meta-analysis", after: " statistically combines effect sizes across multiple quantitative studies.", choices: ["meta-analysis", "field note", "teaching log", "discourse analysis"], vi: "Phân tích gộp kết hợp thống kê độ lớn hiệu ứng từ nhiều nghiên cứu định lượng." },
      { id: "lc-35", classNum: 10, before: "Systematic reviewers state ", answer: "inclusion criteria", after: " clearly so others can replicate the search.", choices: ["inclusion criteria", "intact classes", "interpersonal moods", "practice effects"], vi: "Người làm tổng quan hệ thống nêu rõ tiêu chí chọn bài để người khác lặp lại được tìm kiếm." },
      { id: "lc-36", classNum: 10, before: "Because null results are harder to publish, systematic reviews watch out for ", answer: "publication bias", after: ".", choices: ["publication bias", "rater bias", "testing effect", "diffusion threat"], vi: "Vì kết quả không có ý nghĩa khó đăng hơn, tổng quan hệ thống phải để ý thiên lệch xuất bản." }
    ],

    questions: [
      { id: "lq-01", text: "So what do you mean by intact classes?", options: ["Ý chị 'các lớp nguyên vẹn có sẵn' là gì?", "Chị chia học sinh thành mấy nhóm nhỏ?", "Lớp chị có bao nhiêu tiết một tuần?", "Bài kiểm tra trước kéo dài bao lâu?"], correct: 0, replyTip: "They are existing Grade 6 classes assigned by the school, so I cannot regroup individual students." },
      { id: "lq-02", text: "Who can add something to that point?", options: ["Ai có thể bổ sung thêm cho ý vừa rồi không?", "Ai chưa nộp bài tập tuần trước?", "Chúng ta có nên nghỉ giải lao không?", "Ai muốn đọc to đoạn đầu tiên?"], correct: 0, replyTip: "I think I can add a brief point based on page..." },
      { id: "lq-03", text: "Why is this design quasi-experimental rather than true experimental?", options: ["Vì sao thiết kế này là bán thực nghiệm chứ không phải thực nghiệm thật?", "Vì sao chị không dùng bảng hỏi khảo sát?", "Thiết kế này mất bao nhiêu tuần để chạy?", "Tại sao chị chọn hai trường khác nhau?"], correct: 0, replyTip: "Because individual students are not randomly assigned; I use two intact classes." },
      { id: "lq-04", text: "How does your method align with your research question?", options: ["Phương pháp của chị khớp với câu hỏi nghiên cứu như thế nào?", "Chị lấy tài liệu tham khảo từ cơ sở dữ liệu nào?", "Học sinh có thích khung câu không?", "Khi nào chị bắt đầu thu dữ liệu?"], correct: 0, replyTip: "My RQ asks about the effect on complete-sentence answers, so a pre/post quasi-experiment directly tests that." },
      { id: "lq-05", text: "Could you clarify what your dependent variable is?", options: ["Chị có thể nói rõ biến phụ thuộc của chị là gì không?", "Chị có thể đọc lại tiêu đề đề cương không?", "Có bao nhiêu học sinh vắng mặt?", "Giáo viên khác có dạy cùng chị không?"], correct: 0, replyTip: "My DV is students' complete-sentence speaking score from 0 to 30." },
      { id: "lq-06", text: "Why did you choose ANCOVA instead of an independent t-test?", options: ["Vì sao chị chọn ANCOVA thay vì t-test mẫu độc lập?", "Vì sao chị dùng phần mềm JASP thay vì Excel?", "Vì sao chị không chạy kiểm định chi-square?", "Điểm trung bình pre-test của hai lớp là bao nhiêu?"], correct: 0, replyTip: "Because two intact classes may differ at the start, and ANCOVA controls for pre-test scores." },
      { id: "lq-07", text: "What is the biggest threat to internal validity in your proposal?", options: ["Mối đe doạ lớn nhất với độ giá trị nội tại trong đề cương chị là gì?", "Kết quả quan trọng nhất chị mong đợi là gì?", "Hạn nộp bản cuối là ngày nào?", "Khung lý thuyết chính của chị tên gì?"], correct: 0, replyTip: "Selection bias because of intact classes, followed by researcher bias." },
      { id: "lq-08", text: "How will you prevent rater bias when scoring the speaking tests?", options: ["Chị sẽ tránh thiên lệch người chấm bài nói bằng cách nào?", "Chị sẽ dạy nhóm đối chứng hoạt động gì?", "Chị sẽ xin phép hiệu trưởng ra sao?", "Học sinh có được mang khung câu về nhà không?"], correct: 0, replyTip: "Two independent raters score coded recordings (S01): my colleague scores blind to class condition, and I check reliability with ICC ≥ .75." },
      { id: "lq-09", text: "Can you generalize your findings to all Grade 6 students in Vietnam?", options: ["Chị có thể khái quát kết quả cho mọi học sinh lớp 6 ở Việt Nam không?", "Học sinh lớp 6 có gặp khó khăn với ngữ pháp không?", "Nghiên cứu trước làm ở trường nào?", "Chị có dự định phỏng vấn phụ huynh không?"], correct: 0, replyTip: "No, because it is a small convenience sample from one school; it can only inform similar contexts." },
      { id: "lq-10", text: "Does anyone see a limitation in how the authors collected their data?", options: ["Có ai thấy hạn chế nào trong cách tác giả thu thập dữ liệu không?", "Có ai biết tác giả bài báo dạy ở trường nào không?", "Bài báo này được xuất bản năm nào?", "Mọi người đã đọc hết chương 4 chưa?"], correct: 0, replyTip: "It seems to me that the sample size is quite small, so we should interpret the findings carefully." },
      { id: "lq-11", text: "What evidence in the article supports that claim?", options: ["Bằng chứng nào trong bài báo ủng hộ nhận định đó?", "Bài báo này có bao nhiêu tài liệu tham khảo?", "Tác giả dùng phần mềm nào để vẽ biểu đồ?", "Ai là người dẫn thảo luận hôm nay?"], correct: 0, replyTip: "Let me check page... In the results section, it seems that..." },
      { id: "lq-12", text: "Are you sure that p greater than point zero five means the two groups are identical?", options: ["Chị có chắc p > .05 nghĩa là hai nhóm giống hệt nhau không?", "Chị có chắc p < .05 là có lỗi tính toán không?", "Hai nhóm có cùng sĩ số không?", "Chị đã chạy xong thống kê chưa?"], correct: 0, replyTip: "No, p > .05 only means we do not have enough statistical evidence to show a difference." },
      { id: "lq-13", text: "Why didn't you randomly assign the students into two groups?", options: ["Tại sao chị không phân ngẫu nhiên học sinh vào hai nhóm?", "Tại sao chị không dạy cả hai lớp cùng phương pháp?", "Tại sao bài kiểm tra chỉ có 10 câu?", "Tại sao chị chọn lớp 6 thay vì lớp 9?"], correct: 0, replyTip: "Regrouping students would disrupt normal schooling, and the school does not allow it." },
      { id: "lq-14", text: "How do you handle ethical issues since your participants are children?", options: ["Chị xử lý vấn đề đạo đức thế nào khi người tham gia là trẻ em?", "Học sinh có cần mang điện thoại đi học không?", "Phụ huynh có tham gia chấm bài không?", "Thời gian ghi âm mỗi em mất mấy phút?"], correct: 0, replyTip: "I get school permission, parental consent, student assent, code the recordings, and exclude scores from grades." },
      { id: "lq-15", text: "What is your rationale for mixing quantitative and qualitative methods?", options: ["Lý do kết hợp phương pháp định lượng và định tính là gì?", "Thứ tự các bước trong bài thuyết trình là gì?", "Sự khác nhau giữa khảo sát và quan sát là gì?", "Bao nhiêu nguồn là đủ cho tổng quan tài liệu?"], correct: 0, replyTip: "There should be a clear purpose, such as triangulation or complementarity." },
      { id: "lq-16", text: "How is a systematic review different from a regular literature review?", options: ["Tổng quan hệ thống khác tổng quan tài liệu thông thường chỗ nào?", "Tổng quan hệ thống có cần thu thập dữ liệu lớp học không?", "Tổng quan hệ thống phải dài ít nhất bao nhiêu trang?", "Tổng quan hệ thống chỉ dùng cho nghiên cứu định tính phải không?"], correct: 0, replyTip: "A systematic review uses an explicit, replicable search and screening protocol with clear criteria." },
      { id: "lq-17", text: "Could you explain the difference between action research and a quasi-experiment?", options: ["Chị giải thích sự khác nhau giữa nghiên cứu hành động và bán thực nghiệm được không?", "Chị giải thích sự khác nhau giữa SFL và CDA được không?", "Chị nói lại mục tiêu bài học hôm nay được không?", "Nghiên cứu hành động có cần chạy ANCOVA không?"], correct: 0, replyTip: "Action research uses iterative plan-act-observe-reflect cycles to improve one's own practice; quasi-experiments test an IV against a comparison group." },
      { id: "lq-18", text: "What do you think might cause the comparison group to improve as well?", options: ["Chị nghĩ điều gì có thể khiến nhóm so sánh cũng tiến bộ?", "Chị nghĩ học sinh lớp so sánh sẽ bỏ học giữa chừng không?", "Nhóm so sánh học giáo trình khác phải không?", "Nhóm so sánh có làm pre-test không?"], correct: 0, replyTip: "Maturation and regular English classes, which is why having a comparison group is essential." },
      { id: "lq-19", text: "Where do you see the researcher's reflexivity in this ethnographic study?", options: ["Chị thấy tính phản tư của nhà nghiên cứu ở đâu trong bài dân tộc học này?", "Chị thấy cỡ mẫu của bài dân tộc học này có đủ lớn không?", "Bài dân tộc học này dùng thang đo Likert mấy bậc?", "Bài này có nhóm đối chứng không?"], correct: 0, replyTip: "It appears when the authors reflect on their own roles as teachers and how that shaped their interpretation." },
      { id: "lq-20", text: "Why might corpus linguistics miss important aspects of classroom discourse?", options: ["Vì sao ngôn ngữ học ngữ liệu có thể bỏ sót các khía cạnh quan trọng của diễn ngôn lớp học?", "Vì sao ngữ liệu cần máy tính để đếm tần suất?", "Từ nào xuất hiện nhiều nhất trong bài báo?", "Chị có thích phân tích diễn ngôn không?"], correct: 0, replyTip: "Corpus analysis is broad and quantitative, so it can lose deep social context and tone." },
      { id: "lq-21", text: "How will you avoid the testing effect in your speaking assessment?", options: ["Chị sẽ tránh hiệu ứng quen đề trong bài đánh giá nói bằng cách nào?", "Chị sẽ tính điểm trung bình bằng công thức nào?", "Mỗi học sinh trả lời trong bao nhiêu giây?", "Chị có cho học sinh xem đáp án trước không?"], correct: 0, replyTip: "I will use two parallel speaking test forms with equivalent difficulty for the pre-test and post-test." },
      { id: "lq-22", text: "Is ten weeks really enough to see a meaningful change?", options: ["10 tuần có thực sự đủ để thấy thay đổi đáng kể không?", "Chị có thể kéo dài nghiên cứu sang 2 năm không?", "Một học kỳ có bao nhiêu tuần dạy?", "Học sinh lớp 6 có học thứ Bảy không?"], correct: 0, replyTip: "Ten weeks equals about 30 lessons or 300 minutes of routine, likely enough for sentence completeness, though grammar accuracy may take longer." },
      { id: "lq-23", text: "Why did you adopt postpositivism rather than positivism?", options: ["Vì sao chị chọn hậu thực chứng thay vì thực chứng?", "Vì sao chị không chọn thuyết kiến tạo?", "Hậu thực chứng ra đời năm nào?", "Thuyết thực dụng dùng cho định tính phải không?"], correct: 0, replyTip: "Because classroom measurement is never completely error-free; I aim to minimize bias and report limitations honestly." },
      { id: "lq-24", text: "How does your proposal address the gap in Purba and Marsevani (2021)?", options: ["Đề cương của chị lấp khoảng trống của Purba & Marsevani (2021) ra sao?", "Purba & Marsevani (2021) xuất bản trên tạp chí nào?", "Chị có liên hệ trực tiếp với tác giả không?", "Bài đó dùng bao nhiêu bảng hỏi?"], correct: 0, replyTip: "Their study had 25 Grade 7 students with no control group; my proposal adds a comparison group and ANCOVA." },
      { id: "lq-25", text: "What role does the teaching log play in your study?", options: ["Nhật ký giảng dạy (teaching log) đóng vai trò gì trong nghiên cứu của chị?", "Học sinh có phải tự viết nhật ký không?", "Nhật ký giảng dạy có tính vào điểm DV không?", "Chị viết nhật ký bằng tiếng Việt hay tiếng Anh?"], correct: 0, replyTip: "It tracks extraneous variables like absences, class times, and school events to document fidelity." },
      { id: "lq-26", text: "Would you say this paper is making an overclaim in the conclusion?", options: ["Chị có cho rằng bài báo này đang nói quá trong phần kết luận không?", "Chị có nghĩ phần mở đầu bài báo quá ngắn không?", "Bài báo này có thiếu bảng biểu không?", "Nhóm trình bày có bị lố giờ không?"], correct: 0, replyTip: "It seems a bit strong given the small sample; more hedged language like 'suggests' would be safer." },
      { id: "lq-27", text: "What is the relationship between a systematic review and a meta-analysis?", options: ["Mối quan hệ giữa tổng quan hệ thống và phân tích gộp là gì?", "Phân tích gộp có dùng cho phỏng vấn không?", "PRISMA là tên một phần mềm thống kê phải không?", "Cần bao nhiêu bài báo để viết một bài bình luận?"], correct: 0, replyTip: "Meta-analysis is a statistical method for pooling results across studies and may be used within a systematic review." },
      { id: "lq-28", text: "Which metafunction in SFL deals with relationships and attitude?", options: ["Siêu chức năng nào trong SFL xử lý quan hệ và thái độ?", "Siêu chức năng nào xử lý cấu trúc đoạn văn?", "SFL do tác giả nào đề xuất?", "Khung Appraisal có mấy nhóm lớn?"], correct: 0, replyTip: "The interpersonal metafunction, which relates to tenor and mood." },
      { id: "lq-29", text: "How will you make sure the comparison class is treated fairly?", options: ["Chị đảm bảo lớp so sánh được đối xử công bằng bằng cách nào?", "Lớp so sánh có phải học thêm giờ không?", "Lớp so sánh có biết mình bị chấm điểm không?", "Giáo viên lớp so sánh có được trả thù lao không?"], correct: 0, replyTip: "They receive regular 10-minute warm-ups during the study and will get the sentence-frame routine afterwards." },
      { id: "lq-30", text: "Before we wrap up, does anyone have a quick comment or suggestion?", options: ["Trước khi kết thúc, có ai có nhận xét nhanh hay gợi ý nào không?", "Trước khi kết thúc, ai muốn làm lại bài kiểm tra?", "Tuần sau lớp nghỉ học phải không?", "Ai chưa gửi slide lên Classroom?"], correct: 0, replyTip: "Dùng ngay khung W-L-S: What worked → What we learned → Small suggestion!" }
    ],

    lectures: [
      {
        id: "ll-01",
        classNum: 2,
        title: "Đoạn 1: Hệ hình & Sự nhất quán trong Đề cương",
        audioText: "When you design a research proposal, everything starts with your research question. Your paradigm shapes how you see reality and evidence. If you test the effect of a classroom routine using test scores, postpositivism is usually the best fit. It accepts that human measurement is never perfect, so we work hard to reduce bias and report limitations honestly. Make sure your question, design, and analysis all point in the same direction.",
        keywords: ["research question", "paradigm", "postpositivism", "bias", "limitations"],
        summaryVi: "Đề cương bắt đầu từ câu hỏi nghiên cứu (RQ). Hệ hình postpositivism phù hợp với đo điểm lớp học vì chấp nhận đo lường không hoàn hảo, tập trung giảm thiên lệch và báo cáo giới hạn trung thực."
      },
      {
        id: "ll-02",
        classNum: 4,
        title: "Đoạn 2: Bán thực nghiệm & Vì sao dùng ANCOVA",
        audioText: "In real schools, teachers rarely get permission to randomly assign individual students into groups. That is why classroom researchers often use a quasi-experimental design with two intact classes. However, intact classes may start at slightly different levels before the intervention begins. To address this confounding factor, we administer a pre-test and run ANCOVA with the pre-test score as a covariate. Remember to report both the p-value and the effect size so readers know how meaningful the gain is.",
        keywords: ["quasi-experimental", "intact classes", "confounding", "ANCOVA", "effect size"],
        summaryVi: "Trong trường thật khó chia ngẫu nhiên từng HS nên dùng bán thực nghiệm với 2 lớp nguyên vẹn. Để kiểm soát chênh lệch ban đầu, cần làm pre-test và chạy ANCOVA (pre-test làm covariate), kèm báo cáo p-value và effect size."
      },
      {
        id: "ll-03",
        classNum: 5,
        title: "Đoạn 3: Bảng hỏi, Chạy thử & Thiên lệch tự báo cáo",
        audioText: "Survey research is great for capturing attitudes or beliefs from a large group of learners quickly. Still, a good questionnaire is much harder to write than it looks. You need to avoid double-barreled items and run piloting with a similar group before the main study. Always check reliability and construct validity, especially when adapting items into Vietnamese. Finally, keep in mind that self-report data can suffer from social desirability bias.",
        keywords: ["survey", "double-barreled", "piloting", "validity", "social desirability"],
        summaryVi: "Khảo sát tốt để đo thái độ mẫu lớn nhưng dễ mắc lỗi câu hỏi gộp (double-barreled). Cần pilot trước, kiểm định độ tin cậy/giá trị khi Việt hoá, và lưu ý thiên lệch trả lời cho đẹp lòng."
      },
      {
        id: "ll-04",
        classNum: 6,
        title: "Đoạn 4: Nghiên cứu Trường hợp & Lý thuyết Nền",
        audioText: "Qualitative researchers often choose a case study when they want deep insight into a bounded system, such as one classroom or two shy learners. Instead of statistical generalization, they aim for thick description and transferability. Grounded theory has a different goal: building a new theory directly from the data. Researchers use open coding and constant comparison, collecting data until they reach saturation. Both designs value depth and context over large sample sizes.",
        keywords: ["case study", "bounded system", "transferability", "grounded theory", "saturation"],
        summaryVi: "Case study đào sâu một hệ thống có ranh giới để tạo mô tả dày và khả năng chuyển giao. Grounded theory xây lý thuyết từ dữ liệu qua mã hoá mở, so sánh liên tục cho tới khi bão hoà dữ liệu."
      },
      {
        id: "ll-05",
        classNum: 7,
        title: "Đoạn 5: Dân tộc học & Tính phản tư",
        audioText: "Ethnography asks the researcher to spend extended time inside a community to understand its everyday culture. Through participant observation and detailed field notes, the researcher looks for an emic, or insider, perspective. Because the researcher is the main instrument, reflexivity is essential throughout the project. In autoethnography, teachers even examine their own professional experiences systematically. Without prolonged engagement and reflexivity, an ethnographic claim remains superficial.",
        keywords: ["ethnography", "participant observation", "emic", "reflexivity", "autoethnography"],
        summaryVi: "Dân tộc học đòi hỏi gắn bó dài hạn, quan sát tham dự và ghi chép thực địa để hiểu góc nhìn người trong cuộc (emic). Tính phản tư (reflexivity) là cốt lõi; tự dân tộc học soi rọi chính trải nghiệm của giáo viên."
      },
      {
        id: "ll-06",
        classNum: 8,
        title: "Đoạn 6: Phân tích Diễn ngôn & Ngôn ngữ học Ngữ liệu",
        audioText: "Discourse analysis and corpus-based research look at language from two complementary angles. In Systemic Functional Linguistics, Halliday highlights three metafunctions: ideational, interpersonal, and textual. Critical Discourse Analysis connects the text to discursive practice and wider social power, though small samples risk cherry-picking. Corpus linguistics, on the other hand, examines frequency, collocation, and concordance lines across large datasets. Combining both helps balance contextual depth with quantitative patterns.",
        keywords: ["metafunctions", "cherry-picking", "corpus", "collocation", "concordance"],
        summaryVi: "SFL phân tích 3 siêu chức năng; CDA nối văn bản với quyền lực xã hội nhưng mẫu nhỏ dễ cherry-picking. Corpus xem tần suất, collocation và concordance trên kho lớn nhưng dễ mất ngữ cảnh sâu."
      },
      {
        id: "ll-07",
        classNum: 9,
        title: "Đoạn 7: Phương pháp Hỗn hợp & Nghiên cứu Hành động",
        audioText: "Mixed methods research is not simply putting a survey and an interview in the same paper. Grounded in pragmatism, it requires a clear rationale such as triangulation, complementarity, or development, and real integration of the findings. Action research is another practical approach, led by teachers inside their own classrooms. It works through repeated cycles of plan, act, observe, and reflect to solve local teaching problems. Both approaches bridge academic research and real classroom needs.",
        keywords: ["pragmatism", "triangulation", "complementarity", "action research", "reflect"],
        summaryVi: "Mixed methods dựa trên pragmatism, bắt buộc có lý do kết hợp (triangulation, complementarity, development...) và tích hợp kết quả. Action research do giáo viên làm theo chu trình lặp Plan–Act–Observe–Reflect."
      },
      {
        id: "ll-08",
        classNum: 10,
        title: "Đoạn 8: Tổng quan Hệ thống & Phân tích Gộp",
        audioText: "A systematic review synthesizes existing studies using an explicit, transparent, and replicable protocol. Unlike a traditional narrative review, researchers document their databases, search strings, and inclusion criteria step by step. Meta-analysis statistically pools results across comparable studies and may be included in a systematic review. Reviewers also conduct quality appraisal and watch out for publication bias. In Class 10, Ngo and colleagues use this method to examine how generative AI affects equity in language education.",
        keywords: ["systematic review", "replicable", "inclusion criteria", "meta-analysis", "publication bias"],
        summaryVi: "Systematic review tổng hợp theo quy trình minh bạch, lặp lại được (khác narrative review). Meta-analysis là phương pháp gộp thống kê effect size; systematic review có thể có hoặc không dùng nó. Cần đánh giá chất lượng và cảnh giác publication bias."
      }
    ]
  },

  /* THÁM TỬ THIẾT KẾ: 32 tình huống lớp học thật lớp 6-9 (≥30) + 12 vòng Bắt lỗi nói quá */
  detective: {
    designs: [
      "quasi-experiment",
      "pre-experiment",
      "true experiment",
      "survey",
      "case study",
      "grounded theory",
      "ethnography",
      "action research",
      "mixed methods",
      "discourse analysis",
      "corpus-based",
      "systematic review"
    ],
    designLabels: {
      "quasi-experiment": "Quasi-experiment (Bán thực nghiệm)",
      "pre-experiment": "Pre-experiment (Tiền thực nghiệm)",
      "true experiment": "True experiment (Thực nghiệm thật)",
      "survey": "Survey (Khảo sát)",
      "case study": "Case study (Nghiên cứu trường hợp)",
      "grounded theory": "Grounded theory (Lý thuyết nền)",
      "ethnography": "Ethnography (Dân tộc học)",
      "action research": "Action research (Nghiên cứu hành động)",
      "mixed methods": "Mixed methods (Phương pháp hỗn hợp)",
      "discourse analysis": "Discourse analysis (Phân tích diễn ngôn)",
      "corpus-based": "Corpus-based (Dựa trên ngữ liệu)",
      "systematic review": "Systematic review (Tổng quan hệ thống)"
    },
    cases: [
      {
        id: "dt-01",
        grade: "Lớp 6",
        scenario: "Cô Hồng chọn 2 lớp 6A và 6B có sẵn tại trường THCS, bốc thăm lớp 6A luyện thói quen khung câu 10 phút đầu giờ trong 10 tuần, lớp 6B làm warm-up thường cùng 10 phút. Cả hai lớp thi nói 1-1 trước và sau can thiệp, xử lý bằng ANCOVA.",
        options: ["quasi-experiment", "true experiment", "action research", "case study"],
        answer: "quasi-experiment",
        whyCorrect: "Có can thiệp, có nhóm so sánh và pre/post-test nhưng dùng 2 lớp nguyên vẹn có sẵn (intact classes), không chia ngẫu nhiên từng học sinh.",
        whyWrong: {
          "true experiment": "Ngẫu nhiên hoá có thể ở cấp cá nhân hoặc cấp lớp. Tình huống này có bốc thăm lớp, nên đáp án quasi đang theo cách gọi trong BRIEF; cần xác nhận với giảng viên. Chỉ hai lớp không tách được hiệu ứng can thiệp khỏi hiệu ứng lớp.",
          "action research": "Action research xoay quanh chu trình lặp Plan–Act–Observe–Reflect để điều chỉnh dạy học tại chỗ, không đặt trọng tâm vào thiết kế 2 nhóm đối chứng cố định + ANCOVA.",
          "case study": "Case study đào sâu mô tả định tính một hệ thống nhỏ, không kiểm định tác động biến độc lập bằng ANCOVA."
        }
      },
      {
        id: "dt-02",
        grade: "Lớp 7",
        scenario: "Một nhóm nghiên cứu gom danh sách 90 học sinh lớp 7 tình nguyện tham gia câu lạc bộ hè, dùng phần mềm bốc thăm ngẫu nhiên từng em vào phòng A (học từ vựng bằng flashcard giãn cách) và phòng B (đọc lặp danh sách từ), sau đó đo bài kiểm tra sau 4 tuần.",
        options: ["true experiment", "quasi-experiment", "survey", "corpus-based"],
        answer: "true experiment",
        whyCorrect: "Có can thiệp kiểm soát và phân ngẫu nhiên ở cấp độ TỪNG CÁ NHÂN học sinh (random assignment) vào 2 điều kiện.",
        whyWrong: {
          "quasi-experiment": "Không dùng lớp có sẵn mà đã bốc thăm ngẫu nhiên từng học sinh nên đây là thực nghiệm thật.",
          "survey": "Không phải khảo sát thái độ mà là thử nghiệm có can thiệp và đo điểm kiểm tra.",
          "corpus-based": "Không phân tích kho văn bản điện tử lớn."
        }
      },
      {
        id: "dt-03",
        grade: "Lớp 8",
        scenario: "Một giáo viên phát bảng hỏi thang Likert 5 bậc cho 320 học sinh lớp 8 ở 3 trường THCS trong thành phố để đo mức độ lo âu khi nghe tiếng Anh và thói quen tự luyện nghe ở nhà.",
        options: ["survey", "ethnography", "quasi-experiment", "discourse analysis"],
        answer: "survey",
        whyCorrect: "Thu thập thái độ, cảm nhận và thói quen tự báo cáo từ mẫu lớn bằng bảng hỏi chuẩn hoá.",
        whyWrong: {
          "ethnography": "Không có quan sát tham dự dài hạn tại lớp học.",
          "quasi-experiment": "Không có can thiệp dạy học hay so sánh nhóm trước/sau.",
          "discourse analysis": "Không phân tích ngôn ngữ trong tương tác hay văn bản."
        }
      },
      {
        id: "dt-04",
        grade: "Lớp 6",
        scenario: "Nhà nghiên cứu theo dõi sâu 2 học sinh lớp 6 có nền tảng tiếng Anh rất yếu nhưng vượt bậc trong 1 học kỳ, thu thập phỏng vấn các em, phụ huynh, giáo viên và vở ghi chép trên lớp.",
        options: ["case study", "survey", "true experiment", "systematic review"],
        answer: "case study",
        whyCorrect: "Nghiên cứu sâu một hệ thống có ranh giới rõ (2 HS cụ thể trong 1 học kỳ) bằng nhiều nguồn dữ liệu trong bối cảnh thật.",
        whyWrong: {
          "survey": "Không phải đo định lượng trên mẫu lớn bằng bảng hỏi.",
          "true experiment": "Không có chia nhóm ngẫu nhiên hay can thiệp thử nghiệm.",
          "systematic review": "Thu dữ liệu trực tiếp từ HS chứ không tổng hợp các nghiên cứu đã xuất bản."
        }
      },
      {
        id: "dt-05",
        grade: "Lớp 9",
        scenario: "Nhận thấy lớp 9C mình đang dạy hay thụ động khi luyện viết đoạn văn, cô Lan lập kế hoạch áp dụng bảng kiểm tự sửa (vòng 1), quan sát sản phẩm và phản hồi HS, thấy còn rối nên rút gọn bảng kiểm và thử lại ở vòng 2 rồi phản tư.",
        options: ["action research", "quasi-experiment", "grounded theory", "ethnography"],
        answer: "action research",
        whyCorrect: "Do chính giáo viên thực hiện trong lớp mình theo chu trình xoắn ốc Plan → Act → Observe → Reflect để cải tiến thực hành ngay lập tức.",
        whyWrong: {
          "quasi-experiment": "Không có nhóm đối chứng và không giữ nguyên can thiệp cố định để kiểm định thống kê mà điều chỉnh liên tục giữa các vòng.",
          "grounded theory": "Mục tiêu là cải thiện dạy học tại lớp chứ không xây lý thuyết mới từ dữ liệu đa nguồn.",
          "ethnography": "Không nhằm mô tả văn hoá cộng đồng dài hạn mà là can thiệp cải tiến thực hành."
        }
      },
      {
        id: "dt-06",
        grade: "Lớp 8",
        scenario: "Để tìm hiểu bài luyện phát âm trực tuyến hiệu quả thế nào, tác giả trước hết đo điểm pre/post-test của 60 HS lớp 8 (định lượng), sau đó phỏng vấn sâu 10 em có điểm tăng cao nhất và thấp nhất để giải thích vì sao kết quả khác nhau, rồi tích hợp hai nguồn dữ liệu.",
        options: ["mixed methods", "case study", "quasi-experiment", "survey"],
        answer: "mixed methods",
        whyCorrect: "Kết hợp có chủ đích nhánh định lượng (điểm số) và định tính (phỏng vấn) theo lý do complementarity và có tích hợp giải thích lẫn nhau.",
        whyWrong: {
          "case study": "Có cấu trúc đo định lượng trên 60 HS kết nối trực tiếp với phỏng vấn giải thích nối tiếp (explanatory sequential MM).",
          "quasi-experiment": "Thiếu phần giải thích nhánh phỏng vấn định tính được tích hợp vào thiết kế.",
          "survey": "Không chỉ dùng bảng hỏi khảo sát."
        }
      },
      {
        id: "dt-07",
        grade: "Lớp 7",
        scenario: "Nhà nghiên cứu thu thập 400 bài luận ngắn viết bằng tiếng Anh của học sinh lớp 7, đưa vào phần mềm AntConc để thống kê tần suất (frequency) và các dòng concordance của từ nối 'because' và 'so'.",
        options: ["corpus-based", "discourse analysis", "survey", "systematic review"],
        answer: "corpus-based",
        whyCorrect: "Xây dựng kho văn bản điện tử quy mô lớn và dùng công cụ phần mềm phân tích tần suất, concordance/KWIC.",
        whyWrong: {
          "discourse analysis": "DA thường đọc sâu định tính vài văn bản trong ngữ cảnh xã hội, không chạy phần mềm đếm tần suất trên 400 bài.",
          "survey": "Dữ liệu là bài viết ngôn ngữ thật, không phải bảng hỏi tự báo cáo.",
          "systematic review": "Không tổng hợp các bài báo khoa học đã công bố."
        }
      },
      {
        id: "dt-08",
        grade: "Lớp 9",
        scenario: "Tác giả chọn 4 đoạn hội thoại ghi âm trong giờ thảo luận tiếng Anh lớp 9 và phân tích chi tiết cách giáo viên dùng câu hỏi, đại từ và ngữ khí (mood/tenor theo SFL) để điều phối quyền phát biểu trong lớp.",
        options: ["discourse analysis", "corpus-based", "ethnography", "grounded theory"],
        answer: "discourse analysis",
        whyCorrect: "Phân tích sâu cấu trúc ngôn ngữ trong tương tác thật (dùng khung SFL: mood, tenor) trên mẫu nhỏ để hiểu cách ngôn ngữ kiến tạo quan hệ.",
        whyWrong: {
          "corpus-based": "Mẫu chỉ 4 đoạn hội thoại, phân tích thủ công theo chiều sâu chứ không thống kê kho dữ liệu lớn.",
          "ethnography": "Tập trung vào phân tích ngôn từ văn bản/hội thoại chứ không phải nghiên cứu văn hoá dài hạn bằng quan sát tham dự.",
          "grounded theory": "Đã áp dụng khung lý thuyết SFL sẵn có thay vì xây lý thuyết mới từ con số 0."
        }
      },
      {
        id: "dt-09",
        grade: "Lớp 6–9",
        scenario: "Nhà nghiên cứu sống và dự giờ đều đặn suốt một năm học tại một trường THCS vùng cao, ghi field notes và trò chuyện tự nhiên để hiểu văn hoá sử dụng tiếng Việt, tiếng dân tộc và tiếng Anh của học sinh từ góc nhìn người trong cuộc.",
        options: ["ethnography", "case study", "action research", "grounded theory"],
        answer: "ethnography",
        whyCorrect: "Đắm mình dài hạn (1 năm học), quan sát tham dự, field notes và tìm hiểu văn hoá ngôn ngữ theo góc nhìn emic.",
        whyWrong: {
          "case study": "Điểm nổi bật ở đây là đắm mình dài hạn để hiểu VĂN HOÁ cộng đồng và góc nhìn emic — đặc trưng cốt lõi của ethnography.",
          "action research": "Nhà nghiên cứu không trực tiếp can thiệp lặp vòng để sửa bài dạy của mình.",
          "grounded theory": "Trọng tâm là mô tả văn hoá thực hành ngôn ngữ chứ không xây mô hình quy trình qua theoretical sampling."
        }
      },
      {
        id: "dt-10",
        grade: "Lớp 6–9",
        scenario: "Chưa có mô hình sẵn giải thích cách giáo viên THCS quyết định khi nào chuyển sang tiếng Việt trong tiết tiếng Anh; tác giả phỏng vấn từng đợt giáo viên, mã hoá mở → trục → chọn lọc, so sánh liên tục và chọn thêm người phỏng vấn đến khi bão hoà dữ liệu để đề xuất mô hình mới.",
        options: ["grounded theory", "case study", "ethnography", "discourse analysis"],
        answer: "grounded theory",
        whyCorrect: "Hội đủ đặc trưng của Grounded Theory: chưa áp lý thuyết sẵn, mã hoá nhiều tầng, constant comparison, theoretical sampling và saturation để xây lý thuyết mới.",
        whyWrong: {
          "case study": "Không giới hạn trong 1 hệ thống có ranh giới mà chọn mẫu mở rộng theo lý thuyết đang nổi lên.",
          "ethnography": "Không tập trung quan sát tham dự dài hạn văn hoá một cộng đồng.",
          "discourse analysis": "Không phân tích chi tiết đặc điểm ngôn ngữ của văn bản."
        }
      },
      {
        id: "dt-11",
        grade: "Lớp 6–9",
        scenario: "Một nhóm tác giả tìm kiếm trên Scopus, Web of Science và ERIC với chuỗi từ khoá cố định và tiêu chí chọn/loại định trước, và báo cáo quá trình sàng lọc bằng sơ đồ PRISMA, để tổng hợp 34 nghiên cứu về hiệu quả của khung câu (sentence frames) với HS phổ thông từ 2010–2025.",
        options: ["systematic review", "corpus-based", "survey", "mixed methods"],
        answer: "systematic review",
        whyCorrect: "Tổng hợp các nghiên cứu đã xuất bản theo quy trình tìm kiếm, sàng lọc và tiêu chí định trước, lặp lại được; PRISMA là hướng dẫn để báo cáo minh bạch quá trình đó.",
        whyWrong: {
          "corpus-based": "Đối tượng là các nghiên cứu học thuật để tổng hợp kết quả khoa học, không phân tích tần suất ngôn ngữ.",
          "survey": "Không phát bảng hỏi thu dữ liệu mới từ người học.",
          "mixed methods": "Đây là nghiên cứu thứ cấp tổng hợp tài liệu có hệ thống chứ không thu mới dữ liệu QUAN+QUAL."
        }
      },
      {
        id: "dt-12",
        grade: "Lớp 8",
        scenario: "Hai lớp 8 có sẵn tại trường được chia bằng cách bốc thăm: lớp 8/1 học đọc hiểu bằng sơ đồ tư duy trong 8 tuần, lớp 8/2 học đọc hiểu theo sách giáo khoa như thường lệ. Điểm đọc trước và sau được so sánh bằng ANCOVA.",
        options: ["quasi-experiment", "true experiment", "mixed methods", "action research"],
        answer: "quasi-experiment",
        whyCorrect: "Can thiệp dạy học với 2 lớp nguyên vẹn có sẵn + pre/post-test + kiểm soát sai lệch ban đầu bằng ANCOVA.",
        whyWrong: {
          "true experiment": "Bốc thăm lớp là ngẫu nhiên hoá cấp cụm, dù không chia từng học sinh. Đáp án quasi hiện theo quy ước giản lược của môn cần được xác nhận; chỉ hai cụm làm suy luận tác động rất yếu.",
          "mixed methods": "Chỉ thu dữ liệu định lượng (điểm đọc hiểu), không có nhánh định tính.",
          "action research": "Không có chu trình phản tư điều chỉnh nhiều vòng."
        }
      },
      {
        id: "dt-13",
        grade: "Lớp 7",
        scenario: "Một trường tư thục cho phép xáo trộn toàn bộ 60 HS lớp 7 đăng ký lớp bổ trợ chiều, dùng bảng số ngẫu nhiên chia 30 em học đọc mở rộng (extensive reading) và 30 em đọc chuyên sâu, đo tốc độ đọc sau 12 tuần.",
        options: ["true experiment", "quasi-experiment", "case study", "ethnography"],
        answer: "true experiment",
        whyCorrect: "Phân bổ ngẫu nhiên từng cá nhân học sinh vào 2 nhóm can thiệp — điều kiện vàng của true experiment.",
        whyWrong: {
          "quasi-experiment": "Không giữ nguyên lớp có sẵn mà đã random assignment ở cấp cá nhân.",
          "case study": "So sánh thống kê 2 nhóm 60 HS có can thiệp, không phải mô tả sâu vài trường hợp.",
          "ethnography": "Không nghiên cứu văn hoá tự nhiên dài hạn."
        }
      },
      {
        id: "dt-14",
        grade: "Lớp 6",
        scenario: "Giáo viên muốn thẩm định lại bảng hỏi 20 câu đo động lực học tiếng Anh của 250 HS lớp 6 bằng cách kiểm tra Cronbach's alpha và phân tích nhân tố khám phá.",
        options: ["survey", "corpus-based", "grounded theory", "quasi-experiment"],
        answer: "survey",
        whyCorrect: "Thiết kế và thẩm định (validation) công cụ bảng hỏi khảo sát giống nghiên cứu Trang (2025).",
        whyWrong: {
          "corpus-based": "Dữ liệu là thang điểm trả lời bảng hỏi, không phải ngữ liệu văn bản.",
          "grounded theory": "Đây là thống kê định lượng kiểm định thang đo, không phải mã hoá định tính.",
          "quasi-experiment": "Không có can thiệp dạy học hay nhóm đối chứng."
        }
      },
      {
        id: "dt-15",
        grade: "Lớp 9",
        scenario: "Nhà nghiên cứu xem xét 6 đề thi tuyển sinh vào lớp 10 và các bài báo bình luận về kỳ thi này theo khung CDA (text – discursive practice – social practice) để chỉ ra cách ngôn ngữ củng cố áp lực thành tích.",
        options: ["discourse analysis", "corpus-based", "systematic review", "case study"],
        answer: "discourse analysis",
        whyCorrect: "Áp dụng Critical Discourse Analysis (CDA) kết nối ngôn từ văn bản với thực hành xã hội và quyền lực.",
        whyWrong: {
          "corpus-based": "Chỉ phân tích sâu 6 đề thi và vài bài báo, không thống kê tần suất trên kho ngữ liệu lớn.",
          "systematic review": "Không tổng hợp các nghiên cứu khoa học theo quy trình PRISMA.",
          "case study": "Trọng tâm phân tích là văn bản và hệ tư tưởng trong diễn ngôn (CDA)."
        }
      },
      {
        id: "dt-16",
        grade: "Lớp 7",
        scenario: "Tác giả so sánh 500 bài viết tiếng Anh của HS lớp 7 Việt Nam với một kho chuẩn quốc tế cùng trình độ để tìm các 3-grams và collocation mà học sinh Việt Nam dùng quá nhiều hoặc quá ít.",
        options: ["corpus-based", "discourse analysis", "survey", "true experiment"],
        answer: "corpus-based",
        whyCorrect: "Phân tích định lượng cụm từ (n-grams, collocation) trên kho bài viết lớn bằng phương pháp ngữ liệu.",
        whyWrong: {
          "discourse analysis": "Tập trung vào tần suất n-grams/collocation trên 500 bài thay vì phân tích diễn ngôn sâu từng bài.",
          "survey": "Không thu câu trả lời bảng hỏi.",
          "true experiment": "Không có tác động dạy học hay chia nhóm thử nghiệm."
        }
      },
      {
        id: "dt-17",
        grade: "Lớp 6",
        scenario: "Cô Mai nhận thấy học sinh lớp 6 mình dạy hay quên từ vựng chỉ sau 1 tuần. Cô thiết kế trò chơi 5 phút cuối giờ (vòng 1), ghi nhật ký và kiểm tra nhanh, phát hiện nhóm cuối lớp ít tham gia nên đổi sang chơi theo cặp ở vòng 2 rồi đánh giá lại.",
        options: ["action research", "true experiment", "case study", "survey"],
        answer: "action research",
        whyCorrect: "Giáo viên tự giải quyết vấn đề lớp mình bằng các vòng lặp lập kế hoạch – hành động – quan sát – phản tư điều chỉnh.",
        whyWrong: {
          "true experiment": "Không có nhóm đối chứng hay phân nhóm ngẫu nhiên.",
          "case study": "Mục tiêu là can thiệp đổi mới dạy học qua nhiều vòng lặp chứ không chỉ mô tả hiện trạng.",
          "survey": "Không dùng bảng hỏi mẫu lớn."
        }
      },
      {
        id: "dt-18",
        grade: "Lớp 8",
        scenario: "Một nghiên cứu phát bảng hỏi cho 180 HS lớp 8 về việc dùng AI hỗ trợ viết tiếng Anh, ĐỒNG THỜI tổ chức 4 buổi thảo luận nhóm tập trung (focus groups) để đối chiếu xem điều HS kể có khớp với con số bảng hỏi không (triangulation).",
        options: ["mixed methods", "survey", "ethnography", "grounded theory"],
        answer: "mixed methods",
        whyCorrect: "Thiết kế hỗn hợp hội tụ (convergent mixed methods): thu song song QUAN và QUAL với lý do triangulation rõ ràng.",
        whyWrong: {
          "survey": "Nếu chỉ gọi là survey sẽ bỏ sót nhánh thảo luận nhóm định tính được tích hợp đối chiếu.",
          "ethnography": "Không có quan sát tham dự dài hạn tại lớp.",
          "grounded theory": "Mục đích là đối chiếu chéo số liệu và thảo luận, không xây lý thuyết nền."
        }
      },
      {
        id: "dt-19",
        grade: "Lớp 9",
        scenario: "Ba giáo viên tiếng Anh THCS cùng ghi nhật ký suốt 6 tháng về hành trình chuyển đổi sang dạy tích hợp AI, thường xuyên họp phân tích chéo câu chuyện của chính mình để hiểu sự thay đổi bản sắc nghề nghiệp.",
        options: ["ethnography", "action research", "case study", "grounded theory"],
        answer: "ethnography",
        whyCorrect: "Đây là tự dân tộc học hợp tác (collaborative autoethnography — thuộc nhóm ethnography, tương tự Dang-Tran et al., 2026).",
        whyWrong: {
          "action research": "Trọng tâm là soi chiếu bản sắc và trải nghiệm văn hoá nghề nghiệp của chính giáo viên chứ không kiểm thử kỹ thuật dạy theo chu trình sửa lỗi lớp học.",
          "case study": "Khác biệt cốt lõi là giáo viên phân tích chính trải nghiệm tự thân (autoethnography) với tính phản tư sâu.",
          "grounded theory": "Không dùng theoretical sampling cho đến bão hoà trên nhiều đối tượng ngoài nhóm."
        }
      },
      {
        id: "dt-20",
        grade: "Lớp 6",
        scenario: "Một tác giả tổng hợp thống kê (tính effect size gộp) từ 18 nghiên cứu bán thực nghiệm và thực nghiệm về hiệu quả dạy nói có khung câu cho người học tiếng Anh trẻ tuổi đã đăng từ 2005 đến 2025.",
        options: ["systematic review", "quasi-experiment", "corpus-based", "mixed methods"],
        answer: "systematic review",
        whyCorrect: "Đây là meta-analysis (gộp kết quả thống kê). Chỉ gọi là systematic review nếu việc tìm kiếm, chọn và đánh giá các nghiên cứu cũng theo quy trình hệ thống; đề bài chưa nêu đủ các bước đó.",
        whyWrong: {
          "quasi-experiment": "Tác giả không trực tiếp dạy lớp học mà tổng hợp số liệu từ 18 nghiên cứu có sẵn.",
          "corpus-based": "Gộp effect size thống kê chứ không phân tích kho văn bản ngôn ngữ.",
          "mixed methods": "Chỉ tổng hợp định lượng từ tài liệu thứ cấp."
        }
      },
      {
        id: "dt-21",
        grade: "Lớp 7",
        scenario: "Để phát triển một bộ câu hỏi đo chiến lược học từ vựng phù hợp với HS lớp 7 nông thôn, tác giả phỏng vấn 12 HS trước (định tính) để lấy đúng ngôn ngữ tự nhiên của các em, rồi dùng kết quả đó thiết kế bảng hỏi khảo sát 300 HS (định lượng).",
        options: ["mixed methods", "survey", "grounded theory", "case study"],
        answer: "mixed methods",
        whyCorrect: "Mixed methods nối tiếp khám phá (exploratory sequential) với lý do kết hợp là Development (kết quả bước 1 giúp thiết kế công cụ bước 2).",
        whyWrong: {
          "survey": "Có hẳn giai đoạn định tính nền tảng làm đầu vào thiết kế công cụ, không đơn thuần chỉ khảo sát.",
          "grounded theory": "Giai đoạn định tính nhằm tạo mục hỏi cho khảo sát lớn chứ không dừng ở xây lý thuyết.",
          "case study": "Khảo sát 300 HS vượt khỏi phạm vi một hệ thống ranh giới nhỏ."
        }
      },
      {
        id: "dt-22",
        grade: "Lớp 8",
        scenario: "Nhà nghiên cứu chọn duy nhất 1 câu lạc bộ nói tiếng Anh của trường THCS X làm đối tượng tìm hiểu cách tổ chức hoạt động giúp HS lớp 8 tự tin hơn, thu thập biên bản hoạt động, quan sát 6 buổi và phỏng vấn cô phụ trách cùng 5 HS.",
        options: ["case study", "ethnography", "action research", "discourse analysis"],
        answer: "case study",
        whyCorrect: "Một hệ thống có ranh giới rất rõ (1 CLB của 1 trường) được tìm hiểu sâu qua nhiều nguồn dữ liệu trong thời gian xác định.",
        whyWrong: {
          "ethnography": "Chỉ quan sát 6 buổi — chưa đủ độ dài hạn (prolonged engagement) để thành ethnography.",
          "action research": "Nhà nghiên cứu không phải người đứng ra can thiệp chỉnh sửa nhiều vòng.",
          "discourse analysis": "Không phân tích sâu cấu trúc ngôn từ hay diễn ngôn."
        }
      },
      {
        id: "dt-23",
        grade: "Lớp 9",
        scenario: "Một nghiên cứu dùng phần mềm quét 120.000 từ từ toàn bộ sách giáo khoa tiếng Anh lớp 6–9 tại Việt Nam để kiểm tra sắc thái ngữ nghĩa (semantic prosody) và mức độ lặp lại từ vựng học thuật.",
        options: ["corpus-based", "discourse analysis", "systematic review", "survey"],
        answer: "corpus-based",
        whyCorrect: "Phân tích định lượng bằng phần mềm trên kho ngữ liệu 120.000 từ để tìm semantic prosody và tần suất từ vựng.",
        whyWrong: {
          "discourse analysis": "Quy mô 120.000 từ và khái niệm semantic prosody là công cụ điển hình của corpus linguistics.",
          "systematic review": "Phân tích sách giáo khoa chứ không tổng hợp bài báo nghiên cứu.",
          "survey": "Không thu thập ý kiến người học qua bảng hỏi."
        }
      },
      {
        id: "dt-24",
        grade: "Lớp 6",
        scenario: "Cô Hoa dạy lớp 6C áp dụng phương pháp kể chuyện tranh cho 1 lớp duy nhất, không có nhóm đối chứng, và đo pre/post-test để kiểm tra tiến bộ điểm kể chuyện (như dạng một nhóm pre-post yếu).",
        options: ["pre-experiment", "true experiment", "ethnography", "grounded theory"],
        answer: "pre-experiment",
        whyCorrect: "Đây là tiền thực nghiệm (one-group pre/post-test): chỉ có một nhóm trước–sau, không có nhóm đối chứng/so sánh nên suy luận nhân quả rất yếu. Phân loại này khớp M&R Ch. 11 và bài học c4-m2.",
        whyWrong: {
          "true experiment": "Không có nhóm đối chứng và không có phân nhóm ngẫu nhiên.",
          "ethnography": "Đo điểm định lượng can thiệp chứ không quan sát văn hoá dài hạn.",
          "grounded theory": "Không xây lý thuyết định tính."
        }
      },
      {
        id: "dt-25",
        grade: "Lớp 7",
        scenario: "Một học viên cao học phỏng vấn các giáo viên THCS về cách họ giữ kỷ luật khi tổ chức làm việc nhóm tiếng Anh; sau mỗi đợt phỏng vấn, cô mã hoá, vẽ sơ đồ liên kết các nguyên nhân–chiến lược–hệ quả và tìm thêm giáo viên có kinh nghiệm trái ngược cho đến khi không ra khái niệm mới.",
        options: ["grounded theory", "survey", "case study", "action research"],
        answer: "grounded theory",
        whyCorrect: "Chọn mẫu theo lý thuyết (tìm trường hợp trái ngược), mã hoá liên kết nguyên nhân–chiến lược–hệ quả đến bão hoà nhằm tạo lý thuyết mới.",
        whyWrong: {
          "survey": "Phỏng vấn định tính sâu và chọn mẫu lý thuyết, không dùng bảng hỏi.",
          "case study": "Không đóng khung trong 1 lớp/trường cụ thể mà mở rộng mẫu để phát triển lý thuyết.",
          "action research": "Không tự can thiệp giảng dạy theo vòng lặp."
        }
      },
      {
        id: "dt-26",
        grade: "Lớp 8",
        scenario: "Nghiên cứu xem xét 15 bài viết mẫu đạt điểm cao của HS lớp 8 theo khung Appraisal (Attitude: Affect, Judgement, Appreciation; Graduation: Force, Focus) để mô tả cách các em thể hiện quan điểm.",
        options: ["discourse analysis", "corpus-based", "quasi-experiment", "action research"],
        answer: "discourse analysis",
        whyCorrect: "Phân tích sâu đặc điểm ngôn ngữ tạo nghĩa đánh giá trên mẫu nhỏ (15 bài) bằng khung Appraisal thuộc truyền thống SFL/DA.",
        whyWrong: {
          "corpus-based": "Mẫu 15 bài đọc mã hoá thủ công theo khung Appraisal chứ không phân tích kho lớn tự động.",
          "quasi-experiment": "Không có dạy can thiệp hay so sánh nhóm trước/sau.",
          "action research": "Không có chu trình tự can thiệp cải tiến lớp học."
        }
      },
      {
        id: "dt-27",
        grade: "Lớp 9",
        scenario: "Học viên thu thập dữ liệu toàn tỉnh bằng bảng hỏi trực tuyến từ 500 HS lớp 9 để tìm mối tương quan giữa thời gian xem video tiếng Anh ngoài giờ và điểm tự tin giao tiếp.",
        options: ["survey", "true experiment", "mixed methods", "case study"],
        answer: "survey",
        whyCorrect: "Khảo sát tương quan trên mẫu lớn (500 HS) bằng bảng hỏi trực tuyến, không can thiệp.",
        whyWrong: {
          "true experiment": "Không can thiệp hay phân nhóm ngẫu nhiên — và lưu ý chỉ cho thấy tương quan chứ không kết luận nhân quả!",
          "mixed methods": "Chỉ thu dữ liệu bảng hỏi định lượng.",
          "case study": "Mẫu 500 HS toàn tỉnh không phải nghiên cứu trường hợp sâu."
        }
      },
      {
        id: "dt-28",
        grade: "Lớp 6",
        scenario: "Một nghiên cứu công khai tìm trên 4 cơ sở dữ liệu quốc tế, sàng lọc từ 640 bài xuống còn 22 bài đạt chuẩn đánh giá chất lượng để tổng hợp các khó khăn khi dạy nói tiếng Anh cho trẻ 11–12 tuổi ở châu Á.",
        options: ["systematic review", "grounded theory", "survey", "corpus-based"],
        answer: "systematic review",
        whyCorrect: "Quy trình tìm kiếm, sàng lọc từ 640 → 22 bài và đánh giá chất lượng minh bạch, lặp lại được của systematic review.",
        whyWrong: {
          "grounded theory": "Tổng hợp các nghiên cứu đã xuất bản theo quy trình hệ thống, không thu phỏng vấn sơ cấp.",
          "survey": "Không phát bảng hỏi cho người tham gia.",
          "corpus-based": "Không phân tích tần suất ngôn ngữ."
        }
      },
      {
        id: "dt-29",
        grade: "Lớp 7",
        scenario: "Nhóm nghiên cứu phân ngẫu nhiên từng học sinh trong 80 em đăng ký trại hè tiếng Anh vào 2 nhóm: nhóm 1 được phản hồi sửa lỗi ngay (immediate corrective feedback), nhóm 2 sửa lỗi cuối hoạt động (delayed), rồi đo bài nói sau và bài nói trì hoãn 2 tuần.",
        options: ["true experiment", "quasi-experiment", "action research", "mixed methods"],
        answer: "true experiment",
        whyCorrect: "Phân bổ ngẫu nhiên từng cá nhân vào 2 điều kiện thí nghiệm và đo post-test + delayed post-test.",
        whyWrong: {
          "quasi-experiment": "Có random assignment ở cấp cá nhân nên đạt chuẩn true experiment.",
          "action research": "Thí nghiệm kiểm soát chặt hai biến thể phản hồi, không phải chu trình phản tư lớp mình.",
          "mixed methods": "Chỉ đo dữ liệu điểm số định lượng."
        }
      },
      {
        id: "dt-30",
        grade: "Lớp 8",
        scenario: "Một nhà nghiên cứu ở cùng nhóm học sinh nội trú lớp 8 suốt 2 học kỳ, tham gia sinh hoạt ký túc xá và giờ học để ghi nhận cách tiếng Anh len lỏi vào trò chơi và biệt ngữ hàng ngày của các em.",
        options: ["ethnography", "discourse analysis", "survey", "quasi-experiment"],
        answer: "ethnography",
        whyCorrect: "Sống và tham gia dài hạn (2 học kỳ) trong cộng đồng người học để mô tả văn hoá sử dụng ngôn ngữ tự nhiên.",
        whyWrong: {
          "discourse analysis": "Trọng tâm là sống cùng cộng đồng và quan sát tham dự dài hạn, rộng hơn phân tích vài văn bản.",
          "survey": "Không dùng bảng hỏi.",
          "quasi-experiment": "Không can thiệp dạy học."
        }
      },
      {
        id: "dt-31",
        grade: "Lớp 6",
        scenario: "Trong một đề tài về lớp 6, tác giả chạy bán thực nghiệm 10 tuần đo điểm nói (định lượng), đồng thời quan sát lớp và phỏng vấn 8 HS (định tính) nhưng kết quả phỏng vấn bất ngờ mâu thuẫn với điểm số, mở ra hướng giải thích mới (initiation). Xét toàn bộ nghiên cứu (gồm cả hai nguồn dữ liệu), đây là thiết kế gì?",
        options: ["mixed methods", "quasi-experiment", "case study", "action research"],
        answer: "mixed methods",
        whyCorrect: "Tích hợp QUAN + QUAL và khai thác lý do Initiation (phát hiện mâu thuẫn giữa hai nguồn dữ liệu để đào sâu góc nhìn mới).",
        whyWrong: {
          "quasi-experiment": "Quasi-experiment chỉ mô tả được phần định lượng, bỏ qua phần tích hợp QUAL.",
          "case study": "Có cấu trúc thử nghiệm định lượng kết hợp định tính theo lý do initiation.",
          "action research": "Không phải chu trình lặp giáo viên tự điều chỉnh bài dạy."
        }
      },
      {
        id: "dt-32",
        grade: "Lớp 9",
        scenario: "Thầy Nam dạy lớp 9A thấy học sinh ít tương tác khi làm bài đọc hiểu. Thầy lập kế hoạch thử kỹ thuật đọc ghép mảnh (jigsaw) trong 3 tuần, quan sát mức tham gia, nhận ra nhóm yếu bị bỏ rơi nên điều chỉnh phân vai rõ hơn ở chu kỳ 2 rồi phản tư lại toàn bộ quá trình.",
        options: ["action research", "quasi-experiment", "ethnography", "case study"],
        answer: "action research",
        whyCorrect: "Giáo viên tự cải tiến lớp học mình qua 2 chu kỳ Plan → Act → Observe → Reflect.",
        whyWrong: {
          "quasi-experiment": "Không có nhóm đối chứng và chủ động thay đổi cách dạy giữa chừng sau chu kỳ 1.",
          "ethnography": "Nhấn mạnh hành động can thiệp sửa vấn đề dạy học chứ không chỉ quan sát văn hoá.",
          "case study": "Có vòng lặp can thiệp cải tiến thực hành của chính người dạy."
        }
      }
    ],

    overclaims: [
      {
        id: "oc-01",
        claimEn: "The strong positive correlation (r = .78, p < .001) proves that watching English cartoons causes Grade 6 students to speak in complete sentences.",
        claimVi: "Tương quan dương mạnh (r = .78, p < .001) chứng minh xem hoạt hình tiếng Anh làm học sinh lớp 6 nói được câu đầy đủ.",
        options: [
          "Nhầm tương quan thành nhân quả (correlation ≠ causation)",
          "Hiểu sai p > .05 là hai nhóm giống hệt nhau",
          "Khái quát quá mức từ mẫu 1 trường",
          "Câu này đã viết thận trọng, không có lỗi nói quá"
        ],
        answer: 0,
        explain: "Tương quan (r = .78) chỉ cho thấy hai biến đi cùng nhau — có thể các em giỏi sẵn mới thích xem hoạt hình, hoặc có yếu tố gia đình đi kèm. Không bao giờ dùng 'proves' hay 'causes' từ dữ liệu tương quan!",
        hedgedEn: "Watching English cartoons was strongly associated with higher complete-sentence speaking scores (r = .78, p < .001), although causal direction cannot be inferred from correlational data."
      },
      {
        id: "oc-02",
        claimEn: "Because p = .18 (p > .05), the two Grade 6 classes had identical speaking ability after the intervention.",
        claimVi: "Vì p = .18 (p > .05), hai lớp 6 có năng lực nói giống hệt nhau sau can thiệp.",
        options: [
          "Nhầm tương quan thành nhân quả",
          "Hiểu sai p > .05 thành 'hai nhóm giống hệt nhau'",
          "Bỏ qua đạo đức nghiên cứu",
          "Câu này đã viết thận trọng, không có lỗi"
        ],
        answer: 1,
        explain: "p > .05 chỉ có nghĩa là CHƯA ĐỦ BẰNG CHỨNG THỐNG KÊ để khẳng định có khác biệt (có thể do cỡ mẫu nhỏ nên lực thống kê yếu), tuyệt đối KHÔNG chứng minh hai nhóm giống hệt nhau!",
        hedgedEn: "No statistically significant difference was found between the two classes (p = .18); however, this does not prove that the two groups were identical."
      },
      {
        id: "oc-03",
        claimEn: "Based on two Grade 6 classes at one school in Da Lat (n = 72), this routine is effective for all Vietnamese secondary students.",
        claimVi: "Dựa trên 2 lớp 6 tại một trường ở Đà Lạt (n = 72), thói quen này hiệu quả cho mọi học sinh THCS Việt Nam.",
        options: [
          "Nhầm tương quan thành nhân quả",
          "Hiểu sai p-value",
          "Khái quát quá mức từ mẫu thuận tiện nhỏ ở 1 trường",
          "Lỗi cherry-picking trong diễn ngôn"
        ],
        answer: 2,
        explain: "Mẫu thuận tiện nhỏ ở 1 trường (non-probability convenience sample) không đại diện cho toàn quốc. Chỉ nên gợi ý kết quả có thể hữu ích cho các lớp học có bối cảnh tương tự.",
        hedgedEn: "Within this single-school convenience sample (n = 72), the findings suggest that the routine may be beneficial in similar Grade 6 EFL classrooms."
      },
      {
        id: "oc-04",
        claimEn: "After 8 weeks without a control group, the students in one Grade 7 class improved their scores, which proves that sentence starters caused the improvement.",
        claimVi: "Sau 8 tuần không có nhóm đối chứng, HS một lớp 7 tăng điểm — điều này chứng minh sentence starters gây ra sự tiến bộ.",
        options: [
          "Kết luận nhân quả khi thiếu nhóm đối chứng (bỏ qua maturation/practice effect)",
          "Hiểu sai p > .05",
          "Lỗi thiên lệch xuất bản",
          "Câu này đã viết thận trọng, không có lỗi"
        ],
        answer: 0,
        explain: "Khi không có nhóm đối chứng (như giới hạn của Purba & Marsevani, 2021), điểm tăng có thể do học sinh tự tiến bộ theo chương trình chính khoá (maturation) hoặc quen đề (practice effect).",
        hedgedEn: "Students' scores increased over the 8-week period; however, without a comparison group, the gain cannot be attributed solely to sentence starters."
      },
      {
        id: "oc-05",
        claimEn: "From interviews with 4 shy Grade 6 students, we conclude that 80% of Vietnamese middle schoolers suffer from severe speaking anxiety.",
        claimVi: "Từ phỏng vấn 4 học sinh lớp 6 rụt rè, chúng tôi kết luận 80% học sinh THCS Việt Nam bị lo âu nói nghiêm trọng.",
        options: [
          "Khái quát định lượng quá mức từ mẫu định tính siêu nhỏ",
          "Nhầm tương quan thành nhân quả",
          "Hiểu sai p > .05",
          "Câu này viết đúng chuẩn định tính"
        ],
        answer: 0,
        explain: "Nghiên cứu định tính với 4 trường hợp nhằm hiểu sâu trải nghiệm, hoàn toàn không thể suy ra tỷ lệ phần trăm cho cả quần thể lớn!",
        hedgedEn: "The interviews with four shy Grade 6 students illustrate how speaking anxiety manifested in their classroom context, though these insights cannot be statistically generalized."
      },
      {
        id: "oc-06",
        claimEn: "The experimental group is expected to achieve higher post-test complete-sentence scores than the comparison group after controlling for pre-test scores, though gains in grammatical accuracy may be smaller.",
        claimVi: "Nhóm thực nghiệm dự kiến có thể đạt điểm nói câu đầy đủ cao hơn nhóm so sánh sau khi kiểm soát điểm pre-test, dù tiến bộ về độ chính xác ngữ pháp có thể nhỏ hơn.",
        options: [
          "Nhầm tương quan thành nhân quả",
          "Khái quát quá mức từ mẫu nhỏ",
          "Hiểu sai p > .05",
          "Câu này viết thận trọng (hedged tốt), KHÔNG mắc lỗi nói quá ✓"
        ],
        answer: 3,
        explain: "Rất chuẩn! Dùng ngôn ngữ rào đón ('is expected to', 'may be smaller'), nêu rõ điều kiện kiểm soát pre-test và trung thực về giới hạn ngữ pháp.",
        hedgedEn: "Giữ nguyên câu gốc — đây là mẫu câu expected results chuẩn B2 cho đề cương của chị!"
      },
      {
        id: "oc-07",
        claimEn: "In the pre-test and post-test using the exact same 10 questions, students scored higher the second time, proving the teaching method worked permanently.",
        claimVi: "Dùng đúng 10 câu hỏi cũ cho cả pre-test và post-test, HS đạt điểm cao hơn lần hai, chứng minh phương pháp hiệu quả bền vững mãi mãi.",
        options: [
          "Bỏ qua testing/practice effect và nói quá về hiệu quả lâu dài (không có delayed post-test)",
          "Hiểu sai p > .05",
          "Lỗi bảng hỏi gộp 2 ý",
          "Câu này không có lỗi"
        ],
        answer: 0,
        explain: "Dùng lại y nguyên đề cũ dễ dính practice effect; hơn nữa không có delayed post-test thì không thể nói hiệu quả 'bền vững lâu dài' (permanently).",
        hedgedEn: "Scores improved on the immediate post-test, although using identical test items introduces a potential practice effect and long-term retention was not assessed."
      },
      {
        id: "oc-08",
        claimEn: "A statistically significant result (p = .04) automatically proves that the 10-minute routine produces a huge real-world improvement in speaking.",
        claimVi: "Kết quả có ý nghĩa thống kê (p = .04) tự động chứng minh thói quen 10 phút tạo ra tiến bộ thực tế khổng lồ.",
        options: [
          "Nhầm ý nghĩa thống kê (p-value) với độ lớn hiệu ứng thực tế (effect size)",
          "Hiểu sai p > .05",
          "Lỗi đạo đức nghiên cứu",
          "Câu này viết chuẩn thống kê"
        ],
        answer: 0,
        explain: "Nếu H0 và mô hình đúng, p < .05 cho biết thống kê bằng hoặc cực đoan hơn giá trị quan sát có xác suất dưới 5%; KHÔNG cho biết độ lớn hay ý nghĩa thực tiễn! Phải xem effect size (ví dụ partial η²).",
        hedgedEn: "Although the difference was statistically significant (p = .04), its practical magnitude should be interpreted alongside the effect size."
      },
      {
        id: "oc-09",
        claimEn: "In my action research with 35 Grade 6 students, Cycle 2 worked well, establishing a universal law of EFL speaking instruction.",
        claimVi: "Trong nghiên cứu hành động với 35 HS lớp 6 của tôi, Chu kỳ 2 hiệu quả, xác lập một quy luật phổ quát cho dạy nói tiếng Anh.",
        options: [
          "Nói quá từ nghiên cứu hành động bối cảnh cục bộ thành quy luật phổ quát",
          "Nhầm tương quan thành nhân quả",
          "Hiểu sai p > .05",
          "Câu này không có lỗi"
        ],
        answer: 0,
        explain: "Action research giải quyết vấn đề cụ thể tại lớp mình, không tạo ra 'universal law'. Kết quả chỉ mang tính gợi ý chuyển giao cho bối cảnh gần giống.",
        hedgedEn: "Cycle 2 appeared to improve student participation in my Grade 6 class, offering practical insights that teachers in comparable settings may adapt."
      },
      {
        id: "oc-10",
        claimEn: "We picked three textbook dialogues that showed gender bias, proving that the entire national textbook series is biased.",
        claimVi: "Chúng tôi chọn 3 đoạn hội thoại có định kiến giới, chứng minh toàn bộ bộ sách giáo khoa quốc gia đều thiên vị.",
        options: [
          "Lỗi cherry-picking (chọn mẫu thiên vị) và khái quát quá mức",
          "Hiểu sai p > .05",
          "Nhầm tương quan thành nhân quả",
          "Câu này viết chuẩn mực"
        ],
        answer: 0,
        explain: "Nhặt 3 đoạn khớp ý mình rồi suy cho toàn bộ bộ sách là ví dụ kinh điển của cherry-picking trong phân tích diễn ngôn.",
        hedgedEn: "Analysis of these three selected dialogues highlights instances of gender stereotyping; a systematic corpus or full-text analysis would be needed to evaluate the entire series."
      },
      {
        id: "oc-11",
        claimEn: "Students reported on a questionnaire that they always speak in complete sentences, proving their oral proficiency is high.",
        claimVi: "Học sinh tự điền bảng hỏi rằng các em luôn nói câu đầy đủ, chứng minh năng lực nói của các em rất cao.",
        options: [
          "Đồng nhất dữ liệu tự báo cáo (self-report) với năng lực thực tế",
          "Hiểu sai p > .05",
          "Nhầm tương quan thành nhân quả",
          "Câu này không có lỗi"
        ],
        answer: 0,
        explain: "Bảng hỏi chỉ đo nhận thức/tự báo cáo (dễ dính social desirability bias), không thay thế được bài đo năng lực nói thực tế!",
        hedgedEn: "Questionnaire responses reflect students' self-perceived speaking habits rather than directly measured oral performance."
      },
      {
        id: "oc-12",
        claimEn: "Since our quasi-experimental study showed a positive trend in one school, the findings may offer useful implications for similar Grade 6 classes, while further studies across multiple schools are needed.",
        claimVi: "Vì nghiên cứu bán thực nghiệm cho thấy xu hướng tích cực ở một trường, kết quả có thể gợi ý hàm ý hữu ích cho các lớp 6 tương tự, và cần thêm nghiên cứu ở nhiều trường.",
        options: [
          "Khái quát quá mức từ mẫu 1 trường",
          "Nhầm tương quan thành nhân quả",
          "Hiểu sai p > .05",
          "Câu này viết thận trọng (hedged tốt), KHÔNG mắc lỗi nói quá ✓"
        ],
        answer: 3,
        explain: "Chuẩn chỉnh! Dùng 'may offer', khoanh vùng đúng 'similar Grade 6 classes' và chủ động đề xuất nghiên cứu mở rộng nhiều trường.",
        hedgedEn: "Giữ nguyên câu gốc — mẫu kết luận có độ thận trọng học thuật rất tốt!"
      }
    ]
  },

  /* PHÒNG BẢO VỆ: 21 câu hỏi-đáp (13 câu chuẩn từ BRIEF.md + 8 câu mở rộng cùng đề tài), 2 bài nói 30 giây, mốc giờ */
  defense: {
    qa: [
      {
        id: "qa-01",
        core: true,
        tag: "Thiết kế",
        q: "Is your study qualitative, quantitative, or mixed methods?",
        qVi: "Nghiên cứu của chị là định tính, định lượng hay phương pháp hỗn hợp?",
        short: "It is quantitative.",
        reason: "My main data are speaking test scores from 0 to 30, and I will analyze them statistically using ANCOVA.",
        example: "Specifically, the design is a pre/post-test quasi-experiment comparing two intact Grade 6 classes."
      },
      {
        id: "qa-02",
        core: true,
        tag: "Thiết kế",
        q: "Why is your design quasi-experimental rather than true experimental?",
        qVi: "Vì sao thiết kế của chị là bán thực nghiệm chứ không phải thực nghiệm thật?",
        short: "Because I cannot randomly assign individual students into groups.",
        reason: "I have to work with two intact Grade 6 classes already formed by the school, and only randomly assign which class receives the routine.",
        example: "One intact class gets the 10-minute sentence-frame routine, while the comparison class does regular 10-minute warm-ups."
      },
      {
        id: "qa-03",
        core: true,
        tag: "Thiết kế",
        q: "Why don't you randomly assign students to make it a true experiment?",
        qVi: "Sao chị không chia ngẫu nhiên học sinh để làm thực nghiệm thật?",
        short: "Randomly regrouping students is not practical in a public secondary school.",
        reason: "Moving students across classes would disrupt their normal timetable and learning environment, so the school would not allow it.",
        example: "Instead, I keep the two intact Grade 6 classes and control initial differences statistically with a pre-test and ANCOVA."
      },
      {
        id: "qa-04",
        core: true,
        tag: "Độ giá trị",
        q: "You mention high ecological/external validity, but you only study one school. Isn't that a contradiction?",
        qVi: "Chị nói độ giá trị gần lớp thật cao nhưng chỉ làm ở 1 trường — có mâu thuẫn không?",
        short: "Ecological validity is high because it happens in a real classroom, but external generalizability is limited.",
        reason: "Teaching inside normal 45-minute lessons reflects real school conditions, yet a small sample from one school cannot represent all students nationwide.",
        example: "So I will only generalize cautiously to similar Grade 6 EFL classes in comparable school contexts."
      },
      {
        id: "qa-05",
        core: true,
        tag: "Hệ hình",
        q: "Why do you choose postpositivism instead of positivism?",
        qVi: "Vì sao chị chọn hậu thực chứng (postpositivism) thay vì thực chứng (positivism)?",
        short: "Because measurement in human classrooms is never completely perfect.",
        reason: "Positivism assumes absolute objectivity, whereas postpositivism recognizes that bias and error always exist, so we try to minimize them and report limitations honestly.",
        example: "For example, I use coded audio files (S01), an independent blind colleague rater, and ANCOVA to reduce bias, while clearly acknowledging intact classes, a single-school sample, and that I may recognize some students' voices."
      },
      {
        id: "qa-06",
        core: true,
        tag: "Thống kê",
        q: "Why do you plan to use ANCOVA instead of an independent-samples t-test?",
        qVi: "Vì sao chị dùng ANCOVA thay vì t-test mẫu độc lập?",
        short: "Because my two intact classes may already differ in English proficiency at the start.",
        reason: "An independent-samples t-test on post-test scores compares unadjusted means, whereas ANCOVA compares post-test means after adjusting for pre-test scores.",
        example: "I will run ANCOVA and check effect size in JASP so the comparison between the two Grade 6 classes is fairer."
      },
      {
        id: "qa-07",
        core: true,
        tag: "Biến số",
        q: "What are your independent and dependent variables?",
        qVi: "Biến độc lập (IV) và biến phụ thuộc (DV) của chị là gì?",
        short: "The independent variable is the 10-minute sentence-frame speaking routine, and the dependent variable is students' complete-sentence speaking score.",
        reason: "The IV has two conditions—receiving the routine or regular warm-up—and the DV directly measures the outcome asked in my RQ.",
        example: "The DV is scored from 0 to 30 on a recorded 1-to-1 speaking test of 10 questions (0–3 points each), without showing sentence frames."
      },
      {
        id: "qa-08",
        core: true,
        tag: "Độ giá trị",
        q: "What is the biggest threat to internal validity in your study?",
        qVi: "Mối đe doạ lớn nhất với độ giá trị nội tại trong nghiên cứu của chị là gì?",
        short: "Selection bias is the biggest threat, followed by researcher or rater bias.",
        reason: "Because the two classes are intact rather than randomly formed, they could differ in motivation or starting ability; and as the teacher, my expectations could bias scoring.",
        example: "The main limitation is that each condition has only one class. ANCOVA adjusts for baseline speaking scores, but class effects and intervention effects cannot be fully separated. For rater bias, two independent raters score ~180 coded recordings (S01): my colleague scores blind to class condition, while I honestly report in Limitations that I may recognize some students' voices."
      },
      {
        id: "qa-09",
        core: true,
        tag: "Độ tin cậy",
        q: "How will you ensure reliability and validity of your speaking test?",
        qVi: "Chị đảm bảo độ tin cậy và độ giá trị của bài thi nói như thế nào?",
        short: "I will use a 0–3 analytic rubric, two independent raters with ICC (≥ .75), and pilot the test with ~10 other Grade 6 students first.",
        reason: "Two-way random, absolute agreement ICC in JASP estimates inter-rater reliability. My colleague scores coded audio blindly, while I acknowledge that I may recognize some voices. For validity, I check that the 10 questions elicit complete-sentence answers and the two forms are comparable.",
        example: "I will pilot parallel Form A and Form B with ~10 other Grade 6 students and remove sentence frames during testing so students produce sentences themselves."
      },
      {
        id: "qa-10",
        core: true,
        tag: "Chọn mẫu",
        q: "What sampling method are you using, and why?",
        qVi: "Chị dùng phương pháp chọn mẫu nào và vì sao?",
        short: "I am using non-probability convenience sampling.",
        reason: "I select two Grade 6 classes at the secondary school where I teach because they are accessible and fit the real classroom schedule.",
        example: "I will report this clearly as a limitation so readers do not overgeneralize beyond similar contexts."
      },
      {
        id: "qa-11",
        core: true,
        tag: "Thời lượng",
        q: "Is 10 weeks really enough to see a change in Grade 6 speaking?",
        qVi: "10 tuần có thực sự đủ để thấy thay đổi ở kỹ năng nói lớp 6 không?",
        short: "It should be enough to see gains in complete-sentence structure, though grammar accuracy may improve more slowly.",
        reason: "Ten weeks covers about 30 lessons, which equals around 300 minutes of focused speaking practice at the start of every class.",
        example: "That regular routine can help students shift from one-word answers like 'Football.' to full sentences, even if minor grammar errors remain."
      },
      {
        id: "qa-12",
        core: true,
        tag: "Nhóm so sánh",
        q: "What if the comparison class also improves after 10 weeks?",
        qVi: "Nếu lớp so sánh cũng tiến bộ sau 10 tuần thì sao?",
        short: "That is completely normal because of maturation and regular English lessons.",
        reason: "Both classes continue studying the Grade 6 curriculum for 10 weeks, which is exactly why a comparison group is necessary.",
        example: "With ANCOVA, I compare post-test scores adjusted for pre-test scores, and I interpret the difference cautiously because there is only one class in each condition."
      },
      {
        id: "qa-13",
        core: true,
        tag: "Đạo đức",
        q: "How will you address ethical issues with Grade 6 students?",
        qVi: "Chị xử lý các vấn đề đạo đức với học sinh lớp 6 ra sao?",
        short: "I will follow full school permission, parental consent, student assent, and data protection.",
        reason: "Because Grade 6 students are minors and I am their teacher, participation must be safe, voluntary, and free from academic pressure.",
        example: "Test scores will not count toward school grades, recordings will be coded, and the comparison class will receive the routine after the study."
      },
      // 8 câu mở rộng đúng kiến thức đề tài (tổng 21 câu, thêm 8 ≤ 10 theo BRIEF.md)
      {
        id: "qa-14",
        core: false,
        tag: "Lý thuyết",
        q: "What theoretical framework supports your sentence-frame routine?",
        qVi: "Khung lý thuyết nào làm nền tảng cho thói quen khung câu của chị?",
        short: "My proposal draws on Scaffolding, the Output Hypothesis, and Skill Acquisition Theory.",
        reason: "Wood, Bruner, and Ross (1976) explain temporary support that fades across Weeks 1–4, 5–7, and 8–10; Swain (1985) argues producing output pushes syntactic processing; and DeKeyser (2007) explains how 10-minute practice across 30 lessons builds automaticity.",
        example: "Together, these three pillars explain how Grade 6 students move from one-word answers like 'Football.' to independent complete sentences."
      },
      {
        id: "qa-15",
        core: false,
        tag: "Khoảng trống",
        q: "How does your proposal build on Purba and Zaki (2021)?",
        qVi: "Đề cương của chị kế thừa và khắc phục gì từ Purba & Zaki (2021)?",
        short: "I extend their sentence-starter idea by adding a comparison group and stronger statistical control.",
        reason: "Their study involved 25 Grade 7 students without a control group, making it hard to separate the intervention from normal learning.",
        example: "My study uses two intact Grade 6 classes (6/1 and 6/2), independent double scoring with a blind colleague rater, and ANCOVA to provide stronger evidence."
      },
      {
        id: "qa-16",
        core: false,
        tag: "Độ giá trị",
        q: "How will you control the testing or practice effect?",
        qVi: "Chị kiểm soát hiệu ứng quen đề (testing/practice effect) bằng cách nào?",
        short: "I will use two parallel speaking test forms for the pre-test and post-test.",
        reason: "If students answer the exact same 10 questions twice, higher post-test scores might just come from remembering the questions.",
        example: "Form A and Form B will cover similar Grade 6 topics with equivalent difficulty, checked during piloting."
      },
      {
        id: "qa-17",
        core: false,
        tag: "Độ giá trị",
        q: "What is diffusion, and how will you minimize it between the two classes?",
        qVi: "Hiện tượng lan truyền (diffusion) là gì và chị hạn chế nó thế nào giữa 2 lớp?",
        short: "Diffusion happens if the experimental class shares the sentence frames with the comparison class.",
        reason: "Because both classes are in the same school, students might talk to each other and blur the difference between groups.",
        example: "I will keep sentence-frame materials inside the classroom routine rather than handing them out as take-home sheets, and note any overlap in my teaching log."
      },
      {
        id: "qa-18",
        core: false,
        tag: "Biến ngoại lai",
        q: "How will you handle extraneous variables like absences or school events?",
        qVi: "Chị xử lý các biến ngoại lai như nghỉ học hay sự kiện trường ra sao?",
        short: "I will keep a structured teaching log for every lesson in both classes.",
        reason: "Real schools have holidays, different lesson times, and student absences that cannot be completely eliminated.",
        example: "Recording attendance, exact 10-minute timing, and disruptions lets me monitor fidelity and report any irregularities honestly."
      },
      {
        id: "qa-19",
        core: false,
        tag: "Đo lường",
        q: "Why don't you let students look at the sentence frames during the post-test?",
        qVi: "Tại sao khi thi post-test chị không cho học sinh nhìn khung câu?",
        short: "Because I want to measure independent speaking ability, not reading aloud.",
        reason: "In scaffolding theory, the support must be removed during assessment to see whether students have internalized complete-sentence patterns.",
        example: "Removing the frames in the 1-to-1 recorded test directly reflects whether they still give one-word answers like 'Football.'."
      },
      {
        id: "qa-20",
        core: false,
        tag: "Kết quả dự kiến",
        q: "What results do you expect, and how do you avoid overclaiming?",
        qVi: "Chị dự kiến kết quả thế nào và tránh nói quá ra sao?",
        short: "I expect the experimental class may score higher on complete-sentence answers after controlling for pre-test scores.",
        reason: "However, 10 weeks may not be enough for major gains in grammatical accuracy, and intact classes have inherent limits.",
        example: "I will use hedged language like 'may improve' and 'is expected to' instead of saying the routine 'proves' effectiveness."
      },
      {
        id: "qa-21",
        core: false,
        tag: "Đánh giá",
        q: "Why do you need two independent raters and ICC instead of grading all recordings yourself?",
        qVi: "Sao chị cần 2 người chấm độc lập (đồng nghiệp chấm mù) và ICC thay vì tự chấm hết bài ghi âm?",
        short: "Self-scoring alone creates a serious risk of researcher bias.",
        reason: "An English-department colleague scores all ~180 coded recordings (S01) blind to class condition (though not to test time because Forms A and B use different questions). Because I teach both classes, I may recognize some students' voices, so I state that honestly in Limitations.",
        example: "Checking two-way random, absolute agreement ICC (target ≥ .75) in JASP shows that the 0–30 scores are consistent and trustworthy."
      },
      {
        id: "qa-22",
        core: false,
        tag: "Thống kê",
        q: "What if your data violate the ANCOVA assumptions?",
        qVi: "Nếu dữ liệu vi phạm các giả định của ANCOVA thì chị xử lý thế nào?",
        short: "I will check all four ANCOVA assumptions in JASP and switch to robust or non-parametric methods if needed.",
        reason: "Specifically, I will test normality of residuals, Levene's homogeneity of variance, linearity, and homogeneity of regression slopes.",
        example: "If any assumption is violated, I will use a robust or non-parametric alternative and report both transparently."
      },
      {
        id: "qa-23",
        core: false,
        tag: "Quản lý & Đạo đức",
        q: "Is your 19-week timeline and 685,000 VND budget realistic for one teacher?",
        qVi: "Lịch 19 tuần (2027) và kinh phí 685.000 VNĐ có khả thi với một giáo viên không?",
        short: "Yes, it is a self-funded 19-week plan starting February 15, 2027, right after Tet.",
        reason: "Weeks 1–2 cover piloting (~10 students); Week 3 pre-test; Weeks 4–13 the 30-lesson routine (with make-up for April 16 and April 30 holidays); Week 14 post-test; Weeks 15–16 double scoring; and Weeks 17–19 analysis and writing.",
        example: "The estimated 685,000 VND covers simple materials like laminated frame cards, while JASP is free and recordings are stored offline with a password and deleted after one year."
      },
      {
        id: "qa-24",
        core: true,
        tag: "Thang chấm 0–3",
        q: "You created your own 0–3 rubric instead of using a published scale. How did you develop and validate it?",
        qVi: "Chị tự thiết kế thang chấm 0–3 thay vì dùng thang có sẵn. Chị xây dựng và kiểm chứng nó như thế nào?",
        short: "I designed the 0–3 rubric specifically to measure complete-sentence answers, anchored in the Analysis of Speech Unit (Foster et al., 2000).",
        reason: "Published speaking rubrics assess broad proficiency, whereas my RQ focuses on moving from words or phrases to full clauses. The AS-unit gives a clear syntactic boundary between a phrase (score 1) and an independent clause (score 2–3).",
        example: "Before main scoring, two or three English teachers will review the descriptors, I will pilot it with about 10 Grade 6 students to settle tricky replies like 'Yes, I do.', and two raters will score independently with ICC checked following Koo and Li (2016)."
      },
      {
        id: "qa-25",
        core: true,
        tag: "Chấm mù",
        q: "Can both raters really be completely blind to class condition and test time?",
        qVi: "Cả hai người chấm có thực sự mù hoàn toàn về lớp và thời điểm kiểm tra không?",
        short: "No, and I report the exact level of blinding transparently.",
        reason: "All 180 recordings receive anonymous codes like S01, so my colleague is blind to class condition. However, neither rater is blind to test time because Form A and Form B use different questions, and as the teacher of both classes I may recognize some voices.",
        example: "Using the mean score of both independent raters after achieving an ICC of at least .75 reduces individual bias, and voice recognition is stated honestly in my Limitations."
      },
      {
        id: "qa-26",
        core: true,
        tag: "Thiết kế",
        q: "Since you teach both Grade 6 classes yourself, why is your study a quasi-experiment rather than Action Research?",
        qVi: "Vì chị trực tiếp dạy cả hai lớp 6, tại sao đề tài là bán thực nghiệm chứ không phải Nghiên cứu hành động (Action Research)?",
        short: "Because I test a fixed 10-week intervention against a comparison class rather than adjusting teaching across spiral cycles.",
        reason: "Action Research follows circular Plan–Act–Observe–Reflect loops to modify solutions mid-stream in one context, whereas my study keeps the 10-minute routine constant across 30 lessons and compares two classes statistically.",
        example: "Specifically, I draw lots to assign the experimental and comparison classes, keep fidelity checklists in both rooms, and test the difference using ANCOVA."
      }
    ],

    scripts30s: [
      {
        id: "sc-open",
        title: "Bài mở đầu 30 giây (Tổng quan đề cương)",
        viCue: "Vấn đề HS lớp 6 đáp 1 từ → Đề xuất 10 phút khung câu trong 10 tuần (30 buổi) → Bán thực nghiệm 2 lớp 6/1 & 6/2 → Thi nói 1-1 thang 0–3, đồng nghiệp chấm mù & ANCOVA → Ý nghĩa lớp thật.",
        text: "Good morning everyone. Many Grade 6 students understand oral questions, yet answer with just one word like Football. My proposal tests a 10-minute sentence-frame speaking routine at the start of every lesson for 10 weeks. Using a quasi-experimental design with two intact Grade 6 classes, I will compare 0-to-30 speaking scores through independent double rating and ANCOVA in JASP."
      },
      {
        id: "sc-method",
        title: "Bài tóm tắt Phương pháp 30 giây (Slide Phương pháp)",
        viCue: "Hậu thực chứng, định lượng → 2 lớp 6/1 & 6/2 (~90 HS) bốc thăm → Lớp đối chứng warm-up SGK 10 phút → Điểm 0–30 không xem khung → Đồng nghiệp chấm mù, ICC ≥ .75 & ANCOVA (4 giả định) trên JASP.",
        text: "Following a postpositivist quantitative approach, my study uses a pre- and post-test quasi-experimental design with two intact Grade 6 classes. Speaking is assessed one-to-one without frames on a 0-to-30 rubric across 10 questions. About 180 coded recordings are scored by two independent raters—with a colleague blind to class condition—and analyzed using ICC and ANCOVA in JASP."
      }
    ],

    timerModes: {
      present: {
        name: "Thuyết trình 15 phút (14 slide)",
        totalSeconds: 900,
        milestones: [
          { at: 180, label: "Phút 3 (03:00)", note: "Xong Slide 1–3 (2–3'): Research Context & Problem Statement!" },
          { at: 360, label: "Phút 6 (06:00)", note: "Xong Slide 4–5 (3'): Theoretical Framework & Research Gap!" },
          { at: 720, label: "Phút 12 (12:00)", note: "Xong Slide 6–10 (5–6'): RQ & Methodological Design (6/1 & 6/2, Routine 30 buổi, Thang 0–3, JASP)!" },
          { at: 900, label: "Phút 15 (15:00)", note: "Xong Slide 11–14 (2–3'): Anticipated Findings, Timeline & Ethics! Hết 15 phút — sẵn sàng Live Q&A 10–15'." }
        ]
      },
      qa: {
        name: "Hỏi đáp Q&A (10–15 phút)",
        totalSeconds: 900,
        milestones: [
          { at: 600, label: "Phút 10 (10:00)", note: "Đạt mốc tối thiểu 10 phút Q&A — giữ bình tĩnh & trả lời ngắn gọn." },
          { at: 900, label: "Phút 15 (15:00)", note: "Hoàn thành tối đa 15 phút Live Q&A! Chúc mừng chị!" }
        ]
      }
    },

    rubric2Note: "Rubric 2 dùng cho thuyết trình đề cương (Classes 11–15), chiếm 20% điểm cuối kỳ. Bảng dưới là 5 tiêu chí chính thức, mỗi tiêu chí 1–4 điểm. Khi chấm bạn, ghi điểm vào form đính kèm bài thuyết trình tương ứng.",
    selfChecklistTitle: "Checklist gợi ý của app để đạt mức 4 (ngoài bảng Rubric 2 của thầy)",
    selfChecklist: [
      { id: "sck-7", label: "Không đọc nguyên ghi chú: nhìn khán giả, dùng ngôn ngữ cơ thể, có 1–2 câu tương tác" },
      { id: "sck-1", label: "14 slide gọn chữ, chạy khớp nhịp 15 phút (3'–6'–12'–15') + Live Q&A 10–15 phút" },
      { id: "sck-2", label: "Title 12 từ (≤ 15 từ) & RQ khớp chặt với Problem ('Football.')" },
      { id: "sck-3", label: "Nêu đủ 3 trụ cột lý thuyết: Scaffolding (1976), Output Hypothesis (1985), Skill Acquisition (2007)" },
      { id: "sck-4", label: "Nói rõ thang 0–3 (0–30), ~180 file mã S01, đồng nghiệp chỉ mù lớp/nhóm (blind to class only) (nêu hạn chế giọng HS ở Limitations)" },
      { id: "sck-5", label: "Nêu đúng ICC ≥ .75, ANCOVA (4 giả định), lịch 19 tuần (15/02–25/06/2027) & kinh phí 685.000 VNĐ" },
      { id: "sck-6", label: "Dùng ngôn ngữ thận trọng (hedging), không overclaim khi trả lời Q&A" }
    ]
  },

  /* VÒNG NHẬN XÉT: Khung W-L-S, 5 lăng kính Rubric 5, 30 câu (≥20), Công thức Trang → Rào đón → Mời */
  circle: {
    lenses: [
      { id: "understanding", en: "In terms of understanding and summarising", vi: "Về mức độ hiểu bài và tóm tắt" },
      { id: "activities", en: "In terms of discussion questions and activities", vi: "Về câu hỏi thảo luận và hoạt động" },
      { id: "time", en: "In terms of time management", vi: "Về quản lý thời gian" },
      { id: "teamwork", en: "In terms of teamwork", vi: "Về tinh thần làm việc nhóm" },
      { id: "interaction", en: "In terms of interaction", vi: "Về sự tương tác với lớp" }
    ],

    bank: [
      // W — What worked (10 sentences)
      { id: "w-01", type: "W", lens: "understanding", en: "In terms of understanding and summarising, your group explained the main research design very clearly.", vi: "Về hiểu bài và tóm tắt, nhóm bạn giải thích thiết kế nghiên cứu chính rất rõ ràng." },
      { id: "w-02", type: "W", lens: "understanding", en: "I really liked how you broke down the key terms into simple examples.", vi: "Mình rất thích cách nhóm tách các thuật ngữ chính thành những ví dụ dễ hiểu." },
      { id: "w-03", type: "W", lens: "activities", en: "In terms of discussion questions and activities, your questions were practical and connected well to our Vietnamese classrooms.", vi: "Về câu hỏi thảo luận và hoạt động, câu hỏi rất thực tế và gắn chặt với lớp học Việt Nam." },
      { id: "w-04", type: "W", lens: "activities", en: "Your warm-up activity worked really well to get everyone focused on the article.", vi: "Hoạt động khởi động của nhóm chạy rất tốt để giúp cả lớp tập trung vào bài báo." },
      { id: "w-05", type: "W", lens: "time", en: "In terms of time management, your pacing was smooth and every section stayed well balanced.", vi: "Về quản lý thời gian, nhịp trình bày rất mượt và các phần được chia cân đối." },
      { id: "w-06", type: "W", lens: "time", en: "You managed the time nicely and still left enough space for class discussion.", vi: "Nhóm quản lý giờ rất khéo và vẫn chừa đủ không gian cho lớp thảo luận." },
      { id: "w-07", type: "W", lens: "teamwork", en: "In terms of teamwork, the transitions between speakers were natural and everyone supported each other well.", vi: "Về làm việc nhóm, phần chuyển lượt giữa các thành viên rất tự nhiên và mọi người hỗ trợ nhau tốt." },
      { id: "w-08", type: "W", lens: "teamwork", en: "It was clear that your team prepared thoroughly and shared the workload evenly.", vi: "Rất rõ là nhóm chuẩn bị kỹ và chia phần trình bày đều nhau." },
      { id: "w-09", type: "W", lens: "interaction", en: "In terms of interaction, you made the class feel comfortable sharing ideas without pressure.", vi: "Về tương tác, nhóm tạo cảm giác thoải mái để cả lớp chia sẻ ý kiến mà không bị áp lực." },
      { id: "w-10", type: "W", lens: "interaction", en: "I appreciated how you listened carefully and linked classmates' comments back to the text.", vi: "Mình đánh giá cao cách nhóm lắng nghe kỹ và nối ý kiến của các bạn về lại bài đọc." },

      // L — What we Learned (10 sentences)
      { id: "l-01", type: "L", lens: "understanding", en: "From your summary, I learned how important it is to align the research question with the design.", vi: "Từ phần tóm tắt của nhóm, mình học được tầm quan trọng của việc khớp câu hỏi nghiên cứu với thiết kế." },
      { id: "l-02", type: "L", lens: "understanding", en: "One key takeaway for me is noticing the limitations so we avoid overclaiming the findings.", vi: "Một điểm mình rút ra được là chú ý các giới hạn để tránh nói quá kết quả." },
      { id: "l-03", type: "L", lens: "understanding", en: "Your explanation helped me see the difference between the methods much more clearly.", vi: "Phần giải thích của nhóm giúp mình thấy sự khác biệt giữa các phương pháp rõ hơn hẳn." },
      { id: "l-04", type: "L", lens: "activities", en: "Through your discussion activity, I realized how this concept applies directly to secondary school teaching.", vi: "Qua hoạt động thảo luận, mình nhận ra khái niệm này áp dụng trực tiếp được vào dạy THCS." },
      { id: "l-05", type: "L", lens: "activities", en: "Comparing the real classroom examples helped me remember the key steps much better.", vi: "Việc so sánh các ví dụ lớp học thật giúp mình nhớ các bước chính tốt hơn nhiều." },
      { id: "l-06", type: "L", lens: "time", en: "Seeing how you structured each part taught me a useful way to pace my own proposal presentation.", vi: "Cách nhóm bố cục từng phần giúp mình học thêm cách canh giờ cho bài thuyết trình của chính mình." },
      { id: "l-07", type: "L", lens: "teamwork", en: "I learned from your teamwork how a brief synthesis at the end ties all parts together.", vi: "Mình học được từ nhóm cách chốt một câu tổng hợp ngắn cuối bài để nối mọi phần lại." },
      { id: "l-08", type: "L", lens: "interaction", en: "Hearing different perspectives during your Q&A gave me new ideas for my own research proposal.", vi: "Nghe các góc nhìn khác nhau trong phần hỏi đáp của nhóm cho mình thêm ý tưởng cho đề cương." },
      { id: "l-09", type: "L", lens: "understanding", en: "I also learned why checking the exact evidence in the text matters before drawing conclusions.", vi: "Mình cũng học được vì sao cần kiểm chứng đúng bằng chứng trong bài trước khi kết luận." },
      { id: "l-10", type: "L", lens: "interaction", en: "Your open-ended prompts reminded me how helpful gentle follow-up questions are in a seminar.", vi: "Các câu gợi mở của nhóm nhắc mình rằng những câu hỏi nối nhẹ nhàng rất hữu ích trong buổi seminar." },

      // S — Small Suggestion (10 sentences)
      { id: "s-01", type: "S", lens: "understanding", en: "Just one small suggestion: maybe adding a one-line takeaway on the slide would make the method section even easier to follow.", vi: "Chỉ một gợi ý nhỏ thôi: thêm một dòng chốt ý trên slide sẽ giúp phần phương pháp càng dễ theo dõi hơn." },
      { id: "s-02", type: "S", lens: "understanding", en: "A tiny suggestion is to show the page number on the slide when quoting key findings.", vi: "Một gợi ý nhỏ là ghi thêm số trang trên slide khi trích dẫn kết quả chính." },
      { id: "s-03", type: "S", lens: "activities", en: "One small suggestion: giving the class 30 seconds to think in pairs before answering might invite even more voices.", vi: "Một gợi ý nhỏ: cho lớp 30 giây suy nghĩ theo cặp trước khi trả lời có thể mời thêm nhiều ý kiến nữa." },
      { id: "s-04", type: "S", lens: "activities", en: "Perhaps showing the discussion question on screen a bit longer would help us keep it in mind while talking.", vi: "Có lẽ giữ câu hỏi thảo luận trên màn hình lâu hơn một chút sẽ giúp cả lớp dễ bám sát khi nói." },
      { id: "s-05", type: "S", lens: "time", en: "Just a gentle suggestion on time management: trimming one minute from the background could give slightly more time for discussion.", vi: "Một góp ý nhẹ về thời gian: rút gọn 1 phút ở phần mở đầu sẽ có thêm chút thời gian cho thảo luận." },
      { id: "s-06", type: "S", lens: "time", en: "Maybe keeping a visible timer during the group task would make transitions even smoother.", vi: "Có thể bật đồng hồ đếm giờ trong lúc thảo luận nhóm để phần chuyển tiếp càng mượt hơn." },
      { id: "s-07", type: "S", lens: "teamwork", en: "In terms of teamwork, a quick one-sentence handover between speakers could make the flow even stronger.", vi: "Về làm việc nhóm, một câu chuyển lượt ngắn giữa các bạn nói sẽ giúp mạch trình bày càng liền lạc." },
      { id: "s-08", type: "S", lens: "teamwork", en: "Perhaps one member could briefly summarize the class's answers on the board while another facilitates.", vi: "Có lẽ một thành viên ghi nhanh ý kiến lớp trong khi bạn kia điều phối sẽ rất hiệu quả." },
      { id: "s-09", type: "S", lens: "interaction", en: "A small suggestion for interaction: speaking a touch slower on the key technical terms would help us catch every detail.", vi: "Một gợi ý nhỏ về tương tác: nói chậm hơn một nhịp ở các thuật ngữ chuyên môn sẽ giúp tụi mình bắt trọn mọi chi tiết." },
      { id: "s-10", type: "S", lens: "interaction", en: "Maybe inviting quieter corners of the room with a simple either-or question could boost participation even more.", vi: "Có thể mời các góc lớp ít nói hơn bằng một câu chọn A hay B sẽ tăng tương tác hơn nữa." }
    ],

    rescueFormula: [
      {
        step: "1. TRANG (Bám vào văn bản)",
        vi: "Kéo câu trả lời về đúng trang/bảng trong bài để có 3 giây bình tĩnh và nói có căn cứ.",
        en: "Let me check page 5 of the article. Looking at the method section here..."
      },
      {
        step: "2. RÀO ĐÓN (Hedging nhẹ nhàng)",
        vi: "Không cần khẳng định 100% — dùng ngôn ngữ thận trọng chuẩn học thuật để giảm áp lực sợ sai.",
        en: "I think... / It seems to me that the authors mainly focused on..."
      },
      {
        step: "3. MỜI (Mở lời mời cả lớp)",
        vi: "Chuyển bóng thật tự nhiên trong tinh thần seminar — đúng tinh thần thảo luận của môn RMAL!",
        en: "That is my initial understanding. What do others think, or would anyone like to add something?"
      }
    ]
  }
};

/* Rubric 2 chính thức (PDF của thầy, Fall 2026) */
DATA.defense.rubric2Table = {
  "title": "Rubric 2 — Proposal Presentation Peer Evaluation Rubric (nguyên văn của thầy, 5 tiêu chí × 1–4 điểm)",
  "headers": [
    "CRITERIA",
    "1",
    "2",
    "3",
    "4"
  ],
  "rows": [
    [
      "Is the presenter prepared?",
      "The presenter is not prepared. There are no slides/ materials, and the delivery is bad/incomplete.",
      "The presenter is somewhat prepared, with incomplete slides/materials and unengaging delivery.",
      "The presenter comes prepared, with slides/materials and overall smooth delivery.",
      "The presenter is well-prepared, with detailed slides/materials and fluent delivery."
    ],
    [
      "Is the content good?",
      "The content is poor, which does not address any key elements of the proposal.",
      "The content is lagging, which covers only minor elements of the proposal.",
      "The content is good, which covers most of the key elements of the proposal.",
      "The content is excellent, covering all the key elements of the proposal with creative ideas of their own."
    ],
    [
      "Is the delivery good?",
      "The delivery is not effective. Presenter either reads straight from notes or does not look at the audience while presenting.",
      "The delivery is not engaging. There are not many interactions, but some eye contact is maintained, and the audience can follow along.",
      "The delivery is sufficient, with some interactions maintained between the presenter and the audience.",
      "The delivery is engaging, with effective use of (body) language and good interactions between the presenter and the audience."
    ],
    [
      "Are the research ideas persuasive?",
      "The research ideas are not at all persuasive. Presenter fails to keep the listeners engaged.",
      "The research ideas are not very persuasive. Presenter tries to relate the proposal to the audience without success.",
      "The research ideas are persuasive, with presenter able to maintain a connection with the listeners.",
      "The research ideas are persuasive, with listeners actively absorbed in the proposal presentation."
    ],
    [
      "Is the Q&A good?",
      "The presenter does not understand the questions and either cannot give answers or gives ones that do not get to the point.",
      "The presenter understands some questions while misunderstands others and gives answers that are not necessarily satisfactory.",
      "The presenter understands all the questions directed and gives satisfactory answers to most questions.",
      "The presenter handles the Q&A well and gives smart and satisfactory answers to all the questions."
    ]
  ]
};
DATA.classMaps.find((c) => c.num === 13).comparisonTable = DATA.defense.rubric2Table;
