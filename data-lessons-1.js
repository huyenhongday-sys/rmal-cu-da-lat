/* RMAL Cú Đà Lạt v2 — Nội dung bài học sâu Class 1–5 (nguồn: syllabus.txt, tai-lieu/*.txt, BRIEF.md) */
window.LESSONS_DATA = window.LESSONS_DATA || [];

window.LESSONS_DATA.push(
  /* ==================== CLASS 1 (4 mẩu) ==================== */
  {
    classNum: 1,
    date: "26/9",
    title: "Introduction & Research Ethics",
    titleVi: "Nhập môn RMAL & Đạo đức nghiên cứu",
    readings: "P&P Ch. 14 (sách đỏ); M&R Ch. 10 (sách đen); Nguyen (2020) — Oral corrective feedback ethics in Vietnam",
    goalVi: "Nắm cách học seminar RMAL, 5 đầu điểm của môn, và biết hài hoà đạo đức vĩ mô (macroethics) với đạo đức vi mô (microethics) ngoài lớp học thật.",
    brainDumpKeyPoints: [
      "4 mục tiêu môn RMAL: hiểu khái niệm/phương pháp, đánh giá phản biện nghiên cứu, thiết kế nghiên cứu, và hoàn thành đề cương (research proposal).",
      "5 đầu điểm: Proposal 40% + Presentation 20% + Abstract 10% (cá nhân) và Annotated Bibliography 10% + LAD 20% (nhóm).",
      "3 nguyên tắc đạo đức nền tảng: tôn trọng con người (respect for persons), tối đa hoá lợi ích & giảm tác hại (beneficence / non-maleficence), công bằng (justice).",
      "Macroethics = quy tắc, hội đồng đạo đức, phiếu đồng thuận chính thức; Microethics = phán đoán linh hoạt ngoài thực địa → phải HÀI HOÀ cả hai.",
      "Bài Nguyen (2020) chia phản tư đạo đức thành 3 giai đoạn: trước (reflection for action), trong (reflection in action: secondary gatekeepers, vai trò insider/đồng nghiệp/bạn bè), và sau thực địa (reflection on action)."
    ],
    modules: [
      {
        id: "c1-m1",
        title: "Môn RMAL học gì & 5 đầu điểm quan trọng",
        minutes: 4,
        pretest: {
          q: "Theo chị, lớp RMAL của TS. Huỳnh Quang Minh dạy theo kiểu giảng bài (lecture) hay kiểu seminar, và hạng mục nào chiếm điểm cao nhất?",
          keyHint: "Lớp học theo kiểu seminar (đọc trước, lên lớp thảo luận); Proposal viết (40%) + Thuyết trình (20%) = 60%."
        },
        lecture: {
          summaryVi: "RMAL là lớp seminar sau đại học: thầy rất ít giảng một chiều mà dành phần lớn thời gian cho thảo luận nhóm, phản biện bài báo và phát triển đề cương theo từng bước có giàn giáo (scaffolded). Đọc trước ở nhà là cơ chế học chính.",
          bulletsVi: [
            "<strong>4 mục tiêu cốt lõi:</strong> (1) Hiểu khái niệm & phương pháp RMAL; (2) Đọc và đánh giá phản biện bài báo; (3) Thiết kế nghiên cứu; (4) Viết đề cương nghiên cứu (research proposal).",
            "<strong>2 giáo trình bắt buộc:</strong> Paltridge & Phakiti (2015 — sách đỏ) và McKinley & Rose (2019 — sách đen), cùng 11 bài báo bối cảnh Việt Nam.",
            "<strong>5 đầu điểm:</strong> Proposal (40%), Presentation (20%), Abstract 250 từ (10%) là việc cá nhân; Annotated Bibliography ≥20 nguồn (10%) và Leading Article Discussion — LAD (20%, đã xong) là việc nhóm.",
            "<strong>Quy định liêm chính AI:</strong> Được dùng AI để tra cứu, hiểu ý, nhưng bài nộp BẮT BUỘC phải là sản phẩm và lời văn của chính mình."
          ],
          keyEn: "This course is organized in seminar format, where active discussion and developing an original research proposal are central.",
          keyEnVi: "Môn học được tổ chức theo hình thức seminar, trong đó thảo luận chủ động và tự xây dựng đề cương nghiên cứu gốc là trọng tâm.",
          grade6Example: "Mọi buổi học (từ Ethics ở Class 1 đến Experimental ở Class 4) đều là 'gạch' xây trực tiếp đề cương lớp 6 'Sentence-Frame Speaking Routine' của chị, chứ không phải học thuộc lòng rời rạc.",
          diagram: {
            type: "flow",
            title: "Lộ trình 5 đầu điểm RMAL (100%)",
            items: [
              { label: "LAD (20%)", sub: "Nhóm • Đã xong ✓", tone: "green" },
              { label: "Abstract (10%)", sub: "250 từ • Hạn 19/12", tone: "coral" },
              { label: "AB (10%)", sub: "Nhóm ≥20 nguồn", tone: "gold" },
              { label: "Presentation (20%)", sub: "14 slide 15' + 10–15' Q&A • 27/12", tone: "teal" },
              { label: "Proposal (40%)", sub: "Trọng tâm • FINAL 18/01/2027", tone: "teal" }
            ]
          }
        },
        recheck: {
          q: "Hạng mục nào sau đây là bài CÁ NHÂN và chiếm tỷ trọng cao nhất trong điểm môn RMAL?",
          options: [
            "Leading Article Discussion (40%)",
            "Individual Research Proposal (40%)",
            "Group Annotated Bibliography (40%)",
            "Individual Research Abstract (30%)"
          ],
          answerIdx: 1,
          explainVi: "Đề cương nghiên cứu cá nhân (Individual Research Proposal) chiếm 40%, cộng với phần thuyết trình 20% là 60% tổng điểm môn."
        },
        selfExplainPrompt: "Vì sao môn này không chấm điểm bài thi cuối kỳ mà xây đề cương từng bước (scaffolded)? Điều này giúp ích gì cho đề tài lớp 6 của chị?",
        cardSeed: {
          term: "research proposal",
          ipa: "/rɪˈsɜːtʃ prəˈpəʊzl/",
          vi: "đề cương nghiên cứu",
          explain: "Văn bản học thuật trình bày rõ vấn đề, tổng quan tài liệu, câu hỏi nghiên cứu, thiết kế, phương pháp thu/phân tích dữ liệu và kết quả dự kiến trước khi tiến hành nghiên cứu.",
          example: "Đề cương lớp 6 của chị trình bày rõ kế hoạch thử nghiệm 10 tuần khung câu nói trước khi xin phép trường thực hiện."
        }
      },
      {
        id: "c1-m2",
        title: "Đạo đức vĩ mô (Macroethics) vs Đạo đức vi mô (Microethics)",
        minutes: 4,
        pretest: {
          q: "Nếu nhà nghiên cứu đã có giấy duyệt của hội đồng đạo đức (IRB) và phiếu đồng thuận ký tên, như vậy đã ĐỦ để giải quyết mọi tình huống đạo đức trên lớp học chưa? Vì sao?",
          keyHint: "Chưa đủ! Giấy tờ là macroethics; ngoài thực địa còn nảy sinh tình huống bất ngờ đòi hỏi microethics."
        },
        lecture: {
          summaryVi: "Đạo đức nghiên cứu dựa trên 3 nguyên tắc nền tảng: tôn trọng con người (respect for persons), tối đa hoá lợi ích – giảm thiểu tác hại (beneficence/non-maleficence), và công bằng (justice). Tuy nhiên khi làm thực tế, ta phải phân biệt rõ hai cấp độ đạo đức.",
          bulletsVi: [
            "<strong>Macroethics (Đạo đức vĩ mô):</strong> Các quy tắc chính thức, phê duyệt của hội đồng đạo đức (IRB/ethics committee), tờ thông tin và phiếu đồng thuận (informed consent). <em>Phê bình:</em> đôi khi quá cứng nhắc, nặng thủ tục để bảo vệ tổ chức nhưng không lường hết tình huống thực địa.",
            "<strong>Microethics (Đạo đức vi mô):</strong> Phán đoán đạo đức linh hoạt ngay tại hiện trường khi tình huống nhạy cảm bất ngờ nảy sinh. <em>Phê bình:</em> thiếu cấu trúc chuẩn hoá và phụ thuộc nhiều vào độ nhạy cảm của cá nhân nhà nghiên cứu.",
            "<strong>Khuyến nghị của môn:</strong> KHÔNG chọn một bỏ một, mà phải <strong>hài hoà (harmonize)</strong> cả hai: tuân thủ nguyên tắc chính thức đồng thời ứng xử tinh tế theo bối cảnh văn hoá địa phương."
          ],
          keyEn: "Researchers need to harmonize formal macroethical principles with flexible, context-sensitive microethical judgment in the field.",
          keyEnVi: "Nhà nghiên cứu cần hài hoà các nguyên tắc đạo đức vĩ mô chính thức với phán đoán đạo đức vi mô linh hoạt và nhạy cảm với bối cảnh ngoài thực địa.",
          grade6Example: "Macroethics ở lớp 6: xin phép hiệu trưởng, lấy chữ ký đồng ý của phụ huynh và mã hoá tệp ghi âm. Microethics: nếu trong buổi thi nói 1-1 có một em lớp 6 bỗng run và bật khóc, chị dừng ghi âm ngay và trấn an em dù phụ huynh đã ký giấy đồng ý.",
          diagram: {
            type: "compare",
            title: "So sánh Macroethics & Microethics",
            items: [
              { label: "Macroethics (Vĩ mô)", sub: "Quy định chính thức, IRB, phiếu consent • Điểm yếu: dễ cứng nhắc, nặng thủ tục", tone: "teal" },
              { label: "Microethics (Vi mô)", sub: "Quyết định tức thời ngoài thực địa theo văn hoá • Điểm yếu: thiếu khung chuẩn, tùy người", tone: "coral" },
              { label: "Hài hoà (Harmonize)", sub: "Vừa giữ chuẩn nguyên tắc, vừa linh hoạt bảo vệ người tham gia", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Phê bình nào sau đây là đúng đối với Macroethics (theo bài giảng Class 1)?",
          options: [
            "Macroethics quá linh hoạt nên không có tiêu chuẩn chung.",
            "Macroethics đôi khi quá cứng nhắc, bảo vệ tổ chức nhưng chưa hướng dẫn đủ cho tình huống bất ngờ ngoài thực địa.",
            "Macroethics chỉ áp dụng cho nghiên cứu định tính.",
            "Macroethics thay thế hoàn toàn nhu cầu phán đoán cá nhân của nhà nghiên cứu."
          ],
          answerIdx: 1,
          explainVi: "Đừng đảo ngược như lỗi tóm tắt tự động! Macroethics dễ bị cứng nhắc/bảo vệ tổ chức; còn thiếu cấu trúc chuẩn và phụ thuộc cá nhân là phê bình của Microethics."
        },
        selfExplainPrompt: "Vì sao phải hài hoà cả macroethics lẫn microethics? Hãy nghĩ một tình huống microethics bất ngờ có thể xảy ra khi chị ghi âm học sinh lớp 6.",
        cardSeed: {
          term: "macroethics vs. microethics",
          ipa: "/ˌmækrəʊˈeθɪks/ vs. /ˌmaɪkrəʊˈeθɪks/",
          vi: "đạo đức vĩ mô vs. đạo đức vi mô",
          explain: "Macroethics là quy trình, giấy phép và nguyên tắc chính thức; microethics là quyết định đạo đức linh hoạt trong từng tình huống cụ thể ngoài thực địa.",
          example: "Xin phép hiệu trưởng & phụ huynh là macroethics; cho HS lớp 6 dừng ghi âm khi em thấy ngại là microethics."
        }
      },
      {
        id: "c1-m3",
        title: "Bài đọc Nguyen (2020): 3 giai đoạn phản tư đạo đức & Gatekeepers",
        minutes: 4,
        pretest: {
          q: "Nếu chị đã được Hiệu trưởng ký giấy đồng ý cho vào trường nghiên cứu, nhưng giáo viên đứng lớp lại từ chối không cho vào lớp đó — chị gặp vấn đề đạo đức gì?",
          keyHint: "Secondary gatekeepers (người giữ cổng trung gian) — giấy phép cấp cao nhất trên giấy không tự động giải quyết hết mọi tầng cho phép thực tế."
        },
        lecture: {
          summaryVi: "Nguyen (2020) phân tích các tình huống đạo đức khi nghiên cứu niềm tin và thực hành phản hồi sửa lỗi nói của giảng viên Việt Nam, tổ chức theo 3 giai đoạn phản tư (reflection) rất đáng học hỏi để áp dụng cho đề cương của chị.",
          bulletsVi: [
            "<strong>1. Trước thực địa (Reflection FOR action):</strong> Xin duyệt đạo đức chính thức (macro), dịch tài liệu sang tiếng Việt phù hợp văn hoá, tính tới hình thức cảm ơn/đáp lại (reciprocity) và tự soi vị thế người trong cuộc (insider).",
            "<strong>2. Trong thực địa (Reflection IN action):</strong> Dù đã có phép từ lãnh đạo cấp cao, vẫn gặp <strong>secondary gatekeeper</strong> (người giữ cổng trung gian) chất vấn. Thầy Minh cũng kể chính thầy từng có phép của hiệu trưởng nhưng giáo viên lớp từ chối! Ngoài ra còn xung đột 3 vai trò: <em>nhà nghiên cứu – đồng nghiệp – bạn bè</em>.",
            "<strong>3. Sau thực địa (Reflection ON action):</strong> Bảo mật danh tính và danh tiếng của trường/người tham gia khi viết báo cáo; diễn đạt kết quả mang tính xây dựng để không gây tổn hại nghề nghiệp; phản hồi ngược lại giúp cải thiện hướng dẫn đạo đức."
          ],
          keyEn: "Permission on paper may look like a one-step process, but fieldwork often involves secondary gatekeepers and tensions between insider roles.",
          keyEnVi: "Sự cho phép trên giấy tờ trông như một bước duy nhất, nhưng ngoài thực địa thường có nhiều tầng người giữ cổng trung gian và căng thẳng giữa các vai trò người trong cuộc.",
          grade6Example: "Chị là giáo viên chủ nhiệm/bộ môn lớp 6 (insider): vừa là cô giáo, vừa là nhà nghiên cứu. Chị cần nói rõ với học sinh và phụ huynh rằng việc tham gia KHÔNG ảnh hưởng điểm số môn tiếng Anh để tránh áp lực quyền lực (power asymmetry).",
          diagram: {
            type: "flow",
            title: "3 giai đoạn phản tư đạo đức (Nguyen, 2020)",
            items: [
              { label: "1. FOR action (Trước)", sub: "Duyệt trường, dịch consent, reciprocity, soi vai insider", tone: "teal" },
              { label: "2. IN action (Trong)", sub: "Secondary gatekeepers, bảo mật, xung đột vai trò", tone: "coral" },
              { label: "3. ON action (Sau)", sub: "Báo cáo xây dựng, bảo vệ danh tiếng, nhật ký phản tư", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Tình huống giảng viên (hoặc giáo viên lớp) không đồng ý dù đã có chữ ký của lãnh đạo trường minh hoạ cho khái niệm nào?",
          options: [
            "Random assignment",
            "Secondary gatekeepers và giới hạn của phê duyệt macroethics",
            "Attrition bias",
            "Statistical significance"
          ],
          answerIdx: 1,
          explainVi: "Quyền tiếp cận thực địa có nhiều tầng thương lượng (secondary gatekeepers); sự đồng ý cấp cao không thể ép buộc cấp trực tiếp nếu muốn tôn trọng nguyên tắc tự nguyện."
        },
        selfExplainPrompt: "Trong vai trò vừa là cô giáo lớp 6 vừa là nhà nghiên cứu (insider), chị có lợi thế gì và rủi ro đạo đức nào cần ghi vào đề cương?",
        cardSeed: {
          term: "secondary gatekeeper",
          ipa: "/ˈsekəndri ˈɡeɪtkiːpə/",
          vi: "người giữ cổng trung gian",
          explain: "Người có quyền kiểm soát thực tế việc tiếp cận lớp học hoặc người tham gia ở cấp trung gian (như tổ trưởng, GVCN) dù đã có phép từ lãnh đạo cấp cao.",
          example: "Dù hiệu trưởng đã duyệt, chị vẫn cần trao đổi và nhận sự đồng thuận của GV dạy lớp so sánh."
        }
      },
      {
        id: "c1-m4",
        title: "Đạo đức nghiên cứu với học sinh lớp 6 (Consent, Assent & Công bằng)",
        minutes: 4,
        pretest: {
          q: "Khi nghiên cứu học sinh lớp 6 (11–12 tuổi), chỉ cần phụ huynh ký phiếu đồng ý là đủ hay cần hỏi thêm chính học sinh? Và lớp so sánh không được học khung câu ngay thì có bất công không?",
          keyHint: "Cần cả Parental Consent (phụ huynh) lẫn Student Assent (học sinh); và giải quyết công bằng bằng delayed treatment (dạy bù cho lớp so sánh sau nghiên cứu)."
        },
        lecture: {
          summaryVi: "Học sinh THCS (11–15 tuổi) là nhóm dễ tổn thương (vulnerable group) và chưa đủ tuổi pháp lý tự ký hợp đồng, nên quy trình đạo đức đòi hỏi bảo vệ hai lớp cùng biện pháp bảo mật nghiêm ngặt.",
          bulletsVi: [
            "<strong>Informed Consent vs. Assent:</strong> Phụ huynh ký <em>informed consent</em> (đồng ý pháp lý); học sinh lớp 6 được giải thích bằng ngôn ngữ dễ hiểu để bày tỏ <em>student assent</em> (đồng thuận tự nguyện của trẻ).",
            "<strong>Không gắn điểm số & Không công khai bài yếu:</strong> Như thầy Minh nhấn mạnh ở Class 1, tuyệt đối không nêu tên công khai bài tốt/bài yếu; điểm kiểm tra nghiên cứu không tính vào điểm học bạ.",
            "<strong>Bảo mật dữ liệu ghi âm (Confidentiality):</strong> Thay tên học sinh bằng mã số (ví dụ S01, S02), lưu tệp ghi âm trong thư mục có mật khẩu.",
            "<strong>Công bằng cho lớp so sánh (Delayed treatment):</strong> Như P&P Ch. 6 (Polio & Gass, 2007) nêu, nếu phương pháp mới có lợi, ta cung cấp routine khung câu cho lớp so sánh sau khi kết thúc hậu kiểm."
          ],
          keyEn: "To protect Grade 6 learners, I will obtain parental consent and student assent, code audio recordings and protect confidentiality, and offer the routine to the comparison class afterwards.",
          keyEnVi: "Để bảo vệ học sinh lớp 6, tôi sẽ xin sự đồng ý của phụ huynh và sự đồng thuận của học sinh, mã hoá tệp ghi âm và cung cấp quy trình khung câu cho lớp so sánh sau nghiên cứu.",
          grade6Example: "Đây chính là đoạn trả lời 'ăn điểm' khi hội đồng hỏi về Ethics trong buổi bảo vệ 27/12 của chị: Hiệu trưởng → Phụ huynh (consent) → HS (assent) → Không tính điểm → Mã hoá ghi âm → Dạy bù cho lớp so sánh.",
          diagram: {
            type: "layers",
            title: "5 lớp lá chắn đạo đức cho đề tài lớp 6 của chị",
            items: [
              { label: "Lớp 1: Phê duyệt nhà trường", sub: "Xin phép Ban giám hiệu & đồng nghiệp", tone: "teal" },
              { label: "Lớp 2: Parental Consent + Student Assent", sub: "Phụ huynh ký đồng ý + HS đồng thuận tự nguyện", tone: "teal" },
              { label: "Lớp 3: Không ảnh hưởng điểm học tập", sub: "Điểm test nghiên cứu tách khỏi điểm môn học", tone: "gold" },
              { label: "Lớp 4: Mã hoá tệp ghi âm", sub: "Ẩn danh ID (S01…), bảo mật thiết bị", tone: "coral" },
              { label: "Lớp 5: Delayed Treatment", sub: "Lớp so sánh được dùng sentence-frame routine sau 10 tuần", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Biện pháp nào giúp xử lý băn khoăn đạo đức rằng 'lớp so sánh bị thiệt vì không được học khung câu trong 10 tuần'?",
          options: [
            "Cho cả hai lớp dùng khung câu ngay từ tuần 1",
            "Không nói cho lớp so sánh biết là có nghiên cứu",
            "Cung cấp sentence-frame routine cho lớp so sánh sau khi hoàn tất thu dữ liệu hậu kiểm (delayed treatment)",
            "Cộng thêm điểm thưởng môn tiếng Anh cho lớp so sánh"
          ],
          answerIdx: 2,
          explainVi: "Delayed treatment (can thiệp trì hoãn cho nhóm so sánh sau khi đo xong) giữ trọn giá trị so sánh khoa học mà vẫn bảo đảm công bằng lợi ích cho học sinh."
        },
        selfExplainPrompt: "Nếu một phụ huynh hỏi: 'Con tôi không tham gia nghiên cứu thì có bị cô trừ điểm hay bị bỏ ra ngoài lớp không?', chị sẽ giải thích thế nào?",
        cardSeed: {
          term: "informed consent vs. assent",
          ipa: "/ɪnˈfɔːmd kənˈsent/ vs. /əˈsent/",
          vi: "đồng ý có hiểu biết (phụ huynh) vs. đồng thuận (học sinh)",
          explain: "Với trẻ em/HS vị thành niên, phụ huynh ký informed consent về mặt pháp lý, còn học sinh tự nguyện bày tỏ assent sau khi hiểu rõ hoạt động.",
          example: "Nghiên cứu lớp 6 của chị cần cả giấy đồng ý của phụ huynh lẫn sự đồng thuận vui vẻ của từng em."
        }
      }
    ]
  },

  /* ==================== CLASS 2 (4 mẩu) ==================== */
  {
    classNum: 2,
    date: "7/11",
    title: "Paradigms, Designs & Research Questions",
    titleVi: "Hệ hình nghiên cứu, Thiết kế & Câu hỏi nghiên cứu",
    readings: "P&P Ch. 1 & Ch. 15; To (2018) — Linguistic complexity of Vietnamese textbooks; Annersten & Wredling (2006)",
    goalVi: "Nắm xương sống logic của mọi nghiên cứu (Method fits Question), phân biệt 4 hệ hình nghiên cứu, tách bạch Problem – Gap – Purpose – RQ và viết được RQ chuẩn.",
    brainDumpKeyPoints: [
      "Xương sống nghiên cứu: Problem → Gap → Purpose/RQ → Design → Data → Analysis → Answer. Nguyên tắc số 1: Method fits Question.",
      "4 hệ hình (Paradigms): Positivism (thực tại khách quan tuyệt đối), Postpositivism (thực tại khách quan nhưng đo không bao giờ hoàn hảo → đề tài chị), Interpretivism/Constructivism (nhiều thực tại kiến tạo xã hội), Pragmatism (thực dụng, ưu tiên câu hỏi → Mixed Methods).",
      "Phân biệt bắt buộc: Research Problem (khó khăn ngoài đời thật) ≠ Research Gap (điều giới nghiên cứu chưa kiểm chứng/chưa biết đủ).",
      "Research Design (kế hoạch tổng thể) ≠ Method (công cụ cụ thể) ≠ Methodology (lý giải vì sao chọn kế hoạch và công cụ đó).",
      "RQ tốt phải: rõ ràng (clear), nghiên cứu được (researchable — tránh từ 'should' mang tính phán xét giá trị), khả thi (feasible), có ý nghĩa (significant) và có đạo đức (ethical)."
    ],
    modules: [
      {
        id: "c2-m1",
        title: "Xương sống nghiên cứu & Nguyên tắc 'Method fits Question'",
        minutes: 4,
        pretest: {
          q: "Theo chị, nhà nghiên cứu nên chọn 'làm định lượng hay định tính' trước, hay đặt Câu hỏi nghiên cứu (RQ) trước? Phân biệt ngắn Design – Method – Methodology.",
          keyHint: "Luôn bắt đầu từ Problem & RQ trước — Method fits Question! Design = bản thiết kế tổng thể; Method = công cụ; Methodology = lý giải logic."
        },
        lecture: {
          summaryVi: "Nghiên cứu (research) là quá trình điều tra có hệ thống (systematic) dựa trên bằng chứng (evidence) để trả lời một câu hỏi cụ thể (research question). Trong RMAL, không có phương pháp nào 'cao cấp hơn' phương pháp nào — chỉ có phương pháp KHỚP với câu hỏi.",
          bulletsVi: [
            "<strong>Xương sống bắt buộc thuộc lòng:</strong> PROBLEM → QUESTION → DESIGN → DATA → ANALYSIS → ANSWER.",
            "<strong>Research Design (Thiết kế):</strong> Bản vẽ kiến trúc tổng thể tạo bằng chứng (VD: quasi-experimental, case study, survey).",
            "<strong>Method (Phương pháp/Công cụ):</strong> Kỹ thuật cụ thể để thu và phân tích dữ liệu (VD: bài thi nói 1-1, phỏng vấn bán cấu trúc, ANCOVA).",
            "<strong>Methodology (Phương pháp luận):</strong> Hệ logic và lý giải (rationale) vì sao các lựa chọn thiết kế/công cụ đó phù hợp với hệ hình và câu hỏi."
          ],
          keyEn: "The golden rule of research methods is that the method must fit the research question, not the other way around.",
          keyEnVi: "Nguyên tắc vàng của phương pháp nghiên cứu là phương pháp phải khớp với câu hỏi nghiên cứu, chứ không làm ngược lại.",
          grade6Example: "Vì RQ của chị hỏi 'tác động (effect)' của 10 tuần routine lên điểm trả lời câu đầy đủ, nên thiết kế quasi-experimental định lượng là khớp nhất — không phải vì định lượng 'oai' hơn định tính.",
          diagram: {
            type: "flow",
            title: "Chuỗi xương sống mọi bài nghiên cứu",
            items: [
              { label: "Problem", sub: "Khó khăn ngoài đời", tone: "coral" },
              { label: "RQ", sub: "Câu hỏi cụ thể", tone: "gold" },
              { label: "Design", sub: "Kế hoạch tổng thể", tone: "teal" },
              { label: "Data & Analysis", sub: "Bằng chứng + xử lý", tone: "teal" },
              { label: "Answer", sub: "Kết luận thận trọng", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Cặp phân biệt nào sau đây CHÍNH XÁC nhất?",
          options: [
            "Method là bản kế hoạch tổng thể; Design là công cụ như phiếu hỏi.",
            "Design là kế hoạch tổng thể; Method là công cụ thu/phân tích dữ liệu; Methodology là lý giải logic cho các lựa chọn đó.",
            "Methodology và Method là hai từ đồng nghĩa hoàn toàn.",
            "Design chỉ dùng trong nghiên cứu định lượng."
          ],
          answerIdx: 1,
          explainVi: "Design = kiến trúc tổng thể (quasi-experiment); Method = công cụ cụ thể (speaking test, ANCOVA); Methodology = lập luận/rationale đứng sau toàn bộ cách làm."
        },
        selfExplainPrompt: "Hãy áp dụng chuỗi Problem → RQ → Design → Method vào chính đề tài lớp 6 của chị bằng 4 dòng ngắn gọn.",
        cardSeed: {
          term: "methodology vs. method",
          ipa: "/ˌmeθəˈdɒlədʒi/ vs. /ˈmeθəd/",
          vi: "phương pháp luận vs. phương pháp/công cụ",
          explain: "Method là kỹ thuật cụ thể thu/xử lý dữ liệu (test, interview); Methodology là logic, cơ sở lý luận giải thích vì sao chọn cách tiếp cận đó.",
          example: "Bài thi nói 1-1 là method; lập luận chọn định lượng hậu thực chứng để kiểm định hiệu quả là methodology."
        }
      },
      {
        id: "c2-m2",
        title: "4 Hệ hình nghiên cứu (Paradigms) — Vì sao đề tài chị là Postpositivism?",
        minutes: 4,
        pretest: {
          q: "Đề tài lớp 6 của chị theo Postpositivism chứ KHÔNG phải Positivism. Chị đoán hai hệ hình này khác nhau ở điểm cốt lõi nào?",
          keyHint: "Positivism tin có thể đo sự thật khách quan tuyệt đối; Postpositivism thừa nhận thực tại tồn tại nhưng phép đo con người KHÔNG bao giờ hoàn hảo, nên luôn giảm sai số và báo cáo giới hạn."
        },
        lecture: {
          summaryVi: "Hệ hình (paradigm) là 'cặp kính triết học' về bản chất thực tại (ontology) và cách ta biết về thực tại đó (epistemology). Hiểu đúng hệ hình giúp chị trả lời trôi chảy câu thầy rất hay hỏi lúc bảo vệ.",
          bulletsVi: [
            "<strong>Positivism (Thực chứng):</strong> Tin có một thực tại khách quan duy nhất, có thể đo chính xác và tìm ra quy luật phổ quát như vật lý/hoá học.",
            "<strong>Postpositivism (Hậu thực chứng — đề tài chị!):</strong> Vẫn tìm xu hướng khách quan và quan hệ nhân quả bằng đo lường, nhưng khiêm tốn thừa nhận trong lớp học con người KHÔNG THỂ đo hoàn hảo tuyệt đối → luôn cố giảm sai số (pre-test, đồng nghiệp chấm mù độc lập, ANCOVA) và nêu rõ giới hạn (threats).",
            "<strong>Interpretivism / Constructivism (Diễn giải / Kiến tạo):</strong> Có nhiều thực tại được kiến tạo qua trải nghiệm xã hội; tập trung hiểu chiều sâu ý nghĩa (thường đi với định tính: ethnography, case study).",
            "<strong>Pragmatism (Thực dụng):</strong> Không cố định một phe, ưu tiên 'cái gì giải quyết tốt câu hỏi thực tiễn' → nền tảng phổ biến của Mixed Methods."
          ],
          keyEn: "My study follows postpositivism because classroom measurement is never perfect, so I aim to reduce error and transparently report limitations.",
          keyEnVi: "Nghiên cứu của tôi theo hậu thực chứng vì đo lường trong lớp học không bao giờ hoàn hảo, nên tôi cố gắng giảm sai số và báo cáo minh bạch các giới hạn.",
          grade6Example: "Nếu thầy hỏi lúc bảo vệ 27/12: 'Why postpositivism, not positivism?', chị trả lời ngay: đo khả năng nói tiếng Anh của HS lớp 6 chịu ảnh hưởng tâm lý, sức khoẻ, người chấm — không thể tuyệt đối như đo cân nặng, nên postpositivism phù hợp nhất.",
          diagram: {
            type: "matrix",
            title: "4 Hệ hình nghiên cứu chủ đạo trong RMAL",
            items: [
              { label: "Positivism", sub: "1 thực tại, đo tuyệt đối, quy luật cứng", tone: "teal" },
              { label: "Postpositivism ★", sub: "Đo có sai số → giảm nhiễu + báo cáo giới hạn (Đề tài chị)", tone: "coral" },
              { label: "Interpretivism", sub: "Nhiều thực tại kiến tạo → hiểu sâu bối cảnh (Định tính)", tone: "gold" },
              { label: "Pragmatism", sub: "Linh hoạt theo vấn đề thực tiễn (Mixed Methods)", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Vì sao một giáo viên làm thí nghiệm lớp học định lượng thường chọn Postpositivism thay vì Positivism thuần tuý?",
          options: [
            "Vì Postpositivism không cần dùng số liệu thống kê.",
            "Vì Postpositivism thừa nhận phép đo hành vi/ngôn ngữ luôn có sai số nên kết luận chỉ mang tính xác suất và cần báo cáo giới hạn.",
            "Vì Positivism chỉ dùng cho phỏng vấn định tính.",
            "Vì Postpositivism không cần biến độc lập hay biến phụ thuộc."
          ],
          answerIdx: 1,
          explainVi: "Postpositivism giữ tinh thần kiểm định khách quan của khoa học nhưng nhận thức rõ giới hạn đo lường ở con người và môi trường lớp học."
        },
        selfExplainPrompt: "Hãy tự giải thích bằng lời của chị (2–3 câu) sự khác nhau giữa Postpositivism và Interpretivism, kèm 1 ví dụ đề tài lớp 6 cho mỗi bên.",
        cardSeed: {
          term: "postpositivism",
          ipa: "/ˌpəʊstˈpɒzətɪvɪzəm/",
          vi: "hậu thực chứng",
          explain: "Hệ hình tin rằng có thể khảo sát quan hệ nhân quả một cách khách quan nhưng phép đo con người không bao giờ hoàn hảo, nên cần kiểm soát sai số và kết luận thận trọng.",
          example: "Đề tài lớp 6 của chị theo postpositivism: dùng pre/post-test, 2 người chấm độc lập (đồng nghiệp chỉ mù lớp/nhóm (không mù đợt thi vì đề A/B khác câu hỏi)), ANCOVA và báo cáo rõ các threats."
        }
      },
      {
        id: "c2-m3",
        title: "Không bao giờ nhầm: Research Problem vs. Research Gap vs. Purpose",
        minutes: 4,
        pretest: {
          q: "Trong bài tự kiểm tra cũ, rất dễ nhầm Problem và Gap. Theo chị, 'Nhiều học sinh lớp 6 chỉ trả lời tiếng Anh bằng 1 từ' là Problem hay Gap?",
          keyHint: "Đó là Research PROBLEM (khó khăn ngoài đời thật). Còn Gap là điều các nghiên cứu trước chưa làm/chưa rõ (VD: Purba & Marsevani 2021 làm ở lớp 7 không có nhóm đối chứng)."
        },
        lecture: {
          summaryVi: "Đây là lỗi nhầm kinh điển ở bậc Thạc sĩ mà cả tài liệu ôn Nguyen (2026) và Dang (2026) đều cảnh báo rất kỹ. Tách rạch ròi 3 khái niệm này giúp phần Introduction của đề cương mạch lạc tức thì.",
          bulletsVi: [
            "<strong>Research Problem (Vấn đề thực tế):</strong> Điều gì ngoài đời thật / trong lớp học đang gặp trục trặc hoặc chưa ổn? <em>VD Nguyen (2026):</em> SV Việt Nam khó thể hiện thái độ/đánh giá trong bài viết. <em>VD đề tài chị:</em> HS lớp 6 hay trả lời cụt 1 từ ('Football.').",
            "<strong>Research Gap (Khoảng trống tri thức):</strong> Các nghiên cứu trước ĐÃ làm gì và VẪN CHƯA kiểm chứng/giải thích đủ điều gì? <em>VD đề tài chị:</em> Nghiên cứu Purba & Marsevani (2021) về sentence starters chỉ làm trên 25 HS lớp 7 và không có nhóm đối chứng → cần rà thêm nghiên cứu liên quan để xác định còn thiếu bằng chứng gì ở HS lớp 6 Việt Nam (một bài chưa đủ để kết luận).",
            "<strong>Research Purpose (Mục đích):</strong> Nghiên cứu này làm gì để lấp khoảng trống đó? (<em>'This study investigates the effect of...'</em>)."
          ],
          keyEn: "A research problem is a real-world difficulty, whereas a research gap is what previous studies have not yet sufficiently examined or tested.",
          keyEnVi: "Vấn đề nghiên cứu là khó khăn ngoài thực tế, trong khi khoảng trống nghiên cứu là điều mà các nghiên cứu trước chưa khảo sát hoặc kiểm chứng đầy đủ.",
          grade6Example: "Mạch Introduction của chị: Territory (nói trọn câu quan trọng cho giao tiếp THCS) → Problem (HS lớp 6 hay đáp 1 từ) → Prior work (Purba & Marsevani 2021) → Gap (chưa có nhóm so sánh, chưa rõ ở lớp 6 VN) → Purpose (kiểm định routine 10 phút trong 10 tuần).",
          diagram: {
            type: "flow",
            title: "Mạch 5 bước viết Introduction chuẩn học thuật",
            items: [
              { label: "1. Territory", sub: "Bối cảnh vì sao chủ đề quan trọng", tone: "teal" },
              { label: "2. Problem", sub: "Khó khăn thật ngoài lớp học", tone: "coral" },
              { label: "3. Prior Work", sub: "Nghiên cứu trước đã biết gì", tone: "teal" },
              { label: "4. Gap", sub: "Nghiên cứu trước còn thiếu gì", tone: "gold" },
              { label: "5. Purpose & RQ", sub: "Nghiên cứu này làm gì để lấp gap", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Câu nào sau đây mô tả đúng một RESEARCH GAP (không phải Problem)?",
          options: [
            "Nhiều học sinh lớp 6 ngại nói tiếng Anh trước lớp.",
            "Học sinh thường quên từ vựng sau kỳ nghỉ hè.",
            "Dù sentence starters đã được thử nghiệm trên 25 HS lớp 7 không có nhóm đối chứng, bằng chứng bán thực nghiệm có nhóm so sánh ở HS lớp 6 Việt Nam vẫn còn hạn chế trong các nghiên cứu đã rà.",
            "Giáo viên THCS có rất ít thời gian chuẩn bị bài giảng."
          ],
          answerIdx: 2,
          explainVi: "Các câu khác đều là khó khăn thực tế (Problem). Chỉ phương án C chỉ ra điều mà tài liệu nghiên cứu trước chưa kiểm chứng đủ (Gap)."
        },
        selfExplainPrompt: "Hãy viết 1 câu nêu Problem và 1 câu nêu Gap cho chính đề tài lớp 6 của chị (bằng tiếng Việt hoặc tiếng Anh).",
        cardSeed: {
          term: "research problem vs. research gap",
          ipa: "/ˈprɒbləm/ vs. /ɡæp/",
          vi: "vấn đề thực tế vs. khoảng trống nghiên cứu",
          explain: "Problem là trục trặc ngoài đời cần hiểu/giải quyết; Gap là phần tri thức mà các nghiên cứu trước chưa làm hoặc làm còn hạn chế.",
          example: "Problem: HS lớp 6 trả lời 1 từ. Gap: Purba & Marsevani (2021) chưa có nhóm đối chứng và chưa thử ở lớp 6 VN."
        }
      },
      {
        id: "c2-m4",
        title: "Viết Câu hỏi nghiên cứu (RQ) tốt & Giả thuyết (H1 / H0)",
        minutes: 4,
        pretest: {
          q: "Sách P&P Ch. 6 đưa ra câu hỏi: 'Có NÊN đưa lớp học ngoại ngữ vào trường học từ sớm không?'. Theo chị, câu này có dùng làm RQ thực nghiệm tốt không? Vì sao?",
          keyHint: "Không! Quá mơ hồ, vô số biến, và từ 'should' (nên) là phán xét giá trị chứ không kiểm định trực tiếp bằng thí nghiệm được."
        },
        lecture: {
          summaryVi: "Một câu hỏi 'nghe hay' ngoài đời chưa chắc là một RQ tốt. Theo P&P Ch. 6 (Gass), RQ trong nghiên cứu thực nghiệm phải dịch được thành hành động đo lường thật.",
          bulletsVi: [
            "<strong>5 tiêu chí của RQ tốt:</strong> (1) <em>Clear</em> (rõ đối tượng, biến số); (2) <em>Researchable</em> (thu bằng chứng trả lời được — tránh câu hỏi đạo lý kiểu 'should'); (3) <em>Feasible</em> (khả thi về thời gian, ngân sách, lớp học); (4) <em>Significant</em> (có ý nghĩa với lĩnh vực); (5) <em>Ethical</em> (không gây hại).",
            "<strong>Giả thuyết (Hypothesis):</strong> Dự đoán có cơ sở từ lý thuyết & tài liệu trước — gồm <em>directional</em> (dự đoán rõ chiều cao hơn/thấp hơn) và <em>non-directional</em> (chỉ dự đoán có khác biệt).",
            "<strong>Giả thuyết không (Null hypothesis — H0):</strong> Phát biểu 'không có khác biệt giữa các nhóm' làm mốc để thống kê kiểm định và bác bỏ (reject H0)."
          ],
          keyEn: "A good research question must be clear, researchable, feasible, significant, and ethical, avoiding vague normative terms like 'should'.",
          keyEnVi: "Một câu hỏi nghiên cứu tốt phải rõ ràng, nghiên cứu được, khả thi, có ý nghĩa và có đạo đức, tránh các từ mang tính phán xét mơ hồ như 'nên'.",
          grade6Example: "RQ của chị đạt đủ 5 tiêu chí: 'What is the effect of a 10-minute sentence-frame speaking routine, used at the start of every English lesson for 10 weeks, on Grade 6 students' ability to answer questions in complete sentences?' — cực rõ thời lượng, đối tượng, IV và DV!",
          diagram: {
            type: "compare",
            title: "So sánh 3 dạng phát biểu giả thuyết",
            items: [
              { label: "Directional H1", sub: "Dự đoán rõ chiều (VD: nhóm routine cao hơn nhóm so sánh)", tone: "green" },
              { label: "Non-directional H1", sub: "Chỉ dự đoán có khác biệt (chưa chắc cao hay thấp hơn)", tone: "gold" },
              { label: "Null Hypothesis (H0)", sub: "Không có khác biệt giữa 2 nhóm — mốc để thống kê kiểm định", tone: "teal" }
            ]
          }
        },
        recheck: {
          q: "Vì sao câu hỏi 'Should schools teach English earlier?' bị đánh giá là KHÔNG phù hợp làm RQ thực nghiệm trong P&P Ch. 6?",
          options: [
            "Vì câu hỏi này quá ngắn.",
            "Vì nó quá mơ hồ, quá nhiều biến và dùng từ 'should' mang tính phán xét giá trị không kiểm chứng trực tiếp được.",
            "Vì trẻ nhỏ không thể tham gia nghiên cứu ngôn ngữ.",
            "Vì câu hỏi này chỉ dùng được cho nghiên cứu hành động."
          ],
          answerIdx: 1,
          explainVi: "Câu hỏi chứa 'should' đòi hỏi phán quyết giá trị/chính sách và thiếu biến số thao tác hoá cụ thể, nên không khả thi cho một nghiên cứu thực nghiệm."
        },
        selfExplainPrompt: "Kiểm tra lại RQ đề tài lớp 6 của chị theo 2 tiêu chí: (1) Feasibility (khả thi trong 10 tuần) và (2) Clear variables (IV, DV là gì?).",
        cardSeed: {
          term: "null hypothesis (H0)",
          ipa: "/nʌl haɪˈpɒθəsɪs/",
          vi: "giả thuyết không",
          explain: "Giả thuyết mặc định cho rằng không có sự khác biệt hay mối liên hệ nào giữa các nhóm; thống kê kiểm định xem bằng chứng có đủ mạnh để bác bỏ H0 hay không.",
          example: "H0 của đề tài chị: Không có khác biệt về điểm trả lời câu đầy đủ giữa hai lớp sau khi kiểm soát điểm pre-test."
        }
      }
    ]
  },

  /* ==================== CLASS 3 (4 mẩu) ==================== */
  {
    classNum: 3,
    date: "14/11",
    title: "Quantitative & Qualitative Designs",
    titleVi: "Thiết kế Định lượng & Định tính",
    readings: "P&P Ch. 2–3; Dang (2026) — EFL reading anxiety (Vietnam); Nguyen & Hamid (2019) — Ethnic minority students",
    goalVi: "Phân biệt bản chất định lượng vs định tính, hiểu sâu bài Dang (2026), nắm 4 tiêu chí độ đáng tin (trustworthiness) của định tính và 5 phần chuẩn của Abstract (Rubric 3).",
    brainDumpKeyPoints: [
      "Định lượng (Quantitative): thường diễn dịch (theory-then-research), dữ liệu số, mẫu lớn hơn, tìm xu hướng/quan hệ/tác động, đánh giá bằng reliability & validity.",
      "Định tính (Qualitative): thường quy nạp (research-then-theory), dữ liệu chữ/lời/quan sát, mẫu nhỏ có chủ đích, hiểu sâu bối cảnh, đánh giá bằng trustworthiness.",
      "4 tiêu chí Trustworthiness (Lincoln & Guba): Credibility (tin cậy nội tại), Dependability (ổn định quy trình), Confirmability (trung thực/ít thiên vị), Transferability (khả năng chuyển giao nhờ mô tả dày).",
      "Dang (2026): thiết kế explanatory sequential mixed methods (715 SV khảo sát EFA/PCA → 4 yếu tố; 11 SV phỏng vấn đến data saturation → bổ sung text length, distractions và triệu chứng cơ thể; đề xuất thang cường độ mới).",
      "Abstract 250 từ (Rubric 3) cần đủ 5 phần: Problem/background, Literature/gap, Method, Expected results, Implications."
    ],
    modules: [
      {
        id: "c3-m1",
        title: "Định lượng vs. Định tính: Diễn dịch, Quy nạp & Khi nào chọn bên nào",
        minutes: 4,
        pretest: {
          q: "Có người nói 'Nghiên cứu định tính là nghiên cứu KHÔNG dùng bất kỳ con số nào, còn định lượng là nghiên cứu tốt hơn'. Chị thấy nhận định này đúng hay sai?",
          keyHint: "Sai cả hai vế! Định tính vẫn có thể đếm tần suất mã hoá (như 166 đơn vị mã hoá cảm xúc tiêu cực trong Dang 2026), và không bên nào 'tốt hơn' — tuỳ câu hỏi (bao nhiêu/tác động vs vì sao/trải nghiệm thế nào)."
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 2–3 và Ch. 6 (Larsen-Freeman & Long, 1991), định lượng và định tính khác nhau từ logic tư duy (diễn dịch vs quy nạp), loại dữ liệu đến mục tiêu kết luận — nhưng ranh giới ngày nay linh hoạt và bổ trợ nhau.",
          bulletsVi: [
            "<strong>Định lượng (Quantitative — thường Deductive / Theory-then-research):</strong> Bắt đầu từ lý thuyết/giả thuyết → đo bằng con số (điểm test, thang Likert) → phân tích thống kê → hướng tới khái quát hoá (generalizability).",
            "<strong>Định tính (Qualitative — thường Inductive / Research-then-theory):</strong> Bắt đầu từ hiện trường/dữ liệu mở (phỏng vấn, quan sát, nhật ký) → mã hoá tìm chủ đề/lý thuyết nổi lên → hướng tới hiểu sâu và mô tả dày (thick description).",
            "<strong>Điểm mạnh & giới hạn:</strong> Định lượng thấy bức tranh rộng và kiểm định hiệu quả nhưng dễ bỏ sót lý do sâu xa; định tính chạm tới chiều sâu trải nghiệm nhưng khó khái quát thống kê ra toàn quần thể."
          ],
          keyEn: "Quantitative research typically tests hypotheses deductively using numerical data, while qualitative research inductively explores rich meanings in context.",
          keyEnVi: "Nghiên cứu định lượng thường kiểm định giả thuyết theo hướng diễn dịch bằng dữ liệu số, còn nghiên cứu định tính khám phá quy nạp các ý nghĩa phong phú trong bối cảnh.",
          grade6Example: "Muốn đo 'routine 10 tuần có làm điểm nói câu đầy đủ tăng hơn lớp so sánh không?' → Định lượng (đề tài chị). Muốn hiểu 'HS lớp 6 cảm thấy gì trong đầu khi cô gọi đứng lên nói?' → Định tính.",
          diagram: {
            type: "compare",
            title: "Đối chiếu nhanh Định lượng vs. Định tính",
            items: [
              { label: "Quantitative (Định lượng)", sub: "Diễn dịch • Số liệu/điểm • Mẫu lớn hơn • Reliability & Validity • Generalizability", tone: "teal" },
              { label: "Qualitative (Định tính)", sub: "Quy nạp • Lời nói/quan sát • Mẫu nhỏ có chủ đích • Trustworthiness • Transferability", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Theo Larsen-Freeman & Long (1991) trích trong P&P Ch. 6, tiếp cận 'research-then-theory' (làm nghiên cứu trước rồi hình thành lý thuyết từ dữ liệu) được gọi là gì?",
          options: [
            "Diễn dịch (Deductive)",
            "Quy nạp (Inductive)",
            "Bán thực nghiệm (Quasi-experimental)",
            "Thao tác hoá (Operationalization)"
          ],
          answerIdx: 1,
          explainVi: "Quy nạp (inductive) đi từ dữ liệu/quan sát cụ thể lên khái niệm/lý thuyết; diễn dịch (deductive) đi từ lý thuyết xuống kiểm định bằng dữ liệu."
        },
        selfExplainPrompt: "Vì sao đề tài lớp 6 của chị chọn Quantitative thay vì Qualitative? Nếu muốn biến thành Qualitative thì chị sẽ phải đổi RQ như thế nào?",
        cardSeed: {
          term: "inductive vs. deductive",
          ipa: "/ɪnˈdʌktɪv/ vs. /dɪˈdʌktɪv/",
          vi: "quy nạp vs. diễn dịch",
          explain: "Quy nạp đi từ dữ liệu lên lý thuyết (thường ở định tính); diễn dịch đi từ lý thuyết/giả thuyết xuống kiểm định bằng dữ liệu (thường ở thực nghiệm định lượng).",
          example: "Đề tài chị là diễn dịch: xuất phát từ Scaffolding & Swain (1985) để kiểm định tác động của sentence frames."
        }
      },
      {
        id: "c3-m2",
        title: "Phân tích sâu bài đọc Dang (2026) — Reading Anxiety ở SV Việt Nam",
        minutes: 4,
        pretest: {
          q: "Trong bài Dang (2026) về lo âu khi đọc tiếng Anh (ELRA) của 715 SV Việt Nam, chị đoán pha phỏng vấn (11 SV) phát hiện thêm điều gì mới mà bảng hỏi khảo sát chưa bắt hết?",
          keyHint: "Phỏng vấn xác nhận các nguồn chính VÀ phát hiện thêm: độ dài văn bản (text length), sự xao nhãng (distractions), triệu chứng cơ thể (run, chóng mặt), và gợi ý thang cường độ mới."
        },
        lecture: {
          summaryVi: "Dang (2026) là ví dụ mẫu mực cho cách kết hợp điểm mạnh của định lượng (bức tranh rộng) và định tính (giải thích sâu và phát hiện yếu tố ẩn).",
          bulletsVi: [
            "<strong>Thiết kế:</strong> Explanatory sequential mixed methods (QUAN ưu tiên → qual giải thích → tích hợp). Pha 1: lấy mẫu thuận tiện 715 SV hợp lệ (pilot 87 SV; lọc bỏ thiên lệch đồng ý từ 782 phiếu; chạy SPSS 26, loại 3 thang phụ alpha < 0,70; EFA/PCA ra 4 yếu tố giải thích 61,3% phương sai).",
            "<strong>4 yếu tố định lượng & kết quả:</strong> Vấn đề ngôn ngữ văn bản (LTI, mean 3,56 cao nhất), Thi cử (3,51), Chủ đề & chiến lược đọc (RTS, 3,33), Thực hành (HP, 2,86). Đa số ở mức lo âu trung bình.",
            "<strong>Pha 2 định tính:</strong> Lấy mẫu có chủ đích 11 SV (từ chính người đã khảo sát) đến khi bão hoà dữ liệu (data saturation); phân tích chủ đề 6 bước (Braun & Clarke) trên NVivo 14.",
            "<strong>Giá trị gia tăng của QUAL:</strong> Phát hiện thêm 2 nguồn mới (độ dài văn bản, xao nhãng) + triệu chứng cơ thể (chóng mặt, run), đồng thời phát hiện SV dùng từ tăng cường (a bit, very, extremely) → đề xuất thang cường độ semantic differential mới có mức 'not at all'."
          ],
          keyEn: "In Dang (2026), follow-up interviews not only confirmed survey patterns but also identified two additional sources of anxiety, text length and distractions, and also documented physical symptoms.",
          keyEnVi: "Trong Dang (2026), phỏng vấn tiếp theo không chỉ xác nhận kết quả khảo sát mà còn phát hiện thêm hai nguồn lo âu là độ dài văn bản và sự xao nhãng, đồng thời ghi nhận các triệu chứng cơ thể.",
          grade6Example: "Khi dạy đọc lớp 6, bài Dang (2026) nhắc chị 4 biện pháp thực tế theo từng nguồn lo âu: dạy trước từ vựng khó, chia nhỏ đoạn đọc dài, kích hoạt kiến thức nền bằng K-W-L, và cho luyện quiz ngắn có bấm giờ cho quen áp lực.",
          diagram: {
            type: "flow",
            title: "Quy trình 2 pha của Dang (2026)",
            items: [
              { label: "QUAN (N = 715)", sub: "Khảo sát + Pilot 87 → EFA/PCA ra 4 yếu tố, đa số mid anxiety", tone: "teal" },
              { label: "Connecting", sub: "Chọn có chủ đích 11 SV từ mẫu khảo sát, thiết kế câu phỏng vấn", tone: "gold" },
              { label: "QUAL (n = 11)", sub: "Bão hoà dữ liệu + NVivo 14 → thêm text length, distractions, somatic", tone: "coral" },
              { label: "Integration", sub: "Tổng hợp 6 yếu tố ELRA + đề xuất thang cường độ mới", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Vì sao tác giả Dang (2026) dừng phỏng vấn ở sinh viên thứ 11?",
          options: [
            "Vì hết thời gian học kỳ nên không phỏng vấn kịp.",
            "Vì đạt đến bão hoà dữ liệu (data saturation) — không còn thông tin mới xuất hiện.",
            "Vì NVivo 14 chỉ cho nhập tối đa 11 tệp phỏng vấn.",
            "Vì chỉ có 11 sinh viên đạt mức lo âu cao."
          ],
          answerIdx: 1,
          explainVi: "Trong nghiên cứu định tính, data saturation (bão hoà dữ liệu) là tiêu chuẩn phương pháp luận để dừng thu thêm phỏng vấn khi dữ liệu mới không còn mang lại chủ đề hay góc nhìn mới."
        },
        selfExplainPrompt: "Từ ví dụ Dang (2026), hãy giải thích ngắn gọn sự khác nhau giữa lấy mẫu thuận tiện (pha 1) và lấy mẫu có chủ đích (pha 2).",
        cardSeed: {
          term: "data saturation",
          ipa: "/ˈdeɪtə ˌsætʃəˈreɪʃən/",
          vi: "bão hoà dữ liệu",
          explain: "Điểm dừng trong thu thập dữ liệu định tính khi phỏng vấn thêm người mới không còn làm xuất hiện thông tin hay chủ đề mới nào.",
          example: "Dang (2026) dừng ở 11 phỏng vấn sâu khi nhận thấy dữ liệu đã bão hoà."
        }
      },
      {
        id: "c3-m3",
        title: "4 tiêu chí Độ đáng tin (Trustworthiness) trong nghiên cứu Định tính",
        minutes: 4,
        pretest: {
          q: "Nghiên cứu định tính không dùng p-value hay ANCOVA — vậy dựa vào 4 tiêu chí nào (Lincoln & Guba) để chứng minh kết quả định tính đáng tin?",
          keyHint: "Credibility, Dependability, Confirmability, Transferability — tương ứng gần với internal validity, reliability, objectivity, external validity."
        },
        lecture: {
          summaryVi: "Trong nghiên cứu định tính, thay vì dùng bộ tiêu chuẩn đo lường của định lượng (reliability/validity), các nhà nghiên cứu thường dùng khung Trustworthiness (độ đáng tin) gồm 4 trụ cột của Lincoln & Guba — như chính Dang (2026) đã áp dụng.",
          bulletsVi: [
            "<strong>1. Credibility (Độ tin cậy nội tại):</strong> Kết quả có phản ánh chân thực góc nhìn người tham gia không? <em>Cách làm:</em> member-checking (gửi lại bản chép/diễn giải để người tham gia xác nhận), peer debriefing (nhờ đồng nghiệp phản biện), tam giác hoá nguồn.",
            "<strong>2. Transferability (Khả năng chuyển giao):</strong> Người đọc có đủ thông tin để xét xem kết quả có áp dụng được sang bối cảnh của họ không? <em>Cách làm:</em> mô tả dày (thick description) về bối cảnh, người tham gia, quy trình.",
            "<strong>3. Dependability (Tính ổn định/truy vết):</strong> Quy trình nghiên cứu có nhất quán và ghi chép rõ ràng không? <em>Cách làm:</em> audit trail (nhật ký theo dõi mọi quyết định mã hoá).",
            "<strong>4. Confirmability (Tính xác nhận/khách quan tương đối):</strong> Kết quả bắt nguồn từ dữ liệu chứ không phải định kiến chủ quan của nhà nghiên cứu? <em>Cách làm:</em> reflexivity, peer debriefing, dẫn chứng trích dẫn gốc."
          ],
          keyEn: "Qualitative quality is evaluated through trustworthiness: credibility, transferability, dependability, and confirmability.",
          keyEnVi: "Chất lượng nghiên cứu định tính được đánh giá qua độ đáng tin gồm: tính tin cậy nội tại, khả năng chuyển giao, tính ổn định và tính xác nhận.",
          grade6Example: "Nếu một đồng nghiệp làm nghiên cứu định tính về thái độ HS lớp 6 khi học nhóm, chị có thể hỏi phản biện ngay: 'Bạn có làm member-checking hay lưu audit trail để tăng credibility và dependability không?'",
          diagram: {
            type: "matrix",
            title: "4 Trụ cột Trustworthiness (Lincoln & Guba)",
            items: [
              { label: "Credibility", sub: "Phản ánh đúng thực tế? → Member-checking, peer debriefing", tone: "teal" },
              { label: "Transferability", sub: "Áp sang bối cảnh khác? → Thick description (mô tả dày)", tone: "gold" },
              { label: "Dependability", sub: "Quy trình truy vết được? → Audit trail (nhật ký mã hoá)", tone: "coral" },
              { label: "Confirmability", sub: "Từ dữ liệu hay thiên kiến? → Reflexivity, trích dẫn gốc", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Việc nhà nghiên cứu gửi lại phần tóm tắt phỏng vấn cho người tham gia đọc xem mình đã hiểu đúng ý họ chưa (member-checking) chủ yếu giúp tăng tiêu chí nào?",
          options: [
            "Statistical significance",
            "Credibility",
            "Random assignment",
            "Sample size"
          ],
          answerIdx: 1,
          explainVi: "Member-checking kiểm tra xem diễn giải của nhà nghiên cứu có khớp với trải nghiệm thực của người tham gia không → tăng Credibility."
        },
        selfExplainPrompt: "Tại sao nghiên cứu định tính dùng 'Transferability' (khả năng chuyển giao) thay vì tuyên bố 'Generalizability' (khái quát hoá thống kê)?",
        cardSeed: {
          term: "trustworthiness",
          ipa: "/ˈtrʌstwɜːðinəs/",
          vi: "độ đáng tin (nghiên cứu định tính)",
          explain: "Khung đánh giá chất lượng nghiên cứu định tính của Lincoln & Guba gồm 4 tiêu chí: credibility, transferability, dependability và confirmability.",
          example: "Dang (2026) dùng peer debriefing, member-checking và mô tả dày để bảo đảm trustworthiness cho 11 cuộc phỏng vấn."
        }
      },
      {
        id: "c3-m4",
        title: "Chiến lược tìm tài liệu & Cấu trúc 5 phần của Abstract (Rubric 3)",
        minutes: 4,
        pretest: {
          q: "Hạn nộp Abstract 250 từ là 19/12 (Class 9). Chị nhớ Rubric 3 yêu cầu Abstract phải có đủ 5 mảnh thông tin nào không?",
          keyHint: "1. Problem/Context, 2. Literature/Gap, 3. Method (design, participants, instruments, analysis), 4. Expected results, 5. Implications."
        },
        lecture: {
          summaryVi: "Class 3 còn dạy hai kỹ năng sống còn cho bài nộp của chị: đặt tiêu chí chọn/loại tài liệu (inclusion/exclusion criteria) khi làm Literature Review và giải phẫu Abstract 250 từ.",
          bulletsVi: [
            "<strong>Tìm tài liệu có chiến lược:</strong> Dùng từ khoá đồng nghĩa + toán tử Boolean (AND, OR, NOT) như <em>('sentence frames' OR 'sentence starters') AND ('speaking' OR 'oral') AND ('EFL' OR 'secondary')</em>; đặt rõ tiêu chí chọn (inclusion: nghiên cứu thực nghiệm, học sinh EFL) và loại (exclusion: không liên quan kỹ năng nói).",
            "<strong>5 mảnh bắt buộc của Abstract (Rubric 3 — ≤250 từ):</strong> (1) <em>Problem</em> (~40 từ); (2) <em>Literature & Gap</em> (~35 từ); (3) <em>Method</em> (~90 từ — phần dày nhất: design, 2 lớp 6, routine 10 tuần, pre/post 1-1, ANCOVA); (4) <em>Expected results</em> (~45 từ — dùng hedging!); (5) <em>Implications</em> (~40 từ).",
            "<strong>Mẹo viết Abstract cho đề cương (chưa thu dữ liệu):</strong> Dùng thì tương lai / thận trọng (<em>will examine, is expected to, may contribute</em>), KHÔNG viết như thể đã có kết quả thật."
          ],
          keyEn: "A strong 250-word proposal abstract concisely integrates the problem, literature gap, methodology, expected results, and pedagogical implications.",
          keyEnVi: "Một bản tóm tắt đề cương 250 từ tốt sẽ kết nối súc tích vấn đề, khoảng trống tài liệu, phương pháp, kết quả dự kiến và hàm ý sư phạm.",
          grade6Example: "Chị mở ngay 'Công cụ đếm từ Abstract' ở cuối trang Hôm nay để dán bản nháp của mình, kiểm tra ≤250 từ và tick đủ 5 ô Rubric 3 trước 19/12!",
          diagram: {
            type: "flow",
            title: "Phân bổ ngân sách 250 từ cho Abstract Rubric 3",
            items: [
              { label: "1. Problem", sub: "~40 từ • HS lớp 6 đáp 1 từ", tone: "coral" },
              { label: "2. Lit & Gap", sub: "~35 từ • Thiếu nhóm đối chứng", tone: "gold" },
              { label: "3. Method", sub: "~90 từ • Quasi, 2 lớp, ANCOVA", tone: "teal" },
              { label: "4. Expected", sub: "~45 từ • Dùng hedging", tone: "teal" },
              { label: "5. Implications", sub: "~40 từ • Gợi ý dạy nói THCS", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Khi viết mục Expected Results trong Abstract cho một bản ĐỀ CƯƠNG (proposal chưa thu dữ liệu), cách diễn đạt nào chuẩn học thuật nhất?",
          options: [
            "The results proved that sentence frames doubled Grade 6 speaking scores.",
            "It is expected that the experimental class will show greater gains in complete-sentence answers after controlling for pre-test scores.",
            "This study found p = .001 for all students.",
            "Không cần viết Expected Results vì chưa làm nghiên cứu."
          ],
          answerIdx: 1,
          explainVi: "Proposal chưa thu dữ liệu nên phải dùng ngôn ngữ dự kiến thận trọng (hedging: 'It is expected that...', 'may...'); tuyệt đối không bịa số liệu p-value."
        },
        selfExplainPrompt: "Thử phác thảo 1 câu tiếng Anh ngắn cho phần Expected Results hoặc Implications trong Abstract đề tài lớp 6 của chị.",
        cardSeed: {
          term: "inclusion & exclusion criteria",
          ipa: "/ɪnˈkluːʒn/ & /ɪkˈskluːʒn kraɪˈtɪəriə/",
          vi: "tiêu chí chọn vào & tiêu chí loại ra",
          explain: "Quy tắc minh bạch xác định nghiên cứu nào được đưa vào tổng quan tài liệu (hoặc người tham gia nào được đưa vào mẫu) và trường hợp nào bị loại.",
          example: "Chỉ chọn các bài nghiên cứu có bằng chứng thực nghiệm về sentence frames/starters trong dạy nói EFL."
        }
      }
    ]
  },

  /* ==================== CLASS 4 (5 mẩu — trọng tâm đề tài chị!) ==================== */
  {
    classNum: 4,
    date: "29/11",
    title: "Experimental & Quasi-Experimental Design",
    titleVi: "Thiết kế Thực nghiệm & Bán thực nghiệm (Trọng tâm đề tài chị)",
    readings: "P&P Ch. 6 (Gass); M&R Ch. 11 (Rogers & Révész); Nguyen (2026) — Appraisal instruction (Bài nhóm chị dẫn!)",
    goalVi: "Làm chủ hoàn toàn thiết kế bán thực nghiệm của chính đề tài lớp 6: biến số, thao tác hoá, intact classes, các dạng thiết kế thực nghiệm, validity/reliability/ANCOVA và phản biện mức Thạc sĩ.",
    brainDumpKeyPoints: [
      "Biến số: IV (nguyên nhân được thao tác), DV (kết quả được đo), Extraneous/Confounding (biến nhiễu chưa kiểm soát), Moderator (biến làm thay đổi độ mạnh quan hệ IV→DV). Operationalization = dịch khái niệm trừu tượng thành thước đo cụ thể.",
      "Đường ranh lớn nhất: True experiment có phân bổ ngẫu nhiên vào điều kiện ở cấp cá nhân hoặc cụm/lớp; Quasi-experiment thiếu phân bổ ngẫu nhiên. Intact classes tự nó không quyết định loại thiết kế.",
      "5 thiết kế trong M&R Ch. 11: Pretest–Posttest (+ delayed posttest), Time-series (nhiều điểm đo theo dõi đường phát triển), Latin-square (xoay vòng thứ tự chống order effect), Repeated-measures (cùng người qua nhiều điều kiện), Factorial (≥2 IV, xét main effect + interaction).",
      "Validity & Reliability: Reliability (nhất quán — ICC, intrarater) là điều kiện cần nhưng chưa đủ cho Validity (đo đúng & kết luận đúng). Internal validity (nhân quả chặt) đánh đổi với External/Ecological validity (giống lớp học thật).",
      "Thống kê cốt lõi: p < .05 KHÔNG có nghĩa '95% chắc chắn can thiệp là nguyên nhân'; cần báo cáo Effect size; ANCOVA so sánh post-test sau khi kiểm soát pre-test (covariate). Nguyen (2026) & Đề tài lớp 6 của chị đều dùng quasi-experimental + ANCOVA."
    ],
    modules: [
      {
        id: "c4-m1",
        title: "Biến số (IV, DV, Confounding, Moderator) & Thao tác hoá (Operationalization)",
        minutes: 4,
        pretest: {
          q: "Trong đề tài lớp 6 của chị, 'khả năng trả lời câu đầy đủ' là khái niệm trừu tượng — chị đã 'thao tác hoá' (operationalize) nó thành điểm số cụ thể thế nào? Và trình độ tiếng Anh ban đầu của HS đóng vai trò biến gì?",
          keyHint: "Operationalize DV: thang điểm 0–30 (10 câu hỏi nói 1-1, mỗi câu 0–3 điểm, không cho xem khung câu). Trình độ ban đầu = confounding variable (kiểm soát bằng pre-test + ANCOVA)."
        },
        lecture: {
          summaryVi: "P&P Ch. 6 và M&R Ch. 11 nhấn mạnh rằng xác định và thao tác hoá biến là phần khó nhưng quyết định nhất của thực nghiệm. Nếu không rõ thao tác gì và đo bằng dấu hiệu nào, nghiên cứu sẽ mơ hồ.",
          bulletsVi: [
            "<strong>IV (Independent Variable):</strong> Biến nhà nghiên cứu chủ động thao tác (can thiệp/treatment). <em>Đề tài chị:</em> có hay không routine 10 phút khung câu.",
            "<strong>DV (Dependent Variable):</strong> Kết quả chịu tác động và được đo lường. <em>Đề tài chị:</em> điểm trả lời câu đầy đủ (0–30 điểm, 10 câu × 0–3).",
            "<strong>Extraneous & Confounding Variable:</strong> Biến ngoại lai không được kiểm soát (ví dụ trong P&P Ch. 6: nghiên cứu tô đỏ ngữ pháp nhưng quên kiểm tra người tham gia bị mù màu!). Nếu nó biến thiên song hành với IV, nó trở thành biến gây nhiễu (confounder) làm hỏng kết luận nhân quả.",
            "<strong>Moderating Variable (M&R Ch. 11):</strong> Biến làm thay đổi độ mạnh/hướng quan hệ IV→DV (VD: trí nhớ làm việc ảnh hưởng mức người học hưởng lợi từ phản hồi sửa lỗi).",
            "<strong>Operationalization:</strong> Biến khái niệm trừu tượng ('chú ý', 'học được', 'nói trọn câu') thành quy trình và thước đo quan sát được."
          ],
          keyEn: "Operationalization translates an abstract construct into a concrete, measurable procedure, while controlling extraneous variables protects causal inference.",
          keyEnVi: "Thao tác hoá chuyển một khái niệm trừu tượng thành quy trình đo lường cụ thể, còn kiểm soát biến ngoại lai giúp bảo vệ suy luận nhân quả.",
          grade6Example: "Trong đề tài chị: IV = Sentence-frame routine (10 phút đầu tiết × 10 tuần); DV = điểm câu đầy đủ 0–30; Confounding chính = trình độ đầu vào (xử lý bằng pre-test + ANCOVA); Extraneous = lịch học, vắng mặt, sự kiện trường (ghi trong teaching log).",
          diagram: {
            type: "flow",
            title: "Bản đồ biến số đề tài lớp 6 của chị",
            items: [
              { label: "IV (Can thiệp)", sub: "Routine khung câu 10'/tiết (10 tuần)", tone: "teal" },
              { label: "DV (Đo lường)", sub: "Điểm câu đầy đủ 0–30 (nói 1-1 ghi âm)", tone: "green" },
              { label: "Confounding", sub: "Trình độ ban đầu → Pre-test + ANCOVA", tone: "coral" },
              { label: "Extraneous", sub: "Vắng mặt, sự kiện → Teaching log", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Trong ví dụ ở P&P Ch. 6, nhà nghiên cứu tô chữ màu đỏ để thu hút chú ý vào ngữ pháp nhưng quên kiểm tra người tham gia có bị mù màu không. 'Mù màu' trong ví dụ đó là loại biến gì?",
          options: [
            "Dependent variable (DV)",
            "Extraneous / uncontrolled variable có nguy cơ gây nhiễu",
            "Null hypothesis",
            "Delayed post-test"
          ],
          answerIdx: 1,
          explainVi: "Mù màu là biến ngoại lai chưa được kiểm soát (extraneous variable), có thể ảnh hưởng trực tiếp đến việc người tham gia có nhìn thấy can thiệp hay không."
        },
        selfExplainPrompt: "Vì sao trong bài thi nói 1-1 ở hậu kiểm, chị KHÔNG cho học sinh lớp 6 nhìn bảng khung câu? Điều này liên quan gì đến việc đo đúng DV?",
        cardSeed: {
          term: "operationalization",
          ipa: "/ˌɒpəˌreɪʃənəlaɪˈzeɪʃən/",
          vi: "thao tác hoá biến số",
          explain: "Quá trình chuyển một khái niệm trừu tượng (như 'chú ý', 'năng lực nói') thành định nghĩa làm việc và phép đo cụ thể quan sát được.",
          example: "Chị thao tác hoá 'nói câu đầy đủ' bằng điểm 0–30 trên 10 câu hỏi nói 1-1 không nhìn khung câu."
        }
      },
      {
        id: "c4-m2",
        title: "True vs. Quasi-Experiment, Intact Classes & Control vs. Comparison Group",
        minutes: 4,
        pretest: {
          q: "Đề tài lớp 6 của chị có bốc thăm xem lớp 6A hay 6B sẽ nhận routine khung câu. Vậy đề tài chị là True Experiment hay Quasi-Experiment? Và lớp kia gọi là Control group hay Comparison group thì chuẩn hơn?",
          keyHint: "BRIEF đang gọi đề tài là QUASI-EXPERIMENT. Tuy nhiên, bốc thăm lớp là ngẫu nhiên hoá cấp cụm; không thể chỉ dựa vào việc không chia từng HS để phân loại. Cần xác nhận cách gọi với thầy. Lớp warm-up thường là nhóm so sánh."
        },
        lecture: {
          summaryVi: "M&R Ch. 11 (Rogers & Révész) chỉ rõ đường ranh giữa các thiết kế can thiệp và giải thích vì sao nghiên cứu lớp học thật thường chủ động chấp nhận quasi-experiment.",
          bulletsVi: [
            "<strong>True Experiment:</strong> Thao tác IV + đo DV + có nhóm đối chứng + <strong>phân bổ ngẫu nhiên vào điều kiện ở cấp cá nhân hoặc cụm/lớp (random assignment)</strong>. Đây là 'chuẩn vàng' cho suy luận nhân quả nhưng thường bất khả thi trong trường phổ thông.",
            "<strong>Quasi-Experiment (Bán thực nghiệm):</strong> Có can thiệp nhưng <strong>thiếu phân bổ ngẫu nhiên vào điều kiện</strong> — thường dùng <em>intact classes</em>. Nếu bốc thăm lớp nhận can thiệp thì đó là ngẫu nhiên hoá cấp cụm; cần phân biệt với thiết kế không ngẫu nhiên và kiểm tra cách gọi trong tài liệu môn.",
            "<strong>Pre-experimental:</strong> Chỉ có 1 nhóm trước–sau, KHÔNG có nhóm đối chứng hay so sánh (như Purba & Marsevani 2021) → suy luận nhân quả rất yếu.",
            "<strong>Control Group vs. Comparison Group:</strong> Control group thuần tuý chỉ làm pre/post, không nhận can thiệp; Comparison group nhận một hoạt động giảng dạy thay thế/bình thường (business-as-usual) trong cùng thời lượng — rất phù hợp và công bằng trong lớp học thật.",
            "<strong>Random Assignment ≠ Random Sampling:</strong> Random assignment = chia người đã có vào các nhóm điều kiện (bảo vệ internal validity); Random sampling = chọn mẫu đại diện từ quần thể (bảo vệ external validity)."
          ],
          keyEn: "The course brief calls this study quasi-experimental. However, randomly assigning whole classes is cluster randomization, so I need to clarify the label with my instructor. The comparison class receives regular warm-ups for the same duration.",
          keyEnVi: "BRIEF gọi nghiên cứu là bán thực nghiệm. Tuy nhiên, bốc thăm cả lớp là ngẫu nhiên hoá cấp cụm nên cần xác nhận cách gọi với thầy. Nhóm so sánh thực hiện warm-up thường cùng thời lượng.",
          grade6Example: "Khi hội đồng hỏi: 'Why didn't you randomly assign individual students?', chị đáp: tách học sinh khỏi lớp cố định sẽ phá vỡ thời khoá biểu và nhà trường không cho phép; dùng 2 intact classes có giá trị sinh thái (ecological validity) cao hơn.",
          diagram: {
            type: "compare",
            title: "3 Mức độ thiết kế can thiệp (M&R Ch. 11)",
            items: [
              { label: "Pre-experimental", sub: "1 nhóm O–X–O, không có nhóm so sánh (VD: Purba & Marsevani 2021)", tone: "coral" },
              { label: "Quasi-experimental ★", sub: "2 lớp intact + bốc thăm lớp + comparison group (Đề tài chị & Nguyen 2026)", tone: "gold" },
              { label: "True experimental", sub: "Phân bổ ngẫu nhiên từng cá nhân vào EG/CG (VD: Peters & Webb 2018)", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Điểm khác biệt cốt lõi nhất giữa Random Sampling và Random Assignment là gì?",
          options: [
            "Random sampling dùng cho định tính; random assignment dùng cho định lượng.",
            "Random sampling chọn người tham gia từ quần thể vào mẫu; random assignment chia những người đã có vào các nhóm điều kiện.",
            "Hai thuật ngữ này có nghĩa giống hệt nhau.",
            "Random assignment chỉ dùng khi có hơn 500 học sinh."
          ],
          answerIdx: 1,
          explainVi: "Random sampling giúp mẫu đại diện quần thể (external validity); Random assignment giúp các nhóm tương đương trước can thiệp (internal validity)."
        },
        selfExplainPrompt: "Vì sao trong đề tài lớp 6, chị cho lớp so sánh vẫn làm warm-up thường đúng 10 phút thay vì bỏ trống 10 phút? Điều đó kiểm soát yếu tố nhiễu nào?",
        cardSeed: {
          term: "comparison group vs. control group",
          ipa: "/kəmˈpærɪsn ɡruːp/ vs. /kənˈtrəʊl ɡruːp/",
          vi: "nhóm so sánh vs. nhóm đối chứng thuần tuý",
          explain: "Control group thuần tuý chỉ làm pre/post không nhận hoạt động nào; Comparison group nhận giảng dạy thông thường hoặc can thiệp khác để so sánh công bằng trong lớp học.",
          example: "Lớp 6 so sánh của chị học warm-up bình thường cùng 10 phút để tránh nhiễu do khác biệt thời lượng học."
        }
      },
      {
        id: "c4-m3",
        title: "5 Kiến trúc thiết kế thực nghiệm phổ biến (M&R Ch. 11)",
        minutes: 4,
        pretest: {
          q: "Thiết kế Pretest–Posttest giống 'chụp 2 tấm ảnh trước và sau'. Theo chị, thiết kế nào giống 'quay video nhiều thời điểm' và thiết kế nào chuyên dùng để xoay vòng thứ tự bài test chống hiệu ứng thứ tự?",
          keyHint: "Time-series (chuỗi thời gian) theo dõi đường phát triển qua nhiều lần đo; Latin-square xoay vòng thứ tự chống order effect."
        },
        lecture: {
          summaryVi: "Rogers & Révész (M&R Ch. 11) giới thiệu 5 kiểu kiến trúc thực nghiệm giúp nhà nghiên cứu chọn đúng công cụ theo câu hỏi và điều kiện thực tế:",
          bulletsVi: [
            "<strong>1. Pretest–Posttest Control/Comparison Group (O–X–O vs. O––O):</strong> Phổ biến nhất. Pretest kiểm tra mốc đầu, posttest đo tác động ngay, <em>delayed posttest</em> đo độ bền dài hạn. <em>Rủi ro:</em> pretest có thể gây hiệu ứng kiểm tra (testing/sensitization) và 2 nhóm nói chuyện với nhau (contamination/diffusion).",
            "<strong>2. Time-Series Design (Chuỗi thời gian):</strong> Đo lặp nhiều lần trước và sau can thiệp (VD: Ishida 2004, 4 người học tiếng Nhật). Thấy rõ đường phát triển và xu hướng nền, nhưng tốn công nên mẫu thường rất nhỏ (external validity thấp).",
            "<strong>3. Latin-Square Design (Hình vuông Latin):</strong> Xoay vòng thứ tự nhiệm vụ/đề thi giữa các nhóm sao cho mỗi nhiệm vụ xuất hiện ở mọi vị trí đúng 1 lần → đối cân bằng (counterbalancing) hiệu ứng mệt mỏi/luyện tập (order effect).",
            "<strong>4. Repeated-Measures (Within-participants):</strong> Cùng một nhóm trải qua mọi điều kiện (VD: Rogers & Cheung 2018 học từ cách 1 ngày vs 8 ngày). Tiết kiệm người và khử khác biệt cá nhân, nhưng dễ dính order/carryover effect.",
            "<strong>5. Factorial Design (Thiết kế nhân tố, VD 2×2):</strong> Có từ 2 IV trở lên (factors) → kiểm tra cả tác động riêng (<em>main effect</em>) lẫn tác động kết hợp (<em>interaction effect</em>, như Zalbidea 2017: viết/nói × đơn giản/phức tạp)."
          ],
          keyEn: "While pretest–posttest designs are most common, time-series track trajectories, Latin-square counterbalances order effects, and factorial designs test interactions.",
          keyEnVi: "Trong khi thiết kế tiền–hậu kiểm phổ biến nhất, chuỗi thời gian theo dõi tiến trình, hình vuông Latin đối cân bằng hiệu ứng thứ tự, còn thiết kế nhân tố kiểm tra tương tác.",
          grade6Example: "Trong đề tài lớp 6 của chị, để giảm testing effect (học sinh thuộc đề pre-test), chị dùng 2 đề nói song song (parallel forms A & B) tương đương độ khó — đây là cách kiểm soát rất chắc theo M&R Ch. 11!",
          diagram: {
            type: "compare",
            title: "Chọn nhanh 5 kiến trúc thực nghiệm",
            items: [
              { label: "Pretest–Posttest", sub: "O–X–O • So sánh trước–sau (+ delayed posttest)", tone: "teal" },
              { label: "Time-Series", sub: "O1–O4 → X → O5–O8 • Nhìn đường phát triển, mẫu nhỏ", tone: "gold" },
              { label: "Latin-Square", sub: "Xoay vòng thứ tự đề/nhiệm vụ chống order effect", tone: "coral" },
              { label: "Repeated & Factorial", sub: "Cùng người qua điều kiện; hoặc ≥2 IV tìm interaction", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Một nhà nghiên cứu muốn kiểm tra liệu tác động của 'nhiệm vụ đơn giản vs phức tạp' có KHÁC NHAU giữa 'nói' và 'viết' hay không (2 biến độc lập). Thiết kế nào phù hợp nhất?",
          options: [
            "One-group pre-experimental design",
            "2 × 2 Factorial design",
            "Cross-sectional survey",
            "Ethnography"
          ],
          answerIdx: 1,
          explainVi: "Factorial design (2×2) cho phép xem cả hiệu ứng chính của từng IV lẫn hiệu ứng tương tác (interaction effect) giữa hai IV."
        },
        selfExplainPrompt: "Theo M&R Ch. 11, nếu sau này chị làm luận văn rộng hơn từ đề tài lớp 6, thêm một Delayed Post-test sau 4 tuần sẽ giúp chị trả lời thêm câu hỏi gì?",
        cardSeed: {
          term: "counterbalancing (Latin-square)",
          ipa: "/ˌkaʊntəˈbælənsɪŋ/",
          vi: "đối cân bằng thứ tự (hình vuông Latin)",
          explain: "Kỹ thuật xoay vòng thứ tự bài kiểm tra hoặc điều kiện giữa các nhóm để giảm thiên lệch do mệt mỏi hoặc quen bài (order/practice effect).",
          example: "Nếu kiểm tra 2 dạng câu hỏi ở lớp 6, nửa lớp làm dạng A trước, nửa lớp làm dạng B trước."
        }
      },
      {
        id: "c4-m4",
        title: "Validity, Reliability & Đọc đúng Thống kê (p-value, Effect size, ANCOVA)",
        minutes: 4,
        pretest: {
          q: "Câu nói 'p < .05 nghĩa là có 95% khả năng can thiệp của tôi là nguyên nhân làm tăng điểm' có chính xác về mặt thống kê không? Và vì sao chị dùng ANCOVA thay vì t-test thường?",
          keyHint: "Cẩn thận! p < .05 KHÔNG có nghĩa '95% can thiệp là nguyên nhân'; nó chỉ cho biết nếu H0 và mô hình đúng thì xác suất có thống kê bằng hoặc cực đoan hơn giá trị quan sát < 5%. ANCOVA cần thiết vì 2 lớp intact có thể lệch trình độ từ đầu!"
        },
        lecture: {
          summaryVi: "Đọc hiểu độ tin cậy, tính giá trị và ý nghĩa con số thống kê là 'vũ khí' giúp chị vừa viết Method thuyết phục vừa không bao giờ nói quá (overclaim).",
          bulletsVi: [
            "<strong>Reliability (Độ tin cậy — tính nhất quán):</strong> Đo lặp lại hoặc 2 người chấm có cho điểm khớp nhau không? <em>Interrater reliability</em> (giữa 2 người chấm, đo bằng ICC) và <em>Intrarater</em> (1 người chấm lại 2 lần). Reliability là điều kiện CẦN nhưng CHƯA ĐỦ cho Validity (cân luôn sai +2kg rất ổn định nhưng sai sự thật!).",
            "<strong>Validity (Tính giá trị — đo đúng & kết luận đúng):</strong> Gồm <em>Content</em> (đủ phạm vi), <em>Face</em> (nhìn có hợp lý), <em>Construct</em> (chạm đúng khái niệm sâu), <em>Criterion/Predictive</em>, và hai trụ cột lớn: <strong>Internal validity</strong> (kết luận nhân quả có vững không, có loại trừ alternative explanations không) vs. <strong>External / Ecological validity</strong> (khái quát ra lớp thật đến đâu — luôn có sự đánh đổi!).",
            "<strong>Thống kê ở mức hiểu bản chất:</strong> <em>p-value < .05</em> chỉ cho câu trả lời có/không về ý nghĩa thống kê và phụ thuộc mạnh vào cỡ mẫu; <em>p > .05</em> KHÔNG chứng minh hai nhóm 'giống hệt nhau'. <strong>Effect size</strong> (VD: partial η², Cohen's d) mới cho biết hiệu ứng LỚN cỡ nào. <strong>Type I error (α):</strong> bác bỏ nhầm H0; <strong>Type II error (β):</strong> bỏ sót hiệu ứng thật.",
            "<strong>ANCOVA:</strong> So sánh điểm post-test của 2 nhóm sau khi 'trừ/kiểm soát' chênh lệch điểm pre-test (covariate) — cực hợp với 2 lớp intact!"
          ],
          keyEn: "Reliability is necessary but not sufficient for validity, and effect sizes should be reported alongside p-values to show the magnitude of an effect.",
          keyEnVi: "Độ tin cậy là điều kiện cần nhưng chưa đủ cho tính giá trị, và kích thước hiệu ứng cần được báo cáo cùng giá trị p để cho thấy độ lớn của tác động.",
          grade6Example: "Trong đề tài chị: 2 người chấm độc lập (đồng nghiệp chỉ mù lớp/nhóm (không mù đợt thi vì đề A/B khác câu hỏi), chị Hồng nêu hạn chế nhận giọng ở Limitations) + tính ICC (≥ .75) bảo vệ Reliability; kiểm tra nói không cho nhìn khung câu + pilot ở ~10 HS lớp 6 khác bảo vệ Construct/Content Validity; chạy ANCOVA + báo cáo effect size trong JASP giúp xử lý chênh lệch đầu vào giữa 2 lớp 6.",
          diagram: {
            type: "compare",
            title: "Cân bằng Internal Validity vs. External Validity",
            items: [
              { label: "Internal Validity", sub: "Tin chắc IV gây ra DV? • Tăng nhờ: pre-test, nhóm so sánh, 2 đề song song, ANCOVA", tone: "teal" },
              { label: "External / Ecological", sub: "Đúng với lớp học thật & trường khác? • Tăng nhờ: lớp học tự nhiên, mô tả kỹ để replication", tone: "gold" },
              { label: "p-value + Effect size", sub: "p-value: dữ liệu cực đoan đến đâu nếu H0 đúng? • Effect size: chênh lệch lớn cỡ nào?", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Vì sao trong nghiên cứu bán thực nghiệm dùng 2 lớp nguyên vẹn (intact classes), ANCOVA thường được ưu tiên hơn independent-samples t-test trên điểm post-test?",
          options: [
            "Vì ANCOVA không cần bài kiểm tra pre-test.",
            "Vì ANCOVA cho phép so sánh điểm post-test giữa hai nhóm trong khi kiểm soát thống kê chênh lệch điểm pre-test ban đầu (covariate).",
            "Vì ANCOVA luôn cho ra p < .05.",
            "Vì t-test chỉ dùng được cho dữ liệu định tính."
          ],
          answerIdx: 1,
          explainVi: "Hai lớp nguyên vẹn hầu như luôn có chút chênh lệch trình độ từ đầu; ANCOVA đưa điểm pre-test làm covariate để so sánh công bằng hơn."
        },
        selfExplainPrompt: "Hãy tự nói ngắn gọn (1–2 câu) để trả lời hội đồng: 'Why do you use ANCOVA instead of an independent t-test, and why do you need two independent raters (with a blind colleague)?'",
        cardSeed: {
          term: "ANCOVA (Analysis of Covariance)",
          ipa: "/ænˈkəʊvə/",
          vi: "phân tích hiệp phương sai",
          explain: "Phép kiểm định thống kê so sánh điểm hậu kiểm giữa các nhóm sau khi kiểm soát (loại trừ ảnh hưởng của) một biến đồng biến như điểm tiền kiểm.",
          example: "Chị dùng ANCOVA trong JASP với điểm pre-test làm covariate để so sánh 2 lớp 6."
        }
      },
      {
        id: "c4-m5",
        title: "Bài đọc Nguyen (2026) & Phản biện thiết kế mức Thạc sĩ",
        minutes: 4,
        pretest: {
          q: "Trong bài Nguyen (2026) mà nhóm chị dẫn ở Class 4: Appraisal Framework là lý thuyết (theory) hay can thiệp (intervention)? Hãy nêu 1 điểm mạnh và 1 mối lo ngại phương pháp của bài đó.",
          keyHint: "Appraisal là framework lý thuyết (nhánh Interpersonal của SFL: Attitude & Graduation); còn các hoạt động dạy viết 10 tuần là intervention. Mạnh: có pre/post, nhóm đối chứng, cùng GV. Lo ngại: intact classes không random assignment, cùng đề pre/post dễ practice effect, 60 SV ở 1 trường."
        },
        lecture: {
          summaryVi: "Nguyen (2026) minh hoạ trọn vẹn cầu nối Theory → Pedagogy → Quasi-experimental Method, đồng thời là tấm gương để chị soi và nâng cấp đề cương lớp 6 của chính mình.",
          bulletsVi: [
            "<strong>Lớp nội dung (Theory — SFL & Appraisal):</strong> Appraisal phát triển siêu chức năng <em>Interpersonal</em> gồm 3 hệ: <strong>Attitude</strong> (Affect = cảm xúc ❤️, Judgement = đánh giá người 👤, Appreciation = đánh giá vật/hiện tượng 📘), <strong>Graduation</strong> (Force = độ mạnh/số lượng, Focus = độ sắc/mờ ranh giới) và <strong>Engagement</strong> (quản lý tiếng nói/lập trường). Bài tập trung vào Attitude + Graduation.",
            "<strong>Framework ≠ Intervention:</strong> Framework là hệ khái niệm phân tích; Intervention là chuỗi dạy học cụ thể (giải thích đơn giản + phân tích bài mẫu + luyện câu/đoạn + peer feedback + viết và sửa bài).",
            "<strong>Lớp phương pháp (Method):</strong> 60 SV năm hai ĐH Thương Mại (B1+), 2 lớp intact (30 EG / 30 CG), cùng 1 GV, 12 tuần (Tuần 1 pre-test → Tuần 2–11 EG học 1 giờ/tuần Appraisal, CG học giáo trình thường → Tuần 12 post-test cùng chủ đề + bảng hỏi cho EG). Chấm bài viết theo rubric (2 người chấm, tính ICC), phân tích t-test, MANOVA, ANCOVA, Pearson r.",
            "<strong>Phản biện mức Thạc sĩ:</strong> <em>Điểm mạnh:</em> có nhóm đối chứng, pre-test, cùng GV. <em>Lo ngại:</em> không phân bổ ngẫu nhiên cá nhân (intact classes), dùng cùng một đề pre/post có nguy cơ practice effect, mẫu 60 SV tại 1 trường khó khái quát rộng → kết luận nhân quả cần thận trọng."
          ],
          keyEn: "A theoretical framework is not the same as an intervention; Nguyen (2026) operationalized Attitude and Graduation into a 10-week quasi-experimental writing intervention.",
          keyEnVi: "Khung lý thuyết không đồng nhất với can thiệp; Nguyen (2026) đã chuyển hoá Attitude và Graduation thành một can thiệp dạy viết bán thực nghiệm kéo dài 10 tuần.",
          grade6Example: "Rút kinh nghiệm trực tiếp từ Nguyen (2026): Đề tài lớp 6 của chị khắc phục lỗi 'cùng đề pre/post' bằng cách dùng <strong>2 đề nói song song</strong> để tránh hiệu ứng quen đề (testing/practice effect)!",
          diagram: {
            type: "flow",
            title: "So sánh cấu trúc Nguyen (2026) vs. Đề tài Pinky",
            items: [
              { label: "Lý thuyết", sub: "Nguyen: Appraisal (SFL) • Chị: Scaffolding + Swain (1985)", tone: "teal" },
              { label: "Thiết kế", sub: "Đều là Quasi-experiment, 2 lớp intact, 10 tuần can thiệp", tone: "gold" },
              { label: "Điểm nâng cấp của chị", sub: "Dùng 2 đề song song (giảm practice effect) + đồng nghiệp chấm mù ICC ≥ .75", tone: "green" },
              { label: "Giới hạn chung", sub: "Mẫu 1 trường, không random cá nhân → kết luận thận trọng", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Trong hệ thống Attitude của Appraisal Framework, câu 'This reading passage is well-organized and useful' thuộc loại nào?",
          options: [
            "Affect (cảm xúc cá nhân)",
            "Judgement (đánh giá phẩm chất/hành vi con người)",
            "Appreciation (đánh giá sự vật, văn bản, hiện tượng)",
            "Engagement (trích dẫn tiếng nói khác)"
          ],
          answerIdx: 2,
          explainVi: "Mẹo nhớ nhanh: Affect = Trái tim (cảm xúc) ❤️; Judgement = Con người/hành vi 👤; Appreciation = Sự vật/văn bản/bài học 📘 ('passage is well-organized and useful')."
        },
        selfExplainPrompt: "Nêu 1 điểm giống và 1 điểm cải tiến giữa thiết kế đề tài lớp 6 của chị với nghiên cứu của Nguyen (2026).",
        cardSeed: {
          term: "Attitude (Affect / Judgement / Appreciation)",
          ipa: "/ˈætɪtjuːd/",
          vi: "hệ thống Thái độ trong khung Appraisal",
          explain: "Gồm 3 nhánh đánh giá: Affect (cảm xúc), Judgement (đánh giá con người/hành vi) và Appreciation (đánh giá sự vật/văn bản/hiện tượng).",
          example: "I feel anxious (Affect); She is diligent (Judgement); The lesson is practical (Appreciation)."
        }
      }
    ]
  },

  /* ==================== CLASS 5 (4 mẩu) ==================== */
  {
    classNum: 5,
    date: "5/12",
    title: "Survey Design, Sampling & Literature Review",
    titleVi: "Thiết kế Khảo sát, Lấy mẫu & Tổng quan tài liệu",
    readings: "P&P Ch. 5; Trang (2025) — Validation of Vietnamese learning investment questionnaire; Nundy et al. (2022); King (2010)",
    goalVi: "Hiểu cách thiết kế bảng hỏi không mắc bẫy thiên lệch, phân biệt các kỹ thuật lấy mẫu, nắm pilot test & Cronbach's alpha, và viết Literature Review tổng hợp + APA 7 chuẩn.",
    brainDumpKeyPoints: [
      "Survey (khảo sát) thu dữ liệu tự báo cáo (niềm tin, thái độ, thói quen) trên mẫu lớn; gồm cross-sectional (1 thời điểm) và longitudinal (nhiều thời điểm). Lưu ý: dữ liệu tự báo cáo ≠ hành vi thực tế và KHÔNG chứng minh nhân quả.",
      "Thiết kế câu hỏi phải tránh: câu hỏi kép (double-barreled), câu dẫn dắt (leading), thuật ngữ khó hiểu; cẩn thận thiên lệch đồng ý (acquiescence bias) và xu hướng chọn giữa (central tendency bias).",
      "Lấy mẫu xác suất (Probability: ngẫu nhiên đơn, phân tầng, cụm) giúp khái quát tốt hơn; Lấy mẫu phi xác suất (Non-probability: thuận tiện/convenience, có chủ đích/purposive, quả cầu tuyết/snowball) phổ biến trong giáo dục nhưng giới hạn khái quát.",
      "Kiểm định công cụ khảo sát: Pilot test (thử nghiệm thí điểm) + Cronbach's alpha (độ nhất quán nội tại, thường ≥ 0,70) + phân tích nhân tố (EFA/CFA như Trang 2025 & Dang 2026).",
      "Literature Review phải tổng hợp theo CHỦ ĐỀ (thematic synthesis), chỉ ra đồng thuận–mâu thuẫn–khoảng trống, KHÔNG liệt kê tóm tắt từng bài rời rạc. Annotated Bibliography = tóm tắt + đánh giá + mức liên quan, định dạng APA 7."
    ],
    modules: [
      {
        id: "c5-m1",
        title: "Thiết kế Khảo sát (Survey) & Các bẫy thiên lệch trong bảng hỏi",
        minutes: 4,
        pretest: {
          q: "Nếu chị phát bảng hỏi cho HS lớp 6 có câu: 'Em có thích học nói tiếng Anh và làm bài tập ngữ pháp không?' (1–5), câu hỏi này mắc lỗi thiết kế kinh điển nào?",
          keyHint: "Double-barreled question (câu hỏi kép — gộp 2 ý 'nói' và 'ngữ pháp' vào 1 câu khiến HS thích cái này mà ghét cái kia không biết chọn thế nào)!"
        },
        lecture: {
          summaryVi: "Khảo sát (P&P Ch. 5) cực mạnh để nắm bức tranh rộng về thái độ, động lực, niềm tin của hàng trăm người học, nhưng chất lượng dữ liệu phụ thuộc hoàn toàn vào câu chữ và thang đo của bảng hỏi.",
          bulletsVi: [
            "<strong>Cross-sectional vs. Longitudinal:</strong> Cắt ngang (hỏi 1 lần như chụp ảnh) vs. Dọc theo thời gian (hỏi lặp nhiều lần để thấy sự thay đổi).",
            "<strong>3 lỗi viết câu hỏi cần tránh:</strong> (1) <em>Double-barreled</em> (hỏi 2 chuyện trong 1 câu); (2) <em>Leading question</em> (dẫn dắt kiểu 'Bạn có đồng ý rằng phương pháp tuyệt vời này giúp ích không?'); (3) <em>Ambiguous wording</em> (từ mơ hồ như 'thường xuyên' không rõ mấy lần/tuần).",
            "<strong>Các thiên lệch phản hồi (Response biases):</strong> <em>Social desirability</em> (trả lời cho đẹp lòng cô giáo), <em>Acquiescence bias</em> (thiên lệch cứ bấm đồng ý hàng loạt — như 67 phiếu bị loại trong Dang 2026), <em>Central tendency bias</em> (chọn toàn mức giữa '3 – bình thường').",
            "<strong>Giới hạn của Survey:</strong> Tự báo cáo phản ánh điều người học <em>nghĩ/nói</em> chứ chưa chắc là năng lực thực tế; khảo sát 1 thời điểm chỉ thấy tương quan, KHÔNG chứng minh nhân quả."
          ],
          keyEn: "Survey questionnaires capture broad patterns of attitudes and beliefs, but poorly worded items and response biases can threaten measurement validity.",
          keyEnVi: "Bảng hỏi khảo sát nắm bắt được xu hướng rộng về thái độ và niềm tin, nhưng câu hỏi diễn đạt kém và thiên lệch phản hồi có thể đe doạ giá trị đo lường.",
          grade6Example: "Chính vì bảng hỏi tự báo cáo dễ bị học sinh lớp 6 chọn 'cho vừa lòng cô' (social desirability), nên đề tài của chị đo năng lực nói bằng <strong>bài thi nói 1-1 ghi âm</strong> (performance test) chứ không chỉ hỏi các em 'em có thấy mình nói tốt hơn không?'.",
          diagram: {
            type: "matrix",
            title: "4 Bẫy cần tránh khi làm bảng hỏi Survey",
            items: [
              { label: "Double-barreled", sub: "Gộp 2 ý trong 1 câu → tách thành 2 mục riêng", tone: "coral" },
              { label: "Leading / Loaded", sub: "Gợi ý đáp án mong muốn → viết trung tính", tone: "coral" },
              { label: "Acquiescence Bias", sub: "Bấm đồng ý hàng loạt → lọc phiếu & trộn câu đảo chiều", tone: "gold" },
              { label: "Social Desirability", sub: "Trả lời đẹp lòng GV → ẩn danh, không chấm điểm", tone: "teal" }
            ]
          }
        },
        recheck: {
          q: "Câu hỏi khảo sát 'Em có thấy các bài học tiếng Anh vừa thú vị vừa dễ hiểu không?' mắc lỗi nào sau đây?",
          options: [
            "Double-barreled question (gộp hai khái niệm vào một câu)",
            "Random sampling error",
            "Maturation threat",
            "Intercoder disagreement"
          ],
          answerIdx: 0,
          explainVi: "'Thú vị' và 'dễ hiểu' là hai khía cạnh khác nhau; gộp chung làm câu trả lời không giải mã được."
        },
        selfExplainPrompt: "Hãy sửa câu hỏi lỗi 'Em có thấy giờ học tiếng Anh lớp 6 vừa vui vừa dễ nhớ từ vựng không?' thành 2 câu khảo sát rõ ràng, trung tính.",
        cardSeed: {
          term: "acquiescence & social desirability bias",
          ipa: "/ˌækwiˈesəns/ & /ˌsəʊʃl dɪˌzaɪərəˈbɪləti ˈbaɪəs/",
          vi: "thiên lệch đồng ý & thiên lệch đẹp lòng xã hội",
          explain: "Acquiescence là thói quen bấm 'đồng ý' hàng loạt bất kể nội dung; Social desirability là xu hướng trả lời theo điều người khác/giáo viên mong đợi thay vì sự thật.",
          example: "HS lớp 6 dễ chấm 5/5 vì ngại cô buồn → cần ẩn danh hoặc đo trực tiếp bằng bài nói 1-1."
        }
      },
      {
        id: "c5-m2",
        title: "Kỹ thuật Lấy mẫu (Probability vs. Non-probability Sampling)",
        minutes: 4,
        pretest: {
          q: "Đề tài lớp 6 của chị chọn 2 lớp ở chính trường chị đang dạy. Đó là kỹ thuật lấy mẫu gì (Probability hay Non-probability, tên cụ thể là gì)? Và hệ quả lên khả năng khái quát hoá là gì?",
          keyHint: "Non-probability convenience sampling (lấy mẫu thuận tiện) → khả thi cao nhưng chỉ khái quát thận trọng sang các lớp 6 có bối cảnh tương tự, không khái quát cho toàn quốc."
        },
        lecture: {
          summaryVi: "Cách chị chọn người tham gia (sampling) quyết định trực tiếp đến <strong>External validity</strong> (kết quả mở rộng được tới ai). Trong RMAL, có 2 họ lấy mẫu lớn:",
          bulletsVi: [
            "<strong>1. Probability Sampling (Lấy mẫu xác suất — mọi người trong quần thể đều có cơ hội biết trước để được chọn):</strong> <em>Simple random</em> (bốc thăm ngẫu nhiên đơn), <em>Stratified</em> (phân tầng theo khối/giới tính rồi chọn ngẫu nhiên), <em>Cluster</em> (chọn ngẫu nhiên cả cụm trường/lớp). Mạnh về khái quát hoá nhưng tốn kém và khó xin phép.",
            "<strong>2. Non-probability Sampling (Phi xác suất — rất phổ biến trong giáo dục):</strong> <em>Convenience</em> (thuận tiện — lớp mình đang dạy, như đề tài chị và pha 1 Dang 2026), <em>Purposive</em> (có chủ đích — chọn người giàu thông tin nhất, như 11 phỏng vấn pha 2 Dang 2026), <em>Snowball</em> (quả cầu tuyết — người trước giới thiệu người sau cho nhóm khó tiếp cận).",
            "<strong>Nguyên tắc vàng khi viết Proposal:</strong> Dùng convenience sampling KHÔNG sai trong giáo dục, miễn là chị gọi đúng tên, giải thích lý do thực tiễn và thừa nhận trung thực giới hạn khái quát hoá."
          ],
          keyEn: "Non-probability convenience sampling is practical in classroom research, provided the researcher transparently acknowledges its limits for generalizability.",
          keyEnVi: "Lấy mẫu thuận tiện phi xác suất có tính thực tiễn cao trong nghiên cứu lớp học, miễn là nhà nghiên cứu thừa nhận minh bạch giới hạn khái quát hoá của nó.",
          grade6Example: "Trong phần Participants của đề cương: chị nêu rõ 'non-probability convenience sampling' gồm 2 lớp 6 nguyên vẹn tại 1 trường THCS, mô tả rõ sĩ số, độ tuổi, nền tảng học tập để người đọc tự đánh giá mức tương đồng.",
          diagram: {
            type: "compare",
            title: "2 Họ lấy mẫu chính trong nghiên cứu",
            items: [
              { label: "Probability (Xác suất)", sub: "Simple random • Stratified • Cluster → Mạnh khái quát thống kê", tone: "teal" },
              { label: "Non-probability (Phi xác suất)", sub: "Convenience ★ (đề tài chị) • Purposive (định tính) • Snowball", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Một nghiên cứu định tính muốn phỏng vấn sâu 8 giáo viên tiếng Anh có trên 10 năm kinh nghiệm dạy vùng sâu. Kỹ thuật lấy mẫu nào phù hợp nhất?",
          options: [
            "Simple random sampling toàn tỉnh",
            "Purposive sampling (lấy mẫu có chủ đích)",
            "Latin-square sampling",
            "Cluster sampling"
          ],
          answerIdx: 1,
          explainVi: "Purposive sampling chọn có chủ đích những người có đặc điểm/trải nghiệm giàu thông tin nhất cho câu hỏi nghiên cứu."
        },
        selfExplainPrompt: "Nếu hội đồng hỏi: 'Mẫu của chị chỉ là convenience sampling ở 1 trường, vậy nghiên cứu này còn giá trị gì không?', chị sẽ bảo vệ thế nào?",
        cardSeed: {
          term: "convenience vs. purposive sampling",
          ipa: "/kənˈviːniəns/ vs. /ˈpɜːpəsɪv ˈsɑːmplɪŋ/",
          vi: "lấy mẫu thuận tiện vs. lấy mẫu có chủ đích",
          explain: "Convenience chọn người dễ tiếp cận (lớp sẵn có); Purposive chủ động chọn người có tiêu chí/kinh nghiệm giàu thông tin nhất cho câu hỏi nghiên cứu.",
          example: "Đề tài lớp 6 chị dùng convenience sampling (2 lớp tại trường); phỏng vấn pha 2 của Dang (2026) dùng purposive sampling."
        }
      },
      {
        id: "c5-m3",
        title: "Pilot Testing, Cronbach's Alpha & Thẩm định thang đo (Trang, 2025)",
        minutes: 4,
        pretest: {
          q: "Trước khi thu dữ liệu chính thức (bảng hỏi hoặc đề thi nói lớp 6), tại sao phải làm Pilot test (thử nghiệm thí điểm)? Và hệ số Cronbach's alpha dùng để kiểm tra điều gì?",
          keyHint: "Pilot test giúp phát hiện câu hỏi mơ hồ, thời lượng bất hợp lý và chỉnh sửa trước khi chạy thật. Cronbach's alpha kiểm tra độ nhất quán nội tại (internal consistency) của các mục trong cùng thang đo."
        },
        lecture: {
          summaryVi: "Một bảng hỏi hay một bài kiểm tra mới dịch/mới soạn không bao giờ nên mang dùng ngay. Bài đọc Trang (2025 — thẩm định bảng hỏi tiếng Việt về 'English learning investment' ở SV đại học) và Dang (2026) cho thấy quy trình chuẩn hoá công cụ bài bản.",
          bulletsVi: [
            "<strong>Pilot Testing (Thử nghiệm thí điểm):</strong> Chạy thử trên một nhóm nhỏ tương đồng (KHÔNG nằm trong mẫu chính) để rà: từ ngữ có dễ hiểu không, mất bao nhiêu phút, hướng dẫn có rõ không. (VD: Dang 2026 pilot trên 87 SV; chị sẽ pilot đề thi nói ở một lớp 6 khác!).",
            "<strong>Cronbach's Alpha (α):</strong> Đo <em>internal consistency</em> — các câu hỏi trong cùng một nhóm (subscale) trả lời nhất quán với nhau đến đâu. Alpha cao chưa chứng minh thang đo đúng khái niệm (độ giá trị cần bằng chứng riêng). Ngưỡng chấp nhận phổ biến thường là α ≥ 0,70 (như Dang 2026 loại 3 thang phụ có alpha dưới 0,70).",
            "<strong>Thẩm định thang đo khi chuyển ngữ (Trang, 2025):</strong> Dịch từ tiếng Anh sang tiếng Việt không chỉ dịch chữ — cần rà tương đương văn hoá, pilot và kiểm tra cấu trúc nhân tố (EFA/CFA) để bảo đảm thang đo có <em>construct validity</em> trong bối cảnh Việt Nam."
          ],
          keyEn: "Pilot testing identifies unclear items and procedural flaws early, while Cronbach's alpha checks the internal consistency of multi-item scales.",
          keyEnVi: "Thử nghiệm thí điểm phát hiện sớm các mục mơ hồ và lỗi quy trình, trong khi hệ số Cronbach's alpha kiểm tra độ nhất quán nội tại của thang đo nhiều mục.",
          grade6Example: "Chị dự kiến pilot đề thi nói 1-1 và bảng tiêu chí chấm 0–3 điểm ở một lớp 6 khác (không thuộc 2 lớp nghiên cứu) để chắc chắn 10 câu hỏi vừa sức HS lớp 6 và 2 giám khảo chấm ăn khớp (ICC cao) trước khi thu dữ liệu thật.",
          diagram: {
            type: "flow",
            title: "Quy trình chuẩn bị công cụ đo đáng tin",
            items: [
              { label: "1. Thiết kế / Chuyển ngữ", sub: "Bám construct & lý thuyết", tone: "teal" },
              { label: "2. Chuyên gia rà soát", sub: "Kiểm tra content & face validity", tone: "gold" },
              { label: "3. Pilot Test", sub: "Thử nhóm tương đồng ngoài mẫu chính", tone: "coral" },
              { label: "4. Kiểm độ tin cậy", sub: "Cronbach's α (survey) / ICC (chấm nói)", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Trong một bảng hỏi khảo sát, hệ số Cronbach's alpha được dùng để kiểm tra điều gì?",
          options: [
            "Sự khác biệt trung bình giữa nhóm thực nghiệm và đối chứng",
            "Độ nhất quán nội tại (internal consistency) giữa các câu hỏi thuộc cùng một thang đo",
            "Tỷ lệ học sinh vắng mặt trong nghiên cứu",
            "Mức độ đồng thuận giữa các phụ huynh"
          ],
          answerIdx: 1,
          explainVi: "Cronbach's alpha đánh giá xem các mục (items) trong cùng một thang phụ có nhất quán với nhau khi đo cùng một khái niệm hay không."
        },
        selfExplainPrompt: "Nếu chị làm pilot test đề thi nói 10 câu cho HS lớp 6 ở một lớp khác, chị sẽ kiểm tra 3 điều cụ thể nào trước khi chốt đề chính thức?",
        cardSeed: {
          term: "pilot test & Cronbach's alpha",
          ipa: "/ˈpaɪlət test/ & /ˈkrɒnbɑːks ˈælfə/",
          vi: "thử nghiệm thí điểm & hệ số nhất quán nội tại",
          explain: "Pilot test là chạy thử quy trình/công cụ trên nhóm nhỏ trước khi làm thật; Cronbach's alpha đo mức độ các câu hỏi trong cùng thang khảo sát ăn khớp với nhau (thường mong ≥ 0,70).",
          example: "Chị pilot đề nói 1-1 ở một lớp 6 khác để rà độ khó và thời lượng trước khi pre-test."
        }
      },
      {
        id: "c5-m4",
        title: "Viết Tổng quan tài liệu (Lit Review) theo chủ đề & APA 7",
        minutes: 4,
        pretest: {
          q: "Lỗi phổ biến nhất khiến phần Literature Review bị điểm thấp là gì: (A) Thiếu trích dẫn, hay (B) Tóm tắt kiểu 'tác giả A nói X, tác giả B nói Y, tác giả C nói Z' không có sự kết nối?",
          keyHint: "Lỗi (B) — kiểu 'danh sách đi chợ' (annotated list) thay vì tổng hợp theo chủ đề (thematic synthesis) dẫn tới Research Gap!"
        },
        lecture: {
          summaryVi: "Class 5 gắn trực tiếp với bài tập lớn Proposal (Literature Review) và Annotated Bibliography (AB — 10% điểm). Hiểu rõ sự khác nhau giữa Lit Review và AB giúp chị làm gọn cả hai bài.",
          bulletsVi: [
            "<strong>Literature Review = Tổng hợp theo chủ đề (Thematic Synthesis):</strong> Nhóm các nghiên cứu theo ý lớn (VD: 1. Lý thuyết Scaffolding & Swain's Output; 2. Khó khăn nói trọn câu ở HS EFL nhỏ tuổi; 3. Nghiên cứu về sentence frames/starters → chỉ ra Gap). Trong 1 đoạn văn thường đối chiếu 2–3 tác giả (so sánh điểm giống, khác, hạn chế).",
            "<strong>Annotated Bibliography (AB — King, 2010):</strong> Mỗi mục gồm: (1) Trích dẫn chuẩn APA 7; (2) 2–3 câu tóm tắt nội dung/phương pháp; (3) Đánh giá ngắn điểm mạnh/yếu; (4) Nêu rõ nguồn này đóng góp gì cho đề tài của nhóm (≥20 nguồn/nhóm, mỗi bạn 7–8 nguồn).",
            "<strong>Chuẩn APA 7 cần nhớ nhanh:</strong> Trong bài: 1–2 tác giả ghi đủ (<em>Purba & Marsevani, 2021</em> trong ngoặc; <em>Purba and Marsevani (2021)</em> ngoài ngoặc); ≥3 tác giả dùng ngay <em>et al.</em> (<em>Wood et al., 1976</em>). Cuối bài: sắp xếp theo chữ cái họ tác giả, thụt lề treo (hanging indent), in nghiêng tên sách/tạp chí."
          ],
          keyEn: "An effective literature review synthesizes studies thematically to build a logical argument toward the research gap, rather than summarizing articles one by one.",
          keyEnVi: "Một tổng quan tài liệu hiệu quả tổng hợp các nghiên cứu theo chủ đề để dựng lập luận hướng tới khoảng trống nghiên cứu, chứ không tóm tắt rời rạc từng bài một.",
          grade6Example: "Literature Review của chị chia 3 mảng rõ: (1) Scaffolding (Wood et al., 1976) & Comprehensible Output (Swain, 1985); (2) Thách thức nói câu đầy đủ ở EFL lớp 6; (3) Can thiệp sentence frames/starters (Purba & Marsevani, 2021) → dẫn tự nhiên vào RQ của chị!",
          diagram: {
            type: "compare",
            title: "Phân biệt Literature Review vs. Annotated Bibliography",
            items: [
              { label: "Literature Review (trong Proposal)", sub: "Viết liền mạch theo CHỦ ĐỀ • So sánh nhiều nguồn trong 1 đoạn • Chốt ra Research Gap", tone: "teal" },
              { label: "Annotated Bibliography (10% nhóm)", sub: "Liệt kê từng nguồn theo A–Z chuẩn APA 7 • Mỗi nguồn: Tóm tắt + Đánh giá + Liên quan gì", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Theo chuẩn APA ấn bản 7 (APA 7th edition), khi trích dẫn trong ngoặc một bài báo có 5 tác giả (Dinh, Trinh, Duong, Vo, & Nguyen, 2025) NGAY LẦN ĐẦU TIÊN, cách viết nào đúng?",
          options: [
            "(Dinh, Trinh, Duong, Vo, & Nguyen, 2025)",
            "(Dinh et al., 2025)",
            "(Dinh and colleagues, 2025)",
            "(Dinh, 2025)"
          ],
          answerIdx: 1,
          explainVi: "Khác với APA 6, trong APA 7 mọi tài liệu từ 3 tác giả trở lên đều viết rút gọn 'et al.' ngay từ lần trích dẫn đầu tiên!"
        },
        selfExplainPrompt: "Hãy kiểm tra nhanh 3 mảng chủ đề (themes) trong phần Literature Review của đề tài lớp 6 chị đang ghép — mảng nào còn mỏng nguồn nhất?",
        cardSeed: {
          term: "thematic synthesis (vs. summary list)",
          ipa: "/θɪˈmætɪk ˈsɪnθəsɪs/",
          vi: "tổng hợp theo chủ đề",
          explain: "Cách viết Literature Review tổ chức theo các chủ đề/luận điểm lớn và kết nối nhiều tác giả với nhau, thay vì tóm tắt lần lượt từng bài báo rời rạc.",
          example: "Nhóm các bài về scaffolding và output lại thành 1 mục lý thuyết dẫn sang đề tài khung câu lớp 6."
        }
      }
    ]
  }
);
