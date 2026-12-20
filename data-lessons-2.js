/* RMAL Cú Đà Lạt v2 — Nội dung bài học sâu Class 6–10 (Class 6: 4 mẩu; Class 7–10: mỗi Class 6 mẩu!) */
window.LESSONS_DATA = window.LESSONS_DATA || [];

window.LESSONS_DATA.push(
  /* ==================== CLASS 6 (4 mẩu) ==================== */
  {
    classNum: 6,
    date: "6/12",
    title: "Case Studies & Grounded Theory Designs",
    titleVi: "Nghiên cứu Trường hợp & Lý thuyết Nền (Grounded Theory)",
    readings: "P&P Ch. 7; M&R Ch. 12 & Ch. 22; Le & Pham (2024) — Ethical dimensions in EFL teaching; Bài thực hành Coding Class 6",
    goalVi: "Hiểu bản chất Case Study (hệ thống có ranh giới), Grounded Theory (xây lý thuyết từ dữ liệu) và thực hành thành thạo quy trình mã hoá định tính 4 bước từ bài lớp 06/12.",
    brainDumpKeyPoints: [
      "Case Study nghiên cứu sâu một 'hệ thống có ranh giới' (bounded system: 1 HS, 1 lớp, 1 trường) bằng nhiều nguồn dữ liệu (triangulation), hướng tới khái quát phân tích (analytic generalization), không phải thống kê.",
      "3 loại Case Study (Stake): Intrinsic (bản thân ca đó đặc biệt), Instrumental (dùng ca đó để hiểu một vấn đề rộng hơn), Collective/Multiple (so sánh nhiều ca).",
      "Grounded Theory (GT): xây dựng lý thuyết QUY NẠP trực tiếp từ dữ liệu qua so sánh liên tục (constant comparison), lấy mẫu lý thuyết (theoretical sampling), viết ghi chú phân tích (memoing) đến bão hoà lý thuyết.",
      "Quy trình mã hoá 4 bước trên lớp Class 6: Open coding (52 mã mở) → Gộp Group Codebook (13 mã nhóm A1–D2) → Axial coding nối quan hệ & vẽ sơ đồ (+ thêm mã mới S Sensitivity) → Re-code bản phỏng vấn.",
      "Intercoder agreement (đồng thuận giữa những người mã hoá) giúp nhóm so sánh chỗ gán mã khác nhau và tinh chỉnh định nghĩa mã."
    ],
    modules: [
      {
        id: "c6-m1",
        title: "Case Study: Hệ thống có ranh giới (Bounded System) & 3 Loại ca",
        minutes: 4,
        pretest: {
          q: "Có người nói 'Cứ nghiên cứu cỡ mẫu nhỏ (VD 1–3 học sinh) là gọi là Case Study'. Chị thấy định nghĩa đó có thiếu điều gì cốt lõi không?",
          keyHint: "Thiếu 'bounded system' (ranh giới rõ về không gian/thời gian/đối tượng) và chiều sâu từ NHIỀU nguồn dữ liệu (quan sát, phỏng vấn, bài làm) trong bối cảnh tự nhiên!"
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 7 và M&R Ch. 12, Case Study KHÔNG chỉ là 'mẫu nhỏ'. Điểm nhận diện của Case Study là nghiên cứu sâu, toàn diện một <strong>hệ thống có ranh giới (bounded system)</strong> ngay trong bối cảnh thực của nó.",
          bulletsVi: [
            "<strong>Bounded system (Hệ thống có ranh giới):</strong> 'Ca' có thể là 1 học sinh, 1 giáo viên, 1 lớp 6A, hoặc 1 chương trình đổi mới — miễn là ranh giới ai/cái gì thuộc 'ca' và ai không thuộc 'ca' được định nghĩa rõ.",
            "<strong>Đa nguồn dữ liệu (Multiple sources):</strong> Kết hợp phỏng vấn, quan sát lớp học, bài viết/ghi âm học sinh, tài liệu trường để tam giác hoá (triangulation) và hiểu ca ở nhiều chiều.",
            "<strong>3 loại Case Study (Stake):</strong> (1) <em>Intrinsic</em> (bản thân ca đó quá đặc biệt nên muốn hiểu riêng nó); (2) <em>Instrumental</em> (mượn 1 ca để làm sáng tỏ một khái niệm/vấn đề rộng hơn); (3) <em>Multiple/Collective</em> (nghiên cứu nhiều ca để đối chiếu điểm giống/khác).",
            "<strong>Khái quát hoá trong Case Study:</strong> Không nhằm khái quát thống kê ra toàn quốc, mà nhằm <em>analytic generalization</em> (mở rộng, làm sâu lý thuyết) và <em>transferability</em>."
          ],
          keyEn: "A case study investigates a bounded system in depth within its real-life context using multiple sources of data.",
          keyEnVi: "Nghiên cứu trường hợp khảo sát sâu một hệ thống có ranh giới trong bối cảnh đời thực bằng nhiều nguồn dữ liệu.",
          grade6Example: "Nếu chị theo dõi sát 1 em lớp 6 rất sợ nói tiếng Anh suốt cả học kỳ (dự giờ em đó, phỏng vấn em và phụ huynh, thu vở ghi và bài nói) để hiểu cơ chế vượt qua nỗi sợ → đó là Instrumental Case Study.",
          diagram: {
            type: "compare",
            title: "3 Loại Case Study (Stake)",
            items: [
              { label: "Intrinsic", sub: "Quan tâm chính ca đặc biệt đó (VD: 1 trường chuyên biệt duy nhất)", tone: "teal" },
              { label: "Instrumental", sub: "Dùng 1 ca làm lăng kính hiểu vấn đề rộng hơn (VD: lo âu nói L2)", tone: "gold" },
              { label: "Multiple / Collective", sub: "So sánh nhiều ca (VD: 3 lớp 6 ở 3 vùng khác nhau)", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Dấu hiệu nào giúp nhận diện chính xác nhất một nghiên cứu là Case Study?",
          options: [
            "Chỉ cần cỡ mẫu dưới 10 người là Case Study.",
            "Khảo sát sâu một hệ thống có ranh giới rõ ràng (bounded system) trong bối cảnh thực bằng nhiều nguồn dữ liệu.",
            "Bắt buộc phải có nhóm thực nghiệm và nhóm đối chứng.",
            "Luôn dùng bảng hỏi trực tuyến gửi cho 500 người."
          ],
          answerIdx: 1,
          explainVi: "Trọng tâm của Case Study là bounded system + chiều sâu + bối cảnh tự nhiên + nhiều nguồn dữ liệu hội tụ."
        },
        selfExplainPrompt: "Phân biệt ngắn gọn: cùng nghiên cứu lớp 6 của chị, làm sao để biến đề tài hiện tại thành một Case Study, và câu hỏi nghiên cứu lúc đó sẽ khác thế nào?",
        cardSeed: {
          term: "bounded system (case study)",
          ipa: "/ˈbaʊndɪd ˈsɪstəm/",
          vi: "hệ thống có ranh giới (nghiên cứu trường hợp)",
          explain: "Đối tượng nghiên cứu có giới hạn rõ về không gian, thời gian hoặc đơn vị (1 người, 1 lớp, 1 chương trình), được khảo sát sâu bằng nhiều nguồn dữ liệu.",
          example: "Theo dõi sâu 1 lớp 6 trong 1 học kỳ qua dự giờ, phỏng vấn và sản phẩm học tập."
        }
      },
      {
        id: "c6-m2",
        title: "Grounded Theory: Xây lý thuyết từ dữ liệu & So sánh liên tục",
        minutes: 4,
        pretest: {
          q: "Khác với thí nghiệm đi từ lý thuyết xuống kiểm định (deductive), Grounded Theory đi theo hướng nào? 'Constant comparison' nghĩa là làm gì?",
          keyHint: "Đi QUY NẠP từ dữ liệu lên xây lý thuyết/mô hình mới; Constant comparison là liên tục so sánh mã mới với mã cũ, dữ liệu mới với dữ liệu cũ trong khi thu và phân tích song song."
        },
        lecture: {
          summaryVi: "Grounded Theory (GT — M&R Ch. 22) không chỉ là 'dùng coding cho bài định tính'. Mục tiêu tối thượng của GT là <strong>xây dựng một lý thuyết/mô hình giải thích quá trình xã hội</strong> bám rễ (grounded) trực tiếp từ dữ liệu thực địa.",
          bulletsVi: [
            "<strong>Thu thập và phân tích song song (Iterative):</strong> Không chờ phỏng vấn xong hết 20 người mới phân tích. Phỏng vấn vài người → mã hoá ngay → dùng phát hiện ban đầu để chọn tiếp người cần hỏi (<em>theoretical sampling</em>).",
            "<strong>Constant Comparison (So sánh liên tục):</strong> Liên tục đối chiếu đoạn dữ liệu này với đoạn khác, mã này với mã khác, phạm trù này với phạm trù khác để tinh chỉnh ranh giới khái niệm.",
            "<strong>3 tầng mã hoá kinh điển:</strong> <em>Open coding</em> (mở, gắn nhãn gần sát lời gốc) → <em>Axial coding</em> (nối các mã thành quan hệ nguyên nhân – điều kiện – phản ứng) → <em>Selective coding</em> (chọn 1 phạm trù lõi/core category nối cả câu chuyện).",
            "<strong>Memoing & Theoretical Saturation:</strong> Viết ghi chú phân tích (analytic memos) xuyên suốt; dừng lấy mẫu khi các phạm trù lý thuyết đã bão hoà (<em>theoretical saturation</em>)."
          ],
          keyEn: "Grounded theory builds an explanatory theory inductively from data through iterative coding, constant comparison, memoing, and theoretical sampling.",
          keyEnVi: "Lý thuyết nền xây dựng một lý thuyết giải thích theo hướng quy nạp từ dữ liệu thông qua mã hoá lặp vòng, so sánh liên tục, viết ghi chú phân tích và lấy mẫu lý thuyết.",
          grade6Example: "Nếu chị muốn xây một mô hình giải thích 'Quá trình giáo viên THCS ở Lâm Đồng tự xoay xở khi lớp quá đông' mà chưa có lý thuyết sẵn phù hợp → Grounded Theory là lựa chọn rất mạnh.",
          diagram: {
            type: "flow",
            title: "Chu trình 3 tầng mã hoá trong Grounded Theory",
            items: [
              { label: "1. Open Coding", sub: "Đọc kỹ, gắn nhãn mở sát dữ liệu gốc", tone: "teal" },
              { label: "2. Axial Coding", sub: "Gom nhóm & nối quan hệ giữa các mã", tone: "gold" },
              { label: "3. Selective Coding", sub: "Tìm Core Category chốt mô hình lý thuyết", tone: "coral" },
              { label: "Constant Comparison", sub: "So sánh liên tục + Memoing + Theoretical sampling", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Điểm nào phân biệt Grounded Theory thực thụ với việc chỉ dùng Thematic Analysis mô tả chủ đề thông thường?",
          options: [
            "Grounded Theory chỉ dùng bảng hỏi Likert.",
            "Grounded Theory hướng tới xây dựng một mô hình/lý thuyết giải thích từ dữ liệu bằng constant comparison và theoretical sampling.",
            "Grounded Theory không bao giờ dùng phỏng vấn.",
            "Grounded Theory bắt buộc phải có nhóm đối chứng."
          ],
          answerIdx: 1,
          explainVi: "Thematic analysis có thể chỉ dừng ở mô tả chủ đề; Grounded Theory hướng tới xây dựng mô hình/lý thuyết giải thích quá trình qua so sánh liên tục và lấy mẫu lý thuyết."
        },
        selfExplainPrompt: "Theo chị, vì sao trong Grounded Theory người ta phải viết 'analytic memos' (nhật ký suy nghĩ khi mã hoá) ngay từ đầu thay vì đợi cuối cùng mới viết?",
        cardSeed: {
          term: "constant comparison",
          ipa: "/ˈkɒnstənt kəmˈpærɪsn/",
          vi: "so sánh liên tục (Grounded Theory)",
          explain: "Quy trình liên tục đối chiếu dữ liệu mới với dữ liệu và mã trước đó để phát hiện mẫu hình, sự khác biệt và tinh chỉnh phạm trù lý thuyết.",
          example: "Khi mã hoá phỏng vấn GV số 4, đối chiếu ngay với GV 1–3 để xem mã mới có trùng hay mở rộng ý cũ không."
        }
      },
      {
        id: "c6-m3",
        title: "Thực hành Coding Class 6: Từ 52 Open Codes → Sơ đồ → Re-code",
        minutes: 4,
        pretest: {
          q: "Nhớ lại bài thực hành coding phỏng vấn IIEP/UNESCO trên lớp 06/12: khi vẽ sơ đồ quan hệ, nhóm nhận ra hành vi người nói bảo 'off the record' (không nêu tên nước) không nằm trong 12 mã cũ — ta phải làm gì?",
          keyHint: "Thêm mã mới S (Sensitivity / self-censorship) vào codebook và nối nó với rào cản chính trị C2, rồi dùng bộ mã hoàn chỉnh để re-code toàn bài!"
        },
        lecture: {
          summaryVi: "Bài thực hành ngày 06/12 (`Class6_coding.txt`) cho thấy mã hoá định tính KHÔNG phải gạch màu tuỳ hứng mà là quy trình 4 bước cực kỳ kỷ luật để rút 52 mã lẻ tẻ thành một câu chuyện lý thuyết rõ nét.",
          bulletsVi: [
            "<strong>Bước 1 — Group Codebook (52 → 13 mã nhóm):</strong> Gom 52 open codes trùng lặp thành 4 cụm rõ nghĩa: <strong>A</strong> Giá trị công bằng (A1 Equity vs. Equality; A2 Ưu tiên nhóm yếu nhất), <strong>B</strong> Toàn cầu vs. Địa phương (B1 Đồng thuận SDG 4 dễ; B2 Local translation khó), <strong>C</strong> 3 rào cản (C1 Ý thức hệ; C2 Chính trị/sắc tộc nhạy cảm; C3 Vòng luẩn quẩn thiếu dữ liệu 'chicken and egg'), <strong>D</strong> Phản ứng tổ chức (D1 Cố vấn trung lập bảo vệ giá trị; D2 IIEP kỹ thuật vs. UNESCO đặt chuẩn).",
            "<strong>Bước 2–3 — Axial Coding & Sơ đồ + Mã mới S:</strong> Nối quan hệ hai chiều (chính trị nhạy cảm ↔ không thu dữ liệu → không thấy vấn đề → không có chính sách). Phát hiện hành vi né nêu tên nước / nói 'off the record' → thêm mã <strong>S (Sensitivity / self-censorship)</strong> (nhớ đạo đức: chỉ mã hoá HÀNH VI, KHÔNG trích tên các nước off the record!).",
            "<strong>Bước 4 — Re-code (Mã hoá lại):</strong> Dùng bảng mã nhóm quay lại mã hoá bản phỏng vấn: mỗi đoạn chỉ còn 1–2 mã rõ ràng; đếm tần suất (D1 = 10 lần, C2b & C3a = 6 lần) để thấy trọng tâm của người nói."
          ],
          keyEn: "Everyone agrees on equity at the global level, but local translation faces ideological, political, and data barriers that reinforce each other.",
          keyEnVi: "Ở cấp toàn cầu ai cũng đồng thuận về công bằng, nhưng khi triển khai tại từng quốc gia lại vướng các rào cản ý thức hệ, chính trị và dữ liệu củng cố lẫn nhau.",
          grade6Example: "Nếu chị làm phần phân tích câu trả lời mở ở bất kỳ khảo sát nào của HS hay phụ huynh lớp 6, chị áp đúng 4 bước này: Open codes → Gom thành Group Codebook có định nghĩa rõ → Vẽ sơ đồ mũi tên quan hệ → Re-code lại toàn bộ.",
          diagram: {
            type: "flow",
            title: "Sơ đồ quan hệ Axial Coding (Bài mẫu Class 6)",
            items: [
              { label: "A: Equity Values", sub: "Nền tảng → B1 Đồng thuận toàn cầu", tone: "teal" },
              { label: "B2: Local Translation", sub: "Gặp 3 rào cản khi vào từng nước", tone: "gold" },
              { label: "C1–C2 ↔ C3 (+ S)", sub: "Ý thức hệ, Chính trị nhạy cảm ↔ Thiếu dữ liệu", tone: "coral" },
              { label: "D: Org Response", sub: "Giữ trung lập, bảo vệ giá trị, tiếp tục hỗ trợ", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Trong bài thực hành coding Class 6, khi người được phỏng vấn nói 'that's off the record' rồi nhắc tên vài quốc gia, cách xử lý đúng chuẩn đạo đức & phương pháp là gì?",
          options: [
            "Trích dẫn nguyên tên các quốc gia đó để bài báo thêm sinh động.",
            "Xoá sạch cả bài phỏng vấn vì có chi tiết nhạy cảm.",
            "Chỉ mã hoá HÀNH VI tự kiểm duyệt/né nhạy cảm (code S) và TUYỆT ĐỐI không trích tên các quốc gia nói off the record.",
            "Bỏ qua không cần quan tâm đoạn đó."
          ],
          answerIdx: 2,
          explainVi: "Vừa giữ trọn giá trị phân tích (thêm code S minh hoạ cho tính nhạy cảm C2) vừa tuân thủ nghiêm ngặt đạo đức bảo mật (không trích thông tin off the record)."
        },
        selfExplainPrompt: "Hãy giải thích ngắn gọn vì sao trong bài Class 6, mối quan hệ giữa C2 (Chính trị nhạy cảm) và C3 (Thiếu dữ liệu) lại là mối quan hệ HAI CHIỀU ('chicken and egg')?",
        cardSeed: {
          term: "axial coding",
          ipa: "/ˈæksiəl ˈkəʊdɪŋ/",
          vi: "mã hoá trục",
          explain: "Bước nối các mã mở (open codes) thành nhóm/phạm trù và xác định mối quan hệ nhân quả, điều kiện, tương tác giữa chúng (thường thể hiện qua sơ đồ).",
          example: "Nối C2 (nhạy cảm chính trị) hai chiều với C3 (thiếu dữ liệu) để giải thích phản ứng D (cố vấn trung lập)."
        }
      },
      {
        id: "c6-m4",
        title: "Intercoder Agreement & Bài đọc Le & Pham (2024)",
        minutes: 4,
        pretest: {
          q: "Khi 3 bạn trong nhóm cùng mã hoá một bài phỏng vấn nhưng gán mã khác nhau ở vài đoạn, nhóm nên xử lý thế nào — lấy phiếu đa số bỏ qua bất đồng, hay thảo luận tinh chỉnh codebook?",
          keyHint: "Thảo luận từng đoạn bất đồng để làm rõ định nghĩa trong codebook và đạt intercoder agreement (sự đồng thuận giữa những người mã hoá)!"
        },
        lecture: {
          summaryVi: "Độ tin cậy trong phân tích định tính theo nhóm đến từ việc đối thoại minh bạch quanh bảng mã (codebook), còn bài đọc Le & Pham (2024) cho thấy cách nghiên cứu định tính chạm sâu vào góc nhìn đạo đức nghề nghiệp của giáo viên EFL Việt Nam.",
          bulletsVi: [
            "<strong>Group Codebook rõ ràng:</strong> Mỗi mã cần có: (1) Mã ký hiệu, (2) Tên mã, (3) Định nghĩa 'khi nào dùng / khi nào không dùng', (4) Ví dụ trích dẫn mẫu.",
            "<strong>Intercoder Agreement (Đồng thuận giữa người mã hoá):</strong> Khi nhiều người cùng mã hoá, chỗ bất đồng không phải 'lỗi đáng giấu' mà là tín hiệu giúp phát hiện định nghĩa mã còn mờ để tinh chỉnh lại trước khi re-code.",
            "<strong>Le & Pham (2024):</strong> Khảo sát định tính về các khía cạnh đạo đức trong giảng dạy tiếng Anh EFL dưới góc nhìn giáo viên Việt Nam — minh hoạ giá trị của dữ liệu định tính khi tìm hiểu giá trị, tình huống khó xử nghề nghiệp mà thang điểm số khó đo hết."
          ],
          keyEn: "Comparing codes across researchers and resolving disagreements refines the codebook and strengthens intercoder agreement.",
          keyEnVi: "So sánh mã giữa các nhà nghiên cứu và thảo luận giải quyết bất đồng giúp tinh chỉnh bảng mã và tăng sự đồng thuận giữa những người mã hoá.",
          grade6Example: "Tương tự intercoder agreement trong định tính, ở đề tài định lượng của chị có bước <strong>calibration (chuẩn hoá chấm thử)</strong> giữa 2 giám khảo trên vài tệp ghi âm lớp 6 rồi mới chấm chính thức để đạt ICC cao.",
          diagram: {
            type: "flow",
            title: "Vòng tinh chỉnh Intercoder Agreement",
            items: [
              { label: "1. Mã độc lập", sub: "Mỗi người mã hoá cùng 1 đoạn theo codebook", tone: "teal" },
              { label: "2. Đối chiếu", sub: "Tìm những đoạn gán mã khác nhau", tone: "gold" },
              { label: "3. Thảo luận", sub: "Sửa định nghĩa mã / thêm mã mới cho rõ ranh giới", tone: "coral" },
              { label: "4. Re-code", sub: "Áp bảng mã đã thống nhất cho toàn dữ liệu", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Lợi ích lớn nhất của việc kiểm tra Intercoder Agreement khi làm việc nhóm trên dữ liệu định tính là gì?",
          options: [
            "Rút ngắn số trang bài phỏng vấn.",
            "Phát hiện các định nghĩa mã còn mơ hồ, giảm chủ quan cá nhân và làm quy trình phân tích đáng tin hơn.",
            "Biến nghiên cứu định tính thành true experiment.",
            "Thay thế hoàn toàn việc đọc dữ liệu gốc."
          ],
          answerIdx: 1,
          explainVi: "Đối chiếu giữa nhiều người mã hoá giúp bảng mã sắc nét, nhất quán hơn và củng cố dependability/confirmability."
        },
        selfExplainPrompt: "So sánh ngắn: 'Intercoder agreement' trong nghiên cứu định tính và 'Interrater reliability (ICC)' trong đề tài chấm nói lớp 6 của chị giống nhau ở nguyên lý nào?",
        cardSeed: {
          term: "intercoder agreement",
          ipa: "/ˌɪntəˈkəʊdə əˈɡriːmənt/",
          vi: "sự đồng thuận giữa những người mã hoá",
          explain: "Mức độ thống nhất khi hai hoặc nhiều nhà nghiên cứu độc lập gán mã cho cùng một dữ liệu định tính, giúp tinh chỉnh codebook và tăng độ đáng tin.",
          example: "3 thành viên nhóm so sánh kết quả re-code và bàn các đoạn khác nhau để thống nhất tiêu chí."
        }
      }
    ]
  },

  /* ==================== CLASS 7 (6 mẩu!) ==================== */
  {
    classNum: 7,
    date: "12/12",
    title: "Ethnography",
    titleVi: "Nghiên cứu Dân tộc học (Ethnography)",
    readings: "P&P Ch. 8 & Ch. 15; M&R Ch. 13; Dang-Tran et al. (2026) — Collaborative autoethnography of three language teachers",
    goalVi: "Hiểu sâu bản chất Ethnography (nhóm chia sẻ văn hoá, hoà mình lâu dài), quan sát tham dự & fieldnotes, góc nhìn emic/etic, reflexivity, autoethnography (Dang-Tran et al., 2026) và kế hoạch quản lý đề cương.",
    brainDumpKeyPoints: [
      "Ethnography nghiên cứu sâu văn hoá, thực hành, niềm tin và tương tác của một nhóm chia sẻ văn hoá (culture-sharing group) trong bối cảnh tự nhiên qua thời gian gắn bó kéo dài (prolonged engagement).",
      "Công cụ lõi: Quan sát tham dự (participant observation) dọc thang từ người quan sát hoàn toàn đến người tham dự hoàn toàn + ghi chép thực địa (fieldnotes gồm mô tả khách quan & phản tư).",
      "Emic (góc nhìn người trong cuộc) vs. Etic (góc nhìn phân tích từ bên ngoài/lý thuyết) + Thick Description (mô tả dày giải mã tầng nghĩa văn hoá chứ không chỉ chép hành động bề mặt).",
      "Reflexivity (tính phản tư) & Positionality (vị thế nhà nghiên cứu): liên tục soi xem bản thân (giới, nghề, quyền lực, vị thế insider/outsider) đang tác động thế nào lên dữ liệu và diễn giải.",
      "Autoethnography & Collaborative Autoethnography (Dang-Tran et al., 2026): chính các nhà giáo dục cùng phản tư hệ thống về trải nghiệm nghiên cứu giáo viên như một quá trình học tập chuyển hoá.",
      "Phần Management của đề cương (P&P Ch. 15): cần kế hoạch nhân sự (personnel), ngân sách (budget) và mốc thời gian khả thi (timeline)."
    ],
    modules: [
      {
        id: "c7-m1",
        title: "Ethnography là gì? Nhóm văn hoá & Thời gian gắn bó lâu dài",
        minutes: 4,
        pretest: {
          q: "Nếu một nhà nghiên cứu vào dự 2 tiết tiếng Anh lớp 6 rồi phỏng vấn cô giáo 30 phút, như vậy đã gọi là Ethnography (Dân tộc học) chưa? Vì sao?",
          keyHint: "Chưa! Ethnography đòi hỏi thời gian hoà mình đủ lâu (prolonged engagement) để hiểu các quy tắc ngầm, văn hoá và thực hành đời thường của một culture-sharing group."
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 8 và M&R Ch. 13, Ethnography có gốc từ nhân học (anthropology), được đưa vào Ngôn ngữ học Ứng dụng để hiểu cách ngôn ngữ, bản sắc và học tập vận hành trong văn hoá thực của một lớp học, trường học hay cộng đồng.",
          bulletsVi: [
            "<strong>Culture-sharing group (Nhóm chia sẻ văn hoá):</strong> Không nhất thiết phải là một bộ tộc xa xôi! Trong giáo dục, đó có thể là một lớp học song ngữ, tổ chuyên môn tiếng Anh, hay một cộng đồng học sinh dân tộc thiểu số.",
            "<strong>Prolonged engagement (Gắn bó lâu dài tại hiện trường):</strong> Nhà nghiên cứu ở trong bối cảnh đủ lâu (nhiều tháng, cả học kỳ hoặc năm học) để người tham gia bớt 'diễn' và để các quy luật văn hoá ngầm bộc lộ.",
            "<strong>Holistic & Naturalistic (Toàn diện & Tự nhiên):</strong> Không tách rời 1 biến số như thí nghiệm; đặt ngôn ngữ trong toàn bộ mạng lưới quan hệ, nội quy, không gian lớp học và lịch sử cộng đồng.",
            "<strong>Khác Case Study ở đâu?</strong> Case Study có thể tập trung 1 cá nhân hoặc sự kiện mà không nhất thiết đặt lăng kính 'văn hoá cộng đồng' làm trọng tâm; Ethnography luôn lấy <em>văn hoá & thực hành xã hội của nhóm</em> làm cốt lõi."
          ],
          keyEn: "Ethnography involves prolonged engagement in a natural setting to understand the shared cultural practices, beliefs, and language use of a group.",
          keyEnVi: "Nghiên cứu dân tộc học đòi hỏi sự gắn bó lâu dài trong bối cảnh tự nhiên để hiểu các thực hành văn hoá chung, niềm tin và cách sử dụng ngôn ngữ của một nhóm.",
          grade6Example: "Muốn hiểu 'văn hoá im lặng hay trêu chọc khi bạn phát âm tiếng Anh sai' trong một khối lớp 6 ở trường THCS vùng cao hình thành và duy trì ra sao suốt một năm học → Ethnography là thiết kế cực kỳ phù hợp.",
          diagram: {
            type: "compare",
            title: "Phân biệt nhanh Ethnography vs. Case Study vs. Experiment",
            items: [
              { label: "Ethnography", sub: "Lăng kính VĂN HOÁ nhóm • Gắn bó lâu dài • Quan sát tham dự", tone: "coral" },
              { label: "Case Study", sub: "1 hệ thống có ranh giới • Đa nguồn dữ liệu • Không bắt buộc văn hoá", tone: "gold" },
              { label: "Quasi-Experiment", sub: "Can thiệp IV → đo DV • So sánh nhóm • Kiểm định nhân quả", tone: "teal" }
            ]
          }
        },
        recheck: {
          q: "Đặc trưng nào là BẮT BUỘC nổi bật nhất của một nghiên cứu Ethnography?",
          options: [
            "Phân bổ ngẫu nhiên người tham gia vào 2 nhóm.",
            "Gắn bó kéo dài trong bối cảnh tự nhiên để tìm hiểu thực hành văn hoá và ý nghĩa chia sẻ của một nhóm.",
            "Chỉ dùng bảng hỏi đóng gửi qua Google Form.",
            "Hoàn thành thu dữ liệu trong đúng 1 buổi sáng."
          ],
          answerIdx: 1,
          explainVi: "Prolonged engagement + bối cảnh tự nhiên + tập trung vào văn hoá/thực hành của culture-sharing group là linh hồn của Ethnography."
        },
        selfExplainPrompt: "Vì sao một nghiên cứu dự giờ chỉ 2 tiết không thể gọi là Ethnography? Điều gì chỉ xuất hiện khi nhà nghiên cứu ở lại lớp đủ lâu?",
        cardSeed: {
          term: "ethnography",
          ipa: "/eθˈnɒɡrəfi/",
          vi: "nghiên cứu dân tộc học",
          explain: "Thiết kế định tính gắn bó lâu dài trong bối cảnh tự nhiên để hiểu văn hoá, niềm tin, quy tắc ngầm và cách dùng ngôn ngữ của một nhóm người.",
          example: "Ở cùng một lớp 6 suốt cả học kỳ để hiểu văn hoá giao tiếp và nỗi ngại nói tiếng Anh của các em."
        }
      },
      {
        id: "c7-m2",
        title: "Quan sát tham dự (Participant Observation) & Ghi chép thực địa (Fieldnotes)",
        minutes: 4,
        pretest: {
          q: "Khi dự giờ ghi chép thực địa (fieldnotes), vì sao người ta khuyên nên tách rạch ròi 2 cột: 'Điều thực sự thấy/nghe' và 'Suy nghĩ/cảm nhận của mình'?",
          keyHint: "Để không lẫn lộn giữa bằng chứng quan sát cụ thể (descriptive notes) với diễn giải chủ quan vội vàng của nhà nghiên cứu (reflective notes)!"
        },
        lecture: {
          summaryVi: "Trong Ethnography, bản thân nhà nghiên cứu chính là 'công cụ thu dữ liệu chính' (primary research instrument). Cách quan sát và viết fieldnotes quyết định độ dày và độ tin cậy của dữ liệu.",
          bulletsVi: [
            "<strong>Thang độ tham dự (Observation Continuum):</strong> Đi từ <em>Complete observer</em> (ngồi cuối lớp chỉ nhìn, không tham gia) → <em>Observer as participant</em> → <em>Participant as observer</em> → <em>Complete participant</em> (hoà nhập hẳn như thành viên). Càng tham dự sâu càng dễ thấy chuyện thật nhưng càng khó vừa làm vừa ghi chép khách quan.",
            "<strong>Hai phần của Fieldnotes:</strong> (1) <em>Descriptive fieldnotes</em> — ghi sát hành động, lời nói, vị trí chỗ ngồi, cử chỉ, thời gian (ít đánh giá); (2) <em>Reflective fieldnotes</em> — ghi suy đoán ban đầu, câu hỏi nảy sinh, cảm xúc và phản tư của chính mình.",
            "<strong>Kỹ năng viết ngay (Jottings → Full notes):</strong> Trên lớp chỉ ghi nhanh từ khoá/mốc giờ (jottings), ngay tối hôm đó viết bung thành fieldnotes đầy đủ trước khi trí nhớ phai mờ.",
            "<strong>Kết hợp đa nguồn:</strong> Fieldnotes thường đi kèm phỏng vấn dân tộc học (ethnographic interviews) và hiện vật lớp học (artifacts: bảng đen, vở bài tập, nội quy)."
          ],
          keyEn: "Effective ethnographic fieldnotes clearly separate concrete descriptive observations from the researcher's reflective interpretations.",
          keyEnVi: "Ghi chép thực địa dân tộc học hiệu quả tách bạch rõ các quan sát mô tả cụ thể với những diễn giải phản tư của nhà nghiên cứu.",
          grade6Example: "Thay vì viết 'Em Nam hôm nay lười học' (diễn giải chủ quan!), fieldnote chuẩn viết: '08:15 — Khi cô gọi, Nam cúi mặt nhìn xuống bàn 5 giây, không mở vở; bạn bên cạnh nhắc nhỏ nhưng Nam lắc đầu' rồi ghi suy đoán ở cột phản tư.",
          diagram: {
            type: "compare",
            title: "Cấu trúc 2 cột Fieldnotes chuẩn",
            items: [
              { label: "Descriptive (Mô tả sát)", sub: "Ai làm gì, nói nguyên văn câu gì, mấy giờ, cử chỉ ra sao? (Không dán nhãn cảm tính)", tone: "teal" },
              { label: "Reflective (Phản tư)", sub: "Mình đang nghĩ gì? Giả thuyết ban đầu? Cảm xúc/thiên kiến của mình lúc đó?", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Dòng ghi chép nào sau đây là một DESCRIPTIVE fieldnote tốt (không trộn lẫn phán xét chủ quan)?",
          options: [
            "Học sinh bàn cuối rất thiếu động lực và không tôn trọng giáo viên.",
            "Lúc 08:20, ba học sinh bàn cuối nói chuyện riêng bằng tiếng Việt khi giáo viên đang giảng mẫu câu; một em quay lại nhìn bảng sau khi giáo viên gõ thước.",
            "Lớp học này rõ ràng không thích học ngữ pháp tiếng Anh.",
            "Giáo viên dạy quá nhanh khiến cả lớp chán nản."
          ],
          answerIdx: 1,
          explainVi: "Phương án B mô tả chính xác hành vi quan sát được và mốc thời gian mà không gán nhãn tâm lý chủ quan ('thiếu động lực', 'chán nản')."
        },
        selfExplainPrompt: "Trong đề tài lớp 6 của chị cũng có 'teaching log' (nhật ký giảng dạy kiểm soát extraneous variables). Kỹ thuật tách Descriptive/Reflective giúp ích gì khi chị ghi teaching log?",
        cardSeed: {
          term: "fieldnotes (descriptive vs. reflective)",
          ipa: "/ˈfiːldnəʊts/",
          vi: "ghi chép thực địa (mô tả vs. phản tư)",
          explain: "Nhật ký quan sát tại hiện trường gồm phần mô tả sát hành vi/lời nói quan sát được và phần phản tư riêng về cảm nhận, suy đoán của nhà nghiên cứu.",
          example: "Ghi đúng hành vi HS cúi mặt im lặng ở cột mô tả, còn suy đoán 'em ngại bạn cười' đặt ở cột phản tư."
        }
      },
      {
        id: "c7-m3",
        title: "Góc nhìn Emic vs. Etic & Mô tả dày (Thick Description)",
        minutes: 4,
        pretest: {
          q: "Emic và Etic là hai cặp từ rất hay bị nhầm. Chị thử đoán: 'Emic' là góc nhìn của người TRONG cuộc (insider) hay người NGOÀI cuộc (outsider)?",
          keyHint: "Mẹo nhớ: Emic = 'Me / Insider' (cách người trong cộng đồng tự hiểu hành động của họ); Etic = 'External' (khung phân tích/lý thuyết của nhà nghiên cứu từ bên ngoài)."
        },
        lecture: {
          summaryVi: "Hai khái niệm cốt lõi giúp bài Ethnography đạt chiều sâu học thuật thay vì chỉ là một bài tường thuật du ký là cặp <strong>Emic–Etic</strong> và <strong>Thick Description</strong> (Clifford Geertz).",
          bulletsVi: [
            "<strong>Emic perspective (Góc nhìn người trong cuộc):</strong> Hiểu hành vi và ngôn ngữ theo đúng cách người trong cộng đồng đó tự cảm nhận và đặt tên. <em>VD:</em> Với HS lớp 6, im lặng khi cô hỏi không phải 'chống đối' mà trong văn hoá lớp là 'sợ nói sai bị bạn cười'.",
            "<strong>Etic perspective (Góc nhìn phân tích bên ngoài):</strong> Đặt hành vi đó vào các khái niệm, khung lý thuyết học thuật của ngành (VD: <em>foreign language anxiety, face-saving, power distance</em>).",
            "<strong>Ethnography giỏi kết hợp cả hai:</strong> Đi sâu chạm được góc nhìn Emic, rồi nâng lên phân tích bằng lăng kính Etic để đóng góp vào tri thức khoa học.",
            "<strong>Thick Description (Mô tả dày) vs. Thin Description (Mô tả mỏng):</strong> Mô tả mỏng chỉ nói 'cậu bé nháy mắt' (hành động cơ học); Mô tả dày giải mã tầng nghĩa xã hội ('cậu bé nháy mắt ra hiệu cho bạn đừng giơ tay để tránh bị cô gọi') → nền tảng tạo <em>transferability</em>."
          ],
          keyEn: "Ethnography combines an emic insider understanding with an etic analytical lens, supported by thick description of social meanings.",
          keyEnVi: "Dân tộc học kết hợp sự thấu hiểu từ bên trong (emic) với lăng kính phân tích bên ngoài (etic), được nâng đỡ bởi mô tả dày về các tầng nghĩa xã hội.",
          grade6Example: "Thin description: 'HS lớp 6 chỉ đáp 1 từ Football.' Thick description: 'Trong lớp 45 em ồn ào, trả lời nhanh 1 từ giúp các em vừa xong lượt an toàn vừa không bị bạn trêu nếu chia sai thì hay phát âm vấp.'",
          diagram: {
            type: "compare",
            title: "Emic vs. Etic & Thin vs. Thick Description",
            items: [
              { label: "Emic (Insider)", sub: "Người trong cuộc tự hiểu chuyện này thế nào?", tone: "coral" },
              { label: "Etic (External)", sub: "Lý thuyết học thuật gọi hiện tượng này là gì?", tone: "teal" },
              { label: "Thin Description", sub: "Chỉ chép bề mặt hành động (ai làm gì)", tone: "gold" },
              { label: "Thick Description", sub: "Giải mã bối cảnh + ý nghĩa văn hoá đằng sau hành động", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Theo Clifford Geertz, điểm cốt lõi làm nên một 'Thick Description' (mô tả dày) là gì?",
          options: [
            "Viết bài báo thật dài, trên 10.000 từ.",
            "Liệt kê thật nhiều bảng số liệu thống kê.",
            "Không chỉ ghi hành vi bề mặt mà giải mã rõ bối cảnh, ý định và tầng nghĩa văn hoá của hành vi đó.",
            "Dùng toàn thuật ngữ tiếng Anh khó hiểu."
          ],
          answerIdx: 2,
          explainVi: "Thick description là mô tả sâu về ngữ cảnh và ý nghĩa văn hoá/xã hội đằng sau hành vi — không phải cứ viết dài dòng là mô tả dày."
        },
        selfExplainPrompt: "Hãy lấy 1 hành vi quen thuộc của học sinh lớp 6 chị dạy (VD: đồng thanh nói 'Yes' dù chưa hiểu) và viết 1 câu Emic (nghĩ theo kiểu HS) + 1 câu Etic (nhìn theo góc độ giáo dục/ngôn ngữ).",
        cardSeed: {
          term: "emic vs. etic perspective",
          ipa: "/ˈiːmɪk/ vs. /ˈetɪk/",
          vi: "góc nhìn người trong cuộc vs. góc nhìn phân tích bên ngoài",
          explain: "Emic phản ánh cách thành viên cộng đồng tự hiểu thế giới của họ; Etic dùng khái niệm và khung lý thuyết khoa học từ bên ngoài để phân tích.",
          example: "Emic: HS nói 'con sợ quê với bạn'; Etic: hiện tượng 'fear of negative peer evaluation'."
        }
      },
      {
        id: "c7-m4",
        title: "Reflexivity (Tính phản tư) & Positionality (Vị thế nhà nghiên cứu)",
        minutes: 4,
        pretest: {
          q: "Trong Ethnography, nhà nghiên cứu có thể hoàn toàn 'vô hình và khách quan 100%' như đứng ngoài phòng thí nghiệm không? Vậy làm sao để nghiên cứu vẫn nghiêm túc?",
          keyHint: "Không thể vô hình! Thay vì giả vờ không ảnh hưởng, nhà nghiên cứu thực hành Reflexivity — tự soi và khai báo minh bạch Positionality (vị thế, quyền lực, trải nghiệm của mình)."
        },
        lecture: {
          summaryVi: "Đọc kỹ mục tiêu Class 7 trong syllabus: thầy dành riêng một mục tiêu cho <strong>Reflexivity</strong> và <strong>vai trò của nhà nghiên cứu</strong>. Đây là điểm phân biệt một bài định tính non tay với một bài chuẩn Thạc sĩ.",
          bulletsVi: [
            "<strong>Positionality (Vị thế):</strong> Nhà nghiên cứu bước vào hiện trường với bản sắc cụ thể (là cô giáo lớp 6, là nghiên cứu sinh, là người lớn, người bản địa hay khách lạ). Vị thế này mở ra một số cánh cửa nhưng đồng thời đóng lại cánh cửa khác.",
            "<strong>Insider vs. Outsider:</strong> <em>Insider</em> (người trong cuộc) dễ tạo tin cậy, hiểu tiếng lóng và bối cảnh nhanh — nhưng dễ 'quen mắt' bỏ sót điều hiển nhiên và khó giữ khoảng cách (nhớ xung đột 3 vai trò trong Nguyen 2020!). <em>Outsider</em> dễ thấy điều lạ nhưng khó lấy niềm tin và dễ hiểu nhầm văn hoá.",
            "<strong>Reflexivity (Tính phản tư):</strong> Quá trình tự chất vấn liên tục xuyên suốt nghiên cứu: <em>'Sự có mặt của mình khiến HS/GV thay đổi hành vi thế nào? Định kiến nghề nghiệp của mình có đang lái cách mình mã hoá dữ liệu không?'</em> — thể hiện qua nhật ký phản tư (reflexive journal)."
          ],
          keyEn: "Reflexivity requires researchers to critically examine how their own positionality, assumptions, and power relations shape the data and interpretations.",
          keyEnVi: "Tính phản tư đòi hỏi nhà nghiên cứu tự soi chiếu phản biện xem vị thế, giả định và quan hệ quyền lực của chính mình định hình dữ liệu và diễn giải như thế nào.",
          grade6Example: "Dù đề tài lớp 6 của chị là định lượng, tư duy reflexivity vẫn cực kỳ đắt giá: vì chị vừa là người nghiên cứu vừa dạy lớp (researcher-teacher), chị thừa nhận nguy cơ <em>researcher bias</em> (có thể nhận ra giọng một số HS) và xử lý bằng đồng nghiệp chỉ mù lớp/nhóm (blind to class only) + file mã hoá S01 + giáo án chuẩn hoá!",
          diagram: {
            type: "compare",
            title: "Cân nhắc vị thế Insider vs. Outsider",
            items: [
              { label: "Insider (Người trong cuộc)", sub: "Ưu: Hiểu bối cảnh sâu, dễ gần • Rủi ro: Quen mắt bỏ sót, xung đột vai trò/quyền lực", tone: "coral" },
              { label: "Outsider (Người ngoài)", sub: "Ưu: Nhìn tươi mới, ít vướng quan hệ cũ • Rủi ro: Khó tiếp cận, dễ hiểu lệch văn hoá", tone: "teal" },
              { label: "Reflexivity (Cầu nối)", sub: "Khai báo positionality minh bạch + giữ reflexive journal suốt quá trình", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Thực hành 'Reflexivity' trong nghiên cứu dân tộc học có nghĩa là gì?",
          options: [
            "Cố gắng giấu hoàn toàn vai trò của nhà nghiên cứu trong báo cáo.",
            "Liên tục tự soi chiếu và báo cáo minh bạch cách bản sắc, niềm tin và mối quan hệ quyền lực của nhà nghiên cứu ảnh hưởng đến quá trình thu và diễn giải dữ liệu.",
            "Chỉ phỏng vấn những người có quan điểm giống hệt nhà nghiên cứu.",
            "Lặp lại thí nghiệm trên phần mềm thống kê JASP."
          ],
          answerIdx: 1,
          explainVi: "Reflexivity là sự minh bạch và tự phản biện của nhà nghiên cứu về chính sự tác động của bản thân lên nghiên cứu, góp phần tăng confirmability và credibility."
        },
        selfExplainPrompt: "Nếu chị là 'insider' (cô giáo chủ nhiệm lớp 6) đi nghiên cứu chính học sinh của mình, hãy nêu 1 lợi thế và 1 điểm mù (blind spot) chị cần cảnh giác.",
        cardSeed: {
          term: "reflexivity & positionality",
          ipa: "/ˌriːflekˈsɪvəti/ & /pəˌzɪʃəˈnæləti/",
          vi: "tính phản tư & vị thế nhà nghiên cứu",
          explain: "Positionality là vị trí xã hội/nghề nghiệp của nhà nghiên cứu so với người tham gia; Reflexivity là quá trình tự soi chiếu cách vị thế đó ảnh hưởng lên dữ liệu và diễn giải.",
          example: "Chị nhận diện vị thế cô giáo-nhà nghiên cứu (researcher bias) và giảm thiên lệch bằng đồng nghiệp chỉ mù lớp/nhóm (blind to class only) + nêu giới hạn ở Limitations."
        }
      },
      {
        id: "c7-m5",
        title: "Autoethnography & Bài đọc Dang-Tran et al. (2026)",
        minutes: 4,
        pretest: {
          q: "Chữ 'Auto-' trong Autoethnography gợi ý ai là đối tượng nghiên cứu? Và trong Collaborative Autoethnography (Dang-Tran et al., 2026), nhiều giáo viên cùng làm thì có lợi thế gì hơn 1 người viết một mình?",
          keyHint: "'Auto' = chính bản thân nhà nghiên cứu (tự nghiên cứu trải nghiệm mình trong bối cảnh văn hoá). Làm cộng tác (collaborative) giúp nhiều góc nhìn soi chéo, phản biện nhau và giảm tự kỷ/chủ quan!"
        },
        lecture: {
          summaryVi: "Bên cạnh Ethnography truyền thống, nhánh <strong>Autoethnography (Tự dân tộc học)</strong> ngày càng phát triển trong giáo dục ngôn ngữ để nghe trực tiếp tiếng nói bên trong của giáo viên — minh hoạ bởi bài đọc Class 7: <strong>Dang-Tran, Nguyen-Minh, Mai, & Tran-Thanh (2026)</strong>.",
          bulletsVi: [
            "<strong>Autoethnography = Auto (bản thân) + Ethno (văn hoá) + Graphy (nghiên cứu/viết):</strong> Dùng chính trải nghiệm cá nhân có hệ thống (nhật ký, hồi ức, sản phẩm dạy học) để phân tích các hiện tượng văn hoá–xã hội rộng hơn. <em>Cảnh báo:</em> KHÔNG phải nhật ký tâm sự cảm tính; vẫn phải có phân tích lý thuyết và tiêu chuẩn học thuật nghiêm ngặt!",
            "<strong>Collaborative Autoethnography (Tự dân tộc học cộng tác):</strong> Một nhóm nhà nghiên cứu (như 3 giáo viên ngôn ngữ trong Dang-Tran et al., 2026 tìm hiểu <em>teacher research as transformative learning</em>) cùng viết dữ liệu cá nhân rồi đối thoại, chất vấn chéo và đồng phân tích.",
            "<strong>Điểm mạnh & thách thức:</strong> Tạo tiếng nói chân thực từ người đứng lớp, giảm chủ quan đơn lẻ nhờ phản biện đồng nghiệp (peer probing); nhưng đặt ra bài toán <em>relational ethics</em> (đạo đức quan hệ — khi kể chuyện mình, làm sao không vô tình làm lộ hay gây hại cho đồng nghiệp, học sinh, nhà trường liên quan?)."
          ],
          keyEn: "Collaborative autoethnography enables language teachers to systematically analyze their shared lived experiences while probing each other's interpretations.",
          keyEnVi: "Tự dân tộc học cộng tác giúp các giáo viên ngôn ngữ phân tích có hệ thống trải nghiệm sống chung của mình đồng thời chất vấn chéo diễn giải của nhau.",
          grade6Example: "Nếu sau này chị và 2 cô giáo tiếng Anh khác cùng trường cùng ghi chép và đối thoại sâu về hành trình tự làm nghiên cứu lớp học lần đầu để rút bài học phát triển nghề nghiệp → đó chính là Collaborative Autoethnography!",
          diagram: {
            type: "flow",
            title: "Quy trình Tự dân tộc học cộng tác (Collaborative Autoethnography)",
            items: [
              { label: "1. Tự ghi dữ liệu", sub: "Mỗi GV viết nhật ký/hồi ức có cấu trúc", tone: "teal" },
              { label: "2. Đối thoại chéo", sub: "Các thành viên hỏi gặng, phản biện nhau", tone: "coral" },
              { label: "3. Đồng mã hoá", sub: "Tìm mẫu hình chung & khác biệt gắn lý thuyết", tone: "gold" },
              { label: "4. Relational Ethics", sub: "Bảo vệ danh tính người thứ ba xuất hiện trong chuyện", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Vì sao Collaborative Autoethnography thường được đánh giá cao hơn một bài tự sự cá nhân đơn thuần?",
          options: [
            "Vì nó luôn dùng phần mềm SPSS để chạy hồi quy.",
            "Vì nhiều nhà nghiên cứu cùng chất vấn chéo, đối chiếu góc nhìn và gắn trải nghiệm cá nhân với phân tích văn hoá–lý thuyết có hệ thống.",
            "Vì không cần quan tâm đến đạo đức nghiên cứu.",
            "Vì bài viết dài hơn nên dễ đăng báo hơn."
          ],
          answerIdx: 1,
          explainVi: "Phản biện chéo giữa các đồng tác giả giúp vượt qua góc nhìn chủ quan một chiều và kết nối trải nghiệm cá nhân với khung lý thuyết sâu hơn."
        },
        selfExplainPrompt: "Khi một giáo viên viết Autoethnography kể về khó khăn ở trường mình, rủi ro 'relational ethics' (đạo đức với người thứ ba như đồng nghiệp/học sinh) là gì và tránh ra sao?",
        cardSeed: {
          term: "collaborative autoethnography",
          ipa: "/kəˈlæbərətɪv ˌɔːtəʊeθˈnɒɡrəfi/",
          vi: "tự dân tộc học cộng tác",
          explain: "Phương pháp định tính trong đó nhiều nhà nghiên cứu cùng khai thác và phản biện chéo trải nghiệm sống của chính họ để hiểu một hiện tượng văn hoá–xã hội.",
          example: "Dang-Tran et al. (2026) nghiên cứu 3 giáo viên ngôn ngữ làm nghiên cứu như một hành trình học tập chuyển hoá."
        }
      },
      {
        id: "c7-m6",
        title: "Quản trị dự án trong Proposal (P&P Ch. 15: Personnel, Budget, Timeline)",
        minutes: 4,
        pretest: {
          q: "Ở Class 7–8, thầy yêu cầu viết phần Management của Proposal (Personnel, Budget, Timeline). Theo chị, một hội đồng chấm đề cương nhìn vào phần Timeline & Budget để đánh giá điều gì?",
          keyHint: "Đánh giá tính KHẢ THI (feasibility) — xem đề tài có thực sự làm được trong thực tế hay chỉ là kế hoạch vẽ trên giấy!"
        },
        lecture: {
          summaryVi: "P&P Ch. 15 (đọc lại ở Class 7) hướng dẫn biến ý tưởng thành một bản đề cương thuyết phục về mặt thực thi. Một thiết kế hay đến mấy mà lịch trình vô lý hay quên dự trù nguồn lực vẫn bị trừ điểm khả thi.",
          bulletsVi: [
            "<strong>1. Personnel (Nhân sự):</strong> Ai làm việc gì? Trong đề tài lớp 6 của chị: chị (người thiết kế, dạy, thu âm, điều phối) + <strong>người chấm thứ 2</strong> (đồng nghiệp tổ Tiếng Anh chỉ mù lớp/nhóm (không mù đợt thi vì Form A/B khác câu hỏi) trên file mã S01 để tính ICC ≥ .75; chị Hồng nêu trung thực ở Limitations là có thể nhận ra một số giọng HS) + nhà trường hỗ trợ lịch thi.",
            "<strong>2. Timeline (Lịch trình chi tiết 19 tuần, 15/02/2027 – 25/06/2027):</strong> Tuần 1–2 chuẩn bị & pilot (~10 HS lớp 6 khác) → Tuần 3 pre-test → Tuần 4–13 can thiệp 10 tuần (30 buổi, nghỉ lễ 16/4 & 30/4 dạy bù) → Tuần 14 post-test → Tuần 15–16 chấm đôi → Tuần 17–19 phân tích JASP, viết báo cáo & dạy bù routine cho lớp đối chứng.",
            "<strong>3. Budget & Resources (Ngân sách & nguồn lực):</strong> Chi phí in phiếu đồng thuận/đề kiểm tra, máy ghi âm/điện thoại dự phòng, thù lao nhỏ/quà cảm ơn (reciprocity) cho người chấm thứ 2, phần mềm JASP (miễn phí!).",
            "<strong>Quản trị rủi ro (Contingency):</strong> Nếu trường có tuần thi giữa kỳ hoặc nghỉ lễ thì ghi teaching log và bù tiết ra sao? Nêu trước chứng tỏ tư duy nghiên cứu chín chắn."
          ],
          keyEn: "A realistic management plan detailing personnel, timeline, and budget demonstrates that the proposed study is genuinely feasible.",
          keyEnVi: "Một kế hoạch quản trị thực tế nêu rõ nhân sự, tiến độ và ngân sách chứng minh rằng nghiên cứu đề xuất thực sự khả thi.",
          grade6Example: "Mục Timeline của chị rất dễ vẽ bảng 19 tuần (15/02–25/06/2027): 2 tuần xin phép & pilot (~10 HS) → 1 tuần pre-test → 10 tuần routine (30 buổi) → 1 tuần post-test → 2 tuần chấm đôi ICC → 3 tuần phân tích JASP, viết báo cáo & dạy bù lớp đối chứng. Kinh phí tự túc ước tính 685.000 VNĐ.",
          diagram: {
            type: "flow",
            title: "4 Trụ cột phần Management trong Proposal của chị",
            items: [
              { label: "Personnel", sub: "Chị (GV-NC) + 1 đồng nghiệp chấm mù ICC", tone: "teal" },
              { label: "Timeline", sub: "Xin phép → Pilot → Pre → 10 tuần → Post → JASP", tone: "gold" },
              { label: "Budget", sub: "In ấn, ghi âm, quà cảm ơn, JASP (miễn phí)", tone: "green" },
              { label: "Risk Plan", sub: "Teaching log xử lý vắng mặt, lễ, sự kiện trường", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Trong phần Management của đề tài lớp 6, việc liệt kê cụ thể '1 đồng nghiệp tiếng Anh tham gia chấm mù độc lập sau buổi chuẩn hoá rubric' phục vụ trực tiếp cho cả tính khả thi lẫn tiêu chí chất lượng nào?",
          options: [
            "Interrater reliability (ICC) và giảm thiên lệch người chấm (rater bias)",
            "Random sampling toàn thành phố",
            "Autoethnography",
            "Meta-analysis"
          ],
          answerIdx: 0,
          explainVi: "Nêu rõ nhân sự chấm thứ 2 trong kế hoạch quản trị chứng minh chị thực sự có cách bảo đảm ICC và giảm rater bias."
        },
        selfExplainPrompt: "Kiểm tra nhanh Timeline đề tài lớp 6 của chị: nếu giữa 10 tuần can thiệp có 1 tuần thi giữa kỳ không dạy bài mới được, chị dự kiến xử lý thế nào?",
        cardSeed: {
          term: "research management plan",
          ipa: "/rɪˈsɜːtʃ ˈmænɪdʒmənt plæn/",
          vi: "kế hoạch quản trị dự án nghiên cứu",
          explain: "Phần trong đề cương mô tả rõ nhân sự (personnel), tiến độ (timeline), ngân sách (budget) và phương án dự phòng để chứng minh tính khả thi.",
          example: "Đề tài chị dự trù 19 tuần (2027), 30 buổi can thiệp, đồng nghiệp chỉ mù lớp/nhóm (blind to class only), kinh phí 685.000 VNĐ, phần mềm JASP miễn phí và teaching log."
        }
      }
    ]
  },

  /* ==================== CLASS 8 (6 mẩu!) ==================== */
  {
    classNum: 8,
    date: "13/12",
    title: "Discourse Analysis & Corpus-Based Research",
    titleVi: "Phân tích Diễn ngôn & Nghiên cứu Dựa trên Kho ngữ liệu",
    readings: "P&P Ch. 12; M&R Ch. 17; Nguyen (2018) — Cross-cultural divergence in hedges (Vietnamese vs. native English authors)",
    goalVi: "Phân biệt và kết hợp Discourse Analysis (SFL Halliday, CDA Fairclough) với Corpus Linguistics (frequency, KWIC, collocation, semantic prosody, n-grams), nắm rủi ro cherry-picking vs mất ngữ cảnh và ứng dụng hedging từ Nguyen (2018).",
    brainDumpKeyPoints: [
      "Discourse Analysis (DA) xem xét ngôn ngữ vượt lên trên cấp độ câu trong ngữ cảnh giao tiếp và xã hội cụ thể.",
      "SFL (Halliday) gồm 3 siêu chức năng gắn với ngữ cảnh: Ideational (Field — nội dung gì), Interpersonal (Tenor/Mood — quan hệ & thái độ), Textual (Mode — tổ chức văn bản, foreground/background).",
      "CDA (Critical Discourse Analysis — Fairclough) soi quan hệ quyền lực & ý thức hệ qua 3 chiều: Text (ngôn từ) – Discursive practice (sản xuất/tiêu thụ văn bản) – Social practice (cấu trúc xã hội rộng hơn).",
      "Corpus Linguistics phân tích kho dữ liệu ngôn ngữ thực lớn bằng phần mềm với 5 công cụ lõi: Frequency, Concordance/KWIC, Collocation, Semantic prosody, N-grams.",
      "Đánh đổi kinh điển: DA sâu – định tính – mẫu nhỏ (rủi ro cherry-picking chọn ví dụ hợp ý); Corpus rộng – định lượng – mẫu lớn (rủi ro mất ngữ cảnh sâu) → kết hợp cả hai (CADS) cực mạnh.",
      "Nguyen (2018): nghiên cứu dựa trên kho ngữ liệu so sánh cách dùng từ rào đón (hedges) giữa tác giả học thuật Việt Nam và bản ngữ tiếng Anh — bài học trực tiếp cho cách viết thận trọng trong Proposal."
    ],
    modules: [
      {
        id: "c8-m1",
        title: "Discourse Analysis là gì? Ngôn ngữ như hành động xã hội",
        minutes: 4,
        pretest: {
          q: "Phân tích ngữ pháp truyền thống nhìn một câu rời rạc đúng/sai. Theo chị, Discourse Analysis (Phân tích diễn ngôn) nhìn thêm điều gì mà ngữ pháp câu đơn bỏ qua?",
          keyHint: "Nhìn ngôn ngữ TRÊN cấp độ câu (mạch văn, lượt lời hội thoại) và gắn chặt với NGỮ CẢNH, mục đích giao tiếp, bản sắc và quan hệ xã hội!"
        },
        lecture: {
          summaryVi: "Trong P&P Ch. 12, Discourse Analysis (DA) nghiên cứu ngôn ngữ đang thực sự được dùng (language in use — cả nói lẫn viết) để hiểu con người kiến tạo ý nghĩa, bản sắc và quan hệ xã hội bằng ngôn từ như thế nào.",
          bulletsVi: [
            "<strong>Vượt lên trên câu đơn:</strong> Không chỉ hỏi 'câu này đúng thì quá khứ chưa?', mà hỏi 'tại sao người nói lại chọn cách mở đầu, ngắt lời, đổi chủ đề hay dùng từ rào đón ngay lúc đó?'.",
            "<strong>Gắn chặt với ngữ cảnh (Context):</strong> Cùng một câu <em>'It's cold in here'</em> — tuỳ ngữ cảnh có thể là mô tả thời tiết hoặc là lời đề nghị kín đáo 'đóng cửa sổ giùm'.",
            "<strong>Nhiều nhánh đa dạng:</strong> Phân tích hội thoại (Conversation Analysis — lượt lời, khoảng lặng trong lớp học), Phân tích thể loại (Genre Analysis — cấu trúc bài Abstract/Proposal), SFL (Halliday) và CDA (Fairclough).",
            "<strong>Dữ liệu thực (Authentic discourse):</strong> Ghi âm tương tác thầy–trò trong lớp học, bài viết học sinh, sách giáo khoa, bài báo, tin tức."
          ],
          keyEn: "Discourse analysis examines how language operates beyond the sentence level to construct meaning, identity, and relationships in specific contexts.",
          keyEnVi: "Phân tích diễn ngôn khảo sát cách ngôn ngữ vận hành vượt trên cấp độ câu để kiến tạo ý nghĩa, bản sắc và các mối quan hệ trong những ngữ cảnh cụ thể.",
          grade6Example: "Khi chị ghi âm tương tác lớp 6, ngữ pháp chỉ chấm xem các em có thiếu '-s' hay không; còn Discourse Analysis soi xem cô giáo chiếm bao nhiêu % thời lượng nói, kiểu câu hỏi nào của cô (IRF) mở ra hay đóng lại lượt trả lời dài của học sinh.",
          diagram: {
            type: "layers",
            title: "Từ Ngữ pháp câu đơn → Phân tích Diễn ngôn",
            items: [
              { label: "Cấp từ & câu", sub: "Từ vựng, chia thì, cấu trúc ngữ pháp", tone: "teal" },
              { label: "Cấp văn bản & hội thoại", sub: "Mạch liên kết (cohesion), lượt lời (turn-taking), thể loại", tone: "gold" },
              { label: "Cấp ngữ cảnh & xã hội", sub: "Ai nói với ai, mục đích gì, bản sắc & quyền lực nào?", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Câu hỏi nghiên cứu nào sau đây phù hợp nhất với Discourse Analysis?",
          options: [
            "Liệu dạy khung câu 10 tuần có làm tăng điểm trung bình kiểm tra nói lớp 6 không?",
            "Giáo viên và học sinh lớp 6 thương lượng lượt lời và sử dụng cách rào đón ra sao trong các đoạn thảo luận nhóm?",
            "Tỷ lệ phần trăm học sinh tỉnh Lâm Đồng thích học tiếng Anh là bao nhiêu?",
            "Hệ số Cronbach's alpha của thang đo động lực là bao nhiêu?"
          ],
          answerIdx: 1,
          explainVi: "Phân tích cách thương lượng lượt lời và ngôn ngữ trong tương tác lớp học tự nhiên là đối tượng điển hình của Discourse Analysis."
        },
        selfExplainPrompt: "Trong lớp tiếng Anh lớp 6 của chị, lấy 1 ví dụ về cùng một câu nói của cô nhưng trong 2 ngữ cảnh khác nhau lại mang hàm ý giao tiếp khác hẳn.",
        cardSeed: {
          term: "discourse analysis (DA)",
          ipa: "/ˈdɪskɔːs əˈnæləsɪs/",
          vi: "phân tích diễn ngôn",
          explain: "Cách tiếp cận phân tích ngôn ngữ nói hoặc viết vượt trên cấp độ câu, đặt trong mối quan hệ chặt chẽ với ngữ cảnh giao tiếp và đời sống xã hội.",
          example: "Phân tích cách cô và trò lớp 6 tương tác lượt lời trong 10 phút khởi động speaking."
        }
      },
      {
        id: "c8-m2",
        title: "Halliday's SFL: 3 Siêu chức năng (Ideational, Interpersonal, Textual)",
        minutes: 4,
        pretest: {
          q: "Chị đã gặp SFL của Halliday từ Class 4 (Appraisal) và nhắc lại rất kỹ ở Class 8. Chị nhớ 3 siêu chức năng của SFL gắn với 3 yếu tố ngữ cảnh (Field – Tenor – Mode) như thế nào không?",
          keyHint: "Ideational ↔ Field (nội dung sự việc); Interpersonal ↔ Tenor/Mood (quan hệ, thái độ); Textual ↔ Mode (tổ chức văn bản: foreground/background)."
        },
        lecture: {
          summaryVi: "Ngữ pháp Chức năng Hệ thống (Systemic Functional Linguistics — Halliday) xem ngôn ngữ là một hệ thống lựa chọn để tạo nghĩa. Mọi câu nói hay đoạn văn đều đồng thời thực hiện <strong>3 siêu chức năng (metafunctions)</strong> gắn với 3 biến ngữ cảnh:",
          bulletsVi: [
            "<strong>1. Ideational (Ý niệm) ↔ Field (Trường đề tài):</strong> Văn bản đang nói về <em>chuyện gì, ai làm gì cho ai</em>? (Thể hiện qua hệ chuyển tác — Transitivity: người hành động, động từ quá trình, hoàn cảnh).",
            "<strong>2. Interpersonal (Liên nhân) ↔ Tenor (Quan hệ vai giao tiếp):</strong> Quan hệ giữa người nói và người nghe là gì (thân/trang trọng, bình đẳng/cấp bậc)? Thể hiện qua <em>Mood</em> (câu trần thuật, câu hỏi, mệnh lệnh), <em>Modality</em> (may, must, should) và <em>Appraisal</em> (Class 4!).",
            "<strong>3. Textual (Văn bản) ↔ Mode (Kênh & cách tổ chức):</strong> Thông điệp được sắp xếp mạch lạc ra sao? Theme là điểm xuất phát của thông điệp; Rheme là phần còn lại phát triển thông điệp. Không đồng nhất Theme/Rheme với foreground/background hay thông tin cũ/mới."
          ],
          keyEn: "In Halliday's SFL, every text simultaneously creates ideational meaning (field), interpersonal meaning (tenor), and textual meaning (mode).",
          keyEnVi: "Trong SFL của Halliday, mọi văn bản đồng thời tạo ra nghĩa ý niệm (trường), nghĩa liên nhân (quan hệ) và nghĩa văn bản (phương thức).",
          grade6Example: "Cùng 1 nội dung (Field) trong lớp 6: 'Open your books!' (mệnh lệnh — Tenor quyền uy cao) khác hẳn 'Could you open your books, please?' (nhẹ nhàng, lịch sự — Tenor thân thiện). Và đặt 'Every morning, I play football' khác 'I play football every morning' ở phần được nhấn nổi (foreground — Textual)!",
          diagram: {
            type: "compare",
            title: "3 Siêu chức năng SFL của Halliday",
            items: [
              { label: "Ideational (Field)", sub: "Nói về CÁI GÌ? • Trải nghiệm, sự kiện, chủ thể hành động", tone: "teal" },
              { label: "Interpersonal (Tenor)", sub: "QUAN HỆ & THÁI ĐỘ gì? • Mood, modality, Appraisal", tone: "coral" },
              { label: "Textual (Mode)", sub: "TỔ CHỨC văn bản ra sao? • Foreground / background, liên kết", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Khi phân tích vì sao một bài báo chọn 'AI tools' làm Theme (điểm xuất phát của câu) thay vì 'students', nhà nghiên cứu đang soi siêu chức năng nào của SFL?",
          options: [
            "Textual metafunction (Mode — Theme/Rheme)",
            "Statistical significance",
            "Interrater reliability",
            "Snowball sampling"
          ],
          answerIdx: 0,
          explainVi: "Cách sắp xếp thông tin, chọn yếu tố nào làm điểm xuất phát (Theme) và triển khai phần còn lại (Rheme) thuộc siêu chức năng Textual (Mode)."
        },
        selfExplainPrompt: "Hãy viết 1 câu lớp 6 bất kỳ rồi đổi cách thể hiện Interpersonal (Tenor) từ cứng rắn sang thân thiện, và giải thích điều gì đã thay đổi.",
        cardSeed: {
          term: "SFL 3 metafunctions",
          ipa: "/ˌmetəˈfʌŋkʃnz/",
          vi: "3 siêu chức năng ngôn ngữ (Halliday)",
          explain: "Ideational (Field: nội dung), Interpersonal (Tenor/Mood: quan hệ & thái độ) và Textual (Mode: tổ chức văn bản, foreground/background).",
          example: "Dùng 'Could you...?' thay cho 'Do...!' là điều chỉnh siêu chức năng Interpersonal."
        }
      },
      {
        id: "c8-m3",
        title: "Critical Discourse Analysis (CDA): Mô hình 3 chiều của Fairclough",
        minutes: 4,
        pretest: {
          q: "Chữ 'Critical' (Phê phán) trong Critical Discourse Analysis (CDA) có nghĩa là 'chê bai lỗi ngữ pháp' không? Theo chị, CDA thực sự muốn vạch rõ điều gì ẩn sau văn bản?",
          keyHint: "Không phải chê ngữ pháp! 'Critical' là soi chiếu các mối quan hệ QUYỀN LỰC, bất bình đẳng và ý thức hệ (ideology) ẩn sau ngôn từ — qua 3 chiều: Text, Discursive practice, Social practice."
        },
        lecture: {
          summaryVi: "Critical Discourse Analysis (CDA) cho rằng ngôn ngữ KHÔNG bao giờ hoàn toàn trung tính; ngôn từ vừa phản ánh vừa tái sản xuất quyền lực và ý thức hệ trong xã hội. Khung nổi tiếng nhất là mô hình 3 chiều lồng nhau của Norman Fairclough:",
          bulletsVi: [
            "<strong>Chiều 1 — Text (Phân tích văn bản — Mô tả):</strong> Soi chi tiết lựa chọn từ vựng, câu bị động (ẩn người hành động!), ẩn dụ, đại từ ('chúng tôi' vs 'họ'), từ tình thái.",
            "<strong>Chiều 2 — Discursive Practice (Thực hành diễn ngôn — Diễn giải):</strong> Văn bản này được <em>sản xuất, phát hành và tiếp nhận</em> như thế nào? Ai có quyền viết, nhắm tới ai, liên văn bản (intertextuality) với chính sách/báo chí nào?",
            "<strong>Chiều 3 — Social Practice (Thực hành xã hội — Giải thích):</strong> Văn bản này đang củng cố hay thách thức cấu trúc quyền lực, bất bình đẳng giới/vùng miền/ngôn ngữ nào trong xã hội rộng hơn?"
          ],
          keyEn: "Fairclough's CDA model connects detailed textual analysis with discursive practice and wider social power structures.",
          keyEnVi: "Mô hình CDA của Fairclough kết nối phân tích chi tiết văn bản với thực hành diễn ngôn và các cấu trúc quyền lực xã hội rộng lớn hơn.",
          grade6Example: "Khi soi sách giáo khoa tiếng Anh THCS bằng lăng kính CDA: nếu các bài đọc liên tục mô tả nhân vật nữ chỉ nấu ăn còn nhân vật nam làm kỹ sư (Text), xuất bản cho hàng triệu HS học (Discursive practice), điều đó có thể âm thầm củng cố khuôn mẫu giới (Social practice).",
          diagram: {
            type: "layers",
            title: "Mô hình 3 chiều CDA của Fairclough",
            items: [
              { label: "Lõi 1: Text (Văn bản)", sub: "Từ vựng, bị động, ẩn dụ, modality (Mô tả)", tone: "teal" },
              { label: "Lớp 2: Discursive Practice", sub: "Cách văn bản được viết, xuất bản, đọc hiểu (Diễn giải)", tone: "gold" },
              { label: "Lớp 3: Social Practice", sub: "Quyền lực, ý thức hệ, bất bình đẳng xã hội (Giải thích)", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Ba chiều trong khung phân tích CDA của Fairclough là gì?",
          options: [
            "Pre-test – Intervention – Post-test",
            "Text – Discursive practice – Social practice",
            "Affect – Judgement – Appreciation",
            "Plan – Act – Observe"
          ],
          answerIdx: 1,
          explainVi: "Fairclough kết nối phân tích ngôn từ (Text) với quy trình sản xuất/tiêu thụ văn bản (Discursive practice) và bối cảnh quyền lực xã hội (Social practice)."
        },
        selfExplainPrompt: "Trong báo chí hoặc chính sách giáo dục, nếu một thông báo viết bị động 'Students were required to...' thay vì nêu rõ ai ra quyết định, CDA sẽ đặt câu hỏi gì?",
        cardSeed: {
          term: "Critical Discourse Analysis (CDA)",
          ipa: "/ˈkrɪtɪkl ˈdɪskɔːs əˈnæləsɪs/",
          vi: "phân tích diễn ngôn phê phán",
          explain: "Hướng phân tích mối quan hệ giữa ngôn ngữ, quyền lực và ý thức hệ qua 3 chiều của Fairclough: Text, Discursive practice và Social practice.",
          example: "Phân tích khuôn mẫu giới hoặc định kiến ngôn ngữ ẩn trong văn bản sách giáo khoa tiếng Anh."
        }
      },
      {
        id: "c8-m4",
        title: "Corpus Linguistics: 5 Công cụ cốt lõi (Frequency, KWIC, Collocation...)",
        minutes: 4,
        pretest: {
          q: "Nếu chị muốn biết người bản ngữ thường ghép động từ nào đi với 'homework' hoặc 'mistake' trong hàng triệu câu tiếng Anh thật, chị sẽ dùng phương pháp nào và công cụ tên gì?",
          keyHint: "Corpus Linguistics — dùng Collocation (kết hợp từ) và Concordance / KWIC (từ khoá trong ngữ cảnh)!"
        },
        lecture: {
          summaryVi: "Nghiên cứu dựa trên kho ngữ liệu (Corpus-based research — M&R Ch. 17) dùng phần mềm (như AntConc, Sketch Engine) phân tích tập hợp điện tử lớn các văn bản thực tế (corpus) để phát hiện mẫu hình ngôn ngữ mà mắt thường hay trực giác dễ bỏ sót.",
          bulletsVi: [
            "<strong>1. Frequency (Tần suất):</strong> Đếm từ/cấu trúc nào xuất hiện nhiều hay ít (nhớ so sánh tần suất chuẩn hoá — VD trên 1.000 hoặc 10.000 từ — khi 2 kho ngữ liệu có độ dài khác nhau!).",
            "<strong>2. Concordance / KWIC (Key Word In Context):</strong> Hiển thị mọi dòng chứa từ khoá xếp thẳng hàng ở giữa màn hình để nhìn nhanh ngữ cảnh trái–phải của nó.",
            "<strong>3. Collocation (Kết hợp từ):</strong> Các từ có xu hướng đi cùng nhau thường xuyên hơn ngẫu nhiên (VD: <em>make a mistake, do homework, heavy rain</em>).",
            "<strong>4. Semantic Prosody (Ngữ nghĩa lan toả/thái độ ngầm):</strong> Một từ nhìn có vẻ trung tính nhưng lại hay xuất hiện cạnh từ tích cực hoặc tiêu cực (VD: <em>cause</em> trong kho ngữ liệu tiếng Anh hay đi với chuyện xấu: <em>cause problems, cause damage</em>!).",
            "<strong>5. N-grams và Lexical Bundles:</strong> N-gram là chuỗi n từ liên tiếp; lexical bundle là chuỗi lặp đủ thường xuyên và phân bố theo tiêu chí của nghiên cứu (VD: <em>in terms of, on the other hand, it is important to</em>)."
          ],
          keyEn: "Corpus linguistics uses tools such as frequency, KWIC concordances, collocations, semantic prosody, and n-grams to uncover large-scale language patterns.",
          keyEnVi: "Ngôn ngữ học kho ngữ liệu dùng các công cụ như tần suất, dòng ngữ cảnh KWIC, kết hợp từ, ngữ nghĩa lan toả và chuỗi n-grams để phát hiện mẫu hình ngôn ngữ quy mô lớn.",
          grade6Example: "Trong khung <em>'My favourite sport is...'</em>, phần cố định <em>'My favourite sport is'</em> là một 4-gram. Khung có chỗ trống ở giữa như <em>'I like ... because ...'</em> không phải một n-gram liên tiếp; cần dữ liệu corpus để khẳng định tần suất cao hay gọi là lexical bundle.",
          diagram: {
            type: "matrix",
            title: "5 Công cụ cốt lõi của Corpus Linguistics",
            items: [
              { label: "Frequency", sub: "Tần suất xuất hiện (chuẩn hoá theo độ dài kho)", tone: "teal" },
              { label: "Concordance / KWIC", sub: "Từ khoá xếp thẳng giữa dòng cùng ngữ cảnh trái–phải", tone: "gold" },
              { label: "Collocation", sub: "Từ hay đi cặp (make a mistake, strong tea)", tone: "green" },
              { label: "Semantic Prosody & N-grams", sub: "Sắc thái ngầm (cause + xấu) & cụm 3–4 từ cố định", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Khi tra động từ 'cause' trong kho ngữ liệu lớn và thấy nó hầu như luôn đi với danh từ mang nghĩa tiêu cực (damage, anxiety, trouble), hiện tượng đó gọi là gì?",
          options: [
            "Semantic prosody",
            "Random assignment",
            "Thick description",
            "Internal consistency"
          ],
          answerIdx: 0,
          explainVi: "Semantic prosody chỉ sắc thái đánh giá ngầm (tích cực/tiêu cực) mà một từ mang theo do thói quen kết hợp lâu dài của nó trong kho ngữ liệu."
        },
        selfExplainPrompt: "Nếu chị muốn dạy học sinh lớp 6 phân biệt 'do' và 'make', một bảng dòng KWIC / Collocation đơn giản có thể giúp các em nhận ra quy luật thế nào?",
        cardSeed: {
          term: "concordance (KWIC) & semantic prosody",
          ipa: "/kənˈkɔːdəns/ & /sɪˈmæntɪk ˈprɒsədi/",
          vi: "dòng ngữ cảnh KWIC & ngữ nghĩa lan toả",
          explain: "KWIC xếp từ khoá thẳng cột giữa ngữ cảnh để quan sát cách dùng thật; Semantic prosody là sắc thái tích cực/tiêu cực ngầm của từ dựa trên các từ hay đi cùng nó.",
          example: "Trong corpus, 'cause' mang semantic prosody tiêu cực (cause errors, cause stress)."
        }
      },
      {
        id: "c8-m5",
        title: "DA vs. Corpus: Cherry-picking vs. Mất ngữ cảnh — và sức mạnh kết hợp",
        minutes: 4,
        pretest: {
          q: "Rủi ro phương pháp lớn nhất của Discourse Analysis (mẫu nhỏ, định tính) gọi là gì? Còn rủi ro lớn nhất của Corpus Linguistics (mẫu lớn, định lượng) là gì?",
          keyHint: "DA có rủi ro CHERRY-PICKING (chỉ nhặt vài đoạn ví dụ khớp định kiến của mình); Corpus có rủi ro MẤT NGỮ CẢNH sâu (chỉ nhìn dòng cắt rời mà quên giọng điệu, lịch sử, xã hội)."
        },
        lecture: {
          summaryVi: "Đây là câu so sánh cực kỳ kinh điển của Class 8 trong RMAL: hiểu điểm mạnh và điểm mù của cả hai bên để biết khi nào cần kết hợp chúng.",
          bulletsVi: [
            "<strong>Discourse Analysis (Sâu – Định tính – Mẫu nhỏ):</strong> <em>Mạnh:</em> chạm tới ngữ cảnh văn hoá, ẩn ý, quyền lực, tương tác tinh tế. <em>Yếu:</em> tốn thời gian nên chỉ phân tích ít văn bản → rủi ro <strong>cherry-picking</strong> (vô tình hoặc cố ý chọn đúng vài câu minh hoạ cho giả định có sẵn của mình) và khó khẳng định xu hướng đó phổ biến.",
            "<strong>Corpus Linguistics (Rộng – Định lượng – Mẫu lớn):</strong> <em>Mạnh:</em> dữ liệu tự nhiên lớn, giảm chọn lọc chủ quan, thấy xu hướng thống kê rõ. <em>Yếu:</em> cắt văn bản thành dòng KWIC rời rạc → rủi ro <strong>mất ngữ cảnh xã hội/phi ngôn ngữ</strong> và phần mềm không tự hiểu ẩn ý châm biếm.",
            "<strong>Kết hợp hai bên (Corpus-Assisted Discourse Studies — CADS):</strong> Dùng Corpus quét tìm xu hướng khách quan trước, rồi kéo các văn bản tiêu biểu ra phân tích DA/CDA sâu theo ngữ cảnh → bù trừ hoàn hảo điểm yếu của nhau!"
          ],
          keyEn: "Discourse analysis offers rich contextual depth but risks cherry-picking, whereas corpus methods provide broad empirical patterns but can lose wider social context.",
          keyEnVi: "Phân tích diễn ngôn mang lại chiều sâu ngữ cảnh nhưng có rủi ro chọn ví dụ thiên vị (cherry-picking), còn kho ngữ liệu cho xu hướng rộng nhưng dễ mất ngữ cảnh xã hội.",
          grade6Example: "Khi chấm hoặc phân tích 60 bản ghi âm nói của HS lớp 6: nếu chỉ chọn 3 em nói tốt nhất để kể chuyện thì dễ dính cherry-picking; kết hợp đếm tần suất lỗi/khung câu trên cả 60 bản (kiểu corpus nhỏ) + trích dẫn phân tích sâu từng ca tiêu biểu sẽ thuyết phục hơn nhiều.",
          diagram: {
            type: "compare",
            title: "Đối chiếu DA vs. Corpus & Điểm giao nhau CADS",
            items: [
              { label: "Discourse Analysis", sub: "Sâu • Định tính • Mẫu nhỏ • Rủi ro: Cherry-picking", tone: "coral" },
              { label: "Corpus Linguistics", sub: "Rộng • Định lượng • Mẫu lớn • Rủi ro: Mất ngữ cảnh sâu", tone: "teal" },
              { label: "Kết hợp (CADS)", sub: "Quét xu hướng lớn bằng Corpus → Đào sâu ngữ cảnh bằng DA", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Rủi ro 'cherry-picking' trong nghiên cứu phân tích diễn ngôn là gì?",
          options: [
            "Sử dụng phần mềm đếm từ bị sai.",
            "Chỉ chọn ra một vài đoạn văn bản phù hợp với quan điểm sẵn có của nhà nghiên cứu mà bỏ qua các bằng chứng trái chiều.",
            "Thu thập quá nhiều văn bản khiến máy tính bị chậm.",
            "Học sinh quên làm bài hậu kiểm."
          ],
          answerIdx: 1,
          explainVi: "Cherry-picking là lỗi thiên vị chọn lọc ví dụ đẹp/hợp ý; kết hợp kiểm tra tần suất toàn tập dữ liệu (corpus) giúp hạn chế mạnh lỗi này."
        },
        selfExplainPrompt: "Nếu chị đọc một bài báo CDA chỉ trích dẫn đúng 2 câu trong cả một cuốn sách giáo khoa 150 trang rồi kết luận cuốn sách 'đầy định kiến', chị sẽ phản biện họ bằng thuật ngữ nào?",
        cardSeed: {
          term: "cherry-picking",
          ipa: "/ˈtʃeri ˌpɪkɪŋ/",
          vi: "chọn lọc ví dụ thiên vị",
          explain: "Lỗi phương pháp khi nhà nghiên cứu chỉ nhặt những trích dẫn ủng hộ lập luận sẵn có của mình mà bỏ qua bức tranh tổng thể hoặc bằng chứng trái ngược.",
          example: "Phân tích diễn ngôn mẫu nhỏ dễ bị nghi ngờ cherry-picking nếu không minh bạch tiêu chí chọn đoạn trích."
        }
      },
      {
        id: "c8-m6",
        title: "Bài đọc Nguyen (2018) & Nghệ thuật dùng Hedging trong Proposal",
        minutes: 4,
        pretest: {
          q: "Bài đọc Class 8 của Nguyen (2018) nghiên cứu về 'hedges' (từ rào đón) trong bài báo học thuật của tác giả Việt Nam vs. bản ngữ tiếng Anh. Theo chị, vì sao viết học thuật lại CẦN hedging chứ không nên viết khẳng định 100%?",
          keyHint: "Hedging thể hiện sự khiêm tốn khoa học, tôn trọng giới hạn dữ liệu, tránh nói quá (overclaim) và mở không gian đối thoại học thuật!"
        },
        lecture: {
          summaryVi: "Nguyen (2018) dùng phương pháp <strong>corpus-based</strong> so sánh sự khác biệt liên văn hoá trong cách sử dụng <em>hedges</em> (ngôn ngữ rào đón thận trọng) giữa bài báo tiếng Anh của tác giả Việt Nam và tác giả bản ngữ — kỹ năng áp dụng thẳng vào bản Proposal của chị!",
          bulletsVi: [
            "<strong>Hedges là gì?</strong> Các phương tiện ngôn ngữ làm dịu mức độ khẳng định tuyệt đối để phù hợp đúng sức nặng của bằng chứng: động từ tình thái (<em>may, might, could</em>), động từ tường thuật (<em>suggest, appear, tend to</em>), trạng từ/tính từ (<em>likely, possibly, relatively</em>).",
            "<strong>Vì sao cần nghiên cứu bằng Corpus (Nguyen, 2018)?</strong> So sánh kho bài báo thực cho thấy các mẫu hình khác biệt liên văn hoá về tần suất và loại hedge mà trực giác đơn lẻ khó nhận ra — nhớ đọc trực tiếp bài gốc nếu cần dẫn số liệu cụ thể, không suy đoán số ngoài bài.",
            "<strong>Áp dụng ngay vào Proposal & Bảo vệ 27/12:</strong> Tránh tuyệt đối câu khẳng định quá đà kiểu <em>'This routine will definitely prove...'</em> → đổi sang <em>'This routine is expected to support...', 'The findings may suggest...', 'Within this specific context...'</em>."
          ],
          keyEn: "Appropriate hedging aligns claims with the actual strength of evidence and helps researchers avoid overclaiming.",
          keyEnVi: "Ngôn ngữ rào đón phù hợp giúp khẳng định khớp với sức nặng thực sự của bằng chứng và giúp nhà nghiên cứu tránh nói quá.",
          grade6Example: "Soi lại phần Expected Results trong Proposal của chị: thay vì 'Grade 6 students will master complete sentences', viết chuẩn B2 có hedging: 'The experimental class is expected to show greater improvement in complete-sentence answers after controlling for pre-test scores, although grammatical accuracy may develop more slowly.'",
          diagram: {
            type: "compare",
            title: "Nâng cấp câu viết Proposal nhờ Hedging",
            items: [
              { label: "Overclaim (Nên tránh)", sub: "'This study proves that sentence frames always fix Grade 6 speaking.'", tone: "coral" },
              { label: "Hedged B2 (Chuẩn học thuật)", sub: "'This routine may help improve complete-sentence answers in similar Grade 6 classes.'", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Câu tiếng Anh nào sử dụng HEDGING phù hợp nhất cho phần Expected Results trong đề cương bán thực nghiệm ở 1 trường THCS?",
          options: [
            "The intervention will undoubtedly transform English speaking across Vietnam.",
            "The findings are expected to suggest that the routine can support more complete-sentence responses within this classroom context.",
            "Our p-value will certainly prove 100% causation.",
            "The comparison class will completely fail to improve."
          ],
          answerIdx: 1,
          explainVi: "Cụm 'are expected to suggest', 'can support', 'within this classroom context' thể hiện sự thận trọng chuẩn học thuật, không nói quá vượt phạm vi mẫu."
        },
        selfExplainPrompt: "Hãy viết lại câu nói quá sau bằng ngôn ngữ hedging B2 của chị: 'Using flashcards makes every Grade 6 student remember 100% of new words.'",
        cardSeed: {
          term: "hedging",
          ipa: "/ˈhedʒɪŋ/",
          vi: "ngôn ngữ rào đón thận trọng",
          explain: "Cách dùng từ ngữ (may, might, suggest, tend to, is expected to) để điều chỉnh mức độ khẳng định cho tương xứng với bằng chứng, tránh nói quá (overclaim).",
          example: "Viết 'The routine is expected to improve...' thay vì 'The routine will definitely prove...'."
        }
      }
    ]
  },

  /* ==================== CLASS 9 (6 mẩu!) ==================== */
  {
    classNum: 9,
    date: "19/12",
    title: "Mixed Methods & Action Research",
    titleVi: "Phương pháp Hỗn hợp & Nghiên cứu Hành động (Buổi sắp tới!)",
    readings: "P&P Ch. 4 & Ch. 11; M&R Ch. 15 & Ch. 18; Dinh et al. (2025) — AI tools, communication strategies & vocabulary adaptation",
    goalVi: "Chuẩn bị thật chắc cho Class 9 (19/12): hiểu bản chất tích hợp của Mixed Methods, thuộc 5 lý do kết hợp (Greene et al.), phân biệt các thiết kế MM, làm chủ chu trình Action Research so với Quasi-experiment của chị, và chuẩn bị đọc Dinh et al. (2025).",
    brainDumpKeyPoints: [
      "Mixed Methods (MM) KHÔNG phải ghép cơ học bảng hỏi + phỏng vấn: bắt buộc phải có lý do kết hợp (rationale) và điểm tích hợp (integration) ở cấp thiết kế, phương pháp và diễn giải.",
      "5 lý do kinh điển dùng MM (Greene et al.): Triangulation (kiểm chứng chéo), Complementarity (bổ trợ sâu hơn), Development (kết quả bước 1 thiết kế bước 2), Initiation (khám phá mâu thuẫn mới), Expansion (mở rộng phạm vi).",
      "Hệ hình phổ biến của MM là Pragmatism (thuyết thực dụng). 3 thiết kế cốt lõi: Convergent parallel (QUAN+QUAL song song), Explanatory sequential (QUAN→qual, như Dang 2026), Exploratory sequential (QUAL→quan).",
      "Action Research (AR) do chính giáo viên đứng lớp thực hiện nhằm cải thiện ngay thực hành dạy học tại bối cảnh mình theo chu trình xoắn ốc: Plan → Act → Observe → Reflect.",
      "So sánh then chốt: Đề tài lớp 6 của chị là Quasi-experiment (2 lớp, có nhóm so sánh, quy trình cố định 10 tuần, kiểm định ANCOVA) ≠ Action Research (không bắt buộc nhóm đối chứng, điều chỉnh liên tục qua nhiều vòng lặp).",
      "Bài đọc Dinh et al. (2025) nghiên cứu chấp nhận công cụ AI và tác động tới chiến lược giao tiếp & thích nghi từ vựng của SV chuyên Anh VN; hạn 19/12 cũng là hạn nộp Abstract final 250 từ & Proposal draft 1."
    ],
    modules: [
      {
        id: "c9-m1",
        title: "Mixed Methods: Không chỉ 'ghép đại' — Cần Rationale & Integration",
        minutes: 4,
        pretest: {
          q: "Nếu một luận văn phát 100 bảng hỏi và phỏng vấn 5 học sinh, nhưng chương 4 trình bày 2 phần tách biệt hoàn toàn không liên hệ gì với nhau — thầy có công nhận đó là Mixed Methods tốt không? Vì sao?",
          keyHint: "Không! Thiếu INTEGRATION (tích hợp hai nhánh dữ liệu) và thiếu RATIONALE (lý do vì sao một phương pháp đơn lẻ chưa đủ) — đó chỉ là 2 tiểu nghiên cứu nằm chung một bìa!"
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 4 và M&R Ch. 18 (tích hợp công cụ corpus vào mixed methods), Mixed Methods Research (MMR) là việc thu thập, phân tích và <strong>tích hợp có chủ đích</strong> cả dữ liệu định lượng lẫn định tính trong cùng một nghiên cứu để tạo hiểu biết đầy đủ hơn từng nhánh riêng lẻ (1 + 1 > 2).",
          bulletsVi: [
            "<strong>Bắt buộc phải có Rationale (Lý do kết hợp):</strong> Phải trả lời được: 'Tại sao chỉ làm định lượng hoặc chỉ làm định tính là chưa đủ cho RQ này?'.",
            "<strong>Linh hồn là Integration (Tích hợp — Fetters et al., nhắc trong Dang 2026):</strong> Tích hợp diễn ra ở 3 tầng: (1) <em>Design level</em> (trình tự nối tiếp hay song song); (2) <em>Method level</em> (connecting: người phỏng vấn lấy từ mẫu khảo sát; building: kết quả bước 1 tạo câu hỏi bước 2); (3) <em>Interpretation/Reporting level</em> (đặt số và lời cạnh nhau trong thảo luận hoặc bảng joint display).",
            "<strong>3 kết cục khi tích hợp:</strong> <em>Confirmation</em> (hai nguồn xác nhận nhau), <em>Expansion</em> (nguồn này mở rộng/bổ sung điều nguồn kia chưa thấy), <em>Discordance</em> (hai nguồn mâu thuẫn — rất quý để đào sâu giải thích!)."
          ],
          keyEn: "True mixed methods research requires an explicit rationale for combining quantitative and qualitative strands and meaningful integration of their findings.",
          keyEnVi: "Nghiên cứu phương pháp hỗn hợp thực thụ đòi hỏi lý do kết hợp rõ ràng giữa nhánh định lượng và định tính cùng sự tích hợp có ý nghĩa giữa các phát hiện.",
          grade6Example: "Vì đề tài lớp 6 hiện tại của chị chỉ dùng điểm thi nói 0–30 (thuần định lượng) để làm thật gọn trong 10 tuần, chị KHÔNG gọi nó là Mixed Methods — nhưng ở phần Future Research, chị có thể gợi ý mở rộng sang Mixed Methods (thêm phỏng vấn HS sau 10 tuần để hiểu vì sao một số em vẫn ngại nói).",
          diagram: {
            type: "flow",
            title: "3 Tầng Tích hợp (Integration) trong Mixed Methods",
            items: [
              { label: "1. Design Level", sub: "Chọn trình tự (Song song hay Nối tiếp)", tone: "teal" },
              { label: "2. Method Level", sub: "Kết nối mẫu & công cụ giữa 2 pha", tone: "gold" },
              { label: "3. Interpretation", sub: "Đối chiếu QUAN + QUAL → Confirmation / Expansion / Discordance", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Trong Mixed Methods, nếu dữ liệu khảo sát cho thấy học sinh 'ít lo âu' nhưng khi phỏng vấn sâu các em lại kể rất căng thẳng lúc bị gọi nói, kết cục tích hợp này gọi là gì?",
          options: [
            "Confirmation (Xác nhận)",
            "Discordance (Không nhất quán / Mâu thuẫn)",
            "Randomization",
            "Attrition"
          ],
          answerIdx: 1,
          explainVi: "Discordance xảy ra khi nhánh QUAN và QUAL không khớp nhau — nhà nghiên cứu không giấu đi mà tìm nguyên nhân (VD: thiên lệch đẹp lòng trên bảng hỏi)."
        },
        selfExplainPrompt: "Nếu chị có thêm thời gian để mở rộng đề tài lớp 6 thành Mixed Methods, chị sẽ tích hợp thêm dữ liệu định tính ở bước nào và để giải quyết câu hỏi gì?",
        cardSeed: {
          term: "integration (mixed methods)",
          ipa: "/ˌɪntɪˈɡreɪʃən/",
          vi: "sự tích hợp dữ liệu (phương pháp hỗn hợp)",
          explain: "Sự kết nối có chủ đích giữa dữ liệu định lượng và định tính ở cấp thiết kế, phương pháp và diễn giải (tạo confirmation, expansion hoặc discordance).",
          example: "Dang (2026) tích hợp survey 715 SV với 11 phỏng vấn để đề xuất thang cường độ lo âu mới."
        }
      },
      {
        id: "c9-m2",
        title: "5 Lý do kinh điển dùng Mixed Methods (Greene et al.)",
        minutes: 4,
        pretest: {
          q: "Chị nhớ tên 5 lý do kinh điển để kết hợp định lượng + định tính không? (Gợi ý: T – C – D – I – E). Thử đoán nghĩa của 'Triangulation' và 'Development'.",
          keyHint: "Triangulation (đối chiếu kiểm chứng chéo), Complementarity (bổ trợ làm rõ), Development (kết quả bước 1 xây công cụ bước 2), Initiation (tìm mâu thuẫn mới), Expansion (mở rộng phạm vi)."
        },
        lecture: {
          summaryVi: "Khi trình bày Class 9 hoặc phản biện một bài báo Mixed Methods, thuộc lòng 5 lý do của Greene et al. giúp chị gọi tên cực chuẩn mục đích kết hợp của tác giả:",
          bulletsVi: [
            "<strong>1. Triangulation (Tam giác hoá):</strong> Dùng hai phương pháp khác nhau để đối chiếu, kiểm chứng chéo xem kết quả có hội tụ không (tăng độ tin cậy).",
            "<strong>2. Complementarity (Bổ trợ):</strong> Dùng nhánh này để giải thích sâu hơn, làm rõ sắc thái hoặc khía cạnh khác của nhánh kia (VD: điểm test cho thấy 'tăng bao nhiêu', phỏng vấn giải thích 'vì sao tăng').",
            "<strong>3. Development (Phát triển nối tiếp):</strong> Dùng kết quả bước 1 để xây dựng công cụ hoặc chọn mẫu cho bước 2 (VD: phỏng vấn trước để xây bảng hỏi; hoặc khảo sát trước để chọn 11 người phỏng vấn như Dang 2026).",
            "<strong>4. Initiation (Khởi phát góc nhìn mới):</strong> Chủ động tìm kiếm các điểm mâu thuẫn, nghịch lý giữa hai nguồn dữ liệu để đặt lại câu hỏi sâu hơn.",
            "<strong>5. Expansion (Mở rộng phạm vi):</strong> Dùng các phương pháp khác nhau cho các mảng câu hỏi khác nhau trong cùng một dự án lớn (VD: đo thành tích HS bằng test, đồng thời tìm hiểu quá trình triển khai của GV bằng quan sát)."
          ],
          keyEn: "Five classic rationales for mixed methods are triangulation, complementarity, development, initiation, and expansion.",
          keyEnVi: "Năm lý do kinh điển của phương pháp hỗn hợp là tam giác hoá, bổ trợ, phát triển nối tiếp, khởi phát góc nhìn mới và mở rộng phạm vi.",
          grade6Example: "Nếu chị phỏng vấn 6 em lớp 6 để xem các em thường vướng gì khi nói, rồi dùng chính những ý đó để thiết kế một bảng hỏi chuẩn cho toàn khối 6 → đó là lý do <strong>Development</strong>!",
          diagram: {
            type: "flow",
            title: "Mẹo nhớ 5 lý do Mixed Methods: T – C – D – I – E",
            items: [
              { label: "Triangulation", sub: "Kiểm chứng chéo hội tụ", tone: "teal" },
              { label: "Complementarity", sub: "Bổ trợ, làm rõ chiều sâu", tone: "teal" },
              { label: "Development", sub: "Bước 1 nuôi thiết kế bước 2", tone: "gold" },
              { label: "Initiation", sub: "Tìm mâu thuẫn, góc nhìn mới", tone: "coral" },
              { label: "Expansion", sub: "Mở rộng nhiều mảng câu hỏi", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Một nhà nghiên cứu phỏng vấn trước 10 giáo viên tiếng Anh để tìm ra các rào cản dạy nói, sau đó dùng kết quả này để soạn các câu hỏi cho bảng khảo sát 300 giáo viên. Đây là lý do Mixed Methods nào?",
          options: [
            "Development (Phát triển nối tiếp)",
            "Initiation (Khởi phát mâu thuẫn)",
            "Triangulation thuần tuý",
            "Action Research"
          ],
          answerIdx: 0,
          explainVi: "Kết quả của pha 1 được dùng trực tiếp để phát triển công cụ cho pha 2 chính là rationale Development."
        },
        selfExplainPrompt: "Phân biệt bằng 1 ví dụ lớp 6 sự khác nhau giữa Triangulation (kiểm chứng chéo) và Complementarity (bổ trợ).",
        cardSeed: {
          term: "5 MM rationales (T-C-D-I-E)",
          ipa: "/ˌræʃəˈnɑːlz/",
          vi: "5 lý do dùng phương pháp hỗn hợp",
          explain: "Triangulation (kiểm chứng chéo), Complementarity (bổ trợ), Development (bước 1 xây bước 2), Initiation (tìm mâu thuẫn mới), Expansion (mở rộng phạm vi).",
          example: "Dùng phỏng vấn giải thích sâu vì sao điểm khảo sát lo âu đọc cao = Complementarity."
        }
      },
      {
        id: "c9-m3",
        title: "Pragmatism & 3 Thiết kế Mixed Methods cốt lõi",
        minutes: 4,
        pretest: {
          q: "Chị còn nhớ hệ hình triết học nào thường làm nền cho Mixed Methods không? Và trong thiết kế 'QUAN → qual' (chữ in hoa nghĩa là gì?), nhánh nào làm trước và nhánh nào giữ vai trò chính?",
          keyHint: "Hệ hình Pragmatism (thuyết thực dụng). Chữ IN HOA = ưu tiên chính (priority); mũi tên → = nối tiếp (sequential) → QUAN làm trước và giữ vai trò chính (Explanatory sequential)!"
        },
        lecture: {
          summaryVi: "Thay vì tranh cãi triết học giữa hai phe định lượng và định tính, Mixed Methods thường dựa vào <strong>Pragmatism (Thuyết thực dụng)</strong>: chọn công cụ nào trả lời tốt nhất vấn đề thực tế. Trong ký hiệu viết tắt: chữ <strong>IN HOA</strong> chỉ nhánh ưu tiên, <code>+</code> là song song, <code>→</code> là nối tiếp.",
          bulletsVi: [
            "<strong>1. Convergent Parallel (QUAN + QUAL):</strong> Thu định lượng và định tính song song trong cùng giai đoạn, phân tích riêng rồi đặt cạnh nhau đối chiếu xem có hội tụ không. <em>Nhanh hơn nhưng đòi hỏi xử lý khéo nếu kết quả vênh nhau.</em>",
            "<strong>2. Explanatory Sequential (QUAN → qual):</strong> Thu và phân tích định lượng trước để thấy xu hướng rộng, rồi dùng định tính theo sau để <em>giải thích</em> các con số (chính là thiết kế của <strong>Dang, 2026</strong>!).",
            "<strong>3. Exploratory Sequential (QUAL → quan):</strong> Khám phá định tính trước khi bối cảnh còn mới/chưa có thang đo sẵn → dùng phát hiện định tính để xây công cụ/bảng hỏi → kiểm định định lượng trên mẫu lớn."
          ],
          keyEn: "Grounded in pragmatism, core mixed methods designs include convergent parallel, explanatory sequential (QUAN to qual), and exploratory sequential (QUAL to quan).",
          keyEnVi: "Dựa trên thuyết thực dụng, các thiết kế hỗn hợp cốt lõi gồm hội tụ song song, tuần tự giải thích (QUAN → qual) và tuần tự khám phá (QUAL → quan).",
          grade6Example: "Mẹo đọc ký hiệu trong 3 giây ở Class 9: thấy <em>Explanatory</em> = giải thích số bằng lời (QUAN → qual); thấy <em>Exploratory</em> = khám phá trước rồi đo rộng (QUAL → quan); thấy <em>Convergent</em> = làm song song rồi chập lại (QUAN + QUAL).",
          diagram: {
            type: "compare",
            title: "3 Thiết kế Mixed Methods cốt lõi",
            items: [
              { label: "Convergent (QUAN + QUAL)", sub: "Thu song song → So sánh đối chiếu hội tụ", tone: "teal" },
              { label: "Explanatory (QUAN → qual)", sub: "Số trước → Lời giải thích sau (VD: Dang 2026)", tone: "coral" },
              { label: "Exploratory (QUAL → quan)", sub: "Khám phá định tính trước → Xây công cụ đo rộng sau", tone: "gold" }
            ]
          }
        },
        recheck: {
          q: "Một nghiên cứu thu điểm kiểm tra nói của 120 học sinh trước, sau đó chọn 6 em tiến bộ nhiều nhất và 6 em tiến bộ ít nhất để phỏng vấn tìm hiểu nguyên nhân. Đây là thiết kế nào?",
          options: [
            "Exploratory sequential design (QUAL → quan)",
            "Explanatory sequential design (QUAN → qual)",
            "Convergent parallel design (QUAN + QUAL)",
            "Systematic review"
          ],
          answerIdx: 1,
          explainVi: "Làm định lượng trước rồi chọn người từ kết quả định lượng để phỏng vấn giải thích 'vì sao' chính là Explanatory sequential design!"
        },
        selfExplainPrompt: "Giải thích bằng lời của chị sự khác nhau giữa Explanatory sequential và Exploratory sequential — chỉ cần nhớ từ khoá nào để không bao giờ nhầm?",
        cardSeed: {
          term: "explanatory vs. exploratory sequential",
          ipa: "/ɪkˈsplænətri/ vs. /ɪkˈsplɔːrətri sɪˈkwenʃl/",
          vi: "tuần tự giải thích vs. tuần tự khám phá",
          explain: "Explanatory (QUAN → qual) dùng định tính giải thích kết quả số; Exploratory (QUAL → quan) khám phá định tính trước để xây công cụ đo định lượng.",
          example: "Dang (2026) là explanatory sequential: khảo sát 715 SV trước, phỏng vấn 11 SV sau để giải thích."
        }
      },
      {
        id: "c9-m4",
        title: "Action Research: Giáo viên làm nhà nghiên cứu ngay trong lớp mình",
        minutes: 4,
        pretest: {
          q: "Action Research (Nghiên cứu hành động) có mục tiêu chính là 'phát hiện quy luật phổ quát cho toàn thế giới' hay 'cải thiện trực tiếp một vấn đề ngay trong lớp học của chính giáo viên'?",
          keyHint: "Cải thiện trực tiếp thực hành dạy và học ngay trong bối cảnh lớp mình — do chính người trong cuộc (practitioner researcher) thực hiện!"
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 11 (Anne Burns) và M&R Ch. 15 (Banegas & Consoli), Action Research (AR) trong dạy ngôn ngữ giúp giáo viên tự cải thiện việc dạy (AR cũng dùng trong nhiều nghề khác): thay vì chờ các nhà khoa học bên ngoài vào nghiên cứu, chính giáo viên biến lớp học của mình thành không gian tìm tòi có hệ thống để tháo gỡ khó khăn thật.",
          bulletsVi: [
            "<strong>Practitioner researcher (Người thực hành – nhà nghiên cứu):</strong> Giáo viên tự nhận diện 'nút thắt' trong lớp mình (VD: HS lớp 6 im lặng giờ speaking), tự can thiệp, thu thập bằng chứng có hệ thống và tự đổi mới cách dạy.",
            "<strong>Bản chất kép (Action + Research):</strong> Vừa có <em>hành động thay đổi có chủ đích</em> (action), vừa có <em>thu dữ liệu và phân tích bài bản</em> (research — không phải chỉ dạy thử theo cảm tính!).",
            "<strong>Dữ liệu linh hoạt:</strong> Có thể dùng cả nhật ký giảng dạy, ghi âm lớp học, bài làm học sinh, phản hồi nhanh (exit tickets), dự giờ đồng nghiệp (critical friend).",
            "<strong>Ưu điểm & Giới hạn:</strong> Gắn sát thực tiễn lớp học và tạo phát triển nghề nghiệp sâu cho GV; nhưng vì tập trung giải quyết bối cảnh riêng nên không đặt mục tiêu khái quát thống kê rộng và dễ chịu ảnh hưởng chủ quan nếu thiếu phản tư/tam giác hoá."
          ],
          keyEn: "Action research empowers teachers as practitioner researchers to systematically investigate and improve specific challenges in their own classrooms.",
          keyEnVi: "Nghiên cứu hành động trao quyền cho giáo viên với tư cách người thực hành–nhà nghiên cứu để điều tra có hệ thống và cải thiện các thách thức cụ thể ngay trong lớp mình.",
          grade6Example: "Thật ra khởi điểm đề tài lớp 6 của chị mang tinh thần rất gần Action Research (chị thấy HS mình đáp 1 từ nên muốn cải thiện), nhưng chị đã nâng nó thành thiết kế <strong>Quasi-experimental</strong> có 2 lớp so sánh và ANCOVA để kiểm định tác động chặt hơn!",
          diagram: {
            type: "compare",
            title: "Phân biệt Dạy học thử nghiệm thường vs. Action Research",
            items: [
              { label: "Dạy thử cảm tính", sub: "Thử mẹo mới → thấy 'có vẻ vui' → không ghi dữ liệu hệ thống", tone: "coral" },
              { label: "Action Research chuẩn", sub: "Có câu hỏi rõ → thu bằng chứng đa nguồn → phản tư → điều chỉnh vòng 2", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Điểm nào phân biệt Action Research với việc giáo viên chỉ đơn thuần 'đổi cách dạy mới cho lớp vui hơn'?",
          options: [
            "Action Research phải thuê chuyên gia từ nước ngoài về dạy.",
            "Action Research kết hợp hành động cải tiến với việc thu thập, phân tích bằng chứng có hệ thống và phản tư theo chu trình.",
            "Action Research bắt buộc phải có từ 500 học sinh trở lên.",
            "Action Research không được dùng bất kỳ số liệu nào."
          ],
          answerIdx: 1,
          explainVi: "Nếu chỉ đổi cách dạy mà không thu thập và phân tích dữ liệu có hệ thống thì chỉ là 'action', chưa phải 'action research'."
        },
        selfExplainPrompt: "Vai trò của một 'critical friend' (đồng nghiệp phản biện) trong Action Research giúp giáo viên khắc phục điểm yếu nào?",
        cardSeed: {
          term: "action research (AR)",
          ipa: "/ˈækʃn rɪˈsɜːtʃ/",
          vi: "nghiên cứu hành động",
          explain: "Nghiên cứu do chính giáo viên/người thực hành thực hiện ngay trong lớp mình theo chu trình lặp có hệ thống nhằm giải quyết vấn đề thực tiễn và cải thiện giảng dạy.",
          example: "Cô giáo thử đổi cách tổ chức pair-work, ghi âm + hỏi HS, rồi điều chỉnh tiếp ở vòng 2."
        }
      },
      {
        id: "c9-m5",
        title: "Chu trình xoắn ốc AR (Plan–Act–Observe–Reflect) vs. Quasi-Experiment của chị",
        minutes: 4,
        pretest: {
          q: "Thầy rất có thể sẽ hỏi lúc bảo vệ hoặc ở Class 9: 'Chị tự dạy chính lớp 6 của mình — vậy tại sao đề tài chị là Quasi-Experiment chứ không phải Action Research?'. Chị phân biệt dựa vào 3 tiêu chí nào?",
          keyHint: "1. Có nhóm so sánh (comparison group) hay không; 2. Can thiệp cố định suốt 10 tuần hay điều chỉnh liên tục giữa chừng; 3. Mục tiêu kiểm định hiệu quả thống kê (ANCOVA) hay cải tiến xoắn ốc tại chỗ."
        },
        lecture: {
          summaryVi: "Đây là cặp thiết kế dễ nhầm nhất đối với giáo viên đứng lớp làm nghiên cứu. Nắm chắc chu trình AR và bảng đối chiếu với đề tài lớp 6 của chị sẽ giúp chị ghi điểm tuyệt đối ở cả Class 9 lẫn buổi bảo vệ 27/12!",
          bulletsVi: [
            "<strong>Chu trình xoắn ốc 4 bước của Action Research (Kemmis & McTaggart / Burns):</strong> (1) <strong>Plan</strong> (xác định vấn đề & lập kế hoạch hành động) → (2) <strong>Act</strong> (triển khai can thiệp trong lớp) → (3) <strong>Observe</strong> (quan sát, thu dữ liệu tác động) → (4) <strong>Reflect</strong> (phản tư kết quả để điều chỉnh kế hoạch cho <em>Vòng 2</em> — Revised Plan → Act → Observe → Reflect!).",
            "<strong>Điểm khác cốt lõi #1 — Điều chỉnh giữa chừng:</strong> AR <em>khuyến khích</em> sửa đổi kế hoạch ngay khi thấy trục trặc sang vòng 2; còn Quasi-experiment của chị giữ <strong>quy trình ổn định 10 tuần</strong> để đo sạch hiệu ứng của IV.",
            "<strong>Điểm khác cốt lõi #2 — Nhóm so sánh & Phân tích:</strong> AR thường chỉ làm trên chính 1 lớp mình dạy (không cần nhóm so sánh); Quasi-experiment của chị có <strong>2 lớp nguyên vẹn (6/1 & 6/2)</strong>, bốc thăm lớp, pre/post-test, 2 người chấm độc lập (đồng nghiệp chỉ mù lớp/nhóm (blind to class only)) và kiểm định <strong>ANCOVA</strong>."
          ],
          keyEn: "Action research follows iterative Plan–Act–Observe–Reflect cycles to adjust teaching in one context, whereas my quasi-experiment tests a fixed 10-week routine against a comparison group using ANCOVA.",
          keyEnVi: "Nghiên cứu hành động đi theo các vòng lặp Lập kế hoạch–Hành động–Quan sát–Phản tư để điều chỉnh việc dạy, trong khi bán thực nghiệm của tôi kiểm định một quy trình cố định 10 tuần đối chiếu với nhóm so sánh bằng ANCOVA.",
          grade6Example: "Câu trả lời bỏ túi cho Class 9 & Bảo vệ 27/12: 'Even though I teach my own school's classes, my design is quasi-experimental rather than action research because I use a fixed 10-week intervention, a comparison class, blind scoring, and ANCOVA to evaluate causal effects.' (Lưu ý: vì có bốc thăm lớp, hãy xác nhận với thầy cách gọi quasi-experimental.)",
          diagram: {
            type: "cycle",
            title: "Chu trình xoắn ốc Action Research (4 bước lặp)",
            items: [
              { label: "1. PLAN", sub: "Chẩn đoán vấn đề & lên kế hoạch", tone: "teal" },
              { label: "2. ACT", sub: "Thực thi can thiệp trên lớp", tone: "gold" },
              { label: "3. OBSERVE", sub: "Thu bằng chứng hệ thống", tone: "coral" },
              { label: "4. REFLECT", sub: "Đánh giá → Sửa kế hoạch Vòng 2", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Thứ tự 4 bước chuẩn của một vòng Action Research là gì?",
          options: [
            "Pre-test → Post-test → ANCOVA → Publish",
            "Plan → Act → Observe → Reflect",
            "Search → Screen → Appraise → Synthesize",
            "Open → Axial → Selective → Saturation"
          ],
          answerIdx: 1,
          explainVi: "Chu trình xoắn ốc kinh điển của Action Research là Plan → Act → Observe → Reflect, sau đó điều chỉnh sang chu trình tiếp theo."
        },
        selfExplainPrompt: "Giả sử sau 10 tuần làm xong đề tài Quasi-experiment, chị muốn chuyển sang làm 1 vòng Action Research ở học kỳ sau cho chính lớp 6 đó — chị sẽ làm bước Plan–Act–Observe–Reflect cụ thể ra sao?",
        cardSeed: {
          term: "AR cycle (Plan–Act–Observe–Reflect)",
          ipa: "/plæn – ækt – əbˈzɜːv – rɪˈflekt/",
          vi: "chu trình 4 bước Nghiên cứu hành động",
          explain: "Vòng xoắn ốc lặp lại: Lập kế hoạch → Hành động can thiệp → Quan sát/thu dữ liệu → Phản tư và điều chỉnh cho vòng tiếp theo.",
          example: "Thử khung câu tuần 1–3 (Act), nghe lại ghi âm (Observe), thấy HS vấp ngữ pháp thì điều chỉnh (Reflect → Plan vòng 2)."
        }
      },
      {
        id: "c9-m6",
        title: "Tổng kết bảng của thầy Minh Class 9 (4 chiều MM, 3 chiều AR, Rigor & Title ≤ 15 từ)",
        minutes: 4,
        pretest: {
          q: "Ở cuối bài giảng Class 9 (19/12), thầy Minh chốt 4 chiều thiết kế Mixed Methods, 3 chiều Action Research, 3 tiêu chí đánh giá Rigor của AR và quy tắc đặt Title Proposal là gì?",
          keyHint: "4 chiều MM: Strands–Timing–Weighting–Mixing; 3 chiều AR: Context–Agents–Issue; 3 tiêu chí Rigor của AR: Triangulation + Practical testing + Compatibility với giá trị trường học; Title Proposal ≤ 15 từ & không dùng từ mơ hồ như 'perception' mà thiếu cách đo!"
        },
        lecture: {
          summaryVi: "Đây là toàn bộ những điểm chốt trực tiếp từ băng giảng của TS. Huỳnh Quang Minh trên lớp ngày 19/12 (Class 9) cùng bài thảo luận Dinh et al. (2025):",
          bulletsVi: [
            "<strong>Vị trí trên trục Paradigm thầy vẽ trên bảng:</strong> Giữa <em>Positivism</em> (thực tại cố định, QUAN kiểm định mối quan hệ — VD: đi học trễ & điểm thi cuối kỳ) và <em>Constructivism</em> (đa thực tại kiến tạo xã hội, QUAL tìm hiểu sâu) là vùng ở giữa cho <strong>Pragmatism → Mixed Methods</strong> (lấy vấn đề làm trung tâm, VD thầy nêu: <em>school diet & biến động kết quả học tập</em>) và <strong>Transformative Paradigm → Action Research</strong> (trao quyền & tạo thay đổi tích cực).",
            "<strong>4 chiều thiết kế Mixed Methods & Rigor của MM:</strong> (1) <em>Strands</em> (nhánh QUAN & QUAL), (2) <em>Timing</em> (Concurrent song song hay Sequential nối tiếp), (3) <em>Weighting</em> (Equal cân bằng hay Unequal ưu tiên), (4) <em>Mixing</em> (Combining, Connecting, Merging). Đánh giá độ chặt (rigor) của MM qua 2 câu hỏi: <em>từng nhánh QUAN/QUAL mạnh cỡ nào</em> và <em>hai nhánh tích hợp vào nhau chặt cỡ nào</em>.",
            "<strong>3 chiều Action Research & 3 tiêu chí Validity/Rigor của AR:</strong> 3 chiều là <em>Context – Agents – Issue</em> (luồng đi theo vòng tròn <em>circular</em> khác luồng tuyến tính <em>linear</em> của MM). Đánh giá AR dựa trên: (1) <em>Triangulation</em> (đối chiếu phỏng vấn, quan sát, bài kiểm tra), (2) <em>Practical testing</em> (giải pháp có thực sự hiệu quả với HS, đồng nghiệp, nhà trường không), (3) <em>Compatibility</em> (có phù hợp bối cảnh và giá trị giáo dục của trường không).",
            "<strong>Quy tắc Proposal thầy dặn & Bài Dinh et al. (2025):</strong> Tiêu đề Proposal <strong>tối đa ≤ 15 từ</strong> (tiêu đề của chị 12 từ — chuẩn!), tránh từ mơ hồ như <em>'perception'</em> nếu không chỉ rõ đo bằng công cụ gì. Bài nhóm G (<em>Dinh et al., 2025, Acta Psychologica</em>) khảo sát sự chấp nhận công cụ AI, chiến lược giao tiếp và thích nghi từ vựng của SV chuyên Anh Việt Nam."
          ],
          keyEn: "Mixed methods sits in pragmatism with linear concurrent or sequential strands evaluated by component strength and integration, whereas action research sits in the transformative paradigm with circular cycles evaluated by triangulation, practical testing, and contextual fit.",
          keyEnVi: "Phương pháp hỗn hợp thuộc thuyết thực dụng với các nhánh tuyến tính song song/nối tiếp được đánh giá qua độ mạnh từng nhánh và mức tích hợp, còn nghiên cứu hành động thuộc hệ hình chuyển hoá với vòng lặp tròn được đánh giá qua đối chiếu đa nguồn, thử nghiệm thực tế và độ tương thích bối cảnh.",
          grade6Example: "Áp vào Proposal của chị: Title 12 từ (≤ 15 từ), không dùng từ mơ hồ 'perception' mà đo thẳng <strong>complete-sentence answers (0–30 điểm, neo theo AS-unit Foster et al., 2000)</strong>!",
          diagram: {
            type: "compare",
            title: "Tổng kết bảng của thầy Minh cuối buổi Class 9 (19/12)",
            items: [
              { label: "Mixed Methods (Pragmatism)", sub: "4 chiều: Strands • Timing • Weighting • Mixing | Luồng Linear | Rigor: Component strength + Integration", tone: "teal" },
              { label: "Action Research (Transformative)", sub: "3 chiều: Context • Agents • Issue | Luồng Circular | Rigor: Triangulation + Practical testing + School fit", tone: "coral" },
              { label: "Luật Proposal Workshop", sub: "Title ≤ 15 từ • Tránh từ mơ hồ ('perception') • Ghi rõ cách đo lường biến", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Theo phần tổng kết cuối giờ Class 9 của thầy Minh, độ chặt chẽ (validity/rigor) của một nghiên cứu Action Research được đánh giá qua 3 yếu tố nào?",
          options: [
            "Phân bổ ngẫu nhiên 1.000 người, p < .001 và mù đôi.",
            "Triangulation (đối chiếu đa nguồn), practical testing (giải pháp hoạt động thực tế ra sao), và độ tương thích (fit/compatibility) với bối cảnh & giá trị nhà trường.",
            "Chỉ cần đếm số trang nhật ký của giáo viên.",
            "Bắt buộc dùng Covidence và sơ đồ PRISMA 2020."
          ],
          answerIdx: 1,
          explainVi: "Thầy Minh chốt rõ 3 tiêu chí đánh giá AR ở phút 08:33–08:35: triangulation cross-checking, practical testing with students/colleagues/school, và fit with school teaching values."
        },
        selfExplainPrompt: "Nếu bạn cùng lớp hỏi: 'Làm sao biết một bài Mixed Methods có rigor cao hay thấp?', chị dùng đúng 2 câu hỏi của thầy Minh trả lời thế nào bằng tiếng Anh B2?",
        cardSeed: {
          term: "4 MM dimensions (Strands-Timing-Weighting-Mixing)",
          ipa: "/strændz – ˈtaɪmɪŋ – ˈweɪtɪŋ – ˈmɪksɪŋ/",
          vi: "4 chiều thiết kế Phương pháp hỗn hợp (bài giảng Class 9)",
          explain: "4 chiều cốt lõi khi thiết kế hoặc phân tích bài Mixed Methods: Số nhánh (QUAN/QUAL), Thời điểm (song song/nối tiếp), Trọng số ưu tiên, và Cách tích hợp dữ liệu.",
          example: "Explanatory sequential có 2 strands, sequential timing, ưu tiên QUAN trước và connecting/building sang qual."
        }
      }
    ]
  },

  /* ==================== CLASS 10 (6 mẩu!) ==================== */
  {
    classNum: 10,
    date: "20/12",
    title: "Systematic Reviews & Meta-Analysis",
    titleVi: "Tổng quan Hệ thống & Phân tích Gộp (Chốt kiến thức trước Bảo vệ)",
    readings: "P&P Ch. 13; M&R Ch. 19; Ngo, Bui, Nguyen, & Huynh (2025) — Generative AI & equity in foreign language education",
    goalVi: "Hiểu quy trình chặt chẽ, lặp lại được của Systematic Review, phân biệt với Narrative Review & Meta-analysis, chuẩn bị đọc bài của chính thầy Minh (Ngo et al., 2025) và hoàn tất chuẩn bị cho buổi bảo vệ 27/12.",
    brainDumpKeyPoints: [
      "Systematic Review (Tổng quan hệ thống) tổng hợp toàn bộ bằng chứng hiện có cho một RQ rõ ràng bằng quy trình công khai, minh bạch và lặp lại được (reproducible) nhằm giảm tối đa thiên lệch chọn bài.",
      "Khác Narrative Review (tổng quan tự sự truyền thống): Narrative dễ phụ thuộc chủ quan tác giả chọn bài nào đọc; Systematic đặt giao thức (protocol), chuỗi tìm kiếm và tiêu chí chọn/loại từ trước.",
      "Quy trình tổng quan hệ thống (báo cáo minh bạch bằng PRISMA): Xác định RQ & Protocol → Tìm kiếm đa cơ sở dữ liệu → Sàng lọc theo tiêu chí (Identification → Screening → Eligibility → Included) → Đánh giá chất lượng (Quality appraisal) → Tổng hợp (Synthesis).",
      "Meta-analysis (Phân tích gộp) là phương pháp tổng hợp thống kê có thể dùng trong Systematic Review khi các nghiên cứu ĐỊNH LƯỢNG đủ tương đồng: gộp thống kê các kích thước hiệu ứng (effect sizes) từ nhiều nghiên cứu thành một hiệu ứng tổng hợp.",
      "Bài đọc Ngo et al. (2025 — có TS. Huỳnh Quang Minh đồng tác giả!) là một systematic review về cách AI tạo sinh (generative AI) định hình công bằng (equity) trong giáo dục ngoại ngữ — khi đọc chú ý protocol, tiêu chí sàng lọc và khung equity.",
      "Sau Class 10 (20/12): chốt Annotated Bibliography (hạn 20/12), sửa Proposal theo góp ý, làm 14 slide và luyện thuyết trình 15' + 10–15' Q&A cho sáng CN 27/12 (lượt thứ 4)!"
    ],
    modules: [
      {
        id: "c10-m1",
        title: "Systematic Review là gì? Khác gì với Narrative Literature Review?",
        minutes: 4,
        pretest: {
          q: "Trong Proposal của chị cũng có phần Literature Review. Theo chị, một bài báo 'Systematic Review' khác với phần Literature Review thông thường (narrative review) ở điểm cốt lõi nào?",
          keyHint: "Systematic Review là một NGHIÊN CỨU ĐỘC LẬP có giao thức (protocol) tìm kiếm, sàng lọc và tổng hợp minh bạch, có thể lặp lại (reproducible) để chống thiên lệch chọn bài!"
        },
        lecture: {
          summaryVi: "Theo P&P Ch. 13 và M&R Ch. 19, Systematic Review (Tổng quan hệ thống) không phải 'đọc nhiều bài rồi kể lại'. Nó là một <strong>nghiên cứu bậc hai (secondary research)</strong> dùng phương pháp chặt chẽ, minh bạch để tổng hợp toàn bộ bằng chứng thực nghiệm trả lời một câu hỏi cụ thể.",
          bulletsVi: [
            "<strong>Narrative Review (Tổng quan tự sự truyền thống):</strong> Tác giả tự chọn các bài mình biết/thấy phù hợp để kể lại bức tranh rộng. <em>Hạn chế:</em> không nói rõ đã tìm ở đâu, loại bài nào → dễ bị thiên lệch chọn lọc (selection bias) và người khác không lặp lại được.",
            "<strong>Systematic Review (Tổng quan hệ thống):</strong> Có RQ sắc nét + <em>Protocol</em> (giao thức) định sẵn + tìm toàn diện trên nhiều cơ sở dữ liệu + tiêu chí chọn/loại (inclusion/exclusion) công khai + báo cáo rõ số bài qua từng vòng sàng lọc → người khác có thể <strong>lặp lại (replicable)</strong>.",
            "<strong>Giá trị lớn nhất:</strong> Cho biết 'toàn bộ bằng chứng khoa học đến nay nói gì?', thấy rõ chỗ nào kết quả đồng thuận, chỗ nào mâu thuẫn và đâu là khoảng trống nghiên cứu thật sự."
          ],
          keyEn: "Unlike a traditional narrative review, a systematic review follows an explicit, transparent, and reproducible protocol to minimize selection bias.",
          keyEnVi: "Khác với tổng quan tự sự truyền thống, tổng quan hệ thống tuân theo một giao thức rõ ràng, minh bạch và lặp lại được nhằm giảm thiểu thiên lệch chọn lọc.",
          grade6Example: "Hiểu Systematic Review giúp chị biết tại sao phần 'Vì sao học kiểu này?' trong app lại trích các phân tích tổng hợp lớn (như Brunmair & Richter 2019; Sailer & Homner 2020) — vì chúng tổng hợp hàng chục nghiên cứu thay vì chỉ tin 1 bài đơn lẻ!",
          diagram: {
            type: "compare",
            title: "Narrative Review vs. Systematic Review",
            items: [
              { label: "Narrative Review", sub: "Chọn bài linh hoạt • Không bắt buộc báo cáo chuỗi tìm & số bài loại • Dễ thiên lệch", tone: "gold" },
              { label: "Systematic Review", sub: "Protocol minh bạch • Tìm đa nguồn • Sàng lọc có tiêu chí • Lặp lại được (Reproducible)", tone: "teal" }
            ]
          }
        },
        recheck: {
          q: "Đặc điểm quan trọng nhất phân biệt Systematic Review với Narrative Literature Review là gì?",
          options: [
            "Systematic Review luôn ngắn hơn Narrative Review.",
            "Systematic Review dùng phương pháp tìm kiếm, sàng lọc và tổng hợp được công bố rõ ràng và lặp lại được nhằm giảm thiên lệch.",
            "Systematic Review chỉ đọc các bài báo xuất bản trong 1 năm gần nhất.",
            "Systematic Review không cần câu hỏi nghiên cứu."
          ],
          answerIdx: 1,
          explainVi: "Tính minh bạch (explicit) và khả năng lặp lại (reproducible) của quy trình tìm kiếm & sàng lọc là dấu hiệu nhận diện số 1 của Systematic Review."
        },
        selfExplainPrompt: "Nếu chị muốn biết 'nhìn chung các nghiên cứu về sentence frames cho học sinh EFL có hiệu quả không?', tại sao đọc 1 bài Systematic Review đáng tin hơn đọc 1 bài nghiên cứu đơn lẻ?",
        cardSeed: {
          term: "systematic review",
          ipa: "/ˌsɪstəˈmætɪk rɪˈvjuː/",
          vi: "tổng quan hệ thống",
          explain: "Nghiên cứu tổng hợp bằng chứng từ nhiều nghiên cứu gốc theo một quy trình công khai, chặt chẽ và lặp lại được nhằm giảm thiên lệch chọn lọc.",
          example: "Ngo et al. (2025) thực hiện systematic review về generative AI và công bằng giáo dục ngoại ngữ."
        }
      },
      {
        id: "c10-m2",
        title: "Chiến lược tìm kiếm (Search Strategy) & Tiêu chí Chọn/Loại",
        minutes: 4,
        pretest: {
          q: "Trong Systematic Review, tại sao tác giả phải ghi nguyên văn chuỗi từ khoá tìm kiếm (Boolean string) và tìm trên nhiều cơ sở dữ liệu (Scopus, Web of Science, ERIC...)?",
          keyHint: "Để bảo đảm tìm bao phủ tối đa (tránh bỏ sót bằng chứng trái chiều) và để nhà nghiên cứu khác có thể chạy lại y hệt chuỗi đó (reproducibility)!"
        },
        lecture: {
          summaryVi: "Chất lượng của một bài Systematic Review bắt đầu từ khâu tìm kiếm: nếu lưới đánh cá có lỗ hổng quá to hoặc chỉ thả ở một góc ao, kết luận tổng hợp sẽ bị lệch (bias).",
          bulletsVi: [
            "<strong>Tìm đa cơ sở dữ liệu + tìm tay (Snowballing):</strong> Thường kết hợp các kho uy tín (Scopus, Web of Science, ERIC, PsycINFO) + quét thêm danh mục tài liệu tham khảo của các bài đã chọn để không bỏ sót bài quan trọng.",
            "<strong>Chuỗi Boolean rõ ràng:</strong> Dùng <code>OR</code> để gom từ đồng nghĩa trong cùng một khái niệm, và <code>AND</code> để giao giữa các khái niệm (VD: <em>('generative AI' OR ChatGPT) AND ('language education' OR EFL) AND (equity OR inequality)</em>).",
            "<strong>Inclusion & Exclusion Criteria (Tiêu chí chọn & loại):</strong> Quy định rõ từ đầu về: khoảng năm xuất bản, ngôn ngữ, loại bài (bài báo thực nghiệm có bình duyệt vs. bài ý kiến), đối tượng học sinh, biến đo lường.",
            "<strong>Publication Bias (Thiên lệch công bố):</strong> Các nghiên cứu có kết quả dương tính (p < .05) dễ được đăng báo hơn nghiên cứu không thấy khác biệt → một số systematic review cẩn trọng tìm thêm cả 'grey literature' (luận văn, kỷ yếu) để giảm thiên lệch này."
          ],
          keyEn: "A rigorous search strategy documents databases, exact Boolean search strings, and pre-specified inclusion and exclusion criteria.",
          keyEnVi: "Một chiến lược tìm kiếm chặt chẽ ghi rõ các cơ sở dữ liệu, chuỗi tìm kiếm Boolean chính xác và tiêu chí chọn/loại được xác định từ trước.",
          grade6Example: "Chính kỹ năng đặt chuỗi Boolean và tiêu chí chọn/loại này chị đã bắt đầu thực hành từ Class 3–4 để lọc ≥20 nguồn chất lượng cho bài Annotated Bibliography nhóm!",
          diagram: {
            type: "flow",
            title: "Cấu trúc một Search Strategy minh bạch",
            items: [
              { label: "1. Khái niệm + Từ đồng nghĩa", sub: "Gom bằng OR", tone: "teal" },
              { label: "2. Giao các khối", sub: "Nối bằng AND", tone: "gold" },
              { label: "3. Đa cơ sở dữ liệu", sub: "Scopus, WoS, ERIC + snowball", tone: "teal" },
              { label: "4. Tiêu chí Chọn/Loại", sub: "Năm, thực nghiệm, đối tượng, ngôn ngữ", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "'Publication bias' (thiên lệch công bố) có thể làm méo kết quả tổng quan hệ thống theo hướng nào?",
          options: [
            "Làm hiệu ứng trông CÓ VẺ LỚN HƠN thực tế vì các nghiên cứu có kết quả tích cực/có ý nghĩa dễ được xuất bản hơn nghiên cứu không có kết quả.",
            "Làm mọi nghiên cứu đều trở thành định tính.",
            "Làm giảm số lượng từ khoá tìm kiếm.",
            "Làm mất danh tính người tham gia."
          ],
          answerIdx: 0,
          explainVi: "Các nghiên cứu 'không ra kết quả' thường bị cất vào ngăn kéo (file-drawer problem), khiến tài liệu xuất bản thiên về kết quả tích cực hơn thực tế."
        },
        selfExplainPrompt: "Thử viết 1 chuỗi Boolean ngắn (có cả OR và AND) nếu chị muốn tìm tài liệu cho đề tài 'sentence-frame speaking routine' ở học sinh THCS.",
        cardSeed: {
          term: "publication bias",
          ipa: "/ˌpʌblɪˈkeɪʃn ˈbaɪəs/",
          vi: "thiên lệch công bố",
          explain: "Hiện tượng các nghiên cứu có kết quả dương tính hoặc p < .05 dễ được đăng tạp chí hơn nghiên cứu không thấy khác biệt, dễ làm tổng quan đánh giá quá cao hiệu quả.",
          example: "Nếu chỉ các bài nói sentence frames hiệu quả mới được đăng, tổng quan có thể bỏ sót các trường hợp không hiệu quả."
        }
      },
      {
        id: "c10-m3",
        title: "Sàng lọc PRISMA & Đánh giá chất lượng (Quality Appraisal)",
        minutes: 4,
        pretest: {
          q: "Khi đọc một bài Systematic Review, chị sẽ thấy sơ đồ phễu lọc từ hàng nghìn bài xuống còn vài chục bài (sơ đồ PRISMA). Tại sao khâu sàng lọc thường có 2 người đọc độc lập và còn thêm bước 'Quality Appraisal'?",
          keyHint: "2 người sàng lọc độc lập giúp giảm sai sót/thiên vị (interrater agreement); Quality Appraisal đánh giá độ vững phương pháp của từng bài gốc để không gộp 'rác' vào kết luận!"
        },
        lecture: {
          summaryVi: "Tìm ra 1.000 bài báo mới chỉ là bước mở đầu. Để chọn đúng những bài xứng đáng đi vào phân tích, Systematic Review cần sàng lọc có tiêu chí và <strong>Quality Appraisal</strong>. <strong>PRISMA</strong> là hướng dẫn báo cáo minh bạch, không phải công cụ đánh giá chất lượng hay phương pháp sàng lọc.",
          bulletsVi: [
            "<strong>4 chặng sơ đồ PRISMA (Preferred Reporting Items for Systematic Reviews and Meta-Analyses):</strong> (1) <em>Identification</em> (tổng số bài tìm được từ các nguồn → xoá bài trùng lặp); (2) <em>Screening</em> (lọc nhanh Tiêu đề & Abstract); (3) <em>Eligibility</em> (đọc toàn văn full-text, ghi rõ lý do loại từng bài!); (4) <em>Included</em> (bộ bài cuối cùng đưa vào tổng hợp).",
            "<strong>Sàng lọc kép (Dual screening):</strong> Thường có ít nhất 2 nhà nghiên cứu sàng lọc độc lập (hoặc kiểm tra chéo một tỷ lệ mẫu), tính độ đồng thuận và thảo luận giải quyết bất đồng.",
            "<strong>Quality Appraisal (Đánh giá chất lượng phương pháp):</strong> Không phải bài nào được đăng cũng có chất lượng như nhau! Tác giả chấm xem từng bài gốc có mô tả rõ thiết kế, cỡ mẫu, công cụ đo tin cậy, kiểm soát nhiễu hay minh bạch định tính không ('garbage in, garbage out')."
          ],
          keyEn: "PRISMA flowcharts transparently track how studies are filtered from identification to inclusion, while quality appraisal evaluates the methodological rigor of each study.",
          keyEnVi: "Sơ đồ PRISMA theo dõi minh bạch cách các nghiên cứu được lọc từ lúc tìm thấy đến khi chọn vào, còn đánh giá chất lượng xem xét độ chặt chẽ phương pháp của từng bài.",
          grade6Example: "Khi đọc bất kỳ bài Systematic Review nào (kể cả bài Ngo et al., 2025 ở Class 10), sơ đồ PRISMA giúp chị nắm luồng và số lượng tài liệu sàng lọc; vẫn phải đọc phương pháp và đánh giá nguy cơ thiên lệch để xét chất lượng tổng quan.",
          diagram: {
            type: "flow",
            title: "Phễu lọc 4 chặng PRISMA",
            items: [
              { label: "1. Identification", sub: "Gom từ các CSDL → bỏ trùng lặp", tone: "teal" },
              { label: "2. Screening", sub: "Lọc qua Tiêu đề & Abstract", tone: "gold" },
              { label: "3. Eligibility", sub: "Đọc toàn văn → ghi rõ lý do loại", tone: "coral" },
              { label: "4. Included", sub: "Bộ nghiên cứu cuối + Quality Appraisal", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Bước 'Quality Appraisal' trong một bài Systematic Review nhằm mục đích gì?",
          options: [
            "Đếm số trang dài nhất của các bài báo.",
            "Đánh giá độ chặt chẽ về phương pháp và nguy cơ thiên lệch của từng nghiên cứu gốc được chọn vào.",
            "Dịch toàn bộ các bài báo sang tiếng Việt.",
            "Tạo câu hỏi trắc nghiệm cho học sinh."
          ],
          answerIdx: 1,
          explainVi: "Nếu các nghiên cứu gốc có thiết kế quá lỏng lẻo mà vẫn gộp chung không đánh giá chất lượng, kết luận của systematic review sẽ kém tin cậy."
        },
        selfExplainPrompt: "Theo chị, vì sao sơ đồ PRISMA yêu cầu phải ghi RÕ LÝ DO loại các bài ở bước đọc toàn văn (Eligibility) thay vì chỉ ghi 'đã loại 50 bài'?",
        cardSeed: {
          term: "PRISMA & quality appraisal",
          ipa: "/ˈprɪzmə/ & /ˈkwɒləti əˈpreɪzl/",
          vi: "sơ đồ sàng lọc PRISMA & đánh giá chất lượng",
          explain: "PRISMA là chuẩn báo cáo minh bạch số bài qua các vòng Identification → Screening → Eligibility → Included; Quality appraisal đánh giá độ chặt phương pháp của từng nghiên cứu gốc.",
          example: "Nhìn sơ đồ PRISMA giúp người đọc kiểm chứng xem tác giả có lọc bài minh bạch hay không."
        }
      },
      {
        id: "c10-m4",
        title: "Tổng hợp (Synthesis) & Phân tích gộp (Meta-Analysis)",
        minutes: 4,
        pretest: {
          q: "Có phải MỌI bài Systematic Review đều là Meta-analysis không? Meta-analysis là phương pháp tổng hợp loại kết quả nào?",
          keyHint: "KHÔNG phải mọi Systematic Review đều là Meta-analysis! Meta-analysis là phương pháp gộp thống kê kết quả ĐỊNH LƯỢNG; một Systematic Review có thể có hoặc không dùng nó."
        },
        lecture: {
          summaryVi: "Đây là câu phân biệt cực hay bị hỏi trong Class 10: sau khi lọc xong bộ nghiên cứu cuối cùng, tác giả 'tổng hợp' (synthesize) bằng cách nào?",
          bulletsVi: [
            "<strong>1. Narrative / Thematic Synthesis (Tổng hợp tường thuật / theo chủ đề):</strong> Dùng khi các nghiên cứu gốc quá khác nhau về thiết kế, công cụ đo hoặc bao gồm nghiên cứu định tính/hỗn hợp → tổng hợp theo khung chủ đề, mô hình hoặc bảng đối chiếu (như tổng quan về equity trong giáo dục).",
            "<strong>2. Meta-Analysis (Phân tích gộp):</strong> Là <strong>phương pháp tổng hợp thống kê có thể dùng trong Systematic Review</strong> cho các nghiên cứu định lượng đủ tương đồng. Tác giả trích xuất <em>effect sizes</em> (VD: Cohen's d, Hedges' g) từ hàng chục nghiên cứu và tính toán thống kê một <em>hiệu ứng tổng hợp (pooled effect size)</em>, đồng thời kiểm tra <em>moderator variables</em> (hiệu quả khác nhau theo độ tuổi, thời lượng hay thiết kế như thế nào).",
            "<strong>Cảnh báo khi đọc Meta-analysis:</strong> Không thể gộp 'táo với cam' (các nghiên cứu đo những thứ hoàn toàn khác nhau — gọi là độ không đồng nhất <em>heterogeneity</em> quá cao); và cần kiểm tra publication bias."
          ],
          keyEn: "Meta-analysis is a statistical method for pooling results across comparable studies; a systematic review may or may not include one.",
          keyEnVi: "Phân tích gộp là phương pháp gộp thống kê các kết quả từ nhiều nghiên cứu có thể so sánh được; tổng quan hệ thống có thể có hoặc không dùng phân tích gộp.",
          grade6Example: "Trong nút 'Vì sao học kiểu này?' của app này, Brunmair & Richter (2019) và Sailer & Homner (2020) chính là các bài <strong>Meta-analysis</strong> — giúp ta biết interleaving mạnh nhất cho phân biệt loại giống nhau, còn gamification có tác động nhỏ–vừa!",
          diagram: {
            type: "compare",
            title: "Mối quan hệ Systematic Review & Meta-Analysis",
            items: [
              { label: "Systematic Review (Ô lớn)", sub: "Tổng hợp có hệ thống — áp dụng được cho định tính, định lượng hoặc hỗn hợp", tone: "teal" },
              { label: "Narrative / Thematic Synthesis", sub: "Tổng hợp theo chủ đề/khung lý thuyết khi bài gốc đa dạng", tone: "gold" },
              { label: "Meta-Analysis (Phương pháp thống kê)", sub: "Gộp thống kê effect sizes của các nghiên cứu ĐỊNH LƯỢNG tương đồng", tone: "coral" }
            ]
          }
        },
        recheck: {
          q: "Phát biểu nào sau đây ĐÚNG về mối quan hệ giữa Systematic Review và Meta-Analysis?",
          options: [
            "Systematic Review và Meta-Analysis là hai thứ hoàn toàn không liên quan.",
            "Meta-Analysis là phương pháp thống kê gộp kết quả (effect sizes) của các nghiên cứu định lượng; Systematic Review có thể có hoặc không dùng phương pháp này.",
            "Mọi bài Meta-Analysis đều chỉ phân tích phỏng vấn định tính.",
            "Systematic Review không bao giờ được dùng cho nghiên cứu định lượng."
          ],
          answerIdx: 1,
          explainVi: "Meta-analysis là phương pháp gộp thống kê kết quả định lượng; tính hệ thống của review phụ thuộc vào quy trình tìm kiếm, chọn và đánh giá nghiên cứu, không chỉ vào việc gộp số liệu."
        },
        selfExplainPrompt: "Theo chị, khi nào một tác giả làm Systematic Review nên chọn tổng hợp theo chủ đề (thematic synthesis) thay vì ép chạy Meta-analysis?",
        cardSeed: {
          term: "meta-analysis",
          ipa: "/ˌmetə əˈnæləsɪs/",
          vi: "phân tích gộp",
          explain: "Phương pháp thống kê tổng hợp các kích thước hiệu ứng (effect sizes) từ nhiều nghiên cứu đủ tương đồng, có thể sử dụng trong tổng quan hệ thống.",
          example: "Sailer & Homner (2020) làm meta-analysis cho thấy gamification có tác động tích cực nhỏ–vừa."
        }
      },
      {
        id: "c10-m5",
        title: "Bài Ngo, Bui, Nguyen, & Huynh (2025) & Tổng hợp Định tính (Meta-Synthesis)",
        minutes: 4,
        pretest: {
          q: "Trong bài giảng sáng 20/12 và bài thuyết trình nhóm E về Ngo, Bui, Nguyen, & Huynh (2025), thầy Minh phân biệt Meta-Analysis với Meta-Synthesis như thế nào, và bài Ngo et al. sàng lọc từ bao nhiêu bài xuống còn 22 bài?",
          keyHint: "Meta-analysis = nhánh ĐỊNH LƯỢNG (tính effect sizes, VD 1.000 bác sĩ / 2.000 GV dạy CLT); Meta-synthesis = nhánh ĐỊNH TÍNH (VD 40 bài về HS dân tộc thiểu số miền Bắc VN, gồm meta-ethnography & critical interpretive synthesis). Bài Ngo et al. lọc 430 (413) → bỏ 41 trùng (389) → loại 342 (47) → còn 22 bài!"
        },
        lecture: {
          summaryVi: "Mẩu này tổng hợp trọn vẹn số liệu thật và lời giảng của TS. Huỳnh Quang Minh sáng 20/12 về nhánh tổng quan hệ thống định tính cùng bài Ngo, Bui, Nguyen, & Huynh (2025, <em>International Journal of Applied Linguistics</em>):",
          bulletsVi: [
            "<strong>Meta-Analysis (QUANT) vs. Meta-Synthesis (QUAL):</strong> Đều nằm trong Systematic Review! <em>Meta-analysis</em> gộp số liệu định lượng (VD thầy nêu: hiệu quả dạy học thêm ở nhà <em>private tutoring</em>, hoặc 2.000 GV thử nghiệm CLT vs. Grammar-Translation). Ngược lại, <em>Meta-synthesis</em> dùng quy trình hệ thống để trả lời câu hỏi định tính qua mã hoá chủ đề: gồm <strong>Meta-ethnography</strong> (VD thầy nêu: gộp 40 nghiên cứu về khó khăn học tiếng Anh của HS dân tộc thiểu số ở miền Bắc Việt Nam) và <strong>Critical Interpretive Synthesis</strong> (xoay quanh <em>equity, equality, justice</em>).",
            "<strong>Grey Literature, File-Drawer Problem & Sách UCL thầy khuyên:</strong> Bài đã đăng tạp chí chỉ là bề nổi (<em>black-and-white literature</em>); các nghiên cứu không công bố nằm chìm bên dưới gây <strong>file-drawer problem</strong> → khắc phục bằng cách tìm thêm <strong>grey literature</strong> (luận án tiến sĩ, kỷ yếu hội thảo, báo cáo chính phủ). Sách nhập môn thầy khuyên: <strong>David Gough, Sandy Oliver, & James Thomas (UCL, UK)</strong>.",
            "<strong>Phễu số liệu thật bài Ngo, Bui, Nguyen, & Huynh (2025):</strong> Tìm 5 CSDL + 100 bài đầu Google Scholar, dùng Covidence & PRISMA 2020 (Wide Net → Fine Filter → Careful Coding): <strong>430 / 413 bài → bỏ 41 trùng còn 389 → loại 342 ở screening còn 47 → đọc toàn văn còn 22 bài</strong> (59% định tính; China, Iran, US; giải quyết bất đồng bằng thảo luận đến đồng thuận, lưu ý giới hạn chưa chấm formal quality appraisal).",
            "<strong>Kết quả Bridging vs. Breaking & Khung Fraser's 3Rs:</strong> <em>5 mặt Bridging:</em> hỗ trợ cá nhân hoá (59.1%), tăng tự tin, hỗ trợ GV, HS yếu thế, hoà nhập văn hoá. <em>5 mặt Breaking:</em> thiên lệch tiếng Anh/văn hoá, thiếu AI literacy, lệ thuộc, khoảng cách thiết bị/mạng, và <strong>AI detector gắn cờ oan >60% bài viết TOEFL của người học không bản ngữ</strong>! Dùng lăng kính 3Rs của Nancy Fraser (<em>Redistribution – Recognition – Representation</em>) xây mô hình <strong>EDI-AI</strong> phi thứ bậc; ẩn dụ chiếc xe ô tô: không thể cấm đường, phải dạy 'bằng lái AI' có kiểm soát."
          ],
          keyEn: "While meta-analysis pools quantitative effect sizes, meta-synthesis and critical interpretive synthesis code qualitative evidence across studies to examine lived challenges and educational equity, as in Ngo et al. (2025).",
          keyEnVi: "Trong khi phân tích gộp kết hợp cỡ hiệu ứng định lượng, tổng hợp hệ thống định tính và tổng hợp diễn giải phê phán mã hoá bằng chứng định tính từ nhiều nghiên cứu để xem xét thách thức thực tế và công bằng giáo dục, như bài Ngo et al. (2025).",
          grade6Example: "Liên hệ ngay bài Annotated Bibliography 22 nguồn của Group I sáng 20/12: nhóm đã tổng hợp câu chuyện chung (9 nguồn ĐH, 4 nguồn can thiệp THCS, 2 THPT VN, 5 Tiểu học/Young learners, không nguồn nào can thiệp dạy nói lớp 6 hay đo câu trả lời hoàn chỉnh) — mở đường trực tiếp cho Proposal Lớp 6 của chị!",
          diagram: {
            type: "flow",
            title: "Phễu lọc bài Ngo, Bui, Nguyen, & Huynh (2025) thầy Minh giảng trên bảng",
            items: [
              { label: "430 (413) records", sub: "5 CSDL + top 100 Google Scholar", tone: "teal" },
              { label: "389 records", sub: "Bỏ 41 bài trùng (Covidence)", tone: "gold" },
              { label: "47 full-texts", sub: "Loại 342 bài ở vòng Screening", tone: "coral" },
              { label: "22 studies included", sub: "59% QUAL • Fraser's 3Rs & EDI-AI", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Theo lời giảng của thầy Minh ở Class 10, nếu muốn tổng hợp hệ thống 40 nghiên cứu định tính về khó khăn học tiếng Anh của học sinh dân tộc thiểu số ở miền Bắc Việt Nam, ta dùng phương pháp nào?",
          options: [
            "Meta-analysis (tính tổng p-value).",
            "Qualitative systematic review / Meta-synthesis (hoặc Meta-ethnography; và nếu tập trung vào bất bình đẳng/công bằng thì là Critical Interpretive Synthesis).",
            "Quasi-experimental ANCOVA.",
            "Traditional narrative review không cần tiêu chí sàng lọc."
          ],
          answerIdx: 1,
          explainVi: "Thầy Minh nêu đúng ví dụ 40 nghiên cứu HS dân tộc thiểu số ở phút 08:14–08:18 để phân biệt Meta-synthesis / Meta-ethnography (định tính) với Meta-analysis (định lượng)."
        },
        selfExplainPrompt: "Giải thích ngắn gọn bằng tiếng Anh B2 ẩn dụ 'chiếc xe ô tô và bằng lái xe' (car & driver's license) khi nói về việc học sinh dùng Generative AI trong học ngoại ngữ.",
        cardSeed: {
          term: "meta-synthesis & critical interpretive synthesis",
          ipa: "/ˌmetə ˈsɪnθəsɪs/",
          vi: "tổng hợp hệ thống định tính & tổng hợp diễn giải phê phán",
          explain: "Các nhánh định tính của Systematic Review: mã hoá và tổng hợp phát hiện từ nhiều nghiên cứu định tính (về một nhóm người hoặc về công bằng/bình đẳng xã hội).",
          example: "Tổng hợp 40 nghiên cứu về rào cản học tiếng Anh của HS dân tộc thiểu số hoặc tổng hợp về AI & equity (Ngo et al., 2025)."
        }
      },
      {
        id: "c10-m6",
        title: "Chốt Lời Dặn Cuối Khoá Của Thầy Minh (20/12): Bảo vệ 27/12, Luật ≤ 8 Trang & Hạn Mới 18/01/2027",
        minutes: 4,
        pretest: {
          q: "Trong buổi học cuối lý thuyết sáng 20/12, thầy Minh đã chốt 3 quy định mới cực kỳ quan trọng nào về: (1) Thang chấm 0–3 & 1 RQ của chị, (2) Giới hạn số trang Proposal, và (3) Hạn nộp mới của cả 3 bài (Proposal + Abstract + AB nhóm)?",
          keyHint: "(1) Thầy DUYỆT 100% thang 0–3 tự thiết kế (kèm giải thích cách tạo) & 1 RQ định lượng; (2) Proposal dài 4–8 trang TỐI ĐA BAO GỒM CẢ REFERENCES (Appendices không giới hạn trang, theo Vietnamese Guide tr. 16–18); (3) Cả 3 bài nộp SAU bảo vệ 3 tuần (~18/01/2027) qua 2 Google Form mới!"
        },
        lecture: {
          summaryVi: "Ghi nhớ chính xác từng lời dặn cuối giờ của TS. Huỳnh Quang Minh sáng CN 20/12 để tuần này dồn 100% sức cho buổi Bảo vệ 27/12 mà không lo lắng sai hạn nộp:",
          bulletsVi: [
            "<strong>1. Đề tài của chị đã được thầy Minh bật đèn xanh 100%:</strong> Trong phần hỏi đáp 1–1 sáng 20/12, thầy xác nhận chị hoàn toàn được dùng <strong>thang 0–3 tự thiết kế</strong> (miễn giải thích rõ cách xây dựng: neo theo <em>AS-unit của Foster et al., 2000</em> + góp ý 2–3 GV + pilot ~10 HS lớp 6 + chấm đôi tính ICC theo <em>Koo & Li, 2016</em>) và giữ <strong>1 RQ định lượng</strong>.",
            "<strong>2. Lịch Bảo vệ tuần sau (26–27/12):</strong> 7 người buổi sáng, 6 người buổi chiều, mỗi người <strong>25–30 phút</strong> (15 phút trình bày 14 slide + 10–15 phút Q&A), chạy liên tục ~3,5 tiếng không nghỉ giải lao. Chị Hồng trình bày <strong>lượt thứ #4 sáng CN 27/12 (Class 13)</strong>.",
            "<strong>3. Luật số trang Proposal bắt buộc (4–8 trang):</strong> Toàn bộ Proposal gồm 6 phần (Title & Abstract; Intro & Problem; Theoretical Foundation & Lit Review; Design & Method; Implementation Plan; References) <strong>chỉ được dài từ 4 đến tối đa 8 trang BAO GỒM CẢ REFERENCES</strong>! Riêng <strong>Appendices (Phụ lục) KHÔNG tính vào 8 trang</strong> (dài bao nhiêu cũng được). Bám sát quy cách kỹ thuật & checklist ở <strong>trang 16–18 của bản Vietnamese Guide</strong> trên Classroom, viết bằng tiếng Anh.",
            "<strong>4. Hạn nộp mới ~18/01/2027 (3 tuần sau 27/12):</strong> KHÔNG nộp bất kỳ tài liệu nào trước buổi thuyết trình! Sau ngày 27/12, thầy sẽ gửi <strong>2 Google Form mới</strong> (1 Form đánh giá đóng góp từng thành viên nhóm + 1 Form nộp Proposal FINAL, Abstract ≤ 250 từ và Annotated Bibliography nhóm)."
          ],
          keyEn: "My one quantitative research question and researcher-made 0–3 rubric anchored in the AS-unit are approved; my top priority now is the 15-minute presentation on December 27, followed by trimming the proposal with references to eight pages maximum before January 18.",
          keyEnVi: "Một câu hỏi định lượng và thang chấm 0–3 tự thiết kế neo theo AS-unit của tôi đã được thầy duyệt; ưu tiên số 1 bây giờ là bài thuyết trình 15 phút sáng 27/12, sau đó rút gọn đề cương kèm tài liệu tham khảo xuống tối đa 8 trang trước ngày 18/01.",
          grade6Example: "Chiến thuật thông minh nhất: Tuần này (21–26/12) KHÔNG đụng vào cắt trang Proposal nữa — chỉ mở <strong>Phòng Bảo vệ</strong> và <strong>⚡ Phát biểu Song ngữ</strong> tập nói trôi chảy 14 slide trong 15 phút! Sau 27/12 chị có trọn 3 tuần để chuyển bảng biểu/Gantt/thang chấm sang Phụ lục cho vừa đẹp 7–8 trang!",
          diagram: {
            type: "flow",
            title: "Lộ trình Về Đích Chính Thức Mới Nhất (Cập nhật trưa 20/12)",
            items: [
              { label: "21–26/12", sub: "Tập trung 100% tập nói 14 slide (15') & 26 câu Q&A", tone: "coral" },
              { label: "Sáng CN 27/12", sub: "Bảo vệ Class 13 • Lượt #4 (15' nói + 10–15' Q&A • 20%)", tone: "gold" },
              { label: "28/12 → 15/01", sub: "Sửa góp ý + Rút Body & Ref ≤ 8 trang (Vietnamese Guide tr. 16–18)", tone: "teal" },
              { label: "17–18/01/2027", sub: "Nộp Form đánh giá nhóm + Proposal (40%) + Abstract (10%) + AB (10%)", tone: "green" }
            ]
          }
        },
        recheck: {
          q: "Theo quy định thầy Minh chốt trực tiếp trên lớp ngày 20/12, giới hạn 8 trang tối đa của bài Research Proposal được tính như thế nào?",
          options: [
            "8 trang chưa tính References và chưa tính Appendices.",
            "Tối đa 8 trang (4–8 trang) ĐÃ BAO GỒM CẢ REFERENCES; riêng phần Appendices (Phụ lục) không tính vào giới hạn 8 trang.",
            "Phải viết tối thiểu 15 trang mới đạt yêu cầu.",
            "Phụ lục cũng bị cấm vượt quá 1 trang."
          ],
          answerIdx: 1,
          explainVi: "Thầy Minh nhắc rất kỹ: Proposal + References = tối đa 8 trang (4–8 trang); còn Appendices nằm riêng ngoài 8 trang và không giới hạn số trang."
        },
        selfExplainPrompt: "Nêu ngắn gọn 3 câu tiếng Anh B2 giải thích với hội đồng sáng 27/12 vì sao thang chấm 0–3 tự thiết kế của chị vừa đúng trọng tâm RQ vừa đảm bảo độ tin cậy.",
        cardSeed: {
          term: "AS-unit (Analysis of Speech Unit — Foster et al., 2000)",
          ipa: "/əˈnæləsɪs əv spiːtʃ ˈjuːnɪt/",
          vi: "đơn vị phân tích lời nói (neo ranh giới điểm 1 và điểm 2 thang 0–3)",
          explain: "Khái niệm cú pháp lời nói của Foster, Tonkyn, & Wigglesworth (2000) giúp phân biệt rõ một cụm từ rời (phrase = 1 điểm) với một mệnh đề độc lập đủ Chủ–Vị (clause = 2–3 điểm).",
          example: "HS đáp 'Play football.' (thiếu chủ ngữ → 1 điểm); đáp 'I plays football.' (đủ mệnh đề có lỗi → 2 điểm); 'I play football.' (3 điểm)."
        }
      }
    ]
  }
);
