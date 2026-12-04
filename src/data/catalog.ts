/**
 * Curated gift ideas for the US market (2026 season).
 * price = typical price in USD; ages = [min, max]; g = gender fit;
 * tags = interest keys from labels.ts; stores = extra stores besides Amazon/Walmart.
 * Edit this list freely to add your own ideas.
 */
export interface CatalogItem {
  name: string // English, used as the store search query
  vi: string // Vietnamese display name
  price: number
  ages: [number, number]
  g: 'f' | 'm' | 'any'
  tags: string[]
  stores: string[]
  why: string // short Vietnamese reason
  trending?: boolean
  occasions?: string[] // fits these occasions especially well
  rel?: string[] // fits these relationships especially well
}

export const CATALOG: CatalogItem[] = [
  // ---- Kitchen & food ----
  { name: 'Ninja Creami ice cream maker', vi: 'Máy làm kem Ninja Creami', price: 200, ages: [16, 90], g: 'any', tags: ['cooking', 'food', 'home'], stores: ['target', 'costco', 'bestbuy'], why: 'Làm kem, sinh tố tại nhà rất nhanh, cả nhà dùng được', trending: true },
  { name: 'Ninja air fryer dual basket', vi: 'Nồi chiên không dầu Ninja 2 ngăn', price: 130, ages: [20, 90], g: 'any', tags: ['cooking', 'home', 'food'], stores: ['costco', 'target', 'bestbuy'], why: 'Món đồ bếp được dùng hằng ngày, nấu 2 món cùng lúc', rel: ['parent', 'spouse', 'sibling', 'family'] },
  { name: 'Le Creuset dutch oven', vi: 'Nồi gang Le Creuset', price: 300, ages: [25, 90], g: 'any', tags: ['cooking', 'home'], stores: ['williamssonoma', 'macys', 'nordstrom'], why: 'Nồi gang cao cấp dùng cả đời, rất sang khi làm quà', rel: ['parent', 'spouse'] },
  { name: 'Stanley Quencher tumbler 40 oz', vi: 'Ly giữ nhiệt Stanley Quencher', price: 45, ages: [13, 70], g: 'any', tags: ['fitness', 'office', 'outdoors', 'travel'], stores: ['target', 'dickssportinggoods'], why: 'Ly giữ nhiệt đang rất thịnh, nhiều màu để chọn', trending: true, rel: ['friend', 'coworker', 'sibling'] },
  { name: 'Owala FreeSip water bottle', vi: 'Bình nước Owala FreeSip', price: 30, ages: [10, 70], g: 'any', tags: ['fitness', 'sports', 'office', 'outdoors'], stores: ['target', 'dickssportinggoods'], why: 'Bình nước đang hot, uống tiện bằng ống hút hoặc tu', trending: true },
  { name: 'Nespresso Vertuo coffee machine', vi: 'Máy pha cà phê Nespresso Vertuo', price: 170, ages: [20, 90], g: 'any', tags: ['coffee_tea', 'home'], stores: ['target', 'bestbuy', 'macys', 'costco'], why: 'Pha cà phê ngon chỉ bằng một nút bấm' },
  { name: 'Fellow Stagg electric kettle', vi: 'Ấm đun Fellow Stagg', price: 165, ages: [22, 80], g: 'any', tags: ['coffee_tea', 'home'], stores: ['williamssonoma', 'target'], why: 'Ấm chỉnh nhiệt độ cho người mê pha cà phê, pha trà' },
  { name: 'specialty coffee subscription gift', vi: 'Gói cà phê đặc sản (subscription)', price: 60, ages: [20, 90], g: 'any', tags: ['coffee_tea', 'food'], stores: ['etsy'], why: 'Mỗi tháng một loại cà phê mới, nhận quà dài lâu' },
  { name: 'loose leaf tea gift set', vi: 'Hộp trà cao cấp', price: 35, ages: [20, 95], g: 'any', tags: ['coffee_tea', 'wellness'], stores: ['etsy', 'macys'], why: 'Quà tinh tế, hợp người lớn tuổi và người thích thư giãn', rel: ['parent', 'coworker', 'family'] },
  { name: 'gourmet chocolate gift box', vi: 'Hộp chocolate cao cấp', price: 30, ages: [8, 95], g: 'any', tags: ['food'], stores: ['macys', 'costco'], why: 'Quà an toàn, ai cũng thích, hợp mùa lễ', rel: ['coworker', 'friend', 'family'], occasions: ['christmas', 'thanksgiving', 'new_year'] },
  { name: 'Harry and David gift basket', vi: 'Giỏ quà trái cây & bánh Harry & David', price: 60, ages: [18, 95], g: 'any', tags: ['food'], stores: ['macys', 'costco'], why: 'Giỏ quà cả nhà cùng thưởng thức, rất hợp Thanksgiving/Christmas', occasions: ['thanksgiving', 'christmas'], rel: ['family', 'coworker', 'parent'] },
  { name: 'charcuterie board set', vi: 'Bộ thớt gỗ charcuterie', price: 40, ages: [22, 80], g: 'any', tags: ['cooking', 'home', 'wine', 'food'], stores: ['target', 'etsy', 'williamssonoma'], why: 'Hợp người thích đãi tiệc, dịp lễ dùng ngay', occasions: ['thanksgiving', 'christmas', 'new_year'] },
  { name: 'personalized cutting board', vi: 'Thớt gỗ khắc tên', price: 45, ages: [22, 90], g: 'any', tags: ['cooking', 'home'], stores: ['etsy'], why: 'Khắc tên hoặc lời chúc, quà mang dấu ấn riêng', rel: ['parent', 'spouse', 'family'] },
  { name: 'wine aerator and accessories set', vi: 'Bộ phụ kiện rượu vang', price: 35, ages: [25, 85], g: 'any', tags: ['wine'], stores: ['target', 'macys'], why: 'Quà lịch sự cho người thích rượu vang', rel: ['coworker', 'friend'] },
  { name: 'KitchenAid stand mixer', vi: 'Máy trộn bột KitchenAid', price: 380, ages: [22, 85], g: 'any', tags: ['baking', 'cooking'], stores: ['target', 'macys', 'costco', 'bestbuy'], why: 'Mơ ước của người mê làm bánh, bền cả chục năm', rel: ['spouse', 'parent'] },
  { name: 'baking tools gift set', vi: 'Bộ dụng cụ làm bánh', price: 35, ages: [10, 80], g: 'any', tags: ['baking'], stores: ['target', 'williamssonoma'], why: 'Đủ dụng cụ để thử công thức bánh mới' },
  { name: 'hot sauce gift set', vi: 'Bộ sốt cay các nước', price: 30, ages: [18, 80], g: 'any', tags: ['food', 'cooking'], stores: ['target', 'etsy'], why: 'Quà vui cho người thích ăn cay', rel: ['friend', 'coworker', 'sibling'] },

  // ---- Tech ----
  { name: 'Apple AirPods Pro', vi: 'Tai nghe AirPods Pro', price: 249, ages: [13, 70], g: 'any', tags: ['tech', 'music', 'fitness'], stores: ['bestbuy', 'target', 'costco'], why: 'Tai nghe chống ồn tốt, dùng hằng ngày', trending: true },
  { name: 'Apple AirTag 4 pack', vi: 'Bộ 4 AirTag', price: 99, ages: [16, 90], g: 'any', tags: ['tech', 'travel'], stores: ['bestbuy', 'target', 'costco'], why: 'Gắn vào chìa khóa, vali để không bao giờ thất lạc', rel: ['parent', 'spouse', 'family'] },
  { name: 'Kindle Paperwhite', vi: 'Máy đọc sách Kindle Paperwhite', price: 160, ages: [10, 90], g: 'any', tags: ['reading', 'tech', 'travel'], stores: ['bestbuy', 'target'], why: 'Mang cả thư viện theo người, đọc dưới nắng không chói' },
  { name: 'Anker portable power bank', vi: 'Sạc dự phòng Anker', price: 40, ages: [13, 80], g: 'any', tags: ['tech', 'travel'], stores: ['bestbuy', 'target'], why: 'Quà thực dụng ai cũng cần', rel: ['coworker', 'friend', 'sibling'] },
  { name: 'JBL portable bluetooth speaker', vi: 'Loa bluetooth JBL', price: 100, ages: [12, 70], g: 'any', tags: ['music', 'tech', 'outdoors'], stores: ['bestbuy', 'target', 'costco'], why: 'Mang nhạc đi khắp nơi, chống nước' },
  { name: 'digital photo frame wifi', vi: 'Khung ảnh kỹ thuật số WiFi', price: 120, ages: [45, 99], g: 'any', tags: ['photography', 'home', 'tech'], stores: ['bestbuy', 'target', 'costco'], why: 'Con cháu gửi ảnh từ xa, ông bà xem hằng ngày', rel: ['parent', 'family'], trending: true },
  { name: 'Meta Ray-Ban smart glasses', vi: 'Kính thông minh Ray-Ban Meta', price: 300, ages: [18, 60], g: 'any', tags: ['tech', 'photography', 'music', 'travel'], stores: ['bestbuy', 'target'], why: 'Kính chụp ảnh, nghe nhạc, rất thời thượng', trending: true },
  { name: 'Nintendo Switch 2', vi: 'Máy chơi game Nintendo Switch 2', price: 450, ages: [7, 50], g: 'any', tags: ['gaming', 'tech'], stores: ['bestbuy', 'target', 'costco'], why: 'Máy game hot nhất, cả nhà chơi chung được', trending: true, rel: ['child', 'spouse', 'sibling'] },
  { name: 'Nintendo eShop gift card', vi: 'Thẻ quà Nintendo eShop', price: 50, ages: [7, 40], g: 'any', tags: ['gaming'], stores: ['target', 'bestbuy'], why: 'Tự chọn game mình thích' },
  { name: 'gaming headset wireless', vi: 'Tai nghe gaming không dây', price: 100, ages: [10, 45], g: 'any', tags: ['gaming', 'tech'], stores: ['bestbuy', 'target'], why: 'Nâng cấp trải nghiệm chơi game, nói chuyện với bạn' },
  { name: 'mechanical keyboard', vi: 'Bàn phím cơ', price: 90, ages: [13, 50], g: 'any', tags: ['gaming', 'tech', 'office'], stores: ['bestbuy'], why: 'Gõ sướng tay, hợp người làm việc máy tính hoặc chơi game' },
  { name: 'Apple Watch', vi: 'Đồng hồ Apple Watch', price: 399, ages: [16, 80], g: 'any', tags: ['tech', 'fitness', 'wellness'], stores: ['bestbuy', 'target', 'costco'], why: 'Theo dõi sức khỏe, cảnh báo té ngã cho người lớn tuổi', rel: ['spouse', 'parent'] },
  { name: 'Fitbit fitness tracker', vi: 'Vòng đeo sức khỏe Fitbit', price: 100, ages: [12, 85], g: 'any', tags: ['fitness', 'wellness', 'tech'], stores: ['bestbuy', 'target'], why: 'Đếm bước, đo giấc ngủ, nhắc vận động' },
  { name: 'Instax mini instant camera', vi: 'Máy ảnh chụp lấy liền Instax', price: 80, ages: [10, 40], g: 'any', tags: ['photography', 'art'], stores: ['target', 'bestbuy'], why: 'Chụp là có ảnh ngay, rất vui trong tiệc tùng', trending: true },
  { name: 'smart bird feeder camera', vi: 'Máng chim có camera thông minh', price: 150, ages: [40, 95], g: 'any', tags: ['gardening', 'photography', 'tech', 'outdoors'], stores: ['homedepot', 'bestbuy'], why: 'Camera AI nhận diện loài chim ghé vườn, rất hợp người lớn tuổi', trending: true, rel: ['parent', 'family'] },

  // ---- Beauty & personal care ----
  { name: 'Dyson Airwrap', vi: 'Máy tạo kiểu tóc Dyson Airwrap', price: 600, ages: [16, 65], g: 'f', tags: ['beauty', 'fashion'], stores: ['sephora', 'ulta', 'bestbuy', 'macys'], why: 'Món làm tóc đỉnh nhất, quà sang trọng', rel: ['spouse'] },
  { name: 'Dyson Supersonic hair dryer', vi: 'Máy sấy tóc Dyson Supersonic', price: 430, ages: [16, 70], g: 'any', tags: ['beauty'], stores: ['sephora', 'ulta', 'bestbuy', 'macys'], why: 'Sấy nhanh, ít hại tóc', rel: ['spouse'] },
  { name: 'Sephora Favorites gift set', vi: 'Bộ quà Sephora Favorites', price: 65, ages: [14, 60], g: 'f', tags: ['beauty', 'skincare'], stores: ['sephora'], why: 'Thử nhiều sản phẩm best-seller trong một hộp', trending: true },
  { name: 'Laneige lip sleeping mask', vi: 'Mặt nạ ngủ môi Laneige', price: 24, ages: [12, 60], g: 'f', tags: ['beauty', 'skincare'], stores: ['sephora', 'target'], why: 'Món nhỏ xinh nhưng ai dùng cũng mê', rel: ['friend', 'coworker', 'sibling'] },
  { name: 'Drunk Elephant skincare set', vi: 'Bộ dưỡng da Drunk Elephant', price: 80, ages: [18, 55], g: 'f', tags: ['skincare', 'beauty'], stores: ['sephora', 'ulta'], why: 'Bộ dưỡng da được giới trẻ rất ưa chuộng' },
  { name: 'perfume gift set women', vi: 'Bộ nước hoa nữ', price: 90, ages: [16, 80], g: 'f', tags: ['beauty', 'fashion'], stores: ['sephora', 'ulta', 'macys', 'nordstrom'], why: 'Mùi hương là món quà khó quên', rel: ['spouse', 'parent'] },
  { name: 'cologne gift set men', vi: 'Bộ nước hoa nam', price: 90, ages: [16, 80], g: 'm', tags: ['fashion', 'beauty'], stores: ['sephora', 'ulta', 'macys', 'nordstrom'], why: 'Nước hoa nam kèm bộ mini, lịch lãm', rel: ['spouse', 'parent'] },
  { name: 'men grooming kit beard', vi: 'Bộ chăm sóc râu & da nam', price: 40, ages: [18, 70], g: 'm', tags: ['skincare', 'fashion'], stores: ['target', 'ulta'], why: 'Quà chăm sóc bản thân cho phái mạnh' },
  { name: 'Philips Norelco electric shaver', vi: 'Máy cạo râu Philips Norelco', price: 120, ages: [18, 90], g: 'm', tags: ['tech', 'skincare'], stores: ['target', 'bestbuy', 'costco'], why: 'Thiết thực, dùng mỗi ngày', rel: ['parent', 'spouse'] },
  { name: 'Theragun mini massage gun', vi: 'Súng massage Theragun mini', price: 200, ages: [18, 75], g: 'any', tags: ['fitness', 'wellness', 'sports'], stores: ['bestbuy', 'target', 'dickssportinggoods'], why: 'Giảm đau mỏi cơ sau một ngày dài', trending: true },
  { name: 'shiatsu neck and back massager', vi: 'Máy massage cổ vai gáy', price: 50, ages: [30, 95], g: 'any', tags: ['wellness'], stores: ['target', 'costco'], why: 'Bố mẹ dùng hằng ngày, giảm mỏi vai gáy', rel: ['parent', 'family'] },
  { name: 'foot spa massager', vi: 'Bồn ngâm massage chân', price: 60, ages: [40, 95], g: 'any', tags: ['wellness'], stores: ['target', 'macys'], why: 'Ngâm chân ấm mỗi tối, rất được người lớn tuổi thích', rel: ['parent'] },
  { name: 'luxury scented candle', vi: 'Nến thơm cao cấp', price: 40, ages: [16, 90], g: 'any', tags: ['home', 'wellness'], stores: ['macys', 'nordstrom', 'target', 'etsy'], why: 'Quà an toàn, nhà ai cũng hợp', rel: ['coworker', 'friend'] },
  { name: 'bath bomb and spa gift set', vi: 'Bộ quà spa tại nhà', price: 35, ages: [12, 80], g: 'f', tags: ['wellness', 'beauty'], stores: ['target', 'ulta', 'etsy'], why: 'Một buổi thư giãn như ở spa', rel: ['friend', 'coworker'] },
  { name: 'silk pillowcase', vi: 'Vỏ gối lụa', price: 40, ages: [16, 85], g: 'f', tags: ['beauty', 'wellness', 'home'], stores: ['nordstrom', 'target', 'macys'], why: 'Tốt cho tóc và da, cảm giác sang trọng' },

  // ---- Fashion & jewelry ----
  { name: 'UGG Tasman slippers', vi: 'Dép lông UGG Tasman', price: 110, ages: [12, 70], g: 'any', tags: ['fashion'], stores: ['nordstrom', 'macys'], why: 'Đôi dép đang rất hot, ấm áp mùa đông', trending: true, occasions: ['christmas'] },
  { name: 'cashmere scarf', vi: 'Khăn choàng cashmere', price: 80, ages: [18, 90], g: 'any', tags: ['fashion'], stores: ['macys', 'nordstrom'], why: 'Ấm áp, thanh lịch cho mùa đông', occasions: ['christmas', 'new_year'], rel: ['parent', 'spouse'] },
  { name: 'Barefoot Dreams cozychic throw blanket', vi: 'Chăn lông Barefoot Dreams', price: 150, ages: [16, 95], g: 'any', tags: ['home', 'wellness'], stores: ['nordstrom', 'macys'], why: 'Chăn siêu mềm, món quà ấm áp được yêu thích', trending: true, occasions: ['christmas'] },
  { name: 'heated throw blanket', vi: 'Chăn điện sưởi ấm', price: 50, ages: [25, 99], g: 'any', tags: ['home', 'wellness'], stores: ['target', 'costco', 'macys'], why: 'Mùa đông Mỹ lạnh, chăn sưởi rất được việc', rel: ['parent', 'family'], occasions: ['christmas', 'thanksgiving'] },
  { name: 'personalized birthstone necklace', vi: 'Dây chuyền đá tháng sinh khắc tên', price: 60, ages: [12, 90], g: 'f', tags: ['jewelry', 'fashion'], stores: ['etsy', 'macys'], why: 'Mang dấu ấn cá nhân, rất ý nghĩa', occasions: ['birthday'], rel: ['spouse', 'child', 'parent'] },
  { name: 'Pandora charm bracelet', vi: 'Vòng tay charm Pandora', price: 90, ages: [12, 70], g: 'f', tags: ['jewelry', 'fashion'], stores: ['macys', 'nordstrom'], why: 'Mỗi dịp tặng thêm một charm mới' },
  { name: 'diamond stud earrings', vi: 'Bông tai kim cương', price: 450, ages: [18, 90], g: 'f', tags: ['jewelry'], stores: ['macys', 'costco', 'nordstrom'], why: 'Quà sang, ý nghĩa cho người thân yêu nhất', rel: ['spouse', 'parent'] },
  { name: 'leather wallet men', vi: 'Ví da nam', price: 60, ages: [16, 90], g: 'm', tags: ['fashion'], stores: ['macys', 'nordstrom'], why: 'Món đồ dùng hằng ngày, bền và lịch sự', rel: ['parent', 'spouse', 'sibling'] },
  { name: 'personalized leather wallet', vi: 'Ví da khắc tên', price: 45, ages: [16, 90], g: 'any', tags: ['fashion'], stores: ['etsy'], why: 'Khắc tên hoặc lời nhắn riêng' },
  { name: 'Lululemon belt bag', vi: 'Túi đeo hông Lululemon', price: 40, ages: [14, 50], g: 'any', tags: ['fashion', 'fitness', 'travel'], stores: ['nordstrom'], why: 'Túi nhỏ gọn đang rất thịnh hành', trending: true, rel: ['friend', 'sibling', 'child'] },
  { name: 'Lululemon leggings', vi: 'Quần tập Lululemon', price: 98, ages: [14, 60], g: 'f', tags: ['fitness', 'fashion'], stores: ['nordstrom'], why: 'Quần tập yoga được yêu thích nhất' },
  { name: 'cozy pajama set', vi: 'Bộ đồ ngủ mùa đông', price: 50, ages: [3, 90], g: 'any', tags: ['fashion', 'home'], stores: ['target', 'macys', 'nordstrom'], why: 'Mặc ngay sáng Giáng sinh, cả nhà mặc đồ đôi càng vui', occasions: ['christmas'] },
  { name: 'Ray-Ban sunglasses', vi: 'Kính mát Ray-Ban', price: 170, ages: [16, 70], g: 'any', tags: ['fashion', 'travel', 'outdoors'], stores: ['macys', 'nordstrom'], why: 'Phụ kiện kinh điển, hợp mùa hè', occasions: ['july_4', 'birthday'] },
  { name: 'watch men classic', vi: 'Đồng hồ nam cổ điển', price: 200, ages: [18, 90], g: 'm', tags: ['fashion', 'jewelry'], stores: ['macys', 'nordstrom', 'costco'], why: 'Món phụ kiện lịch lãm, đeo được nhiều năm', rel: ['spouse', 'parent'] },

  // ---- Home & garden ----
  { name: 'Dyson cordless vacuum', vi: 'Máy hút bụi không dây Dyson', price: 400, ages: [25, 90], g: 'any', tags: ['home', 'tech'], stores: ['bestbuy', 'target', 'costco'], why: 'Dọn nhà nhẹ nhàng, rất được việc', rel: ['parent', 'spouse'] },
  { name: 'robot vacuum', vi: 'Robot hút bụi', price: 250, ages: [25, 95], g: 'any', tags: ['home', 'tech'], stores: ['bestbuy', 'target', 'costco'], why: 'Tự dọn nhà, đỡ vất vả cho bố mẹ', rel: ['parent'] },
  { name: 'indoor herb garden kit', vi: 'Bộ trồng rau thơm trong nhà', price: 60, ages: [18, 90], g: 'any', tags: ['gardening', 'cooking', 'home'], stores: ['target', 'homedepot'], why: 'Có rau thơm tươi quanh năm, kể cả mùa đông', trending: true },
  { name: 'gardening tool set with tote', vi: 'Bộ dụng cụ làm vườn', price: 40, ages: [25, 95], g: 'any', tags: ['gardening', 'outdoors'], stores: ['homedepot', 'target'], why: 'Đầy đủ dụng cụ cho người mê vườn tược', rel: ['parent', 'family'] },
  { name: 'personalized family name sign', vi: 'Bảng tên gia đình khắc gỗ', price: 50, ages: [25, 95], g: 'any', tags: ['home', 'art'], stores: ['etsy'], why: 'Treo trong nhà, mang tên cả gia đình', rel: ['parent', 'family', 'sibling'] },
  { name: 'custom family photo book', vi: 'Album ảnh gia đình in riêng', price: 40, ages: [20, 99], g: 'any', tags: ['photography', 'home'], stores: ['etsy'], why: 'Gom kỷ niệm cả năm vào một cuốn album', rel: ['parent', 'spouse', 'family'] },
  { name: 'Lego Botanical flower bouquet', vi: 'Bó hoa LEGO Botanical', price: 60, ages: [12, 90], g: 'any', tags: ['lego', 'home', 'art'], stores: ['target', 'barnesandnoble'], why: 'Vừa vui khi lắp, vừa là hoa không bao giờ héo', trending: true, rel: ['spouse', 'friend', 'parent'] },
  { name: 'Yeti cooler', vi: 'Thùng đá Yeti', price: 250, ages: [20, 80], g: 'any', tags: ['outdoors', 'travel', 'sports'], stores: ['dickssportinggoods', 'rei', 'homedepot'], why: 'Thùng đá giữ lạnh nhiều ngày, hợp cookout ngày 4/7', occasions: ['july_4'] },
  { name: 'portable grill', vi: 'Bếp nướng BBQ di động', price: 150, ages: [20, 80], g: 'any', tags: ['cooking', 'outdoors'], stores: ['homedepot', 'target', 'dickssportinggoods'], why: 'BBQ ngoài trời, đúng tinh thần lễ 4/7', occasions: ['july_4', 'birthday'] },
  { name: 'Solo Stove fire pit', vi: 'Lò lửa ngoài trời Solo Stove', price: 280, ages: [22, 85], g: 'any', tags: ['outdoors', 'home'], stores: ['homedepot', 'rei', 'dickssportinggoods'], why: 'Lửa ít khói, quây quần ngoài sân buổi tối', trending: true },
  { name: 'cordless drill set', vi: 'Bộ khoan pin', price: 120, ages: [20, 85], g: 'any', tags: ['diy', 'home'], stores: ['homedepot', 'costco'], why: 'Dụng cụ không thể thiếu cho người thích tự sửa nhà', rel: ['parent', 'spouse', 'sibling'] },
  { name: 'car detailing kit', vi: 'Bộ chăm sóc xe hơi', price: 50, ages: [18, 80], g: 'any', tags: ['cars'], stores: ['target', 'costco'], why: 'Giữ xe luôn sạch bóng' },
  { name: 'car phone mount wireless charger', vi: 'Giá đỡ điện thoại sạc không dây trên xe', price: 40, ages: [18, 80], g: 'any', tags: ['cars', 'tech'], stores: ['bestbuy', 'target'], why: 'Lái xe an toàn, điện thoại luôn đầy pin', rel: ['coworker', 'friend'] },

  // ---- Outdoors, sports, fitness ----
  { name: 'golf balls Titleist Pro V1', vi: 'Bóng golf Titleist Pro V1', price: 55, ages: [18, 90], g: 'any', tags: ['golf', 'sports'], stores: ['dickssportinggoods', 'costco'], why: 'Bóng golf hàng đầu, người chơi golf nào cũng quý', rel: ['parent', 'coworker'] },
  { name: 'golf rangefinder', vi: 'Ống đo khoảng cách golf', price: 150, ages: [18, 85], g: 'any', tags: ['golf', 'tech'], stores: ['dickssportinggoods', 'bestbuy', 'costco'], why: 'Giúp đánh chính xác hơn trên sân' },
  { name: 'yoga mat premium', vi: 'Thảm yoga cao cấp', price: 80, ages: [14, 80], g: 'any', tags: ['fitness', 'wellness'], stores: ['dickssportinggoods', 'target', 'rei'], why: 'Tập yoga êm và bám hơn' },
  { name: 'adjustable dumbbells', vi: 'Tạ tay điều chỉnh', price: 200, ages: [16, 70], g: 'any', tags: ['fitness'], stores: ['dickssportinggoods', 'costco'], why: 'Tập tại nhà gọn gàng, thay cả bộ tạ' },
  { name: 'pickleball paddle set', vi: 'Bộ vợt pickleball', price: 60, ages: [10, 85], g: 'any', tags: ['sports', 'fitness', 'outdoors'], stores: ['dickssportinggoods', 'costco'], why: 'Môn thể thao đang cực hot ở Mỹ, mọi lứa tuổi chơi được', trending: true },
  { name: 'hammock camping portable', vi: 'Võng dã ngoại', price: 50, ages: [12, 60], g: 'any', tags: ['outdoors', 'travel'], stores: ['rei', 'dickssportinggoods'], why: 'Nhẹ, gọn, mắc ở đâu cũng được' },
  { name: 'packing cubes travel set', vi: 'Bộ túi xếp đồ du lịch', price: 30, ages: [16, 80], g: 'any', tags: ['travel'], stores: ['target', 'rei'], why: 'Xếp vali gọn gàng, ai hay đi du lịch đều cần', rel: ['coworker', 'friend'] },
  { name: 'carry-on luggage hardside', vi: 'Vali xách tay', price: 150, ages: [16, 85], g: 'any', tags: ['travel'], stores: ['macys', 'costco', 'nordstrom'], why: 'Vali tốt cho những chuyến đi sắp tới' },
  { name: 'scratch off world map poster', vi: 'Bản đồ thế giới cào', price: 25, ages: [12, 80], g: 'any', tags: ['travel', 'home'], stores: ['etsy', 'target'], why: 'Cào những nơi đã đến, rất vui để treo tường' },

  // ---- Reading, art, music, hobbies ----
  { name: 'bestselling book 2026', vi: 'Sách bán chạy 2026', price: 25, ages: [10, 99], g: 'any', tags: ['reading'], stores: ['barnesandnoble', 'target', 'costco'], why: 'Chọn một cuốn đang được nhiều người đọc nhất' },
  { name: 'book subscription box', vi: 'Hộp sách định kỳ', price: 50, ages: [14, 90], g: 'any', tags: ['reading'], stores: ['etsy'], why: 'Mỗi tháng nhận sách mới kèm quà nhỏ' },
  { name: 'book lovers gift set reading light', vi: 'Đèn đọc sách kẹp + bookmark', price: 25, ages: [10, 95], g: 'any', tags: ['reading'], stores: ['barnesandnoble', 'target'], why: 'Đọc sách buổi tối dễ chịu hơn', rel: ['coworker', 'friend'] },
  { name: 'watercolor paint set professional', vi: 'Bộ màu nước chuyên nghiệp', price: 45, ages: [10, 90], g: 'any', tags: ['art'], stores: ['target', 'etsy'], why: 'Bắt đầu hoặc nâng cấp thú vẽ tranh' },
  { name: 'diamond painting kit', vi: 'Bộ tranh đính đá', price: 25, ages: [10, 90], g: 'any', tags: ['art', 'wellness'], stores: ['target', 'etsy'], why: 'Thú vui thư giãn, kết quả đẹp để treo', rel: ['parent', 'friend'] },
  { name: 'record player turntable', vi: 'Máy nghe đĩa than', price: 150, ages: [16, 80], g: 'any', tags: ['music', 'home'], stores: ['bestbuy', 'target'], why: 'Nghe nhạc kiểu hoài cổ đang rất thịnh', trending: true },
  { name: 'ukulele starter kit', vi: 'Bộ đàn ukulele cho người mới', price: 60, ages: [8, 70], g: 'any', tags: ['music'], stores: ['target'], why: 'Nhạc cụ dễ học, vui cho mọi lứa tuổi' },
  { name: 'puzzle 1000 piece', vi: 'Tranh ghép 1000 mảnh', price: 20, ages: [10, 99], g: 'any', tags: ['art', 'wellness', 'home'], stores: ['target', 'barnesandnoble'], why: 'Cả nhà cùng ghép trong kỳ nghỉ lễ', occasions: ['christmas', 'thanksgiving'] },
  { name: 'family board game', vi: 'Board game gia đình', price: 30, ages: [6, 90], g: 'any', tags: ['toys', 'gaming'], stores: ['target', 'barnesandnoble'], why: 'Cả nhà quây quần chơi trong dịp lễ', occasions: ['christmas', 'thanksgiving', 'new_year'] },
  { name: 'movie night gift basket', vi: 'Giỏ quà xem phim (bắp, kẹo, thẻ quà)', price: 40, ages: [10, 80], g: 'any', tags: ['movies', 'food'], stores: ['etsy', 'target'], why: 'Một buổi tối xem phim ấm cúng', rel: ['friend', 'coworker', 'sibling'] },
  { name: 'streaming service gift card', vi: 'Thẻ quà streaming', price: 50, ages: [13, 80], g: 'any', tags: ['movies', 'music'], stores: ['target', 'bestbuy'], why: 'Xem phim, nghe nhạc thoải mái' },
  { name: 'anime figure', vi: 'Mô hình nhân vật anime', price: 50, ages: [10, 40], g: 'any', tags: ['anime', 'toys'], stores: ['ebay', 'target', 'barnesandnoble'], why: 'Món sưu tầm cho fan anime' },
  { name: 'manga box set', vi: 'Bộ truyện manga trọn bộ', price: 70, ages: [10, 40], g: 'any', tags: ['anime', 'reading'], stores: ['barnesandnoble', 'target'], why: 'Đọc trọn một bộ truyện yêu thích' },

  // ---- Pets ----
  { name: 'custom pet portrait', vi: 'Tranh vẽ chân dung thú cưng', price: 50, ages: [12, 95], g: 'any', tags: ['pets', 'art', 'home'], stores: ['etsy'], why: 'Người yêu thú cưng nào cũng sẽ cảm động', trending: true },
  { name: 'dog gift box toys treats', vi: 'Hộp quà cho chó (đồ chơi + snack)', price: 35, ages: [10, 90], g: 'any', tags: ['pets'], stores: ['target', 'etsy'], why: 'Tặng "boss" cũng là tặng chủ' },
  { name: 'pet camera treat dispenser', vi: 'Camera thú cưng có ném snack', price: 150, ages: [18, 80], g: 'any', tags: ['pets', 'tech'], stores: ['bestbuy', 'target'], why: 'Đi làm vẫn trò chuyện, cho thú cưng ăn từ xa' },

  // ---- Kids & teens ----
  { name: 'LEGO set', vi: 'Bộ LEGO', price: 60, ages: [5, 60], g: 'any', tags: ['lego', 'toys', 'stem'], stores: ['target', 'barnesandnoble', 'costco'], why: 'Món quà kinh điển, phát triển sáng tạo', rel: ['child'] },
  { name: 'LEGO Technic car', vi: 'LEGO Technic siêu xe', price: 180, ages: [10, 60], g: 'any', tags: ['lego', 'cars', 'stem'], stores: ['target', 'costco'], why: 'Lắp ráp phức tạp, rất "đã" cho người mê xe' },
  { name: 'Magna-Tiles magnetic tiles', vi: 'Bộ xếp hình nam châm Magna-Tiles', price: 60, ages: [3, 9], g: 'any', tags: ['toys', 'stem'], stores: ['target', 'costco'], why: 'Trẻ chơi mãi không chán, giúp tư duy không gian', trending: true },
  { name: 'Squishmallows plush', vi: 'Gấu bông Squishmallows', price: 25, ages: [3, 20], g: 'any', tags: ['toys'], stores: ['target', 'costco'], why: 'Gấu bông mềm đang làm mưa làm gió với trẻ em', trending: true },
  { name: 'Yoto Player kids audio player', vi: 'Máy kể chuyện Yoto cho bé', price: 100, ages: [3, 10], g: 'any', tags: ['toys', 'reading', 'music'], stores: ['target', 'bestbuy'], why: 'Nghe truyện, nhạc không cần màn hình', trending: true },
  { name: 'kids science experiment kit', vi: 'Bộ thí nghiệm khoa học cho trẻ', price: 35, ages: [6, 13], g: 'any', tags: ['stem', 'toys'], stores: ['target', 'barnesandnoble'], why: 'Học mà chơi, khơi gợi tò mò khoa học' },
  { name: 'coding robot for kids', vi: 'Robot lập trình cho trẻ', price: 80, ages: [6, 14], g: 'any', tags: ['stem', 'tech', 'toys'], stores: ['target', 'bestbuy'], why: 'Làm quen lập trình qua trò chơi' },
  { name: 'kids scooter', vi: 'Xe trượt scooter', price: 70, ages: [4, 12], g: 'any', tags: ['sports', 'toys', 'outdoors'], stores: ['target', 'dickssportinggoods', 'costco'], why: 'Vận động ngoài trời vui khỏe' },
  { name: 'kids art supplies kit', vi: 'Bộ đồ vẽ cho bé', price: 30, ages: [3, 12], g: 'any', tags: ['art', 'toys'], stores: ['target', 'barnesandnoble'], why: 'Thỏa sức sáng tạo, vẽ tô màu' },
  { name: 'Barbie Dreamhouse', vi: 'Nhà búp bê Barbie Dreamhouse', price: 180, ages: [3, 10], g: 'f', tags: ['toys'], stores: ['target', 'costco'], why: 'Món quà mơ ước của nhiều bé gái', occasions: ['christmas', 'birthday'] },
  { name: 'Hot Wheels track set', vi: 'Bộ đường đua Hot Wheels', price: 50, ages: [4, 10], g: 'any', tags: ['toys', 'cars'], stores: ['target', 'costco'], why: 'Đường đua tốc độ, chơi cùng bạn bè' },
  { name: 'kids tablet', vi: 'Máy tính bảng cho trẻ', price: 150, ages: [3, 12], g: 'any', tags: ['tech', 'toys', 'reading'], stores: ['bestbuy', 'target'], why: 'Có kiểm soát của phụ huynh, nhiều app học tập' },
  { name: 'teen LED strip lights room decor', vi: 'Đèn LED trang trí phòng', price: 25, ages: [10, 25], g: 'any', tags: ['home', 'tech'], stores: ['target', 'bestbuy'], why: 'Teen rất thích trang trí phòng theo phong cách riêng' },
  { name: 'Roblox gift card', vi: 'Thẻ quà Roblox', price: 25, ages: [7, 16], g: 'any', tags: ['gaming'], stores: ['target', 'bestbuy'], why: 'Trẻ em rất thích tự mua đồ trong game' },
  { name: 'baby activity gym play mat', vi: 'Thảm chơi cho em bé', price: 60, ages: [0, 2], g: 'any', tags: ['toys'], stores: ['target', 'costco'], why: 'Giúp bé vận động và phát triển giác quan' },
  { name: 'baby soft books set', vi: 'Bộ sách vải cho bé', price: 20, ages: [0, 3], g: 'any', tags: ['toys', 'reading'], stores: ['target', 'barnesandnoble'], why: 'An toàn, bé cầm nắm, nhai cũng được' },

  // ---- Office / coworker ----
  { name: 'desk plant succulent', vi: 'Chậu cây để bàn', price: 25, ages: [18, 80], g: 'any', tags: ['office', 'gardening', 'home'], stores: ['etsy', 'homedepot'], why: 'Góc làm việc xanh mát hơn', rel: ['coworker'] },
  { name: 'Moleskine notebook and pen set', vi: 'Bộ sổ Moleskine và bút', price: 35, ages: [16, 80], g: 'any', tags: ['office', 'reading', 'art'], stores: ['barnesandnoble', 'target'], why: 'Quà văn phòng lịch sự, dùng được ngay', rel: ['coworker'] },
  { name: 'mug warmer', vi: 'Đế hâm nóng ly cà phê', price: 25, ages: [18, 80], g: 'any', tags: ['office', 'coffee_tea'], stores: ['target', 'bestbuy'], why: 'Cà phê luôn nóng khi làm việc', rel: ['coworker'] },
  { name: 'Starbucks gift card', vi: 'Thẻ quà Starbucks', price: 25, ages: [14, 90], g: 'any', tags: ['coffee_tea', 'office'], stores: ['target'], why: 'Quà nhỏ tiện lợi, ai cũng dùng được', rel: ['coworker', 'friend'] },
  { name: 'desk organizer wood', vi: 'Kệ gỗ sắp xếp bàn làm việc', price: 35, ages: [18, 70], g: 'any', tags: ['office', 'home'], stores: ['etsy', 'target'], why: 'Bàn làm việc gọn gàng, đẹp mắt', rel: ['coworker'] },

  // ---- Experiences / July 4 / misc ----
  { name: 'American flag outdoor decor', vi: 'Đồ trang trí lá cờ Mỹ ngoài trời', price: 30, ages: [18, 95], g: 'any', tags: ['home', 'outdoors'], stores: ['homedepot', 'target', 'etsy'], why: 'Trang trí nhà cửa đúng tinh thần Independence Day', occasions: ['july_4'] },
  { name: 'picnic backpack set', vi: 'Balo picnic đầy đủ đồ', price: 60, ages: [20, 80], g: 'any', tags: ['outdoors', 'food', 'travel'], stores: ['target', 'macys'], why: 'Picnic xem pháo hoa ngày 4/7', occasions: ['july_4'], rel: ['spouse', 'friend'] },
  { name: 'New Year planner 2027', vi: 'Sổ kế hoạch năm mới 2027', price: 30, ages: [14, 80], g: 'any', tags: ['office', 'reading', 'art'], stores: ['barnesandnoble', 'target', 'etsy'], why: 'Năm mới, kế hoạch mới', occasions: ['new_year'] },
  { name: 'champagne flutes set', vi: 'Bộ ly champagne', price: 40, ages: [21, 90], g: 'any', tags: ['wine', 'home'], stores: ['macys', 'williamssonoma', 'target'], why: 'Nâng ly đón năm mới', occasions: ['new_year'] },
  { name: 'personalized Christmas ornament', vi: 'Quả châu Noel khắc tên', price: 20, ages: [0, 99], g: 'any', tags: ['home'], stores: ['etsy'], why: 'Kỷ niệm Giáng sinh năm nay, treo mỗi năm', occasions: ['christmas'] },
  { name: 'Thanksgiving table centerpiece', vi: 'Đồ trang trí bàn tiệc Thanksgiving', price: 35, ages: [25, 95], g: 'any', tags: ['home'], stores: ['etsy', 'target', 'macys'], why: 'Bàn tiệc Thanksgiving thêm ấm cúng', occasions: ['thanksgiving'], rel: ['parent', 'family'] },
  { name: 'Amazon gift card', vi: 'Thẻ quà Amazon', price: 50, ages: [12, 99], g: 'any', tags: [], stores: [], why: 'Khi chưa chắc họ thích gì, để họ tự chọn' },
  { name: 'Visa gift card', vi: 'Thẻ quà Visa', price: 50, ages: [12, 99], g: 'any', tags: [], stores: ['target', 'costco'], why: 'Linh hoạt nhất, dùng được mọi nơi' },
]
