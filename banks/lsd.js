/** Ngân hàng câu hỏi: Lịch sử Đảng (300 câu) — load on demand */
(function (global) {
    const bank = [
        {
            "id": 1,
            "text": "Sự kiện Nhật đảo chính Pháp ngày 9/3/1945 đã đặt ra nhiệm vụ cho cách mạng Việt Nam là:",
            "options": [
                "Tập trung lực lượng đánh đổ ách thống trị của phát xít Nhật.",
                "Chống đế quốc và tay sai, giành độc lập dân tộc.",
                "Tập trung lực lượng đánh đổ ách thống trị của Nhật - Pháp.",
                "Tập trung lực lượng đánh đổ ách thống trị của bọn phản động thuộc địa Pháp."
            ],
            "answer": 0,
            "explanation": "Tập trung lực lượng đánh đổ ách thống trị của phát xít Nhật.",
            "keywords": "Q: Nhật đảo chính Pháp 9/3/1945 - nhiệm vụ CMVN | A: Tập trung lực lượng · đánh đổ ách thống trị của phát xít Nhật"
        },
        {
            "id": 2,
            "text": "Việt Nam tích cực tham gia vào các diễn đàn và hoạt động của nhân dân thế giới là nội dung của:",
            "options": [
                "Chủ động tham gia vào tiến trình hợp tác quốc tế và khu vực.",
                "Tăng cường quan hệ với các đảng phái, tổ chức chính trị thế giới.",
                "Mở rộng quan hệ đối ngoại.",
                "Phát triển công tác đối ngoại nhân dân."
            ],
            "answer": 3,
            "explanation": "Phát triển công tác đối ngoại nhân dân.",
            "keywords": "Q: Tham gia diễn đàn, hoạt động nhân dân thế giới | A: Phát triển công tác đối ngoại nhân dân"
        },
        {
            "id": 3,
            "text": "Chỉ thị “Kháng chiến kiến quốc” xác định nhiệm vụ nào là trung tâm, bao trùm nhất?",
            "options": [
                "Cải thiện đời sống nhân dân, xoà mù chữ.",
                "Chống đế quốc Pháp và địa chủ phong kiến.",
                "Chống đế quốc Pháp xâm lược lần thứ 2.",
                "Củng cố, bảo vệ chính quyền cách mạng."
            ],
            "answer": 3,
            "explanation": "Củng cố, bảo vệ chính quyền cách mạng.",
            "keywords": "Q: Chỉ thị “Kháng chiến kiến quốc” - nhiệm vụ trung tâm, bao trùm | A: Củng cố, bảo vệ chính quyền cách mạng"
        },
        {
            "id": 4,
            "text": "Hiệp định về chấm dứt chiến tranh, lập lại hoà bình ở Việt Nam được ký thời gian nào?",
            "options": [
                "Ngày 27/03/1973.",
                "Ngày 27/01/1973.",
                "Ngày 27/02/1973.",
                "Ngày 27/04/1975."
            ],
            "answer": 1,
            "explanation": "Ngày 27/01/1973.",
            "keywords": "Q: Hiệp định chấm dứt chiến tranh, lập lại hoà bình ở VN - ngày ký | A: Ngày 27/01/1973"
        },
        {
            "id": 5,
            "text": "Cơ quan ngôn luận của tổ chức có nòng cốt là Cộng sản đoàn được thành lập vào 06/1925 là gì?",
            "options": [
                "Báo thanh niên.",
                "Báo nhân đạo.",
                "Báo lao động.",
                "Báo người cùng khổ."
            ],
            "answer": 0,
            "explanation": "Báo thanh niên.",
            "keywords": "Q: Cơ quan ngôn luận tổ chức nòng cốt Cộng sản đoàn (06/1925) | A: Báo thanh niên"
        },
        {
            "id": 6,
            "text": "Tinh thần chỉ thị Phương hướng và nhiệm vụ công tác trước mắt của cách mạng miền Nam là gì?",
            "options": [
                "Từng bước khởi nghĩa từng phần làm tiêu hao, tiêu diệt lực lượng quân đội Sài Gòn.",
                "Giữ vững thế tiến công, liên tục tiến công đã giành được sau phong trào Đồng khởi.",
                "Đấu tranh chính trị đòi thực hiện hiệp định Geneve, đi vào thế giữ gìn lực lượng.",
                "Khởi nghĩa vũ trang từng phần, chuyển nhanh chóng từ cầm cự sang phản công."
            ],
            "answer": 1,
            "explanation": "Giữ vững thế tiến công, liên tục tiến công đã giành được sau phong trào Đồng khởi.",
            "keywords": "Q: Chỉ thị Phương hướng, nhiệm vụ công tác trước mắt CM miền Nam | A: Giữ vững thế tiến công, liên tục tiến công · đã giành được sau phong trào Đồng khởi"
        },
        {
            "id": 7,
            "text": "Chiến dịch Thu Đông 1947 diễn ra trong tổng thời gian:",
            "options": [
                "55 ngày đêm.",
                "30 ngày đêm.",
                "75 ngày đêm.",
                "56 ngày đêm."
            ],
            "answer": 2,
            "explanation": "75 ngày đêm.",
            "keywords": "Q: Chiến dịch Thu Đông 1947 - thời gian diễn ra | A: 75 ngày đêm"
        },
        {
            "id": 8,
            "text": "Hội nghị Ban Thường vụ Trung Đảng họp mở rộng tại Làng Vạn Phúc họp vào thời gian nào?",
            "options": [
                "Ngày 19/12/1946.",
                "Ngày 16/12/1946.",
                "Ngày 17/12/1946.",
                "Ngày 18/12/1946."
            ],
            "answer": 3,
            "explanation": "Ngày 18/12/1946.",
            "keywords": "Q: Hội nghị Ban Thường vụ mở rộng tại Làng Vạn Phúc - ngày họp | A: Ngày 18/12/1946"
        },
        {
            "id": 9,
            "text": "Đảng và Nhà nước ta coi trọng việc bảo tồn, tôn tạo các di tích lịch sử, di sản văn hóa của đất nước là việc làm thể hiện:",
            "options": [
                "Giữ nguyên các di sản và truyền thống văn hóa của dân tộc.",
                "Tạo điều kiện để nhân dân được tham gia các hoạt động văn hóa.",
                "Kế thừa, phát huy những di sản và truyền thống văn hóa của dân tộc.",
                "Bảo vệ những gì thuộc về dân tộc."
            ],
            "answer": 2,
            "explanation": "Kế thừa, phát huy những di sản và truyền thống văn hóa của dân tộc.",
            "keywords": "Q: Bảo tồn, tôn tạo di tích lịch sử, di sản văn hóa | A: Kế thừa, phát huy · những di sản và truyền thống văn hóa của dân tộc"
        },
        {
            "id": 10,
            "text": "Đại hội V đề ra nhiệm vụ chiến lược cho cách mạng Việt Nam là gì?",
            "options": [
                "Thực hiện công nghiệp hoá XHCN; bảo vệ vững chắc Tổ quốc Việt Nam XHCN.",
                "Thực hiện công nghiệp hoá, hiện đại hoá đất nước; xây dựng thành công CNXH.",
                "Thực hiện công nghiệp hoá nông nghiệp, nông thôn; xây dựng thành công CNXH.",
                "Xây dựng thành công CNXH; bảo vệ vững chắc Tổ quốc Việt Nam XHCN."
            ],
            "answer": 3,
            "explanation": "Xây dựng thành công CNXH; bảo vệ vững chắc Tổ quốc Việt Nam XHCN.",
            "keywords": "Q: Đại hội V - nhiệm vụ chiến lược CMVN | A: Xây dựng thành công CNXH · bảo vệ vững chắc Tổ quốc Việt Nam XHCN"
        },
        {
            "id": 11,
            "text": "Mục tiêu cụ thể trước mắt của phong trào cách mạng 1936 – 1939 là gì?",
            "options": [
                "Ruộng đất cho dân cày.",
                "Độc lập, tự do cho dân tộc.",
                "Các quyền dân chủ đơn sơ.",
                "Chống chủ nghĩa phát xít."
            ],
            "answer": 2,
            "explanation": "Các quyền dân chủ đơn sơ.",
            "keywords": "Q: Phong trào 1936–1939 - mục tiêu cụ thể trước mắt | A: Các quyền dân chủ đơn sơ"
        },
        {
            "id": 12,
            "text": "Cương lĩnh đầu tiên của Đảng đã xác định mục tiêu chiến lược của cách mạng Việt Nam là gì?",
            "options": [
                "Cách mạng tư sản dân quyền, lập chính quyền của công nông để dự bị điều kiện đi tới XHCN.",
                "Chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.",
                "Làm một cuộc cách mạng tư sản dân quyền, giành độc lập dân tộc tiến lên xã hội cộng sản.",
                "Xây dựng một nước Việt Nam dân giàu, nước mạnh, xã hội công bằng, dân chủ và văn minh."
            ],
            "answer": 1,
            "explanation": "Chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.",
            "keywords": "Q: Cương lĩnh đầu tiên - mục tiêu chiến lược CMVN | A: Chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng · để đi tới xã hội cộng sản"
        },
        {
            "id": 13,
            "text": "Đại hội nào của Đảng được gọi là Đại hội “Trí tuệ, đổi mới, dân chủ, kỷ cương và đoàn kết”?",
            "options": [
                "Đại hội VIII.",
                "Đại hội VII.",
                "Đại hội VI.",
                "Đại hội XII."
            ],
            "answer": 1,
            "explanation": "Đại hội VII.",
            "keywords": "Q: Đại hội “Trí tuệ, đổi mới, dân chủ, kỷ cương và đoàn kết” | A: Đại hội VII"
        },
        {
            "id": 14,
            "text": "Chọn đáp án KHÔNG đúng. Đại hội VI đặc biệt chú trọng chương trình kinh tế lớn:",
            "options": [
                "Lương thực, thực phẩm.",
                "Phát triển hàng thương hiệu.",
                "Sản xuất hàng tiêu dùng.",
                "Sản xuất hàng xuất khẩu."
            ],
            "answer": 1,
            "explanation": "Phát triển hàng thương hiệu.",
            "keywords": "Q: Đại hội VI - chương trình kinh tế lớn (KHÔNG đúng) | A: Phát triển hàng thương hiệu"
        },
        {
            "id": 15,
            "text": "Đảng Cộng sản Việt Nam là Đảng cầm quyền duy nhất lãnh đạo Nhà nước và xã hội từ thời gian nào?",
            "options": [
                "Tháng 08/1945.",
                "Tháng 02/1930.",
                "Tháng 12/1954.",
                "Tháng 04/1975."
            ],
            "answer": 0,
            "explanation": "Tháng 08/1945.",
            "keywords": "Q: ĐCSVN cầm quyền duy nhất lãnh đạo Nhà nước, xã hội - thời gian | A: Tháng 08/1945"
        },
        {
            "id": 16,
            "text": "Cuộc tổng giao chiến mở đầu kháng chiến chống Pháp của quân và dân ta ở Hà Nội đã diễn ra trong:",
            "options": [
                "30 ngày đêm.",
                "55 ngày đêm.",
                "12 ngày đêm.",
                "56 ngày đêm."
            ],
            "answer": 0,
            "explanation": "30 ngày đêm.",
            "keywords": "Q: Tổng giao chiến mở đầu kháng chiến chống Pháp ở Hà Nội - thời gian | A: 30 ngày đêm"
        },
        {
            "id": 17,
            "text": "Thời gian hoàn tất quá trình thành lập Đông Dương Cộng sản Liên đoàn là khi nào?",
            "options": [
                "Tháng 10/1929.",
                "Tháng 11/1929.",
                "Tháng 12/1929.",
                "Tháng 09/1929."
            ],
            "answer": 2,
            "explanation": "Tháng 12/1929.",
            "keywords": "Q: Hoàn tất thành lập Đông Dương Cộng sản Liên đoàn - thời gian | A: Tháng 12/1929"
        },
        {
            "id": 18,
            "text": "Những năm đầu thế kỷ XX, phong trào cách mạng ở Việt Nam chủ yếu theo khuynh hướng nào?",
            "options": [
                "Cách mạng vô sản.",
                "Dân chủ tư sản, tiểu tư sản.",
                "Trào lưu dân chủ tư sản.",
                "Cách mạng phong kiến."
            ],
            "answer": 1,
            "explanation": "Dân chủ tư sản, tiểu tư sản.",
            "keywords": "Q: Đầu thế kỷ XX - khuynh hướng chủ yếu phong trào CMVN | A: Dân chủ tư sản, tiểu tư sản"
        },
        {
            "id": 19,
            "text": "Người tham gia sáng lập Việt Nam Quốc dân Đảng là ai?",
            "options": [
                "Trần Huy Liệu.",
                "Phạm Tuấn Tài.",
                "Nguyễn Thái Học.",
                "Tôn Quang Phiệt."
            ],
            "answer": 1,
            "explanation": "Phạm Tuấn Tài.",
            "keywords": "Q: Người tham gia sáng lập Việt Nam Quốc dân Đảng | A: Phạm Tuấn Tài"
        },
        {
            "id": 20,
            "text": "Chọn đáp án KHÔNG đúng. Hội nghị thành lập Đảng thông qua các văn kiện:",
            "options": [
                "Điều lệ vắn tắt của Đảng.",
                "Chánh cương vắn tắt của Đảng.",
                "Sách lược vắn tắt của Đảng.",
                "Chương trình hoạt động của Đảng."
            ],
            "answer": 3,
            "explanation": "Chương trình hoạt động của Đảng.",
            "keywords": "Q: Hội nghị thành lập Đảng - văn kiện thông qua (KHÔNG đúng) | A: Chương trình hoạt động của Đảng"
        },
        {
            "id": 21,
            "text": "Nhiệm vụ rất quan trọng của khoa học Lịch sử Đảng là gì?",
            "options": [
                "Tổng kết từng chặng đường và suốt tiến trình lịch sử của Đảng.",
                "Trình bày có hệ thống Cương lĩnh, đường lối của Đảng.",
                "Vận dụng bài học kinh nghiệm trong đấu tranh cách mạng.",
                "Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng."
            ],
            "answer": 3,
            "explanation": "Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng.",
            "keywords": "Q: Khoa học Lịch sử Đảng - nhiệm vụ rất quan trọng | A: Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng"
        },
        {
            "id": 22,
            "text": "Một trong những thách thức Việt Nam gặp phải trong hoạt động đối ngoại thời kì đổi mới:",
            "options": [
                "Tệ nạn xã hội ngày càng gia tăng.",
                "Nền kinh tế còn chậm phát triển, thu nhập bình quân đầu người chưa cao.",
                "Nền kinh tế Việt Nam phải chịu sức ép cạnh tranh gay gắt.",
                "Nhiều nước trên thế giới chưa muốn hợp tác với Việt Nam."
            ],
            "answer": 2,
            "explanation": "Nền kinh tế Việt Nam phải chịu sức ép cạnh tranh gay gắt.",
            "keywords": "Q: Thách thức đối ngoại Việt Nam thời kì đổi mới | A: Nền kinh tế Việt Nam · phải chịu sức ép cạnh tranh gay gắt"
        },
        {
            "id": 23,
            "text": "Việt Nam không là thành viên của tổ chức nào?",
            "options": [
                "EU.",
                "WTO.",
                "FAO.",
                "WHO."
            ],
            "answer": 0,
            "explanation": "EU.",
            "keywords": "Q: Tổ chức Việt Nam KHÔNG là thành viên | A: EU"
        },
        {
            "id": 24,
            "text": "Sau chiến dịch Điện Biên Phủ kết thúc, Hội nghị chấm dứt chiến tranh Đông Dương bắt đầu thời gian nào? Ở đâu?",
            "options": [
                "Ngày 19/07/1954, tại Versey – Pháp.",
                "Ngày 07/05/1954, tại Paris – Pháp.",
                "Ngày 08/05/1954, tại Geneve – Thuỵ Sỹ.",
                "Ngày 08/05/1954, tại Geneve – Pháp."
            ],
            "answer": 2,
            "explanation": "Ngày 08/05/1954, tại Geneve – Thuỵ Sỹ.",
            "keywords": "Q: Hội nghị chấm dứt chiến tranh Đông Dương - thời gian, địa điểm bắt đầu | A: Ngày 08/05/1954 · tại Geneve – Thuỵ Sỹ"
        },
        {
            "id": 25,
            "text": "Tình hình đất nước ta sau Cách mạng tháng Tám năm 1945 được ví như hình ảnh:",
            "options": [
                "Sợi tóc treo ngàn cân.",
                "Ngàn cân treo sợi tóc.",
                "Nước sôi lửa bỏng.",
                "Nước sôi lửa nóng."
            ],
            "answer": 1,
            "explanation": "Ngàn cân treo sợi tóc.",
            "keywords": "Q: Tình hình đất nước sau Cách mạng tháng Tám 1945 - hình ảnh | A: Ngàn cân treo sợi tóc"
        },
        {
            "id": 26,
            "text": "Con đường cách mạng Việt Nam được Đảng ta xác định tại Đại hội II là gì?",
            "options": [
                "Con đường cách mạng bạo lực.",
                "Con đường cách mạng vô sản.",
                "Cách mạng tư sản dân quyền.",
                "Cách mạng dân tộc, dân chủ, nhân dân."
            ],
            "answer": 3,
            "explanation": "Cách mạng dân tộc, dân chủ, nhân dân.",
            "keywords": "Q: Đại hội II - con đường cách mạng Việt Nam | A: Cách mạng dân tộc, dân chủ, nhân dân"
        },
        {
            "id": 27,
            "text": "Mỹ thực hiện chiến lược Chiến tranh đặc biệt từ năm 1961 có công thức:",
            "options": [
                "Lính thuỷ đánh bộ Mỹ + Quân các nước đồng minh.",
                "Chiến lược chiến tranh toàn cầu + Phản ứng linh hoạt.",
                "Cố vấn, vũ khí Mỹ + Quân chủ lực Việt Nam Cộng hoà.",
                "Trực thăng vận + Thiết xa vận + Quân viễn chinh Mỹ."
            ],
            "answer": 2,
            "explanation": "Cố vấn, vũ khí Mỹ + Quân chủ lực Việt Nam Cộng hoà.",
            "keywords": "Q: Chiến tranh đặc biệt (1961) - công thức của Mỹ | A: Cố vấn, vũ khí Mỹ + Quân chủ lực Việt Nam Cộng hoà"
        },
        {
            "id": 28,
            "text": "Chọn đáp án KHÔNG đúng. Tính chất của xã hội Việt Nam trong báo cáo tại Đại hội Đảng toàn quốc lần thứ II:",
            "options": [
                "Nửa phong kiến.",
                "Xã hội chủ nghĩa.",
                "Một phần thuộc địa.",
                "Dân chủ nhân dân."
            ],
            "answer": 1,
            "explanation": "Xã hội chủ nghĩa.",
            "keywords": "Q: Đại hội II - tính chất xã hội Việt Nam (KHÔNG đúng) | A: Xã hội chủ nghĩa"
        },
        {
            "id": 29,
            "text": "Đảng ta đã lựa chọn giải pháp gì khi biết Pháp và Tưởng ký hiệp ước Trùng Khánh?",
            "options": [
                "Chống cả quân đội Tưởng và Pháp.",
                "Thương lượng hoà bình với Pháp.",
                "Thương lượng hợp tác với Tưởng.",
                "Dàn hoà với quân đội Pháp."
            ],
            "answer": 3,
            "explanation": "Dàn hoà với quân đội Pháp.",
            "keywords": "Q: Pháp và Tưởng ký Hiệp ước Trùng Khánh - giải pháp của Đảng | A: Dàn hoà với quân đội Pháp"
        },
        {
            "id": 30,
            "text": "Trịnh Đình Cửu và Nguyễn Đức Cảnh là 2 đại biểu của tổ chức Cộng sản nào tham dự Hội nghị thành lập Đảng?",
            "options": [
                "Việt Nam Cộng sản Đảng.",
                "An Nam Cộng sản Đảng.",
                "Đông Dương Cộng sản Liên đoàn.",
                "Đông Dương Cộng sản Đảng."
            ],
            "answer": 3,
            "explanation": "Đông Dương Cộng sản Đảng.",
            "keywords": "Q: Trịnh Đình Cửu, Nguyễn Đức Cảnh - tổ chức dự Hội nghị thành lập Đảng | A: Đông Dương Cộng sản Đảng"
        },
        {
            "id": 31,
            "text": "\"Có nền văn hoá tiên tiến, đậm đà bản sắc dân tộc\" thể hiện nội dung nào của CNXH mà nước ta đang xây dựng?",
            "options": [
                "Nội dung.",
                "Chính sách.",
                "Tính chất.",
                "Đặc trưng."
            ],
            "answer": 3,
            "explanation": "Đặc trưng.",
            "keywords": "Q: “Có nền văn hoá tiên tiến, đậm đà bản sắc dân tộc” - CNXH nước ta | A: Đặc trưng"
        },
        {
            "id": 32,
            "text": "Hội nghị nào của Đảng thông qua cuộc Tổng tấn công và nổi dậy Tết Mậu Thân 1968?",
            "options": [
                "Hội nghị Bộ Chính trị, tháng 12/1967.",
                "Hội nghị Trung ương 13, tháng 01/1967.",
                "Hội nghị Trung ương 14, tháng 01/1968.",
                "Hội nghị Bộ Chính trị, tháng 10/1967."
            ],
            "answer": 2,
            "explanation": "Hội nghị Trung ương 14, tháng 01/1968.",
            "keywords": "Q: Hội nghị thông qua Tổng tấn công và nổi dậy Tết Mậu Thân 1968 | A: Hội nghị Trung ương 14, tháng 01/1968"
        },
        {
            "id": 33,
            "text": "Lịch sử Đảng Cộng sản Việt Nam giáo dục lý tưởng cách mạng với mục tiêu chiến lược là:",
            "options": [
                "Độc lập dân tộc với phát triển kinh tế, xã hội.",
                "Giải phóng dân tộc khỏi ách cai trị của đế quốc.",
                "Độc lập dân tộc với dân giàu, nước mạnh.",
                "Độc lập dân tộc và chủ nghĩa xã hội."
            ],
            "answer": 3,
            "explanation": "Độc lập dân tộc và chủ nghĩa xã hội.",
            "keywords": "Q: Lịch sử Đảng giáo dục lý tưởng cách mạng - mục tiêu chiến lược | A: Độc lập dân tộc và chủ nghĩa xã hội"
        },
        {
            "id": 34,
            "text": "Một trong những phương hướng chung nhằm hoàn thiện các cơ quan nhà nước ta theo hướng nhà nước pháp quyền XHCN là:",
            "options": [
                "Thiết lập mối quan hệ trách nhiệm qua lại giữa công dân với Nhà nước và giữa Nhà nước với công dân.",
                "Không ngừng mở rộng, bảo đảm và bảo vệ các quyền tự do, lợi ích của công dân.",
                "Kiện toàn tổ chức, đổi mới phương thức và nâng cao hiệu quả hoạt động của Quốc hội.",
                "Nhà nước pháp quyền Việt Nam đặt dưới sự lãnh đạo của Đảng cộng sản Việt Nam, theo định hướng XHCN."
            ],
            "answer": 2,
            "explanation": "Kiện toàn tổ chức, đổi mới phương thức và nâng cao hiệu quả hoạt động của Quốc hội.",
            "keywords": "Q: Phương hướng hoàn thiện cơ quan nhà nước pháp quyền XHCN | A: Kiện toàn tổ chức · đổi mới phương thức · nâng cao hiệu quả hoạt động của Quốc hội"
        },
        {
            "id": 35,
            "text": "Chọn đáp án KHÔNG đúng. Bước đi thực hiện công nghiệp hoá XHCN trong Đại hội V là:",
            "options": [
                "Phát triển công nghiệp nhẹ hàng tiêu dùng, tạo hàng xuất khẩu.",
                "Phát triển một số ngành công nghiệp nặng hợp lý: điện, than…",
                "Phát triển nông nghiệp, coi nông nghiệp là mặt trận hàng đầu.",
                "Kết hợp công – nông nghiệp, song ưu tiên cho công nghiệp."
            ],
            "answer": 3,
            "explanation": "Kết hợp công – nông nghiệp, song ưu tiên cho công nghiệp.",
            "keywords": "Q: Đại hội V - bước đi công nghiệp hoá XHCN (KHÔNG đúng) | A: Kết hợp công – nông nghiệp · song ưu tiên cho công nghiệp"
        },
        {
            "id": 36,
            "text": "Tiền thân của Đông Dương Cộng sản Liên đoàn là tổ chức gì?",
            "options": [
                "Việt Nam Quang phục Hội.",
                "Hội Việt Nam Cách mạng Thanh niên.",
                "Việt Nam Quốc dân đảng.",
                "Tân Việt Cách mạng Đảng."
            ],
            "answer": 3,
            "explanation": "Tân Việt Cách mạng Đảng.",
            "keywords": "Q: Tiền thân của Đông Dương Cộng sản Liên đoàn | A: Tân Việt Cách mạng Đảng"
        },
        {
            "id": 37,
            "text": "Mỹ bắt đầu đưa quân viễn chinh Mỹ trực tiếp tham chiến ở Việt Nam thời gian nào? Ở đâu?",
            "options": [
                "Ngày 05/08/1964, tại Hà Nội.",
                "Ngày 01/11/1963, tại Sài Gòn.",
                "Ngày 05/08/1964, tại Hải Phòng.",
                "Ngày 08/03/1965, tại Đà Nẵng."
            ],
            "answer": 3,
            "explanation": "Ngày 08/03/1965, tại Đà Nẵng.",
            "keywords": "Q: Quân viễn chinh Mỹ bắt đầu trực tiếp tham chiến ở VN - thời gian, địa điểm | A: Ngày 08/03/1965 · tại Đà Nẵng"
        },
        {
            "id": 38,
            "text": "Châu Văn Liêm và Nguyễn Thiệu là 2 đại biểu của tổ chức Cộng sản nào tham dự Hội nghị thành lập Đảng?",
            "options": [
                "An Nam Cộng sản Đảng.",
                "Việt Nam Cộng sản Đảng.",
                "Đông Dương Cộng sản Liên đoàn.",
                "Đông Dương Cộng sản Đảng."
            ],
            "answer": 0,
            "explanation": "An Nam Cộng sản Đảng.",
            "keywords": "Q: Châu Văn Liêm, Nguyễn Thiệu - tổ chức dự Hội nghị thành lập Đảng | A: An Nam Cộng sản Đảng"
        },
        {
            "id": 39,
            "text": "Thuận lợi căn bản nhất của Việt Nam sau Cách mạng tháng Tám năm 1945 là gì?",
            "options": [
                "Liên Xô trở thành thành trì của chủ nghĩa xã hội.",
                "Nhân dân Việt Nam quyết tâm bảo vệ chế độ mới.",
                "Việt Nam trở thành quốc gia độc lập, tự do.",
                "Cách mạng thế giới trên đà phát triển mạnh mẽ."
            ],
            "answer": 1,
            "explanation": "Nhân dân Việt Nam quyết tâm bảo vệ chế độ mới.",
            "keywords": "Q: Thuận lợi căn bản nhất sau Cách mạng tháng Tám 1945 | A: Nhân dân Việt Nam quyết tâm bảo vệ chế độ mới"
        },
        {
            "id": 40,
            "text": "Quốc hội khoá I họp phiên đầu tiên lập Chính phủ chính thức vào thời gian nào?",
            "options": [
                "Ngày 01/01/1946.",
                "Ngày 03/02/1946.",
                "Ngày 02/03/1946.",
                "Ngày 02/02/1946."
            ],
            "answer": 2,
            "explanation": "Ngày 02/03/1946.",
            "keywords": "Q: Quốc hội khoá I họp phiên đầu tiên lập Chính phủ chính thức - thời gian | A: Ngày 02/03/1946"
        },
        {
            "id": 41,
            "text": "Hội nghị nào xác định kế hoạch năm 1985 tiếp tục coi trọng nông nghiệp?",
            "options": [
                "Hội nghị Trung ương 8 (Khoá V – 06/1985).",
                "Hội nghị Trung ương 7 (Khoá V – 12/1984).",
                "Hội nghị Trung ương 6 (Khoá V – 07/1984).",
                "Hội nghị Trung ương 9 (Khoá V – 12/1985)."
            ],
            "answer": 1,
            "explanation": "Hội nghị Trung ương 7 (Khoá V – 12/1984).",
            "keywords": "Q: Hội nghị xác định kế hoạch 1985 tiếp tục coi trọng nông nghiệp | A: Hội nghị Trung ương 7 (Khoá V – 12/1984)"
        },
        {
            "id": 42,
            "text": "Chính phủ lâm thời Việt Nam Dân chủ Cộng hoà họp phiên đầu tiên vào thời gian nào?",
            "options": [
                "Ngày 20/10/1945.",
                "Ngày 01/01/1946.",
                "Ngày 05/09/1945.",
                "Ngày 03/09/1945."
            ],
            "answer": 3,
            "explanation": "Ngày 03/09/1945.",
            "keywords": "Q: Chính phủ lâm thời VNDCCH họp phiên đầu tiên - thời gian | A: Ngày 03/09/1945"
        },
        {
            "id": 43,
            "text": "Phương pháp cơ bản trong nghiên cứu, học tập khoa học Lịch sử Đảng là gì?",
            "options": [
                "Phương pháp tâm lý.",
                "Phương pháp so sánh.",
                "Phương pháp lịch sử.",
                "Phương pháp làm việc nhóm."
            ],
            "answer": 2,
            "explanation": "Phương pháp lịch sử.",
            "keywords": "Q: Nghiên cứu, học tập khoa học Lịch sử Đảng - phương pháp cơ bản | A: Phương pháp lịch sử"
        },
        {
            "id": 44,
            "text": "Tại Đại hội nào của Đảng coi Giáo dục là quốc sách hàng đầu?",
            "options": [
                "Đại hội đại biểu toàn quốc lần thứ VIII.",
                "Đại hội đại biểu toàn quốc lần thứ VI.",
                "Đại hội đại biểu toàn quốc lần thứ XI.",
                "Đại hội đại biểu toàn quốc lần thứ VII."
            ],
            "answer": 3,
            "explanation": "Đại hội đại biểu toàn quốc lần thứ VII.",
            "keywords": "Q: Đại hội coi Giáo dục là quốc sách hàng đầu | A: Đại hội đại biểu toàn quốc lần thứ VII"
        },
        {
            "id": 45,
            "text": "Nội dung nào là đặc điểm cơ quan Nhà nước?",
            "options": [
                "Tính dân chủ.",
                "Tính không vụ lợi.",
                "Tính lệ thuộc vào chính trị và hệ thống chính trị.",
                "Tính quyền lực Nhà nước."
            ],
            "answer": 3,
            "explanation": "Tính quyền lực Nhà nước.",
            "keywords": "Q: Đặc điểm cơ quan Nhà nước | A: Tính quyền lực Nhà nước"
        },
        {
            "id": 46,
            "text": "Đại diện cho xu hướng cải cách trong trào lưu dân chủ tư sản là ai?",
            "options": [
                "Nguyễn Thái Học.",
                "Phan Châu Trinh.",
                "Phan Bội Châu.",
                "Hoàng Hoa Thám."
            ],
            "answer": 1,
            "explanation": "Phan Châu Trinh.",
            "keywords": "Q: Trào lưu dân chủ tư sản - đại diện xu hướng cải cách | A: Phan Châu Trinh"
        },
        {
            "id": 47,
            "text": "Ngày kỷ niệm ra đời Đảng Cộng sản Việt Nam được Hồ Chí Minh chọn là ngày:",
            "options": [
                "Ngày 07/02/1930.",
                "Ngày 06/01/1930.",
                "Ngày 02/03/1930.",
                "Ngày 03/02/1930."
            ],
            "answer": 3,
            "explanation": "Ngày 03/02/1930.",
            "keywords": "Q: Ngày kỷ niệm ra đời ĐCSVN do Hồ Chí Minh chọn | A: Ngày 03/02/1930"
        },
        {
            "id": 48,
            "text": "Những điều kiện về tư tưởng, lý luận, chính trị và tổ chức để thành lập Đảng được thể hiện rõ trong tác phẩm nào?",
            "options": [
                "Cương lĩnh chính trị.",
                "Đường lối Cách mạng.",
                "Luận cương chính trị.",
                "Đường kách mệnh."
            ],
            "answer": 3,
            "explanation": "Đường kách mệnh.",
            "keywords": "Q: Điều kiện tư tưởng, lý luận, chính trị, tổ chức lập Đảng - tác phẩm | A: Đường kách mệnh"
        },
        {
            "id": 49,
            "text": "Bộ Chính trị thông qua phương án mở chiến dịch Điện Biên Phủ vào thời gian nào? Ai là chỉ huy?",
            "options": [
                "Ngày 03/12/1953, Đại tướng Võ Nguyên Giáp.",
                "Ngày 06/12/1953, Đại tướng Võ Nguyên Giáp.",
                "Ngày 20/11/1953, Đại tướng Lê Đức Anh.",
                "Ngày 28/09/1953, Đại tướng Văn Tiến Dũng."
            ],
            "answer": 1,
            "explanation": "Ngày 06/12/1953, Đại tướng Võ Nguyên Giáp.",
            "keywords": "Q: Bộ Chính trị thông qua mở chiến dịch Điện Biên Phủ - ngày, chỉ huy | A: Ngày 06/12/1953 · Đại tướng Võ Nguyên Giáp"
        },
        {
            "id": 50,
            "text": "Đại diện cho xu hướng cách mạng bạo động trong trào lưu dân chủ tư sản là ai?",
            "options": [
                "Phan Châu Trinh.",
                "Phan Bội Châu.",
                "Huỳnh Thúc Kháng.",
                "Hoàng Hoa Thám."
            ],
            "answer": 1,
            "explanation": "Phan Bội Châu.",
            "keywords": "Q: Trào lưu dân chủ tư sản - đại diện xu hướng cách mạng bạo động | A: Phan Bội Châu"
        },
        {
            "id": 51,
            "text": "Hội nghị thành lập Đảng Cộng sản Việt Nam thảo luận mấy điểm lớn mà Nguyễn ái Quốc nêu ra?",
            "options": [
                "Sáu điểm.",
                "Năm điểm.",
                "Bốn điểm.",
                "Bảy điểm."
            ],
            "answer": 1,
            "explanation": "Năm điểm.",
            "keywords": "Q: Hội nghị thành lập Đảng - số điểm lớn Nguyễn Ái Quốc nêu ra | A: Năm điểm"
        },
        {
            "id": 52,
            "text": "Pháp tiến hành khai thác thuộc địa lần thứ nhất ở Việt Nam thời gian nào?",
            "options": [
                "Từ 1899 đến 1913.",
                "Từ 1987 đến 1990.",
                "Từ 1884 đến 1897.",
                "Từ 1897 đến 1914."
            ],
            "answer": 3,
            "explanation": "Từ 1897 đến 1914.",
            "keywords": "Q: Pháp khai thác thuộc địa lần thứ nhất - thời gian | A: Từ 1897 đến 1914"
        },
        {
            "id": 53,
            "text": "Chọn đáp án KHÔNG đúng. Hội nghị Trung ương 7 (03/2003) ban hành những Nghị quyết quan trọng:",
            "options": [
                "Nghị quyết về công tác dân tộc.",
                "Nghị quyết về phát huy sức mạnh đại đoàn kết toàn dân tộc.",
                "Nghị quyết về công tác tôn giáo.",
                "Nghị quyết về công tác giáo dục."
            ],
            "answer": 3,
            "explanation": "Nghị quyết về công tác giáo dục.",
            "keywords": "Q: Hội nghị Trung ương 7 (03/2003) - Nghị quyết ban hành (KHÔNG đúng) | A: Nghị quyết về công tác giáo dục"
        },
        {
            "id": 54,
            "text": "Tổ chức An Nam Cộng sản Đảng được thành lập vào thời gian nào?",
            "options": [
                "Tháng 08/1929.",
                "Tháng 10/1929.",
                "Tháng 09/1929.",
                "Tháng 11/1929."
            ],
            "answer": 0,
            "explanation": "Tháng 08/1929.",
            "keywords": "Q: An Nam Cộng sản Đảng - thời gian thành lập | A: Tháng 08/1929"
        },
        {
            "id": 55,
            "text": "Thời gian hoàn thiện việc hợp nhất các tổ chức Cộng sản trong Đảng Cộng sản Việt Nam là:",
            "options": [
                "Ngày 20/02/1930.",
                "Ngày 03/02/1930.",
                "Ngày 22/02/1930.",
                "Ngày 24/02/1930."
            ],
            "answer": 3,
            "explanation": "Ngày 24/02/1930.",
            "keywords": "Q: Hoàn thiện hợp nhất các tổ chức Cộng sản trong ĐCSVN - thời gian | A: Ngày 24/02/1930"
        },
        {
            "id": 56,
            "text": "Khái niệm Tư tưởng Hồ Chí Minh được đưa ra trong kỳ Đại hội nào của Đảng?",
            "options": [
                "Đại hội đại biểu toàn quốc lần thứ IX (2001).",
                "Đại hội đại biểu toàn quốc lần thứ VIII (1996).",
                "Đại hội đại biểu toàn quốc lần thứ X (2006).",
                "Đại hội đại biểu toàn quốc lần thứ XI (2011)."
            ],
            "answer": 0,
            "explanation": "Đại hội đại biểu toàn quốc lần thứ IX (2001).",
            "keywords": "Q: Đại hội đưa ra khái niệm Tư tưởng Hồ Chí Minh | A: Đại hội đại biểu toàn quốc lần thứ IX (2001)"
        },
        {
            "id": 57,
            "text": "Cao trào đòi trả tự do cho cụ Phan Bội Châu diễn ra sôi nổi thời gian nào?",
            "options": [
                "Tháng 12/1925.",
                "Tháng 06/1925.",
                "Tháng 08/1925.",
                "Tháng 11/1925."
            ],
            "answer": 0,
            "explanation": "Tháng 12/1925.",
            "keywords": "Q: Cao trào đòi trả tự do cho Phan Bội Châu - thời gian | A: Tháng 12/1925"
        },
        {
            "id": 58,
            "text": "Chọn đáp án đúng nhất. Tiếp thu những tinh hoa văn hóa nhân loại là:",
            "options": [
                "Tiếp thu những tư tưởng tiến bộ, thành tựu của nhân loại.",
                "Tiếp thu những cái mới, cái lạ của các nước.",
                "Tiếp thu những thành tựu khoa học và công nghệ của các nước.",
                "Tiếp thu những tinh hoa về văn hóa và nghệ thuật của nhân loại."
            ],
            "answer": 0,
            "explanation": "Tiếp thu những tư tưởng tiến bộ, thành tựu của nhân loại.",
            "keywords": "Q: Tiếp thu những tinh hoa văn hóa nhân loại | A: Tiếp thu những tư tưởng tiến bộ · thành tựu của nhân loại"
        },
        {
            "id": 59,
            "text": "Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hoà được thông qua vào:",
            "options": [
                "Ngày 10/10/1946.",
                "Ngày 09/11/1946.",
                "Ngày 09/11/1945.",
                "Ngày 10/10/1945."
            ],
            "answer": 1,
            "explanation": "Ngày 09/11/1946.",
            "keywords": "Q: Hiến pháp đầu tiên của nước VNDCCH - ngày thông qua | A: Ngày 09/11/1946"
        },
        {
            "id": 60,
            "text": "Trung ương Đảng ra chỉ thị Toàn dân kháng chiến vào thời gian nào?",
            "options": [
                "Ngày 16/12/1946.",
                "Ngày 25/11/1946.",
                "Ngày 12/12/1946.",
                "Ngày 18/12/1946."
            ],
            "answer": 2,
            "explanation": "Ngày 12/12/1946.",
            "keywords": "Q: Trung ương Đảng ra Chỉ thị Toàn dân kháng chiến - ngày ban hành | A: Ngày 12/12/1946"
        },
        {
            "id": 61,
            "text": "Kế hoạch 5 năm lần thứ nhất, bước đầu xây dựng cơ sở vật chất CNXH trong thời gian là:",
            "options": [
                "Từ năm 1966 đến 1970.",
                "Từ năm 1956 đến 1960.",
                "Từ năm 1961 đến 1965.",
                "Từ năm 1976 đến 1980."
            ],
            "answer": 2,
            "explanation": "Từ năm 1961 đến 1965.",
            "keywords": "Q: Kế hoạch 5 năm lần thứ nhất - thời gian | A: Từ năm 1961 đến 1965"
        },
        {
            "id": 62,
            "text": "Pháp khai thác thuộc địa lần thứ nhất, ở nước ta có giai cấp mới nào được hình thành?",
            "options": [
                "Giai cấp tiểu tư sản.",
                "Giai cấp tư sản.",
                "Giai cấp công nhân.",
                "Tiểu tư sản thành thị."
            ],
            "answer": 2,
            "explanation": "Giai cấp công nhân.",
            "keywords": "Q: Pháp khai thác thuộc địa lần thứ nhất - giai cấp mới hình thành | A: Giai cấp công nhân"
        },
        {
            "id": 63,
            "text": "Tổ chức Quốc tế Cộng sản do ai đứng đầu thành lập?",
            "options": [
                "V.I.Lênin.",
                "Ph.Ăngghen.",
                "C.Mác.",
                "I.V.Stalin."
            ],
            "answer": 0,
            "explanation": "V.I.Lênin.",
            "keywords": "Q: Quốc tế Cộng sản - người đứng đầu thành lập | A: V.I.Lênin"
        },
        {
            "id": 64,
            "text": "Chi bộ Cộng sản đầu tiên gồm mấy đảng viên? Ai làm bí thư chi bộ?",
            "options": [
                "7 đảng viên, bí thư Ngô Gia Tự.",
                "7 đảng viên, bí thư Trịnh Đình Cửu.",
                "7 đảng viên, bí thư Trần Văn Cung.",
                "7 đảng viên, bí thư Nguyễn Đức Cảnh."
            ],
            "answer": 2,
            "explanation": "7 đảng viên, bí thư Trần Văn Cung.",
            "keywords": "Q: Chi bộ Cộng sản đầu tiên - số đảng viên, bí thư | A: 7 đảng viên · bí thư Trần Văn Cung"
        },
        {
            "id": 65,
            "text": "Đâu là yếu tố quyết định cho sự phát triển bền vững của quá trình CNH, HDH tri thức?",
            "options": [
                "Cơ cấu kinh tế.",
                "Vốn.",
                "Con người.",
                "Thể chế chính trị và quản lí nhà nước."
            ],
            "answer": 2,
            "explanation": "Con người.",
            "keywords": "Q: CNH, HĐH tri thức - yếu tố quyết định phát triển bền vững | A: Con người"
        },
        {
            "id": 66,
            "text": "Hội nghị lần thứ 8 Ban chấp hành Trung ương Đảng diễn ra thời gian nào? Ai là Tổng Bí thư?",
            "options": [
                "Tháng 05/1941, Nguyễn Văn Cừ.",
                "Tháng 08/1941, Hà Huy Tập.",
                "Tháng 08/1941, Hồ Chí Minh.",
                "Tháng 05/1941, Trường Chinh."
            ],
            "answer": 3,
            "explanation": "Tháng 05/1941, Trường Chinh.",
            "keywords": "Q: Hội nghị lần thứ 8 BCH TW Đảng - thời gian, Tổng Bí thư | A: Tháng 05/1941 · Trường Chinh"
        },
        {
            "id": 67,
            "text": "Các Bộ, cơ quan ngang Bộ, cơ quan thuộc Chính phủ có nhiệm vụ:",
            "options": [
                "Xây dựng các dự án pháp luật (luật, pháp lệnh).",
                "Bãi bỏ việc thi hành các văn bản sai trái của Chủ tịch UBND tỉnh.",
                "Trình dự án Luật, Pháp lệnh và các dự án khác trước Quốc hội và Uỷ ban thường vụ Quốc hội.",
                "Bảo đảm trợ cấp xã hội, chỉ đạo xây dựng Hợp tác xã, công tác thanh niên trong cả nước."
            ],
            "answer": 0,
            "explanation": "Xây dựng các dự án pháp luật (luật, pháp lệnh).",
            "keywords": "Q: Các Bộ, cơ quan ngang Bộ, cơ quan thuộc Chính phủ - nhiệm vụ | A: Xây dựng các dự án pháp luật (luật, pháp lệnh)"
        },
        {
            "id": 68,
            "text": "Mặt trận dân tộc giải phóng miền Nam Việt Nam do ai làm chủ tịch?",
            "options": [
                "Nguyễn Hữu Thọ.",
                "Huỳnh Thúc Kháng.",
                "Văn Hữu Thọ.",
                "Nguyễn Văn Cừ."
            ],
            "answer": 0,
            "explanation": "Nguyễn Hữu Thọ.",
            "keywords": "Q: Mặt trận dân tộc giải phóng miền Nam Việt Nam - Chủ tịch | A: Nguyễn Hữu Thọ"
        },
        {
            "id": 69,
            "text": "Nhiệm vụ hàng đầu của nhân dân ta trong quá trình kháng chiến chống Pháp là gì?",
            "options": [
                "Đánh đuổi thực dân Pháp xâm lược, giành độc lập, tự do, thống nhất.",
                "Xoá bỏ những tàn tích phong kiến, đem lại ruộng đất cho nông dân.",
                "Xây dựng chế độ dân chủ mới, xã hội có lối sống mới, nếp sống mới.",
                "Giải phóng giai cấp công nhân, xây dựng chính quyền thuộc về dân."
            ],
            "answer": 0,
            "explanation": "Đánh đuổi thực dân Pháp xâm lược, giành độc lập, tự do, thống nhất.",
            "keywords": "Q: Kháng chiến chống Pháp - nhiệm vụ hàng đầu của nhân dân ta | A: Đánh đuổi thực dân Pháp xâm lược · giành độc lập, tự do, thống nhất"
        },
        {
            "id": 70,
            "text": "Ý nghĩa học tập lịch sử Đảng Cộng sản Việt Nam là gì?",
            "options": [
                "Làm rõ thắng lợi, thành tựu, kinh nghiệm, bài học của cách mạng Việt Nam.",
                "Vận dụng bài học kinh nghiệm trong thực tiễn lãnh đạo của Đảng hiện nay.",
                "Nắm vững có hệ thống những vấn đề cơ bản của lịch sử Đảng Cộng sản Việt Nam.",
                "Hiểu sâu sắc hơn những vấn đề cơ bản của lịch sử Đảng Cộng sản Việt Nam."
            ],
            "answer": 0,
            "explanation": "Làm rõ thắng lợi, thành tựu, kinh nghiệm, bài học của cách mạng Việt Nam.",
            "keywords": "Q: Ý nghĩa học tập Lịch sử ĐCSVN | A: Làm rõ thắng lợi, thành tựu · kinh nghiệm, bài học của cách mạng Việt Nam"
        },
        {
            "id": 71,
            "text": "Dưới chế độ thực dân phong kiến, giai cấp nông dân Việt Nam có yêu cầu bức thiết nhất là gì?",
            "options": [
                "Độc lập dân tộc, tự do.",
                "Ruộng đất cho dân cày.",
                "Quyền bình đẳng, tự do.",
                "Được giảm tô, giảm tức."
            ],
            "answer": 1,
            "explanation": "Ruộng đất cho dân cày.",
            "keywords": "Q: Nông dân dưới chế độ thực dân phong kiến - yêu cầu bức thiết nhất | A: Ruộng đất cho dân cày"
        },
        {
            "id": 72,
            "text": "Chiến dịch tiến công quy mô lớn của Đảng thành công phá kế hoạch phong toả của tướng Rơve diễn ra trong:",
            "options": [
                "56 ngày đêm.",
                "75 ngày đêm.",
                "55 ngày đêm.",
                "30 ngày đêm."
            ],
            "answer": 1,
            "explanation": "75 ngày đêm.",
            "keywords": "Q: Chiến dịch phá kế hoạch phong toả của tướng Rơve - thời gian | A: 75 ngày đêm"
        },
        {
            "id": 73,
            "text": "Ban Chấp hành Trung ương Đảng chủ trương “hoãn cách mạng ruộng đất” trong:",
            "options": [
                "Hội nghị họp tháng 11/1939.",
                "Hội nghị họp tháng 05/1941.",
                "Hội nghị họp tháng 06/1936.",
                "Hội nghị họp tháng 07/1936."
            ],
            "answer": 1,
            "explanation": "Hội nghị họp tháng 05/1941.",
            "keywords": "Q: Chủ trương “hoãn cách mạng ruộng đất” - Hội nghị BCH TW | A: Hội nghị họp tháng 05/1941"
        },
        {
            "id": 74,
            "text": "Tác phẩm “Lịch sử nước ta”, được Hồ Chí Minh viết vào thời gian nào?",
            "options": [
                "Năm 1947.",
                "Năm 1925.",
                "Năm 1969.",
                "Năm 1942."
            ],
            "answer": 3,
            "explanation": "Năm 1942.",
            "keywords": "Q: Tác phẩm “Lịch sử nước ta” (Hồ Chí Minh) - thời gian viết | A: Năm 1942"
        },
        {
            "id": 75,
            "text": "Ngày 14/07/1986, tại Hội nghị Ban chấp hành TW đặc biệt, ai được bầu làm Tổng Bí thư?",
            "options": [
                "Lê Khả Phiêu.",
                "Nguyễn Văn Linh.",
                "Đỗ Mười.",
                "Trường Chinh."
            ],
            "answer": 3,
            "explanation": "Trường Chinh.",
            "keywords": "Q: Hội nghị BCH TW đặc biệt (14/07/1986) - Tổng Bí thư được bầu | A: Trường Chinh"
        },
        {
            "id": 76,
            "text": "Quân đội giải phóng miền Nam Việt Nam ra đời vào thời gian nào?",
            "options": [
                "Ngày 20/12/1961.",
                "Ngày 20/12/1960.",
                "Ngày 22/12/1960.",
                "Ngày 15/02/1961."
            ],
            "answer": 3,
            "explanation": "Ngày 15/02/1961.",
            "keywords": "Q: Quân đội giải phóng miền Nam - thời gian ra đời | A: Ngày 15/02/1961"
        },
        {
            "id": 77,
            "text": "Cương lĩnh chính trị đầu tiên của Đảng xác định phương pháp tiến hành cách mạng giải phóng dân tộc là gì?",
            "options": [
                "Thoả hiệp khi cần thiết để xây dựng lực lượng.",
                "Kết hợp vũ trang và đàm phán hoà bình.",
                "Kết hợp đấu tranh chính trị và vũ trang.",
                "Bạo lực cách mạng của quần chúng."
            ],
            "answer": 3,
            "explanation": "Bạo lực cách mạng của quần chúng.",
            "keywords": "Q: Cương lĩnh chính trị đầu tiên - phương pháp cách mạng | A: Bạo lực cách mạng của quần chúng"
        },
        {
            "id": 78,
            "text": "Chính sách đối ngoại của Đảng và Nhà nước ta được thực hiện theo nguyên tắc nào?",
            "options": [
                "Tôn trọng lẫn nhau, bình đẳng và cùng có lợi.",
                "Bình đẳng, tự do, tự nguyện.",
                "Tôn trọng, độc lập, tự do, bình đẳng.",
                "Chủ động, tích cực, trách nhiệm."
            ],
            "answer": 0,
            "explanation": "Tôn trọng lẫn nhau, bình đẳng và cùng có lợi.",
            "keywords": "Q: Chính sách đối ngoại - nguyên tắc thực hiện | A: Tôn trọng lẫn nhau · bình đẳng · cùng có lợi"
        },
        {
            "id": 79,
            "text": "Hiệp định sơ bộ được Hồ Chí Minh ký với Jean Sainteny vào thời gian nào?",
            "options": [
                "Ngày 05/03/1946.",
                "Ngày 06/03/1946.",
                "Ngày 04/03/1946.",
                "Ngày 03/03/1946."
            ],
            "answer": 1,
            "explanation": "Ngày 06/03/1946.",
            "keywords": "Q: Hiệp định sơ bộ (Hồ Chí Minh - Sainteny) - thời gian ký | A: Ngày 06/03/1946"
        },
        {
            "id": 80,
            "text": "Lãnh tụ đầu tiên của tổ chức Việt Nam Quốc dân đảng là ai?",
            "options": [
                "Nguyễn Trường Tam.",
                "Hoàng Hoa Thám.",
                "Vũ Hồng Khanh.",
                "Nguyễn Thái Học."
            ],
            "answer": 3,
            "explanation": "Nguyễn Thái Học.",
            "keywords": "Q: Việt Nam Quốc dân đảng - lãnh tụ đầu tiên | A: Nguyễn Thái Học"
        },
        {
            "id": 81,
            "text": "Trong giai đoạn 1986 - 1996, Đảng xác định đường lối đối ngoại của Việt Nam là gì?",
            "options": [
                "Đa phương hoá, đa dạng hoá quan hệ đối ngoại, hội nhập kinh tế quốc tế.",
                "Đa phương hoá, đa dạng hoá quan hệ đối ngoại.",
                "Độc lập, tự chủ, đa phương hoá, đa dạng hoá quan hệ đối ngoại.",
                "Đa phương hoá, đa dạng hoá quan hệ đối ngoại, hội nhập quốc tế."
            ],
            "answer": 2,
            "explanation": "Độc lập, tự chủ, đa phương hoá, đa dạng hoá quan hệ đối ngoại.",
            "keywords": "Q: Đường lối đối ngoại giai đoạn 1986 - 1996 | A: Độc lập, tự chủ · đa phương hoá, đa dạng hoá quan hệ đối ngoại"
        },
        {
            "id": 82,
            "text": "Chọn đáp án đúng nhất. Những giai cấp bị trị ở Việt Nam dưới chế độ thuộc địa của đế quốc Pháp là:",
            "options": [
                "Phong kiến, nông dân, tiểu tư sản, tư sản dân tộc, công nhân.",
                "Triều đình phong kiến, nông dân, công nhân, tư sản dân tộc.",
                "Phong kiến tay sai, nông dân, tư sản dân tộc, công nhân.",
                "Địa chủ, nông dân, tiểu tư sản, tư sản dân tộc, công nhân."
            ],
            "answer": 3,
            "explanation": "Địa chủ, nông dân, tiểu tư sản, tư sản dân tộc, công nhân.",
            "keywords": "Q: Các giai cấp bị trị thời Pháp thuộc | A: Địa chủ, nông dân, tiểu tư sản, tư sản dân tộc, công nhân"
        },
        {
            "id": 83,
            "text": "Cương lĩnh xây dựng đất nước trong thời kì quá độ lên CNXH được Đại hội VII thông qua còn được gọi là:",
            "options": [
                "Cương lĩnh 2011.",
                "Cương lĩnh năm 1991.",
                "Cương lĩnh đổi mới.",
                "Cương lĩnh dân chủ."
            ],
            "answer": 1,
            "explanation": "Cương lĩnh năm 1991.",
            "keywords": "Q: Cương lĩnh Đại hội VII - tên gọi khác | A: Cương lĩnh năm 1991"
        },
        {
            "id": 84,
            "text": "Trong tổ chức bộ máy hành chính Nhà nước ta, có:",
            "options": [
                "Quốc hội và Văn phòng Quốc hội.",
                "Mặt trận Tổ quốc.",
                "Văn phòng Chính phủ.",
                "Tòa án nhân dân và Viện kiểm sát nhân dân."
            ],
            "answer": 2,
            "explanation": "Văn phòng Chính phủ.",
            "keywords": "Q: Tổ chức bộ máy hành chính Nhà nước | A: Văn phòng Chính phủ"
        },
        {
            "id": 85,
            "text": "Để phá kế hoạch phong toả của tướng Rơve, Đảng quyết định mở chiến dịch tiến công quy mô lớn. Đó là:",
            "options": [
                "Chiến dịch Việt Bắc Thu Đông.",
                "Chiến dịch Biên giới Thu Đông.",
                "Chiến dịch Tây Bắc Thu Đông.",
                "Chiến dịch Biên giới thượng Lào."
            ],
            "answer": 1,
            "explanation": "Chiến dịch Biên giới Thu Đông.",
            "keywords": "Q: Chiến dịch phá kế hoạch Rơve | A: Chiến dịch Biên giới Thu Đông"
        },
        {
            "id": 86,
            "text": "Chọn đáp án đúng nhất. Đẩy mạnh hoạt động kinh tế đối ngoại là nhằm:",
            "options": [
                "Mở rộng hợp tác về kinh tế.",
                "Tích cực tham gia vào các diễn đàn và hoạt động của thế giới.",
                "Sẵn sàng đối thoại với các nước về vấn đề kinh tế.",
                "Phát huy nội lực, nâng cao hiệu quả hợp tác quốc tế."
            ],
            "answer": 3,
            "explanation": "Phát huy nội lực, nâng cao hiệu quả hợp tác quốc tế.",
            "keywords": "Q: Mục đích đẩy mạnh kinh tế đối ngoại | A: Phát huy nội lực · nâng cao hiệu quả hợp tác quốc tế"
        },
        {
            "id": 87,
            "text": "Đại hội đại biểu toàn quốc lần thứ XII của Đảng là Đại hội:",
            "options": [
                "Đoàn kết, dân chủ, kỷ cương, đổi mới.",
                "Trí tuệ, đổi mới, dân chủ, kỷ cương và đoàn kết.",
                "Đổi mới, dân chủ, kỷ cương và đoàn kết.",
                "Đoàn kết, trí tuệ, đổi mới, dân chủ, kỷ cương."
            ],
            "answer": 0,
            "explanation": "Đoàn kết, dân chủ, kỷ cương, đổi mới.",
            "keywords": "Q: Đại hội XII của Đảng - phương châm | A: Đoàn kết, dân chủ, kỷ cương, đổi mới"
        },
        {
            "id": 88,
            "text": "Để gạt mũi nhọn tiến công kẻ thù, Đảng Cộng sản Đông Dương đã thông cáo tự giải tán vào thời gian nào? Lấy tên gọi là gì?",
            "options": [
                "Ngày 03/02/1946; Hội Những người Lao động Việt Nam.",
                "Ngày 02/09/1945; Hội nghiên cứu lý luận Đông Dương.",
                "Ngày 25/11/1945; Hội nghiên cứu chủ nghĩa Mác – Lênin.",
                "Ngày 11/11/1945; Hội nghiên cứu Chủ nghĩa Mác ở Đông Dương."
            ],
            "answer": 3,
            "explanation": "Ngày 11/11/1945; Hội nghiên cứu Chủ nghĩa Mác ở Đông Dương.",
            "keywords": "Q: ĐCS Đông Dương tự giải tán - thời gian, tên gọi mới | A: Ngày 11/11/1945 · Hội nghiên cứu Chủ nghĩa Mác ở Đông Dương"
        },
        {
            "id": 89,
            "text": "Trong kháng chiến chống Pháp, Đảng ta đã chủ trương mở rộng mặt trận dân tộc thống nhất bằng việc:",
            "options": [
                "Mở rộng mặt trân Liên Việt.",
                "Mở rộng Việt Minh và Liên Việt.",
                "Mở rộng Mặt trận Việt Minh.",
                "Thành lập Mặt trận Liên Việt."
            ],
            "answer": 3,
            "explanation": "Thành lập Mặt trận Liên Việt.",
            "keywords": "Q: Kháng chiến chống Pháp - mở rộng mặt trận dân tộc thống nhất | A: Thành lập Mặt trận Liên Việt"
        },
        {
            "id": 90,
            "text": "Ban Chấp hành trung ương Đảng ra chỉ thị “Kháng chiến kiến quốc” vào thời gian nào?",
            "options": [
                "Ngày 25/11/1946.",
                "Ngày 26/11/1946.",
                "Ngày 26/11/1945.",
                "Ngày 25/11/1945."
            ],
            "answer": 3,
            "explanation": "Ngày 25/11/1945.",
            "keywords": "Q: Chỉ thị “Kháng chiến kiến quốc” - thời gian | A: Ngày 25/11/1945"
        },
        {
            "id": 91,
            "text": "Thành quả lớn nhất của chiến dịch Thu Đông 1947 mà Đảng ta đạt được là gì?",
            "options": [
                "Lực lượng vũ trang ta được tôi luyện và trưởng thành.",
                "Tiêu diệt 7000 tên địch, phá huỷ hàng trăm xe, đánh chìm 16 ca nô.",
                "Bảo toàn được cơ quan đầu não và căn cứ địa kháng chiến.",
                "Đánh bại âm mưu đánh nhanh, thắng nhanh của Pháp."
            ],
            "answer": 2,
            "explanation": "Bảo toàn được cơ quan đầu não và căn cứ địa kháng chiến.",
            "keywords": "Q: Chiến dịch Thu Đông 1947 - thành quả lớn nhất | A: Bảo toàn được cơ quan đầu não · căn cứ địa kháng chiến"
        },
        {
            "id": 92,
            "text": "Đảng đề ra chủ trương Hoàn thành thống nhất nước nhà về mặt nhà nước trong:",
            "options": [
                "Hội nghị Trung ương 24 (Khoá IV – 05/1976).",
                "Hội nghị Trung ương 24 (Khoá III – 08/1975).",
                "Hội nghị Trung ương 23 (Khoá III – 12/1974).",
                "Hội nghị Trung ương 25 (Khoá III – 09/1975)."
            ],
            "answer": 1,
            "explanation": "Hội nghị Trung ương 24 (Khoá III – 08/1975).",
            "keywords": "Q: Chủ trương thống nhất nước nhà về mặt nhà nước - hội nghị | A: Hội nghị Trung ương 24 (Khoá III – 08/1975)"
        },
        {
            "id": 93,
            "text": "Chương trình hành động của Đảng Cộng sản Đông Dương nhằm khôi phục hệ thống tổ chức Đảng được đưa ra:",
            "options": [
                "Tháng 05/1932.",
                "Tháng 03/1932.",
                "Tháng 06/1932.",
                "Tháng 04/1932."
            ],
            "answer": 2,
            "explanation": "Tháng 06/1932.",
            "keywords": "Q: Chương trình hành động khôi phục tổ chức Đảng - thời gian | A: Tháng 06/1932"
        },
        {
            "id": 94,
            "text": "Đảng xác định mối quan hệ ngoại giao giữa Việt Nam, Lào, Campudia trong giai đoạn 1976 - 1985 là gì?",
            "options": [
                "Mối quan hệ đa phương hợp tác cùng phát triển.",
                "Mối quan hệ đặc biệt.",
                "Mối quan hệ anh em.",
                "Mối quan hệ hữu nghị, hợp tác."
            ],
            "answer": 1,
            "explanation": "Mối quan hệ đặc biệt.",
            "keywords": "Q: Quan hệ ngoại giao Việt Nam - Lào - Campuchia (1976 - 1985) | A: Mối quan hệ đặc biệt"
        },
        {
            "id": 95,
            "text": "Chọn đáp án đúng nhất. Phong trào Đồng Khởi diễn ra ở đâu? Thời gian nào?",
            "options": [
                "Vĩnh Long, ngày 17/02/1960.",
                "Bến Tre, ngày 17/01/1960.",
                "Trà Vinh, ngày 17/01/1960.",
                "Sóc Trăng, ngày 17/01/1959."
            ],
            "answer": 1,
            "explanation": "Bến Tre, ngày 17/01/1960.",
            "keywords": "Q: Phong trào Đồng Khởi - địa điểm, thời gian | A: Bến Tre · ngày 17/01/1960"
        },
        {
            "id": 96,
            "text": "Ngày 04/12/1953, tại kỳ họp thứ 3, Quốc hội Khoá I đã thông qua văn kiện nào?",
            "options": [
                "Mức địa tô, thuế đất mới.",
                "Luật cải cách ruộng đất.",
                "Cương lĩnh ruộng đất.",
                "Chính sách về ruộng đất."
            ],
            "answer": 1,
            "explanation": "Luật cải cách ruộng đất.",
            "keywords": "Q: Quốc hội Khoá I kỳ họp 3 (04/12/1953) - văn kiện thông qua | A: Luật cải cách ruộng đất"
        },
        {
            "id": 97,
            "text": "Chọn đáp án KHÔNG đúng. Đặc điểm ra đời của giai cấp công nhân Việt Nam là gì?",
            "options": [
                "Lực lượng ban đầu nhỏ bé.",
                "Chịu áp bức của đế quốc, tư sản.",
                "Chủ yếu xuất thân từ nông dân.",
                "Chủ yếu khai thác mỏ, đồn điền."
            ],
            "answer": 1,
            "explanation": "Chịu áp bức của đế quốc, tư sản.",
            "keywords": "Q: Đặc điểm ra đời giai cấp công nhân Việt Nam - KHÔNG đúng | A: Chịu áp bức của đế quốc, tư sản"
        },
        {
            "id": 98,
            "text": "Để đối phó với cuộc tấn công của Pháp lên căn cứ địa cách mạng của cả nước, Ban Thường vụ Trung ương Đảng đã đề ra:",
            "options": [
                "Chỉ thị Phá tan cuộc tấn công mùa Đông của giặc Pháp.",
                "Chủ trương Tiến công quân Pháp ở vùng sau lưng chúng.",
                "Lời kêu gọi Đánh tan cuộc tấn công của thực dân Pháp.",
                "Lời kêu gọi Tất cả vì tổ quốc quyết sinh, tiến lên, tiến lên!"
            ],
            "answer": 0,
            "explanation": "Chỉ thị Phá tan cuộc tấn công mùa Đông của giặc Pháp.",
            "keywords": "Q: Đối phó Pháp tấn công căn cứ địa - Ban Thường vụ TW | A: Chỉ thị Phá tan cuộc tấn công mùa Đông của giặc Pháp"
        },
        {
            "id": 99,
            "text": "Đảng xác định mối quan hệ ngoại giao giữa Việt Nam và Liên Xô trong giai đoạn 1976 - 1985 là gì?",
            "options": [
                "Mối quan hệ anh em.",
                "Mối quan hệ đặc biệt.",
                "Mối quan hệ hòn đá tảng.",
                "Mối quan hệ hợp tác cùng phát triển."
            ],
            "answer": 1,
            "explanation": "Mối quan hệ đặc biệt.",
            "keywords": "Q: Quan hệ ngoại giao Việt Nam - Liên Xô (1976 - 1985) | A: Mối quan hệ đặc biệt"
        },
        {
            "id": 100,
            "text": "Pháp tiến hành khai thác thuộc địa lần thứ hai ở Việt Nam thời gian nào?",
            "options": [
                "Từ 1930 đến 1945.",
                "Từ 1897 đến 1914.",
                "Từ 1915 đến 1918.",
                "Từ 1919 đến 1929."
            ],
            "answer": 1,
            "explanation": "Từ 1897 đến 1914.",
            "keywords": "Q: Pháp khai thác thuộc địa lần thứ hai - thời gian | A: Từ 1897 đến 1914"
        },
        {
            "id": 101,
            "text": "Văn kiện nào của Đảng Cộng sản Việt Nam đặt nhiệm vụ chống đế quốc lên hàng đầu?",
            "options": [
                "Thư của Trung ương gửi cho các cấp Đảng bộ (12/1930).",
                "Luận cương chính trị tháng 10/1930 (Dự án để thảo luận).",
                "Chánh cương vắn tắt; Sách lược vắn tắt của Đảng (02/1930).",
                "Nghị quyết Đại hội toàn quốc lần thứ nhất của Đảng (03/1935)."
            ],
            "answer": 2,
            "explanation": "Chánh cương vắn tắt; Sách lược vắn tắt của Đảng (02/1930).",
            "keywords": "Q: Văn kiện đặt nhiệm vụ chống đế quốc lên hàng đầu | A: Chánh cương vắn tắt; Sách lược vắn tắt của Đảng (02/1930)"
        },
        {
            "id": 102,
            "text": "Đặc điểm nào của cơ chế quản lí kinh tế thời kí trước đổi mới đã triệt tiêu các yếu tố của thị trường?",
            "options": [
                "Nhà nước quản lí kinh tế chủ yếu bằng hệ thống chỉ tiêu pháp lệch chi tiết áp đặt từ trên xuống dưới.",
                "Nhà nước quản lí kinh tế thông qua chế độ “cấp phát giao nộp” và chơ chế “xin cho”.",
                "Các doanh nghiệp không có quyền tự chủ sản xuất kinh doanh .Giá cả do nhà nước quy định.",
                "Bộ máy quản lí cồng kềnh, phong cách cửa quyền, quan liêu."
            ],
            "answer": 0,
            "explanation": "Nhà nước quản lí kinh tế chủ yếu bằng hệ thống chỉ tiêu pháp lệch chi tiết áp đặt từ trên xuống dưới.",
            "keywords": "Q: Cơ chế kinh tế trước đổi mới - đặc điểm triệt tiêu yếu tố thị trường | A: Nhà nước quản lí kinh tế · hệ thống chỉ tiêu pháp lệnh chi tiết · áp đặt từ trên xuống dưới"
        },
        {
            "id": 103,
            "text": "Trong chiến tranh ở Việt Nam, Mỹ đã sử dụng bao nhiêu chiến lược chiến tranh?",
            "options": [
                "Hai chiến lược.",
                "Bốn chiến lược.",
                "Ba chiến lược.",
                "Năm chiến lược."
            ],
            "answer": 1,
            "explanation": "Bốn chiến lược.",
            "keywords": "Q: Chiến lược chiến tranh của Mỹ ở Việt Nam - số lượng | A: Bốn chiến lược"
        },
        {
            "id": 104,
            "text": "Tác hại nào của cơ chế tập trung quan liêu, bao cấp làm cho đất nước nghèo đi, kinh tế khủng hoảng?",
            "options": [
                "Thúc đẩy sản xuất.",
                "Không tạo được dòng lực phát triển.",
                "Làm giảm năng suất, chất lượng, hiệu quả.",
                "Đẻ ra nhiều hiện tượng tiêu cực trong xã hội."
            ],
            "answer": 2,
            "explanation": "Làm giảm năng suất, chất lượng, hiệu quả.",
            "keywords": "Q: Cơ chế bao cấp - tác hại làm nghèo đi, khủng hoảng kinh tế | A: Làm giảm năng suất, chất lượng, hiệu quả"
        },
        {
            "id": 105,
            "text": "Khối liên minh nhân dân 3 nước Việt, Lào, Campuchia được thành lập thời gian nào?",
            "options": [
                "Tháng 04/1951.",
                "Tháng 02/1951.",
                "Tháng 05/1951.",
                "Tháng 03/1951."
            ],
            "answer": 3,
            "explanation": "Tháng 03/1951.",
            "keywords": "Q: Khối liên minh nhân dân Việt - Lào - Campuchia - thời gian thành lập | A: Tháng 03/1951"
        },
        {
            "id": 106,
            "text": "Nhiệm vụ chính của cách mạng Việt Nam trong báo cáo tại Đại hội Đảng toàn quốc lần thứ II là gì?",
            "options": [
                "Xoá bỏ những di tích phong kiến và nửa phong kiến, làm cho người cày có ruộng.",
                "Tập trung đấu tranh chống xâm lược, hoàn thành công cuộc giải phóng dân tộc.",
                "Tập trung khởi nghĩa vũ trang giành chính quyền thật sự về tay người Việt Nam.",
                "Phát triển chế độ dân chủ nhân dân, gây cơ sở tiến lên xây dựng chủ nghĩa xã hội."
            ],
            "answer": 1,
            "explanation": "Tập trung đấu tranh chống xâm lược, hoàn thành công cuộc giải phóng dân tộc.",
            "keywords": "Q: Đại hội II - nhiệm vụ chính của cách mạng Việt Nam | A: Tập trung đấu tranh chống xâm lược · hoàn thành công cuộc giải phóng dân tộc"
        },
        {
            "id": 107,
            "text": "Từ Hội Việt Nam Cách mạng Thanh niên thành lập nên 2 tổ chức Đảng tên là gì?",
            "options": [
                "Đông Dương Cộng sản Đảng, Tân Việt Cách mạng Đảng.",
                "Đông Dương Cộng sản Liên đoàn, Đông Dương Cộng sản Đảng.",
                "Đông Dương Cộng sản Liên đoàn, An Nam Cộng sản Đảng.",
                "Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng."
            ],
            "answer": 3,
            "explanation": "Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng.",
            "keywords": "Q: Hội Việt Nam Cách mạng Thanh niên - 2 tổ chức Đảng thành lập | A: Đông Dương Cộng sản Đảng · An Nam Cộng sản Đảng"
        },
        {
            "id": 108,
            "text": "Việt Nam bình thường hóa quan hệ ngoại giao với Mĩ năm:",
            "options": [
                "1997.",
                "1995.0",
                "1990.",
                "2000."
            ],
            "answer": 1,
            "explanation": "1995.0",
            "keywords": "Q: Việt Nam bình thường hóa quan hệ với Mỹ - năm | A: 1995"
        },
        {
            "id": 109,
            "text": "Chọn đáp án KHÔNG đúng. Nội dung Cương lĩnh chính trị đầu tiên của Đảng về phương diện xã hội:",
            "options": [
                "Phổ thông giáo dục theo công nông hoá.",
                "Chia lại ruộng đất cho dân cày.",
                "Nam nữ bình quyền.",
                "Dân chúng được tự do tổ chức."
            ],
            "answer": 1,
            "explanation": "Chia lại ruộng đất cho dân cày.",
            "keywords": "Q: Cương lĩnh chính trị đầu tiên - phương diện xã hội (KHÔNG đúng) | A: Chia lại ruộng đất cho dân cày"
        },
        {
            "id": 110,
            "text": "Chọn đáp án KHÔNG đúng. Hội nghị thành lập Đảng qui định điều kiện vào Đảng là:",
            "options": [
                "Có Đảng viên giới thiệu.",
                "Tin theo chủ nghĩa cộng sản.",
                "Tin theo chương trình đảng.",
                "Phục tùng mệnh lệnh Đảng."
            ],
            "answer": 0,
            "explanation": "Có Đảng viên giới thiệu.",
            "keywords": "Q: Hội nghị thành lập Đảng - điều kiện vào Đảng (KHÔNG đúng) | A: Có Đảng viên giới thiệu"
        },
        {
            "id": 111,
            "text": "Hội nghị thành lập Đảng Cộng sản Việt Nam diễn ra ở đâu? Thời gian nào?",
            "options": [
                "Cao Bằng, từ ngày 06/01 đến 07/02/1930.",
                "Hồng Kông, từ ngày 06/01 đến 07/02/1930.",
                "Quảng Châu, từ ngày 06/01 đến 07/02/1930.",
                "Thường Châu, từ ngày 06/01 đến 07/02/1930."
            ],
            "answer": 1,
            "explanation": "Hồng Kông, từ ngày 06/01 đến 07/02/1930.",
            "keywords": "Q: Hội nghị thành lập ĐCS Việt Nam - địa điểm, thời gian | A: Hồng Kông · từ ngày 06/01 đến 07/02/1930"
        },
        {
            "id": 112,
            "text": "Chọn đáp án đúng nhất. Hệ thống chính trị ở Việt Nam có:",
            "options": [
                "Mặt trận Tổ quốc Việt Nam là Trung tâm của hệ thống chính trị.",
                "Đảng cộng sản Việt Nam là Trung tâm của hệ thống chính trị.",
                "Nhà nước Cộng hoà XHCN Việt Nam là tổ chức trung tâm thực hiện quyền lực chính trị, là trụ cột của hệ thống chính trị.",
                "Nhà nước Cộng hoà XHCN Việt Nam là tổ chức quan trọng thực hiện quyền lực chính trị, là trụ cột của hệ thống chính trị."
            ],
            "answer": 2,
            "explanation": "Nhà nước Cộng hoà XHCN Việt Nam là tổ chức trung tâm thực hiện quyền lực chính trị, là trụ cột của hệ thống chính trị.",
            "keywords": "Q: Hệ thống chính trị ở Việt Nam - nhận định đúng | A: Nhà nước Cộng hoà XHCN Việt Nam · tổ chức trung tâm thực hiện quyền lực chính trị · trụ cột của hệ thống chính trị"
        },
        {
            "id": 113,
            "text": "Trước đổi mới, chúng ta xem đặc trưng nào là quan trọng nhất của kinh tế XHXN?",
            "options": [
                "Nền kinh tế đóng.",
                "Thị trường là căn cứ chủ yếu để lập kế hoạch.",
                "Kế hoạch hóa.",
                "Sản xuất hàng hóa."
            ],
            "answer": 2,
            "explanation": "Kế hoạch hóa.",
            "keywords": "Q: Kinh tế XHCN trước đổi mới - đặc trưng quan trọng nhất | A: Kế hoạch hóa"
        },
        {
            "id": 114,
            "text": "Chọn đáp án đúng nhất. Để xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc, chúng ta cần phải:",
            "options": [
                "Ngăn chặn sự xâm nhập của văn hóa các nước.",
                "Giữ nguyên các truyền thống của dân tộc.",
                "Tiếp thu nền văn hóa của nhân loại.",
                "Kế thừa, phát huy những di sản và truyền thống văn hóa của dân tộc."
            ],
            "answer": 3,
            "explanation": "Kế thừa, phát huy những di sản và truyền thống văn hóa của dân tộc.",
            "keywords": "Q: Xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc | A: Kế thừa, phát huy · những di sản và truyền thống văn hóa của dân tộc"
        },
        {
            "id": 115,
            "text": "Hội nghị Trung ương 6 (01/2008) đưa ra chủ trương và giải pháp để:",
            "options": [
                "Tiếp tục hoàn thiện nền kinh tế thị trường định hướng XHCN.",
                "Tiếp tục hoàn thiện cơ chế, chính sách và pháp luật của Nhà nước.",
                "Tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng XHCN.",
                "Đổi mới công tác quản lý nhà nước đối vơi nền kinh tế thị trường."
            ],
            "answer": 2,
            "explanation": "Tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng XHCN.",
            "keywords": "Q: Hội nghị Trung ương 6 (01/2008) - chủ trương, giải pháp | A: Tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng XHCN"
        },
        {
            "id": 116,
            "text": "Đảng ta thực hiện đẩy mạnh CNH, HĐH và hội nhập quốc tế trong kỳ Đại hội Đảng lần thứ mấy?",
            "options": [
                "Đại hội đại biểu toàn quốc lần thứ IX (2001).",
                "Đại hội đại biểu toàn quốc lần thứ VIII (1986).",
                "Đại hội đại biểu toàn quốc lần thứ IX (1991).",
                "Đại hội đại biểu toàn quốc lần thứ VIII (1996)."
            ],
            "answer": 3,
            "explanation": "Đại hội đại biểu toàn quốc lần thứ VIII (1996).",
            "keywords": "Q: Đại hội đẩy mạnh CNH, HĐH và hội nhập quốc tế | A: Đại hội đại biểu toàn quốc lần thứ VIII (1996)"
        },
        {
            "id": 117,
            "text": "Sự kiện nào đánh dấu “một thời kỳ mới, thời kỳ đấu tranh kịch liệt đã đến”?",
            "options": [
                "Cuộc bãi công của công nhân hãng dầu Nhà Bè (Sài gòn).",
                "Cuộc bãi công của công nhân nhà máy xi măng Hải Phòng.",
                "Tổng bãi công của công nhân khu công nhiệp Bến Thuỷ.",
                "Cuộc nổi dậy bằng vũ trang bùng phát tại Yên Bái."
            ],
            "answer": 2,
            "explanation": "Tổng bãi công của công nhân khu công nhiệp Bến Thuỷ.",
            "keywords": "Q: Sự kiện đánh dấu “thời kỳ đấu tranh kịch liệt đã đến” | A: Tổng bãi công của công nhân khu công nghiệp Bến Thuỷ"
        },
        {
            "id": 118,
            "text": "Kẻ thù chính của cách mạng Việt Nam ngay sau Cách mạng tháng Tám năm 1945 là:",
            "options": [
                "Thực dân Pháp xâm lược lần thứ 2.",
                "20 vạn quân Tưởng Giới Thạch và tay sai.",
                "2 vạn quân đội Anh – Ấn và tay sai.",
                "2 triệu người chết đói, hơn 90% mù chữ."
            ],
            "answer": 0,
            "explanation": "Thực dân Pháp xâm lược lần thứ 2.",
            "keywords": "Q: Kẻ thù chính ngay sau Cách mạng tháng Tám 1945 | A: Thực dân Pháp xâm lược lần thứ 2"
        },
        {
            "id": 119,
            "text": "Tác phẩm “Kháng chiến nhất định thắng lợi” được phát hành khi nào? Ai là tác giả?",
            "options": [
                "Tháng 09/1947, Nguyễn Văn Linh.",
                "Tháng 07/1947, Hồ Chí Minh.",
                "Tháng 08/1947, Trường Chinh.",
                "Tháng 10/1947, Lê Duẫn."
            ],
            "answer": 2,
            "explanation": "Tháng 08/1947, Trường Chinh.",
            "keywords": "Q: Tác phẩm “Kháng chiến nhất định thắng lợi” - thời gian, tác giả | A: Tháng 08/1947 · Trường Chinh"
        },
        {
            "id": 120,
            "text": "Đảng lãnh đạo cách mạng giải phóng dân tộc, xây dựng và phát triển đất nước bằng:",
            "options": [
                "Chủ trương, chính sách đúng đắn trong từng thời kỳ.",
                "Sự lãnh đạo tài tình, sáng suốt; sự đoàn kết toàn dân.",
                "Tiên phong, gương mẫu trong tổ chức, hành động.",
                "Cương lĩnh, đường lối, chủ trương, chính sách lớn."
            ],
            "answer": 3,
            "explanation": "Cương lĩnh, đường lối, chủ trương, chính sách lớn.",
            "keywords": "Q: Đảng lãnh đạo cách mạng, xây dựng và phát triển đất nước | A: Cương lĩnh, đường lối, chủ trương, chính sách lớn"
        },
        {
            "id": 121,
            "text": "Lý luận chân chính của Đảng theo Hồ Chí Minh là gì?",
            "options": [
                "Đem thực tế trong lịch sử, trong kinh nghiệm, xem xét kỹ, rõ ràng làm thành kết luận. Rồi đem nó chứng minh với thực tế.",
                "Đem thực tế trong lịch sử, trong kinh nghiệm, trong đấu tranh, xem xét, so sánh thật kỹ lưỡng, rõ ràng làm thành kết luận.",
                "Đem thực tế trong lịch sử, trong các cuộc tranh đấu, xem xét, so sánh thật kỹ lưỡng, rõ ràng làm thành kết luận.",
                "Đem thực tế trong lịch sử, trong kinh nghiệm, trong đấu tranh, xem xét, so sánh thật kỹ lưỡng, rõ ràng đúc kết thành lý luận."
            ],
            "answer": 0,
            "explanation": "Đem thực tế trong lịch sử, trong kinh nghiệm, xem xét kỹ, rõ ràng làm thành kết luận. Rồi đem nó chứng minh với thực tế.",
            "keywords": "Q: Hồ Chí Minh - lý luận chân chính của Đảng | A: Đem thực tế trong lịch sử, trong kinh nghiệm · xem xét kỹ, rõ ràng làm thành kết luận · rồi đem nó chứng minh với thực tế"
        },
        {
            "id": 122,
            "text": "Đại hội IV đề ra đường lối xây dựng, phát triển kinh tế có điểm nổi bật là gì?",
            "options": [
                "Phát triển công nghiệp nặng trên cơ sở công nghiệp nhẹ.",
                "Phát triển công nghiệp nặng trên cơ sở nông nghiệp.",
                "Ưu tiên phát triển công nghiệp nặng một cách hợp lý.",
                "Ưu tiên phát triển nông nghiệp, coi nông nghiệp là hàng đầu."
            ],
            "answer": 2,
            "explanation": "Ưu tiên phát triển công nghiệp nặng một cách hợp lý.",
            "keywords": "Q: Đại hội IV - điểm nổi bật đường lối kinh tế | A: Ưu tiên phát triển công nghiệp nặng một cách hợp lý"
        },
        {
            "id": 123,
            "text": "Đảng Cộng sản Việt Nam là tổ chức lãnh đạo duy nhất của cách mạng Việt Nam từ thời gian nào?",
            "options": [
                "Năm 1954.",
                "Năm 1946.",
                "Năm 1930.",
                "Năm 1975."
            ],
            "answer": 2,
            "explanation": "Năm 1930.",
            "keywords": "Q: ĐCS Việt Nam là tổ chức lãnh đạo duy nhất - thời gian | A: Năm 1930"
        },
        {
            "id": 124,
            "text": "Điểm khác nhau cơ bản giữa Cương lĩnh chính trị đầu tiên và Luận cương chính trị là gì?",
            "options": [
                "Vai trò của giai cấp lãnh đạo cách mạng.",
                "Mối liên hệ giữa cách mạng Đông Dương và thế giới.",
                "Chủ trương tập hợp lực lượng cách mạng.",
                "Phương pháp thực hiện cuộc cách mạng."
            ],
            "answer": 2,
            "explanation": "Chủ trương tập hợp lực lượng cách mạng.",
            "keywords": "Q: Điểm khác nhau cơ bản: Cương lĩnh đầu tiên và Luận cương | A: Chủ trương tập hợp lực lượng cách mạng"
        },
        {
            "id": 125,
            "text": "Sự kiện nào bắt đầu cho cao trào đánh Mỹ, diệt nguỵ ở miền Nam?",
            "options": [
                "Chiến thắng Vạn Tường, tháng 08/1965.",
                "Chiến thắng Khe Sanh, tháng 01/1968.",
                "Chiến thắng Plâyme, tháng 11/1965.",
                "Chiến thắng Núi Thành, tháng 05/1965."
            ],
            "answer": 0,
            "explanation": "Chiến thắng Vạn Tường, tháng 08/1965.",
            "keywords": "Q: Sự kiện mở đầu cao trào đánh Mỹ, diệt nguỵ | A: Chiến thắng Vạn Tường · tháng 08/1965"
        },
        {
            "id": 126,
            "text": "Đâu là nơi được coi là căn cứ địa cách mạng của cả nước trong kháng chiến chống Pháp năm 1947?",
            "options": [
                "Hà Nội.",
                "Tây Bắc.",
                "Điện Biên Phủ.",
                "Việt Bắc."
            ],
            "answer": 3,
            "explanation": "Việt Bắc.",
            "keywords": "Q: Căn cứ địa cách mạng cả nước năm 1947 | A: Việt Bắc"
        },
        {
            "id": 127,
            "text": "Ban Chấp hành Trung ương lâm thời của Đảng do ai phụ trách?",
            "options": [
                "Trịnh Đình Cửu.",
                "Trần Văn Lan.",
                "Nguyễn Phong Sắc.",
                "Trần Phú."
            ],
            "answer": 0,
            "explanation": "Trịnh Đình Cửu.",
            "keywords": "Q: Ban Chấp hành Trung ương lâm thời - người phụ trách | A: Trịnh Đình Cửu"
        },
        {
            "id": 128,
            "text": "Chọn đáp án đúng nhất. Thủ tướng Chính phủ có nhiệm vụ, quyền hạn:",
            "options": [
                "Thống nhất quản lý việc xây dựng, phát triển kinh tế quốc dân, phát triển văn hóa, giáo dục, y tế, khoa học và công nghệ.",
                "Củng cố và tăng cường nền an ninh quốc phòng toàn dân, an ninh nhân dân, đảm bảo an ninh quốc gia và trật tự, an toàn xã hội.",
                "Đình chỉ thi hành hoặc bãi bỏ những quyết định, thông tư của Bộ trưởng, các thành viên khác của Chính phủ, quyết định, chỉ thị của UBND tỉnh trái với Hiến pháp, Luật và các văn bản của cơ quan Nhà nước cấp trên.",
                "Lãnh đạo công tác của các Bộ, các cơ quan ngang Bộ và các cơ quan thuộc Chính phủ, UBND các cấp, xây dựng và kiện toàn hệ thống thống nhất bộ máy hành chính nhà nước từ Trung ương đến cơ sở."
            ],
            "answer": 2,
            "explanation": "Đình chỉ thi hành hoặc bãi bỏ những quyết định, thông tư của Bộ trưởng, các thành viên khác của Chính phủ, quyết định, chỉ thị của UBND tỉnh trái với Hiến pháp, Luật và các văn bản của cơ quan Nhà nước cấp trên.",
            "keywords": "Q: Thủ tướng Chính phủ - nhiệm vụ, quyền hạn | A: Đình chỉ thi hành hoặc bãi bỏ quyết định, thông tư của Bộ trưởng, thành viên Chính phủ · quyết định, chỉ thị của UBND tỉnh · trái với Hiến pháp, Luật, văn bản cơ quan Nhà nước cấp trên"
        },
        {
            "id": 129,
            "text": "Quy luật riêng của cách mạng Việt Nam được Đảng Cộng sản Việt Nam khẳng định trong:",
            "options": [
                "Văn kiện Đại hội đại biểu toàn quốc lần thứ VIII.",
                "Văn kiện Đại hội đại biểu toàn quốc lần thứ XII.",
                "Văn kiện Đại hội đại biểu toàn quốc lần thứ XI.",
                "Văn kiện Đại hội đại biểu toàn quốc lần thứ VII."
            ],
            "answer": 1,
            "explanation": "Văn kiện Đại hội đại biểu toàn quốc lần thứ XII.",
            "keywords": "Q: Quy luật riêng của cách mạng Việt Nam - văn kiện khẳng định | A: Văn kiện Đại hội đại biểu toàn quốc lần thứ XII"
        },
        {
            "id": 130,
            "text": "Phong trào Cần Vương diễn ra trong thời gian nào?",
            "options": [
                "Từ 1868 đến 1898.",
                "Từ 1858 đến 1868.",
                "Từ 1885 đến 1896.",
                "Từ 1896 đến 1911."
            ],
            "answer": 2,
            "explanation": "Từ 1885 đến 1896.",
            "keywords": "Q: Phong trào Cần Vương - thời gian | A: Từ 1885 đến 1896"
        },
        {
            "id": 131,
            "text": "Trụ sở hoạt động của tổ chức có nòng cốt là Cộng sản đoàn được thành lập vào 06/1925 là ở đâu?",
            "options": [
                "Quảng Châu.",
                "Thượng Hải.",
                "Triều Châu.",
                "Cao Bằng."
            ],
            "answer": 0,
            "explanation": "Quảng Châu.",
            "keywords": "Q: Tổ chức nòng cốt Cộng sản đoàn (06/1925) - trụ sở hoạt động | A: Quảng Châu"
        },
        {
            "id": 132,
            "text": "Chọn đáp án đúng nhất. Chủ tịch nước được ban hành loại văn bản quy phạm pháp luật nào?",
            "options": [
                "Nghị quyết, Chỉ thị.",
                "Quyết định, Chỉ thị.",
                "Lệnh, Nghị quyết.",
                "Lệnh, Quyết định."
            ],
            "answer": 3,
            "explanation": "Lệnh, Quyết định.",
            "keywords": "Q: Chủ tịch nước - văn bản quy phạm pháp luật ban hành | A: Lệnh, Quyết định"
        },
        {
            "id": 133,
            "text": "Cách mạng Tháng 10/1917 Nga ảnh hưởng đến nhận thức Nguyễn Tất Thành cho một phong trào có Đảng Cộng sản lãnh đạo:",
            "options": [
                "Cách mạng thành công.",
                "Cách mạng chưa đến nơi.",
                "Cách mạng đến nơi.",
                "Thành công chưa triệt để."
            ],
            "answer": 2,
            "explanation": "Cách mạng đến nơi.",
            "keywords": "Q: Nguyễn Tất Thành nhận thức về Cách mạng Tháng 10/1917 Nga | A: Cách mạng đến nơi"
        },
        {
            "id": 134,
            "text": "Cương lĩnh chính trị đầu tiên của Đảng Cộng sản là nội dung của văn kiện nào?",
            "options": [
                "Chính cương vắn tắt của Đảng và Chương trình tóm tắt của Đảng.",
                "Chánh cương, sách lược vắn tắt và Chương trình tóm tắt của Đảng.",
                "Chánh cương vắn tắt của Đảng và Sách lược vắn tắt của Đảng.",
                "Chương trình tóm tắt của Đảng và Sách lược vắn tắt của Đảng."
            ],
            "answer": 2,
            "explanation": "Chánh cương vắn tắt của Đảng và Sách lược vắn tắt của Đảng.",
            "keywords": "Q: Cương lĩnh chính trị đầu tiên - văn kiện cấu thành | A: Chánh cương vắn tắt của Đảng · Sách lược vắn tắt của Đảng"
        },
        {
            "id": 135,
            "text": "Động lực của cách mạng Việt Nam trong báo cáo tại Đại hội Đảng toàn quốc lần thứ II là:",
            "options": [
                "Công nhân, trí thức, nông dân, tư sản dân tộc.",
                "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc.",
                "Giai cấp công nhân, nông dân, lao động trí thức.",
                "Công nhân, nông dân, tư sản dân tộc, địa chủ."
            ],
            "answer": 1,
            "explanation": "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc.",
            "keywords": "Q: Đại hội II - động lực của cách mạng Việt Nam | A: Công nhân, nông dân, tiểu tư sản, tư sản dân tộc"
        },
        {
            "id": 136,
            "text": "Chỉ thị Nhật - Pháp bắn nhau và hành động của chúng ta phản ánh nội dung của:",
            "options": [
                "Hội nghị Ban Thường vụ Trung ương Đảng họp tháng 02/1943.",
                "Hội nghị Ban Thường vụ Trung ương Đảng họp tháng 03/1945.",
                "Hội nghị Ban Chấp hành Trung ương Đảng họp tháng 05/1941.",
                "Hội nghị quân sự cách mạng Bắc kỳ họp tháng 04/1945."
            ],
            "answer": 1,
            "explanation": "Hội nghị Ban Thường vụ Trung ương Đảng họp tháng 03/1945.",
            "keywords": "Q: Chỉ thị “Nhật - Pháp bắn nhau và hành động của chúng ta” - hội nghị | A: Hội nghị Ban Thường vụ Trung ương Đảng · tháng 03/1945"
        },
        {
            "id": 137,
            "text": "Tên của tổ chức có nòng cốt là Cộng sản đoàn được thành lập vào 06/1925 là gì?",
            "options": [
                "Hội Việt Nam cách mạng độc lập đồng minh.",
                "Hội Việt Nam Cách mạng Thanh niên.",
                "Việt Nam Thanh niên cách mạng đồng chí Hội.",
                "Hội Việt Nam cách mạng đồng chí Hội."
            ],
            "answer": 1,
            "explanation": "Hội Việt Nam Cách mạng Thanh niên.",
            "keywords": "Q: Tổ chức nòng cốt Cộng sản đoàn (06/1925) - tên gọi | A: Hội Việt Nam Cách mạng Thanh niên"
        },
        {
            "id": 138,
            "text": "Tác giả Hồng Thế Công của “Sơ thảo lịch sử phong trào cộng sản Đông Dương”, tên thật là gì?",
            "options": [
                "Lê Hồng Phong.",
                "Trường Chinh.",
                "Hồ Chí Minh.",
                "Hà Huy Tập."
            ],
            "answer": 3,
            "explanation": "Hà Huy Tập.",
            "keywords": "Q: Bút danh Hồng Thế Công - tên thật | A: Hà Huy Tập"
        },
        {
            "id": 139,
            "text": "Bản Đề cương Cách mạng miền Nam do ai chủ trì dự thảo? Vào thời gian nào?",
            "options": [
                "Lê Đức Thọ, tháng 08/1955.",
                "Phạm Hùng, tháng 07/1954.",
                "Lê Duẩn, tháng 08/1956.",
                "Phạm Văn Đồng, tháng 09/1957."
            ],
            "answer": 2,
            "explanation": "Lê Duẩn, tháng 08/1956.",
            "keywords": "Q: Đề cương Cách mạng miền Nam - người chủ trì, thời gian | A: Lê Duẩn · tháng 08/1956"
        },
        {
            "id": 140,
            "text": "Hạn chế lớn nhất trong chính sách ruộng đất của Đảng ta từ 1953 – 1954 là gì?",
            "options": [
                "Độc đoán, chuyên quyền, định kiến chủ quan, quan liêu.",
                "Nhận thức, tiếp thu giáo điều kinh nghiệm của nước ngoài.",
                "Không kế thừa kinh nghiệm của quá trình cải cách từng phần.",
                "Không thấy hết được chuyển biến của sở hữu ruộng đất."
            ],
            "answer": 0,
            "explanation": "Độc đoán, chuyên quyền, định kiến chủ quan, quan liêu.",
            "keywords": "Q: Chính sách ruộng đất 1953 - 1954 - hạn chế lớn nhất | A: Độc đoán, chuyên quyền, định kiến chủ quan, quan liêu"
        },
        {
            "id": 141,
            "text": "Chọn đáp án KHÔNG đúng. Sách lược cụ thể của Đảng ta với quân Tưởng và tay sai:",
            "options": [
                "Cung cấp lương thực, thực phẩm cần thiết cho quân đội Tưởng.",
                "Cho phép quân đội Tưởng đóng một số địa phương ở Việt Nam.",
                "Cho Việt Quốc, Việt Cách tham gia Quốc hội và Chính phủ.",
                "Chấp nhận cho quân Tưởng sử dụng đồng tiền Quan kim, Quốc tệ."
            ],
            "answer": 1,
            "explanation": "Cho phép quân đội Tưởng đóng một số địa phương ở Việt Nam.",
            "keywords": "Q: Sách lược với quân Tưởng và tay sai - KHÔNG đúng | A: Cho phép quân đội Tưởng đóng một số địa phương ở Việt Nam"
        },
        {
            "id": 142,
            "text": "Hội nghị lần thứ nhất Ban Chấp hành Trung ương bầu ai làm Tổng Bí thư?",
            "options": [
                "Hà Huy Tập.",
                "Hồ Chí Minh.",
                "Trần Phú.",
                "Lê Hồng Phong."
            ],
            "answer": 2,
            "explanation": "Trần Phú.",
            "keywords": "Q: Hội nghị lần thứ nhất BCH Trung ương - Tổng Bí thư | A: Trần Phú"
        },
        {
            "id": 143,
            "text": "Văn kiện nào của Đảng nhấn mạnh “Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền”?",
            "options": [
                "Luận cương chính trị của Đảng Cộng sản Đông Dương.",
                "Chánh cương vắn tắt và Sách lược vắn tắt của Đảng.",
                "Chỉ thị thành lập Hội phản đế đồng minh (18/11/1930).",
                "Chung quanh vấn đề chính sách mới của Đảng (10/1936)."
            ],
            "answer": 0,
            "explanation": "Luận cương chính trị của Đảng Cộng sản Đông Dương.",
            "keywords": "Q: Văn kiện: “Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền” | A: Luận cương chính trị của Đảng Cộng sản Đông Dương"
        },
        {
            "id": 144,
            "text": "Chọn đáp án KHÔNG đúng. Thuận lợi giúp Việt Nam sau năm 1975:",
            "options": [
                "Tinh thần đoàn kết, hợp tác của 3 nước Đông Dương được tăng cao.",
                "Các nước XHCN có sự phát triển mạnh mẽ về kinh tế, khoa học kỹ thuật.",
                "Đất nước đã hoà bình, thống nhất, độc lập, cả nước quá độ lên CNXH.",
                "Lòng dân, ý Đảng được qui tụ, đồng sức, đồng lòng xây dựng đất nước."
            ],
            "answer": 1,
            "explanation": "Các nước XHCN có sự phát triển mạnh mẽ về kinh tế, khoa học kỹ thuật.",
            "keywords": "Q: Thuận lợi của Việt Nam sau năm 1975 - KHÔNG đúng | A: Các nước XHCN có sự phát triển mạnh mẽ · kinh tế, khoa học kỹ thuật"
        },
        {
            "id": 145,
            "text": "Thời gian và địa điểm diễn ra Đại hội Đảng toàn quốc lần thứ II là gì?",
            "options": [
                "Tháng 02/1950, tại Tân Trào - Tuyên Quang.",
                "Tháng 03/1935, tại Ma Cao, Trung Quốc.",
                "Tháng 02/1951, tại Chiêm Hoá - Tuyên Quang.",
                "Tháng 03/1951, tại Pắc pó – Cao Bằng."
            ],
            "answer": 2,
            "explanation": "Tháng 02/1951, tại Chiêm Hoá - Tuyên Quang.",
            "keywords": "Q: Đại hội Đảng toàn quốc lần thứ II - thời gian, địa điểm | A: Tháng 02/1951 · Chiêm Hoá - Tuyên Quang"
        },
        {
            "id": 146,
            "text": "Để phát triển nguồn lực con người, đáp ứng yêu cầu của CNH, HĐH đất nước cần?",
            "options": [
                "Đặc biệt chú ý đến phát triển giáo dục, đào tạo.",
                "Đặc biệt chú ý đến những yêu cầu về tinh thần con người.",
                "Đặc biệt chú trọng đào tạo công nghệ cao.",
                "Đặc biệt chú trọng đến điều kiện sống của con người."
            ],
            "answer": 0,
            "explanation": "Đặc biệt chú ý đến phát triển giáo dục, đào tạo.",
            "keywords": "Q: Phát triển nguồn lực con người cho CNH, HĐH | A: Đặc biệt chú ý đến phát triển giáo dục, đào tạo"
        },
        {
            "id": 147,
            "text": "Đại hội VI tổng kết thời kỳ 1975 – 1986, rút ra bao nhiêu bài học kinh nghiệm?",
            "options": [
                "Sáu bài học quý báu.",
                "Bảy bài học quý báu.",
                "Năm bài học quý báu.",
                "Bốn bài học quý báu."
            ],
            "answer": 3,
            "explanation": "Bốn bài học quý báu.",
            "keywords": "Q: Đại hội VI (1975 - 1986) - số bài học kinh nghiệm | A: Bốn bài học quý báu"
        },
        {
            "id": 148,
            "text": "Những năm cuối thế kỷ XIX, phong trào cách mạng ở Việt Nam chủ yếu theo khuynh hướng nào?",
            "options": [
                "Vô sản.",
                "Cách mạng tư sản.",
                "Dân chủ tư sản.",
                "Phong kiến."
            ],
            "answer": 3,
            "explanation": "Phong kiến.",
            "keywords": "Q: Phong trào cách mạng Việt Nam cuối thế kỷ XIX - khuynh hướng | A: Phong kiến"
        },
        {
            "id": 149,
            "text": "Do đâu Nguyễn ái Quốc đã triệu tập và chủ trì Hội nghị thành lập Đảng?",
            "options": [
                "Sự đòi hỏi khách quan của các phong trào trong nước.",
                "Được sự uỷ nhiệm của các tổ chức Đảng trong nước.",
                "Sự chủ động, mong muốn của Nguyễn ái Quốc.",
                "Nhận được chỉ thị hướng dẫn của Quốc tế Cộng sản."
            ],
            "answer": 3,
            "explanation": "Nhận được chỉ thị hướng dẫn của Quốc tế Cộng sản.",
            "keywords": "Q: Lý do Nguyễn Ái Quốc triệu tập Hội nghị thành lập Đảng | A: Nhận được chỉ thị hướng dẫn của Quốc tế Cộng sản"
        },
        {
            "id": 150,
            "text": "Giữa 1953, Pháp lập kế hoạch quân sự mới ở đâu?",
            "options": [
                "Lai Châu, Sơn La.",
                "Điện Biên Phủ.",
                "Thượng Lào, Hạ Lào.",
                "Đông Bắc Campuchia."
            ],
            "answer": 1,
            "explanation": "Điện Biên Phủ.",
            "keywords": "Q: Kế hoạch quân sự mới của Pháp giữa 1953 - địa điểm | A: Điện Biên Phủ"
        },
        {
            "id": 151,
            "text": "Đại hội Đảng toàn quốc lần thứ II đã bầu ai làm Tổng Bí thư?",
            "options": [
                "Lê Duẩn.",
                "Hồ Chí Minh.",
                "Tôn Đức Thắng.",
                "Trường Chinh."
            ],
            "answer": 3,
            "explanation": "Trường Chinh.",
            "keywords": "Q: Đại hội II - Tổng Bí thư | A: Trường Chinh"
        },
        {
            "id": 152,
            "text": "Phiên họp đầu tiên của Chính phủ lâm thời đã xác định các nhiệm vụ cấp bách trước mắt là:",
            "options": [
                "Chống thực dân Pháp xâm lược lần thứ 2.",
                "Diệt giặc đói, giặc dốt và giặc ngoại xâm.",
                "Chống ngoại xâm và nội phản trong nước.",
                "Hoà hoãn với quân Tưởng Giới Thạch."
            ],
            "answer": 1,
            "explanation": "Diệt giặc đói, giặc dốt và giặc ngoại xâm.",
            "keywords": "Q: Phiên họp đầu Chính phủ lâm thời - nhiệm vụ cấp bách | A: Diệt giặc đói, giặc dốt và giặc ngoại xâm"
        },
        {
            "id": 153,
            "text": "Trong lĩnh vực văn hoá, Pháp thực hiện chính sách nào để cai trị?",
            "options": [
                "Dùng người Việt cai trị người Việt.",
                "Ngu dân để dễ cai trị.",
                "Giữ nguyên chính quyền phong kiến.",
                "Giữ nguyên văn hoá phong kiến."
            ],
            "answer": 1,
            "explanation": "Ngu dân để dễ cai trị.",
            "keywords": "Q: Chính sách cai trị văn hóa của Pháp | A: Ngu dân để dễ cai trị"
        },
        {
            "id": 154,
            "text": "Hội nghị nào đã quyết định phát động toàn dân nổi dậy tổng khởi nghĩa giành chính quyền?",
            "options": [
                "Hội nghị toàn quốc của Đảng.",
                "Hội nghị Ban Chấp hành Trung ương Đảng.",
                "Hội nghị Ban Thường vụ Trung ương Đảng.",
                "Hội nghị Tổng bộ Việt Minh."
            ],
            "answer": 0,
            "explanation": "Hội nghị toàn quốc của Đảng.",
            "keywords": "Q: Hội nghị quyết định tổng khởi nghĩa giành chính quyền | A: Hội nghị toàn quốc của Đảng"
        },
        {
            "id": 155,
            "text": "Đại hội đại biểu toàn quốc lần thứ VI bầu ai làm Tổng Bí thư của Đảng?",
            "options": [
                "Nguyễn Văn Linh.",
                "Tôn Đức Thắng.",
                "Đỗ Mười.",
                "Trường Chinh."
            ],
            "answer": 3,
            "explanation": "Trường Chinh.",
            "keywords": "Q: Đại hội VI - Tổng Bí thư | A: Trường Chinh"
        },
        {
            "id": 156,
            "text": "Chỉ thị “Kháng chiến kiến quốc” xác định khẩu hiệu cách mạng Việt Nam lúc này là:",
            "options": [
                "Xoá giặc đói, diệt giặc dốt.",
                "Dân tộc trên hết, Tổ quốc trên hết.",
                "Thành lập chính quyền cách mạng.",
                "Đoàn kết dân tộc đuổi giặc ngoại xâm."
            ],
            "answer": 1,
            "explanation": "Dân tộc trên hết, Tổ quốc trên hết.",
            "keywords": "Q: Chỉ thị “Kháng chiến kiến quốc” - khẩu hiệu | A: Dân tộc trên hết, Tổ quốc trên hết"
        },
        {
            "id": 157,
            "text": "Cương lĩnh năm 2011 đề ra mục tiêu xây dựng CNXH ở Việt Nam là gì?",
            "options": [
                "Dân giàu, dân chủ, nước mạnh, công bằng, văn minh.",
                "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
                "Dân giàu, nước mạnh, công bằng, dân chủ, văn minh.",
                "Dân chủ, dân giàu, nước mạnh, công bằng, văn minh."
            ],
            "answer": 1,
            "explanation": "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
            "keywords": "Q: Cương lĩnh 2011 - mục tiêu xây dựng CNXH | A: Dân giàu, nước mạnh, dân chủ, công bằng, văn minh"
        },
        {
            "id": 158,
            "text": "Tại Đại hội đại biểu toàn quốc lần thứ II, Đảng ta quyết định:",
            "options": [
                "Đưa Hội nghiên cứu Chủ nghĩa Mác ra hoạt động công khai.",
                "Lấy lại tên Đảng Cộng sản Đông Dương, hoạt động công khai.",
                "Lấy tên Đảng Lao động Việt Nam, ra hoạt động công khai.",
                "Giữ nguyên tên Đảng Cộng sản Việt Nam, hoạt động công khai."
            ],
            "answer": 2,
            "explanation": "Lấy tên Đảng Lao động Việt Nam, ra hoạt động công khai.",
            "keywords": "Q: Đại hội II - quyết định của Đảng | A: Lấy tên Đảng Lao động Việt Nam · ra hoạt động công khai"
        },
        {
            "id": 159,
            "text": "Chọn đáp án đúng nhất. Một trong những chức năng của Quốc hội:",
            "options": [
                "Thực hiện chính sách đối nội và đối ngoại của đất nước.",
                "Tổ chức thực hiện thực tế các chủ trương, chính sách của Đảng, pháp luật của Nhà nước.",
                "Giám sát tối cao đối với toàn bộ hoạt động của Nhà nước.",
                "Tổ chức các kỳ họp Quốc hội."
            ],
            "answer": 2,
            "explanation": "Giám sát tối cao đối với toàn bộ hoạt động của Nhà nước.",
            "keywords": "Q: Chức năng của Quốc hội | A: Giám sát tối cao đối với toàn bộ hoạt động của Nhà nước"
        },
        {
            "id": 160,
            "text": "Tổ chức An Nam Cộng sản Đảng được thành lập ở đâu?",
            "options": [
                "Khánh Hội, Sài Gòn.",
                "Khâm Thiên, Hà Nội.",
                "Khánh Hội, Tp.Hồ Chí Minh.",
                "Đức Thọ, Hà Tĩnh."
            ],
            "answer": 1,
            "explanation": "Khâm Thiên, Hà Nội.",
            "keywords": "Q: An Nam Cộng sản Đảng - nơi thành lập | A: Khâm Thiên, Hà Nội"
        },
        {
            "id": 161,
            "text": "Đại hội Đảng toàn quốc lần thứ II thông qua văn kiện nào?",
            "options": [
                "Luận cương về cách mạng Việt Nam.",
                "Cương lĩnh của cách mạng Việt Nam.",
                "Chính cương của Đảng Lao động Việt Nam.",
                "Cương lĩnh của Đảng Lao động Việt Nam."
            ],
            "answer": 2,
            "explanation": "Chính cương của Đảng Lao động Việt Nam.",
            "keywords": "Q: Đại hội II - văn kiện thông qua | A: Chính cương của Đảng Lao động Việt Nam"
        },
        {
            "id": 162,
            "text": "Tổ chức Cộng sản nào đã tham dự Hội nghị thành lập Đảng?",
            "options": [
                "An Nam Cộng sản Đảng và Đông Dương Cộng sản Đảng.",
                "Đông Dương Cộng sản Đảng và Việt Nam Cộng sản Đảng.",
                "Đông Dương Cộng sản Liên đoàn và An Nam Cộng sản Đảng.",
                "Đông Dương cộng sản Đảng và Đông Dương Cộng sản Liên đoàn."
            ],
            "answer": 0,
            "explanation": "An Nam Cộng sản Đảng và Đông Dương Cộng sản Đảng.",
            "keywords": "Q: Tổ chức cộng sản dự Hội nghị thành lập Đảng | A: An Nam Cộng sản Đảng · Đông Dương Cộng sản Đảng"
        },
        {
            "id": 163,
            "text": "Đại hội X nhận thức xã hội XHCN mà nhân dân ta xây dựng có bao nhiêu đặc trưng?",
            "options": [
                "Tám đặc trưng.",
                "Bốn đặc trưng.",
                "Sáu đặc trưng.",
                "Bảy đặc trưng."
            ],
            "answer": 0,
            "explanation": "Tám đặc trưng.",
            "keywords": "Q: Đại hội X - số đặc trưng xã hội XHCN | A: Tám đặc trưng"
        },
        {
            "id": 164,
            "text": "Cuối năm 1946, Pháp bội ước, liên tục khiêu khích và đánh chiếm chiếm một số địa phương như:",
            "options": [
                "Hà Nội, Hải Phòng, vùng tự do Nam Trung Bộ.",
                "Hải phòng, Lạng Sơn, Đà Nẵng, Hải Dương.",
                "Hải Phòng, Hải Dương, Lào Cai, Yên Bái.",
                "Đà Nẵng, Quảng Ngãi, Bình Định, Sài Gòn."
            ],
            "answer": 1,
            "explanation": "Hải phòng, Lạng Sơn, Đà Nẵng, Hải Dương.",
            "keywords": "Q: Cuối 1946 - các địa phương Pháp đánh chiếm | A: Hải Phòng, Lạng Sơn, Đà Nẵng, Hải Dương"
        },
        {
            "id": 165,
            "text": "Ai dẫn đầu phái đoàn Việt Nam tham dự Hội nghị Phôngtenơblô?",
            "options": [
                "Pham Văn Đồng.",
                "Hồ Chí Minh.",
                "Nguyễn Thị Kim Ngân.",
                "Huỳnh Thúc Kháng."
            ],
            "answer": 0,
            "explanation": "Pham Văn Đồng.",
            "keywords": "Q: Hội nghị Phôngtenơblô - trưởng đoàn Việt Nam | A: Phạm Văn Đồng"
        },
        {
            "id": 166,
            "text": "Cơ quan ngôn luận của Hội liên hiệp thuộc địa, khi Nguyễn ái Quốc tham gia hoạt động nhằm chuẩn bị tư tưởng cho sự ra đời của Đảng là:",
            "options": [
                "Báo đời sống công nhân.",
                "Báo nhân đạo.",
                "Tạp chí Cộng sản.",
                "Báo người cùng khổ."
            ],
            "answer": 3,
            "explanation": "Báo người cùng khổ.",
            "keywords": "Q: Hội Liên hiệp thuộc địa - cơ quan ngôn luận | A: Báo Người cùng khổ"
        },
        {
            "id": 167,
            "text": "Cao trào cách mạng Việt Nam (1930 – 1931) bắt đầu bị đế quốc Pháp đàn áp khốc liệt từ thời gian nào?",
            "options": [
                "Tháng 08/1930.",
                "Tháng 04/1930.",
                "Tháng 09/1930.",
                "Tháng 12/1930."
            ],
            "answer": 2,
            "explanation": "Tháng 09/1930.",
            "keywords": "Q: Cao trào 1930–1931 - thời điểm Pháp đàn áp khốc liệt | A: Tháng 09/1930"
        },
        {
            "id": 168,
            "text": "Đại hội đại biểu toàn quốc lần thứ IV của Đảng diễn ra trong thời gian nào?",
            "options": [
                "Từ ngày 26/04 đến 30/04/1976, tại Hà Nội.",
                "Từ ngày 14/12 đến 20/12/1976, tại Hà Nội.",
                "Từ ngày 08/12 đến 14/12/1975, tại Hà Nội.",
                "Từ ngày 14/12 đến 20/12/1975, tại Hà Nội."
            ],
            "answer": 1,
            "explanation": "Từ ngày 14/12 đến 20/12/1976, tại Hà Nội.",
            "keywords": "Q: Đại hội IV - thời gian diễn ra | A: Từ ngày 14/12 đến 20/12/1976, tại Hà Nội"
        },
        {
            "id": 169,
            "text": "Dưới chế độ phong kiến, xã hội Việt Nam có mấy giai cấp cơ bản?",
            "options": [
                "Hai giai cấp: Phong kiến; Nhân dân.",
                "Hai giai cấp: Phong kiến; Nông dân.",
                "Hai giai cấp: Nông dân; Địa chủ.",
                "Hai giai cấp: Phú nông; Bần nông."
            ],
            "answer": 2,
            "explanation": "Hai giai cấp: Nông dân; Địa chủ.",
            "keywords": "Q: Xã hội phong kiến Việt Nam - giai cấp cơ bản | A: Hai giai cấp: Nông dân; Địa chủ"
        },
        {
            "id": 170,
            "text": "Nội dung cơ bản nào của quá trình CNH, HĐH gắn với kinh tế tri thức mà Đại hội X nêu ra?",
            "options": [
                "Phát triển mạnh các ngành và sản phẩm kinh tế mà nước ta có lợi thế về tài nguyên.",
                "Phát triển mạnh các ngành và sản phẩm kinh tế mà nước ta có lợi thế về tri thức.",
                "Phát triển mạnh các ngành và sản phẩm kinh tế có giá trị gia tăng cao dựa vào tri thức.",
                "Đẩy mạnh ứng dụng tri thức vào các ngành và sản phẩm kinh tế mà nước ta có."
            ],
            "answer": 1,
            "explanation": "Phát triển mạnh các ngành và sản phẩm kinh tế mà nước ta có lợi thế về tri thức.",
            "keywords": "Q: Đại hội X - nội dung cơ bản CNH, HĐH gắn kinh tế tri thức | A: Phát triển mạnh các ngành và sản phẩm kinh tế · mà nước ta có lợi thế về tri thức"
        },
        {
            "id": 171,
            "text": "Tổ chức cộng sản Đảng đầu tiên ở Việt Nam được thành lập vào thời gian nào?",
            "options": [
                "Ngày 17/06/1929.",
                "Ngày 25/03/1929.",
                "Ngày 15/11/1929.",
                "Ngày 28/12/1929."
            ],
            "answer": 0,
            "explanation": "Ngày 17/06/1929.",
            "keywords": "Q: Tổ chức cộng sản đầu tiên - thời gian thành lập | A: Ngày 17/06/1929"
        },
        {
            "id": 172,
            "text": "Để thúc đẩy cuộc kháng chiến tiến lên, ngày 27/03/1948, Ban Thường vụ Trung ương Đảng ra chỉ thị:",
            "options": [
                "Tiến hành chiến tranh du kích trên cả nước.",
                "Chống âm mưu dùng người Việt đánh người Việt.",
                "Chống âm mưu lấy chiến tranh nuôi chiến tranh.",
                "Phát động phong trào Thi đua ái quốc."
            ],
            "answer": 3,
            "explanation": "Phát động phong trào Thi đua ái quốc.",
            "keywords": "Q: Chỉ thị 27/03/1948 - Ban Thường vụ Trung ương Đảng | A: Phát động phong trào Thi đua ái quốc"
        },
        {
            "id": 173,
            "text": "Nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam là gì?",
            "options": [
                "Quân đội anh hùng, dũng cảm.",
                "Đại đoàn kết toàn quân, dân.",
                "Sự lãnh đạo đúng đắn của Đảng.",
                "Viện trợ của các nước XHCN."
            ],
            "answer": 2,
            "explanation": "Sự lãnh đạo đúng đắn của Đảng.",
            "keywords": "Q: Nhân tố hàng đầu quyết định thắng lợi cách mạng | A: Sự lãnh đạo đúng đắn của Đảng"
        },
        {
            "id": 174,
            "text": "Chọn đáp án KHÔNG đúng. CNH, HDH gắn với phát triển kinh tế tri thức định hướng XHCN giúp cho:",
            "options": [
                "Tăng nhanh tỷ trọng giá trị sản phẩm và lao động nông nghiệp.",
                "Sử dụng hiệu quả mọi nguồn lực cơ bản trong nền kinh tế.",
                "Khai thác mọi tiềm năng sẵn có của đất nước.",
                "Khai thác hợp lý nguồn tài nguyên thiên nhiên."
            ],
            "answer": 0,
            "explanation": "Tăng nhanh tỷ trọng giá trị sản phẩm và lao động nông nghiệp.",
            "keywords": "Q: CNH, HĐH gắn kinh tế tri thức định hướng XHCN (KHÔNG đúng) | A: Tăng nhanh tỷ trọng giá trị sản phẩm và lao động nông nghiệp"
        },
        {
            "id": 175,
            "text": "Luận cương Chính trị của Đảng Cộng sản Đông Dương ra đời vào thời gian nào?",
            "options": [
                "Tháng 10/1930.",
                "Tháng 02/1930.",
                "Tháng 04/1930.",
                "Tháng 08/1930."
            ],
            "answer": 0,
            "explanation": "Tháng 10/1930.",
            "keywords": "Q: Luận cương Chính trị ĐCS Đông Dương - thời gian | A: Tháng 10/1930"
        },
        {
            "id": 176,
            "text": "Trên cơ sở tình hình địch ở Điện Biên Phủ, Ban chỉ huy quân sự đã quyết định thay đổi thành phương châm gì?",
            "options": [
                "Cơ động, chủ động, linh hoạt.",
                "Đánh chắc, tiến chắc, đánh chắc thắng.",
                "Đánh nhanh, thắng nhanh.",
                "Chắc thắng mới đánh, không chắc không đánh."
            ],
            "answer": 1,
            "explanation": "Đánh chắc, tiến chắc, đánh chắc thắng.",
            "keywords": "Q: Điện Biên Phủ - thay đổi thành phương châm | A: Đánh chắc, tiến chắc, đánh chắc thắng"
        },
        {
            "id": 177,
            "text": "Chọn đáp án đúng nhất, Đảng Cộng sản Việt Nam lấy:",
            "options": [
                "Tự phê bình và phê bình làm nguyên tắc xây dựng cơ bản cho Đảng.",
                "Chủ nghĩa Mác – Lênin làm kim chỉ nam cho hành động của Đảng.",
                "Tư tưởng Hồ Chí Minh làm nền tảng lý luận cho hành động.",
                "Tập trung dân chủ làm nguyên tắc tổ chức cơ bản cho Đảng."
            ],
            "answer": 3,
            "explanation": "Tập trung dân chủ làm nguyên tắc tổ chức cơ bản cho Đảng.",
            "keywords": "Q: Đảng Cộng sản Việt Nam - nguyên tắc tổ chức | A: Tập trung dân chủ làm nguyên tắc tổ chức cơ bản cho Đảng"
        },
        {
            "id": 178,
            "text": "Nhiệm vụ hàng đầu của khoa học Lịch sử Đảng là gì?",
            "options": [
                "Tổng kết từng chặng đường và suốt tiến trình lịch sử của Đảng.",
                "Vận dụng bài học kinh nghiệm trong đấu tranh cách mạng.",
                "Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng.",
                "Trình bày có hệ thống Cương lĩnh, đường lối của Đảng."
            ],
            "answer": 3,
            "explanation": "Trình bày có hệ thống Cương lĩnh, đường lối của Đảng.",
            "keywords": "Q: Khoa học Lịch sử Đảng - nhiệm vụ hàng đầu | A: Trình bày có hệ thống Cương lĩnh, đường lối của Đảng"
        },
        {
            "id": 179,
            "text": "Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến vào thời gian nào?",
            "options": [
                "Sáng ngày 19/12/1946.",
                "Đêm ngày 19/12/1946.",
                "Đêm ngày 18/12/1946.",
                "Sáng ngày 18/12/1946."
            ],
            "answer": 1,
            "explanation": "Đêm ngày 19/12/1946.",
            "keywords": "Q: Lời kêu gọi toàn quốc kháng chiến - thời gian | A: Đêm ngày 19/12/1946"
        },
        {
            "id": 180,
            "text": "Chọn đáp án đúng nhất. Chính sách đối ngoại có vai trò:",
            "options": [
                "Nâng cao vị thế nước ta trên thế giới.",
                "Tạo điều kiện quốc tế thuận lợi cho công cuộc đổi mới đất nước.",
                "Đẩy mạnh phát triển kinh tế - xã hội.",
                "Xây dựng và bảo vệ Tổ quốc."
            ],
            "answer": 0,
            "explanation": "Nâng cao vị thế nước ta trên thế giới.",
            "keywords": "Q: Chính sách đối ngoại - vai trò | A: Nâng cao vị thế nước ta trên thế giới"
        },
        {
            "id": 181,
            "text": "Đảng lần đầu tiên đưa ra chủ trương tự đổi mới, tự chỉnh đốn trong:",
            "options": [
                "Hội nghị Trung ương 5 (Khoá VII – 06/1993).",
                "Hội nghị Trung ương 4 (Khoá VII – 12/1992).",
                "Hội nghị Trung ương 3 (Khoá VII – 06/1992).",
                "Hội nghị Trung ương 8 (Khoá VII – 01/1995)."
            ],
            "answer": 2,
            "explanation": "Hội nghị Trung ương 3 (Khoá VII – 06/1992).",
            "keywords": "Q: Lần đầu chủ trương tự đổi mới, tự chỉnh đốn | A: Hội nghị Trung ương 3 (Khóa VII – 06/1992)"
        },
        {
            "id": 182,
            "text": "Tác phẩm: “Sơ thảo lịch sử phong trào cộng sản Đông Dương”, ra đời thời gian nào?",
            "options": [
                "Năm 1933.",
                "Năm 1919.",
                "Năm 1942.",
                "Năm 1943."
            ],
            "answer": 0,
            "explanation": "Năm 1933.",
            "keywords": "Q: “Sơ thảo lịch sử phong trào cộng sản Đông Dương” - thời gian | A: Năm 1933"
        },
        {
            "id": 183,
            "text": "Hội nghị Trung ương 21 (Khoá III – 07/1973), xác định con đường cách mạng của nhân dân miền Nam là gì?",
            "options": [
                "Nắm vững thời cơ, giữ vững đường lối chiến lược hoà bình.",
                "Đấu tranh chính trị thực hiện Hiệp định chấm dứt chiến tranh.",
                "Giành quyền làm chủ, phát triển thực lực cách mạng chủ yếu.",
                "Đấu tranh bạo lực cách mạng, giữ vững đường lối tiến công."
            ],
            "answer": 3,
            "explanation": "Đấu tranh bạo lực cách mạng, giữ vững đường lối tiến công.",
            "keywords": "Q: Hội nghị TW 21 (07/1973) - con đường cách mạng miền Nam | A: Đấu tranh bạo lực cách mạng · giữ vững đường lối tiến công"
        },
        {
            "id": 184,
            "text": "Chọn đáp án KHÔNG đúng. Nguyên nhân thất bại của các phong trào theo khuyng hướng phong kiến, tư sản và tiểu tư sản:",
            "options": [
                "Không tập trung giải quyết được mâu thuẫn chủ yếu trong xã hội.",
                "Thiếu đường lối chính trị đúng đắn.",
                "Chưa có một tổ chức vững mạnh.",
                "Không có lãnh đạo giỏi, tài tình."
            ],
            "answer": 3,
            "explanation": "Không có lãnh đạo giỏi, tài tình.",
            "keywords": "Q: Nguyên nhân thất bại phong trào phong kiến, tư sản, tiểu tư sản (KHÔNG đúng) | A: Không có lãnh đạo giỏi, tài tình"
        },
        {
            "id": 185,
            "text": "Vào cuối thế kỉ XX, xu thế đối ngoại chung của thế giới là gì?",
            "options": [
                "Chạy đua phát triển kinh tế.",
                "Hòa bình, hợp tác và phát triển.",
                "Cạnh tranh, xung đột.",
                "Đối đầu, thù địch."
            ],
            "answer": 1,
            "explanation": "Hòa bình, hợp tác và phát triển.",
            "keywords": "Q: Cuối thế kỷ XX - xu thế đối ngoại thế giới | A: Hòa bình, hợp tác và phát triển"
        },
        {
            "id": 186,
            "text": "Trong quá trình xây dựng hệ thống chính quyền thuộc địa, Pháp thực hiện chính sách nào nhằm phá vỡ khối đại đoàn kết dân tộc?",
            "options": [
                "Chia để trị, chia ba kỳ.",
                "Dùng người Việt cai trị người Việt.",
                "Ngu dân để dễ cai trị.",
                "Dùng chính quyền phong kiến tay sai."
            ],
            "answer": 0,
            "explanation": "Chia để trị, chia ba kỳ.",
            "keywords": "Q: Chính sách Pháp phá vỡ đại đoàn kết dân tộc | A: Chia để trị, chia ba kỳ"
        },
        {
            "id": 187,
            "text": "Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam bắt đầu thời gian nào?",
            "options": [
                "Ngày 30/04/1976.",
                "Ngày 03/01/1976.",
                "Ngày 25/04/1976.",
                "Ngày 01/05/1976."
            ],
            "answer": 2,
            "explanation": "Ngày 25/04/1976.",
            "keywords": "Q: Tổng tuyển cử bầu Quốc hội chung - thời gian | A: Ngày 25/04/1976"
        },
        {
            "id": 188,
            "text": "Từ tháng 03/1951, Đảng chủ trương mở chiến dịch Hoàng Hoa Thám, có tên gọi khác là:",
            "options": [
                "Hà Nam Ninh.",
                "Đường 18.",
                "Trung Du.",
                "Biên giới."
            ],
            "answer": 1,
            "explanation": "Đường 18.",
            "keywords": "Q: Chiến dịch Hoàng Hoa Thám (03/1951) - tên gọi khác | A: Đường 18"
        },
        {
            "id": 189,
            "text": "Chọn đáp án đúng nhất. Uỷ ban nhân dân có nhiệm vụ, quyền hạn:",
            "options": [
                "Đảm bảo an ninh, trật tự, an toàn xã hội, thực hiện nhiệm vụ xây dựng lực lượng vũ trang và xây dựng quốc phòng toàn dân.",
                "Giữ liên hệ và phối hợp công tác với Uỷ ban Mặt trận Tổ quốc Việt Nam cùng cấp.",
                "Đôn đốc, kiểm tra UBND cùng các cơ quan nhà nước khác ở địa phương.",
                "Tiếp dân, đôn đốc kiểm tra và xem xét tình hình giải quyết kiến nghị, khiếu nại, tố cáo của công dân."
            ],
            "answer": 0,
            "explanation": "Đảm bảo an ninh, trật tự, an toàn xã hội, thực hiện nhiệm vụ xây dựng lực lượng vũ trang và xây dựng quốc phòng toàn dân.",
            "keywords": "Q: Nhiệm vụ, quyền hạn của Ủy ban nhân dân | A: Đảm bảo an ninh, trật tự, an toàn xã hội · xây dựng lực lượng vũ trang · xây dựng quốc phòng toàn dân"
        },
        {
            "id": 190,
            "text": "Chọn đáp án KHÔNG đúng. Khó khăn, thách thức của Việt Nam sau Cách mạng tháng Tám năm 1945:",
            "options": [
                "Kinh tế Việt Nam kiệt quệ và nạn đói hoành hành.",
                "Các thế lực đế quốc, phản động bao vây, chống phá.",
                "Hơn 90% dân số Việt Nam không biết chữ.",
                "Tất cả các trường học trong tình trạng đóng cửa."
            ],
            "answer": 3,
            "explanation": "Tất cả các trường học trong tình trạng đóng cửa.",
            "keywords": "Q: Khó khăn sau Cách mạng tháng Tám 1945 (KHÔNG đúng) | A: Tất cả các trường học trong tình trạng đóng cửa"
        },
        {
            "id": 191,
            "text": "Hội nghị thành lập Đảng Cộng sản Việt Nam đã thông qua mấy văn kiện?",
            "options": [
                "Sáu Văn kiện.",
                "Ba Văn kiện.",
                "Năm Văn kiện.",
                "Bốn Văn kiện."
            ],
            "answer": 3,
            "explanation": "Bốn Văn kiện.",
            "keywords": "Q: Hội nghị thành lập Đảng - số văn kiện thông qua | A: Bốn văn kiện"
        },
        {
            "id": 192,
            "text": "Hội nghị văn hoá toàn quốc lần thứ hai diễn ra thời gian nào?",
            "options": [
                "Tháng 07/1949.",
                "Tháng 07/1948.",
                "Tháng 08/1948.",
                "Tháng 08/1949."
            ],
            "answer": 1,
            "explanation": "Tháng 07/1948.",
            "keywords": "Q: Hội nghị văn hóa toàn quốc lần II - thời gian | A: Tháng 07/1948"
        },
        {
            "id": 193,
            "text": "Việt Nam Quốc dân Đảng được thành lập vào thời gian nào?",
            "options": [
                "Tháng 08/1925.",
                "Tháng 12/1927.",
                "Tháng 11/1926.",
                "Tháng 07/1925."
            ],
            "answer": 1,
            "explanation": "Tháng 12/1927.",
            "keywords": "Q: Việt Nam Quốc dân Đảng - thời gian thành lập | A: Tháng 12/1927"
        },
        {
            "id": 194,
            "text": "Cơ cấu tổ chức của Chính phủ gồm:",
            "options": [
                "Các Bộ, cơ quan ngang Bộ và Văn phòng Chủ tịch nước do Quốc hội quyết định thành lập theo đề nghị của Thủ tướng Chinh phủ.",
                "Các Bộ, cơ quan ngang Bộ và UBND, HĐND các cấp.",
                "Các Bộ, cơ quan ngang Bộ do Quốc hội quyết định thành lập theo đề nghị của Thủ tướng Chính phủ.",
                "Các cơ quan thuộc Chính phủ, Toà án nhân dân tối cao và Viện kiểm sát nhân dân tối cao."
            ],
            "answer": 2,
            "explanation": "Các Bộ, cơ quan ngang Bộ do Quốc hội quyết định thành lập theo đề nghị của Thủ tướng Chính phủ.",
            "keywords": "Q: Cơ cấu tổ chức của Chính phủ | A: Các Bộ, cơ quan ngang Bộ · do Quốc hội quyết định thành lập · theo đề nghị của Thủ tướng Chính phủ"
        },
        {
            "id": 195,
            "text": "Chọn đáp án KHÔNG đúng. Thành tựu căn bản trong xây dựng, củng cố chính quyền cách mạng sau 1945:",
            "options": [
                "Giải quyết được nạn đói, nạn mù chữ cho người dân.",
                "Củng cố và mở rộng mặt trận dân tộc thống nhất.",
                "Tổng tuyển cử bầu ra Quốc Hội và ban hành Hiến pháp.",
                "Xây dựng và phát triển các lực lượng vũ trang nhân dân."
            ],
            "answer": 0,
            "explanation": "Giải quyết được nạn đói, nạn mù chữ cho người dân.",
            "keywords": "Q: Thành tựu xây dựng, củng cố chính quyền sau 1945 (KHÔNG đúng) | A: Giải quyết được nạn đói, nạn mù chữ cho người dân"
        },
        {
            "id": 196,
            "text": "Hội nghị Trung ương 3 (Khoá II – 04/1952) đề ra quyết sách lớn về:",
            "options": [
                "Người cày có ruộng.",
                "Chỉnh Đảng, chỉnh quân.",
                "Cải cách ruộng đất.",
                "Văn hoá, giáo dục, y tế."
            ],
            "answer": 1,
            "explanation": "Chỉnh Đảng, chỉnh quân.",
            "keywords": "Q: Hội nghị TW 3 (Khóa II – 04/1952) - quyết sách lớn | A: Chỉnh Đảng, chỉnh quân"
        },
        {
            "id": 197,
            "text": "Hội nghị lần thứ 8 Ban chấp hành Trung ương Đảng nhấn mạnh nhiệm vụ nào là bức thiết nhất?",
            "options": [
                "Giải phóng con người.",
                "Giải phóng dân tộc.",
                "Giải phóng giai cấp.",
                "Giải phóng dân cày."
            ],
            "answer": 1,
            "explanation": "Giải phóng dân tộc.",
            "keywords": "Q: Hội nghị TW 8 - nhiệm vụ bức thiết nhất | A: Giải phóng dân tộc"
        },
        {
            "id": 198,
            "text": "Trong tiến trình cách mạng từ năm 1930 đến 1951, Đảng ta đã đề ra bao nhiêu Cương lĩnh chính trị?",
            "options": [
                "Ba Cương lĩnh vào năm 1930, 1951.",
                "Ba Cương lĩnh vào năm 1930, 1945, 1951.",
                "Hai cương lĩnh vào năm 1930, 1945.",
                "Hai cương lĩnh vào năm 1930."
            ],
            "answer": 0,
            "explanation": "Ba Cương lĩnh vào năm 1930, 1951.",
            "keywords": "Q: Số Cương lĩnh chính trị giai đoạn 1930–1951 | A: Ba Cương lĩnh vào năm 1930, 1951"
        },
        {
            "id": 199,
            "text": "Chọn đáp án KHÔNG đúng. Để khắc phục hạn chế, sai lầm trong đường lối xây dựng CNXH, Đảng ra:",
            "options": [
                "Quyết định số 25-CP (01/1981) về quyền chủ động sản xuất, kinh doanh.",
                "Quyết định số 24-CP (10/1979) về tận dụng đất nông nghiệp khai hoang.",
                "Chỉ thị số 100-CT/TW (01/1981) về khoán sản phẩm đến người lao động.",
                "Quyết định số 26-CP (01/1981) về trả lương theo sản phẩm, lương khoán."
            ],
            "answer": 1,
            "explanation": "Quyết định số 24-CP (10/1979) về tận dụng đất nông nghiệp khai hoang.",
            "keywords": "Q: Văn bản khắc phục sai lầm xây dựng CNXH (KHÔNG đúng) | A: Quyết định số 24-CP (10/1979) · tận dụng đất nông nghiệp khai hoang"
        },
        {
            "id": 200,
            "text": "Hội nghị Trung ương 5 (Khoá II – 11/1953) thông qua:",
            "options": [
                "Chính sách nông dân, nông thôn.",
                "Chỉ thị giảm tô, giảm tức.",
                "Cương lĩnh ruộng đất.",
                "Chính sách cải cách ruộng đất."
            ],
            "answer": 2,
            "explanation": "Cương lĩnh ruộng đất.",
            "keywords": "Q: Hội nghị TW 5 (Khóa II – 11/1953) thông qua | A: Cương lĩnh ruộng đất"
        },
        {
            "id": 201,
            "text": "Giữa 1953, nhằm tìm lối thoát trong danh dự, Pháp lập kế hoạch quân sự mới mang tên là gì?",
            "options": [
                "Quả đấm thép.",
                "Kế hoạch Nava.",
                "Kế hoạch Rơve.",
                "Pháo đài thép."
            ],
            "answer": 1,
            "explanation": "Kế hoạch Nava.",
            "keywords": "Q: Giữa 1953 - kế hoạch quân sự mới của Pháp | A: Kế hoạch Nava"
        },
        {
            "id": 202,
            "text": "Chọn đáp án đúng nhất. Trong nội dung và định hướng CNH, HĐH gắn với phát triển kinh tế tri thức, Đại hôi X đã chỉ rõ:",
            "options": [
                "Phải coi kinh tế tri thức là yếu tố quan trọng của nền kinh tế và CNH, HĐH.",
                "Phải coi kinh tế tri thức là yếu tố cơ bản của nền kinh tế và CNH, HĐH.",
                "Phải coi kinh tế tri thức là yếu tố trung tâm của nền kinh tế và CNH, HĐH.",
                "Phải coi kinh tế tri thức là yếu tố hàng đầu của nền kinh tế và CNH, HĐH."
            ],
            "answer": 1,
            "explanation": "Phải coi kinh tế tri thức là yếu tố cơ bản của nền kinh tế và CNH, HĐH.",
            "keywords": "Q: Đại hội X - định hướng CNH, HĐH gắn kinh tế tri thức | A: Phải coi kinh tế tri thức là yếu tố cơ bản · của nền kinh tế và CNH, HĐH"
        },
        {
            "id": 203,
            "text": "Chọn đáp án đúng nhất. Thường trực HĐND có nhiệm vụ, quyền hạn:",
            "options": [
                "Phòng chống thiên tai, bảo vệ tài sản của nhà nước và của công dân, chống tham nhũng, buôn lậu, làm hàng giả và các tệ nạn xã hội khác.",
                "Bảo đảm an ninh, trật tự, an toàn xã hội, thực hiện nhiệm vụ xây dựng lực lượng vũ trang và xây dựng quốc phòng toàn dân.",
                "Tổ chức và chỉ đạo công tác thi hành án ở địa phương.",
                "Đôn đốc, kiểm tra UBND cùng các cơ quan nhà nước khác ở địa phương."
            ],
            "answer": 3,
            "explanation": "Đôn đốc, kiểm tra UBND cùng các cơ quan nhà nước khác ở địa phương.",
            "keywords": "Q: Nhiệm vụ, quyền hạn của Thường trực HĐND | A: Đôn đốc, kiểm tra UBND · cùng các cơ quan nhà nước khác ở địa phương"
        },
        {
            "id": 204,
            "text": "Chọn đáp án đúng nhất. Đại hội V của Đảng lần đầu tiên đưa ra chủ trương:",
            "options": [
                "Công nghiệp hoá trong chặng đường đầu tiên.",
                "Công nghiệp hoá nông nghiệp, nông thôn.",
                "Công nghiệp hoá, hiện đại hoá đất nước.",
                "Kinh tế thị trường định hướng xã hội chủ nghĩa."
            ],
            "answer": 0,
            "explanation": "Công nghiệp hoá trong chặng đường đầu tiên.",
            "keywords": "Q: Đại hội V - chủ trương lần đầu đưa ra | A: Công nghiệp hóa trong chặng đường đầu tiên"
        },
        {
            "id": 205,
            "text": "Theo luật ban hành văn bản quy phạm pháp luật năm 2008, Thủ tướng Chính phủ có thẩm quyền ban hành văn bản quy phạm pháp luật nào?",
            "options": [
                "Ban hành Quyết định.",
                "Ban hành Nghị quyết và Quyết định.",
                "Ban hành Nghị quyết và Qui định.",
                "Ban hành Quyết định, Chỉ thị và Thông tư."
            ],
            "answer": 0,
            "explanation": "Ban hành Quyết định.",
            "keywords": "Q: Luật 2008 - văn bản QPPL của Thủ tướng Chính phủ | A: Ban hành Quyết định"
        },
        {
            "id": 206,
            "text": "Tên của lực lượng vũ trang được thành lập ở Nghệ Tĩnh trong cao trào cách mạng 1930 – 1931 là gì?",
            "options": [
                "Du kích sông La.",
                "Tự vệ đỏ.",
                "Cứu quốc quân.",
                "Tự vệ chiến đấu."
            ],
            "answer": 1,
            "explanation": "Tự vệ đỏ.",
            "keywords": "Q: Lực lượng vũ trang Nghệ Tĩnh (1930–1931) | A: Tự vệ đỏ"
        },
        {
            "id": 207,
            "text": "Khi nào phong trào công nhân Việt Nam hoàn toàn trở thành một phong trào tự giác?",
            "options": [
                "Năm 1925 (cuộc bãi công tại nhà máy Ba Son).",
                "Năm 1920 (Công hội đỏ ở Sài Gòn được thành lập).",
                "Năm 1929 (ba tổ chức cộng sản trong nước ra đời).",
                "Năm 1930 (Đảng Cộng sản Việt Nam thành lập)."
            ],
            "answer": 0,
            "explanation": "Năm 1925 (cuộc bãi công tại nhà máy Ba Son).",
            "keywords": "Q: Phong trào công nhân Việt Nam hoàn toàn tự giác | A: Năm 1925 (cuộc bãi công tại nhà máy Ba Son)"
        },
        {
            "id": 208,
            "text": "Quốc tế Cộng sản được thành lập vào thời gian nào?",
            "options": [
                "Tháng 11/1918.",
                "Tháng 03/1919.",
                "Tháng 02/1918.",
                "Tháng 10/1917."
            ],
            "answer": 1,
            "explanation": "Tháng 03/1919.",
            "keywords": "Q: Quốc tế Cộng sản - thời gian thành lập | A: Tháng 03/1919"
        },
        {
            "id": 209,
            "text": "Nguyễn ái Quốc viết Báo cáo gửi Quốc tế Cộng sản về việc thành lập Đảng Cộng sản Việt Nam vào thời gian nào?",
            "options": [
                "Ngày 24/02/1930.",
                "Ngày 18/02/1930.",
                "Ngày 08/02/1930.",
                "Ngày 28/02/1930."
            ],
            "answer": 1,
            "explanation": "Ngày 18/02/1930.",
            "keywords": "Q: Nguyễn Ái Quốc gửi Báo cáo thành lập Đảng (QTCS) - ngày | A: Ngày 18/02/1930"
        },
        {
            "id": 210,
            "text": "Hội nghị Phôngtenơblô diễn ra vào thời gian nào? Ở đâu?",
            "options": [
                "Từ ngày 06/07 đến 10/09/1946, tại Versey.",
                "Từ ngày 15/06 đến 25/09/1946, tại Paris.",
                "Từ ngày 12/08 đến 10/10/1946, tại Paris.",
                "Từ ngày 10/09 đến 30/10/1946, tại Versey."
            ],
            "answer": 0,
            "explanation": "Từ ngày 06/07 đến 10/09/1946, tại Versey.",
            "keywords": "Q: Hội nghị Phôngtenơblô - thời gian, địa điểm | A: Từ ngày 06/07 đến 10/09/1946 · tại Versey"
        },
        {
            "id": 211,
            "text": "Chọn đáp án đúng nhất. Đại hội VI của Đảng được đánh giá là:",
            "options": [
                "Đại hội khởi xướng đường lối đổi mới toàn diện.",
                "Đại hội mở ra thời đại mới cho cách mạng Việt Nam.",
                "Đại hội đánh dấu bước ngoặt thay đổi lớn cho kinh tế.",
                "Đại hội đánh dấu thời kì đổi mới tư duy."
            ],
            "answer": 0,
            "explanation": "Đại hội khởi xướng đường lối đổi mới toàn diện.",
            "keywords": "Q: Đại hội VI - đánh giá | A: Đại hội khởi xướng đường lối đổi mới toàn diện"
        },
        {
            "id": 212,
            "text": "Việt Nam Tuyên truyền giải phóng quân được thành lập thời gian nào?",
            "options": [
                "Ngày 22/12/1945.",
                "Ngày 22/12/1944.",
                "Ngày 10/05/1945.",
                "Ngày 22/12/1943."
            ],
            "answer": 1,
            "explanation": "Ngày 22/12/1944.",
            "keywords": "Q: Việt Nam Tuyên truyền giải phóng quân - thời gian thành lập | A: Ngày 22/12/1944"
        },
        {
            "id": 213,
            "text": "Ý nghĩa, vai trò sự ra đời của tổ chức Quốc tế Cộng sản đối với thế giới là gì?",
            "options": [
                "Bộ tham mưu chiến đấu, tổ chức lãnh đạo phong trào cách mạng vô sản.",
                "Nơi tập hợp các thành viên cộng sản và truyền bá chủ nghĩa Mác – Lênin.",
                "Tổ chức viện trợ quân sự, vũ khí cho các phong trào cách mạng vô sản.",
                "Tổ chức đi đầu hướng dẫn xây dựng hệ thống CNXH đối trọng với CNTB."
            ],
            "answer": 0,
            "explanation": "Bộ tham mưu chiến đấu, tổ chức lãnh đạo phong trào cách mạng vô sản.",
            "keywords": "Q: Quốc tế Cộng sản - ý nghĩa, vai trò với thế giới | A: Bộ tham mưu chiến đấu · tổ chức lãnh đạo phong trào cách mạng vô sản"
        },
        {
            "id": 214,
            "text": "Chọn đáp án KHÔNG đúng. Phương châm đường lối kháng chiến chống Pháp là:",
            "options": [
                "Lâu dài, dựa vào sức mình là chính.",
                "Đánh thắng những nơi chắc thắng.",
                "Kháng chiến toàn diện.",
                "Kháng chiến toàn dân."
            ],
            "answer": 1,
            "explanation": "Đánh thắng những nơi chắc thắng.",
            "keywords": "Q: Phương châm kháng chiến chống Pháp (KHÔNG đúng) | A: Đánh thắng những nơi chắc thắng"
        },
        {
            "id": 215,
            "text": "Chọn đáp án KHÔNG đúng. Phương pháp nghiên cứu khoa học Lịch sử Đảng:",
            "options": [
                "Phương pháp logic.",
                "Phương pháp lịch sử.",
                "Phương pháp tâm lý.",
                "Phương pháp so sánh."
            ],
            "answer": 2,
            "explanation": "Phương pháp tâm lý.",
            "keywords": "Q: Phương pháp nghiên cứu khoa học Lịch sử Đảng (KHÔNG đúng) | A: Phương pháp tâm lý"
        },
        {
            "id": 216,
            "text": "Đảng ta đã phát động phong trào gì để ủng hộ nhân lực cho Nam Bộ kháng chiến?",
            "options": [
                "Thành đồng Tổ quốc.",
                "Nam tiến.",
                "Miền Nam ruột thịt.",
                "Miền Nam máu thịt."
            ],
            "answer": 1,
            "explanation": "Nam tiến.",
            "keywords": "Q: Phong trào ủng hộ nhân lực Nam Bộ kháng chiến | A: Nam tiến"
        },
        {
            "id": 217,
            "text": "Đại hội đảng nào lần đầu tiên khẳng định mô hình kinh tế tổng quát của việt nam là “kinh tế thị trường định hướng XHCN”?",
            "options": [
                "Đại hội IX ( 2001).",
                "Đại hội VI (1986).",
                "Đại hội VII (1991).",
                "Đại hội VI (2011)."
            ],
            "answer": 0,
            "explanation": "Đại hội IX ( 2001).",
            "keywords": "Q: Đại hội lần đầu khẳng định “kinh tế thị trường định hướng XHCN” | A: Đại hội IX (2001)"
        },
        {
            "id": 218,
            "text": "Sự phát triển mạnh mẽ các cuộc đấu tranh năm 1929 tất yếu hình thành bao nhiêu tổ chức cộng sản trong nước?",
            "options": [
                "Ba: Đông Dương Cộng sản Đảng, Việt Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn.",
                "Ba: Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Tân Việt Cách mạng Đảng.",
                "Ba: Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn.",
                "Ba: Đông Dương Cộng sản Đảng, Việt Nam Cộng sản Đảng, Tân Việt Cách mạng Đảng."
            ],
            "answer": 2,
            "explanation": "Ba: Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn.",
            "keywords": "Q: Năm 1929 - các tổ chức cộng sản hình thành | A: Ba: Đông Dương Cộng sản Đảng · An Nam Cộng sản Đảng · Đông Dương Cộng sản Liên đoàn"
        },
        {
            "id": 219,
            "text": "Bộ môn khoa học Lịch sử Đảng Cộng sản Việt Nam được chỉ đạo biên soạn giáo trình từ thời gian nào?",
            "options": [
                "Ngày 27/07/1991.",
                "Ngày 10/07/1986.",
                "Ngày 20/07/1990.",
                "Ngày 13/07/1992."
            ],
            "answer": 3,
            "explanation": "Ngày 13/07/1992.",
            "keywords": "Q: Chỉ đạo biên soạn giáo trình Lịch sử Đảng - thời gian | A: Ngày 13/07/1992"
        },
        {
            "id": 220,
            "text": "Tổ chức cộng sản Đảng đầu tiên ở Việt Nam do ai làm bí thư?",
            "options": [
                "Bí thư Ngô Gia Tự.",
                "Bí thư Trần Văn Cung.",
                "Bí thư Trịnh Đình Cửu.",
                "Bí thư Nguyễn Đức Cảnh."
            ],
            "answer": 1,
            "explanation": "Bí thư Trần Văn Cung.",
            "keywords": "Q: Tổ chức cộng sản đầu tiên - Bí thư | A: Bí thư Trần Văn Cung"
        },
        {
            "id": 221,
            "text": "Bài học kinh nghiệm đầu tiên được Đại hội VI rút ra là gì?",
            "options": [
                "Quán triệt tư tưởng Đảng lấy dân làm gốc.",
                "Tôn trọng và hành động theo quy luật khách quan.",
                "Kết hợp sức mạnh dân tộc với sức mạnh thời đại.",
                "Chăm lo công tác xây dựng Đảng, xứng tầm lãnh đạo."
            ],
            "answer": 0,
            "explanation": "Quán triệt tư tưởng Đảng lấy dân làm gốc.",
            "keywords": "Q: Đại hội VI - bài học kinh nghiệm đầu tiên | A: Quán triệt tư tưởng Đảng lấy dân làm gốc"
        },
        {
            "id": 222,
            "text": "Bộ Chính trị ra chỉ thị số 228-CT/TW về việc lãnh đạo tổng tuyển cử trong cả nước vào thời gian nào?",
            "options": [
                "Ngày 02/01/1976.",
                "Ngày 15/11/1975.",
                "Ngày 21/11/1975.",
                "Ngày 03/01/1976."
            ],
            "answer": 3,
            "explanation": "Ngày 03/01/1976.",
            "keywords": "Q: Chỉ thị 228-CT/TW lãnh đạo tổng tuyển cử - thời gian | A: Ngày 03/01/1976"
        },
        {
            "id": 223,
            "text": "Nghiên cứu, học tập lịch sử Đảng để nêu cao hiểu biết về công tác xây dựng Đảng trong các thời kỳ lịch sử về lĩnh vực:",
            "options": [
                "Chính trị, quân sự, văn hoá và xã hội.",
                "Chính trị, tư tưởng, tổ chức và đạo đức.",
                "Chính trị, văn hoá, xã hội và đạo đức.",
                "Chính trị, xã hội, kinh tế và văn hoá."
            ],
            "answer": 1,
            "explanation": "Chính trị, tư tưởng, tổ chức và đạo đức.",
            "keywords": "Q: Học tập Lịch sử Đảng - lĩnh vực xây dựng Đảng | A: Chính trị, tư tưởng, tổ chức và đạo đức"
        },
        {
            "id": 224,
            "text": "Chiến thắng giải phóng Thành cổ Quảng Trị diễn ra trong bao nhiêu ngày đêm?",
            "options": [
                "81 ngày đêm, từ ngày 28/06 đến 16/09/1972.",
                "68 ngày đêm, từ ngày 30/03 đến 05/05/1972.",
                "12 ngày đêm, từ ngày 18/12 đến 30/12/1972.",
                "123 ngày đêm, từ ngày 01/10/1972 đến 31/01/1973."
            ],
            "answer": 0,
            "explanation": "81 ngày đêm, từ ngày 28/06 đến 16/09/1972.",
            "keywords": "Q: Giải phóng Thành cổ Quảng Trị - số ngày đêm | A: 81 ngày đêm · từ ngày 28/06 đến 16/09/1972"
        },
        {
            "id": 225,
            "text": "Đại đoàn quân tiên phong của lực lượng vũ trang nhân dân Việt Nam là:",
            "options": [
                "Đại đoàn 320.",
                "Đại đoàn 308.",
                "Đại đoàn 316.",
                "Đại đoàn 304."
            ],
            "answer": 1,
            "explanation": "Đại đoàn 308.",
            "keywords": "Q: Đại đoàn quân tiên phong của lực lượng vũ trang | A: Đại đoàn 308"
        },
        {
            "id": 226,
            "text": "Ba vùng tự do là hậu phương chủ yếu trong kháng chiến chống Pháp là:",
            "options": [
                "Việt Bắc, Thanh - Nghệ - Tĩnh, Liên khu V.",
                "Liên khu V, Nam Bộ, Thừa Thiên Huế.",
                "Việt Bắc, Hà Nội, Thanh - Nghệ - Tĩnh.",
                "Liên khu III, Liên khu IV, Liên khu V."
            ],
            "answer": 0,
            "explanation": "Việt Bắc, Thanh - Nghệ - Tĩnh, Liên khu V.",
            "keywords": "Q: Ba vùng tự do hậu phương chống Pháp | A: Việt Bắc, Thanh - Nghệ - Tĩnh, Liên khu V"
        },
        {
            "id": 227,
            "text": "Một trong những hình thức hoạt động nào là hình thức hoạt động của Chính phủ?",
            "options": [
                "Lãnh đạo công tác của các Bộ, các cơ quan ngang Bộ, cơ quan thuộc chính Phủ, UBND các cấp.",
                "Trình dự án luật, pháp lệnh và các dự án khác trước Quốc hội và Ủy ban thường vụ Quốc hội.",
                "Phiên họp Chính phủ.",
                "Giáo dục pháp luật trong nhân dân."
            ],
            "answer": 2,
            "explanation": "Phiên họp Chính phủ.",
            "keywords": "Q: Hình thức hoạt động của Chính phủ | A: Phiên họp Chính phủ"
        },
        {
            "id": 228,
            "text": "Chọn đáp án KHÔNG đúng. Tổng kết 10 năm (1975 – 1986), Đảng khẳng định thành tựu nổi bật:",
            "options": [
                "Giành thắng lợi to lớn trong bảo vệ Tổ quốc, nghĩa vụ quốc tế.",
                "Thắng lợi chủ trương thống nhất nhà nước về mặt nhà nước.",
                "Đạt được những thành tựu quan trọng trong xây dựng CNXH.",
                "Hoàn thành các mục tiêu kinh tế, xã hội đề ra trong Đại hội V."
            ],
            "answer": 3,
            "explanation": "Hoàn thành các mục tiêu kinh tế, xã hội đề ra trong Đại hội V.",
            "keywords": "Q: Thành tựu 10 năm (1975–1986) - KHÔNG đúng | A: Hoàn thành các mục tiêu kinh tế, xã hội · đề ra trong Đại hội V"
        },
        {
            "id": 229,
            "text": "Chiến thắng Điện Biên Phủ lịch sử diễn ra trong bao nhiêu ngày đêm?",
            "options": [
                "55 ngày đêm.",
                "56 ngày đêm.",
                "30 ngày đêm.",
                "75 ngày đêm."
            ],
            "answer": 1,
            "explanation": "56 ngày đêm.",
            "keywords": "Q: Chiến thắng Điện Biên Phủ - số ngày đêm | A: 56 ngày đêm"
        },
        {
            "id": 230,
            "text": "Tổ chức Cộng sản đoàn được Nguyễn ái Quốc lập ra vào thời gian nào?",
            "options": [
                "Tháng 02/1925.",
                "Tháng 11/1924.",
                "Tháng 12/1924.",
                "Tháng 01/1925."
            ],
            "answer": 0,
            "explanation": "Tháng 02/1925.",
            "keywords": "Q: Nguyễn Ái Quốc lập Cộng sản đoàn - thời gian | A: Tháng 02/1925"
        },
        {
            "id": 231,
            "text": "Chọn đáp án KHÔNG đúng. Khuyết điểm trong Đại hội V là:",
            "options": [
                "Chưa thấy được việc cần thiết phải sử dụng kinh tế thị trường.",
                "Chưa xác định những quan điểm kết hợp kế hoạch với thị trường.",
                "Chưa thấy được việc cần thiết phải duy trì kinh tế nhiều thành phần.",
                "Chưa xác định quan điểm kết hợp quản lý lưu thông, phân phối."
            ],
            "answer": 0,
            "explanation": "Chưa thấy được việc cần thiết phải sử dụng kinh tế thị trường.",
            "keywords": "Q: Khuyết điểm Đại hội V - KHÔNG đúng | A: Chưa thấy được việc cần thiết · phải sử dụng kinh tế thị trường"
        },
        {
            "id": 232,
            "text": "Uỷ ban khởi nghĩa toàn quốc được thành lập vào thời gian nào?",
            "options": [
                "Ngày 13/08/1945.",
                "Ngày 12/08/1945.",
                "Ngày 14/08/1945.",
                "Ngày 15/08/1945."
            ],
            "answer": 0,
            "explanation": "Ngày 13/08/1945.",
            "keywords": "Q: Uỷ ban khởi nghĩa toàn quốc - thời gian | A: Ngày 13/08/1945"
        },
        {
            "id": 233,
            "text": "Chuyển biến quan trọng ở các nước tư bản Âu-Mỹ ảnh hưởng đến cách mạng Việt Nam là gì?",
            "options": [
                "Chủ nghĩa tư bản phương Tây chuyển nhanh sang giai đoạn xâm chiếm thuộc địa.",
                "Chủ nghĩa tư bản phương Tây chuyển nhanh sang giai đoạn xuất khẩu tư bản.",
                "Chủ nghĩa tư bản phương Tây chuyển từ tự do cạnh tranh sang độc quyền.",
                "Chủ nghĩa tư bản tăng cường khai thác thuộc địa, nhanh chóng chạy đua vũ trang."
            ],
            "answer": 2,
            "explanation": "Chủ nghĩa tư bản phương Tây chuyển từ tự do cạnh tranh sang độc quyền.",
            "keywords": "Q: Chuyển biến ở các nước tư bản Âu-Mỹ | A: Chủ nghĩa tư bản phương Tây · chuyển từ tự do cạnh tranh sang độc quyền"
        },
        {
            "id": 234,
            "text": "Tổ chức cộng sản Đảng đầu tiên ở Việt Nam được thành lập ở đâu?",
            "options": [
                "Khâm Thiên, Hà Nội.",
                "Khánh Hội, Tp.Hồ Chí Minh.",
                "Khánh Hội, Sài Gòn.",
                "Đức Thọ, Hà Tĩnh."
            ],
            "answer": 0,
            "explanation": "Khâm Thiên, Hà Nội.",
            "keywords": "Q: Tổ chức cộng sản Đảng đầu tiên - địa điểm | A: Khâm Thiên, Hà Nội"
        },
        {
            "id": 235,
            "text": "Quân ta tiếp quản Thủ đô Hà Nội vào thời gian nào?",
            "options": [
                "Ngày 16/05/1955.",
                "Ngày 01/10/1954.",
                "Ngày 10/10/1954.",
                "Ngày 10/10/1955."
            ],
            "answer": 2,
            "explanation": "Ngày 10/10/1954.",
            "keywords": "Q: Thời gian tiếp quản Thủ đô Hà Nội | A: Ngày 10/10/1954"
        },
        {
            "id": 236,
            "text": "Chọn đáp án đúng nhất. Bước đột phá thứ ba về đổi mới kinh tế được đưa ra trong:",
            "options": [
                "Hội nghị Trung ương 9 (Khoá V – 12/1985).",
                "Hội nghị Trung ương 8 (Khoá V – 06/1985).",
                "Hội nghị Bộ chính trị khoá V (08/1986).",
                "Hội nghị Bộ chính trị khoá IV (08/1985)."
            ],
            "answer": 2,
            "explanation": "Hội nghị Bộ chính trị khoá V (08/1986).",
            "keywords": "Q: Bước đột phá thứ ba đổi mới kinh tế - hội nghị | A: Hội nghị Bộ chính trị khoá V (08/1986)"
        },
        {
            "id": 237,
            "text": "Đại hội XI (2011) của Đảng đã thông qua văn kiện nào?",
            "options": [
                "Chiến lược phát triển kinh tế, xã hội giai đoạn 2011 đến 2021.",
                "Chiến lược phát triển kinh tế, xã hội giai đoạn 2021 đến 2030.",
                "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH.",
                "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH bổ sung."
            ],
            "answer": 3,
            "explanation": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH bổ sung.",
            "keywords": "Q: Đại hội XI (2011) - văn kiện thông qua | A: Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH · bổ sung"
        },
        {
            "id": 238,
            "text": "Luận cương về vấn đề dân tộc và thuộc địa được thông qua Đại hội nào? Thời gian nào?",
            "options": [
                "Đại hội II – Quốc tế Cộng sản, năm 1920.",
                "Đại hội Đảng Xã hội Pháp, năm 1920.",
                "Đại hội Đảng Cộng sản Pháp, năm 1920.",
                "Đại hội III – Quốc tế Cộng sản, năm 1923."
            ],
            "answer": 0,
            "explanation": "Đại hội II – Quốc tế Cộng sản, năm 1920.",
            "keywords": "Q: Luận cương dân tộc và thuộc địa - Đại hội, năm | A: Đại hội II – Quốc tế Cộng sản · năm 1920"
        },
        {
            "id": 239,
            "text": "Chọn đáp án KHÔNG đúng. Chỉ thị “Kháng chiến kiến quốc” xác định biện pháp giải quyết khó khăn trước mắt:",
            "options": [
                "Nhân nhượng với Pháp.",
                "Nhanh chóng bầu cử Quốc hội.",
                "Thêm bạn bớt thù.",
                "Hoa -Việt thân thiện."
            ],
            "answer": 0,
            "explanation": "Nhân nhượng với Pháp.",
            "keywords": "Q: Chỉ thị “Kháng chiến kiến quốc” - biện pháp KHÔNG đúng | A: Nhân nhượng với Pháp"
        },
        {
            "id": 240,
            "text": "Đường lối cách mạng xã hội chủ nghĩa ở miền Bắc được thông qua tại:",
            "options": [
                "Hội nghị lần thứ mười (Khoá II).",
                "Hội nghị lần thứ nhất (Khoá III).",
                "Hội nghị lần thứ bảy (Khoá II).",
                "Đại hội đại biểu toàn quốc lần thứ III."
            ],
            "answer": 3,
            "explanation": "Đại hội đại biểu toàn quốc lần thứ III.",
            "keywords": "Q: Đường lối cách mạng XHCN ở miền Bắc - thông qua | A: Đại hội đại biểu toàn quốc lần thứ III"
        },
        {
            "id": 241,
            "text": "Đại hội đại biểu toàn quốc lần thứ III của Đảng diễn ra trong thời gian nào?",
            "options": [
                "Tháng 10/1960, tại Hà Nội.",
                "Tháng 06/1960, tại Cao Bằng.",
                "Tháng 09/1960, tại Hà Nội.",
                "Tháng 11/1960, tại Hà Tây."
            ],
            "answer": 2,
            "explanation": "Tháng 09/1960, tại Hà Nội.",
            "keywords": "Q: Đại hội III của Đảng - thời gian | A: Tháng 09/1960, tại Hà Nội"
        },
        {
            "id": 242,
            "text": "Mục tiêu đẩy mạnh hoạt động kinh tế đối ngoại là:",
            "options": [
                "Nâng cao vị thế của nước ta trên trường quốc tế.",
                "Đưa nước ta hội nhập với thế giới.",
                "Xây dụng và bảo vệ Tổ quốc.",
                "Thu hút vốn nước ngoài, chuyển giao khoa học và công nghệ tiên tiến."
            ],
            "answer": 3,
            "explanation": "Thu hút vốn nước ngoài, chuyển giao khoa học và công nghệ tiên tiến.",
            "keywords": "Q: Mục tiêu đẩy mạnh kinh tế đối ngoại | A: Thu hút vốn nước ngoài · chuyển giao khoa học và công nghệ tiên tiến"
        },
        {
            "id": 243,
            "text": "Chọn đáp án đúng nhất:",
            "options": [
                "Đảng Cộng sản Việt Nam do Chủ tịch Hồ Chí Minh thành lập ra.",
                "Đảng Cộng sản Việt Nam do Chủ tịch Hồ Chí Minh sáng lập ra.",
                "Đảng Cộng sản Việt Nam do Chủ tịch Hồ Chí Minh sáng tạo ra.",
                "Đảng Cộng sản Việt Nam do một mình Hồ Chí Minh sáng lập ra."
            ],
            "answer": 1,
            "explanation": "Đảng Cộng sản Việt Nam do Chủ tịch Hồ Chí Minh sáng lập ra.",
            "keywords": "Q: ĐCSVN - vai trò Chủ tịch Hồ Chí Minh | A: Đảng Cộng sản Việt Nam · do Chủ tịch Hồ Chí Minh sáng lập ra"
        },
        {
            "id": 244,
            "text": "Tổ chức cộng sản Đảng nào ra đời đầu tiên ở Việt Nam?",
            "options": [
                "Hội Việt Nam Cách mạng Thanh niên.",
                "Việt Nam Cộng sản Đảng.",
                "An Nam cộng sản Đảng.",
                "Đông Dương cộng sản Đảng."
            ],
            "answer": 3,
            "explanation": "Đông Dương cộng sản Đảng.",
            "keywords": "Q: Tổ chức cộng sản Đảng ra đời đầu tiên | A: Đông Dương cộng sản Đảng"
        },
        {
            "id": 245,
            "text": "Mục tiêu của việc mở rộng đối ngoại và hội nhập kinh tế quốc tế trong thời kì đổi mới là:",
            "options": [
                "Kết hợp nội lực với các nguồn lực bên ngoài tạo thành nguồn lực tổng hợp để đẩy mạnh công nghiệp hóa, hiện đại hóa.",
                "Làm giảm nguồn lực đáp ứng yêu cầu phát triển của đất nước.",
                "Phát huy vai trò làm chủ tập thể của nhân dân lao động.",
                "Đầu tư nước ngoài chiếm tỉ trọng 90% trong nền kinh tế quốc dân."
            ],
            "answer": 0,
            "explanation": "Kết hợp nội lực với các nguồn lực bên ngoài tạo thành nguồn lực tổng hợp để đẩy mạnh công nghiệp hóa, hiện đại hóa.",
            "keywords": "Q: Mục tiêu đối ngoại và hội nhập kinh tế quốc tế | A: Kết hợp nội lực với các nguồn lực bên ngoài · tạo thành nguồn lực tổng hợp · đẩy mạnh công nghiệp hóa, hiện đại hóa"
        },
        {
            "id": 246,
            "text": "Chọn đáp án đúng nhất, Đảng Cộng sản Việt Nam là:",
            "options": [
                "Đội tiền tuyến của giai cấp công nhân, nông dân, nhân dân lao động Việt Nam.",
                "Đội tiên phong của giai cấp công nhân, nông dân, nhân dân lao động Việt Nam.",
                "Đại biểu trung thành cho lợi ích của giai cấp công nhân, nhân dân, dân tộc Việt Nam.",
                "Đội tiên phong và đại biểu trung thành cho lợi ích của giai cấp công nhân Việt Nam."
            ],
            "answer": 3,
            "explanation": "Đội tiên phong và đại biểu trung thành cho lợi ích của giai cấp công nhân Việt Nam.",
            "keywords": "Q: Bản chất của Đảng Cộng sản Việt Nam | A: Đội tiên phong và đại biểu trung thành · cho lợi ích của giai cấp công nhân Việt Nam"
        },
        {
            "id": 247,
            "text": "Phong trào “Vô sản hoá” do Hội Việt Nam Cách mạng Thanh niên (Bắc kỳ) phát động từ thời gian nào?",
            "options": [
                "Ngày 29/09/1929.",
                "Ngày 26/06/1926.",
                "Ngày 28/09/1927.",
                "Ngày 29/09/1928."
            ],
            "answer": 3,
            "explanation": "Ngày 29/09/1928.",
            "keywords": "Q: Phong trào “Vô sản hoá” - thời gian phát động | A: Ngày 29/09/1928"
        },
        {
            "id": 248,
            "text": "Nhiệm vụ bức thiết nhất Đảng đặt ra để đưa đất nước bước vào kỷ nguyên mới là gì?",
            "options": [
                "Lãnh đạo thống nhất nhà nước về mặt nhà nước.",
                "Tổng tuyển cử thống nhất đất nước trong cả nước.",
                "Triển khai mô hình quá độ lên CNXH trong cả nước.",
                "Khắc phục những hậu quả nặng nề của chiến tranh."
            ],
            "answer": 0,
            "explanation": "Lãnh đạo thống nhất nhà nước về mặt nhà nước.",
            "keywords": "Q: Nhiệm vụ bức thiết nhất - kỷ nguyên mới | A: Lãnh đạo thống nhất nhà nước về mặt nhà nước"
        },
        {
            "id": 249,
            "text": "Tổng Bí thư Trần Phú hy sinh thời gian nào? Ở đâu?",
            "options": [
                "Ngày 18/04/1931, tại Chợ Tân Định (Sài Gòn).",
                "Ngày 28/05/1931, tại Chợ An Đông (Sài Gòn).",
                "Ngày 11/04/1931, tại Chợ Bến Thành (Sài Gòn).",
                "Ngày 06/09/1931, tại Chợ quán (Sài Gòn)."
            ],
            "answer": 3,
            "explanation": "Ngày 06/09/1931, tại Chợ quán (Sài Gòn).",
            "keywords": "Q: Trần Phú hy sinh - thời gian, địa điểm | A: Ngày 06/09/1931 · tại Chợ quán (Sài Gòn)"
        },
        {
            "id": 250,
            "text": "Chi bộ Cộng sản đầu tiên ở Việt Nam được thành lập vào thời gian nào?",
            "options": [
                "Tháng 03/1930.",
                "Tháng 06/1929.",
                "Tháng 05/1929.",
                "Tháng 04/1929."
            ],
            "answer": 0,
            "explanation": "Tháng 03/1930.",
            "keywords": "Q: Chi bộ Cộng sản đầu tiên - thời gian | A: Tháng 03/1930"
        },
        {
            "id": 251,
            "text": "Hội nghị Trung ương 4 (Khoá VIII – 12/1997) bầu ai làm Tổng Bí thư?",
            "options": [
                "Nguyễn Văn Linh.",
                "Trường Chinh.",
                "Đỗ Mười.",
                "Lê Khả Phiêu."
            ],
            "answer": 3,
            "explanation": "Lê Khả Phiêu.",
            "keywords": "Q: Hội nghị TW 4 (Khoá VIII – 12/1997) - Tổng Bí thư | A: Lê Khả Phiêu"
        },
        {
            "id": 252,
            "text": "Đảng ta thực hiện đẩy mạnh công nghiệp hoá, hiện đại hoá trong kỳ Đại hội Đảng:",
            "options": [
                "Đại hội đại biểu toàn quốc lần thứ IX (2001).",
                "Đại hội đại biểu toàn quốc lần thứ VI (1986).",
                "Đại hội đại biểu toàn quốc lần thứ VII (1991).",
                "Đại hội đại biểu toàn quốc lần thứ VIII (1996)."
            ],
            "answer": 3,
            "explanation": "Đại hội đại biểu toàn quốc lần thứ VIII (1996).",
            "keywords": "Q: Đại hội đẩy mạnh công nghiệp hoá, hiện đại hoá | A: Đại hội đại biểu toàn quốc lần thứ VIII (1996)"
        },
        {
            "id": 253,
            "text": "Chọn đáp án KHÔNG đúng. Sự phân hoá xã hội Việt Nam sau chiến tranh thế giới thứ nhất:",
            "options": [
                "Giai cấp tư sản Việt Nam xuất hiện muộn.",
                "Giai cấp nông dân chiếm hơn 90% dân số.",
                "Tiểu tư sản thành thị phát triển nhanh chóng.",
                "Địa chủ phong kiến làm tay sai cho Pháp."
            ],
            "answer": 3,
            "explanation": "Địa chủ phong kiến làm tay sai cho Pháp.",
            "keywords": "Q: Phân hoá xã hội VN sau Chiến tranh thế giới I - KHÔNG đúng | A: Địa chủ phong kiến làm tay sai cho Pháp"
        },
        {
            "id": 254,
            "text": "Chính quyền Xô viết ở một số vùng nông thôn Nghệ Tĩnh được thành lập trong thời gian nào?",
            "options": [
                "Cuối năm 1930.",
                "Đầu năm 1930.",
                "Giữa năm 1930.",
                "Đầu năm 1931."
            ],
            "answer": 0,
            "explanation": "Cuối năm 1930.",
            "keywords": "Q: Chính quyền Xô viết Nghệ Tĩnh - thời gian | A: Cuối năm 1930"
        },
        {
            "id": 255,
            "text": "Lịch sử Đảng Cộng sản Việt Nam có chức năng khoa học là gì?",
            "options": [
                "Bốn: Nhận thức; giáo dục; tuyên truyền; phê phán.",
                "Bốn: Nhận thức; giáo dục; dự báo; phê phán.",
                "Bốn: Nhận thức; dự báo; giáo dục; tuyên truyền.",
                "Bốn: Học tập; tuyên truyền; giáo dục; nhận thức."
            ],
            "answer": 1,
            "explanation": "Bốn: Nhận thức; giáo dục; dự báo; phê phán.",
            "keywords": "Q: Chức năng khoa học của Lịch sử Đảng | A: Bốn: Nhận thức; giáo dục; dự báo; phê phán"
        },
        {
            "id": 256,
            "text": "Cuộc tổng tiến công và nổi dậy giải phóng Sài Gòn trước tháng 05/1975 được đề ra trong:",
            "options": [
                "Hội nghị Trung ương 21 (Khoá III – 07/1973).",
                "Hội nghị Bộ Chính trị (18/03/1975).",
                "Hội nghị Bộ Chính trị (từ 30/09 đến 08/10/1974).",
                "Hội nghị Bộ Chính trị (từ 08/12/1974 đến 07/01/1975)."
            ],
            "answer": 3,
            "explanation": "Hội nghị Bộ Chính trị (từ 08/12/1974 đến 07/01/1975).",
            "keywords": "Q: Đề ra giải phóng Sài Gòn trước tháng 05/1975 | A: Hội nghị Bộ Chính trị (từ 08/12/1974 đến 07/01/1975)"
        },
        {
            "id": 257,
            "text": "Đại diện cho trào lưu dân chủ tiểu tư sản là:",
            "options": [
                "Việt Nam Quang phục hội.",
                "Đảng dân chủ lập hiến.",
                "Việt Nam Quốc dân đảng.",
                "Việt Nam Nghĩa đoàn."
            ],
            "answer": 2,
            "explanation": "Việt Nam Quốc dân đảng.",
            "keywords": "Q: Đại diện trào lưu dân chủ tiểu tư sản | A: Việt Nam Quốc dân đảng"
        },
        {
            "id": 258,
            "text": "Các yếu tố văn hóa truyền thống lâu đời và tốt đẹp của dân tộc, thiên về giá trị tinh thần gọi là:",
            "options": [
                "Văn minh.",
                "Văn hiến.",
                "Văn vật.",
                "Văn hóa văn vật."
            ],
            "answer": 1,
            "explanation": "Văn hiến.",
            "keywords": "Q: Văn hóa truyền thống, thiên về giá trị tinh thần | A: Văn hiến"
        },
        {
            "id": 259,
            "text": "Theo chỉ đạo của Quốc tế Cộng sản, Ban Chỉ huy ở ngoài của Đảng được thành lập vào thời gian nào? Ai đứng đầu?",
            "options": [
                "Cuối năm 1933, Hà Huy Tập.",
                "Đầu năm 1933, Phùng Chí Kiên.",
                "Đầu năm 1934, Lê Hồng Phong.",
                "Đầu năm 1935, Nguyễn Văn Cừ."
            ],
            "answer": 2,
            "explanation": "Đầu năm 1934, Lê Hồng Phong.",
            "keywords": "Q: Ban Chỉ huy ở ngoài - thời gian, người đứng đầu | A: Đầu năm 1934 · Lê Hồng Phong"
        },
        {
            "id": 260,
            "text": "Đảng Cộng sản Việt Nam khẳng định quy luật riêng của cách mạng Việt Nam là:",
            "options": [
                "Đi lên CNXH ở nước ta là đúng với quan điểm của chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh.",
                "Đi lên CNXH ở nước ta là phù hợp với thực tiễn của Việt Nam và xu thế phát triển của lịch sử.",
                "Tiến hành cách mạng dân tộc, dân chủ nhân dân sau đó tiến lên cách mạng xã hội chủ nghĩa.",
                "Độc lập dân tộc phải gắn liền với con đường đi lên xã hội chủ nghĩa là đúng với xu thế thời đại."
            ],
            "answer": 1,
            "explanation": "Đi lên CNXH ở nước ta là phù hợp với thực tiễn của Việt Nam và xu thế phát triển của lịch sử.",
            "keywords": "Q: Quy luật riêng của cách mạng Việt Nam | A: Đi lên CNXH ở nước ta · phù hợp với thực tiễn của Việt Nam · xu thế phát triển của lịch sử"
        },
        {
            "id": 261,
            "text": "Bước đột phá thứ hai trong Hội nghị Trung ương 8 (Khoá V – 06/1985) là gì?",
            "options": [
                "Xoá bỏ cơ chế tập trung, quan liêu, bao cấp.",
                "Xoá bỏ kinh tế thị trường tư bản ở miền Nam.",
                "Thực hành tiết kiệm, giải quyết việc làm cho dân.",
                "Điều tiết giá, lương, tiền theo cơ chế thị trường."
            ],
            "answer": 0,
            "explanation": "Xoá bỏ cơ chế tập trung, quan liêu, bao cấp.",
            "keywords": "Q: Bước đột phá thứ hai - Hội nghị TW 8 (06/1985) | A: Xoá bỏ cơ chế tập trung, quan liêu, bao cấp"
        },
        {
            "id": 262,
            "text": "Phương châm đối ngoại mà Đảng xác định trong giai đoạn 1996 - 2011 là gì?",
            "options": [
                "Mở rộng quan hệ quốc tế, hợp tác nhiều mặt với các nước, các trung tâm kinh tế, chính trị khu vực và quốc tế.",
                "Chủ động, tích cực hội nhập kinh tế quốc tế.",
                "Đa phương hoá, đa dạng hoá quan hệ đối ngoại, hội nhập kinh tế quốc tế.",
                "Chủ động hội nhập kinh tế quốc tế và khu vực theo tinh thần phát huy tối đa nội lực."
            ],
            "answer": 1,
            "explanation": "Chủ động, tích cực hội nhập kinh tế quốc tế.",
            "keywords": "Q: Phương châm đối ngoại giai đoạn 1996–2011 | A: Chủ động, tích cực hội nhập kinh tế quốc tế"
        },
        {
            "id": 263,
            "text": "Mặt trận Việt Minh ra Tuyên ngôn về sự ra đời của Mặt trận vào thời gian nào?",
            "options": [
                "Tháng 10/1941.",
                "Tháng 05/1941.",
                "Tháng 06/1941.",
                "Tháng 11/1941."
            ],
            "answer": 0,
            "explanation": "Tháng 10/1941.",
            "keywords": "Q: Mặt trận Việt Minh ra Tuyên ngôn - thời gian | A: Tháng 10/1941"
        },
        {
            "id": 264,
            "text": "Đại hội đại biểu lần thứ nhất của Đảng diễn ra thời gian nào? Ở đâu?",
            "options": [
                "Tháng 02/1934, Hồng Kông (Trung Quốc).",
                "Tháng 12/1930, Hương Cảng (Trung Quốc).",
                "Tháng 03/1935, Ma Cao (Trung Quốc).",
                "Tháng 05/1933, Quảng Châu (Trung Quốc)."
            ],
            "answer": 2,
            "explanation": "Tháng 03/1935, Ma Cao (Trung Quốc).",
            "keywords": "Q: Đại hội I của Đảng - thời gian, địa điểm | A: Tháng 03/1935 · Ma Cao (Trung Quốc)"
        },
        {
            "id": 265,
            "text": "Đại hội IV nhận thức mới về đặc trưng CNXH ở Việt Nam, là những đặc trưng nào?",
            "options": [
                "Nền kinh tế phát triển cao, khoa học kỹ thuật phát triển, giáo dục đào tạo chú trọng.",
                "Chế độ làm chủ tập thể, nền sản xuất lớn, nền văn hoá mới, con người mới XHCN.",
                "Chế độ do nhân dân lao động làm chủ, xây dựng CNXH là sự nghiệp của toàn dân.",
                "Chế độ chuyên chính vô sản, phát huy quyền làm chủ tập thể của nhân dân lao động."
            ],
            "answer": 1,
            "explanation": "Chế độ làm chủ tập thể, nền sản xuất lớn, nền văn hoá mới, con người mới XHCN.",
            "keywords": "Q: Đại hội IV - đặc trưng CNXH ở Việt Nam | A: Chế độ làm chủ tập thể · nền sản xuất lớn · nền văn hoá mới · con người mới XHCN"
        },
        {
            "id": 266,
            "text": "Nguyên nhân quyết định sự bùng nổ và phát triển của cao trào cách mạng Việt Nam 1930 – 1931 là:",
            "options": [
                "Sự lãnh đạo của Đảng Cộng sản Đông Dương.",
                "Chính sách khủng bố nặng nề của đế quốc Pháp.",
                "Chính sách tăng cường vơ vét bóc lột của đế quốc Pháp.",
                "Tác động của cuộc khủng hoảng kinh tế 1929 – 1933."
            ],
            "answer": 0,
            "explanation": "Sự lãnh đạo của Đảng Cộng sản Đông Dương.",
            "keywords": "Q: Nguyên nhân quyết định cao trào 1930–1931 | A: Sự lãnh đạo của Đảng Cộng sản Đông Dương"
        },
        {
            "id": 267,
            "text": "Cuộc kháng chiến chống xâm lược của nhân dân Nam bộ bắt đầu vào thời gian nào?",
            "options": [
                "Ngày 19/12/1946.",
                "Ngày 23/11/1945.",
                "Ngày 23/09/1945.",
                "Ngày 10/12/1946."
            ],
            "answer": 2,
            "explanation": "Ngày 23/09/1945.",
            "keywords": "Q: Kháng chiến của nhân dân Nam bộ - thời gian | A: Ngày 23/09/1945"
        },
        {
            "id": 268,
            "text": "Phương pháp cơ bản trong nghiên cứu, học tập của sinh viên đối với khoa học Lịch sử Đảng là gì?",
            "options": [
                "Phương pháp logic.",
                "Phương pháp làm việc nhóm.",
                "Phương pháp so sánh.",
                "Phương pháp lịch sử."
            ],
            "answer": 1,
            "explanation": "Phương pháp làm việc nhóm.",
            "keywords": "Q: Phương pháp học Lịch sử Đảng của sinh viên | A: Phương pháp làm việc nhóm"
        },
        {
            "id": 269,
            "text": "Chọn đáp án KHÔNG đúng. Đối tượng nghiên cứu của khoa học Lịch sử Đảng:",
            "options": [
                "Cương lĩnh, đường lối, chủ trương của Đảng.",
                "Sự kiện lịch sử gắn trực tiếp với sự lãnh đạo Đảng.",
                "Chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh.",
                "Quá trình chỉ đạo, tổ chức thực tiễn của Đảng."
            ],
            "answer": 2,
            "explanation": "Chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh.",
            "keywords": "Q: Đối tượng nghiên cứu Lịch sử Đảng - KHÔNG đúng | A: Chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh"
        },
        {
            "id": 270,
            "text": "Chọn đáp án KHÔNG đúng. Chức năng giáo dục của khoa học Lịch sử Đảng:",
            "options": [
                "Sức mạnh tinh thần.",
                "Ý thức, tự tôn dân tộc.",
                "Tinh thần yêu nước.",
                "Ý chí tự lực, tự cường."
            ],
            "answer": 0,
            "explanation": "Sức mạnh tinh thần.",
            "keywords": "Q: Chức năng giáo dục Lịch sử Đảng - KHÔNG đúng | A: Sức mạnh tinh thần"
        },
        {
            "id": 271,
            "text": "Thời gian ra bản Tuyên đạt nêu rõ việc thành lập Đông Dương Cộng sản liên đoàn?",
            "options": [
                "Tháng 10/1929.",
                "Tháng 09/1929.",
                "Tháng 11/1929.",
                "Tháng 12/1929."
            ],
            "answer": 1,
            "explanation": "Tháng 09/1929.",
            "keywords": "Q: Tuyên đạt Đông Dương Cộng sản liên đoàn - thời gian | A: Tháng 09/1929"
        },
        {
            "id": 272,
            "text": "Chọn đáp án đúng nhất. Đại hội đại biểu toàn quốc lần thứ II quyết định:",
            "options": [
                "Giai cấp công nhân của mỗi nước tự thành một Đảng lãnh đạo riêng.",
                "Thống nhất Đảng của giai cấp công nhân của 3 nước Việt, Lào, Campuchia.",
                "Đưa Đảng của giai cấp công nhân các nước ra hoạt động công khai.",
                "Thành lập mặt trận dân tộc chung thống nhất giữa 3 nước chống Pháp."
            ],
            "answer": 0,
            "explanation": "Giai cấp công nhân của mỗi nước tự thành một Đảng lãnh đạo riêng.",
            "keywords": "Q: Đại hội II - quyết định về tổ chức Đảng | A: Giai cấp công nhân của mỗi nước · tự thành một Đảng lãnh đạo riêng"
        },
        {
            "id": 273,
            "text": "Để tăng cường sự lãnh đạo, nâng cao sức chiến đấu thì quy luật phát triển của Đảng:",
            "options": [
                "Tự phê bình và phê bình.",
                "Công chính và nghiêm minh.",
                "Tự chỉnh đốn và tự đổi mới.",
                "Kỷ luật và nghiêm minh."
            ],
            "answer": 0,
            "explanation": "Tự phê bình và phê bình.",
            "keywords": "Q: Quy luật phát triển của Đảng | A: Tự phê bình và phê bình"
        },
        {
            "id": 274,
            "text": "Để làm thất bại âm mưu “diệt Cộng, cầm Hồ, phá Việt Minh, Đảng thực hiện sách lược gì với quân Tưởng?",
            "options": [
                "Hoà hoãn, nhân nhượng có nguyên tắc.",
                "Hoa - Việt thân thiện, hợp tác, phát triển.",
                "Dĩ hoà vi quý, biến xung đột lớn thành nhỏ.",
                "Biến xung đột nhỏ thành không có xung đột."
            ],
            "answer": 0,
            "explanation": "Hoà hoãn, nhân nhượng có nguyên tắc.",
            "keywords": "Q: Sách lược với quân Tưởng (“diệt Cộng, cầm Hồ”) | A: Hoà hoãn, nhân nhượng có nguyên tắc"
        },
        {
            "id": 275,
            "text": "Đại hội đại biểu toàn quốc lần thứ V của Đảng diễn ra trong thời gian nào?",
            "options": [
                "Từ ngày 14/12 đến 20/12/1982, tại Hà Nội.",
                "Từ ngày 27/03 đến 31/03/1981, tại Hà Nội.",
                "Từ ngày 14/12 đến 20/12/1976, tại Hà Nội.",
                "Từ ngày 27/03 đến 31/03/1982, tại Hà Nội."
            ],
            "answer": 3,
            "explanation": "Từ ngày 27/03 đến 31/03/1982, tại Hà Nội.",
            "keywords": "Q: Đại hội V của Đảng - thời gian | A: Từ ngày 27/03 đến 31/03/1982, tại Hà Nội"
        },
        {
            "id": 276,
            "text": "Đâu là cơ hội của Việt Nam khi tham gia hội nhập quốc tế?",
            "options": [
                "Mở rộng quan hệ đối ngoại nhưng không tham gia hợp tác quân sự.",
                "Phát triển mạnh về kinh tế, chính trị.",
                "Mở rộng quan hệ đối ngoại, hợp tác phát triển kinh tế, quân sự, văn hóa.",
                "Bảo vệ hòa bình, ổn định đất nước."
            ],
            "answer": 2,
            "explanation": "Mở rộng quan hệ đối ngoại, hợp tác phát triển kinh tế, quân sự, văn hóa.",
            "keywords": "Q: Cơ hội của Việt Nam khi hội nhập quốc tế | A: Mở rộng quan hệ đối ngoại · hợp tác phát triển kinh tế, quân sự, văn hóa"
        },
        {
            "id": 277,
            "text": "Sau chiến thắng Thu Đông 1947, chuyển biến lớn của tình hình thế giới ảnh hưởng đặc biệt đến cách mạng Việt Nam:",
            "options": [
                "Sự thắng lợi của phong trào giải phóng dân tộc trên thế giới.",
                "Sự thắng lợi và phát triển mạnh mẽ của Liên bang Xô viết.",
                "Đảng Cộng sản Trung Quốc giành được chính quyền.",
                "Đế quốc Mỹ thực hiện âm mưu khống chế các nước Tây Âu."
            ],
            "answer": 2,
            "explanation": "Đảng Cộng sản Trung Quốc giành được chính quyền.",
            "keywords": "Q: Chuyển biến thế giới sau Thu Đông 1947 | A: Đảng Cộng sản Trung Quốc giành được chính quyền"
        },
        {
            "id": 278,
            "text": "Sau khi ký bản Hiệp định Sơ bộ, Ban Thường vụ Trung ương Đảng đã ra:",
            "options": [
                "Chỉ thị Nhật – Pháp bắn nhau và hành động của chúng ta.",
                "Chỉ thị Tình hình và chủ trương.",
                "Chỉ thị Hoà để tiến.",
                "Chỉ thị Toàn quốc kháng chiến."
            ],
            "answer": 2,
            "explanation": "Chỉ thị Hoà để tiến.",
            "keywords": "Q: Chỉ thị của Đảng sau Hiệp định Sơ bộ | A: Chỉ thị Hoà để tiến"
        },
        {
            "id": 279,
            "text": "Trận “Điện Biên Phủ trên không” diễn ra trong bao nhiêu ngày đêm? Ở Đâu?",
            "options": [
                "12 ngày đêm, từ ngày 18 đến 30/12/1972, tại bệnh viện Bạch Mai.",
                "12 ngày đêm, từ ngày 15 đến 27/10/1970, tại Điện Biên Phủ.",
                "12 ngày đêm, từ ngày 18 đến 30/12/1972, tại Hà Nội.",
                "12 ngày đêm, từ ngày 17 đến 29/11/1971, tại Hải Phòng."
            ],
            "answer": 2,
            "explanation": "12 ngày đêm, từ ngày 18 đến 30/12/1972, tại Hà Nội.",
            "keywords": "Q: “Điện Biên Phủ trên không” - thời gian, địa điểm | A: 12 ngày đêm · từ ngày 18 đến 30/12/1972 · tại Hà Nội"
        },
        {
            "id": 280,
            "text": "Tổng thống Pháp ra sắc lệnh thành lập Liên bang Đông Dương thuộc Pháp vào thời gian nào?",
            "options": [
                "Ngày 17/10/1886.",
                "Ngày 16/10/1887.",
                "Ngày 16/10/1886.",
                "Ngày 17/10/1887."
            ],
            "answer": 3,
            "explanation": "Ngày 17/10/1887.",
            "keywords": "Q: Thành lập Liên bang Đông Dương - thời gian | A: Ngày 17/10/1887"
        },
        {
            "id": 281,
            "text": "Quốc hội đầu tiên của nước Việt Nam Dân chủ Cộng hoà được bầu ra khi nào?",
            "options": [
                "Ngày 05/01/1946.",
                "Ngày 01/01/1946.",
                "Ngày 02/02/1946.",
                "Ngày 06/01/1946."
            ],
            "answer": 3,
            "explanation": "Ngày 06/01/1946.",
            "keywords": "Q: Thời gian bầu Quốc hội đầu tiên | A: Ngày 06/01/1946"
        },
        {
            "id": 282,
            "text": "Cuối 1952, lực lượng vũ trang nhân dân Việt Nam đã hình thành bao nhiêu đại đoàn quân chủ lực?",
            "options": [
                "6 đại đoàn bộ binh và 1 đại đoàn tăng thiết giáp.",
                "5 đại đoàn bộ binh, 1 đại đoàn thuỷ binh, 1 đại đoàn pháo binh.",
                "5 đại đoàn bộ binh, 1 đại đoàn pháo binh, 1 đại đoàn công binh.",
                "6 đại đoàn bộ binh và 1 đại đoàn công binh - pháo binh."
            ],
            "answer": 3,
            "explanation": "6 đại đoàn bộ binh và 1 đại đoàn công binh - pháo binh.",
            "keywords": "Q: Cuối 1952 - số đại đoàn quân chủ lực | A: 6 đại đoàn bộ binh · 1 đại đoàn công binh - pháo binh"
        },
        {
            "id": 283,
            "text": "Mỹ phải chấp nhận cuộc đàm phán với Chính phủ nước Việt Nam Dân chủ Cộng hoà vào thời gian nào? Ở đâu?",
            "options": [
                "Tháng 01/1969, tại Paris.",
                "Tháng 05/1968, tại Paris.",
                "Tháng 08/1968, tại Versey.",
                "Tháng 01/1969, tại Geneve."
            ],
            "answer": 0,
            "explanation": "Tháng 01/1969, tại Paris.",
            "keywords": "Q: Mỹ chấp nhận đàm phán với VN - thời gian, địa điểm | A: Tháng 01/1969 · tại Paris"
        },
        {
            "id": 284,
            "text": "Quan điểm của nước ta trong chính sách đối ngoại là:",
            "options": [
                "Hợp tác, công bằng, dân chủ và văn minh.",
                "Hợp tác, dân chủ, văn minh và tiến bộ.",
                "Đoàn kết, hợp tác, công bằng và bình đẳng.",
                "Đoàn kết hữu nghị, hợp tác và bình đẳng."
            ],
            "answer": 3,
            "explanation": "Đoàn kết hữu nghị, hợp tác và bình đẳng.",
            "keywords": "Q: Quan điểm trong chính sách đối ngoại | A: Đoàn kết hữu nghị, hợp tác và bình đẳng"
        },
        {
            "id": 285,
            "text": "Nội dung nào sau đây nằm trong Cương lĩnh chính trị đầu tiên của Đảng?",
            "options": [
                "Chỉ có giải phóng giai cấp vô sản thì mới giải phóng hoàn toàn dân tộc.",
                "Tư sản dân quyền cách mạng là thời kỳ dự bị để làm xã hội cách mạng.",
                "Đánh đế quốc và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập.",
                "Đảng lãnh đạo có vững, thì cách mạng giải phóng dân tộc mới thành công."
            ],
            "answer": 2,
            "explanation": "Đánh đế quốc và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập.",
            "keywords": "Q: Nội dung Cương lĩnh chính trị đầu tiên | A: Đánh đế quốc và bọn phong kiến · làm cho nước Nam hoàn toàn độc lập"
        },
        {
            "id": 286,
            "text": "Đại hội đại biểu toàn quốc lần thứ V bầu ai làm Tổng Bí thư của Đảng?",
            "options": [
                "Tôn Đức Thắng.",
                "Lê Duẫn.",
                "Đỗ Mười.",
                "Trường Chinh."
            ],
            "answer": 1,
            "explanation": "Lê Duẫn.",
            "keywords": "Q: Đại hội V - Tổng Bí thư | A: Lê Duẫn"
        },
        {
            "id": 287,
            "text": "Cao trào kháng Nhật, cứu nước diễn ra vùng rừng núi, trung du Bắc kỳ với hình thức nào là chủ yếu?",
            "options": [
                "Vũ trang tuyên truyền.",
                "Chiến tranh du kích cục bộ.",
                "Khởi nghĩa từng phần.",
                "Đấu tranh báo chí."
            ],
            "answer": 1,
            "explanation": "Chiến tranh du kích cục bộ.",
            "keywords": "Q: Hình thức kháng Nhật ở rừng núi, trung du Bắc kỳ | A: Chiến tranh du kích cục bộ"
        },
        {
            "id": 288,
            "text": "“Chúng ta có quyền tự hào về bản chất tốt đẹp, truyền thống anh hùng và lịch sử vẻ vang của Đảng ta…”, được trích trong:",
            "options": [
                "Nghị quyết Trung ương 5 khoá XII (05/05/2017).",
                "Nghị quyết Trung ương 4 khoá XII (30/10/2016).",
                "Nghị quyết Trung ương 4 khoá XII (14/10/2016).",
                "Nghị quyết Trung ương 5 khoá XII (10/05/2017)."
            ],
            "answer": 1,
            "explanation": "Nghị quyết Trung ương 4 khoá XII (30/10/2016).",
            "keywords": "Q: Trích “Chúng ta có quyền tự hào về bản chất tốt đẹp...” | A: Nghị quyết Trung ương 4 khoá XII (30/10/2016)"
        },
        {
            "id": 289,
            "text": "Đại hội đại biểu toàn quốc lần thứ IV bầu ai làm Tổng Bí thư của Đảng?",
            "options": [
                "Lê Duẫn.",
                "Nguyễn Lương Bằng.",
                "Phạm Văn Đồng.",
                "Nguyễn Văn Linh."
            ],
            "answer": 0,
            "explanation": "Lê Duẫn.",
            "keywords": "Q: Đại hội IV - Tổng Bí thư | A: Lê Duẫn"
        },
        {
            "id": 290,
            "text": "Ban nghiên cứu Lịch sử Đảng Trung ương được thành lập vào thời gian nào?",
            "options": [
                "Năm 1986",
                "Năm 1943.",
                "Năm 1960.",
                ".Năm 1962."
            ],
            "answer": 3,
            "explanation": ".Năm 1962.",
            "keywords": "Q: Ban nghiên cứu Lịch sử Đảng Trung ương - thời gian | A: Năm 1962"
        },
        {
            "id": 291,
            "text": "Chỉ thị “Kháng chiến kiến quốc” nêu rõ mục tiêu của cách mạng Đông Dương lúc này là:",
            "options": [
                "Tất cả vì độc lập.",
                "Dân tộc là trên hết.",
                "Dân tộc giải phóng.",
                "Tổ quốc là trên hết."
            ],
            "answer": 2,
            "explanation": "Dân tộc giải phóng.",
            "keywords": "Q: Chỉ thị “Kháng chiến kiến quốc” - mục tiêu | A: Dân tộc giải phóng"
        },
        {
            "id": 292,
            "text": "Năm 1943, Đề cương văn hóa của Đảng Cộng sản Đông dương ra đời đã vạch ra con đường phát triển văn hóa dân tộc theo nguyên tắc:",
            "options": [
                "Xây dựng văn hóa tiên tiến, đậm đà bản sắc dân tộc.",
                "Nhân văn, dân chủ và tiến bộ.",
                "Dân tộc hóa, đại chúng hóa và khoa học hóa.",
                "Chấn hưng dân khí, khai thông dân trí, mở rộng dân quyền, cải thiện dân sinh."
            ],
            "answer": 2,
            "explanation": "Dân tộc hóa, đại chúng hóa và khoa học hóa.",
            "keywords": "Q: Đề cương văn hóa 1943 - nguyên tắc | A: Dân tộc hóa, đại chúng hóa và khoa học hóa"
        },
        {
            "id": 293,
            "text": "Bốn tỉnh giành chính quyền sớm nhất trong cuộc tổng khởi nghĩa giành chính quyền 1945 là:",
            "options": [
                "Hà Nội, Hải Dương, Quảng Nam, Quảng Trị.",
                "Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam.",
                "Bắc Ninh, Hải Dương, Ninh Bình, Cao Bằng.",
                "Hải Dương, Hải Phòng, Hà Tĩnh, Quảng Nam."
            ],
            "answer": 1,
            "explanation": "Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam.",
            "keywords": "Q: Bốn tỉnh giành chính quyền sớm nhất (1945) | A: Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam"
        },
        {
            "id": 294,
            "text": "Chọn đáp án KHÔNG đúng. Nhiệm vụ của khoa học Lịch sử Đảng:",
            "options": [
                "Tổng kết từng chặng đường và suốt tiến trình lịch sử của Đảng.",
                "Vận dụng bài học kinh nghiệm trong đấu tranh cách mạng.",
                "Tái hiện tiến trình lịch sử lãnh đạo, đấu tranh của Đảng.",
                "Trình bày có hệ thống Cương lĩnh, đường lối của Đảng."
            ],
            "answer": 1,
            "explanation": "Vận dụng bài học kinh nghiệm trong đấu tranh cách mạng.",
            "keywords": "Q: Nhiệm vụ khoa học Lịch sử Đảng - KHÔNG đúng | A: Vận dụng bài học kinh nghiệm trong đấu tranh cách mạng"
        },
        {
            "id": 295,
            "text": "Cuộc tổng tiến công và nổi dậy Xuân 1975 diễn ra trong bao nhiêu ngày đêm?",
            "options": [
                "56 ngày đêm.",
                "81 ngày đêm.",
                "75 ngày đêm.",
                "55 ngày đêm."
            ],
            "answer": 3,
            "explanation": "55 ngày đêm.",
            "keywords": "Q: Tổng tiến công Xuân 1975 - số ngày đêm | A: 55 ngày đêm"
        },
        {
            "id": 296,
            "text": "Phong trào mà Đảng ta đã vận động nhân dân chống nạn mù chữ là gì?",
            "options": [
                "Bình dân học vụ.",
                "Xây dựng văn hoá mới.",
                "Mở cửa các trường dạy học.",
                "Bài trừ các tệ nạn xã hội."
            ],
            "answer": 0,
            "explanation": "Bình dân học vụ.",
            "keywords": "Q: Phong trào chống nạn mù chữ | A: Bình dân học vụ"
        },
        {
            "id": 297,
            "text": "Đại hội VII nhận thức xã hội XHCN mà nhân dân ta xây dựng có bao nhiêu đặc trưng?",
            "options": [
                "Sáu đặc trưng.",
                "Bốn đặc trưng.",
                "Bảy đặc trưng.",
                "Tám đặc trưng."
            ],
            "answer": 0,
            "explanation": "Sáu đặc trưng.",
            "keywords": "Q: Đại hội VII - số đặc trưng xã hội XHCN | A: Sáu đặc trưng"
        },
        {
            "id": 298,
            "text": "Mặt trận dân tộc giải phóng miền Nam Việt Nam ra đời vào thời gian nào?",
            "options": [
                "15/02/1961.",
                "20/12/1960.",
                "22/12/1944.",
                "20/12/1958."
            ],
            "answer": 1,
            "explanation": "20/12/1960.",
            "keywords": "Q: Mặt trận dân tộc giải phóng miền Nam - thời gian | A: 20/12/1960"
        },
        {
            "id": 299,
            "text": "Việt Nam đặt quan hệ ngoại giao với Trung Quốc, Liên Xô vào thời gian nào?",
            "options": [
                "Trung Quốc (18/02/1950); Liên Xô (30/02/1950).",
                "Trung Quốc (18/01/1950); Liên Xô (30/01/1950).",
                "Trung Quốc (01/01/1950); Liên Xô (05/01/1950).",
                "Trung Quốc (01/03/1950); Liên Xô (05/03/1950)."
            ],
            "answer": 1,
            "explanation": "Trung Quốc (18/01/1950); Liên Xô (30/01/1950).",
            "keywords": "Q: Đặt quan hệ ngoại giao Trung Quốc, Liên Xô - ngày | A: Trung Quốc (18/01/1950) · Liên Xô (30/01/1950)"
        },
        {
            "id": 300,
            "text": "Cuộc tổng tiến công và nổi dậy Xuân 1975 bắt đầu bằng chiến dịch nào? Thời gian nào?",
            "options": [
                "Chiến dịch Hồ Chí Minh, 26/04/1975.",
                "Chiến dịch Tây Nguyên, 10/03/1975.",
                "Chiến dịch Huế, Đà Nẵng, 21/03/1975.",
                "Chiến dịch Sài Gòn, Gia Định 30/04/1975."
            ],
            "answer": 1,
            "explanation": "Chiến dịch Tây Nguyên, 10/03/1975.",
            "keywords": "Q: Tổng tiến công Xuân 1975 - chiến dịch bắt đầu, ngày | A: Chiến dịch Tây Nguyên · 10/03/1975"
        }
    ];
    global.QUIZ_BANKS = global.QUIZ_BANKS || {};
    global.QUIZ_BANKS["lsd"] = bank;
})(typeof window !== "undefined" ? window : globalThis);
