/* RMAL Cú Đà Lạt v3 — Thực chiến Trên Lớp Song Ngữ B2, Kho Lưu Trữ 10 Buổi & Đồng Bộ ĐT ↔ Laptop */
(function () {
  "use strict";

  const CLASS_MODE_KEY = "rmal_v3_classmode";
  window.RMAL_CLASS_MODE = localStorage.getItem(CLASS_MODE_KEY) === "1";

  /* ============================================================================
     1. NGÂN HÀNG SONG NGỮ B2 CHO TOÀN BỘ 49 MẨU (CLASS 1 → CLASS 10)
        Mỗi mẩu đều có:
        - askEn / askVi: Câu thầy Minh hỏi trên lớp
        - answerEn / answerVi: Câu chị Hồng trả lời thẳng bằng tiếng Anh B2 tự nhiên
        - exampleEn / exampleVi: Ví dụ Lớp 6 / Đề tài của chị bằng TIẾNG ANH B2
     ============================================================================ */
  const V3_MODULE_BANK = {
    "c1-m1": {
      askEn: "What is empirical research, and how are our five RMAL assessments connected?",
      askVi: "Nghiên cứu thực nghiệm (empirical research) là gì và 5 đầu điểm môn RMAL nối với nhau ra sao?",
      answerEn: "Empirical research answers a focused question by systematically collecting and analyzing real data rather than relying on personal opinion. In this course, our article discussion, 22-source annotated bibliography, 250-word abstract, 15-minute presentation, and final 8-page proposal all build toward one coherent research plan.",
      answerVi: "Nghiên cứu thực nghiệm trả lời một câu hỏi trọng tâm bằng cách thu thập và phân tích dữ liệu thực có hệ thống thay vì dựa vào ý kiến cá nhân. Trong môn này, bài dẫn thảo luận, danh mục chú giải 22 nguồn, tóm tắt 250 từ, bài thuyết trình 15 phút và đề cương 8 trang cuối kỳ đều hướng về một kế hoạch nghiên cứu thống nhất.",
      exampleEn: "In my Grade 6 project, instead of guessing whether sentence frames help, I collect recorded speaking scores from two classes before and after a 10-week routine.",
      exampleVi: "Trong đề tài lớp 6 của em, thay vì đoán xem khung câu có giúp ích không, em thu điểm bài nói ghi âm từ hai lớp trước và sau 10 tuần thực hiện."
    },
    "c1-m2": {
      askEn: "How do macroethics and microethics differ, and why do we need both?",
      askVi: "Macroethics và microethics khác nhau thế nào, và vì sao ta cần cả hai?",
      answerEn: "Macroethics covers formal institutional rules, consent forms, and official permissions. Microethics refers to everyday, context-sensitive ethical decisions we make during real fieldwork. Formal rules alone can be too rigid for unexpected classroom situations, so researchers need to balance both.",
      answerVi: "Macroethics gồm các quy định chính thức của tổ chức, phiếu đồng ý và giấy phép. Microethics là các quyết định đạo đức linh hoạt theo tình huống hằng ngày ngoài thực địa. Quy tắc cứng một mình không dự đoán hết tình huống lớp học, nên cần hài hoà cả hai.",
      exampleEn: "In my Grade 6 study, getting written consent from parents is macroethics, while calmly stopping a recording if an 11-year-old student feels nervous is microethics.",
      exampleVi: "Trong nghiên cứu lớp 6 của em, xin chữ ký phụ huynh là macroethics, còn nhẹ nhàng dừng ghi âm nếu một em 11 tuổi thấy căng thẳng là microethics."
    },
    "c1-m3": {
      askEn: "In Nguyen (2020), what are secondary gatekeepers and insider role tensions?",
      askVi: "Trong bài Nguyen (2020), 'secondary gatekeepers' và xung đột vai trò người trong cuộc là gì?",
      answerEn: "Even after top school leaders grant formal permission, secondary gatekeepers such as department heads or classroom teachers can still hesitate or question access. Also, an insider researcher must carefully separate their role as a researcher from being a colleague, friend, or teacher.",
      answerVi: "Ngay cả khi lãnh đạo cao nhất đã cho phép, những người gác cổng cấp hai như tổ trưởng hay giáo viên đứng lớp vẫn có thể dè dặt. Ngoài ra, người nghiên cứu trong cuộc phải tách bạch khéo léo vai trò nhà nghiên cứu với vai trò đồng nghiệp, bạn bè hay giáo viên.",
      exampleEn: "At my secondary school, after the principal approves my pilot test, I still respectfully ask my colleague's permission before inviting 10 Grade 6 students from her class.",
      exampleVi: "Ở trường THCS của em, sau khi Hiệu trưởng duyệt phần chấm thử, em vẫn xin phép đồng nghiệp đàng hoàng trước khi mời 10 học sinh lớp 6 của cô ấy tham gia."
    },
    "c1-m4": {
      askEn: "Because Grade 6 students are minors, what ethical safeguards do you include?",
      askVi: "Vì học sinh lớp 6 là trẻ vị thành niên, chị đặt những lớp bảo vệ đạo đức nào?",
      answerEn: "I obtain permission from the school principal, written informed consent in Vietnamese from parents, and voluntary assent from the students themselves. Participation will not affect school grades, audio files are coded as S01 on a password-protected laptop, and the comparison class receives the frame routine after the post-test.",
      answerVi: "Em xin phép Hiệu trưởng, phiếu đồng ý tiếng Việt của phụ huynh và sự đồng thuận tự nguyện của chính học sinh. Kết quả không tính vào điểm trường, file ghi âm gắn mã S01 trên máy cài mật khẩu, và lớp đối chứng được dạy bù khung câu sau hậu kiểm.",
      exampleEn: "Before recording a 10-question speaking test, I tell each Grade 6 student in simple Vietnamese that this is not a school exam and they can skip any question.",
      exampleVi: "Trước khi ghi âm bài nói 10 câu, em dặn từng học sinh lớp 6 bằng tiếng Việt dễ hiểu rằng đây không phải bài thi tính điểm ở trường và em có quyền bỏ qua câu hỏi."
    },
    "c2-m1": {
      askEn: "What does the principle 'method fits the research question' mean?",
      askVi: "Nguyên tắc 'phương pháp phải khớp với câu hỏi nghiên cứu' nghĩa là gì?",
      answerEn: "No research method is universally better than another. The research question comes first and determines the design, instruments, and analysis. If we ask about causal impact or score gains, we choose a quantitative design; if we ask about lived meanings, we choose a qualitative design.",
      answerVi: "Không có phương pháp nào tốt hơn tuyệt đối. Câu hỏi nghiên cứu đi trước và quyết định thiết kế, công cụ đo cùng cách phân tích. Nếu hỏi về tác động hay mức tăng điểm thì chọn định lượng; nếu hỏi về trải nghiệm sâu thì chọn định tính.",
      exampleEn: "Because my question asks about the effect of a 10-minute routine on complete-sentence scores, a quasi-experimental pre-test and post-test design fits directly.",
      exampleVi: "Vì câu hỏi của em hỏi về tác động của thói quen 10 phút lên điểm nói câu hoàn chỉnh, thiết kế bán thực nghiệm tiền kiểm – hậu kiểm khớp trực tiếp."
    },
    "c2-m2": {
      askEn: "Why do you position your study in postpositivism rather than positivism?",
      askVi: "Vì sao chị đặt đề tài trong hệ hình hậu thực chứng (postpositivism) thay vì thực chứng?",
      answerEn: "Positivism assumes we can measure reality with complete objectivity, whereas postpositivism accepts that classroom measurement is never error-free. Therefore, we use comparison groups, double rating, and statistical controls to reduce bias, and we report limitations transparently.",
      answerVi: "Chủ nghĩa thực chứng giả định đo lường khách quan tuyệt đối, trong khi hậu thực chứng thừa nhận đo lường trong lớp học luôn có sai số. Vì vậy ta dùng lớp đối chứng, hai người chấm và kiểm soát thống kê để giảm thiên lệch, đồng thời báo cáo trung thực hạn chế.",
      exampleEn: "In my Grade 6 study, I code 180 audio files and invite a colleague blind to class condition to score independently, while honestly noting I may recognize some student voices.",
      exampleVi: "Trong bài lớp 6, em mã hoá 180 file ghi âm và mời đồng nghiệp chấm mù lớp độc lập, đồng thời nêu trung thực rằng em có thể nhận ra giọng một vài học sinh."
    },
    "c2-m3": {
      askEn: "What is the difference between a research problem and a research gap?",
      askVi: "Vấn đề nghiên cứu (research problem) khác khoảng trống nghiên cứu (research gap) ở đâu?",
      answerEn: "A research problem is a real-world difficulty happening in classrooms or society that needs attention. A research gap is what published studies have not yet tested, explained, or measured well enough in the literature.",
      answerVi: "Research problem là khó khăn thực tế đang diễn ra trong lớp học hoặc ngoài đời cần tháo gỡ. Research gap là phần mà các nghiên cứu đã công bố chưa kiểm định, giải thích hoặc đo lường đầy đủ.",
      exampleEn: "My classroom problem is that Grade 6 students often reply with one word like 'Football.', while my literature gap is that prior scaffolding studies rarely test a brief routine on complete-sentence answers in Vietnamese public Grade 6 classes.",
      exampleVi: "Vấn đề lớp học của em là học sinh lớp 6 hay đáp cộc lốc 1 từ như 'Football.', còn khoảng trống tài liệu là các bài trước hiếm khi kiểm định một quy trình ngắn đầu giờ lên kỹ năng trả lời tròn câu ở lớp 6 công lập Việt Nam."
    },
    "c2-m4": {
      askEn: "What makes a quantitative research question clear and testable?",
      askVi: "Điều gì làm nên một câu hỏi nghiên cứu định lượng rõ ràng và kiểm định được?",
      answerEn: "A strong quantitative research question names the independent variable, the dependent variable, the target participants, and the context clearly without vague terms. Every key concept must be operationalized so we know exactly how it is measured.",
      answerVi: "Một câu hỏi định lượng mạnh nêu rõ biến độc lập, biến phụ thuộc, nhóm người học và bối cảnh, tránh từ mơ hồ. Mọi khái niệm chính đều phải nói rõ cách đo lường cụ thể.",
      exampleEn: "Dr. Minh confirmed my single RQ is clear because it specifies the 10-minute sentence-frame routine over 10 weeks, Grade 6 students, and complete-sentence oral answers scored 0 to 30.",
      exampleVi: "Thầy Minh đã duyệt 1 RQ của em vì nó chỉ rõ quy trình khung câu 10 phút trong 10 tuần, học sinh lớp 6 và câu trả lời nói hoàn chỉnh chấm từ 0 đến 30 điểm."
    },
    "c3-m1": {
      askEn: "How do quantitative and qualitative approaches differ in reasoning and purpose?",
      askVi: "Định lượng và định tính khác nhau thế nào về lối suy luận và mục đích?",
      answerEn: "Quantitative research usually works deductively from theory to test relationships among variables using numbers and statistical tests. Qualitative research usually works inductively from rich words and observations to understand meanings and processes in depth.",
      answerVi: "Nghiên cứu định lượng thường đi diễn dịch từ lý thuyết xuống để kiểm định mối quan hệ giữa các biến bằng con số và phép kiểm thống kê. Nghiên cứu định tính thường đi quy nạp từ lời nói và quan sát sâu để hiểu ý nghĩa và quá trình.",
      exampleEn: "Testing whether Grade 6 speaking scores rise after 30 routine sessions is deductive and quantitative, whereas interviewing six shy students about why they hesitate to speak would be qualitative.",
      exampleVi: "Kiểm định điểm nói lớp 6 có tăng sau 30 buổi khung câu không là diễn dịch định lượng, còn phỏng vấn 6 em rụt rè xem vì sao các em ngại mở lời là định tính."
    },
    "c3-m2": {
      askEn: "What design did Dang (2026) use to study foreign language reading anxiety?",
      askVi: "Bài Dang (2026) dùng thiết kế gì để nghiên cứu lo âu đọc hiểu ngoại ngữ?",
      answerEn: "Dang (2026) used an explanatory sequential mixed-methods design. First, survey data from 715 Vietnamese university students identified overall anxiety patterns, and then follow-up interviews with 11 students explained the reasons behind those numbers.",
      answerVi: "Dang (2026) dùng thiết kế hỗn hợp tuần tự giải thích. Đầu tiên khảo sát 715 sinh viên đại học Việt Nam để thấy xu hướng lo âu chung, sau đó phỏng vấn 11 sinh viên để giải thích nguyên nhân đằng sau các con số.",
      exampleEn: "If I extend my Grade 6 speaking study in a future thesis, I could follow Dang's sequence by running the 0-to-30 test first and interviewing selected students afterward.",
      exampleVi: "Nếu mở rộng đề tài nói lớp 6 thành luận văn sau này, em có thể theo trình tự của Dang: chạy bài kiểm tra 0–30 trước rồi phỏng vấn một số học sinh sau."
    },
    "c3-m3": {
      askEn: "What are Lincoln and Guba's four criteria for qualitative trustworthiness?",
      askVi: "Bốn tiêu chí độ đáng tin (trustworthiness) trong định tính của Lincoln & Guba là gì?",
      answerEn: "The four criteria are credibility, transferability, dependability, and confirmability. Researchers build them through triangulation, member checking, thick description of the context, and keeping a clear audit trail.",
      answerVi: "Bốn tiêu chí gồm độ tin cậy chân thực (credibility), khả năng chuyển giao (transferability), tính ổn định quy trình (dependability) và tính xác nhận khách quan (confirmability), được xây qua đối chiếu đa nguồn, kiểm chứng lại với người tham gia, mô tả dày và lưu nhật ký kiểm toán.",
      exampleEn: "Even in my quantitative Grade 6 study, describing the school setting, class size of 45 students, and Global Success 6 textbook clearly helps other secondary teachers judge applicability.",
      exampleVi: "Ngay cả trong bài định lượng lớp 6 của em, mô tả rõ bối cảnh trường công, sĩ số 45 em và sách Global Success 6 cũng giúp giáo viên THCS khác đánh giá khả năng áp dụng."
    },
    "c3-m4": {
      askEn: "What five core parts belong in a 250-word research proposal abstract?",
      askVi: "Năm phần cốt lõi nào phải có trong bản Abstract đề cương tối đa 250 từ?",
      answerEn: "According to Rubric 3, a complete abstract concisely states the background problem, the literature gap and theoretical framing, the research design and method, cautiously hedged expected results, and practical implications.",
      answerVi: "Theo Rubric 3, một bản tóm tắt hoàn chỉnh nêu gọn vấn đề bối cảnh, khoảng trống tài liệu và khung lý thuyết, thiết kế và phương pháp, kết quả dự kiến rào đón thận trọng, cùng ý nghĩa thực tiễn.",
      exampleEn: "My finalized abstract is 225 words, covering Grade 6 one-word replies, the AS-unit 0–3 rubric across two intact classes, ANCOVA in JASP, and cautious expected gains.",
      exampleVi: "Bản Abstract hoàn chỉnh của em dài 225 từ, bao quát việc học sinh lớp 6 đáp 1 từ, thang 0–3 neo AS-unit trên hai lớp nguyên vẹn, ANCOVA trên JASP và kết quả dự kiến thận trọng."
    },
    "c4-m1": {
      askEn: "How do you operationalize your independent and dependent variables?",
      askVi: "Chị thao tác hoá (operationalize) biến độc lập và biến phụ thuộc của mình như thế nào?",
      answerEn: "Operationalization turns an abstract concept into concrete, measurable procedures. My independent variable has two classroom conditions over 10 weeks, and my dependent variable is operationalized as a 0-to-30 score across 10 oral questions rated 0 to 3.",
      answerVi: "Thao tác hoá biến một khái niệm trừu tượng thành quy trình cụ thể, đo lường được. Biến độc lập của em có 2 điều kiện dạy học trong 10 tuần, còn biến phụ thuộc được đo bằng tổng điểm 0–30 qua 10 câu hỏi nói chấm từ 0 đến 3.",
      exampleEn: "Using the AS-unit from Foster et al. (2000), score 1 is a phrase without subject-verb structure like 'Play football.', score 2 is a full clause with errors like 'I plays football.', and score 3 is an accurate full sentence.",
      exampleVi: "Dựa vào AS-unit của Foster et al. (2000), 1 điểm là cụm từ thiếu Chủ–Vị như 'Play football.', 2 điểm là mệnh đề đủ Chủ–Vị còn lỗi như 'I plays football.', và 3 điểm là câu hoàn chỉnh đúng ngữ pháp."
    },
    "c4-m2": {
      askEn: "Why is your study a quasi-experiment with a comparison group rather than a true experiment?",
      askVi: "Vì sao bài của chị là bán thực nghiệm có nhóm đối chứng so sánh chứ không phải thực nghiệm thật?",
      answerEn: "A true experiment requires randomly assigning individual participants to conditions. Because public schools keep intact classes fixed for the whole school year, I keep two intact classes and draw lots at the class level, making it a quasi-experiment with a comparison class.",
      answerVi: "Thực nghiệm thật đòi hỏi phân bổ ngẫu nhiên từng cá nhân vào các nhóm. Vì trường công giữ nguyên biên chế lớp suốt năm học, em giữ 2 lớp nguyên vẹn và bốc thăm ở cấp lớp, nên gọi là bán thực nghiệm có lớp so sánh.",
      exampleEn: "In my school, Grade 6/1 and Grade 6/2 each keep their 45 students; the comparison class still receives a 10-minute textbook warm-up on the same topic instead of zero instruction.",
      exampleVi: "Ở trường em, lớp 6/1 và 6/2 giữ nguyên 45 học sinh mỗi lớp; lớp đối chứng vẫn khởi động SGK 10 phút cùng chủ đề chứ không bị bỏ trống việc học."
    },
    "c4-m3": {
      askEn: "Why did you choose a pre-test/post-test comparison-group design over a single-group design?",
      askVi: "Vì sao chị chọn thiết kế tiền kiểm – hậu kiểm có nhóm so sánh thay vì thiết kế 1 nhóm duy nhất?",
      answerEn: "In a single-group pre-test/post-test design, we cannot tell whether score gains come from our routine or from natural maturation and regular textbook lessons over 10 weeks. Adding a comparison class lets us separate the routine's effect much better.",
      answerVi: "Ở thiết kế 1 nhóm tiền kiểm – hậu kiểm, ta không biết điểm tăng là nhờ quy trình mới hay nhờ sự trưởng thành tự nhiên và các tiết học SGK bình thường suốt 10 tuần. Có thêm lớp so sánh giúp tách hiệu ứng can thiệp rõ hơn nhiều.",
      exampleEn: "For instance, Purba and Zaki (2021) taught 25 Grade 7 students without a control group, so my Grade 6 design addresses that gap by comparing two parallel classes.",
      exampleVi: "Ví dụ, Purba & Zaki (2021) dạy 25 học sinh lớp 7 mà không có nhóm đối chứng, nên thiết kế lớp 6 của em lấp khoảng trống đó bằng cách so sánh hai lớp song song."
    },
    "c4-m4": {
      askEn: "Why do you use ANCOVA and report effect size, and why doesn't p > .05 prove equality?",
      askVi: "Vì sao chị dùng ANCOVA kèm cỡ hiệu ứng, và vì sao p > .05 trên pre-test không chứng minh hai lớp bằng nhau?",
      answerEn: "A non-significant pre-test p-value above .05 only means we lack strong evidence of a difference, not that two intact classes are identical. ANCOVA adjusts post-test scores for baseline pre-test differences, while partial eta-squared shows practical magnitude beyond p-values.",
      answerVi: "Giá trị p > .05 ở tiền kiểm chỉ có nghĩa là chưa đủ bằng chứng về sự khác biệt, chứ không chứng minh hai lớp nguyên vẹn giống hệt nhau. ANCOVA điều chỉnh điểm hậu kiểm theo điểm đầu vào, còn partial eta-squared cho biết độ lớn thực tế của tác động.",
      exampleEn: "Even with ANCOVA in JASP, because I have only one Grade 6 class per condition, I state clearly that class-level factors remain partially confounded with the treatment.",
      exampleVi: "Kể cả khi chạy ANCOVA trên JASP, vì mỗi điều kiện chỉ có 1 lớp 6 nên em vẫn nêu rõ rằng yếu tố đặc thù của lớp không thể tách rời hoàn toàn khỏi can thiệp."
    },
    "c4-m5": {
      askEn: "What methodological lesson from Nguyen (2026) applies to your speaking proposal?",
      askVi: "Bài học phương pháp nào từ bài Nguyen (2026) áp dụng được vào đề cương dạy nói của chị?",
      answerEn: "Nguyen (2026) shows the importance of aligning the instructional framework directly with an analytic scoring rubric, checking inter-rater reliability, and interpreting intact-class findings with careful hedging.",
      answerVi: "Bài Nguyen (2026) cho thấy tầm quan trọng của việc khớp chặt khung dạy học với thang chấm phân tích, kiểm tra độ tin cậy giữa hai người chấm và diễn giải kết quả lớp nguyên vẹn bằng ngôn ngữ thận trọng.",
      exampleEn: "Following that standard, I align my sentence-frame routine with a 0–3 AS-unit rubric, check two-rater ICC following Koo and Li (2016), and average both raters' scores for ANCOVA.",
      exampleVi: "Theo chuẩn đó, em khớp quy trình khung câu với thang 0–3 neo AS-unit, kiểm ICC hai người chấm theo Koo & Li (2016) và lấy trung bình điểm hai người đưa vào ANCOVA."
    },
    "c5-m1": {
      askEn: "What common wording pitfalls must we avoid when writing questionnaire items?",
      askVi: "Khi viết câu hỏi khảo sát, ta cần tránh những lỗi diễn đạt phổ biến nào?",
      answerEn: "We must avoid double-barreled items that ask two things at once, leading questions that push respondents toward one answer, vague quantifiers, and overly complex academic jargon.",
      answerVi: "Cần tránh câu hỏi gộp 2 ý một lúc (double-barreled), câu hỏi định hướng ép câu trả lời (leading), từ chỉ tần suất mơ hồ và thuật ngữ quá khó hiểu.",
      exampleEn: "If I ask Grade 6 students 'Are sentence frames fun and helpful for grammar?', that is double-barreled because a child might find them helpful without finding them fun.",
      exampleVi: "Nếu hỏi học sinh lớp 6 'Khung câu có vui và giúp giỏi ngữ pháp không?' thì đó là lỗi gộp 2 ý, vì học sinh có thể thấy hữu ích nhưng không thấy vui."
    },
    "c5-m2": {
      askEn: "What is the difference between probability and non-probability sampling?",
      askVi: "Lấy mẫu xác suất (probability) và phi xác suất (non-probability) khác nhau thế nào?",
      answerEn: "In probability sampling, every member of the target population has a known, non-zero chance of selection, supporting statistical generalization. In non-probability sampling, such as convenience or purposive sampling, participants are chosen based on accessibility or specific traits.",
      answerVi: "Ở lấy mẫu xác suất, mọi cá nhân trong quần thể đều có xác suất được chọn xác định khác 0, hỗ trợ khái quát thống kê. Ở lấy mẫu phi xác suất như thuận tiện hay có chủ đích, người tham gia được chọn theo khả năng tiếp cận hoặc tiêu chí riêng.",
      exampleEn: "My study uses convenience sampling of two Grade 6 classes that I teach (~90 students), so I limit my claims to comparable Vietnamese public lower-secondary classrooms.",
      exampleVi: "Bài của em dùng mẫu thuận tiện gồm 2 lớp 6 em trực tiếp dạy (~90 học sinh), nên em giới hạn nhận định ở các lớp THCS công lập Việt Nam có bối cảnh tương đương."
    },
    "c5-m3": {
      askEn: "Why is pilot testing essential before main data collection?",
      askVi: "Vì sao bước thử nghiệm nhỏ (pilot testing) lại thiết yếu trước khi thu dữ liệu chính thức?",
      answerEn: "Piloting with a small group similar to the target sample reveals confusing wording, timing problems, and scoring ambiguities before the real study begins, protecting both validity and reliability.",
      answerVi: "Thử nghiệm nhỏ trên một nhóm tương tự mẫu thật giúp phát hiện sớm câu hỏi khó hiểu, lệch thời gian và chỗ chấm điểm còn lấn cấn trước khi thu dữ liệu chính thức, bảo vệ cả độ giá trị lẫn độ tin cậy.",
      exampleEn: "In Weeks 1–2, I pilot Form A, Form B, the frame cards, and the 0–3 rubric with about 10 Grade 6 students from a colleague's class to settle tricky answers like 'Yes, I do.'.",
      exampleVi: "Ở Tuần 1–2, em thử nghiệm đề A, đề B, thẻ khung câu và thang 0–3 với khoảng 10 học sinh lớp 6 lớp đồng nghiệp để chốt cách chấm các câu ranh giới như 'Yes, I do.'."
    },
    "c5-m4": {
      askEn: "How does a thematic literature review differ from listing studies one by one?",
      askVi: "Viết tổng quan tài liệu theo chủ đề khác gì với liệt kê từng bài rời rạc?",
      answerEn: "Listing studies one paragraph at a time reads like an unintegrated summary. A thematic literature review groups studies by core concepts, compares their methods and findings critically, and leads readers straight to the research gap.",
      answerVi: "Liệt kê mỗi đoạn một bài đọc giống bản tóm tắt rời rạc. Tổng quan theo chủ đề gom các nghiên cứu theo khái niệm cốt lõi, đối chiếu phương pháp và kết quả có phản biện, rồi dẫn thẳng tới khoảng trống nghiên cứu.",
      exampleEn: "In Group I's 22-source synthesis and my proposal, we group studies by scaffolding effects, learner levels, and speaking measures to show why Grade 6 complete-sentence answers remain untested.",
      exampleVi: "Trong bản tổng hợp 22 nguồn của Group I và đề cương của em, nhóm gom theo hiệu quả scaffolding, cấp học và cách đo kỹ năng nói để chỉ ra vì sao câu trả lời đủ câu ở lớp 6 vẫn chưa được kiểm định."
    },
    "c6-m1": {
      askEn: "What defines a case study beyond simply having a small sample size?",
      askVi: "Điều gì định nghĩa một Case Study chứ không phải chỉ là cỡ mẫu nhỏ?",
      answerEn: "A case study is defined by investigating a clearly bounded system—such as one learner, one class, or one school program—in depth within its natural context using multiple converging data sources.",
      answerVi: "Case Study được định nghĩa bởi việc khảo sát sâu một hệ thống có ranh giới rõ ràng—như 1 người học, 1 lớp hay 1 chương trình—ngay trong bối cảnh tự nhiên bằng nhiều nguồn dữ liệu hội tụ.",
      exampleEn: "If I tracked one silent Grade 6 student across a whole semester through classroom observations, interviews, and speaking recordings, that would be an instrumental case study.",
      exampleVi: "Nếu em theo dõi sâu 1 học sinh lớp 6 rất ít nói suốt cả học kỳ qua dự giờ, phỏng vấn và băng ghi âm, đó sẽ là một nghiên cứu trường hợp công cụ (instrumental case study)."
    },
    "c6-m2": {
      askEn: "How does Grounded Theory differ from general thematic analysis?",
      askVi: "Grounded Theory khác gì so với phân tích chủ đề (thematic analysis) thông thường?",
      answerEn: "While thematic analysis can stop at describing patterns, Grounded Theory aims to build an explanatory theory of a social process inductively through simultaneous data collection, open-axial-selective coding, constant comparison, memoing, and theoretical sampling.",
      answerVi: "Trong khi phân tích chủ đề có thể dừng ở mô tả, Grounded Theory hướng tới xây dựng một lý thuyết giải thích quá trình xã hội theo hướng quy nạp qua thu thập–phân tích song song, 3 tầng mã hoá, so sánh liên tục và lấy mẫu lý thuyết.",
      exampleEn: "To build a process model of how rural Grade 6 teachers adapt speaking tasks in 45-student classrooms without an existing framework, Grounded Theory would fit well.",
      exampleVi: "Nếu muốn xây mô hình giải thích quá trình giáo viên lớp 6 vùng nông thôn xoay xở dạy nói trong lớp 45 em khi chưa có khung lý thuyết sẵn, Grounded Theory rất phù hợp."
    },
    "c6-m3": {
      askEn: "In our Class 6 coding practice, how do we move from open codes to axial coding ethically?",
      askVi: "Trong bài thực hành coding Class 6, ta đi từ mã mở sang mã trục đúng đạo đức như thế nào?",
      answerEn: "First we group overlapping open codes into a clean codebook with clear definitions. Next, axial coding maps how categories connect—like political sensitivity reinforcing missing data—and if interviewees speak off the record, we code the behavior without quoting confidential names.",
      answerVi: "Đầu tiên ta gom các mã mở trùng nhau thành bảng mã gọn có định nghĩa rõ. Tiếp theo, mã hoá trục vẽ mối liên hệ giữa các nhóm, và nếu người trả lời nói 'off the record' thì chỉ mã hoá hành vi chứ tuyệt đối không trích tên riêng bảo mật.",
      exampleEn: "Similarly, when reporting Grade 6 pilot notes or school context, I describe classroom challenges while keeping the school name and individual students strictly confidential.",
      exampleVi: "Tương tự, khi báo cáo ghi chú chấm thử lớp 6 hay bối cảnh trường, em mô tả khó khăn lớp học nhưng giữ kín hoàn toàn tên trường và từng học sinh."
    },
    "c6-m4": {
      askEn: "Why do qualitative teams check intercoder agreement?",
      askVi: "Vì sao nhóm nghiên cứu định tính cần kiểm tra sự đồng thuận giữa người mã hoá (intercoder agreement)?",
      answerEn: "Comparing codes placed independently by two or more researchers highlights vague category boundaries. Discussing disagreements helps refine the codebook definitions and makes the qualitative analysis much more dependable.",
      answerVi: "Đối chiếu mã do hai hay nhiều người gán độc lập giúp lộ ra các ranh giới khái niệm còn mờ. Thảo luận chỗ lệch giúp làm sắc bảng mã và tăng độ đáng tin của phân tích định tính.",
      exampleEn: "In my quantitative Grade 6 test, the same calibration logic applies: my colleague and I practice scoring pilot recordings together before independent rating to reach an ICC of at least .75.",
      exampleVi: "Trong bài thi định lượng lớp 6 của em cũng áp dụng đúng logic hiệu chỉnh này: em và đồng nghiệp chấm thử trên băng pilot để thống nhất tiêu chí trước khi chấm độc lập nhằm đạt ICC ≥ .75."
    },
    "c7-m1": {
      askEn: "What makes ethnography different from a quick classroom observation?",
      askVi: "Điều gì làm Ethnography khác với việc chỉ vào dự giờ lớp học vài buổi?",
      answerEn: "Ethnography requires prolonged engagement in a natural setting to understand the shared cultural norms, unwritten rules, beliefs, and everyday language practices of a culture-sharing group.",
      answerVi: "Ethnography đòi hỏi sự gắn bó lâu dài trong bối cảnh tự nhiên để thấu hiểu chuẩn mực văn hoá chung, quy tắc ngầm, niềm tin và thực hành ngôn ngữ đời thường của một nhóm chia sẻ văn hoá.",
      exampleEn: "Observing two English lessons is not ethnography, whereas spending a full school year immersed in a highland Grade 6 class to understand peer-teasing norms during English speaking would be ethnographic.",
      exampleVi: "Dự 2 tiết tiếng Anh chưa phải dân tộc học, còn gắn bó suốt cả năm học ở một lớp 6 vùng cao để hiểu văn hoá trêu chọc bạn khi phát âm sai mới là nghiên cứu dân tộc học."
    },
    "c7-m2": {
      askEn: "What should strong ethnographic fieldnotes separate?",
      askVi: "Ghi chép thực địa (fieldnotes) chuẩn trong dân tộc học cần tách rõ hai phần nào?",
      answerEn: "Good fieldnotes separate concrete descriptive notes—what people actually say and do—from reflective notes, where the researcher records personal reactions, emerging questions, and possible biases.",
      answerVi: "Ghi chép thực địa tốt tách rõ phần mô tả cụ thể—người ta thực sự nói và làm gì—khỏi phần ghi chú phản tư, nơi nhà nghiên cứu ghi cảm nhận cá nhân, câu hỏi nảy sinh và thiên lệch có thể có.",
      exampleEn: "In my Grade 6 teaching log, I also record concrete facts like exact 10-minute timing and attendance separately from my personal reflections on lesson flow.",
      exampleVi: "Trong nhật ký dạy học lớp 6 của em, em cũng ghi riêng dữ kiện thực tế như đúng 10 phút đầu giờ và sĩ số, tách khỏi cảm nhận cá nhân của em về tiết học."
    },
    "c7-m3": {
      askEn: "How do emic and etic perspectives and thick description work together?",
      askVi: "Góc nhìn emic, etic và mô tả dày (thick description) phối hợp với nhau ra sao?",
      answerEn: "An emic perspective captures how insiders themselves understand their actions, while an etic perspective connects those actions to external scholarly concepts. Thick description goes beyond surface behavior to unpack the cultural meaning behind an action.",
      answerVi: "Góc nhìn emic nắm bắt cách người trong cuộc tự hiểu hành động của họ, còn góc nhìn etic nối hành động đó với khung khái niệm học thuật bên ngoài. Mô tả dày đi sâu giải mã tầng nghĩa văn hoá đằng sau hành vi bề mặt.",
      exampleEn: "When a Grade 6 student smiles silently instead of answering, thick description explores whether that silence means shyness, saving face in front of peers, or lack of sentence structure.",
      exampleVi: "Khi một học sinh lớp 6 cười im lặng không đáp, mô tả dày tìm hiểu xem sự im lặng đó là ngại ngùng, giữ thể diện trước bạn bè hay thiếu cấu trúc câu để mở lời."
    },
    "c7-m4": {
      askEn: "What are researcher positionality and reflexivity?",
      askVi: "Positionality (vị thế) và reflexivity (tính phản tư) của nhà nghiên cứu là gì?",
      answerEn: "Positionality is who the researcher is in relation to participants, such as being their teacher or an outsider. Reflexivity is the ongoing habit of examining how that position and power might shape participant behavior and data interpretation.",
      answerVi: "Positionality là vị thế của nhà nghiên cứu so với người tham gia, như vừa là giáo viên vừa là người nghiên cứu. Reflexivity là thói quen liên tục tự soi chiếu xem vị thế và quyền lực đó ảnh hưởng thế nào tới dữ liệu và cách diễn giải.",
      exampleEn: "As the regular English teacher of both Grade 6 classes, I practice reflexivity by ensuring test scores do not count toward school grades and bringing in an independent colleague rater.",
      exampleVi: "Là giáo viên trực tiếp dạy cả 2 lớp 6, em thực hành phản tư bằng cách tách điểm bài test khỏi điểm trường và mời thêm đồng nghiệp chấm độc lập."
    },
    "c7-m5": {
      askEn: "What is collaborative autoethnography, as shown in Dang-Tran et al. (2026)?",
      askVi: "Dân tộc học tự thuật hợp tác (collaborative autoethnography) trong bài Dang-Tran et al. (2026) là gì?",
      answerEn: "Autoethnography systematically analyzes the researcher's own lived experience to illuminate wider cultural and professional issues. In collaborative autoethnography, two or more educators question and challenge each other's narratives to deepen rigor and avoid self-indulgence.",
      answerVi: "Autoethnography phân tích có hệ thống trải nghiệm sống của chính nhà nghiên cứu để soi sáng vấn đề văn hoá và nghề nghiệp rộng hơn. Khi làm hợp tác, nhiều nhà giáo dục cùng đối thoại phản biện tự truyện của nhau để tăng chiều sâu và giảm chủ quan.",
      exampleEn: "Three secondary EFL teachers co-analyzing their reflective journals over a year of curriculum reform would be a collaborative autoethnography.",
      exampleVi: "Ba giáo viên tiếng Anh THCS cùng phân tích nhật ký phản tư suốt một năm đổi mới sách giáo khoa chính là một nghiên cứu autoethnography hợp tác."
    },
    "c7-m6": {
      askEn: "What makes a proposal's management plan realistic and convincing?",
      askVi: "Điều gì làm cho Kế hoạch triển khai (Management Plan) trong đề cương khả thi và thuyết phục?",
      answerEn: "A credible management plan aligns specific weekly tasks, clear deliverables, personnel roles, school holidays, and a realistic budget so reviewers can see the project is doable on time.",
      answerVi: "Một kế hoạch quản trị thuyết phục khớp rõ công việc từng tuần, sản phẩm đầu ra, phân công nhân sự, lịch nghỉ lễ của trường và kinh phí thực tế để người đọc thấy dự án hoàn toàn làm kịp.",
      exampleEn: "My 19-week plan runs from February 15 to June 25, 2027 after Tet, builds in make-up lessons for April holidays, uses free JASP software, and costs about 685,000 VND for laminated frame cards.",
      exampleVi: "Kế hoạch 19 tuần của em chạy từ 15/02 đến 25/06/2027 sau Tết, tính sẵn lịch dạy bù lễ tháng 4, dùng phần mềm JASP miễn phí và tự túc khoảng 685.000 VNĐ in thẻ khung câu ép plastic."
    },
    "c8-m1": {
      askEn: "How does Discourse Analysis view language differently from traditional grammar study?",
      askVi: "Phân tích diễn ngôn (Discourse Analysis) nhìn ngôn ngữ khác với học ngữ pháp truyền thống thế nào?",
      answerEn: "Traditional grammar looks at sentence rules in isolation, whereas Discourse Analysis examines language above the sentence and language in use—how speakers and writers use language to perform social actions, build identities, and negotiate relationships in context.",
      answerVi: "Ngữ pháp truyền thống xét quy tắc câu tách rời, còn Phân tích diễn ngôn xét ngôn ngữ vượt cấp độ câu và ngôn ngữ trong sử dụng—cách người nói/viết dùng ngôn ngữ để hành động xã hội, xây dựng bản sắc và thương lượng quan hệ trong ngữ cảnh.",
      exampleEn: "In a Grade 6 speaking transcript, Discourse Analysis would examine how teacher follow-up turns encourage or shut down student participation, whereas my quasi-experiment simply scores clause completeness.",
      exampleVi: "Trên bản ghi lời nói lớp 6, Phân tích diễn ngôn sẽ soi cách lượt lời phản hồi của giáo viên mở rộng hay chặn đứng sự tham gia của học sinh, còn bài bán thực nghiệm của em chỉ chấm mức độ hoàn chỉnh của câu."
    },
    "c8-m2": {
      askEn: "What are the three metafunctions in Halliday's Systemic Functional Linguistics (SFL)?",
      askVi: "Ba siêu chức năng trong Ngôn ngữ học Chức năng Hệ thống (SFL) của Halliday là gì?",
      answerEn: "In SFL, every clause realizes three metafunctions simultaneously: the ideational metafunction represents content and experience, the interpersonal metafunction enacts social relationships and attitudes, and the textual metafunction organizes the message coherently.",
      answerVi: "Trong SFL, mọi mệnh đề đồng thời thực hiện 3 siêu chức năng: chức năng ý niệm biểu đạt nội dung kinh nghiệm, chức năng liên nhân thể hiện quan hệ và thái độ đánh giá, còn chức năng văn bản tổ chức thông điệp mạch lạc.",
      exampleEn: "In Nguyen (2026) from our Group I presentation, the Appraisal framework comes from SFL's interpersonal metafunction to teach university writers how to express stance.",
      exampleVi: "Trong bài Nguyen (2026) mà Group I dẫn thảo luận, khung Appraisal xuất phát từ siêu chức năng liên nhân của SFL để dạy sinh viên cách thể hiện thái độ học thuật."
    },
    "c8-m3": {
      askEn: "What are the three dimensions in Fairclough's Critical Discourse Analysis (CDA) model?",
      askVi: "Mô hình Phân tích diễn ngôn phê phán (CDA) 3 chiều của Fairclough gồm những gì?",
      answerEn: "Fairclough connects three layers: micro-level description of text features, meso-level interpretation of how the text is produced and consumed, and macro-level explanation of how discourse reflects or challenges wider social power and ideology.",
      answerVi: "Fairclough nối 3 tầng: tầng vi mô mô tả đặc điểm ngôn từ văn bản, tầng trung mô diễn giải quá trình tạo lập và tiếp nhận diễn ngôn, và tầng vĩ mô giải thích mối liên hệ với quyền lực và ý thức hệ xã hội.",
      exampleEn: "Analyzing how English textbooks portray rural versus urban teenagers across grammar choices, publishing norms, and cultural stereotypes would use Fairclough's three-dimensional CDA.",
      exampleVi: "Phân tích cách sách giáo khoa tiếng Anh khắc hoạ thiếu niên nông thôn và thành thị qua từ vựng, quy trình xuất bản và định kiến xã hội chính là áp dụng CDA 3 chiều của Fairclough."
    },
    "c8-m4": {
      askEn: "What core tools does Corpus Linguistics use to study authentic language patterns?",
      askVi: "Ngôn ngữ học khối liệu (Corpus Linguistics) dùng những công cụ cốt lõi nào?",
      answerEn: "Corpus Linguistics uses software on large collections of real texts to examine word frequency, keywords, concordances or Key Word in Context (KWIC), collocations, and multi-word n-grams or lexical bundles.",
      answerVi: "Ngôn ngữ học khối liệu dùng phần mềm trên tập văn bản thực lớn để khảo sát tần suất từ, từ khoá nổi bật, dòng ngữ cảnh KWIC, kết hợp từ (collocation) và cụm từ cố định n-grams.",
      exampleEn: "If I compiled transcripts of all 180 Grade 6 oral recordings into a small learner corpus, KWIC lines could show which verbs students most frequently pair with my sentence frames.",
      exampleVi: "Nếu em gõ toàn bộ 180 bản ghi âm nói lớp 6 thành một khối liệu người học nhỏ, công cụ KWIC sẽ cho thấy học sinh hay ghép động từ nào nhất với các khung câu."
    },
    "c8-m5": {
      askEn: "Why do researchers often combine Corpus Linguistics with Discourse Analysis?",
      askVi: "Vì sao các nhà nghiên cứu hay kết hợp Ngôn ngữ học khối liệu với Phân tích diễn ngôn?",
      answerEn: "Qualitative discourse analysis alone risks cherry-picking a few texts that fit our assumptions, while corpus counts alone can miss deep context. Combining corpus patterns with close reading gives both broad representativeness and contextual depth.",
      answerVi: "Chỉ phân tích diễn ngôn định tính dễ mắc lỗi chọn mẫu có lợi cho giả định (cherry-picking), còn chỉ đếm tần suất khối liệu dễ mất ngữ cảnh sâu. Kết hợp cả hai mang lại cả độ đại diện rộng lẫn chiều sâu ngữ cảnh.",
      exampleEn: "A researcher could first run corpus frequency on 200 student transcripts to spot dominant patterns, then read typical extracts closely in their classroom context.",
      exampleVi: "Nhà nghiên cứu có thể chạy tần suất khối liệu trên 200 bản ghi lời nói để tìm mẫu nổi bật trước, rồi đọc kỹ các trích đoạn tiêu biểu trong ngữ cảnh lớp học."
    },
    "c8-m6": {
      askEn: "Why is academic hedging important in a research proposal?",
      askVi: "Vì sao ngôn ngữ rào đón thận trọng (hedging) lại quan trọng trong đề cương nghiên cứu?",
      answerEn: "Hedging uses cautious expressions such as 'may support', 'is expected to', and 'suggests' so our claims match the limits of our sample and design instead of overclaiming absolute proof.",
      answerVi: "Hedging dùng các cụm từ thận trọng như 'may support', 'is expected to', 'suggests' để mức khẳng định tương xứng với giới hạn mẫu và thiết kế, tránh nói quá thành chứng minh tuyệt đối.",
      exampleEn: "In my proposal, I write that the 10-minute routine is expected to support Grade 6 complete-sentence answers in this school context, rather than claiming it will solve speaking nationwide.",
      exampleVi: "Trong đề cương, em viết quy trình 10 phút được kỳ vọng hỗ trợ câu trả lời đủ câu của học sinh lớp 6 trong bối cảnh trường này, thay vì tuyên bố nó giải quyết việc dạy nói toàn quốc."
    },
    "c9-m1": {
      askEn: "What makes a study genuine Mixed Methods rather than two separate mini-studies?",
      askVi: "Điều gì làm nên một nghiên cứu Mixed Methods thực thụ chứ không phải hai bài nhỏ ghép lại?",
      answerEn: "As Dr. Minh emphasized in Class 9, genuine mixed methods combines quantitative testing of relationships with qualitative depth for a clear rationale, and purposefully integrates both strands at the design, method, and interpretation levels.",
      answerVi: "Như thầy Minh nhấn mạnh ở Class 9, Mixed Methods thực thụ kết hợp việc kiểm định mối quan hệ định lượng với chiều sâu định tính vì một lý do rõ ràng, và tích hợp có chủ đích hai nhánh ở tầng thiết kế, phương pháp và diễn giải.",
      exampleEn: "Dr. Minh gave the school-diet example: numbers test how diet relates to grades, while qualitative interviews explain why individual students fluctuate under the same program.",
      exampleVi: "Thầy Minh nêu ví dụ chế độ ăn ở trường: con số kiểm định mối liên hệ với điểm số, còn phỏng vấn định tính giải thích vì sao từng học sinh lại dao động khác nhau trong cùng chương trình."
    },
    "c9-m2": {
      askEn: "What are Greene et al.'s five classic rationales for using Mixed Methods?",
      askVi: "Năm lý do kinh điển dùng Mixed Methods của Greene et al. là gì?",
      answerEn: "The five rationales are triangulation to cross-check findings, complementarity to elaborate different facets, development where phase one builds phase two, initiation to uncover fresh contradictions, and expansion to widen the study's scope.",
      answerVi: "Năm lý do là triangulation (kiểm chứng chéo), complementarity (bổ trợ làm rõ), development (kết quả pha 1 giúp xây pha 2), initiation (phát hiện mâu thuẫn mới) và expansion (mở rộng phạm vi nghiên cứu).",
      exampleEn: "If I interviewed six Grade 6 learners first to design a speaking questionnaire, that would be development; interviewing them after my speaking test to explain score differences would be complementarity.",
      exampleVi: "Nếu em phỏng vấn 6 học sinh lớp 6 trước để soạn bảng hỏi thì đó là development; còn phỏng vấn sau bài thi nói để giải thích vì sao điểm chênh nhau là complementarity."
    },
    "c9-m3": {
      askEn: "Which paradigm underpins Mixed Methods, and how do explanatory and exploratory sequential designs differ?",
      askVi: "Hệ hình nào làm nền cho Mixed Methods, và tuần tự giải thích khác tuần tự khám phá ra sao?",
      answerEn: "Mixed methods sits in the pragmatic paradigm, which is problem-centered and uses whatever quantitative and qualitative tools best solve the research problem. Explanatory sequential runs quantitative first and qualitative second to explain numbers, while exploratory sequential runs qualitative first to build an instrument for quantitative testing.",
      answerVi: "Mixed Methods thuộc hệ hình thực dụng (pragmatism), lấy vấn đề làm trung tâm và dùng mọi công cụ giải quyết tốt nhất vấn đề. Tuần tự giải thích chạy định lượng trước rồi định tính sau để giải thích số liệu; tuần tự khám phá chạy định tính trước để xây công cụ đo định lượng.",
      exampleEn: "Nguyen and AlSaqqaf (2023) in my literature review used an explanatory sequential design: they tested speaking gains among 50 Vietnamese learners first and explored perceptions afterward.",
      exampleVi: "Bài Nguyen & AlSaqqaf (2023) trong tổng quan của em dùng thiết kế tuần tự giải thích: đo mức tăng điểm nói của 50 người học Việt Nam trước rồi tìm hiểu cảm nhận định tính sau."
    },
    "c9-m4": {
      askEn: "What paradigm guides Action Research, and what are its three core dimensions?",
      askVi: "Hệ hình nào dẫn dắt Action Research, và 3 chiều cốt lõi thầy Minh giảng ở Class 9 là gì?",
      answerEn: "Action Research belongs to the transformative paradigm because its main goal is to bring about positive practical change and empowerment. In Class 9, Dr. Minh highlighted three core dimensions: a specific local context, active agents such as teachers and students, and a concrete practical issue to solve.",
      answerVi: "Action Research thuộc hệ hình chuyển hoá (transformative paradigm) vì mục tiêu chính là tạo thay đổi tích cực. Ở Class 9, thầy Minh nhấn mạnh 3 chiều cốt lõi: bối cảnh cụ thể (context), tác nhân tham gia trực tiếp (agents) và vấn đề thực tế cần giải quyết (issue).",
      exampleEn: "For example, Purba and Zaki (2021) conducted classroom action research with 25 Grade 7 students to solve low speaking participation using sentence starters inside their own internship class.",
      exampleVi: "Ví dụ, Purba & Zaki (2021) làm nghiên cứu hành động lớp học với 25 học sinh lớp 7 để gỡ khó khăn ít phát biểu bằng khung mồi câu ngay tại lớp thực tập."
    },
    "c9-m5": {
      askEn: "How does your Grade 6 quasi-experiment differ from Action Research?",
      askVi: "Đề tài bán thực nghiệm lớp 6 của chị khác Action Research ở những điểm nào?",
      answerEn: "Action Research follows a circular spiral—Plan, Act, Observe, Reflect, and re-plan—to adjust a local solution mid-stream without needing a control group. In contrast, my quasi-experiment follows a linear sequence, keeps the 10-minute routine fixed for 10 weeks, and compares an experimental class against a comparison class using ANCOVA.",
      answerVi: "Action Research đi theo vòng tròn xoắn ốc—Plan, Act, Observe, Reflect rồi lập kế hoạch lại—để điều chỉnh giải pháp ngay giữa chừng mà không cần nhóm đối chứng. Ngược lại, bán thực nghiệm của em đi tuyến tính, giữ cố định quy trình 10 phút suốt 10 tuần và so sánh lớp thực nghiệm với lớp đối chứng bằng ANCOVA.",
      exampleEn: "Even though I teach both Grade 6/1 and Grade 6/2 myself, I do not revise the routine halfway through because I want to test its causal effect cleanly across 30 lessons.",
      exampleVi: "Dù trực tiếp dạy cả lớp 6/1 và 6/2, em không tự sửa quy trình giữa chừng vì em muốn kiểm định rõ hiệu quả của nó qua 30 buổi với lớp đối chứng."
    },
    "c9-m6": {
      askEn: "How do we evaluate rigor in Mixed Methods versus Action Research, and what is the Proposal title rule?",
      askVi: "Ta đánh giá độ chặt chẽ (rigor) của Mixed Methods và Action Research khác nhau thế nào, và luật đặt Title Proposal là gì?",
      answerEn: "As Dr. Minh summarized in Class 9, mixed-methods rigor depends on how strong both the quantitative and qualitative strands are and how well they integrate. Action-research validity depends on data triangulation, practical testing with real learners, and compatibility with school values. Also, proposal titles must stay within 15 words and avoid vague unmeasured terms like 'perception'.",
      answerVi: "Như thầy Minh tổng kết cuối buổi Class 9, rigor của Mixed Methods phụ thuộc độ mạnh của từng nhánh QUAN/QUAL và mức độ tích hợp giữa chúng. Độ giá trị của Action Research dựa trên đối chiếu đa nguồn (triangulation), thử nghiệm thực tế và độ tương thích với giá trị nhà trường. Ngoài ra, tiêu đề Proposal tối đa 15 từ và tránh từ mơ hồ không rõ cách đo như 'perception'.",
      exampleEn: "My proposal title is exactly 12 words—'Effects of a Sentence-Frame Speaking Routine on Grade 6 Students' Complete-Sentence Answers'—naming both the intervention and the concrete measured outcome.",
      exampleVi: "Tiêu đề đề cương của em dài đúng 12 từ—'Effects of a Sentence-Frame Speaking Routine on Grade 6 Students' Complete-Sentence Answers'—nêu trực diện cả can thiệp lẫn đầu ra đo lường cụ thể."
    },
    "c10-m1": {
      askEn: "Question 1 & 3 on Dr. Minh's board: What is a systematic review, and how does it differ from a traditional literature review?",
      askVi: "Câu 1 & 3 trên bảng của thầy Minh sáng 20/12: Systematic review là gì và khác Traditional literature review ở đâu?",
      answerEn: "A systematic review—or research synthesis—is secondary research that answers a focused question by following established, transparent, and reproducible steps for searching, selecting, screening, and coding studies to minimize bias. In contrast, a traditional review is narrative: the writer selects familiar readings to tell a story, which is much more subjective. That is why many universities now accept systematic reviews, though not traditional reviews, as an MA thesis or PhD dissertation.",
      answerVi: "Systematic review (hay research synthesis) là nghiên cứu thứ cấp trả lời một câu hỏi cụ thể bằng các bước tìm kiếm, chọn lọc, sàng lọc và mã hoá tường minh, lặp lại được nhằm giảm tối đa thiên lệch. Ngược lại, traditional review mang tính kể chuyện tự sự theo nhận định chủ quan của người viết. Vì thế hiện nhiều trường ĐH chấp nhận systematic review—nhưng không nhận traditional review—làm luận văn Thạc sĩ hay luận án Tiến sĩ.",
      exampleEn: "Using Dr. Minh's classroom example, picking a few Duolingo articles to tell a story about Grade 9 vocabulary is a traditional review, whereas screening every Duolingo vocabulary study with explicit inclusion rules is a systematic review.",
      exampleVi: "Theo đúng ví dụ thầy Minh giảng: chọn vài bài Duolingo để kể câu chuyện dạy từ vựng lớp 9 là traditional review, còn gom và sàng lọc toàn bộ nghiên cứu về Duolingo dạy từ vựng bằng tiêu chí công khai là systematic review."
    },
    "c10-m2": {
      askEn: "How does exhaustive searching work in a systematic review, and what is the file-drawer problem?",
      askVi: "Tìm kiếm toàn diện trong systematic review diễn ra thế nào, và 'file-drawer problem' là gì?",
      answerEn: "Exhaustive searching combines electronic databases like ERIC, LLBA, ProQuest, and SSCI with manual hand-searching of key journals and reference lists, plus grey literature. This helps address the file-drawer problem, where only published positive studies appear on the surface while unpublished studies stay hidden.",
      answerVi: "Tìm kiếm toàn diện kết hợp các cơ sở dữ liệu lớn (ERIC, LLBA, ProQuest, SSCI) với tìm thủ công trên tạp chí/danh mục tham khảo và tìm thêm tài liệu xám (grey literature). Cách này giúp giảm vấn đề ngăn kéo hồ sơ (file-drawer problem), khi chỉ các bài đăng báo nổi trên bề mặt còn nghiên cứu chưa công bố nằm chìm bên dưới.",
      exampleEn: "Grey literature includes doctoral dissertations, conference proceedings, and government reports—for instance, an unpublished Vietnamese MA thesis testing sentence frames in Grade 6.",
      exampleVi: "Grey literature gồm luận án tiến sĩ, kỷ yếu hội thảo và báo cáo chính phủ—ví dụ một luận văn Thạc sĩ tại Việt Nam chưa đăng tạp chí có thử nghiệm khung câu ở lớp 6."
    },
    "c10-m3": {
      askEn: "How do inclusion/exclusion criteria and PRISMA screening filter hundreds of records down to a final sample?",
      askVi: "Tiêu chí chọn/loại và phễu lọc PRISMA rút hàng trăm bài xuống mẫu cuối cùng như thế nào?",
      answerEn: "Because researchers cannot deeply analyze a thousand raw hits, they remove duplicates first and apply explicit inclusion and exclusion filters—such as publication year, language, target learners, and empirical design—across title-abstract screening and full-text eligibility, reporting exact numbers at every stage.",
      answerVi: "Vì không thể đọc sâu hàng nghìn kết quả thô, nhà nghiên cứu loại trùng trước rồi áp bộ lọc chọn/loại tường minh—như năm xuất bản, ngôn ngữ, đối tượng học và thiết kế thực nghiệm—qua vòng lọc tiêu đề/tóm tắt và đọc toàn văn, báo cáo rõ con số ở từng chặng.",
      exampleEn: "In Ngo, Bui, Nguyen, and Huynh (2025) from today's Class 10 lecture, 430 initial records dropped to 389 after removing 41 duplicates in Covidence, then to 47 after screening out 342 records, leaving 22 final studies.",
      exampleVi: "Trong bài Ngo, Bui, Nguyen, & Huynh (2025) thầy Minh giảng sáng 20/12, 430 bản ghi ban đầu giảm còn 389 sau khi bỏ 41 bài trùng trên Covidence, còn 47 sau khi loại 342 bài ở screening, và chốt lại 22 nghiên cứu cuối cùng."
    },
    "c10-m4": {
      askEn: "Question 2 on Dr. Minh's board: What is a meta-analysis, and how does it relate to a systematic review?",
      askVi: "Câu 2 trên bảng của thầy Minh: Meta-analysis là gì và quan hệ với Systematic review ra sao?",
      answerEn: "Meta-analysis is a quantitative subset inside the broader category of systematic reviews. When primary studies test the same intervention with numerical outcomes, meta-analysis statistically pools their effect sizes to estimate the overall impact across hundreds of studies.",
      answerVi: "Meta-analysis là một nhánh con định lượng nằm bên trong ô rộng hơn là Systematic review. Khi nhiều nghiên cứu gốc cùng thử nghiệm một can thiệp bằng kết quả số, meta-analysis gộp thống kê các cỡ hiệu ứng (effect sizes) để tính tác động tổng thể.",
      exampleEn: "Dr. Minh gave two vivid examples: synthesizing 1,000 doctors' clinical trials on one disease, or pooling 1,000 experiments comparing Communicative Language Teaching against Grammar-Translation in grammar instruction.",
      exampleVi: "Thầy Minh nêu 2 ví dụ rất dễ nhớ: gộp kết quả điều trị cùng 1 căn bệnh của 1.000 bác sĩ, hoặc gộp 1.000 thí nghiệm so sánh phương pháp Giao tiếp (CLT) với Dịch ngữ pháp khi dạy ngữ pháp."
    },
    "c10-m5": {
      askEn: "How does qualitative meta-synthesis differ from meta-analysis, and what did Ngo et al. (2025) find about AI and equity?",
      askVi: "Meta-synthesis định tính khác Meta-analysis thế nào, và bài Ngo et al. (2025) phát hiện gì về AI và công bằng?",
      answerEn: "While meta-analysis pools quantitative numbers, meta-synthesis uses systematic review steps to code qualitative studies—such as meta-ethnography about a specific group or critical interpretive synthesis on equity and justice. In Ngo et al. (2025), 22 reviewed studies showed GenAI is conditional: it bridges gaps through personalized support (59.1%) yet risks breaking equity through digital divides, English bias, and AI detectors falsely flagging over 60% of non-native TOEFL essays.",
      answerVi: "Trong khi meta-analysis gộp con số định lượng, meta-synthesis dùng quy trình hệ thống để mã hoá các bài định tính—như meta-ethnography về một nhóm người hay critical interpretive synthesis về công bằng xã hội. Ở bài Ngo et al. (2025), 22 nghiên cứu cho thấy tác động của GenAI có điều kiện: vừa thu hẹp khoảng cách nhờ hỗ trợ cá nhân hoá (59.1%), vừa có nguy cơ khoét sâu bất công do chênh lệch mạng/thiết bị và công cụ dò AI bắt nhầm hơn 60% bài viết TOEFL của người không bản ngữ.",
      exampleEn: "Dr. Minh illustrated meta-synthesis with synthesizing 40 qualitative studies on English-learning challenges among ethnic minority students in northern Vietnam; and Group E compared AI to a car where schools must teach a 'driver's license' instead of banning the road.",
      exampleVi: "Thầy Minh minh hoạ meta-synthesis bằng việc tổng hợp 40 nghiên cứu định tính về khó khăn học tiếng Anh của học sinh dân tộc thiểu số miền Bắc Việt Nam; còn nhóm E ví AI như chiếc ô tô mà nhà trường phải dạy 'bằng lái' chứ không thể cấm đường."
    },
    "c10-m6": {
      askEn: "What are the common story of Group I's 22-source bibliography and Dr. Minh's final rules for December 27 and January 18?",
      askVi: "Câu chuyện chung từ 22 nguồn của Group I và các quy định cuối khoá thầy Minh chốt sáng 20/12 là gì?",
      answerEn: "Across Group I's 22 sources, scaffolding consistently supports EFL speaking and willingness to communicate, yet nine studies target university learners, only four test interventions in lower-secondary schools, and none test a brief speaking routine on Grade 6 complete-sentence answers. For our final schedule, my 15-minute presentation plus 10–15 minute Q&A is on Sunday morning, December 27 (#4 of 7 presenters, no break), and our 4-to-8-page final proposal (including references, excluding appendices), 250-word abstract, and group bibliography are due around January 18, 2027 via new Google Forms.",
      answerVi: "Qua 22 nguồn của Group I, scaffolding hỗ trợ rõ kỹ năng nói và sự sẵn sàng giao tiếp (WTC), nhưng 9 nguồn ở đại học, chỉ 4 nguồn can thiệp ở THCS và chưa nguồn nào thử nghiệm quy trình ngắn đầu giờ lên câu trả lời đủ câu ở lớp 6. Về lịch cuối khoá: sáng CN 27/12 thuyết trình 15 phút + 10–15 phút Q&A (lượt #4/7 buổi sáng, không nghỉ giải lao); còn Proposal 4–8 trang (gồm cả References, Phụ lục tính riêng), Abstract và AB nhóm dời hạn tới 18/01/2027 nộp qua Google Form mới thầy gửi sau 27/12.",
      exampleEn: "When Dr. Minh approved my self-designed 0–3 rubric this morning, he reminded me to explain its construction clearly using Foster et al.'s (2000) AS-unit and keep the main proposal plus references strictly within eight pages.",
      exampleVi: "Khi duyệt thang 0–3 tự thiết kế của em sáng nay, thầy Minh dặn giải thích rõ cách xây dựng dựa trên AS-unit của Foster et al. (2000) và giữ phần chính Proposal cộng References gói gọn tối đa 8 trang."
    }
  };

  /* ============================================================================
     2. HELPER DÙNG CHUNG: ĐỌC GIỌNG ANH, MỞ CHỮ TO TRÊN LỚP, COPY, CHẾ ĐỘ TRÊN LỚP
     ============================================================================ */
  function B() {
    return window.RMAL_BRIDGE;
  }
  function C() {
    return window.RMAL_V2_CORE;
  }

  function esc(str) {
    return B() ? B().escapeHTML(String(str || "")) : String(str || "");
  }

  function openBigTextClassroom(text, title) {
    const body = document.getElementById("mbig-body");
    const head = document.getElementById("mbig-title");
    if (head) head.textContent = title || "🔍 Chế độ chữ to phát biểu trên lớp";
    if (body) body.textContent = text;
    if (B()) B().openModal("modal-bigtext");
  }

  window.renderV3ModuleBilingualBox = function (modId) {
    const item = V3_MODULE_BANK[modId];
    if (!item) return "";
    return `
      <div class="v3-bilingual-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-coral">🎤 THỰC CHIẾN PHÁT BIỂU TRÊN LỚP (TIẾNG ANH B2 ⇄ TIẾNG VIỆT)</span>
          <small class="muted">Đủ cả câu trả lời thầy lẫn ví dụ Lớp 6 bằng tiếng Anh!</small>
        </div>
        <div style="margin-top:8px;font-size:0.93rem;">
          <strong>👨‍🏫 Nếu thầy Minh hỏi:</strong> <em>"${esc(item.askEn)}"</em>
          <div class="muted small-text">${esc(item.askVi)}</div>
        </div>
        <div class="v3-bi-grid">
          <div class="v3-bi-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="badge badge-teal">💬 Câu chị trả lời thầy (B2)</span>
              <div style="display:flex;gap:4px;">
                <button class="btn btn-teal btn-sm" type="button" data-v3-speak="${esc(item.answerEn)}">🔊 Nghe</button>
                <button class="btn btn-coral btn-sm" type="button" data-v3-big="${esc(item.answerEn)}">🔍 Chữ to</button>
                <button class="btn btn-outline btn-sm" type="button" data-v3-copy="${esc(item.answerEn)}">📋</button>
              </div>
            </div>
            <p class="v3-en-text">"${esc(item.answerEn)}"</p>
            <div class="v3-vi-text">🇻🇳 ${esc(item.answerVi)}</div>
          </div>

          <div class="v3-bi-panel ex-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="badge badge-gold">🏫 Ví dụ Lớp 6 bằng Tiếng Anh (B2)</span>
              <div style="display:flex;gap:4px;">
                <button class="btn btn-teal btn-sm" type="button" data-v3-speak="${esc(item.exampleEn)}">🔊 Nghe</button>
                <button class="btn btn-coral btn-sm" type="button" data-v3-big="${esc(item.exampleEn)}">🔍 Chữ to</button>
                <button class="btn btn-outline btn-sm" type="button" data-v3-copy="${esc(item.exampleEn)}">📋</button>
              </div>
            </div>
            <p class="v3-en-text">"${esc(item.exampleEn)}"</p>
            <div class="v3-vi-text">🇻🇳 ${esc(item.exampleVi)}</div>
          </div>
        </div>
      </div>
    `;
  };

  window.bindV3BilingualButtons = function (root) {
    if (!root || !B()) return;
    root.querySelectorAll("[data-v3-speak]").forEach((btn) => {
      if (btn.dataset.v3Bound) return;
      btn.dataset.v3Bound = "1";
      btn.addEventListener("click", () => B().speakText(btn.dataset.v3Speak));
    });
    root.querySelectorAll("[data-v3-big]").forEach((btn) => {
      if (btn.dataset.v3Bound) return;
      btn.dataset.v3Bound = "1";
      btn.addEventListener("click", () => openBigTextClassroom(btn.dataset.v3Big));
    });
    root.querySelectorAll("[data-v3-copy]").forEach((btn) => {
      if (btn.dataset.v3Bound) return;
      btn.dataset.v3Bound = "1";
      btn.addEventListener("click", () => B().copyTextSafe(btn.dataset.v3Copy, "Đã copy câu tiếng Anh B2!"));
    });
  };

  function updateClassModeUI() {
    const btn = document.getElementById("btn-toggle-classmode");
    if (!btn) return;
    btn.textContent = window.RMAL_CLASS_MODE ? "⚡ Trên lớp: ĐANG BẬT ✓" : "⚡ Trên lớp: TẮT";
    btn.classList.toggle("is-on", !!window.RMAL_CLASS_MODE);
  }

  window.setV3ClassMode = function (val) {
    window.RMAL_CLASS_MODE = !!val;
    localStorage.setItem(CLASS_MODE_KEY, window.RMAL_CLASS_MODE ? "1" : "0");
    updateClassModeUI();
    if (!B()) return;
    const cur = B().getCurrentScreen();
    if (cur === "learn" && window.RMAL_V2_SCREENS) window.RMAL_V2_SCREENS.renderLearnScreen();
    else if (cur === "seminar" && window.RMAL_V2_SCREENS) window.RMAL_V2_SCREENS.renderSeminarScreen();
    else if (cur === "live") renderLiveScreen();
  };

  /* ============================================================================
     3. MÀN HÌNH MỚI: ⚡ PHÁT BIỂU SONG NGỮ B2 & KHO LƯU TRỮ 15 BUỔI (screen-live)
     ============================================================================ */
  const liveState = {
    tab: "speak", // "speak" | "archive" | "sync"
    filter: "hot", // "hot" (Class 9, 10 & Bảo vệ 27/12) | "defense" | "all" | "1".."10"
    query: ""
  };

  function buildAllSpeakingCards() {
    const list = [];
    const lessons = window.LESSONS_DATA || [];

    // 1. 49 lesson modules (Class 1 -> 10)
    lessons.forEach((cls) => {
      (cls.modules || []).forEach((mod, idx) => {
        const b = V3_MODULE_BANK[mod.id];
        if (!b) return;
        list.push({
          id: mod.id,
          group: String(cls.classNum),
          badge: `Class ${cls.classNum} • Mẩu ${idx + 1}`,
          priority: cls.classNum >= 9,
          title: mod.title,
          askEn: b.askEn,
          askVi: b.askVi,
          answerEn: b.answerEn,
          answerVi: b.answerVi,
          exampleEn: b.exampleEn,
          exampleVi: b.exampleVi
        });
      });
    });

    // 2. 26 Defense Q&A items (Bảo vệ sáng CN 27/12)
    if (typeof DATA !== "undefined" && DATA.defense && Array.isArray(DATA.defense.qa)) {
      DATA.defense.qa.forEach((qa, idx) => {
        const fullAnswer = `${qa.short} ${qa.reason}`;
        list.push({
          id: qa.id,
          group: "defense",
          badge: `🎤 Bảo vệ 27/12 • Q${idx + 1} (${qa.tag})`,
          priority: !!qa.core,
          title: qa.qVi,
          askEn: qa.q,
          askVi: qa.qVi,
          answerEn: fullAnswer,
          answerVi: `Trả lời trực tiếp + Lý do (${qa.tag} — dùng cho 10–15 phút Live Q&A sáng 27/12).`,
          exampleEn: qa.example,
          exampleVi: "Ví dụ thực tế gắn trực tiếp đề tài Lớp 6/1 & 6/2 của chị Hồng."
        });
      });
    }
    return list;
  }

  function encodeProgressCode() {
    const payload = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.toLowerCase().includes("rmal")) {
        payload[k] = localStorage.getItem(k);
      }
    }
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return "RMAL3:" + btoa(bin);
  }

  function decodeAndApplyProgressCode(code) {
    const trimmed = String(code || "").trim();
    if (!trimmed.startsWith("RMAL3:")) throw new Error("Mã không đúng định dạng RMAL3:...");
    const b64 = trimmed.slice(6);
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    const obj = JSON.parse(json);
    let count = 0;
    Object.entries(obj).forEach(([k, v]) => {
      if (k.toLowerCase().includes("rmal") && typeof v === "string") {
        localStorage.setItem(k, v);
        count++;
      }
    });
    return count;
  }

  function markClassesCompletedUpTo(maxClass) {
    if (!C() || !B()) return 0;
    const v2 = C().ensureV2();
    const lessons = window.LESSONS_DATA || [];
    let count = 0;
    lessons.forEach((cls) => {
      if (cls.classNum <= maxClass) {
        (cls.modules || []).forEach((mod) => {
          const cur = v2.lessons.progress[mod.id] || {};
          v2.lessons.progress[mod.id] = Object.assign({}, cur, {
            guess: cur.guess || "(Đã hoàn thành trên lớp / ôn tập)",
            confidence: cur.confidence || "mid",
            pretestSubmitted: true,
            peeked: true,
            recheckPicked: cur.recheckPicked !== null && cur.recheckPicked !== undefined ? cur.recheckPicked : mod.recheck.answerIdx,
            recheckCorrect: true,
            selfExplain: cur.selfExplain || "(Đã nắm vững ý chính & ví dụ B2)",
            selfExplainSaved: true,
            completed: true
          });
          count++;
        });
      }
    });
    B().saveState();
    return count;
  }

  function renderLiveScreen() {
    const ws = document.getElementById("live-workspace");
    if (!ws || !B()) return;

    const allCards = buildAllSpeakingCards();
    const lessons = window.LESSONS_DATA || [];
    const v2 = C() ? C().ensureV2() : { lessons: { progress: {}, brainDumps: {} } };

    let completedMods = 0;
    let totalMods = 0;
    lessons.forEach((c) =>
      c.modules.forEach((m) => {
        totalMods++;
        if (v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed) completedMods++;
      })
    );

    const tabsHtml = `
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div class="tab-bar" style="margin:0;">
            <button class="tab-btn ${liveState.tab === "speak" ? "active" : ""}" data-live-tab="speak" type="button">
              🎤 Phao Phát Biểu Song Ngữ (${allCards.length})
            </button>
            <button class="tab-btn ${liveState.tab === "archive" ? "active" : ""}" data-live-tab="archive" type="button">
              📚 Kho Đáp Án &amp; Buổi Đã Học (${completedMods}/${totalMods})
            </button>
            <button class="tab-btn ${liveState.tab === "sync" ? "active" : ""}" data-live-tab="sync" type="button">
              📲 Đồng Bộ ĐT ↔ Laptop &amp; Link Web
            </button>
          </div>
          <button class="btn ${window.RMAL_CLASS_MODE ? "btn-green" : "btn-coral"} btn-sm" id="live-toggle-cm" type="button">
            ${window.RMAL_CLASS_MODE ? "⚡ Đang mở khoá 100% đáp án trên toàn App ✓" : "⚡ Bật Mở Khoá 100% Đáp Án Toàn App"}
          </button>
        </div>
      </div>
    `;

    // TAB 1: SPEAKING BILINGUAL CARDS
    if (liveState.tab === "speak") {
      const qNorm = B().normalizeText(liveState.query);
      const filtered = allCards.filter((item) => {
        if (liveState.filter === "hot" && !(item.group === "9" || item.group === "10" || item.group === "defense")) return false;
        if (liveState.filter === "defense" && item.group !== "defense") return false;
        if (/^\d+$/.test(liveState.filter) && item.group !== liveState.filter) return false;
        if (!qNorm) return true;
        const hay = B().normalizeText(
          `${item.badge} ${item.title} ${item.askEn} ${item.askVi} ${item.answerEn} ${item.answerVi} ${item.exampleEn} ${item.exampleVi}`
        );
        return hay.includes(qNorm);
      });

      // Put Class 10 -> Defense -> Class 9 first when in "hot"
      if (liveState.filter === "hot") {
        const rank = { "10": 1, defense: 2, "9": 3 };
        filtered.sort((a, b) => (rank[a.group] || 9) - (rank[b.group] || 9));
      }

      const filterPills = [
        { id: "hot", label: "🔥 Trọng tâm (Class 10 • Bảo vệ 27/12 • Class 9)" },
        { id: "defense", label: "🎤 26 Câu Hỏi Đáp Bảo vệ 27/12" },
        { id: "10", label: "Class 10 (20/12)" },
        { id: "9", label: "Class 9 (19/12)" },
        { id: "all", label: "Tất cả 75 thẻ" },
        { id: "1", label: "C1" },
        { id: "2", label: "C2" },
        { id: "3", label: "C3" },
        { id: "4", label: "C4" },
        { id: "5", label: "C5" },
        { id: "6", label: "C6" },
        { id: "7", label: "C7" },
        { id: "8", label: "C8" }
      ];

      ws.innerHTML = `
        ${tabsHtml}
        <div class="card" style="margin-bottom:14px;">
          <input id="live-search-input" class="text-input full-w" value="${esc(liveState.query)}"
            placeholder="🔍 Tìm tức thì bằng Tiếng Anh hoặc Tiếng Việt (VD: meta-synthesis, grey, file-drawer, AS-unit, blind, ANCOVA, action research, 8 trang...)" />
          <div class="pill-scroll" style="margin-top:10px;">
            ${filterPills
              .map(
                (fp) =>
                  `<button class="class-pill ${liveState.filter === fp.id ? "active" : ""}" data-live-filter="${fp.id}" type="button">${esc(
                    fp.label
                  )}</button>`
              )
              .join("")}
          </div>
          <div class="small-text muted" style="margin-top:8px;">
            Đang hiển thị <strong>${filtered.length}</strong> thẻ song ngữ B2 — bấm <strong>🔊 Nghe</strong> để luyện phát âm hoặc <strong>🔍 Chữ to</strong> để đặt điện thoại trên bàn đọc trả lời thầy!
          </div>
        </div>

        <div id="live-cards-list">
          ${
            !filtered.length
              ? `<div class="card"><p class="muted">Không tìm thấy thẻ nào khớp từ khoá "<strong>${esc(
                  liveState.query
                )}</strong>". Chị bấm "Tất cả 75 thẻ" hoặc xoá bớt chữ tìm kiếm nhé!</p></div>`
              : filtered
                  .map(
                    (c) => `
                  <article class="v3-live-card ${c.priority ? "priority-card" : ""}">
                    <div class="v3-q-head">
                      <div>
                        <span class="badge ${c.group === "defense" ? "badge-coral" : "badge-teal"}">${esc(c.badge)}</span>
                        <h3 style="margin:6px 0 2px;">${esc(c.title)}</h3>
                      </div>
                    </div>
                    <div style="background:#f5f8f8;padding:8px 12px;border-radius:10px;margin-bottom:8px;">
                      <strong>👨‍🏫 Thầy hỏi:</strong> <em>"${esc(c.askEn)}"</em>
                      <div class="small-text muted">${esc(c.askVi)}</div>
                    </div>
                    <div class="v3-bi-grid">
                      <div class="v3-bi-panel">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                          <span class="badge badge-teal">💬 Câu trả lời Tiếng Anh B2</span>
                          <div style="display:flex;gap:4px;">
                            <button class="btn btn-teal btn-sm" type="button" data-v3-speak="${esc(c.answerEn)}">🔊 Nghe</button>
                            <button class="btn btn-coral btn-sm" type="button" data-v3-big="${esc(c.answerEn)}">🔍 Chữ to</button>
                            <button class="btn btn-outline btn-sm" type="button" data-v3-copy="${esc(c.answerEn)}">📋 Copy</button>
                          </div>
                        </div>
                        <p class="v3-en-text">"${esc(c.answerEn)}"</p>
                        <div class="v3-vi-text">🇻🇳 ${esc(c.answerVi)}</div>
                      </div>
                      <div class="v3-bi-panel ex-panel">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                          <span class="badge badge-gold">🏫 Ví dụ Lớp 6 / Đề tài chị (B2)</span>
                          <div style="display:flex;gap:4px;">
                            <button class="btn btn-teal btn-sm" type="button" data-v3-speak="${esc(c.exampleEn)}">🔊 Nghe</button>
                            <button class="btn btn-coral btn-sm" type="button" data-v3-big="${esc(c.exampleEn)}">🔍 Chữ to</button>
                            <button class="btn btn-outline btn-sm" type="button" data-v3-copy="${esc(c.exampleEn)}">📋 Copy</button>
                          </div>
                        </div>
                        <p class="v3-en-text">"${esc(c.exampleEn)}"</p>
                        <div class="v3-vi-text">🇻🇳 ${esc(c.exampleVi)}</div>
                      </div>
                    </div>
                  </article>
                `
                  )
                  .join("")
          }
        </div>
      `;
    }

    // TAB 2: FULL ARCHIVE OF ALL 10 CLASSES & ALL ANSWERS
    else if (liveState.tab === "archive") {
      ws.innerHTML = `
        ${tabsHtml}
        <div class="card" style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <h2 style="margin:0 0 4px;">📚 Kho Lưu Trữ Toàn Bộ 10 Buổi Lý Thuyết &amp; Đáp Án Chuẩn</h2>
              <p class="small-text muted" style="margin:0;">Mở xem lại ngay mọi đáp án trắc nghiệm, gợi ý đoán trước, câu trả lời chị đã lưu và 5 ý cốt lõi của từng buổi mà KHÔNG cần phải làm lại từ đầu!</p>
            </div>
            <button class="btn btn-teal" id="btn-mark-all-10" type="button">
              ✓ Đánh dấu đã học xong Class 1–10 trên máy này
            </button>
          </div>
        </div>

        ${lessons
          .slice()
          .reverse()
          .map((cls) => {
            const doneCnt = cls.modules.filter((m) => v2.lessons.progress[m.id] && v2.lessons.progress[m.id].completed).length;
            const bd = (v2.lessons.brainDumps && v2.lessons.brainDumps[cls.classNum]) || {};
            const openAttr = cls.classNum >= 9 ? "open" : "";
            return `
              <details class="v3-archive-class" ${openAttr}>
                <summary class="v3-archive-summary">
                  <span>📖 Class ${cls.classNum} (${esc(cls.date)}) — ${esc(cls.title)} (${esc(cls.titleVi)})</span>
                  <span class="badge ${doneCnt === cls.modules.length ? "badge-green" : "badge-gold"}">Đã lưu ${doneCnt}/${cls.modules.length} mẩu ▾</span>
                </summary>
                <div class="v3-archive-body">
                  <div class="info-banner info-green" style="margin-bottom:12px;">
                    <strong>🧠 Tổng hợp ý chính cốt lõi Class ${cls.classNum}:</strong>
                    <ul style="margin:6px 0 0 18px;">
                      ${(cls.brainDumpKeyPoints || []).map((kp) => `<li>${esc(kp)}</li>`).join("")}
                    </ul>
                    ${
                      bd.text
                        ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed #9fd3b6;"><strong>✍️ Bản đổ não chị đã viết:</strong> <em>${esc(
                            bd.text
                          )}</em></div>`
                        : ""
                    }
                  </div>

                  ${cls.modules
                    .map((mod, idx) => {
                      const pr = v2.lessons.progress[mod.id] || {};
                      const bi = V3_MODULE_BANK[mod.id];
                      const rightOpt = mod.recheck.options[mod.recheck.answerIdx];
                      return `
                        <div class="v3-mod-review">
                          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;">
                            <strong>Mẩu ${idx + 1}: ${esc(mod.title)}</strong>
                            <button class="btn btn-outline btn-sm" type="button" data-jump-mod="${cls.classNum}:${idx}">Mở trong Học bài →</button>
                          </div>
                          <div class="small-text" style="margin-top:6px;">
                            <div><strong>• Câu hỏi đoán trước:</strong> ${esc(mod.pretest.q)}</div>
                            <div style="color:#1b6b46;"><strong>✓ Đáp án gợi ý nhanh:</strong> ${esc(mod.pretest.keyHint)}</div>
                            ${pr.guess ? `<div class="muted"><em>✍️ Câu chị đã đoán: "${esc(pr.guess)}"</em></div>` : ""}
                          </div>
                          <div class="small-text" style="margin-top:6px;">
                            <div><strong>• Câu trắc nghiệm kiểm tra:</strong> ${esc(mod.recheck.q)}</div>
                            <div style="color:#1b6b46;"><strong>✓ Đáp án đúng:</strong> ${esc(rightOpt)} — <em>${esc(mod.recheck.explainVi)}</em></div>
                          </div>
                          ${
                            pr.selfExplain
                              ? `<div class="small-text muted" style="margin-top:6px;"><strong>✍️ Tự giải thích của chị:</strong> "${esc(
                                  pr.selfExplain
                                )}"</div>`
                              : ""
                          }
                          ${
                            bi
                              ? `<div class="small-text" style="margin-top:6px;padding-top:6px;border-top:1px dashed #dce6e5;">
                                  <strong>🎤 Trả lời Tiếng Anh B2:</strong> "${esc(bi.answerEn)}"
                                  <button class="btn btn-teal btn-sm" style="margin-left:6px;padding:1px 8px;" type="button" data-v3-speak="${esc(
                                    bi.answerEn
                                  )}">🔊</button>
                                </div>`
                              : ""
                          }
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </details>
            `;
          })
          .join("")}
      `;
    }

    // TAB 3: INSTANT SYNC LAPTOP <-> PHONE & PERMANENT AUTO-UPDATED WEB LINK
    else {
      ws.innerHTML = `
        ${tabsHtml}
        <div class="card">
          <h2>📲 Đồng Bộ Tiến Độ Tức Thì Giữa Laptop ↔ Điện Thoại (Không Cần Qua ChatGPT!)</h2>
          <p class="muted">Dữ liệu học của chị được lưu an toàn ngay trên trình duyệt. Khi chuyển từ Laptop sang iPhone/iPad, chị chỉ cần bấm <strong>Copy Mã Đồng Bộ</strong> bên dưới rồi gửi qua Zalo (Cloud của tôi) và dán vào điện thoại — 3 giây là toàn bộ các buổi đã làm, sổ ghi chép và thẻ nhớ khớp nhau 100%!</p>

          <div class="two-col" style="margin-top:14px;">
            <div class="v3-bi-panel">
              <h3>1️⃣ Từ máy đang học → Xuất Mã Đồng Bộ</h3>
              <p class="small-text muted">Bấm nút dưới để tạo và copy mã chứa toàn bộ tiến độ, câu trả lời &amp; sổ Cornell trên thiết bị này:</p>
              <button class="btn btn-teal full-w" id="btn-gen-synccode" type="button">📋 Tạo &amp; Copy Mã Đồng Bộ Tiến Độ</button>
              <textarea id="v3-sync-out" class="text-area" rows="4" readonly style="margin-top:8px;font-size:0.8rem;" placeholder="Mã đồng bộ sẽ hiện tại đây..."></textarea>
            </div>

            <div class="v3-bi-panel ex-panel">
              <h3>2️⃣ Trên Điện thoại / Máy khác → Dán Mã Đồng Bộ</h3>
              <p class="small-text muted">Dán mã vừa copy từ Zalo/tin nhắn vào ô dưới rồi bấm Khôi phục ngay:</p>
              <textarea id="v3-sync-in" class="text-area" rows="4" style="font-size:0.8rem;" placeholder="Dán mã bắt đầu bằng RMAL3:... vào đây"></textarea>
              <button class="btn btn-coral full-w" id="btn-apply-synccode" type="button" style="margin-top:8px;">📥 Áp dụng Mã Đồng Bộ Ngay</button>
            </div>
          </div>

          <div class="info-banner info-teal" style="margin-top:16px;">
            <strong>🌐 Tự động cập nhật Web (Tạm biệt việc gắn lại thủ công qua ChatGPT!):</strong>
            <p style="margin:6px 0 0;">App đã được nối trực tiếp với kênh Web tự động của riêng chị (GitHub Pages + chế độ Cài ra Màn hình chính iPhone). Mỗi lần trên máy Mac có chỉnh sửa nội dung mới, chỉ cần chạy file <code>Cap_nhat_Web_Cu_Da_Lat.command</code> (1 chạm, 5 giây) là điện thoại tự nhận bản mới nhất, không bao giờ phải gửi file nhờ ChatGPT tạo lại web nữa!</p>
          </div>
        </div>
      `;
    }

    // Bind events inside live-workspace
    ws.querySelectorAll("[data-live-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        liveState.tab = btn.dataset.liveTab;
        renderLiveScreen();
      });
    });

    const toggleCm = document.getElementById("live-toggle-cm");
    if (toggleCm) {
      toggleCm.addEventListener("click", () => {
        window.setV3ClassMode(!window.RMAL_CLASS_MODE);
        B().showToast(
          window.RMAL_CLASS_MODE
            ? "⚡ Đã bật Chế độ Trên Lớp: Mở khoá 100% đáp án & câu B2 trên toàn App!"
            : "Đã tắt Chế độ Trên Lớp (quay về chế độ tự đoán ở nhà)."
        );
      });
    }

    const searchInp = document.getElementById("live-search-input");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        liveState.query = searchInp.value;
        const pos = searchInp.selectionStart;
        renderLiveScreen();
        const again = document.getElementById("live-search-input");
        if (again) {
          again.focus();
          try {
            again.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      });
    }

    ws.querySelectorAll("[data-live-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        liveState.filter = btn.dataset.liveFilter;
        renderLiveScreen();
      });
    });

    const mark10 = document.getElementById("btn-mark-all-10");
    if (mark10) {
      mark10.addEventListener("click", () => {
        const cnt = markClassesCompletedUpTo(10);
        B().showToast(`✓ Đã đánh dấu hoàn thành & mở khoá trọn vẹn ${cnt} mẩu (Class 1–10)!`);
        renderLiveScreen();
      });
    }

    ws.querySelectorAll("[data-jump-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [clsNum, modIdx] = btn.dataset.jumpMod.split(":").map(Number);
        const v2s = C().ensureV2();
        v2s.lessons.selectedClass = clsNum;
        v2s.lessons.activeModuleIdx = modIdx;
        v2s.lessons.brainDumpMode = false;
        const mod = (window.LESSONS_DATA.find((x) => x.classNum === clsNum) || {}).modules?.[modIdx];
        if (mod) {
          v2s.lessons.progress[mod.id] = Object.assign({}, v2s.lessons.progress[mod.id] || {}, { peeked: true });
        }
        B().saveState();
        B().navigateTo("learn");
      });
    });

    const genBtn = document.getElementById("btn-gen-synccode");
    if (genBtn) {
      genBtn.addEventListener("click", () => {
        const code = encodeProgressCode();
        const out = document.getElementById("v3-sync-out");
        if (out) out.value = code;
        B().copyTextSafe(code, "Đã copy Mã Đồng Bộ! Gửi qua Zalo để dán vào điện thoại nhé.");
      });
    }

    const applyBtn = document.getElementById("btn-apply-synccode");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const inp = document.getElementById("v3-sync-in");
        try {
          const n = decodeAndApplyProgressCode(inp ? inp.value : "");
          B().showToast(`🎉 Đồng bộ thành công (${n} gói dữ liệu)! Đang tải lại tiến độ...`);
          setTimeout(() => window.location.reload(), 900);
        } catch (err) {
          B().showToast("⚠ Mã đồng bộ chưa đúng — chị kiểm tra đã copy trọn chuỗi RMAL3:... chưa nhé!");
        }
      });
    }

    window.bindV3BilingualButtons(ws);
  }

  /* ============================================================================
     4. KẾT NỐI VÀO ĐIỀU HƯỚNG TOÀN APP & KHỞI ĐỘNG
     ============================================================================ */
  function initV3Classroom() {
    updateClassModeUI();

    const cmBtn = document.getElementById("btn-toggle-classmode");
    if (cmBtn) {
      cmBtn.addEventListener("click", () => {
        window.setV3ClassMode(!window.RMAL_CLASS_MODE);
        if (B()) {
          B().showToast(
            window.RMAL_CLASS_MODE
              ? "⚡ Đã BẬT Chế độ Trên Lớp: Mở ngay 100% bài giảng, đáp án & Tiếng Anh B2!"
              : "Đã TẮT Chế độ Trên Lớp (chế độ tự đoán trước khi học ở nhà)."
          );
        }
      });
    }

    document.querySelectorAll("[data-goto-live]").forEach((btn) => {
      btn.addEventListener("click", () => B() && B().navigateTo("live"));
    });

    // Hook into RMAL_V2_HOOKS.onNavigate
    window.RMAL_V2_HOOKS = window.RMAL_V2_HOOKS || {};
    const prevOnNav = window.RMAL_V2_HOOKS.onNavigate;
    window.RMAL_V2_HOOKS.onNavigate = function (screen) {
      if (typeof prevOnNav === "function") prevOnNav(screen);
      if (screen === "live") renderLiveScreen();
    };

    // Re-bind [data-screen="live"] pills in case app.js bound nav buttons earlier
    document.querySelectorAll('[data-screen="live"]').forEach((btn) => {
      btn.addEventListener("click", () => B() && B().navigateTo("live"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initV3Classroom);
  } else {
    initV3Classroom();
  }
})();
