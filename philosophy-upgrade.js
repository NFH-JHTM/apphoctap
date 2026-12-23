const newPhilosophyQuestions = [
  [0, 'Cặp nào phân biệt đúng vai trò của Hêghen và Phoiơbắc đối với tiền đề lý luận của triết học Mác?', [
    ['Hêghen: duy vật nhân bản. Phoiơbắc: biện chứng duy tâm.', 'Phương án đảo hai đóng góp.'],
    ['Hêghen: biện chứng duy tâm. Phoiơbắc: chủ nghĩa duy vật.', null],
    ['Hêghen: biện chứng chất phác. Phoiơbắc: chủ nghĩa duy tâm.', 'Hêghen xây dựng phép biện chứng trên lập trường duy tâm. Phoiơbắc phê phán lập trường đó.'],
    ['Hêghen: duy tâm chủ quan. Phoiơbắc: duy vật biện chứng.', 'Hêghen gắn với duy tâm khách quan. Chủ nghĩa duy vật của Phoiơbắc chưa phải duy vật biện chứng.'],
  ], 'Mác và Ăngghen tiếp thu có phê phán hạt nhân biện chứng ở Hêghen và các yếu tố duy vật ở Phoiơbắc.'],
  [0, 'Nếu đề hỏi phần “con người có thể biết thế giới đến mức nào”, nó đang hướng vào nội dung nào?', [
    ['Bản thể luận về cái có trước', 'Mặt này xác định quan hệ có trước, có sau và quyết định.'],
    ['Phương pháp luận về hành động', 'Hành động là nội dung thực tiễn. Câu hỏi nhấn vào khả năng nhận thức.'],
    ['Giá trị luận về mục tiêu sống', 'Đề không hỏi về tiêu chuẩn giá trị hay mục đích sống.'],
    ['Mặt nhận thức luận của triết học', null],
  ], 'Từ khóa “có thể biết” chuyển trọng tâm sang khả năng nhận thức thế giới.'],
  [0, 'Tư tưởng coi sự biến đổi bắt nguồn từ sự tương tác giữa các mặt bên trong khác với cách nhìn nào?', [
    ['Xét sự vật như một thực thể cô lập và ổn định', null],
    ['Xét quá trình hình thành và thay đổi của sự vật', 'Xem xét quá trình và biến đổi phù hợp với cách nhìn biện chứng.'],
    ['Xét sự phụ thuộc của sự vật vào điều kiện tác động', 'Xem xét điều kiện là một phần của phân tích biện chứng.'],
    ['Xét sự thống nhất và xung đột giữa các mặt đối lập', 'Đây là cách đi sâu vào động lực bên trong của biến đổi.'],
  ], 'Cách nhìn siêu hình nhấn vào sự cô lập và ổn định, còn tư duy biện chứng xét sự vật trong mối liên hệ và vận động.'],
  [0, 'Một nhóm dùng các quan niệm chung về thế giới làm căn cứ xây dựng cách nghiên cứu. Họ đang phát huy trực tiếp chức năng nào của triết học?', [
    ['Thế giới quan', 'Thế giới quan là cơ sở định hướng nhận định. Đề nhấn vào việc xây dựng cách tiến hành nghiên cứu.'],
    ['Nhận thức cảm tính', 'Nhận thức cảm tính liên quan sự tác động trực tiếp của đối tượng lên giác quan.'],
    ['Phương pháp luận', null],
    ['Khái quát kinh nghiệm', 'Khái quát trải nghiệm có thể góp vào nghiên cứu, nhưng đề hỏi vai trò định hướng phương pháp.'],
  ], 'Thế giới quan định hướng cách nhìn. Phương pháp luận định hướng cách đặt vấn đề và hành động.'],
  [0, 'Hai người cùng thừa nhận thế giới có thể được nhận thức, nhưng một người cho vật chất có trước, người kia cho tinh thần có trước. Họ thống nhất ở đâu?', [
    ['Thống nhất ở cả hai mặt của vấn đề cơ bản', 'Họ không thống nhất về cái có trước.'],
    ['Thống nhất ở mặt thứ hai của vấn đề cơ bản', null],
    ['Thống nhất ở mặt thứ nhất của vấn đề cơ bản', 'Mặt thứ nhất hỏi cái nào có trước, quyết định cái nào.'],
    ['Thống nhất ở loại phương pháp xem xét sự vật', 'Tình huống chưa cho biết họ dùng cách nhìn biện chứng hay siêu hình.'],
  ], 'Hai người đều thuộc lập trường thừa nhận khả năng nhận thức về mặt thứ hai, dù khác lập trường về mặt thứ nhất.'],

  [1, 'Nói “cơ thể chạy bộ” và “nhịp tim thay đổi” trong cùng một tình huống giúp phân biệt hai phương diện vận động nào?', [
    ['Hóa học và vận động xã hội', 'Ví dụ không nói đến quan hệ xã hội hay trực tiếp nêu một biến đổi hóa học.'],
    ['Vật lý và vận động xã hội', 'Nhịp tim được xét như hoạt động sinh lý của cơ thể sống.'],
    ['Sinh học và vận động xã hội', 'Chạy cùng người khác có thể có mặt xã hội, nhưng đề chỉ xét sự dịch chuyển của cơ thể.'],
    ['Cơ học và vận động sinh học', null],
  ], 'Sự dịch chuyển vị trí được xét ở phương diện cơ học. Hoạt động điều chỉnh nhịp tim được xét ở phương diện sinh học.'],
  [1, 'Một máy ảnh chụp cái cây, còn người quan sát liên hệ hình ảnh với kinh nghiệm rồi đưa ra bản thiết kế. Điểm riêng của ý thức thể hiện ở đâu?', [
    ['Tái tạo một số dấu hiệu của đối tượng tác động', 'Sự tái tạo dấu hiệu cũng có thể gặp ở dạng phản ánh vật lý.'],
    ['Tiếp nhận tác động từ thế giới khách quan', 'Tiếp nhận tác động không phải đặc điểm riêng của nhận thức có ý thức.'],
    ['Xử lý thông tin và hình thành ý tưởng mới', null],
    ['Lưu lại dấu vết của tác động ở phương tiện ghi', 'Việc lưu dấu vết có thể xảy ra ở máy ảnh mà không cần hoạt động ý thức.'],
  ], 'Điểm cần nhận ra là phản ánh năng động và sáng tạo, thể hiện ở việc xử lý kinh nghiệm và hình dung cái mới.'],
  [1, 'Sau khi có số liệu mới, nhóm đổi thiết kế rồi chế tạo mẫu mới. Số liệu buộc nhóm đổi suy nghĩ, còn việc chế tạo làm thay đổi mẫu. Thứ tự quan hệ nào rõ nhất?', [
    ['Vật chất quy định ý thức, rồi ý thức tác động qua thực tiễn', null],
    ['Ý thức tác động qua thực tiễn, rồi vật chất quy định ý thức', 'Phương án đảo trình tự hai vế của câu.'],
    ['Ý thức tạo dữ kiện, rồi dữ kiện tự thay đổi mẫu', 'Thoạt đầu số liệu phản ánh điều kiện thực tế. Về sau cần hoạt động chế tạo.'],
    ['Điều kiện vật chất tác động ở cả hai bước độc lập với ý thức', 'Bước chế tạo có định hướng của thiết kế đã được sửa đổi.'],
  ], 'Đi từ dữ kiện khách quan đến thay đổi thiết kế, rồi từ thiết kế qua lao động đến mẫu vật mới.'],
  [1, 'Đo nhiệt độ bằng thiết bị thay vì cảm nhận trực tiếp. Từ góc độ định nghĩa vật chất, điều đó minh họa ý nào?', [
    ['Đối tượng chỉ tồn tại khi giác quan tác động trực tiếp', 'Đối tượng tồn tại độc lập với cách con người nhận biết nó.'],
    ['Thực tại khách quan có thể được nhận biết gián tiếp', null],
    ['Số đo làm phát sinh đối tượng cần được nhận biết', 'Thiết bị cung cấp dấu hiệu để nhận biết, không vì thế mà tạo ra đối tượng.'],
    ['Dữ kiện qua thiết bị nằm ngoài quá trình nhận thức', 'Công cụ là một phương tiện mở rộng khả năng nhận thức của con người.'],
  ], 'Tồn tại độc lập với cảm giác vẫn có thể đồng thời được nhận thức qua công cụ và suy luận.'],
  [1, 'Một đoàn tàu giữ nguyên khoảng cách với tàu bên cạnh nhưng cả hai đều chuyển động so với sân ga. Điểm nào cần nhớ?', [
    ['Đứng im là trạng thái tuyệt đối khi hai tàu cùng tốc độ', 'Cùng tốc độ chỉ xác lập trạng thái tương đối khi lấy tàu bên cạnh làm mốc.'],
    ['Đứng im và vận động tách rời theo từng vật thể', 'Cùng một vật có thể đứng im ở quan hệ này và vận động ở quan hệ khác.'],
    ['Đứng im là tương đối, phụ thuộc quan hệ đang xét', null],
    ['Vận động biến mất khi đổi cách chọn vật mốc', 'Chọn mốc thay đổi cách mô tả chuyển động cơ học, không làm mất vận động nói chung.'],
  ], 'Xét đứng im cần nói rõ quan hệ và điều kiện. Đây là trạng thái tương đối, tạm thời trong vận động.'],

  [2, 'Một quy trình mới giúp tăng năng suất. Sau đó, chính năng suất mới cho phép tăng quy mô thực hiện. Vế sau minh họa chiều nào của quy luật lượng – chất?', [
    ['Lượng tích lũy làm nảy sinh chất mới', 'Đây là chiều thường gặp ở giai đoạn trước khi có chất mới.'],
    ['Độ giữ cho chất ổn định khi lượng thay đổi', 'Vế sau cho thấy trạng thái mới đã xuất hiện và tác động đến lượng.'],
    ['Điểm nút bắt đầu quá trình đổi chất', 'Điểm nút là ngưỡng, không phải tác động của chất mới sau đó.'],
    ['Chất mới tác động trở lại quy mô của lượng', null],
  ], 'Quy luật có hai chiều. Khi chất mới đã hình thành, nó có thể làm thay đổi quy mô hoặc nhịp độ phát triển của lượng.'],
  [2, 'Một thuộc tính lúc đầu chỉ có ở một giống cây, sau nhiều vụ được nhân rộng xuất hiện ở nhiều giống. Quan hệ nào được minh họa?', [
    ['Cái đơn nhất có thể chuyển hóa thành cái chung', null],
    ['Cái chung luôn chuyển hóa thành cái đơn nhất', 'Đề mô tả từ cá biệt đến phổ biến hơn, theo chiều ngược lại.'],
    ['Cái riêng tồn tại bên ngoài mọi cái chung', 'Cây riêng vẫn có các đặc điểm chung và đặc điểm đơn nhất.'],
    ['Cái chung không thay đổi khi điều kiện biến đổi', 'Sự nhân rộng trong ví dụ đã làm thay đổi phạm vi lặp lại của thuộc tính.'],
  ], 'Sự chuyển hóa giữa cái đơn nhất và cái chung cần các điều kiện thích hợp.'],
  [2, 'Hai kế hoạch đều khả thi trên giấy. Phương án nào vận dụng đúng cặp khả năng – hiện thực để đưa một kế hoạch vào đời sống?', [
    ['Chọn phương án có kết quả dự kiến lớn nhất', 'Mức kết quả dự kiến chưa cho biết có đủ điều kiện để đạt được.'],
    ['Xác định và tạo điều kiện để phương án được thực hiện', null],
    ['Xem kế hoạch đã được chấp thuận là kết quả cuối cùng', 'Chấp thuận là một điều kiện có thể cần. Hiện thực hóa còn đòi hỏi hoạt động thực tế.'],
    ['Ưu tiên phương án đã được mô tả đầy đủ nhất', 'Mô tả tốt hỗ trợ triển khai nhưng không thay thế các nguồn lực cần thiết.'],
  ], 'Tìm điều kiện cần, chủ động tạo điều kiện và tổ chức hoạt động là cách biến khả năng thành hiện thực.'],
  [2, 'Trong một thử nghiệm, việc trực tiếp nhận thấy bề mặt mẫu nóng là gì nếu chỉ xét thuộc tính nhiệt?', [
    ['Tri giác về toàn bộ mẫu', 'Tri giác cho hình ảnh tương đối toàn vẹn, qua nhiều thuộc tính.'],
    ['Biểu tượng về hình ảnh của mẫu', 'Biểu tượng tái hiện đối tượng khi không còn kích thích trực tiếp.'],
    ['Cảm giác về nhiệt của mẫu', null],
    ['Phán đoán về nguyên nhân tạo nhiệt', 'Đề chưa nêu kết luận về nguyên nhân. Đây là tiếp nhận một thuộc tính.'],
  ], 'Cảm giác phản ánh từng thuộc tính riêng lẻ khi đối tượng đang tác động trực tiếp vào giác quan.'],
  [2, 'Một kết quả phù hợp với dự đoán ở điều kiện A. Nhóm kết luận nó đúng cả trong mọi điều kiện B chưa kiểm tra. Câu nào đánh giá sát nhất?', [
    ['Mở rộng phạm vi kết luận khi chưa đủ dữ kiện', null],
    ['Phủ nhận thực tiễn có thể góp phần kiểm tra tri thức', 'Nhóm đã dùng kết quả thử. Sai ở phạm vi kết luận, không ở việc dùng thực tiễn.'],
    ['Thừa nhận kết luận chỉ đúng theo ý kiến chủ quan', 'Nhóm không giới hạn vào ý kiến cá nhân, mà khái quát quá rộng từ dữ kiện.'],
    ['Đã chứng minh đầy đủ tính tuyệt đối của tri thức', 'Một kết quả phù hợp ở A chưa đủ để khẳng định cho mọi B.'],
  ], 'Kết luận đúng cần được đặt trong điều kiện cụ thể. Muốn mở rộng phạm vi phải có căn cứ bổ sung.'],

  [3, 'Máy móc mới làm thay đổi cách lao động. Sau đó, doanh nghiệp điều chỉnh quy chế phân công và trả công. Chiều tác động ban đầu được minh họa là gì?', [
    ['Quan hệ sản xuất tác động trở lại lực lượng sản xuất', 'Chiều trở lại được xét khi cơ chế quản lý, phân phối ảnh hưởng năng lực sản xuất.'],
    ['Kiến trúc thượng tầng quyết định cơ sở hạ tầng', 'Quy chế phân công và trả công trong sản xuất gợi các mặt của quan hệ sản xuất.'],
    ['Lực lượng sản xuất thúc đẩy điều chỉnh quan hệ sản xuất', null],
    ['Ý thức xã hội quyết định sự đổi mới công cụ sản xuất', 'Ví dụ bắt đầu từ việc thay máy và đổi cách lao động.'],
  ], 'Máy móc thuộc lực lượng sản xuất. Phân công và trả công gợi tổ chức quản lý và phân phối trong quan hệ sản xuất.'],
  [3, 'Một quan niệm mới tiếp tục dùng các yếu tố phù hợp của tư tưởng cũ trong hoàn cảnh đã đổi. Đó là biểu hiện nào của ý thức xã hội?', [
    ['Tính kế thừa trong quá trình phát triển', null],
    ['Khả năng lạc hậu so với tồn tại xã hội', 'Lạc hậu là yếu tố cũ tồn tại dai dẳng. Ví dụ nói đến chọn lọc để phát triển quan niệm mới.'],
    ['Khả năng vượt trước tồn tại xã hội', 'Vượt trước gắn với dự báo, còn đề nhấn vào tiếp thu từ giai đoạn trước.'],
    ['Sự tác động trở lại tồn tại xã hội', 'Tình huống chưa nêu việc tư tưởng thay đổi điều kiện vật chất.'],
  ], 'Kế thừa là chọn lọc, sử dụng và phát triển các yếu tố tư tưởng được hình thành trước đó.'],
  [3, 'Muốn xác định quan hệ sản xuất nào giữ vị trí chủ đạo trong cơ sở hạ tầng, trước hết cần phân biệt với những nhóm nào?', [
    ['Các quan hệ về sở hữu và tổ chức quản lý', 'Đây là các mặt của quan hệ sản xuất, chưa phải cách phân nhóm theo vị trí trong cơ cấu.'],
    ['Quan hệ sản xuất tàn dư và mầm mống', null],
    ['Các thiết chế nhà nước và quan điểm pháp luật', 'Đây là các thành phần của kiến trúc thượng tầng.'],
    ['Công cụ lao động và đối tượng lao động', 'Hai yếu tố này thuộc tư liệu sản xuất.'],
  ], 'Cơ sở hạ tầng có thể gồm quan hệ sản xuất thống trị, tàn dư và mầm mống. Quan hệ thống trị giữ vị trí chủ đạo.'],
  [3, 'Cách thức tiến hành sản xuất vật chất thay đổi, nhưng điều kiện địa lý và quy mô dân số vẫn ổn định. Yếu tố tồn tại xã hội nào thay đổi trực tiếp?', [
    ['Ý thức xã hội trong lĩnh vực sản xuất', 'Đề nói hình thức sản xuất thực tế thay đổi, không chỉ đổi quan điểm.'],
    ['Điều kiện sinh hoạt dân cư xét theo dân số', 'Ví dụ cho biết quy mô dân số ổn định.'],
    ['Điều kiện tự nhiên và địa lý', 'Ví dụ cho biết điều kiện địa lý ổn định.'],
    ['Phương thức sản xuất trong đời sống vật chất', null],
  ], 'Phương thức sản xuất vật chất, điều kiện tự nhiên và dân số đều liên quan tồn tại xã hội, nhưng đề xác định chỉ nhóm đầu thay đổi.'],
  [3, 'Trong ví dụ một cộng đồng cùng tổ chức lại sản xuất, cá nhân có sáng kiến đưa ra phương án, còn cộng đồng trực tiếp biến nó thành hiện thực. Cách đọc nào sát nhất?', [
    ['Cá nhân đề xuất nên họ thay thế vai trò của quần chúng', 'Sáng kiến là một đóng góp. Cộng đồng mới là lực lượng trực tiếp biến phương án thành hoạt động rộng rãi.'],
    ['Cá nhân có thể khởi xướng, quần chúng là lực lượng quyết định', null],
    ['Quần chúng có vai trò quyết định nên sáng kiến cá nhân không có tác động', 'Sáng kiến và tổ chức của cá nhân có thể thúc đẩy hoạt động chung.'],
    ['Điều kiện kinh tế tự tạo ra biến đổi, không cần hoạt động thực tiễn', 'Ví dụ mô tả con người chủ động tổ chức và thực hiện quá trình biến đổi.'],
  ], 'Phân biệt đóng góp khởi xướng, định hướng của cá nhân với vai trò quyết định của hoạt động quần chúng.'],
];

