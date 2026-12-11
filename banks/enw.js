/** Ngân hàng câu hỏi: ENW493c (101 câu) — load on demand */
(function (global) {
    const bank = [
        {
            "id": 1,
            "text": "Which of the following statements about funded research programs are appropriate?",
            "options": [
                "A bottom-up research program only supports research that is motivated by current, practical needs of industry.",
                "A top-down research program gives researchers maximum freedom in selecting research topics.",
                "A bottom-up research program allows researchers to select any possible research topic, and proposals are selected for funding only based on their originality, significance, and rigor.",
                "A top-down research program defines precisely the research topics that can be funded and should be addressed by applicants.",
                "A top-down research program only funds research that aims at an empirical evaluation in a practical setting of previously achieved theoretical results."
            ],
            "answer": 2,
            "explanation": "Bottom-up cho phép nhà nghiên cứu đề xuất chủ đề. Top-down xác định trước chủ đề hoặc ưu tiên tài trợ.",
            "keywords": "Q: funded research programs | A: bottom-up · select any possible research topic · top-down · defines precisely the research topics",
            "answers": [
                2,
                3
            ]
        },
        {
            "id": 2,
            "text": "Which of the following statements correctly describe soundness and completeness of a theory? (choose two answers)",
            "options": [
                "Ideally, a theory should be both sound and complete.",
                "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the phenomenon.",
                "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the phenomenon.",
                "A complete theory for a given phenomenon can predict impossible manifestations.",
                "A theory for a given phenomenon is complete if it predicts all the possible manifestations."
            ],
            "answer": 2,
            "explanation": "Soundness loại các dự đoán không hợp lệ. Completeness đòi hỏi bao quát mọi trường hợp hợp lệ. A là nhận xét chung, còn C và E nêu định nghĩa",
            "keywords": "Q: soundness and completeness of a theory | A: sound · predictions are possible manifestations · complete · predicts all the possible manifestations",
            "answers": [
                2,
                4
            ]
        },
        {
            "id": 3,
            "text": "Consider an algorithm that is supposed to find all possible occurrences in a text of person's names. (select 02 correct answers)",
            "options": [
                "The algorithm finds a name that is not a person's name. This is a false negative.",
                "The algorithm does not find the occurrence of certain person's names. This is a false positive.",
                "The algorithm may both find a name that is not a person's name and may fail to find the occurrence of certain person's names. In this case the algorithm is simply an unacceptable approximation.",
                "The algorithm may find a name that is not a person's name and may fail to find the occurrence of certain person's names. In this case the algorithm can generate both false positives and false negatives.",
                "The algorithm finds a name that is not a person's name. This is a false positive."
            ],
            "answer": 3,
            "explanation": "Gắn nhầm một tên thành tên người là false positive. Bỏ sót tên người là false negative. Cả hai lỗi có thể cùng xảy ra.",
            "keywords": "Q: algorithm finding person's names | A: both false positives · false negatives · not a person's name · false positive",
            "answers": [
                3,
                4
            ]
        },
        {
            "id": 4,
            "text": "This question is about rigor. When can a research result be defined as rigorous?",
            "options": [
                "The research result is of theoretical nature.",
                "The research result is a new artifact, whose design and validation are clearly and thoroughly described.",
                "The research result solves an open problem that has been studied for many years.",
                "The research result is properly formalized in mathematical form, and definitions and proofs are described clearly, correctly, and elegantly.",
                "The research result may be used by other researchers to advance their own research."
            ],
            "answer": 1,
            "explanation": "Thiết kế và kiểm định minh bạch thể hiện rigor thực nghiệm. Định nghĩa và chứng minh rõ thể hiện rigor lý thuyết (từ khóa clearly, correctly, thoroughly,...)",
            "keywords": "Q: rigorous research result | A: design and validation · clearly and thoroughly described · formalized in mathematical form · definitions and proofs",
            "answers": [
                1,
                3
            ]
        },
        {
            "id": 5,
            "text": "Consider the following statements about precision and recall of an algorithm. Which are correct? (Select all that apply)",
            "options": [
                "Either precision or recall must be equal to one for an approximate algorithm to be acceptable.",
                "Precision and recall are equal to one for algorithms computing exact solutions.",
                "Precision is less than one for algorithms that compute false positives.",
                "If we are given two approximate algorithms for the same problem, they can differ in precision and recall.",
                "Recall is less than one for algorithms that produce false negatives."
            ],
            "answer": 1,
            "explanation": "B. Thuật toán tìm đúng và đủ kết quả nên cả precision và recall đều bằng 1. C. Có kết quả bị đánh dấu nhầm (false positive) nên precision < 1. E. Có kết quả đúng bị bỏ sót (false negative) nên recall < 1.",
            "keywords": "Q: precision and recall of an algorithm | A: exact solutions · Precision is less than one · false positives · Recall is less than one · false negatives",
            "answers": [
                1,
                2,
                4
            ]
        },
        {
            "id": 6,
            "text": "Deduction vs. induction. Select 3 correct statements:",
            "options": [
                "In deductive inference, the consequences of true premises must be further validated by experiments before they can be accepted as a truth.",
                "Modus ponens is a typical deductive inference rule.",
                "In deductive inference, the consequences are guaranteed to be true if premises are true.",
                "Deductive inferences can be used to generate predictions from a given theory.",
                "Inductive inferences always lead to necessary conclusions."
            ],
            "answer": 1,
            "explanation": "B đúng. Nếu P thì Q. Biết P đúng, suy ra Q đúng. Đó là modus ponens. C đúng, A sai. Nếu giả thiết đúng và suy luận đúng quy tắc thì kết luận chắc chắn đúng, nên không cần thí nghiệm để xác nhận kết luận. D đúng. Từ một lý thuyết, ta có thể suy ra điều sẽ xảy ra trong một tình huống cụ thể. E sai. Quy nạp dựa vào những gì đã quan sát. Thấy nhiều thiên nga trắng chưa đủ để kết luận mọi thiên nga đều trắng.",
            "keywords": "Q: deduction vs. induction | A: Modus ponens · guaranteed to be true · generate predictions · given theory",
            "answers": [
                1,
                2,
                3
            ]
        },
        {
            "id": 7,
            "text": "Deduction vs. induction. Tick the correct statements:",
            "options": [
                "In deductive inference, the consequences of true premises must be further validated by experiments before they can be accepted as a truth.",
                "Modus ponens is a typical deductive inference rule.",
                "In deductive inference, the consequences are guaranteed to be true if premises are true.",
                "Deductive inferences can be used to generate predictions from a given theory.",
                "Inductive inferences always lead to necessary conclusions."
            ],
            "answer": 1,
            "explanation": "B đúng. Nếu P thì Q. Biết P đúng, suy ra Q đúng. Đó là modus ponens. C đúng, A sai. Nếu giả thiết đúng và suy luận đúng quy tắc thì kết luận chắc chắn đúng, nên không cần thí nghiệm để xác nhận kết luận. D đúng. Từ một lý thuyết, ta có thể suy ra điều sẽ xảy ra trong một tình huống cụ thể. E sai. Quy nạp dựa vào những gì đã quan sát. Thấy nhiều thiên nga trắng chưa đủ để kết luận mọi thiên nga đều trắng.",
            "keywords": "Q: deduction vs. induction | A: Modus ponens · guaranteed to be true · generate predictions · given theory",
            "answers": [
                1,
                2,
                3
            ]
        },
        {
            "id": 8,
            "text": "Soundness vs. completeness of a theory of a certain phenomenon.",
            "options": [
                "Ideally, a theory should be both sound and complete.",
                "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the phenomenon.",
                "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the phenomenon.",
                "A complete theory for a given phenomenon can predict impossible manifestations.",
                "A theory for a given phenomenon is complete if it predicts all the possible manifestations."
            ],
            "answer": 2,
            "explanation": "Soundness loại các dự đoán không hợp lệ. Completeness đòi hỏi bao quát mọi trường hợp hợp lệ. A là nhận xét chung, còn C và E nêu định nghĩa",
            "keywords": "Q: soundness vs. completeness of a theory | A: sound · predictions are possible manifestations · complete · predicts all the possible manifestations",
            "answers": [
                2,
                4
            ]
        },
        {
            "id": 9,
            "text": "Audit services focus on the verification of product movement by investigating physical records or performing inventory analysis. Such data are used to measure sales and assess market share and track the performance of new products or services.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Audit services đối chiếu hồ sơ và tồn kho để xác minh luân chuyển sản phẩm và theo dõi doanh số",
            "keywords": "Q: audit services verification of product movement | A: True"
        },
        {
            "id": 10,
            "text": "In exponential discriminative snowball sampling, the market researcher screens very carefully the individuals before accepting them in the final sample.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Trong lấy mẫu quả cầu tuyết có sàng lọc, người nghiên cứu xét từng ứng viên trước khi đưa họ vào mẫu",
            "keywords": "Q: exponential discriminative snowball sampling | A: True"
        },
        {
            "id": 11,
            "text": "\"Non-respondents may be different from respondents in terms of certain demographics such as demographics, personality, and perceptions. In case that the non-respondents differ significantly from respondents, it means that the sample is significantly biased. Increased response rates usually imply lower rates of non-response bias.\" Is the above statement true or false?",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Sai lệch không phản hồi phát sinh khi người không trả lời khác người trả lời ở các đặc điểm liên quan. Tỷ lệ trả lời cao vẫn có thể đi kèm sai lệch.",
            "keywords": "Q: non-respondents and non-response bias | A: True"
        },
        {
            "id": 12,
            "text": "\"Survey questionnaires can be administered through the use of different modes. Those being, telephone interviews, personal interviews, mail interviews, and online interviews.\" Is the above statement true or false?",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Bảng câu hỏi khảo sát có thể được triển khai bằng nhiều cách. Người khảo sát có thể hỏi trực tiếp hoặc qua điện thoại, hoặc gửi bảng câu hỏi qua bưu điện hay trực tuyến để người tham gia tự điền.",
            "keywords": "Q: survey questionnaires different modes | A: True"
        },
        {
            "id": 13,
            "text": "Survey questionnaires can be administered through the use of different modes. Those being, telephone interviews, personal interviews, mail interviews, and online interviews.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Bảng câu hỏi khảo sát có thể được triển khai bằng nhiều cách. Người khảo sát có thể hỏi trực tiếp hoặc qua điện thoại, hoặc gửi bảng câu hỏi qua bưu điện hay trực tuyến để người tham gia tự điền.",
            "keywords": "Q: survey questionnaires different modes | A: True"
        },
        {
            "id": 14,
            "text": "Qualitative research is popular in market research due to the fact that there is no better way to understand the in-depth motivations and feelings of consumers.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Nghiên cứu định tính phù hợp khi muốn khám phá động cơ và cảm xúc theo chiều sâu. Ưu thế phụ thuộc câu hỏi nghiên cứu",
            "keywords": "Q: qualitative research motivations and feelings | A: True"
        },
        {
            "id": 15,
            "text": "Response rates can be increased through the adoption of ________ to research participants.",
            "options": [
                "Questionnaires",
                "Incentives",
                "Promises",
                "Suggestions"
            ],
            "answer": 1,
            "explanation": "Tỷ lệ phản hồi có thể tăng qua việc áp dụng bảng hỏi để nghiên cứu về người tham gia",
            "keywords": "Q: increase response rates | A: Incentives"
        },
        {
            "id": 16,
            "text": "\"Audit services focus on the verification of product movement by investigating physical records or performing inventory analysis. Such data are used to measure sales and assess market share and track the performance of new products or services.\" Is the above statement true or false?",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Audit services đối chiếu hồ sơ và tồn kho để xác minh luân chuyển sản phẩm và theo dõi doanh số",
            "keywords": "Q: audit services verification of product movement | A: True"
        },
        {
            "id": 17,
            "text": "In-depth interviews can reveal hidden motivations and are considered one of the most popular data collection approaches in qualitative research.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Phỏng vấn sâu giúp khám phá trải nghiệm, cảm xúc và động cơ khó thu được từ câu hỏi đóng.",
            "keywords": "Q: in-depth interviews reveal hidden motivations | A: True"
        },
        {
            "id": 18,
            "text": "The combination of survey data and databases helps the organization identify the nature and scope of different customer segments, understand the nature of the factors that influence the needs of customer groups, and reflect on best practices regarding target market decisions.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Kết hợp khảo sát và dữ liệu sẵn có giúp đối chiếu và hiểu rõ các phân khúc khách hàng",
            "keywords": "Q: combination of survey data and databases | A: True"
        },
        {
            "id": 19,
            "text": "The individual one-to-one interaction offers the interviewee the opportunity to be the focus of attention and to feel that their feelings and point of view are important and they are really important for the research project.",
            "options": [
                "True",
                "False"
            ],
            "answer": 0,
            "explanation": "Trao đổi một đối một tập trung vào trải nghiệm của người được phỏng vấn và cho phép hỏi sâu",
            "keywords": "Q: individual one-to-one interaction | A: True"
        },
        {
            "id": 20,
            "text": "Is this word appropriate for an academic essay? increase",
            "options": [
                "Yes",
                "No"
            ],
            "answer": 0,
            "explanation": "“Increase” là động từ hoặc danh từ trung tính, phù hợp văn phong học thuật.",
            "keywords": "Q: academic essay word: increase | A: Yes"
        },
        {
            "id": 21,
            "text": "Is this phrase appropriate for an academic essay? drunk as a skunk",
            "options": [
                "No",
                "Yes"
            ],
            "answer": 0,
            "explanation": "Đáp án A “Drunk as a skunk” là thành ngữ thân mật. Khi cần, dùng diễn đạt trực tiếp như “heavily intoxicated”.",
            "keywords": "Q: academic essay: drunk as a skunk | A: No"
        },
        {
            "id": 22,
            "text": "Is this word appropriate for an academic essay? y'all",
            "options": [
                "Yes",
                "No"
            ],
            "answer": 1,
            "explanation": "“Y'all” là đại từ khẩu ngữ. Trong bài học thuật có thể viết rõ đối tượng thay vì dùng dạng rút gọn này.",
            "keywords": "Q: academic essay word: y'all | A: No"
        },
        {
            "id": 23,
            "text": "________ focus on electronic devices which automatically record behavior and are supplemented by a diary. Such data are used for creating media programs on air time and developing viewer profiles.",
            "options": [
                "Diary media panels",
                "Focus groups",
                "Interviews",
                "Discussions"
            ],
            "answer": 0,
            "explanation": "Diary media panels theo dõi hành vi xem hoặc nghe qua thiết bị ghi nhận kết hợp nhật ký. (từ khóa diary)",
            "keywords": "Q: electronic devices supplemented by a diary | A: Diary media panels"
        },
        {
            "id": 24,
            "text": "________ sampling is considered as a two-stage restricted judgemental sampling which is adopted extensively in street interviewing.",
            "options": [
                "Random",
                "Convenience",
                "Quota",
                "Probability"
            ],
            "answer": 2,
            "explanation": "Quota sampling đặt chỉ tiêu cho từng nhóm rồi tuyển đủ số lượng theo chỉ tiêu.",
            "keywords": "Q: two-stage restricted judgemental sampling | A: Quota"
        },
        {
            "id": 25,
            "text": "________ scale is a comparative scale in which key informants are requested to assign a constant sum of units such as points, euros, or dollars among a set of stimulus objects regarding some criterion.",
            "options": [
                "Ordinal",
                "Nominal",
                "Semantic differential",
                "Likert",
                "Constant sum"
            ],
            "answer": 4,
            "explanation": "Constant sum buộc người trả lời phân bổ tổng cố định, chẳng hạn 100 điểm, cho nhiều đối tượng",
            "keywords": "Q: assign constant sum of units | A: Constant sum"
        },
        {
            "id": 26,
            "text": "________ is defined as the process of identifying constructive associations, patterns, and trends emerging from accumulated amounts of collected data stored in repositories, through the adoption of pattern recognition and statistical and mathematical approaches.",
            "options": [
                "Data mining",
                "Data reading",
                "Data analysis",
                "Data cleaning"
            ],
            "answer": 0,
            "explanation": "Data mining tìm mẫu, xu hướng và quan hệ hữu ích trong kho dữ liệu lớn",
            "keywords": "Q: identifying associations, patterns, and trends | A: Data mining"
        },
        {
            "id": 27,
            "text": "________ sampling is considered as a two-stage restricted judgemental sampling which is adopted extensively in street interviewing.",
            "options": [
                "Random",
                "Convenience",
                "Quota",
                "Probability"
            ],
            "answer": 2,
            "explanation": "Quota sampling đặt chỉ tiêu cho từng nhóm rồi tuyển đủ số lượng theo chỉ tiêu. Tiếp cận những người phù hợp trên đường phố cho đến khi đủ số lượng của từng nhóm.",
            "keywords": "Q: two-stage restricted judgemental sampling | A: Quota"
        },
        {
            "id": 28,
            "text": "________ is defined as the process of identifying constructive associations, patterns, and trends emerging from accumulated amounts of collected data stored in repositories, through the adoption of pattern recognition and statistical and mathematical approaches.",
            "options": [
                "Data mining",
                "Data reading",
                "Data analysis",
                "Data cleaning"
            ],
            "answer": 0,
            "explanation": "Data mining tìm mẫu, xu hướng và quan hệ hữu ích trong kho dữ liệu lớn (keyword: trends, patterns,...)",
            "keywords": "Q: identifying associations, patterns, and trends | A: Data mining"
        },
        {
            "id": 29,
            "text": "________ scale is a scale where the numbers used to rank objects, such as numerically equal distances on the scale, demonstrate equal distances in the attribute being measured.",
            "options": [
                "Interval",
                "Nominal",
                "Ordinal",
                "Ratio"
            ],
            "answer": 0,
            "explanation": "Interval có khoảng cách bằng nhau giữa các mức. Ratio còn yêu cầu mốc 0 có nghĩa tuyệt đối",
            "keywords": "Q: scale with numerically equal distances | A: Interval"
        },
        {
            "id": 30,
            "text": "________ scale is a comparative scale in which key informants are requested to assign a constant sum of units such as points, euros, or dollars among a set of stimulus objects regarding some criterion.",
            "options": [
                "Ordinal",
                "Nominal",
                "Semantic differential",
                "Likert",
                "Constant sum"
            ],
            "answer": 4,
            "explanation": "Constant sum buộc người trả lời phân bổ tổng cố định, chẳng hạn 100 điểm, cho nhiều đối tượng (keyword: assign sum among: chia tổng điểm cho một nhóm đối tượng)",
            "keywords": "Q: assign constant sum of units | A: Constant sum"
        },
        {
            "id": 31,
            "text": "________ is defined as the procedure of placing key informants on a continuum regarding their attitude towards a certain product or product line.",
            "options": [
                "Measuring",
                "Assessing",
                "Scaling",
                "Reconfiguring"
            ],
            "answer": 2,
            "explanation": "Scaling là đặt đối tượng hoặc người trả lời trên một thang đo theo mức độ của thuộc tính hoặc thái độ (attitude)",
            "keywords": "Q: placing key informants on a continuum | A: Scaling"
        },
        {
            "id": 32,
            "text": "________ refer to organizations which gather and sell pools of data and information which are developed to address information requirements and needs.",
            "options": [
                "Data",
                "Texts",
                "Syndicated sources",
                "Analyses"
            ],
            "answer": 2,
            "explanation": "Syndicated sources thu thập và bán bộ dữ liệu tiêu chuẩn cho nhiều khách hàng.",
            "keywords": "Q: gather and sell pools of data | A: Syndicated sources"
        },
        {
            "id": 33,
            "text": "________ scaling focuses on two objects which the respondents are asked to select one according to some criterion.",
            "options": [
                "Likert",
                "Ordinal",
                "Paired comparison",
                "Nominal"
            ],
            "answer": 2,
            "explanation": "Paired comparison yêu cầu chọn một trong hai đối tượng theo cùng một tiêu chí.",
            "keywords": "Q: scaling focuses on two objects | A: Paired comparison"
        },
        {
            "id": 34,
            "text": "An ________ scale is a ranking scale in which numbers are allocated to objects to demonstrate the degree to which objects have some attributes. It permits identifying whether an object has more or less of an attribute than another object but not how much more or less. An example of such a scale is the ranking of service quality offered by a number of banks.",
            "options": [
                "Ordinal",
                "Ratio",
                "Interval",
                "Nominal"
            ],
            "answer": 0,
            "explanation": "Ordinal cho biết thứ hạng nhưng không xác định khoảng cách giữa các hạng (not how much more or less)",
            "keywords": "Q: ranking scale, not how much | A: Ordinal"
        },
        {
            "id": 35,
            "text": "A ________ include(s) a collection of different and integrated databases developed in supporting decision-making and solving of problems. The data which are included can be accessed through data mining approaches.",
            "options": [
                "Datawarehouse",
                "Warehouse",
                "Record",
                "Research document"
            ],
            "answer": 0,
            "explanation": "Data warehouse hợp nhất dữ liệu từ nhiều nguồn khác nhau (different database) để hỗ trợ phân tích và ra quyết định.",
            "keywords": "Q: integrated databases for decision-making | A: Datawarehouse"
        },
        {
            "id": 36,
            "text": "An ________ scale is a ranking scale in which numbers are allocated to objects to demonstrate the degree to which objects have some attributes. It permits identifying whether an object has more or less of an attribute than another object but not how much more or less. An example of such a scale is the ranking of service quality offered by a number of banks.",
            "options": [
                "Ordinal",
                "Ratio",
                "Interval",
                "Nominal"
            ],
            "answer": 0,
            "explanation": "Ordinal cho biết thứ hạng nhưng không xác định khoảng cách giữa các hạng (not how much more or less)",
            "keywords": "Q: ranking scale without distance | A: Ordinal"
        },
        {
            "id": 37,
            "text": "A ________ scale is a figurative labeling scheme in which numbers serve as labels or tags in order to identify and classify objects.",
            "options": [
                "Nominal",
                "Ordinal",
                "Ratio",
                "Interval"
            ],
            "answer": 0,
            "explanation": "Nominal dùng số hoặc ký hiệu làm nhãn phân loại. Nhãn không thể hiện thứ hạng.",
            "keywords": "Q: numbers as labels or tags | A: Nominal"
        },
        {
            "id": 38,
            "text": "A well-developed research instrument can enhance the response rate and reduce ________ to participate in the research study.",
            "options": [
                "Refusals",
                "Willingness",
                "Follow-ups",
                "Suggestions"
            ],
            "answer": 0,
            "explanation": "Công cụ rõ, dễ trả lời có thể tăng tỷ lệ tham gia và giảm số người từ chối",
            "keywords": "Q: well-developed instrument reduces | A: Refusals"
        },
        {
            "id": 39,
            "text": "A/An ________ scale is a figurative labeling scheme in which numbers serve as labels or tags in order to identify and classify objects.",
            "options": [
                "Nominal",
                "Ordinal",
                "Ratio",
                "Interval"
            ],
            "answer": 0,
            "explanation": "Nominal dùng số hoặc ký hiệu làm nhãn phân loại. Nhãn không thể hiện thứ hạng.",
            "keywords": "Q: numbers as labels or tags | A: Nominal"
        },
        {
            "id": 40,
            "text": "Gathered market research data should be integrated with other research data coming from both ________ and external sources to make the most of their use and to make more confident strategic decision-making.",
            "options": [
                "Internal",
                "External",
                "Mixed",
                "Experimental"
            ],
            "answer": 0,
            "explanation": "Ghép dữ liệu nội bộ và bên ngoài tạo cơ sở quyết định đầy đủ hơn.",
            "keywords": "Q: market research data sources | A: Internal"
        },
        {
            "id": 41,
            "text": "Non-comparative scaling techniques include the semantic differential scale, the stapel scale, and the ________ scale.",
            "options": [
                "Q-sort",
                "Rank order",
                "Paired comparison",
                "Likert",
                "Constant sum"
            ],
            "answer": 3,
            "explanation": "Câu hỏi yêu cầu chọn một thang đo không so sánh (non-comparative scale), cùng nhóm với semantic differential và Stapel. Với nhóm thang đo này, người trả lời đánh giá từng đối tượng hoặc phát biểu theo một thang điểm cho sẵn.",
            "keywords": "Q: non-comparative scaling techniques | A: Likert"
        },
        {
            "id": 42,
            "text": "In structured data collection a formal research instrument is developed and the different questions are offered in a ________ order.",
            "options": [
                "Pre-arranged",
                "Random"
            ],
            "answer": 0,
            "explanation": "Thu thập có cấu trúc dùng công cụ và thứ tự câu hỏi được chuẩn bị trước. (từ khóa: formal research, is developed)",
            "keywords": "Q: structured data collection order | A: Pre-arranged"
        },
        {
            "id": 43,
            "text": "In an action research project during the ________ stage the plans are implemented and interventions are made collaboratively between the researcher and the research participants.",
            "options": [
                "Observe",
                "Reflect",
                "Plan",
                "Pre-step",
                "Act"
            ],
            "answer": 4,
            "explanation": "Act là giai đoạn triển khai kế hoạch và thực hiện can thiệp trong chu trình nghiên cứu hành động (implement, hợp tác giữa nhà nghiên cứu và đối tượng tham gia nghiên cứu)",
            "keywords": "Q: action research implementation stage | A: Act"
        },
        {
            "id": 44,
            "text": "In a survey questionnaire, the vast majority of questions are ________ responses that require the respondent to select the answer from a prearranged set of responses.",
            "options": [
                "Fixed",
                "Obscure",
                "Easy",
                "Obvious"
            ],
            "answer": 0,
            "explanation": "Fixed responses giới hạn câu trả lời trong tập lựa chọn đã cho (select answer from a prearranged set of responses)",
            "keywords": "Q: survey questionnaire prearranged responses | A: Fixed"
        },
        {
            "id": 45,
            "text": "In a ________ scale, a single adjective (e.g., user-friendly, high quality) is located in the center of the scale, which usually is a 10-point scale that ranges from +5 to -5. The approach is designed to operationalize the direction and the intensity of the attitudes at the same time.",
            "options": [
                "Likert",
                "Stapel",
                "Ordinal",
                "Nominal"
            ],
            "answer": 1,
            "explanation": "Stapel dùng một tính từ với thang số âm và dương, thường từ –5 đến +5, không có 0. (từ khóa: adjective, +5 to -5)",
            "keywords": "Q: single adjective +5 to -5 scale | A: Stapel"
        },
        {
            "id": 46,
            "text": "In a collective case study or ________ case study the issue to be investigated is selected but the researcher chooses a number of case studies to depict the issue. Such an action helps to investigate different aspects of the issue under investigation.",
            "options": [
                "Random",
                "Multiple",
                "Experimental",
                "Attitudinal"
            ],
            "answer": 1,
            "explanation": "Collective hay multiple case study dùng nhiều trường hợp để soi sáng các khía cạnh của cùng một vấn đề. (collective = multiple)",
            "keywords": "Q: collective case study synonym | A: Multiple"
        },
        {
            "id": 47,
            "text": "In an action research project during the ________ stage the plans are implemented and interventions are made collaboratively between the researcher and the research participants.",
            "options": [
                "Observe",
                "Reflect",
                "Plan",
                "Pre-step",
                "Act"
            ],
            "answer": 4,
            "explanation": "Act là giai đoạn triển khai kế hoạch và thực hiện can thiệp trong chu trình nghiên cứu hành động (implement, hợp tác giữa nhà nghiên cứu và đối tượng tham gia nghiên cứu)",
            "keywords": "Q: action research implementation stage | A: Act"
        },
        {
            "id": 48,
            "text": "In ________ scale, a single adjective (e.g., user-friendly, high quality) is located in the center of the scale, which usually is a 10-point scale that ranges from +5 to -5. The approach is designed to operationalize the direction and the intensity of the attitudes at the same time.",
            "options": [
                "Likert",
                "Stapel",
                "Ordinal",
                "Nominal"
            ],
            "answer": 1,
            "explanation": "Stapel dùng một tính từ với thang số âm và dương, thường từ –5 đến +5, không có 0. (từ khóa: adjective, +5 to -5)",
            "keywords": "Q: single adjective +5 to -5 scale | A: Stapel"
        },
        {
            "id": 49,
            "text": "In a survey questionnaire, the vast majority of questions are ________ responses that require the respondent to select the answer from a prearranged set of responses.",
            "options": [
                "Fixed",
                "Obscure",
                "Easy",
                "Obvious"
            ],
            "answer": 0,
            "explanation": "Thu thập có cấu trúc dùng công cụ và thứ tự câu hỏi được chuẩn bị trước nên phản hồi sẽ là phản hồi cố định (fixed responses). (từ khóa: formal research, is developed)",
            "keywords": "Q: survey questionnaire prearranged responses | A: Fixed"
        },
        {
            "id": 50,
            "text": "The success of an in-depth interview depends on the ________ of the interviewer.",
            "options": [
                "Skills",
                "Accent",
                "Questions",
                "Charisma"
            ],
            "answer": 0,
            "explanation": "Thành công của phỏng vấn sâu phụ thuộc vào kĩ năng của người phỏng vấn.",
            "keywords": "Q: in-depth interview success depends on | A: Skills"
        },
        {
            "id": 51,
            "text": "The ________ scale consists of a number of statements that communicate a favorable or unfavorable attitude toward the concept under investigation.",
            "options": [
                "Stapel",
                "Semantic differential",
                "Ordinal",
                "Likert"
            ],
            "answer": 3,
            "explanation": "Likert dùng tập phát biểu và cho người trả lời thể hiện mức đồng ý hoặc không đồng ý (a favorable or unfavorable...)",
            "keywords": "Q: statements communicating favorable/unfavorable attitude | A: Likert"
        },
        {
            "id": 52,
            "text": "The in-depth ________ does not have the restrictions of a group process and in this vein, new streams of ________ and questioning can be developed at any time",
            "options": [
                "Participants",
                "Advice",
                "Questionnaires",
                "Interviews"
            ],
            "answer": 3,
            "explanation": "Phỏng vấn sâu một đối một linh hoạt hơn thảo luận nhóm. D khớp chỗ trống đầu, còn đề hiển thị hai chỗ trống nhưng chỉ cho chọn một từ.",
            "keywords": "Q: in-depth avoids group restrictions | A: Interviews"
        },
        {
            "id": 53,
            "text": "The development of a ________ scale commences with a concept that should be rated, such as the image of a brand or the quality of a service. The market researcher chooses opposite pairs of words or phrases (for instance, reliable (1) to unreliable (7)), which could be used to capture the concept on a scale, which is usually anchored from 1 to 7.",
            "options": [
                "Nominal",
                "Semantic differential",
                "Ordinal",
                "Likert"
            ],
            "answer": 1,
            "explanation": "Semantic differential đặt hai tính từ đối nghĩa ở hai đầu thang, như reliable và unreliable (từ khóa: opposite pairs of words, from 1 to 7)",
            "keywords": "Q: scale with opposite pairs 1 to 7 | A: Semantic differential"
        },
        {
            "id": 54,
            "text": "The ________ scale consists of a number of statements that communicate a favorable or unfavorable attitude toward the concept under investigation.",
            "options": [
                "Stapel",
                "Semantic differential",
                "Ordinal",
                "Likert"
            ],
            "answer": 3,
            "explanation": "Likert dùng tập phát biểu và cho người trả lời thể hiện mức đồng ý hoặc không đồng ý (a favorable or unfavorable...)",
            "keywords": "Q: statements favorable or unfavorable attitude | A: Likert"
        },
        {
            "id": 55,
            "text": "The budget scheduled for research should be considered and, in this vein, if there are limited research resources, more cost-efficient ways of collecting data should be considered, including ________ data collection approaches. Right market research data assist companies in better connecting with their customers and attracting new customers",
            "options": [
                "Internal",
                "External",
                "Automated",
                "Manual"
            ],
            "answer": 2,
            "explanation": "Từ khóa là “limited research resources” (nguồn lực nghiên cứu hạn chế) và “more cost-efficient ways” (cách tiết kiệm chi phí hơn). Câu hỏi muốn tìm cách thu thập dữ liệu giúp giảm công sức và chi phí khi nguồn lực có hạn => automated",
            "keywords": "Q: cost-efficient data collection limited resources | A: Automated"
        },
        {
            "id": 56,
            "text": "The design of a qualitative study commences with broad ________ regarding the qualitative ________ and the theoretical lens which shape and direct the study.",
            "options": [
                "Assumptions, Inquiry",
                "Inspirations, Assumptions",
                "Dreams, Assumptions",
                "Details, Structure"
            ],
            "answer": 0,
            "explanation": "Thiết kế định tính khởi đầu từ các giả định và lăng kính lý thuyết định hướng quá trình tìm hiểu (theoretical lens)",
            "keywords": "Q: qualitative study design commences with | A: Assumptions, Inquiry"
        },
        {
            "id": 57,
            "text": "The budget scheduled for research should be considered and, in this vein, if there are limited research resources, more cost-efficient ways of collecting data should be considered, including ________ data collection approaches. Right market research data assist companies in better connecting with their customers and attracting new customers.",
            "options": [
                "Internal",
                "External",
                "Automated",
                "Manual"
            ],
            "answer": 2,
            "explanation": "Từ khóa là “limited research resources” (nguồn lực nghiên cứu hạn chế) và “more cost-efficient ways” (cách tiết kiệm chi phí hơn). Câu hỏi muốn tìm cách thu thập dữ liệu giúp giảm công sức và chi phí khi nguồn lực có hạn => automated",
            "keywords": "Q: cost-efficient data collection limited resources | A: Automated"
        },
        {
            "id": 58,
            "text": "The general empirical approach in action research includes ________ that is demonstrated in activities such as attending, sensing, and imaging",
            "options": [
                "Decision",
                "Understanding",
                "Judgement",
                "Acting",
                "Experience"
            ],
            "answer": 4,
            "explanation": "Experience (trải nghiệm). Ba từ khóa attending (chú ý), sensing (cảm nhận qua giác quan) và imaging (hình dung trong đầu) đều thuộc bước tiếp nhận thông tin qua trải nghiệm.",
            "keywords": "Q: action research attending sensing imaging | A: Experience"
        },
        {
            "id": 59,
            "text": "The success of an in-depth interview depends on the ________ of the interviewer",
            "options": [
                "Skills",
                "Accent",
                "Questions",
                "Charisma"
            ],
            "answer": 0,
            "explanation": "Thành công của phỏng vấn sâu phụ thuộc vào kĩ năng của người phỏng vấn.",
            "keywords": "Q: success of in-depth interview depends on | A: Skills"
        },
        {
            "id": 60,
            "text": "The research can be classified as ________ or ________ based upon whether the objective of the research is known to the respondents.",
            "options": [
                "Fixed or changing",
                "Standardised or random",
                "Structured or unstructured",
                "Direct or indirect"
            ],
            "answer": 3,
            "explanation": "Phân loại direct hoặc indirect dựa vào việc người tham gia có được biết mục đích nghiên cứu hay không",
            "keywords": "Q: research classified by objective known | A: Direct or indirect"
        },
        {
            "id": 61,
            "text": "The development of a ________ scale commences with a concept that should be rated, such as the image of a brand or the quality of a service. The market researcher chooses opposite pairs of words or phrases (for instance, reliable (1) to unreliable (7)), which could be used to capture the concept. As a next step, respondents rate the concept on a scale, which is usually anchored from 1 to 7",
            "options": [
                "Nominal",
                "Semantic differential",
                "Ordinal",
                "Likert"
            ],
            "answer": 1,
            "explanation": "Semantic differential đặt hai tính từ đối nghĩa ở hai đầu thang, như reliable và unreliable (từ khóa: opposite pairs of words, from 1 to 7)",
            "keywords": "Q: opposite pairs scale 1 to 7 | A: Semantic differential"
        },
        {
            "id": 62,
            "text": "Survey approaches are based upon the design and development of well ________ questionnaires.",
            "options": [
                "Standardised",
                "Structured",
                "Arranged",
                "Directed"
            ],
            "answer": 1,
            "explanation": "Structured (có cấu trúc). Cụm well-structured questionnaires nghĩa là bảng câu hỏi được tổ chức rõ ràng, có trình tự hợp lý.",
            "keywords": "Q: survey approaches questionnaire design | A: Structured"
        },
        {
            "id": 63,
            "text": "Structured refers to the level of ________ that is used during the data collection procedure.",
            "options": [
                "Standardisation",
                "Variation",
                "Collaboration",
                "Creativity"
            ],
            "answer": 0,
            "explanation": "Structured nói đến mức chuẩn hóa (standardisation) trong công cụ và quy trình thu thập dữ liệu",
            "keywords": "Q: structured level in data collection | A: Standardisation"
        },
        {
            "id": 64,
            "text": "Survey approaches are based upon the design and development of well ________ questionnaires. Key informants may be asked several questions with respect to their intentions, motivations, attitudes, demographic and lifestyle characteristics among others. The questions may be asked verbally, in writing or through a remote device (e.g., laptop) and the responses may be collected through these ways.",
            "options": [
                "Standardised",
                "Structured",
                "Arranged",
                "Directed"
            ],
            "answer": 1,
            "explanation": "Cụm well-structured questionnaires nghĩa là bảng câu hỏi có cấu trúc rõ ràng. Đoạn đầy đủ cho thấy bảng hỏi có thể bao gồm nhiều nhóm nội dung như ý định, động cơ, thái độ, đặc điểm nhân khẩu học và lối sống.",
            "keywords": "Q: survey approaches questionnaire design | A: Structured"
        },
        {
            "id": 65,
            "text": "Qualitative researchers are reluctant to generalise the cases from one context to another because the contexts of the various cases are different. If the intention is to generalise, the qualitative researcher should select ________ cases to be considered in the qualitative study",
            "options": [
                "Internal",
                "Representative",
                "External",
                "Mixed"
            ],
            "answer": 1,
            "explanation": "Representative (có tính đại diện). Từ khóa là “if the intention is to generalise” (nếu mục đích là khái quát hóa). Nếu muốn kết quả có thể áp dụng rộng hơn các trường hợp đã nghiên cứu, nhà nghiên cứu cần chọn những trường hợp phản ánh các đặc điểm quan trọng của nhóm hoặc bối cảnh mà họ muốn khái quát tới.",
            "keywords": "Q: qualitative cases to generalise | A: Representative"
        },
        {
            "id": 66,
            "text": "Response rates can be increased through the adoption of ________ to research participants.",
            "options": [
                "Questionnaires",
                "Incentives",
                "Promises",
                "Suggestions"
            ],
            "answer": 1,
            "explanation": "Trong khảo sát, incentives là phần thưởng hoặc quyền lợi dùng để khuyến khích người được mời dành thời gian trả lời bảng hỏi. Ví dụ, người hoàn thành khảo sát có thể nhận một voucher 30.000 đồng hoặc được tham gia bốc thăm trúng thưởng.",
            "keywords": "Q: increase response rates of participants | A: Incentives"
        },
        {
            "id": 67,
            "text": "Under the spectrum of a/an ________ case study, the researcher concentrates on an issue or concern and as a next step chooses a bounded case study to depict the case.",
            "options": [
                "Longitudinal",
                "Attitudinal",
                "Single instrumental",
                "Random"
            ],
            "answer": 2,
            "explanation": "Single instrumental case study dùng một trường hợp có giới hạn để làm sáng tỏ một vấn đề rộng hơn.",
            "keywords": "Q: issue or concern bounded case study | A: Single instrumental"
        },
        {
            "id": 68,
            "text": "Well-trained researchers can enhance ________ rates and increase conversion and persuasion of key informants.",
            "options": [
                "Response",
                "Percentage",
                "Question",
                "Questionnaire"
            ],
            "answer": 0,
            "explanation": "Các nhà nghiên cứu được đào tạo bài bản (well-trained) có thể làm tăng tỷ lệ phản hồi (response rate).",
            "keywords": "Q: well-trained researchers enhance rates | A: Response"
        },
        {
            "id": 69,
            "text": "The unstructured nature of the interview necessitates the researcher to have the competence in gathering and ________ the information collected.",
            "options": [
                "Writing",
                "Interpreting",
                "Remembering",
                "Paraphrasing"
            ],
            "answer": 1,
            "explanation": "Interpreting (diễn giải). Cụm “gathering and interpreting the information collected” nghĩa là thu thập và diễn giải thông tin thu được.",
            "keywords": "Q: unstructured interview researcher competence | A: Interpreting"
        },
        {
            "id": 70,
            "text": "________ focuses on the assignment of numbers or other symbols to attributes of objects in concert to specific pre-specified rules.",
            "options": [
                "Measurement",
                "Assessment",
                "Assessment (duplicate option)",
                "Scaling"
            ],
            "answer": 0,
            "explanation": "Measurement (đo lường). Từ khóa là “assignment of numbers or other symbols” (gán số hoặc ký hiệu) và “pre-specified rules” (quy tắc định trước). Trong nghiên cứu, measurement là việc gán số hoặc ký hiệu cho đặc điểm của đối tượng theo quy tắc đã định.",
            "keywords": "Q: assignment of numbers to attributes | A: Measurement"
        },
        {
            "id": 71,
            "text": "Well-trained researchers can enhance response rates and increase ________ and persuasion of key informants.",
            "options": [
                "Refusals",
                "Conversion",
                "Follow-ups",
                "Suggestions"
            ],
            "answer": 1,
            "explanation": "Conversion là chuyển người còn do dự hoặc đã từ chối thành người đồng ý tham gia. (Nhà nghiên cứu được đào tạo bài bản sẽ làm tăng tỷ lệ phản hồi và tỷ lệ chuyển đổi)",
            "keywords": "Q: enhance response rates and persuasion | A: Conversion"
        },
        {
            "id": 72,
            "text": "The reflection on the action research cycle should be evaluated in terms of ________, quality of relationships, quality of action research process and outcomes.",
            "options": [
                "Context",
                "Attitude",
                "Motivation",
                "Beliefs",
                "Perceptions"
            ],
            "answer": 0,
            "explanation": "Đánh giá một chu trình nghiên cứu hành động cần xem bối cảnh (context), quan hệ, quá trình và kết quả",
            "keywords": "Q: evaluate action research cycle reflection | A: Context"
        },
        {
            "id": 73,
            "text": "Market research assists companies in moving in the right manner, and in this vein, companies can use the collected information in order to improve strategic decision-making and to improve customer ________.",
            "options": [
                "Metrics",
                "Satisfaction",
                "Appearance",
                "Focus"
            ],
            "answer": 1,
            "explanation": "Hiểu nhu cầu khách hàng giúp cải thiện quyết định chiến lược và mức độ hài lòng",
            "keywords": "Q: market research improves customer | A: Satisfaction"
        },
        {
            "id": 74,
            "text": "What is the first thing to do after you receive a research paper assignment?",
            "options": [
                "Think of a research question.",
                "Make an outline.",
                "Write the thesis statement."
            ],
            "answer": 0,
            "explanation": "Điều đầu tiên phải làm là xác định câu hỏi nghiên cứu. Xác định câu hỏi nghiên cứu trước giúp thu hẹp phạm vi và định hướng tìm nguồn, lập dàn ý",
            "keywords": "Q: first step research paper assignment | A: Think of a research question"
        },
        {
            "id": 75,
            "text": "Which of the following groups of words is definitely not on the Academic Word List?",
            "options": [
                "facilitate, prime, transit",
                "crash, cop, messy",
                "evolve, generate, alter",
                "dynamic, prohibit, identical"
            ],
            "answer": 1,
            "explanation": "“Crash, cop, messy” không thuộc nhóm từ của Academic Word List trong các lựa chọn",
            "keywords": "Q: not on Academic Word List | A: crash · cop · messy"
        },
        {
            "id": 76,
            "text": "Which of the following appears on the income statement?",
            "options": [
                "Cash",
                "Accounts Payable",
                "Service Revenue",
                "Retained Earnings"
            ],
            "answer": 2,
            "explanation": "Service Revenue (doanh thu cung cấp dịch vụ). Income statement là báo cáo kết quả kinh doanh, trình bày doanh thu và chi phí trong kỳ để xác định lãi hoặc lỗ. Doanh thu từ việc cung cấp dịch vụ thuộc báo cáo này.",
            "keywords": "Q: appears on income statement | A: Service Revenue"
        },
        {
            "id": 77,
            "text": "Which of the following groups of words is definitely not on the Academic Word List?",
            "options": [
                "error, alter, reject",
                "trashy, know-it-all, grouchy",
                "capable, display, incorporate",
                "locate, remove, specify"
            ],
            "answer": 1,
            "explanation": "“Trashy, know-it-all, grouchy” là những cách diễn đạt thân mật, không thuộc Academic Word List.",
            "keywords": "Q: not on Academic Word List | A: trashy · know-it-all · grouchy"
        },
        {
            "id": 78,
            "text": "Which of the following is not a reason to use a statistic in your research paper?",
            "options": [
                "to support your point",
                "some subjects depend on them",
                "to make your paper longer"
            ],
            "answer": 2,
            "explanation": "Số liệu dùng để củng cố luận điểm hoặc mô tả hiện tượng. Kéo dài bài không phải mục đích dùng số liệu.",
            "keywords": "Q: not reason to use statistic | A: make your paper longer"
        },
        {
            "id": 79,
            "text": "Which of the following internet sites would be acceptable to use when searching for sources for a research paper?",
            "options": [
                "www.google.com",
                "www.yahoo.com",
                "www.bing.com",
                "scholar.google.com"
            ],
            "answer": 3,
            "explanation": "Google Scholar là công cụ tìm kiếm tài liệu học thuật. Vẫn cần đánh giá từng nguồn tìm được.",
            "keywords": "Q: acceptable site for research sources | A: scholar.google.com"
        },
        {
            "id": 80,
            "text": "Which of the following is the most academic kind of source?",
            "options": [
                "popular sources",
                "news sources",
                "library databases"
            ],
            "answer": 2,
            "explanation": "Trong các lựa chọn của câu hỏi này, cơ sở dữ liệu thư viện là nơi tra cứu nguồn nghiên cứu chuyên ngành có hệ thống.",
            "keywords": "Q: most academic kind of source | A: library databases"
        },
        {
            "id": 81,
            "text": "Which of the following is NOT a very good search term for this topic? Topic: Gun Laws",
            "options": [
                "gun restrictions",
                "guns",
                "gun laws in the U.S.",
                "the right to own a gun"
            ],
            "answer": 1,
            "explanation": "“Guns” quá rộng, dễ trả về kết quả ngoài chủ đề luật súng. Các cụm còn lại giới hạn phạm vi tìm kiếm tốt hơn.",
            "keywords": "Q: NOT good search term Gun Laws | A: guns"
        },
        {
            "id": 82,
            "text": "Which type of scale involves the comparison of different objects? For instance, key informants may be asked to indicate if they prefer Coca Cola or Pepsi.",
            "options": [
                "Likert",
                "Semantic differential",
                "Stapel",
                "Nominal",
                "Comparative"
            ],
            "answer": 4,
            "explanation": "Chọn giữa Coca-Cola và Pepsi là so sánh trực tiếp đối tượng, thuộc thang comparative.",
            "keywords": "Q: scale involving comparison of objects | A: Comparative"
        },
        {
            "id": 83,
            "text": "According to the lecture, where is the best place to look for sources for a research paper?",
            "options": [
                "library databases",
                "Google Scholar",
                "Google"
            ],
            "answer": 0,
            "explanation": "Trong các lựa chọn của câu hỏi này, cơ sở dữ liệu thư viện là nơi tra cứu nguồn nghiên cứu chuyên ngành có hệ thống.",
            "keywords": "Q: best place for research sources | A: library databases"
        },
        {
            "id": 84,
            "text": "All of the following are questions to ask when determining the reliability of a source EXCEPT which one?",
            "options": [
                "Who wrote the source?",
                "What is the date of the source?",
                "What is the purpose of the source?",
                "How long is the source?",
                "Is the source biased?"
            ],
            "answer": 3,
            "explanation": "Độ dài không trực tiếp cho thấy một nguồn đáng tin. Nên xem tác giả, thời điểm, mục đích và thiên lệch.",
            "keywords": "Q: determining source reliability EXCEPT | A: How long is the source?"
        },
        {
            "id": 85,
            "text": "Most research papers share all of the following characteristics EXCEPT which one?",
            "options": [
                "They have considerable length.",
                "They use sources.",
                "They are complex.",
                "They are worth 150 pts."
            ],
            "answer": 3,
            "explanation": "150 điểm chỉ có thể là thang điểm của một bài tập cụ thể, không phải đặc điểm chung của bài nghiên cứu.",
            "keywords": "Q: research paper characteristics EXCEPT | A: worth 150 pts"
        },
        {
            "id": 86,
            "text": "Mail diary panels refer to information that comes from households, and such information is offered for an extended period of time. In this vein, the key informants are required to record behavior as it takes place.",
            "options": [
                "Syndicated services",
                "Mail diary panels",
                "Industrial services",
                "Audit services"
            ],
            "answer": 1,
            "explanation": "Mail diary panels yêu cầu hộ gia đình (households) ghi lại hành vi khi nó diễn ra trong một khoảng thời gian.",
            "keywords": "Q: households record behavior extended period | A: Mail diary panels"
        },
        {
            "id": 87,
            "text": "You are asked to review a survey paper. In which of the following dimensions you are not expecting the paper to be particularly strong? select one.",
            "options": [
                "Originality",
                "Significance",
                "Rigor"
            ],
            "answer": 0,
            "explanation": "Originality (tính mới). Trong câu này, survey paper là bài tổng quan nghiên cứu. Bài tổng quan chủ yếu hệ thống hóa, so sánh và tổng hợp các nghiên cứu đã công bố, nên người phản biện ít kỳ vọng bài đưa ra dữ liệu mới hoặc kết quả thực nghiệm mới.",
            "keywords": "Q: survey paper not strong dimension | A: Originality"
        },
        {
            "id": 88,
            "text": "Which of the following is not an appropriate place to use a statistic in your research paper?",
            "options": [
                "in the thesis statement",
                "as one of several statistics in a statistics paragraph",
                "as a detail to support your own point",
                "as a hook in the introduction"
            ],
            "answer": 0,
            "explanation": "In the thesis statement (trong câu luận đề). Đề hỏi vị trí không phù hợp để dùng số liệu thống kê. Câu luận đề nêu luận điểm chính của bài, còn số liệu thường được triển khai ở phần thân bài để làm bằng chứng cho luận điểm đó.",
            "keywords": "Q: not appropriate place for statistic | A: in the thesis statement"
        },
        {
            "id": 89,
            "text": "This question is about originality. When can a research result be defined as original?",
            "options": [
                "The research result was unexpected.",
                "The research result was very hard to achieve.",
                "The process through which the research led to the result is novel.",
                "The research result was not known before.",
                "The research result can lead to a useful product."
            ],
            "answer": 3,
            "explanation": "Originality hỏi kết quả có mới hay chưa từng được biết. Độ khó hoặc tính hữu ích là tiêu chí khác",
            "keywords": "Q: research result defined as original | A: research result · not known before"
        },
        {
            "id": 90,
            "text": "What is an annotated bibliography?",
            "options": [
                "It is a list of articles related to your topic, and it summarizes and evaluates these.",
                "It is a list of articles that you plan to read for your research.",
                "It is a list of articles by one author who is an expert on your topic."
            ],
            "answer": 0,
            "explanation": "Annotated bibliography gồm thông tin nguồn và chú giải tóm tắt, đánh giá hoặc nêu mức độ liên quan",
            "keywords": "Q: annotated bibliography | A: list of articles · related to your topic · summarizes and evaluates"
        },
        {
            "id": 91,
            "text": "What is a null hypothesis? Tick the correct answer.",
            "options": [
                "An obviously wrong hypothesis that does not explain a certain phenomenon.",
                "Hypothesis made by an inexperienced scientist.",
                "No hypothesis made.",
                "Hypothesis that further experiments disprove.",
                "Hypothesis framed in a negative form, which researchers try to reject to confirm a theory."
            ],
            "answer": 4,
            "explanation": "Null hypothesis (H₀) là giả thuyết không, thường phát biểu rằng không có sự khác biệt, mối liên hệ hoặc hiệu ứng. Nhà nghiên cứu dùng dữ liệu để xem có đủ bằng chứng bác bỏ H₀ hay không.",
            "keywords": "Q: null hypothesis | A: framed in a negative form · try to reject · confirm a theory"
        },
        {
            "id": 92,
            "text": "What is the purpose of an annotated bibliography?",
            "options": [
                "to help you develop your research paper",
                "to help you think of search terms for your research",
                "to give you more work to do when you have a research assignment",
                "to help you summarize and evaluate your sources"
            ],
            "answer": 3,
            "explanation": "Mục đích trực tiếp của annotated bibliography là tóm tắt và đánh giá từng nguồn.",
            "keywords": "Q: purpose of annotated bibliography | A: summarize and evaluate · your sources"
        },
        {
            "id": 93,
            "text": "Which of the following best describes the nature of a scientific theory? (Choose one)",
            "options": [
                "Must always be described as a set of mathematical formulae.",
                "Is valid if a majority vote of researchers approves it.",
                "Must be stated as an absolute truth. It is guaranteed that it will never be falsified by further experiments.",
                "Is guaranteed to be unfalsifiable when it is published.",
                "Is valid until further findings disprove it."
            ],
            "answer": 4,
            "explanation": "Lý thuyết khoa học có thể bị bác bỏ (disprove) hoặc điều chỉnh nếu có bằng chứng mới thích hợp",
            "keywords": "Q: nature of scientific theory | A: valid until · further findings disprove it"
        },
        {
            "id": 94,
            "text": "Which of the following statements about research are valid?",
            "options": [
                "Research is only inspired by practical problems observed in the physical world.",
                "Research has to be purely speculative, disconnected from practical concerns that would only be distractions.",
                "Research may generate new knowledge. New knowledge may generate innovations that may favor progress of society.",
                "Research does not require other investments than salaries for researchers.",
                "Research is only a hobby of talented individuals, who can afford investing their time and effort in it."
            ],
            "answer": 2,
            "explanation": "Nghiên cứu có thể tạo kiến thức mới. Kiến thức đó có thể hỗ trợ đổi mới và tiến bộ xã hội.",
            "keywords": "Q: valid statements about research | A: generate new knowledge · generate innovations · progress of society"
        },
        {
            "id": 95,
            "text": "Which of the following would be the most effective thesis statement for a research paper?",
            "options": [
                "The tooth fairy and Santa Claus are imaginary characters for children.",
                "The U.S. government should require that all companies pay men and women the same amount of money for equal work.",
                "It's hotter in the oceans now than it was a few years ago, so something should be done about climate change.",
                "Terrorism is really awful, so governments should prevent it."
            ],
            "answer": 1,
            "explanation": "Câu này nêu một luận điểm rõ ràng, cụ thể và có thể tranh luận. Người viết đề xuất chính phủ Mỹ nên yêu cầu tất cả công ty trả lương như nhau cho nam và nữ khi họ làm công việc ngang nhau. Các đáp án A, C và D sai vì văn phong chưa phù hợp với bài nghiên cứu, câu không có chủ đề.",
            "keywords": "Q: most effective thesis statement | A: U.S. government should require · pay men and women · same amount · equal work"
        },
        {
            "id": 96,
            "text": "Which of the following statements correctly describe soundness and completeness of a theory? (choose two answers)",
            "options": [
                "Ideally, a theory should be both sound and complete.",
                "A theory for a given phenomenon is complete if all its predictions are possible manifestations of the phenomenon.",
                "A theory for a given phenomenon is sound if all its predictions are possible manifestations of the phenomenon.",
                "A complete theory for a given phenomenon can predict impossible manifestations.",
                "A theory for a given phenomenon is complete if it predicts all the possible manifestations."
            ],
            "answer": 2,
            "explanation": "Soundness loại các dự đoán không hợp lệ. Completeness đòi hỏi bao quát mọi trường hợp hợp lệ. A là nhận xét chung, còn C và E nêu định nghĩa",
            "keywords": "Q: soundness and completeness of theory | A: sound · all its predictions are possible · complete · predicts all the possible manifestations",
            "answers": [
                2,
                4
            ]
        },
        {
            "id": 97,
            "text": "Which of the following statements about the distinction between basic and applied research are acceptable?",
            "options": [
                "The spectrum between basic and applied research is continuous, and a researcher may engage in both kinds of research during his/her work.",
                "Applied research is a less valuable (and prestigious) kind of research than basic research.",
                "Basic research inevitably leads to discoveries that can then be transformed by applied research into practical industrial innovations.",
                "Basic research only requires \"paper and pencil.\" No special equipment is needed.",
                "Basic research is so fundamentally different from applied research that a researcher has to specialize and choose between the two upfront."
            ],
            "answer": 0,
            "explanation": "Nghiên cứu cơ bản (basic research) nhằm mở rộng hiểu biết, còn nghiên cứu ứng dụng (applied research) nhằm giải quyết vấn đề thực tiễn. Hai loại nằm trên một phổ liên tục, nên một nhà nghiên cứu có thể làm cả hai.",
            "keywords": "Q: basic and applied research distinction | A: spectrum · continuous · engage in both kinds"
        },
        {
            "id": 98,
            "text": "Among the following statements, which properly describes the scientific method, originated in the 17th century by scientists like Galileo, Newton, and others.",
            "options": [
                "The method requires explaining the natural phenomenon under study avoiding the use of mathematics.",
                "The method consists of observing a natural phenomenon under study, postulating a theory that explains it, and devising carefully chosen experiments to confirm or disprove the theory.",
                "The method is based on validation of a theory by randomly generated experiments.",
                "The method is purely theoretical, and does not require any experiments.",
                "The method assures that a certain theory explaining a natural phenomenon is valid (i.e., it is an undisputable truth) after carefully chosen experiments confirm it."
            ],
            "answer": 1,
            "explanation": "Phương pháp khoa học bắt đầu bằng việc quan sát hiện tượng (observing a natural phenomenon), sau đó đề xuất một lý thuyết để giải thích (postulating a theory) và thiết kế thí nghiệm có chủ đích để kiểm tra lý thuyết (devising carefully chosen experiments). Kết quả có thể ủng hộ lý thuyết hoặc cho thấy cần sửa đổi nó.",
            "keywords": "Q: scientific method description | A: observing a natural phenomenon · postulating a theory · carefully chosen experiments · confirm or disprove"
        },
        {
            "id": 99,
            "text": "A scientific theory... (tick one)",
            "options": [
                "Must always be described as a set of mathematical formulae.",
                "Is valid if a majority vote of researchers approves it.",
                "Must be stated as an absolute truth. It is guaranteed that it will never be falsified by further experiments.",
                "Is guaranteed to be unfalsifiable when it is published.",
                "Is valid until further findings disprove it."
            ],
            "answer": 4,
            "explanation": "Lý thuyết khoa học có thể bị bác bỏ hoặc điều chỉnh nếu có bằng chứng mới thích hợp",
            "keywords": "Q: scientific theory | A: valid until · further findings disprove it"
        },
        {
            "id": 100,
            "text": "This question is about significance. When can a research result be defined as significant?",
            "options": [
                "The research result was not known before.",
                "The research that produced the result required very substantial funding.",
                "The research result was unexpected.",
                "The research result may be used by other researchers to advance their research.",
                "The research result may lead to an improvement of a certain practical process, which reduces its cost and improves its performance."
            ],
            "answer": 3,
            "explanation": "D thể hiện đóng góp cho nghiên cứu tiếp theo. E thể hiện giá trị thực tiễn. Cả hai đều là biểu hiện của significance (tầm quan trọng)",
            "keywords": "Q: research result defined as significant | A: used by other researchers · advance their research · practical process · reduces its cost",
            "answers": [
                3,
                4
            ]
        },
        {
            "id": 101,
            "text": "Tick one or more of the following statements, which properly describes the scientific method, originated in the 17th century by scientists like Galileo, Newton, and others.",
            "options": [
                "The method requires explaining the natural phenomenon under study avoiding the use of mathematics.",
                "The method consists of observing a natural phenomenon under study, postulating a theory that explains it, and devising carefully chosen experiments to confirm or disprove the theory.",
                "The method is based on validation of a theory by randomly generated experiments.",
                "The method is purely theoretical, and does not require any experiments.",
                "The method assures that a certain theory explaining a natural phenomenon is valid (i.e., it is an undisputable truth) after carefully chosen experiments confirm it."
            ],
            "answer": 1,
            "explanation": "Phương pháp khoa học bắt đầu bằng việc quan sát hiện tượng (observing a natural phenomenon), sau đó đề xuất một lý thuyết để giải thích (postulating a theory) và thiết kế thí nghiệm có chủ đích để kiểm tra lý thuyết (devising carefully chosen experiments). Kết quả có thể ủng hộ lý thuyết hoặc cho thấy cần sửa đổi nó.",
            "keywords": "Q: scientific method description | A: observing a natural phenomenon · postulating a theory · carefully chosen experiments · confirm or disprove"
        }
    ];
    global.QUIZ_BANKS = global.QUIZ_BANKS || {};
    global.QUIZ_BANKS["enw"] = bank;
})(typeof window !== "undefined" ? window : globalThis);
