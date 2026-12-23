const lawLectureFolder = 'https://drive.google.com/drive/folders/1qhjvG8ip9NsctAlcHwgITX7pA1Nlld1G';

// Numbered in the order of the SP1007 learning outcomes.
const lawTheory = [
  {
    title: 'Nhà nước và pháp luật',
    focus: 'Nhận ra dấu hiệu của Nhà nước, vai trò từng cơ quan và ba phần của quy phạm pháp luật.',
    references: [5, 9],
    sections: [
      ['Nhà nước hình thành và vận hành ra sao?', [
        ['Nguồn gốc', 'Theo cách tiếp cận duy vật lịch sử, phát triển sản xuất, tư hữu và phân hóa giai cấp là những tiền đề xã hội dẫn đến sự ra đời của Nhà nước.'],
        ['Dấu hiệu', 'Có quyền lực công và bộ máy quản lý chuyên biệt, quản lý dân cư theo lãnh thổ, có chủ quyền, ban hành pháp luật và thu thuế để duy trì hoạt động.'],
        ['Phân biệt khi làm bài', 'Chức năng là việc Nhà nước thực hiện, như quản lý đối nội hoặc đối ngoại. Bộ máy là hệ thống cơ quan thực hiện các chức năng đó. Hình thức nhà nước xét chính thể, cấu trúc và chế độ chính trị.'],
      ]],
      ['Bộ máy nhà nước Việt Nam', [
        ['Nguyên tắc', 'Quyền lực nhà nước thuộc về Nhân dân và thống nhất. Các cơ quan có sự phân công, phối hợp và kiểm soát trong việc thực hiện quyền lập pháp, hành pháp và tư pháp.'],
        ['Làm luật, công bố, thi hành', 'Quốc hội thực hiện lập hiến và lập pháp. Chủ tịch nước đứng đầu Nhà nước và công bố Hiến pháp, luật, pháp lệnh. Chính phủ thực hiện hành pháp và tổ chức thi hành.'],
        ['Xét xử và công tố', 'Tòa án xét xử, thực hiện quyền tư pháp. Viện kiểm sát thực hành quyền công tố và kiểm sát hoạt động tư pháp.'],
        ['Chính quyền địa phương', 'Theo Hiến pháp sửa đổi năm 2025, các đơn vị hành chính tổ chức thành hai cấp, gồm cấp tỉnh và các đơn vị dưới cấp tỉnh do luật định.'],
      ]],
      ['Nguồn gốc, thuộc tính và hình thức pháp luật', [
        ['Nguồn gốc', 'Gắn với quá trình hình thành Nhà nước. Quy tắc có thể do Nhà nước đặt ra hoặc thừa nhận và bảo đảm thực hiện.'],
        ['Thuộc tính', 'Tính quy phạm phổ biến thể hiện ở quy tắc xử sự chung. Tính xác định về hình thức giúp nhận biết quy tắc rõ ràng. Nhà nước bảo đảm thực hiện pháp luật.'],
        ['Hình thức', 'Phân biệt văn bản quy phạm pháp luật, tập quán pháp và án lệ. Văn bản quy phạm chứa quy tắc chung, khác quyết định giải quyết riêng một vụ việc.'],
      ]],
      ['Ba phần của quy phạm pháp luật', [
        ['Giả định', 'Ai và trong hoàn cảnh nào. Ví dụ “khi đến hạn trả nợ”.'],
        ['Quy định', 'Chủ thể phải, được hoặc không được làm gì. Ví dụ “bên vay phải hoàn trả khoản tiền”.'],
        ['Chế tài', 'Hậu quả pháp lý bất lợi khi vi phạm quy định. Ba phần có thể nằm ở những điều khoản khác nhau.'],
      ]],
    ],
  },
  {
    title: 'Hình sự, tố tụng và phòng, chống tham nhũng',
    focus: 'Đọc tình huống để nhận diện tội danh, xác định khung và loại tội phạm, rồi xét thẩm quyền, trình tự xét xử và hình phạt.',
    references: [1, 7, ['Bộ luật Tố tụng hình sự · VBHN 172/2026', 'https://vanban.chinhphu.vn/?docid=219888&pageid=27160'], ['Nghị quyết sửa đổi hướng dẫn về án treo · 01/2022/NQ-HĐTP', 'https://congbao.chinhphu.vn/van-ban/nghi-quyet-so-01-2022-nq-hdtp-37115.htm']],
    sections: [
      ['Dấu hiệu và cấu thành tội phạm', [
        ['Dấu hiệu', 'Xét hành vi nguy hiểm cho xã hội được Bộ luật Hình sự quy định, có lỗi, do chủ thể chịu trách nhiệm hình sự thực hiện và xâm phạm quan hệ được luật bảo vệ.'],
        ['Bốn yếu tố', 'Khách thể là quan hệ bị xâm phạm. Mặt khách quan là biểu hiện bên ngoài. Chủ thể là người hoặc pháp nhân thương mại trong trường hợp luật định. Mặt chủ quan gồm lỗi và các dấu hiệu như mục đích, động cơ khi có liên quan.'],
        ['Đọc dấu hiệu lỗi', 'Mong hậu quả là cố ý trực tiếp. Thấy trước và để mặc là cố ý gián tiếp. Thấy trước nhưng tin tránh được là vô ý vì quá tự tin. Không thấy trước dù phải và có thể thấy là vô ý do cẩu thả. Điều 10–11.'],
      ]],
      ['Nhận diện tội danh và phân loại tội phạm', [
        ['Tội danh → khung → loại', 'Chọn tội danh theo hành vi, lỗi và các dấu hiệu luật quy định. Sau đó chọn đúng khoản dựa trên dữ kiện định khung, chẳng hạn giá trị tài sản. Cuối cùng lấy mức cao nhất của khung đó để phân loại. Một tội danh có thể có nhiều khung, thuộc các loại khác nhau.'],
        ['Trộm cắp, cướp giật, cướp, cưỡng đoạt', 'Xem cách tài sản rời người quản lý. Lấy lén gợi trộm cắp. Giật công khai và bất ngờ gợi cướp giật. Dùng vũ lực, đe dọa dùng vũ lực ngay tức khắc hoặc làm nạn nhân không thể chống cự nhằm chiếm đoạt gợi cướp. Đe dọa sẽ dùng vũ lực hoặc uy hiếp tinh thần để chiếm đoạt cần đối chiếu tội cưỡng đoạt. Điều 168, 170, 171 và 173 BLHS.'],
        ['Lừa đảo, lạm dụng tín nhiệm và nợ quá hạn', 'Vẽ mốc gian dối, giao tài sản và chiếm đoạt. Nếu gian dối khiến người bị hại giao tài sản, xét Điều 174. Nếu ban đầu nhận tài sản qua vay, mượn, thuê hoặc hợp đồng rồi mới có hành vi chiếm đoạt theo luật, xét Điều 175. Quá hạn thanh toán là dữ kiện cần làm rõ cùng mục đích sử dụng tài sản, khả năng trả và hành vi của người nhận tài sản.'],
        ['Ngưỡng Điều 9', 'Với mức cao nhất là tù có thời hạn, đến 3 năm là ít nghiêm trọng, trên 3 đến 7 năm là nghiêm trọng, trên 7 đến 15 năm là rất nghiêm trọng, trên 15 đến 20 năm là đặc biệt nghiêm trọng. Khung có mức cao nhất là phạt tiền hoặc cải tạo không giam giữ thuộc nhóm ít nghiêm trọng. Khung có mức cao nhất là tù chung thân hoặc tử hình thuộc nhóm đặc biệt nghiêm trọng.'],
      ]],
      ['Giai đoạn thực hiện và tố tụng hình sự', [
        ['Giai đoạn', 'Chuẩn bị là tạo điều kiện thực hiện. Chưa đạt là đã cố ý thực hiện nhưng không đến cùng do nguyên nhân ngoài ý muốn. Hoàn thành là đã đủ dấu hiệu của cấu thành tội phạm tương ứng.'],
        ['Tự ý nửa chừng chấm dứt', 'Tự dừng dù không có gì cản trở. Có thể được miễn trách nhiệm về tội định phạm, nhưng vẫn xét hành vi đã thực hiện nếu đủ cấu thành tội khác. Điều 14–16.'],
        ['Tố tụng', 'Nhớ trình tự khái quát khởi tố → điều tra → truy tố → xét xử. Trách nhiệm chứng minh tội phạm thuộc cơ quan có thẩm quyền tiến hành tố tụng. Người bị buộc tội có quyền nhưng không buộc phải chứng minh mình vô tội.'],
      ]],
      ['Xét xử sơ thẩm và phúc thẩm', [
        ['Ai truy tố, ai xét xử?', 'Viện kiểm sát quyết định truy tố và thực hành quyền công tố tại phiên tòa. Hội đồng xét xử của Tòa án thẩm tra chứng cứ, nghe tranh luận, nghị án và tuyên án. Xét thủ tục phiên tòa và nghị án tại Điều 306–327 BLTTHS.'],
        ['Tòa nào xét xử sơ thẩm?', 'Kiểm tra thẩm quyền theo cấp và theo lãnh thổ. Tòa án nhân dân khu vực có thể xét xử cả tội đặc biệt nghiêm trọng có khung cao nhất đến 20 năm tù. Kiểm tra riêng các trường hợp thuộc Tòa án cấp tỉnh hoặc Tòa án quân sự. Về lãnh thổ, thông thường chọn Tòa nơi thực hiện tội phạm. Nếu thực hiện ở nhiều nơi hoặc không rõ nơi thực hiện, xét Tòa nơi kết thúc điều tra. Điều 268–273 BLTTHS.'],
        ['Giới hạn và chứng cứ', 'Tòa có thể xét xử theo khoản khác trong cùng điều luật hoặc về tội khác bằng hoặc nhẹ hơn tội đã truy tố. Muốn xét xử về tội danh nặng hơn, áp dụng thủ tục tại khoản 3 Điều 298. Hội đồng xét xử nghị án dựa trên chứng cứ, tài liệu đã được thẩm tra tại phiên tòa. Lời nhận tội không thể là chứng cứ duy nhất để kết tội. Điều 98, 298 và 326 BLTTHS.'],
        ['Khi nào có phúc thẩm?', 'Xét bản án sơ thẩm chưa có hiệu lực hoặc quyết định sơ thẩm thuộc trường hợp bị kháng cáo, kháng nghị. Bị cáo có mặt có 15 ngày để kháng cáo bản án từ ngày tuyên. Nếu vắng mặt thì tính từ ngày nhận bản án hoặc ngày niêm yết theo luật. Điều 330–333 BLTTHS.'],
        ['Mốc văn bản', 'Các điều luật và tình huống ở đây dùng mốc ôn tập tháng 12/2026 của app. Đề cho thời điểm từ 01/03/2027 cần đối chiếu bộ luật mới và quy định chuyển tiếp.'],
      ]],
      ['Hình phạt và cách tổng hợp', [
        ['Loại hình phạt', 'Phân biệt hình phạt chính với bổ sung. Mỗi tội có một hình phạt chính và có thể kèm hình phạt bổ sung. Phạt tiền và trục xuất có thể là chính hoặc bổ sung tùy quy định. Điều 32.'],
        ['Cùng xét xử nhiều tội', 'Tuyên từng tội rồi tổng hợp. Với tù có thời hạn, cộng và áp trần 30 năm. Khi cộng cải tạo không giam giữ với tù, đổi 3 ngày cải tạo thành 1 ngày tù. Điều 55.'],
        ['Có nhiều bản án', 'Nếu tội được xét xử đã phạm trước khi có bản án đang chấp hành, tổng hợp rồi trừ thời gian đã chấp hành. Nếu phạm tội mới trong lúc chấp hành, cộng hình phạt mới với phần bản án trước chưa chấp hành. Điều 56.'],
      ]],
      ['Án treo', [
        ['Điều kiện', 'Án treo là miễn chấp hành tù có điều kiện. Xét mức tù không quá 3 năm, nhân thân, số lượng và loại tình tiết giảm nhẹ, nơi cư trú hoặc làm việc rõ ràng, khả năng tự cải tạo và các trường hợp không được hưởng.'],
        ['Tính trong đề', 'Mức án tù khác thời gian thử thách. Thử thách từ 1 đến 5 năm. Phạm tội mới trong thời gian thử thách thì phải chấp hành hình phạt của bản án trước và tổng hợp với hình phạt mới. Điều 65.'],
      ]],
      ['Nhận diện tham nhũng', [
        ['Dấu hiệu', 'Chú ý người có chức vụ, quyền hạn, việc lợi dụng chức vụ, quyền hạn và mục đích vụ lợi. Phân biệt tham ô tài sản được giao quản lý với nhận hối lộ để làm hoặc không làm một việc.'],
        ['Trách nhiệm', 'Cơ quan, đơn vị chủ động phòng ngừa, tiếp nhận và xử lý thông tin theo thẩm quyền, đồng thời bảo vệ quyền và lợi ích hợp pháp của người báo tin. Điều 2–4 Luật Phòng, chống tham nhũng.'],
      ]],
    ],
  },
  {
    title: 'Dân sự, tố tụng dân sự và thừa kế',
    focus: 'Xác định quyền tài sản, tính đúng khối di sản và phân biệt tài sản chung, tài sản riêng khi ly hôn.',
    references: [2, 6, 14, 15, ['Bộ luật Tố tụng dân sự · VBHN 99/VBHN-VPQH', 'https://congbao.chinhphu.vn/van-ban/van-ban-hop-nhat-so-99-vbhn-vpqh-46013/58609.htm']],
    sections: [
      ['Đối tượng điều chỉnh và chủ thể', [
        ['Đối tượng và phương pháp', 'Luật dân sự điều chỉnh quan hệ tài sản và nhân thân. Các bên bình đẳng, tự do ý chí, độc lập về tài sản và tự chịu trách nhiệm.'],
        ['Cá nhân', 'Năng lực pháp luật là khả năng có quyền, nghĩa vụ. Năng lực hành vi là khả năng dùng hành vi của mình để xác lập, thực hiện. Từ đủ 18 tuổi là thành niên, còn năng lực hành vi đầy đủ phải xét ngoại lệ.'],
        ['Pháp nhân', 'Ôn bốn dấu hiệu cơ bản gồm thành lập hợp pháp, tổ chức theo luật, có tài sản độc lập và tự chịu trách nhiệm, tự nhân danh mình tham gia quan hệ pháp luật. Điều 74.'],
      ]],
      ['Tài sản và quyền sở hữu', [
        ['Bốn nhóm tài sản', 'Vật, tiền, giấy tờ có giá và quyền tài sản. Cần phân biệt động sản và bất động sản khi bài đặt mốc thời hiệu. Điều 105 và 107.'],
        ['Ba quyền của chủ sở hữu', 'Chiếm hữu là nắm giữ, chi phối. Sử dụng là khai thác công dụng hoặc hưởng hoa lợi, lợi tức. Định đoạt là quyết định chuyển quyền hoặc số phận của tài sản. Điều 158, 179, 189 và 192.'],
      ]],
      ['Tài sản chung, tài sản riêng khi ly hôn', [
        ['Chế độ tài sản', 'Kiểm tra vợ chồng có thỏa thuận hợp lệ về chế độ tài sản trước khi kết hôn hay không. Khi áp dụng chế độ luật định, ưu tiên thỏa thuận chia của vợ chồng. Nếu không thỏa thuận được, Tòa án giải quyết khi có yêu cầu. Điều 47 và khoản 1 Điều 59 Luật Hôn nhân và gia đình.'],
        ['Nguồn gốc và chứng cứ', 'Lương và thu nhập kinh doanh trong hôn nhân thường là tài sản chung. Tài sản có trước hôn nhân, được tặng hoặc thừa kế riêng, hoặc hình thành từ tài sản riêng có thể thuộc riêng một bên. Khi tranh chấp, chứng cứ có thể gồm văn bản tặng cho, chứng từ mua bán và sao kê. Nếu không có căn cứ chứng minh là riêng, tài sản tranh chấp được coi là chung. Điều 33, 34 và 43.'],
        ['Tài sản gốc, tiền khai thác và phần góp riêng', 'Ví dụ căn nhà được thừa kế riêng và tiền cho thuê nhà cần xét riêng từng khoản. Tiền thuê trong hôn nhân thường là tài sản chung, trừ ngoại lệ như khoản 1 Điều 40. Nếu đã sáp nhập, trộn lẫn tài sản riêng với tài sản chung và có yêu cầu chia, xem phần giá trị đã đóng góp và thỏa thuận của hai bên. Điều 33, 40, 43, 46 và khoản 4 Điều 59.'],
        ['Nghĩa vụ chung, nghĩa vụ riêng', 'Đọc mục đích khoản nợ, người tham gia giao dịch và việc sử dụng tài sản. Một bên vay để đáp ứng nhu cầu thiết yếu của gia đình có thể phát sinh nghĩa vụ chung. Việc ly hôn không tự chấm dứt nghĩa vụ với bên cho vay. Điều 37, 45 và 60.'],
        ['Tỷ lệ chia và bù chênh lệch', 'Tòa án lấy nguyên tắc chia đôi làm căn cứ và xem xét hoàn cảnh, công sức đóng góp (kể cả việc nội trợ), lợi ích nghề nghiệp và lỗi vi phạm quyền, nghĩa vụ vợ chồng. Nếu một bên được giao hiện vật vượt phần được hưởng, bên đó thanh toán chênh lệch. Khoản 2 và 3 Điều 59, Điều 64.'],
        ['Tài sản của gia đình sống chung', 'Xác định phần của vợ chồng trong tài sản chung của cả gia đình. Nếu phần này không xác định được, xem công sức của vợ chồng đối với tài sản và đời sống chung. Điều 61 và 62.'],
      ]],
      ['Tính thừa kế theo trình tự', [
        ['1. Tính tiền để chia', 'Xác định phần tài sản thuộc người chết trong tài sản chung, cộng tài sản riêng, rồi thanh toán nghĩa vụ và chi phí liên quan. Không đưa phần của đồng sở hữu vào khối di sản. Điều 612, 615 và 658.'],
        ['2. Chọn cách chia', 'Phần di chúc có hiệu lực chia theo di chúc. Phần chưa định đoạt hoặc thuộc phần di chúc không có hiệu lực có thể chia theo pháp luật. Cùng hàng thừa kế được hưởng bằng nhau. Điều 643, 650–651.'],
        ['3. Kiểm tra suất 2/3', 'Tính một suất giả định nếu chia theo pháp luật, nhân 2/3 rồi so với phần di chúc đã cho. Nhóm cần kiểm tra gồm cha mẹ, vợ chồng, con chưa thành niên và con thành niên không có khả năng lao động. Loại trường hợp từ chối hoặc không có quyền hưởng theo quy định. Điều 644.'],
        ['4. Kiểm tra thế vị', 'Con của người để lại di sản chết trước hoặc cùng thời điểm thì cháu hưởng suất mà cha hoặc mẹ của cháu đáng lẽ được nhận. Chia theo nhánh. Nếu người con còn sống khi mở thừa kế rồi mới chết, xét phần đã phát sinh trong di sản của họ. Điều 611, 614 và 652.'],
        ['Ví dụ nhanh', 'Di sản ròng 900 triệu, nếu có 3 suất pháp luật thì một suất là 300 triệu. Mức sàn 2/3 là 200 triệu. Người đủ điều kiện đã được cho 120 triệu thì bù 80 triệu.'],
        ['Mốc dễ nhầm', 'Mở thừa kế là khi người có tài sản chết. Thời hiệu yêu cầu chia di sản là 30 năm đối với bất động sản, 10 năm đối với động sản, tính từ thời điểm mở thừa kế. Điều 611 và 623.'],
      ]],
      ['Tố tụng dân sự', [
        ['Quyền quyết định và tự định đoạt', 'Đương sự quyết định việc đưa yêu cầu ra Tòa án. Tòa án giải quyết trong phạm vi yêu cầu theo quy định.'],
        ['Chứng minh', 'Đương sự có trách nhiệm cung cấp chứng cứ để bảo vệ yêu cầu hoặc ý kiến của mình, trừ trường hợp luật quy định khác. Không dùng máy móc nguyên tắc chứng minh của tố tụng hình sự sang vụ dân sự. Điều 5–6.'],
      ]],
    ],
  },
  {
    title: 'Pháp luật lao động',
    focus: 'Trước khi áp mốc, xác định đề hỏi học nghề, thử việc, hợp đồng lao động hay kỷ luật.',
    references: [3],
    sections: [
      ['Học nghề, tập nghề và đào tạo', [
        ['Học và tập nghề', 'Học nghề để được đào tạo nghề tại nơi làm việc. Tập nghề nhấn vào hướng dẫn thực hành công việc theo vị trí. Khi tuyển để làm việc cho mình, người sử dụng lao động không được thu học phí. Nếu người học trực tiếp hoặc tham gia lao động thì trả lương theo thỏa thuận. Điều 61.'],
        ['Đào tạo nâng cao', 'Khi đào tạo bằng kinh phí của người sử dụng lao động thuộc trường hợp Điều 62 thì ký hợp đồng đào tạo nghề. Để ý cam kết làm việc, chi phí và trách nhiệm hoàn trả.'],
      ]],
      ['Thử việc', [
        ['Số lần và thời hạn', 'Một lần cho một công việc. Trần tương ứng là 180 ngày với công việc quản lý doanh nghiệp, 60 ngày với công việc cần trình độ cao đẳng trở lên, 30 ngày với nhóm trung cấp hoặc nghiệp vụ, và 6 ngày làm việc với công việc khác. Điều 25.'],
        ['Lương và điều kiện', 'Lương thử việc tối thiểu 85% lương của công việc đó. Không thử việc với hợp đồng lao động dưới 1 tháng. Trong thời gian thử việc, mỗi bên có thể hủy thỏa thuận mà không phải báo trước hoặc bồi thường. Điều 24, 26–27.'],
      ]],
      ['Giao kết, thực hiện và chấm dứt hợp đồng', [
        ['Nhận diện', 'Công việc có trả công hoặc lương và có sự quản lý, điều hành, giám sát là dấu hiệu nhận diện, kể cả khi tên văn bản là “cộng tác”. Hợp đồng xác định thời hạn tối đa 36 tháng. Điều 13 và 20.'],
        ['Giao kết và thực hiện', 'Nguyên tắc là bằng văn bản hoặc thông điệp dữ liệu hợp lệ. Dưới 1 tháng có thể nói miệng, trừ ngoại lệ. Người sử dụng lao động không được giữ bản chính giấy tờ của người lao động. Khi thực hiện, đối chiếu công việc, địa điểm và thỏa thuận. Điều 14, 17 và 28.'],
        ['Hết hạn hoặc nghỉ việc', 'Tách hết hạn với đơn phương chấm dứt. Nếu người lao động vẫn làm sau khi hết hạn, xét mốc 30 ngày ký mới. Mốc báo trước thông thường của người lao động là 45 ngày, 30 ngày hoặc 3 ngày làm việc, tùy loại hợp đồng, có ngoại lệ. Điều 20 và 35.'],
      ]],
      ['Kỷ luật lao động', [
        ['Các hình thức', 'Khiển trách, kéo dài thời hạn nâng lương tối đa 6 tháng, cách chức và sa thải. Xét đủ căn cứ, trình tự và thời hiệu. Điều 122–125.'],
        ['Điểm dễ nhầm', 'Người sử dụng lao động phải chứng minh lỗi. Không dùng phạt tiền hoặc cắt lương thay kỷ luật. Trách nhiệm bồi thường tài sản là vấn đề riêng. Điều 122 và 127.'],
      ]],
    ],
  },
  {
    title: 'Sở hữu trí tuệ',
    focus: 'Nhận diện đúng đối tượng trước khi xét bảo hộ. Khi chuyển giao, kiểm tra đang đổi chủ hay chỉ cho sử dụng.',
    references: [4],
    sections: [
      ['Ba nhóm quyền', [
        ['Quyền tác giả và quyền liên quan', 'Quyền tác giả hướng tới tác phẩm. Quyền liên quan hướng tới các đối tượng như cuộc biểu diễn, bản ghi âm, ghi hình và chương trình phát sóng.'],
        ['Quyền sở hữu công nghiệp', 'Gồm các đối tượng như sáng chế, kiểu dáng công nghiệp, nhãn hiệu, tên thương mại, chỉ dẫn địa lý, bí mật kinh doanh và thiết kế bố trí. Trọng tâm đề cương là ba đối tượng đầu.'],
        ['Quyền đối với giống cây trồng', 'Là nhóm riêng. Đọc đối tượng đề đang hỏi trước khi chọn nhóm. Điều 3 Luật Sở hữu trí tuệ.'],
      ]],
      ['Nhận diện và điều kiện bảo hộ', [
        ['Sáng chế', 'Là giải pháp kỹ thuật dưới dạng sản phẩm hoặc quy trình. Để được cấp Bằng độc quyền sáng chế, xét tính mới, trình độ sáng tạo và khả năng áp dụng công nghiệp. Điều 4 và 58.'],
        ['Kiểu dáng công nghiệp', 'Xét hình dáng bên ngoài. Điều kiện chung là tính mới, tính sáng tạo và khả năng áp dụng công nghiệp. Hình dáng bắt buộc do đặc tính kỹ thuật không được bảo hộ với danh nghĩa kiểu dáng. Điều 63–64.'],
        ['Nhãn hiệu', 'Là dấu hiệu phân biệt hàng hóa hoặc dịch vụ. Xét hình thức dấu hiệu được luật cho phép, gồm cả dấu hiệu âm thanh thể hiện được dưới dạng đồ họa, và khả năng phân biệt. Điều 72 và 74.'],
      ]],
      ['Chuyển giao quyền sở hữu công nghiệp', [
        ['Chuyển nhượng', 'Đổi chủ sở hữu. Kiểm tra phạm vi được bảo hộ, giới hạn chuyển nhượng và lập hợp đồng bằng văn bản. Với quyền xác lập qua đăng ký theo luật, hợp đồng có hiệu lực khi được đăng ký. Điều 138–140 và 148.'],
        ['Chuyển quyền sử dụng', 'Chủ sở hữu cho bên khác sử dụng bằng hợp đồng văn bản. Xác định phạm vi, thời hạn và dạng độc quyền hay không độc quyền. Hiệu lực giữa các bên theo thỏa thuận trong trường hợp khoản 2 Điều 148.'],
        ['Giá trị với người thứ ba', 'Hợp đồng sử dụng thuộc khoản 2 Điều 148 phải đăng ký để có giá trị đối với bên thứ ba, trừ hợp đồng sử dụng nhãn hiệu. Tách câu hỏi này khỏi hiệu lực giữa hai bên.'],
        ['Trình tự ôn', 'Nhận dạng đối tượng → kiểm tra quyền và giới hạn chuyển giao → lập hợp đồng → làm thủ tục đăng ký nếu thuộc diện cần đăng ký. Điều 138–150.'],
      ]],
    ],
  },
  {
    title: 'Pháp luật về quyền con người',
    focus: 'Đọc chính xác chủ thể, nhóm quyền, điều kiện hạn chế và cơ chế bảo vệ.',
    references: [5, 8, ['Nhà xuất bản Tư pháp · Bảo đảm quyền con người trong hoạt động tư pháp', 'https://nxbtuphap.moj.gov.vn/Pages/chi-tiet-tin-tuc.aspx?ItemID=27&l=Gioithieusach']],
    sections: [
      ['Cách hiểu về quyền con người', [
        ['Khái niệm', 'Các quyền và tự do cơ bản gắn với nhân phẩm của mọi người, được pháp luật ghi nhận và bảo vệ.'],
        ['Theo cách tiếp cận Mác – Lênin', 'Xem con người trong các quan hệ xã hội cụ thể. Việc thực hiện quyền liên hệ với điều kiện kinh tế, xã hội và lịch sử. Mục tiêu gắn với giải phóng và phát triển con người.'],
        ['Theo tư tưởng Hồ Chí Minh', 'Gắn độc lập của dân tộc với tự do, hạnh phúc của nhân dân. Quyền cần được thể chế hóa và bảo đảm trong đời sống.'],
      ]],
      ['Quyền con người và quyền công dân', [
        ['Dùng chủ thể của điều luật', 'Cụm “mọi người” có phạm vi rộng hơn “công dân”. Ví dụ bình đẳng trước pháp luật dùng “mọi người”. Bầu cử và ứng cử thuộc quyền của công dân, với mốc tuổi lần lượt đủ 18 và đủ 21. Điều 16 và 27 Hiến pháp.'],
        ['Các nhóm quyền', 'Chính trị, dân sự, kinh tế, văn hóa và xã hội. Ví dụ quyền sống, bất khả xâm phạm về thân thể, quyền sở hữu, học tập và tham gia quản lý nhà nước, xã hội.'],
        ['Hạn chế quyền', 'Điều 14 yêu cầu căn cứ quy định của luật và trường hợp cần thiết vì lý do hiến định, như quốc phòng, an ninh quốc gia, trật tự, an toàn xã hội, đạo đức xã hội hoặc sức khỏe cộng đồng.'],
      ]],
      ['Cơ chế bảo vệ tại Việt Nam', [
        ['Ghi nhận và giám sát', 'Hiến pháp và luật xác lập quyền và trách nhiệm bảo đảm. Quốc hội thực hiện lập pháp và giám sát tối cao. Cơ chế giám sát xã hội và phản ánh, kiến nghị giúp phát hiện vấn đề trong thực thi.'],
        ['Khiếu nại, tố cáo', 'Điều 30 ghi nhận quyền của mọi người. Khi đọc tình huống, xác định hành vi bị phản ánh và cơ quan, tổ chức hoặc cá nhân có thẩm quyền.'],
        ['Tư pháp', 'Tòa án bảo vệ công lý, quyền con người và quyền công dân thông qua xét xử. Viện kiểm sát thực hành công tố và kiểm sát hoạt động tư pháp. Điều 102 và 107.'],
      ]],
    ],
  },
];
