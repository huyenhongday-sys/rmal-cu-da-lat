/* RMAL Cú Đà Lạt v2 — Dữ liệu Seminar với Thầy Cú, Tự đặt câu hỏi, Bản ghi mẫu & Leo đỉnh Langbiang */
window.SEMINAR_DATA = {
  /* ==================== 6. SEMINAR VỚI THẦY CÚ (10 chủ đề, có nhánh đề tài của chị) ==================== */
  topics: [
    {
      id: "sem-prop-1",
      tag: "Đề tài của chị ★",
      classNum: 4,
      title: "Bảo vệ thiết kế đề tài lớp 6: Vì sao Quasi-Experimental?",
      desc: "Thầy Cú hỏi gặng về thiết kế, lớp nguyên vẹn (intact classes), nhóm so sánh và giá trị sinh thái trong đề tài Sentence-Frame Speaking Routine.",
      turns: [
        {
          owlMsgEn: "Welcome to our mini-seminar, Hong! First, could you briefly explain your research design and why your Grade 6 study is quasi-experimental rather than a true experiment?",
          owlMsgVi: "Chào Pinky! Đầu tiên, chị hãy giải thích ngắn gọn thiết kế nghiên cứu của mình và vì sao đề tài lớp 6 là bán thực nghiệm chứ không phải thực nghiệm thực thụ?",
          keywords: [
            { label: "Quantitative / Quasi-experimental", terms: ["quasi", "ban thuc nghiem", "quantitative", "dinh luong"] },
            { label: "Two intact classes (2 lớp nguyên vẹn)", terms: ["intact", "nguyen ven", "existing class", "two class", "2 lop", "co san"] },
            { label: "No individual random assignment", terms: ["random", "ngau nhien", "khong chia", "cannot randomize", "not randomly"] },
            { label: "Comparison group + pre/post-test", terms: ["comparison", "control", "so sanh", "pre", "post", "tien kiem", "hau kiem"] }
          ],
          probeHint: "Gợi ý B2: Nêu rõ quantitative, quasi-experimental, 2 intact classes, không phân bổ ngẫu nhiên từng HS, bốc thăm lớp, có comparison group & pre/post-test."
        },
        {
          owlMsgEn: "Good! Now let me push a bit deeper: WHY did you choose postpositivism instead of positivism, and CAN YOU GIVE AN EXAMPLE of how your 10-minute routine works in Grade 6?",
          owlMsgVi: "Tốt rồi! Thầy hỏi gặng thêm: VÌ SAO chị chọn hậu thực chứng (postpositivism) chứ không phải thực chứng, và hãy CHO VÍ DỤ cụ thể routine 10 phút diễn ra thế nào ở lớp 6?",
          keywords: [
            { label: "Measurement is never perfect / reduce error", terms: ["perfect", "hoan hao", "error", "sai so", "limit", "gioi han", "human", "classroom"] },
            { label: "10-minute start of lesson / 10 weeks", terms: ["10 min", "10 phut", "10 week", "10 tuan", "start", "dau tiet", "warm"] },
            { label: "Sentence frame / complete sentence example", terms: ["frame", "khung", "complete sentence", "cau day du", "football", "favourite", "because", "one word", "1 tu"] }
          ],
          probeHint: "Gợi ý B2: Nói rằng đo lường trong lớp học không bao giờ hoàn hảo (nên giảm sai số và báo cáo giới hạn) + ví dụ HS từ đáp 1 từ 'Football' sang câu đủ nhờ khung câu 10 phút đầu tiết."
        },
        {
          owlMsgEn: "One last critical question: What is the BIGGEST LIMITATION or threat to validity in your design, and how do you handle it?",
          owlMsgVi: "Câu phản biện cuối: Đâu là GIỚI HẠN / MỐI ĐE DOẠ lớn nhất trong thiết kế của chị, và chị xử lý thế nào?",
          keywords: [
            { label: "Selection bias / pre-existing differences", terms: ["selection", "pre-existing", "khac biet", "lech", "dau vao", "intact"] },
            { label: "ANCOVA / pre-test covariate", terms: ["ancova", "covariate", "pre-test", "pretest", "kiem soat"] },
            { label: "Small sample / one school / blind colleague / parallel tests", terms: ["one school", "1 truong", "small", "nho", "generaliz", "khai quat", "blind", "cham mu", "icc", "parallel", "song song", "diffusion", "rater"] }
          ],
          probeHint: "Gợi ý B2: Nêu selection bias (khác biệt đầu vào giữa 2 lớp intact) → kiểm soát bằng pre-test + ANCOVA; cộng thêm rater bias (đồng nghiệp chỉ mù lớp/nhóm (không mù đợt thi vì đề A/B khác câu hỏi), chị Hồng nêu hạn chế nhận giọng ở Limitations, ICC ≥ .75), testing (2 đề song song) hoặc mẫu nhỏ 1 trường."
        }
      ],
      modelAnswerEn: "My study is quantitative and uses a quasi-experimental pre-test/post-test comparison-group design with two intact Grade 6 classes. Because the school does not allow random assignment of individual students, I randomly assign the whole class to either the 10-minute sentence-frame routine for 10 weeks or regular warm-up activities. It follows postpositivism because classroom speaking measurement is never completely error-free; therefore, I minimize bias using two independent raters—with a colleague rater who is blind to class condition (though not to test time because Forms A and B use different questions)—and check ICC (target >= .75), parallel test forms, and ANCOVA with pre-test scores as a covariate. The main limitations are potential selection bias, a small convenience sample from one school, and the possibility that I may recognize some students' voices, so findings can only be generalized cautiously to similar Grade 6 contexts."
    },
    {
      id: "sem-prop-2",
      tag: "Đề tài của chị ★",
      classNum: 4,
      title: "Bảo vệ phân tích dữ liệu, Đạo đức & Lý thuyết đề tài lớp 6",
      desc: "Thầy Cú hỏi sâu về lý thuyết (Scaffolding & Swain), cách đo DV (0–30), ANCOVA trên JASP và 5 lớp bảo vệ đạo đức cho HS lớp 6.",
      turns: [
        {
          owlMsgEn: "Hello Hong! What theoretical foundation supports your sentence-frame speaking routine, and how do you measure your dependent variable?",
          owlMsgVi: "Chào chị! Cơ sở lý thuyết nào nâng đỡ routine khung câu của chị, và chị đo biến phụ thuộc (DV) như thế nào?",
          keywords: [
            { label: "Scaffolding (Wood, Bruner & Ross 1976)", terms: ["scaffold", "gian giao", "wood", "bruner", "ross"] },
            { label: "Comprehensible Output (Swain 1985)", terms: ["swain", "output", "dau ra"] },
            { label: "Score 0–30 (10 items × 0–3) / 1-on-1 audio", terms: ["0-30", "30", "10", "0-3", "one-on-one", "1-1", "record", "ghi am", "speaking test"] },
            { label: "No frames shown during test", terms: ["without", "no frame", "khong cho xem", "khong nhin", "independent"] }
          ],
          probeHint: "Gợi ý B2: Scaffolding (Wood, Bruner & Ross, 1976) + Comprehensible Output (Swain, 1985); DV = điểm câu đầy đủ 0–30 (10 câu, mỗi câu 0–3), thi nói 1-1 ghi âm, không nhìn khung câu."
        },
        {
          owlMsgEn: "Why do you use ANCOVA instead of an independent t-test? And what if the comparison class ALSO improves after 10 weeks?",
          owlMsgVi: "Vì sao chị dùng ANCOVA thay vì t-test độc lập? Và nếu lớp so sánh CŨNG tiến bộ sau 10 tuần thì sao?",
          keywords: [
            { label: "Control pre-test / covariate", terms: ["covariate", "control", "kiem soat", "pre-test", "pretest", "initial", "ban dau", "baseline"] },
            { label: "Maturation / regular learning", terms: ["maturation", "truong thanh", "natural", "tu nhien", "regular", "normal", "hoc binh thuong"] },
            { label: "Compare adjusted post-test scores / effect size", terms: ["compare", "so sanh", "difference", "higher", "effect size", "jasp"] }
          ],
          probeHint: "Gợi ý B2: 2 lớp có thể lệch từ đầu nên ANCOVA kiểm soát điểm pre-test; lớp so sánh tiến bộ là tự nhiên (maturation + học bình thường), vì thế mới cần so 2 lớp xem nhóm routine có tiến bộ vượt trội hơn không."
        },
        {
          owlMsgEn: "Finally, Grade 6 students are minors (11–12 years old). What ethical safeguards will you put in place?",
          owlMsgVi: "Cuối cùng, học sinh lớp 6 mới 11–12 tuổi. Chị sẽ đặt những lớp bảo vệ đạo đức nào?",
          keywords: [
            { label: "Principal permission", terms: ["principal", "hieu truong", "school", "truong"] },
            { label: "Parental consent", terms: ["parent", "phu huynh"] },
            { label: "Student assent", terms: ["assent", "dong thuan", "student agree", "students agree"] },
            { label: "No course grade impact & confidential coded audio", terms: ["grade", "diem", "anonym", "code", "ma hoa", "confidential", "bao mat"] },
            { label: "Comparison class gets routine afterwards", terms: ["after", "sau", "delayed", "comparison", "so sanh", "fair", "cong bang"] }
          ],
          probeHint: "Gợi ý B2: Hiệu trưởng duyệt → Phụ huynh consent + HS assent → Không tính vào điểm môn → Mã hoá tệp ghi âm → Lớp so sánh được dùng routine sau nghiên cứu."
        }
      ],
      modelAnswerEn: "My intervention is grounded in scaffolding (Wood, Bruner, & Ross, 1976) and the Comprehensible Output Hypothesis (Swain, 1985). The dependent variable is a 0–30 complete-sentence speaking score from 10 recorded one-on-one questions administered without visible frames. I use ANCOVA in JASP with pre-test scores as a covariate because intact classes may differ initially, and the comparison class helps me account for natural maturation over 10 weeks, although with one class per condition I interpret the difference cautiously. Ethically, I will obtain school approval, parental consent, and student assent; scores will not affect school grades; recordings will be coded and kept confidential; and the comparison class will receive the routine after data collection."
    },
    {
      id: "sem-c1-ethics",
      tag: "Class 1",
      classNum: 1,
      title: "Đạo đức nghiên cứu: Macroethics vs. Microethics (Nguyen, 2020)",
      desc: "Thảo luận về 3 nguyên tắc nền tảng, giới hạn của giấy phép chính thức, secondary gatekeepers và xung đột vai trò insider.",
      turns: [
        {
          owlMsgEn: "In Class 1, we distinguished macroethics from microethics. How are they different, and why is macroethics alone not enough?",
          owlMsgVi: "Ở Class 1 ta phân biệt macroethics và microethics. Chúng khác nhau thế nào, và vì sao chỉ có macroethics là chưa đủ?",
          keywords: [
            { label: "Macro = formal rules / IRB / consent", terms: ["macro", "formal", "chinh thuc", "irb", "rule", "quy tac", "approval", "consent"] },
            { label: "Micro = situational field decisions", terms: ["micro", "field", "thuc dia", "situational", "tinh huong", "flexible", "linh hoat", "context"] },
            { label: "Harmonize both", terms: ["harmoniz", "hai hoa", "both", "ca hai", "balance", "can bang", "rigid", "cung nhac"] }
          ],
          probeHint: "Gợi ý B2: Macroethics = quy tắc chính thức/IRB (dễ cứng nhắc); Microethics = quyết định linh hoạt ngoài thực địa → cần hài hoà cả hai."
        },
        {
          owlMsgEn: "Can you give a concrete example from Nguyen (2020) or your own school where top-level permission did not solve a field dilemma?",
          owlMsgVi: "Chị hãy cho một ví dụ cụ thể từ Nguyen (2020) hoặc từ chính trường chị khi giấy phép cấp cao vẫn chưa giải quyết hết vấn đề ngoài thực địa?",
          keywords: [
            { label: "Secondary gatekeeper", terms: ["gatekeeper", "giu cong", "teacher", "giao vien", "principal", "hieu truong", "leader", "lanh dao"] },
            { label: "Insider role tension (researcher/colleague/friend)", terms: ["insider", "trong cuoc", "friend", "ban be", "colleague", "dong nghiep", "role", "vai tro"] }
          ],
          probeHint: "Gợi ý B2: Nhắc tới secondary gatekeeper (đã có phép lãnh đạo nhưng người trực tiếp vẫn chất vấn/từ chối) và xung đột vai trò nhà nghiên cứu – đồng nghiệp – bạn bè."
        },
        {
          owlMsgEn: "What is one limitation of microethics, and what practical habit did the lecturer recommend after fieldwork?",
          owlMsgVi: "Hạn chế của microethics là gì, và giảng viên gợi ý thói quen thực hành nào xuyên suốt/sau thực địa?",
          keywords: [
            { label: "Less structure / depends on researcher judgment", terms: ["structure", "cau truc", "depend", "phu thuoc", "subjective", "chu quan", "researcher", "phan doan"] },
            { label: "Reflective journal / reflection on action", terms: ["journal", "nhat ky", "reflect", "phan tu", "reputation", "danh tieng", "constructive"] }
          ],
          probeHint: "Gợi ý B2: Microethics thiếu cấu trúc chuẩn và phụ thuộc phán đoán cá nhân; thầy khuyên giữ nhật ký phản tư (reflective journal) và suy ngẫm sau thực địa (reflection on action)."
        }
      ],
      modelAnswerEn: "Macroethics refers to formal institutional principles, approval procedures, and consent forms, whereas microethics involves context-sensitive decisions made during fieldwork. Macroethics alone can be overly rigid and cannot predict dilemmas like secondary gatekeepers questioning access even after top-level approval, or role tensions between being a researcher, colleague, and friend as in Nguyen (2020). However, microethics lacks standardized structure and relies heavily on individual judgment. Therefore, researchers should harmonize both and maintain a reflective journal before, during, and after fieldwork."
    },
    {
      id: "sem-c2-3-quanti-quali",
      tag: "Class 2–3",
      classNum: 3,
      title: "Problem vs. Gap & Định lượng vs. Định tính (Dang, 2026)",
      desc: "Luyện phân biệt sắc nét Problem–Gap, logic Deductive–Inductive và bài học từ Dang (2026).",
      turns: [
        {
          owlMsgEn: "Many Master's students confuse 'research problem' and 'research gap'. How would you explain the difference with an example?",
          owlMsgVi: "Nhiều học viên cao học hay nhầm 'research problem' và 'research gap'. Chị giải thích sự khác nhau kèm 1 ví dụ nhé?",
          keywords: [
            { label: "Problem = real-world difficulty", terms: ["real", "thuc te", "ngoai doi", "difficulty", "kho khan", "classroom", "lop hoc"] },
            { label: "Gap = what literature has not tested/explained", terms: ["gap", "literature", "previous", "nghien cuu truoc", "underexplored", "thieu", "chua", "not yet"] },
            { label: "Concrete example (Grade 6 or Dang/Nguyen)", terms: ["grade 6", "lop 6", "one word", "1 tu", "anxiety", "lo au", "vietnam", "appraisal"] }
          ],
          probeHint: "Gợi ý B2: Problem = khó khăn ngoài đời (VD HS lớp 6 đáp 1 từ); Gap = điều nghiên cứu trước chưa kiểm chứng đủ (VD thiếu nhóm đối chứng ở lớp 6 VN)."
        },
        {
          owlMsgEn: "In Dang (2026) on Vietnamese learners' reading anxiety, WHY did the researcher add 11 interviews after surveying 715 students?",
          owlMsgVi: "Trong bài Dang (2026) về lo âu đọc của SV Việt Nam, VÌ SAO tác giả phỏng vấn thêm 11 SV sau khi đã khảo sát 715 SV?",
          keywords: [
            { label: "Explain / deepen survey numbers", terms: ["explain", "giai thich", "deep", "sau", "why", "vi sao", "elaborate", "complement"] },
            { label: "Uncover new sources (text length, distractions) and physical symptoms", terms: ["length", "do dai", "distract", "xao nhang", "somatic", "co the", "new", "moi", "emergent", "scale", "thang"] }
          ],
          probeHint: "Gợi ý B2: Khảo sát cho bức tranh rộng nhưng phỏng vấn giải thích 'vì sao' và phát hiện 2 nguồn lo âu mới (độ dài văn bản, xao nhãng), ghi nhận triệu chứng cơ thể và từ tăng cường cho thang đo mới."
        },
        {
          owlMsgEn: "How is quality judged differently in qualitative research compared to quantitative research?",
          owlMsgVi: "Chất lượng của nghiên cứu định tính được đánh giá khác gì so với nghiên cứu định lượng?",
          keywords: [
            { label: "Quantitative: reliability & validity", terms: ["reliability", "validity", "tin cay", "gia tri", "generaliz"] },
            { label: "Qualitative: trustworthiness (4 criteria)", terms: ["trustworthiness", "credibility", "transferability", "dependability", "confirmability", "member", "thick", "dang tin"] }
          ],
          probeHint: "Gợi ý B2: Định lượng dùng reliability, validity, generalizability; định tính dùng trustworthiness (credibility, transferability, dependability, confirmability)."
        }
      ],
      modelAnswerEn: "A research problem is a real-world issue, such as Grade 6 students giving one-word answers, whereas a research gap is what previous studies have not sufficiently examined, such as the lack of comparison-group evidence about Vietnamese Grade 6 classes in the studies I have reviewed so far. In Dang (2026), adding 11 follow-up interviews to the 715-student survey explained why learners felt anxious and identified two additional sources of reading anxiety, text length and distractions, and also documented physical symptoms. While quantitative research is evaluated through reliability and validity, qualitative quality relies on trustworthiness: credibility, transferability, dependability, and confirmability."
    },
    {
      id: "sem-c4-nguyen2026",
      tag: "Class 4",
      classNum: 4,
      title: "Phản biện bài Nguyen (2026): Appraisal & Quasi-Experiment",
      desc: "Ôn lại bài nhóm chị dẫn ở Class 4: cầu nối Theory→Intervention, thiết kế 60 SV và phản biện giá trị nội tại.",
      turns: [
        {
          owlMsgEn: "In Nguyen (2026), what is the difference between the Appraisal Framework and the teaching intervention?",
          owlMsgVi: "Trong bài Nguyen (2026), khung Appraisal khác gì với phần can thiệp giảng dạy (intervention)?",
          keywords: [
            { label: "Framework = theory / analytical system", terms: ["theory", "ly thuyet", "analytic", "phan tich", "attitude", "graduation", "sfl", "interpersonal"] },
            { label: "Intervention = concrete teaching activities", terms: ["teaching", "activity", "hoat dong", "day", "practice", "peer feedback", "revision", "10 week", "1 hour"] }
          ],
          probeHint: "Gợi ý B2: Framework = hệ lý thuyết/phân tích ngôn ngữ đánh giá (Attitude & Graduation); Intervention = hoạt động dạy viết cụ thể 1 giờ/tuần (giải thích, phân tích bài mẫu, luyện viết, peer feedback)."
        },
        {
          owlMsgEn: "Could you explain the difference between Affect, Judgement, and Appreciation with a quick classroom example?",
          owlMsgVi: "Chị phân biệt nhanh Affect, Judgement và Appreciation kèm ví dụ lớp học nhé?",
          keywords: [
            { label: "Affect = feelings", terms: ["affect", "feel", "emotion", "cam xuc", "happy", "anxious", "worried"] },
            { label: "Judgement = people / behaviour", terms: ["judgement", "judgment", "people", "person", "behaviour", "behavior", "con nguoi", "hanh vi", "hard-working", "capable"] },
            { label: "Appreciation = things / texts / lessons", terms: ["appreciation", "thing", "text", "lesson", "essay", "su vat", "bai hoc", "useful", "interesting"] }
          ],
          probeHint: "Gợi ý B2: Affect = cảm xúc ('students feel anxious'); Judgement = đánh giá người ('she is hard-working'); Appreciation = đánh giá vật/bài học ('the lesson is well-organized')."
        },
        {
          owlMsgEn: "Now put on your Master's critic hat: name one methodological strength and one concern in Nguyen (2026).",
          owlMsgVi: "Bây giờ hãy phản biện ở mức Thạc sĩ: nêu 1 điểm mạnh phương pháp và 1 mối lo ngại trong Nguyen (2026).",
          keywords: [
            { label: "Strength (control group / pre-test / same teacher)", terms: ["control", "doi chung", "pre-test", "pretest", "same teacher", "cung giao vien", "ancova", "icc"] },
            { label: "Concern (intact classes / same topic practice effect / 60 students)", terms: ["intact", "no random", "khong ngau nhien", "same topic", "practice effect", "quen de", "60", "one university", "1 truong", "generaliz", "cautious"] }
          ],
          probeHint: "Gợi ý B2: Mạnh: có control group, pre-test, cùng 1 GV; Lo ngại: 2 lớp intact không random cá nhân, cùng đề pre/post dễ tạo practice effect, mẫu 60 SV tại 1 trường."
        }
      ],
      modelAnswerEn: "In Nguyen (2026), the Appraisal Framework is the theoretical system for analyzing evaluative language—especially Attitude (Affect for feelings, Judgement for people and behaviour, and Appreciation for things or texts) and Graduation (Force and Focus). The intervention is how that framework was turned into 10 weeks of classroom activities including simplified explanations, essay analysis, practice, peer feedback, and revision. Methodologically, using a control group, pre-test, and the same teacher are strengths; however, intact classes without individual random assignment, using the same pre/post writing topic (potential practice effect), and a sample of 60 students at one university mean causal claims and generalization should remain cautious."
    },
    {
      id: "sem-c5-6-coding",
      tag: "Class 5–6",
      classNum: 6,
      title: "Survey, Sampling, Case Study & Quy trình Coding Class 6",
      desc: "Thực hành nói về lấy mẫu, pilot test và quy trình Open → Axial Coding + sơ đồ từ bài phỏng vấn Class 6.",
      turns: [
        {
          owlMsgEn: "Let's check Class 5 & 6: How is a Case Study different from a Survey, and when would you choose purposive sampling over convenience sampling?",
          owlMsgVi: "Kiểm tra Class 5–6 nhé: Case Study khác Survey ở đâu, và khi nào ta chọn purposive sampling thay vì convenience sampling?",
          keywords: [
            { label: "Case study = bounded system in depth", terms: ["bounded", "ranh gioi", "depth", "sau", "multiple source", "da nguon", "context"] },
            { label: "Survey = broad patterns / large sample", terms: ["broad", "rong", "large", "lon", "questionnaire", "bang hoi", "self-report", "attitude"] },
            { label: "Purposive = information-rich criteria", terms: ["purposive", "chu dich", "criteria", "tieu chi", "rich", "giau thong tin", "convenience", "thuan tien"] }
          ],
          probeHint: "Gợi ý B2: Survey quét rộng thái độ/niềm tin trên mẫu lớn; Case Study đào sâu 1 hệ thống có ranh giới bằng nhiều nguồn dữ liệu; Purposive chọn có chủ đích người giàu thông tin nhất."
        },
        {
          owlMsgEn: "In our Class 6 coding workshop, we moved from 52 open codes to a group codebook and diagram. What does AXIAL CODING do, and why did we add the new code 'S' (Sensitivity)?",
          owlMsgVi: "Trong bài thực hành coding Class 6, ta đi từ 52 open codes sang bảng mã nhóm và sơ đồ. AXIAL CODING làm gì, và vì sao ta thêm mã mới 'S' (Sensitivity)?",
          keywords: [
            { label: "Axial coding = connect / relate codes", terms: ["connect", "noi", "relat", "quan he", "category", "nhom", "diagram", "so do"] },
            { label: "New code S = off the record / self-censorship", terms: ["off the record", "censor", "tu kiem duyet", "sensitive", "nhay cam", "country", "ten nuoc", "missing", "thieu"] }
          ],
          probeHint: "Gợi ý B2: Axial coding nối các mã thành mối quan hệ (VD chính trị nhạy cảm ↔ thiếu dữ liệu 'chicken and egg'); thêm mã S khi thấy người nói tránh nêu tên nước / nói 'off the record'."
        },
        {
          owlMsgEn: "Why is 'intercoder agreement' important when three students code the same interview, and what ethical rule applies to 'off the record' comments?",
          owlMsgVi: "Vì sao 'intercoder agreement' quan trọng khi 3 bạn cùng mã hoá 1 bài phỏng vấn, và nguyên tắc đạo đức nào áp dụng với đoạn nói 'off the record'?",
          keywords: [
            { label: "Compare / refine codebook / consistency", terms: ["agree", "dong thuan", "compare", "so sanh", "codebook", "consistent", "nhat quan", "bias", "chu quan"] },
            { label: "Do not quote sensitive country names / code behaviour only", terms: ["not quote", "khong trich", "protect", "bao ve", "confidential", "behaviour", "hanh vi", "anonym"] }
          ],
          probeHint: "Gợi ý B2: So sánh chỗ gán mã khác nhau để làm rõ định nghĩa codebook; chỉ mã hoá HÀNH VI tự kiểm duyệt chứ không trích tên nước đã nói 'off the record'."
        }
      ],
      modelAnswerEn: "A survey captures broad self-reported patterns across many respondents, whereas a case study explores a bounded system in depth using multiple data sources. Purposive sampling is chosen when we deliberately seek information-rich participants rather than simply accessible ones. In qualitative coding, axial coding links open codes into broader categories and relationships—such as how political sensitivity and data gaps reinforce each other. Adding a new code like 'Sensitivity/self-censorship' captures emerging patterns without quoting off-the-record country names, and checking intercoder agreement refines codebook definitions."
    },
    {
      id: "sem-c7-ethno",
      tag: "Class 7",
      classNum: 7,
      title: "Ethnography: Emic/Etic, Fieldnotes & Reflexivity",
      desc: "Thảo luận về văn hoá nhóm, mô tả dày (thick description), tính phản tư và Collaborative Autoethnography (Dang-Tran et al., 2026).",
      turns: [
        {
          owlMsgEn: "What makes a study truly ethnographic rather than just a short classroom observation? Mention at least two defining features.",
          owlMsgVi: "Điều gì làm nên một nghiên cứu Ethnography thực thụ chứ không chỉ là một buổi dự giờ ngắn? Nêu ít nhất hai đặc trưng cốt lõi.",
          keywords: [
            { label: "Prolonged engagement / long time", terms: ["prolong", "long", "lau dai", "nhieu thang", "hoc ky", "immersion", "hoa minh"] },
            { label: "Culture-sharing group / natural setting", terms: ["culture", "van hoa", "natural", "tu nhien", "group", "nhom", "community"] },
            { label: "Participant observation & fieldnotes", terms: ["participant observation", "quan sat tham du", "fieldnote", "ghi chep thuc dia"] }
          ],
          probeHint: "Gợi ý B2: Thời gian gắn bó lâu dài (prolonged engagement), nghiên cứu văn hoá/thực hành của một nhóm trong bối cảnh tự nhiên, dùng quan sát tham dự và fieldnotes."
        },
        {
          owlMsgEn: "Explain the difference between EMIC and ETIC perspectives, and give a quick example from a Grade 6 classroom.",
          owlMsgVi: "Chị giải thích sự khác nhau giữa góc nhìn EMIC và ETIC, kèm một ví dụ nhanh từ lớp 6 nhé?",
          keywords: [
            { label: "Có nhắc emic / insider (tự so lại nghĩa với gợi ý)", terms: ["emic", "insider", "trong cuoc", "student", "hoc sinh", "own view", "tu hieu"] },
            { label: "Có nhắc etic / outsider (tự so lại nghĩa với gợi ý)", terms: ["etic", "outsider", "ben ngoai", "theory", "ly thuyet", "analytic", "phan tich"] },
            { label: "Classroom example", terms: ["silent", "im lang", "shy", "ngai", "anxiety", "lo au", "grade 6", "lop 6", "face", "the dien"] }
          ],
          probeHint: "Gợi ý B2: Emic = góc nhìn người trong cuộc (HS lớp 6 im lặng vì sợ quê với bạn); Etic = khung phân tích bên ngoài (speaking anxiety / face-saving)."
        },
        {
          owlMsgEn: "Why is REFLEXIVITY essential in ethnography and collaborative autoethnography (like Dang-Tran et al., 2026)? What is one ethical risk?",
          owlMsgVi: "Vì sao REFLEXIVITY (tính phản tư) thiết yếu trong dân tộc học và tự dân tộc học cộng tác (Dang-Tran et al., 2026)? Nêu 1 rủi ro đạo đức.",
          keywords: [
            { label: "Examine own positionality / bias / power", terms: ["positionality", "vi the", "bias", "thien kien", "power", "quyen luc", "shape", "anh huong", "insider", "self"] },
            { label: "Relational ethics / third-party privacy / subjectivity", terms: ["relational", "third party", "nguoi thu ba", "colleague", "dong nghiep", "privacy", "danh tinh", "subjective", "chu quan", "harm"] }
          ],
          probeHint: "Gợi ý B2: Nhà nghiên cứu là công cụ chính nên phải soi vị thế/định kiến của mình (reflexivity); rủi ro đạo đức lớn là relational ethics (vô tình làm lộ hay ảnh hưởng đồng nghiệp/HS xuất hiện trong câu chuyện)."
        }
      ],
      modelAnswerEn: "Ethnography requires prolonged engagement in a natural setting to understand the shared culture and practices of a group through participant observation and detailed fieldnotes. It integrates an emic (insider) view—such as Grade 6 students staying quiet to avoid embarrassment—with an etic (outsider theoretical) perspective like language anxiety. Because the researcher is the primary instrument, reflexivity is vital to examine how one's positionality and assumptions shape interpretations. In collaborative autoethnography like Dang-Tran et al. (2026), peers probe each other's accounts, though researchers must carefully manage relational ethics to protect third parties."
    },
    {
      id: "sem-c8-da-corpus",
      tag: "Class 8",
      classNum: 8,
      title: "Discourse Analysis (SFL/CDA) vs. Corpus Linguistics",
      desc: "Thảo luận về 3 siêu chức năng SFL, CDA 3 chiều, 5 công cụ Corpus và đánh đổi cherry-picking vs. mất ngữ cảnh.",
      turns: [
        {
          owlMsgEn: "In Class 8, we studied Halliday's SFL and Fairclough's CDA. What are the three metafunctions in SFL, or the three dimensions of CDA?",
          owlMsgVi: "Ở Class 8 ta học SFL của Halliday và CDA của Fairclough. Chị hãy nêu 3 siêu chức năng của SFL hoặc 3 chiều của CDA nhé!",
          keywords: [
            { label: "SFL: Ideational / Interpersonal / Textual", terms: ["ideational", "interpersonal", "textual", "field", "tenor"] },
            { label: "CDA: Text / Discursive / Social practice (Power)", terms: ["discursive", "social practice", "power", "quyen luc", "ideology", "y thuc he"] }
          ],
          probeHint: "Gợi ý B2: SFL gồm Ideational (Field), Interpersonal (Tenor), Textual (Mode); CDA của Fairclough gồm Text – Discursive practice – Social practice (soi quyền lực & ý thức hệ)."
        },
        {
          owlMsgEn: "Now tell me about Corpus Linguistics: name at least TWO corpus tools and explain how they help analyze language (e.g., Nguyen, 2018 on hedging).",
          owlMsgVi: "Còn Corpus Linguistics thì sao: chị nêu ít nhất HAI công cụ kho ngữ liệu và cách chúng giúp phân tích ngôn ngữ (VD bài Nguyen 2018 về hedging)?",
          keywords: [
            { label: "Frequency / Concordance (KWIC)", terms: ["frequency", "tan suat", "concordance", "kwic"] },
            { label: "Collocation / Semantic prosody / N-grams", terms: ["collocation", "ket hop tu", "prosody", "n-gram", "ngram", "bundle"] },
            { label: "Hedges / large authentic data", terms: ["hedge", "hedging", "rao don", "large", "pattern", "authentic", "vietnamese"] }
          ],
          probeHint: "Gợi ý B2: Nêu 2 công cụ trong 5 công cụ (Frequency, KWIC, Collocation, Semantic prosody, N-grams) và ứng dụng soi mẫu hình ngôn ngữ/hedging trên kho văn bản thực lớn."
        },
        {
          owlMsgEn: "What is the main limitation of Discourse Analysis alone, and the main limitation of Corpus Linguistics alone? Why combine them?",
          owlMsgVi: "Hạn chế chính của riêng DA và riêng Corpus là gì? Vì sao kết hợp cả hai lại mạnh hơn?",
          keywords: [
            { label: "DA risk: cherry-picking / small sample", terms: ["cherry", "small", "nho", "subjective", "chon loc", "thien vi"] },
            { label: "Corpus risk: loss of rich context", terms: ["context", "ngu canh", "surface", "be mat", "social", "miss", "mat"] },
            { label: "Combine: broad patterns + deep context", terms: ["combine", "ket hop", "both", "balance", "complement", "cads", "deep", "broad"] }
          ],
          probeHint: "Gợi ý B2: DA sâu nhưng mẫu nhỏ dễ cherry-picking; Corpus rộng khách quan hơn nhưng dễ mất ngữ cảnh sâu → kết hợp để có cả độ rộng lẫn chiều sâu!"
        }
      ],
      modelAnswerEn: "Halliday's SFL analyzes texts through three metafunctions: ideational (field), interpersonal (tenor), and textual (mode), while Fairclough's CDA links text, discursive practice, and social practice to uncover power and ideology. Corpus linguistics uses tools like frequency, KWIC concordances, collocations, semantic prosody, and n-grams to reveal patterns across large authentic corpora, as in Nguyen's (2018) cross-cultural study of hedging. Because qualitative discourse analysis risks cherry-picking from small samples and quantitative corpus analysis can lose social context, combining both approaches provides stronger, balanced evidence."
    },
    {
      id: "sem-c9-mm-ar",
      tag: "Class 9 ★",
      classNum: 9,
      title: "Mixed Methods (5 Lý do) & Action Research (Chuẩn bị 19/12!)",
      desc: "Luyện phát biểu cực tự tin cho buổi Class 9 sắp tới: 5 lý do MM, tích hợp dữ liệu, và phân biệt Action Research với đề tài của chị.",
      turns: [
        {
          owlMsgEn: "Welcome to Class 9 prep! Why is simply putting a survey and five interviews in one paper NOT automatically good Mixed Methods research?",
          owlMsgVi: "Chào mừng chị vào buổi ôn Class 9! Vì sao cứ bỏ 1 bảng hỏi và 5 phỏng vấn vào cùng 1 bài viết KHÔNG tự động tạo thành Mixed Methods tốt?",
          keywords: [
            { label: "Explicit rationale (Lý do kết hợp)", terms: ["rationale", "ly do", "reason", "purpose", "muc dich"] },
            { label: "Integration (Tích hợp hai nhánh)", terms: ["integrat", "tich hop", "connect", "ket noi", "link", "combine", "pragmatism"] },
            { label: "Greene's 5 rationales (at least 1–2)", terms: ["triangulation", "complementarity", "development", "initiation", "expansion"] }
          ],
          probeHint: "Gợi ý B2: Cần có lý do rõ ràng (triangulation, complementarity, development, initiation, expansion) và sự TÍCH HỢP (integration) giữa dữ liệu số và lời, dựa trên thuyết thực dụng (pragmatism)."
        },
        {
          owlMsgEn: "Now about Action Research: what are the four steps of its cycle, and how is Action Research different from your own Grade 6 quasi-experiment?",
          owlMsgVi: "Về Action Research: 4 bước của chu trình là gì, và Action Research khác với đề tài bán thực nghiệm lớp 6 của chị ở điểm nào?",
          keywords: [
            { label: "Plan – Act – Observe – Reflect", terms: ["plan", "act", "observe", "reflect", "ke hoach", "hanh dong", "quan sat", "phan tu"] },
            { label: "AR: iterative adjustment / own classroom", terms: ["cycle", "vong", "adjust", "dieu chinh", "improve", "cai thien", "practitioner"] },
            { label: "Quasi: fixed intervention + comparison group + ANCOVA", terms: ["fixed", "co dinh", "comparison", "so sanh", "ancova", "two class", "2 lop"] }
          ],
          probeHint: "Gợi ý B2: AR đi theo Plan→Act→Observe→Reflect, điều chỉnh liên tục trong lớp mình không cần nhóm đối chứng; Quasi của chị giữ routine cố định 10 tuần, có lớp so sánh và chạy ANCOVA."
        },
        {
          owlMsgEn: "What is one limitation of Mixed Methods OR Action Research that a researcher should keep in mind?",
          owlMsgVi: "Nêu một giới hạn của Mixed Methods HOẶC Action Research mà nhà nghiên cứu cần lưu ý?",
          keywords: [
            { label: "MM limits: time, resources, skills in both QUAN/QUAL", terms: ["time", "thoi gian", "skill", "ky nang", "complex", "phuc tap", "resource", "ton cong", "discordance"] },
            { label: "AR limits: limited generalizability / teacher subjectivity", terms: ["generaliz", "khai quat", "context", "boi canh", "bias", "subjective", "chu quan", "one class", "1 lop"] }
          ],
          probeHint: "Gợi ý B2: Mixed Methods tốn thời gian và đòi hỏi vững cả QUAN lẫn QUAL; Action Research gắn bối cảnh riêng nên không nhằm khái quát rộng và dễ chủ quan nếu thiếu phản tư/bạn phản biện."
        }
      ],
      modelAnswerEn: "Good mixed methods research requires an explicit rationale—such as triangulation, complementarity, development, initiation, or expansion—and genuine integration of quantitative and qualitative strands, usually guided by pragmatism. Action research is conducted by practitioner researchers following iterative Plan–Act–Observe–Reflect cycles to solve local classroom problems. Unlike action research, my Grade 6 quasi-experiment uses a fixed 10-week intervention, a comparison class, and ANCOVA to test effects. Mixed methods demands substantial time and dual expertise, while action research has limited generalizability beyond its local classroom."
    },
    {
      id: "sem-c10-sysrev",
      tag: "Class 10 ★",
      classNum: 10,
      title: "Systematic Reviews, Meta-Analysis & Ngo et al. (2025)",
      desc: "Luyện giải thích quy trình PRISMA, phân biệt Systematic Review vs. Meta-analysis và góc nhìn phê phán bài Ngo et al. (2025).",
      turns: [
        {
          owlMsgEn: "How does a Systematic Review differ from a regular Narrative Literature Review, and why is it considered more rigorous?",
          owlMsgVi: "Systematic Review khác với Narrative Literature Review thường ở đâu, và vì sao nó được xem là chặt chẽ hơn?",
          keywords: [
            { label: "Explicit / transparent / reproducible protocol", terms: ["protocol", "giao thuc", "explicit", "transparent", "minh bach", "reproduc", "replicat", "lap lai"] },
            { label: "Inclusion/exclusion criteria & PRISMA", terms: ["criteria", "tieu chi", "inclusion", "exclusion", "prisma", "search", "database"] },
            { label: "Reduces selection bias", terms: ["bias", "thien lech", "cherry", "objective", "khach quan"] }
          ],
          probeHint: "Gợi ý B2: Có giao thức công khai, chuỗi tìm kiếm và tiêu chí chọn/loại định sẵn; dùng PRISMA để báo cáo minh bạch, người khác lặp lại được → giảm mạnh thiên lệch chọn bài."
        },
        {
          owlMsgEn: "What is the relationship between a Systematic Review and a Meta-Analysis? Give an example!",
          owlMsgVi: "Mối quan hệ giữa Systematic Review và Meta-Analysis là gì? Hãy nêu 1 ví dụ!",
          keywords: [
            { label: "Meta-analysis = statistical synthesis method", terms: ["method", "phuong phap", "statistic", "thong ke", "synthesis", "tong hop", "pool", "gop"] },
            { label: "Statistically pools effect sizes", terms: ["effect size", "pool", "gop", "statistic", "thong ke", "combine"] },
            { label: "Example (Brunmair & Richter / Sailer & Homner)", terms: ["brunmair", "sailer", "interleaving", "gamification"] }
          ],
          probeHint: "Gợi ý B2: Meta-analysis là phương pháp gộp thống kê kết quả định lượng, có thể dùng trong systematic review (VD: Brunmair & Richter 2019 về interleaving; Sailer & Homner 2020 về gamification)."
        },
        {
          owlMsgEn: "When we read Ngo et al. (2025) on generative AI and equity in Class 10, what methodological limitation or bias should we watch for in any systematic review?",
          owlMsgVi: "Khi đọc Ngo et al. (2025) về AI tạo sinh và công bằng ở Class 10, ta nên để ý giới hạn hoặc thiên lệch phương pháp nào có thể gặp ở mọi systematic review?",
          keywords: [
            { label: "Publication bias / language / database limits", terms: ["publication bias", "thien lech cong bo", "english", "language", "database", "cutoff", "fast", "nhanh", "dated"] },
            { label: "Quality of primary studies / heterogeneity", terms: ["quality", "chat luong", "appraisal", "heterogen", "khac nhau", "equity", "cong bang"] }
          ],
          probeHint: "Gợi ý B2: Publication bias (bài có kết quả dương tính dễ đăng hơn), giới hạn ngôn ngữ/CSDL, chất lượng bài gốc không đều, và tốc độ thay đổi quá nhanh của GenAI so với ngày chốt tìm kiếm."
        }
      ],
      modelAnswerEn: "A systematic review follows a transparent, pre-specified, and reproducible protocol—documenting databases, search strings, inclusion/exclusion criteria, screening reported using PRISMA, and quality appraisal—to minimize selection bias compared with a narrative review. Meta-analysis is a statistical method that pools results across comparable studies and can be used within a systematic review, such as Sailer and Homner (2020) on gamification. When evaluating systematic reviews like Ngo et al. (2025) on generative AI and equity, readers should still consider publication bias, database or language restrictions, varying study quality, and the rapid pace of technological change."
    }
  ],

  /* ==================== 4. TỰ ĐẶT CÂU HỎI: KHUNG GỢI Ý & NGÂN HÀNG MẪU ==================== */
  questionFrames: [
    { label: "Why…?", template: "Why is/does ...?", tip: "Hỏi lý do/cơ chế sâu phía sau khái niệm" },
    { label: "How is X different from Y?", template: "How is [X] different from [Y]?", tip: "Luyện phân biệt cặp dễ nhầm (interleaving!)" },
    { label: "What if…?", template: "What if ... happens in my Grade 6 study?", tip: "Giả định tình huống bất ngờ khi bảo vệ" },
    { label: "What is the limitation…?", template: "What is the main limitation of ... and how can we address it?", tip: "Tư duy phản biện mức Thạc sĩ" },
    { label: "Example in Grade 6?", template: "How can I illustrate ... with a Grade 6 classroom example?", tip: "Gắn lý thuyết vào lớp học của chính chị" }
  ],

  builtInQuestions: [
    {
      id: "biq-1",
      classNum: 1,
      q: "How is macroethics different from microethics, and what happens if they conflict in fieldwork?",
      a: "Macroethics covers formal institutional approvals and consent forms; microethics covers situational decisions in the field (like secondary gatekeepers or insider role conflict in Nguyen, 2020). Researchers should harmonize both rather than rely solely on paperwork."
    },
    {
      id: "biq-2",
      classNum: 2,
      q: "How is a research problem different from a research gap?",
      a: "A research problem is a real-world difficulty (e.g., Grade 6 students answering in one word). A research gap is what previous studies have not yet sufficiently tested or explained (e.g., Purba & Marsevani 2021 lacked a comparison group)."
    },
    {
      id: "biq-3",
      classNum: 3,
      q: "What are Lincoln & Guba's four trustworthiness criteria for qualitative research?",
      a: "Credibility (member-checking, peer debriefing), Transferability (thick description), Dependability (audit trail), and Confirmability (reflexivity, grounding in raw data)."
    },
    {
      id: "biq-4",
      classNum: 4,
      q: "Why does your Grade 6 study use ANCOVA instead of an independent t-test?",
      a: "Because intact classes are not randomly assigned at the individual level and may differ in initial speaking proficiency; ANCOVA statistically controls for pre-test scores as a covariate."
    },
    {
      id: "biq-5",
      classNum: 4,
      q: "How is random assignment different from random sampling?",
      a: "Random sampling selects participants from a population into the study (protects external validity); random assignment allocates already-recruited participants to experimental vs. control groups (protects internal validity)."
    },
    {
      id: "biq-6",
      classNum: 5,
      q: "What is the limitation of convenience sampling, and what does Cronbach's alpha check?",
      a: "Convenience sampling limits generalizability beyond similar contexts. Cronbach's alpha checks internal consistency of items within a survey subscale (commonly ≥ 0.70)."
    },
    {
      id: "biq-7",
      classNum: 6,
      q: "How is axial coding different from open coding?",
      a: "Open coding attaches initial descriptive labels close to raw text; axial coding groups codes into broader categories and maps relationships (e.g., cause, barrier, response) among them."
    },
    {
      id: "biq-8",
      classNum: 7,
      q: "How is an emic perspective different from an etic perspective in ethnography?",
      a: "Emic captures insiders' own meanings and lived experience; etic applies external theoretical/analytical concepts from the researcher's discipline."
    },
    {
      id: "biq-9",
      classNum: 8,
      q: "What is the main limitation of Discourse Analysis alone vs. Corpus Linguistics alone?",
      a: "Discourse analysis offers contextual depth on small samples but risks cherry-picking; corpus linguistics reveals broad quantitative patterns but can lose rich social context."
    },
    {
      id: "biq-10",
      classNum: 9,
      q: "How is Action Research different from your Grade 6 Quasi-Experiment?",
      a: "Action research uses iterative Plan–Act–Observe–Reflect cycles to adjust practice in one's own class without requiring a comparison group; my quasi-experiment tests a fixed 10-week routine against a comparison class using ANCOVA."
    },
    {
      id: "biq-11",
      classNum: 10,
      q: "How is a Systematic Review different from a Meta-Analysis?",
      a: "A systematic review synthesizes evidence using an explicit, reproducible protocol (qualitative, quantitative, or mixed). Meta-analysis is a statistical method for pooling results across studies; a systematic review may or may not include it."
    },
    {
      id: "biq-12",
      classNum: 9,
      q: "What are the five classic rationales for Mixed Methods research?",
      a: "Triangulation (corroboration), Complementarity (elaboration), Development (Phase 1 informs Phase 2), Initiation (exploring contradictions), and Expansion (widening scope)."
    }
  ],

  /* ==================== 5. DÁN BẢN GHI: ĐOẠN MẪU TEST NHANH (từ nguồn thật) ==================== */
  sampleTranscripts: [
    {
      id: "tr-c1",
      label: "Mẫu Class 1: Macroethics & Microethics",
      text: "Macroethics concerns formal institutional rules, ethical approval, and informed consent. Microethics concerns the situated decisions researchers make in the field when unexpected issues arise, such as secondary gatekeepers or tensions between insider roles. Researchers should harmonize macroethics and microethics while protecting confidentiality and minimizing harm."
    },
    {
      id: "tr-c4",
      label: "Mẫu Class 4: Quasi-Experiment & ANCOVA",
      text: "In classroom research, true random assignment of individual students is often impossible, so researchers use a quasi-experimental design with two intact classes. Both the experimental group and the comparison group take a pre-test and a post-test. To strengthen internal validity and reliability, we check interrater reliability with ICC, use ANCOVA with the pre-test as a covariate, and report effect size alongside p-value."
    },
    {
      id: "tr-c89",
      label: "Mẫu Class 8–9: DA, Corpus & Mixed Methods",
      text: "Fairclough's Critical Discourse Analysis examines text, discursive practice, and social practice; small qualitative samples can create a risk of cherry-picking. Corpus linguistics analyzes frequency, collocation, and concordance lines, yet may lose social context. Meanwhile, mixed methods research grounded in pragmatism requires a clear rationale such as triangulation or complementarity, and meaningful integration. Action research follows a Plan, Act, Observe, and Reflect cycle."
    }
  ],

  /* ==================== 7. LEO ĐỈNH LANGBIANG: CHẶNG, HUY HIỆU & TRẬN TRÙM ==================== */
  climbStations: [
    { id: "st-1", classNum: 1, alt: "1.300m", label: "Class 1", sub: "Nhập môn & Ethics" },
    { id: "st-2", classNum: 2, alt: "1.400m", label: "Class 2", sub: "Paradigms & RQs" },
    { id: "st-3", classNum: 3, alt: "1.500m", label: "Class 3", sub: "Quant & Qual" },
    { id: "st-4", classNum: 4, alt: "1.600m", label: "Class 4", sub: "Experimental ★" },
    { id: "st-5", classNum: 5, alt: "1.700m", label: "Class 5", sub: "Survey & Sampling" },
    { id: "st-6", classNum: 6, alt: "1.800m", label: "Class 6", sub: "Case & GT Coding" },
    { id: "st-7", classNum: 7, alt: "1.900m", label: "Class 7", sub: "Ethnography" },
    { id: "st-8", classNum: 8, alt: "1.980m", label: "Class 8", sub: "DA & Corpus" },
    { id: "st-9", classNum: 9, alt: "2.060m", label: "Class 9", sub: "Mixed & AR (19/12)" },
    { id: "st-10", classNum: 10, alt: "2.120m", label: "Class 10", sub: "Sys Review (20/12)" },
    { id: "st-summit", classNum: 11, alt: "2.167m 🏔️", label: "ĐỈNH LANGBIANG", sub: "Thuyết trình 27/12!" }
  ],

  badges: [
    { id: "b-first", icon: "🥾", title: "Bước chân đầu tiên", desc: "Đạt 30 điểm Tự nhớ đầu tiên trên đường lên Langbiang" },
    { id: "b-combo5", icon: "🔥", title: "Combo rực lửa ×5", desc: "Đạt chuỗi 5 lần tự nhớ/tự nói đúng liên tiếp" },
    { id: "b-hyper", icon: "⚡", title: "Siêu sửa lỗi (Hypercorrection)", desc: "Phát hiện và ôn sửa thành công 1 câu 'chắc chắn mà sai'" },
    { id: "b-cornell", icon: "📓", title: "Bậc thầy sổ Cornell", desc: "Ghi ít nhất 5 dòng trong Sổ ghi chép Cornell" },
    { id: "b-cards", icon: "🃏", title: "Tác giả thẻ nhớ", desc: "Tự tạo ít nhất 3 thẻ nhớ riêng của chị" },
    { id: "b-seminar", icon: "🦉", title: "Cú Seminar tự tin", desc: "Hoàn thành ít nhất 1 phiên Seminar với Thầy Cú" },
    { id: "b-c9", icon: "🎯", title: "Sẵn sàng Class 9", desc: "Hoàn thành ít nhất 4 mẩu của Class 9 (Mixed & AR)" },
    { id: "b-boss", icon: "⚔️", title: "Hạ gục Trận Trùm", desc: "Đạt ≥70% trong vòng Trận Trùm trộn liên bài (Interleaving)" },
    { id: "b-summit", icon: "🏔️", title: "Chạm đỉnh Langbiang", desc: "Đạt ≥500 điểm Tự nhớ hoặc hạ Trận Trùm & xong 50% bài học" }
  ],

  /* Bộ câu hỏi bổ sung chuyên biệt cho Trận Trùm (Interleaving phân biệt các loại dễ nhầm!) */
  bossExtraQuestions: [
    {
      id: "boss-1",
      tag: "Phân biệt Design • C4 vs C9",
      q: "Cô giáo dùng 2 lớp 6 có sẵn, nhà trường chỉ định lớp nào nhận can thiệp, không bốc thăm (1 lớp nhận routine khung câu 10 tuần cố định, 1 lớp warm-up thường), pre/post-test và chạy ANCOVA. Đây là thiết kế nào?",
      options: ["Action Research", "Quasi-experimental design", "True experimental design", "Ethnography"],
      answerIdx: 1,
      explain: "Có 2 lớp nguyên vẹn, không phân ngẫu nhiên vào điều kiện, quy trình cố định 10 tuần và nhóm so sánh → Quasi-experimental (không phải Action Research)."
    },
    {
      id: "boss-2",
      tag: "Phân biệt Design • C6 vs C7",
      q: "Nhà nghiên cứu ở cùng một lớp học song ngữ suốt 9 tháng, viết fieldnotes hàng tuần để hiểu các quy tắc văn hoá ngầm và bản sắc ngôn ngữ của cả nhóm. Thiết kế nào đúng nhất?",
      options: ["Ethnography", "Cross-sectional Survey", "Quasi-experiment", "Meta-analysis"],
      answerIdx: 0,
      explain: "Gắn bó lâu dài (9 tháng) + tập trung vào văn hoá/quy tắc ngầm của nhóm qua fieldnotes → đặc trưng cốt lõi của Ethnography."
    },
    {
      id: "boss-3",
      tag: "Phân biệt Design • C8",
      q: "Nhà nghiên cứu dùng phần mềm AntConc kiểm tra tần suất và dòng KWIC của các từ hedging trong 200 bài báo tiếng Anh của tác giả Việt Nam vs. bản ngữ. Đây là thiết kế nào?",
      options: ["Critical Discourse Analysis thuần tuý", "Corpus-based research", "Grounded Theory", "Action Research"],
      answerIdx: 1,
      explain: "Phân tích tần suất và dòng KWIC trên kho 200 văn bản bằng phần mềm kho ngữ liệu → Corpus-based research (như Nguyen, 2018)."
    },
    {
      id: "boss-4",
      tag: "Phân biệt Design • C9",
      q: "Tác giả khảo sát 715 SV bằng bảng hỏi trước, chạy EFA/PCA ra 4 yếu tố, rồi chọn có chủ đích 11 SV phỏng vấn giải thích kết quả khảo sát. Thiết kế cụ thể là gì?",
      options: ["Exploratory sequential (QUAL → quan)", "Explanatory sequential (QUAN → qual)", "Convergent parallel (QUAN + QUAL)", "Pre-experimental"],
      answerIdx: 1,
      explain: "QUAN trước rồi dùng QUAL để giải thích sâu các con số = Explanatory sequential mixed methods (như Dang, 2026)."
    },
    {
      id: "boss-5",
      tag: "Phân biệt Design • C10",
      q: "Nhóm tác giả dùng giao thức công khai, tìm trên Scopus & WoS, báo cáo sàng lọc bằng sơ đồ PRISMA và tổng hợp bằng chứng về Generative AI & công bằng giáo dục. Đây là gì?",
      options: ["Narrative Literature Review", "Systematic Review", "Case Study", "Latin-square Experiment"],
      answerIdx: 1,
      explain: "Tìm kiếm đa CSDL theo giao thức công khai, sàng lọc theo tiêu chí định trước, báo cáo bằng PRISMA = Systematic Review."
    },
    {
      id: "boss-6",
      tag: "Phân biệt Khái niệm • C1",
      q: "Đã có giấy phép của Hiệu trưởng nhưng giáo viên chủ nhiệm vẫn từ chối cho vào lớp dự giờ. Đây là minh hoạ trực tiếp cho khái niệm nào?",
      options: ["Secondary gatekeeper & giới hạn của Macroethics", "Acquiescence bias", "Delayed post-test", "Semantic prosody"],
      answerIdx: 0,
      explain: "Giấy phép cấp cao (macroethics) chưa tự động mở hết mọi tầng thực địa; cần thương lượng với secondary gatekeepers (microethics)."
    },
    {
      id: "boss-7",
      tag: "Bắt lỗi nói quá • C4",
      q: "Một bài báo viết: 'Kết quả t-test cho thấy p = .18 (> .05), chứng minh hai phương pháp dạy có hiệu quả hoàn toàn giống nhau.' Lỗi sai ở đây là gì?",
      options: ["Không có lỗi gì, p > .05 nghĩa là hai nhóm giống hệt nhau.", "p > .05 chỉ nghĩa là chưa đủ bằng chứng bác bỏ H0 — KHÔNG chứng minh hai nhóm giống nhau.", "Đáng lẽ phải dùng Grounded Theory.", "Thiếu sơ đồ PRISMA."],
      answerIdx: 1,
      explain: "Kinh điển: Absence of evidence ≠ evidence of absence! p > .05 có thể do cỡ mẫu nhỏ thiếu lực thống kê, chứ không chứng minh 'giống nhau'."
    },
    {
      id: "boss-8",
      tag: "Phân biệt Coding & Theory • C6 vs C8",
      q: "Đâu là điểm phân biệt ĐÚNG giữa Grounded Theory và Critical Discourse Analysis?",
      options: ["Grounded Theory xây lý thuyết quy nạp qua constant comparison; CDA soi mối quan hệ giữa văn bản, diễn ngôn và quyền lực xã hội.", "Grounded Theory chỉ dùng bảng hỏi; CDA chỉ dùng máy tính đếm từ.", "Hai phương pháp giống hệt nhau.", "Cả hai đều bắt buộc dùng ANCOVA."],
      answerIdx: 0,
      explain: "GT hướng tới dựng lý thuyết quy nạp từ dữ liệu (open→axial→selective coding); CDA của Fairclough tập trung vào Text – Discursive practice – Social practice (quyền lực/ý thức hệ)."
    }
  ]
};