const philosophyExamTips = [
  ['Khoanh từ đổi nghĩa', 'Đọc lại các chữ “sai”, “trực tiếp”, “chủ yếu” và “cơ bản” trước khi nhìn A–D.',
    'Ví dụ: “quy luật chỉ ra cách thức” chọn lượng – chất. Đổi “cách thức” thành “nguồn gốc” thì chọn mâu thuẫn.'],
  ['Vẽ mũi tên trước khi chọn', 'Ghi nhanh cái nào quyết định và cái nào tác động trở lại. Với một câu kể hai sự kiện, đọc đúng thứ tự đề nêu.',
    'Ví dụ: máy móc đổi → cách phân công đổi là lực lượng sản xuất đặt yêu cầu điều chỉnh quan hệ sản xuất.'],
  ['Chốt phạm trù từ chi tiết của đề', 'Nhẩm định nghĩa một dòng rồi gắn với đúng chi tiết đang được hỏi.',
    'Ví dụ: đun nước, khoảng chưa đổi chất là độ. Ngưỡng sôi là điểm nút. Chuyển pha là bước nhảy.'],
  ['Loại đáp án đúng nhưng lệch câu hỏi', 'Tự hỏi phương án đang trả lời về nguồn gốc, đặc trưng hay cách vận dụng.',
    'Ví dụ: bộ óc là điều kiện tự nhiên của ý thức. Nếu câu hỏi nói nguồn gốc xã hội, chọn lao động và ngôn ngữ.'],
];
