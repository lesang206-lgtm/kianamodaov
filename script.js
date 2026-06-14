// ============ TAB SWITCHING ============
let currentTab = 'modle';

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        currentTab = tab;
        document.getElementById('tab-' + tab).classList.add('active');
        const search = document.getElementById('searchInput');
        if (tab === 'modle') { search.placeholder = 'Tìm tướng hoặc skin...'; filterHeroes(); }
        else if (tab === 'modpack') { search.placeholder = 'Tìm pack...'; filterPacks(); }
        else if (tab === 'in1') { search.placeholder = 'Tìm tướng...'; filterIn1(); }
        else { search.placeholder = 'Tìm mod...'; filterCamxa(); }
    });
});

// ============ MOD LẺ DATA ============
const heroes = [
    { name: 'Violet', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/f91d8c95b3b0c11c6fe5b8ac20e48cbd5d25650254d571.jpg', skins: [
        { name: 'Violet Sơn Thủy', quality: 'epic', url: '#' },
        { name: 'Violet Tinh Tú', quality: 'rare', url: '#' },
        { name: 'Violet Băng Đảng', quality: 'common', url: '#' },
    ]},
    { name: 'Lauriel', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/18d4327ac2e366a736a060be082bbbef5943917dab8d81.jpg', skins: [
        { name: 'Lauriel Thiên Thần', quality: 'legendary', url: '#' },
        { name: 'Lauriel Hoa Hồng', quality: 'epic', url: '#' },
        { name: 'Lauriel Ánh Sáng', quality: 'rare', url: '#' },
    ]},
    { name: 'Zuka', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/d5166c51f37b444810f2ae3df056920d5c4938c59a4821.jpg', skins: [
        { name: 'Zuka Hỏa Long', quality: 'epic', url: '#' },
        { name: 'Zuka Võ Sĩ', quality: 'rare', url: '#' },
        { name: 'Zuka Mùa Hè', quality: 'common', url: '#' },
    ]},
    { name: 'Ngộ Không', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/aea009bf921dd684d19ee76c0c1441215ef5c39d1bd6b1.jpg', skins: [
        { name: 'Ngộ Không Tề Thiên', quality: 'legendary', url: '#' },
        { name: 'Ngộ Không Đại Náo', quality: 'epic', url: '#' },
        { name: 'Ngộ Không Hỏa Diệm', quality: 'rare', url: '#' },
    ]},
    { name: 'Murad', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/7dba55e7f433ab78ac6bd2cdfeec13495983e122346461.jpg', skins: [
        { name: 'Murad Thương Nhân', quality: 'epic', url: '#' },
        { name: 'Murad Huyền Thoại', quality: 'legendary', url: '#' },
        { name: 'Murad Băng Giá', quality: 'rare', url: '#' },
    ]},
    { name: 'Nakroth', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/c7b840bdacd7e5a8b83af72ccd9ca1815ec64fdc5ffeb1.jpg', skins: [
        { name: 'Nakroth Tử Thần', quality: 'epic', url: '#' },
        { name: 'Nakroth Cơ Giới', quality: 'rare', url: '#' },
        { name: 'Nakroth Hoàng Kim', quality: 'common', url: '#' },
    ]},
    { name: 'Butterfly', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/769a9fe6cb9b9725127a094bb6dd36545f0ed6543592e1.jpg', skins: [
        { name: 'Butterfly Bóng Đêm', quality: 'epic', url: '#' },
        { name: 'Butterfly Hồ Điệp', quality: 'legendary', url: '#' },
        { name: 'Butterfly Hoa Lệ', quality: 'rare', url: '#' },
    ]},
    { name: 'Raz', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/6b79035779ab9195c76d91b3f2e7ca79591e6857831601.jpg', skins: [
        { name: 'Raz Hỏa Hoạn', quality: 'epic', url: '#' },
        { name: 'Raz Võ Sư', quality: 'rare', url: '#' },
        { name: 'Raz Đường Phố', quality: 'common', url: '#' },
    ]},
    { name: 'Zephys', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/zephys-1.jpg', skins: [
        { name: 'Zephys Tử Thần', quality: 'epic', url: '#' },
        { name: 'Zephys Hoàng Kim', quality: 'rare', url: '#' },
    ]},
    { name: 'Airi', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/04999ff87145b9005694ffd78e1530a660017059a8fc11.jpg', skins: [
        { name: 'Airi Hoa Anh Đào', quality: 'legendary', url: '#' },
        { name: 'Airi Samurai', quality: 'epic', url: '#' },
        { name: 'Airi Tuyết', quality: 'rare', url: '#' },
    ]},
    { name: 'Yorn', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/44086d0bc26a170b21038a7cbf9413365c4938b95b2f91.jpg', skins: [
        { name: 'Yorn Tinh Anh', quality: 'epic', url: '#' },
        { name: 'Yorn Hoàng Tộc', quality: 'rare', url: '#' },
        { name: 'Yorn Mũi Tên Bạc', quality: 'common', url: '#' },
    ]},
    { name: "Tel'Annas", role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/5064b1bbcb8dcac94f88292537d6c35459e96577aa90c1.jpg', skins: [
        { name: "Tel'Annas Băng Giá", quality: 'legendary', url: '#' },
        { name: "Tel'Annas Thủy Thủ", quality: 'epic', url: '#' },
        { name: "Tel'Annas Mùa Hè", quality: 'rare', url: '#' },
    ]},
    { name: 'Valhein', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/4b36c6e5e2d1ce9dd9e2841d2902043c5ee04efeb2f2d1.jpg', skins: [
        { name: 'Valhein Tử Thần', quality: 'legendary', url: '#' },
        { name: 'Valhein Đồng Hồ', quality: 'epic', url: '#' },
        { name: 'Valhein Cao Bồi', quality: 'rare', url: '#' },
        { name: 'Valhein Mục Sư', quality: 'common', url: '#' },
    ]},
    { name: 'Thane', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/71e488144b7dc9f13d40321ce0556efc5847d39f2071a1.png', skins: [
        { name: 'Thane Chiến Binh', quality: 'epic', url: '#' },
        { name: 'Thane Hiệp Sĩ', quality: 'rare', url: '#' },
    ]},
    { name: 'Grakk', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/040403525e2882c0e3a6794c31976c89585357ba19a351.png', skins: [
        { name: 'Grakk Ma Quái', quality: 'epic', url: '#' },
        { name: 'Grakk Đầu Bếp', quality: 'rare', url: '#' },
        { name: 'Grakk Halloween', quality: 'common', url: '#' },
    ]},
    { name: 'Mina', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/09d93eb47007482254115f99686694d25847d3e83fdf41.png', skins: [
        { name: 'Mina Chiến Binh', quality: 'epic', url: '#' },
        { name: 'Mina Băng Giá', quality: 'rare', url: '#' },
    ]},
    { name: 'Alice', role: 'Hỗ Trợ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/b9dd8e24c0fbad107475f6e31f5e36365847d373da15b1.png', skins: [
        { name: 'Alice Cổ Tích', quality: 'epic', url: '#' },
        { name: 'Alice Búp Bê', quality: 'rare', url: '#' },
        { name: 'Alice Thỏ Trắng', quality: 'common', url: '#' },
    ]},
    { name: 'Veera', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/82a7e1d31f6b20d3faa502e1a215b76c6595119091e7a2-e1718879982854.jpg', skins: [
        { name: 'Veera Quỷ Dữ', quality: 'epic', url: '#' },
        { name: 'Veera Hồ Ly', quality: 'legendary', url: '#' },
        { name: 'Veera Lễ Hội', quality: 'rare', url: '#' },
    ]},
    { name: 'Krixi', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/7f04b1fd7f0520dd1ccbd1caad6faf1a5847d3f72e85b1.png', skins: [
        { name: 'Krixi Tiên Nữ', quality: 'epic', url: '#' },
        { name: 'Krixi Bươm Bướm', quality: 'rare', url: '#' },
    ]},
    { name: 'Taara', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/f69423f533b12cbcd8ab15a7127e1e445e79e0b77e4ec1.jpg', skins: [
        { name: 'Taara Băng Đảng', quality: 'epic', url: '#' },
        { name: 'Taara Chiến Thần', quality: 'rare', url: '#' },
    ]},
    { name: 'Maloch', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/752c4c954aa4a8f05a1b0be72aa5dc895c0def4d435aa1.jpg', skins: [
        { name: 'Maloch Ác Quỷ', quality: 'legendary', url: '#' },
        { name: 'Maloch Lưỡi Hái', quality: 'epic', url: '#' },
        { name: 'Maloch Hoàng Kim', quality: 'rare', url: '#' },
    ]},
    { name: 'Liliana', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/28b06811cb721a8ecb28d6a1db401e745a9fd3a39ae401.jpg', skins: [
        { name: 'Liliana Hồ Ly', quality: 'legendary', url: '#' },
        { name: 'Liliana Hoa Đào', quality: 'epic', url: '#' },
        { name: 'Liliana Mùa Hè', quality: 'rare', url: '#' },
    ]},
    { name: 'Florentino', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/9527c1cbad1c0656d0a4adf1dcec38e35c25f62d77d671.jpg', skins: [
        { name: 'Florentino Đấu Kiếm', quality: 'epic', url: '#' },
        { name: 'Florentino Hoa Hồng', quality: 'rare', url: '#' },
    ]},
    { name: 'Veres', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/46c5f246040b9e750779aa41ffcbeaa15c3f06d63ce241.jpg', skins: [
        { name: 'Veres Thần Thánh', quality: 'epic', url: '#' },
        { name: 'Veres Bóng Đêm', quality: 'rare', url: '#' },
    ]},
    { name: 'Capheny', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/5c3212f3d7a6f95ad04a309d4d1f340a5ca5c222bda911.jpg', skins: [
        { name: 'Capheny Robot', quality: 'epic', url: '#' },
        { name: 'Capheny Tương Lai', quality: 'rare', url: '#' },
    ]},
    { name: 'Hayate', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/02c8e3d1db8ee8f32913b478884f33e05c8f254a7686f1.jpg', skins: [
        { name: 'Hayate Nhẫn Giả', quality: 'epic', url: '#' },
        { name: 'Hayate Samurai', quality: 'rare', url: '#' },
    ]},
    { name: 'Dirak', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/ab0b68ebd2e8df3116d91231ec0e55fc5e16e1f05c8701-1.jpg', skins: [
        { name: 'Dirak Hoàng Đế', quality: 'epic', url: '#' },
        { name: 'Dirak Hắc Ám', quality: 'rare', url: '#' },
    ]},
    { name: 'Omen', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/00a78d4f7222a428cd06b45252f88a565a73df2c56ad81.jpg', skins: [
        { name: 'Omen Bóng Tối', quality: 'epic', url: '#' },
        { name: 'Omen Ác Mộng', quality: 'rare', url: '#' },
    ]},
    { name: 'Zip', role: 'Hỗ Trợ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/e0f8f382d1be41adc8947bf1b849479b5d3823c7418f71.jpg', skins: [
        { name: 'Zip Mèo Ú', quality: 'epic', url: '#' },
        { name: 'Zip Phi Hành', quality: 'rare', url: '#' },
    ]},
    { name: 'Baldum', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/e751e70db18557783c2d23c9e5383e095b6bb947482b11.jpg', skins: [
        { name: 'Baldum Núi Lửa', quality: 'epic', url: '#' },
        { name: 'Baldum Chiến Binh', quality: 'rare', url: '#' },
    ]},
    { name: 'Paine', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/47861c6d53d72d0dbea2d1dba0b0e0365e8ade6f180931.jpg', skins: [
        { name: 'Paine Bóng Ma', quality: 'epic', url: '#' },
        { name: 'Paine Tử Thần', quality: 'rare', url: '#' },
    ]},
    { name: 'Enzo', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/81d7c827262287ce87639f3bfa048f5a5d149a6d571091.jpg', skins: [
        { name: 'Enzo Săn Mồi', quality: 'epic', url: '#' },
        { name: 'Enzo Tối Thượng', quality: 'rare', url: '#' },
    ]},
    { name: 'Lorion', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/dab2c45af3206cd0ac30b450357aa8ce5fc5264d71f451.jpg', skins: [
        { name: 'Lorion Không Gian', quality: 'epic', url: '#' },
        { name: 'Lorion Thời Gian', quality: 'rare', url: '#' },
    ]},
];

// ============ MOD PACK DATA ============
const modPacks = [
    {
        name: 'All Skin Mod Pack S853',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/f91d8c95b3b0c11c6fe5b8ac20e48cbd5d25650254d571.jpg',
        desc: 'Tổng hợp tất cả skin mới nhất mùa S853. Bao gồm hơn 200 skin cho tất cả tướng. Cập nhật đầy đủ hiệu ứng kỹ năng.',
        url: '#',
        skins: ['Violet Sơn Thủy', 'Lauriel Thiên Thần', 'Zuka Hỏa Long', 'Ngộ Không Tề Thiên', 'Murad Huyền Thoại', 'Nakroth Tử Thần', 'Butterfly Bóng Đêm', 'Raz Hỏa Hoạn', 'Airi Hoa Anh Đào', "Tel'Annas Băng Giá", 'Valhein Tử Thần', 'Maloch Ác Quỷ', 'Liliana Hồ Ly', 'Veera Hồ Ly', 'Lauriel Hoa Hồng', 'Florentino Đấu Kiếm', 'Omen Bóng Tối', 'Paine Bóng Ma', 'Enzo Săn Mồi', 'Dirak Hoàng Đế', 'Capheny Robot', 'Hayate Nhẫn Giả', 'Veres Thần Thánh', 'Airi Samurai'],
    },
    {
        name: 'Mod Skin Tỉ Lệ Vàng',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/18d4327ac2e366a736a060be082bbbef5943917dab8d81.jpg',
        desc: 'Bộ sưu tập skin chất lượng cao với tỉ lệ vàng chuẩn đẹp. Hiệu ứng skill siêu mượt, không lag, không lỗi.',
        url: '#',
        skins: ['Lauriel Hoa Hồng', 'Violet Tinh Tú', 'Zuka Võ Sĩ', 'Murad Băng Giá', 'Butterfly Hoa Lệ', 'Airi Tuyết', 'Raz Võ Sư', 'Ngộ Không Hỏa Diệm', 'Yorn Tinh Anh', 'Veera Lễ Hội', 'Krixi Tiên Nữ', 'Taara Chiến Thần', 'Alice Cổ Tích', 'Thane Chiến Binh', 'Grakk Ma Quái'],
    },
    {
        name: 'Mod Skin Siêu Phẩm LMHT',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/d5166c51f37b444810f2ae3df056920d5c4938c59a4821.jpg',
        desc: 'Skin mod lấy cảm hứng từ các tướng Liên Minh Huyền Thoại. Thay đổi hoàn toàn bộ kỹ năng và hiệu ứng.',
        url: '#',
        skins: ['Zuka Hỏa Long', 'Nakroth Cơ Giới', 'Butterfly Bóng Đêm', 'Raz Đường Phố', 'Zephys Tử Thần', 'Maloch Lưỡi Hái', 'Omen Bóng Tối', 'Paine Tử Thần', 'Dirak Hắc Ám', 'Enzo Tối Thượng'],
    },
    {
        name: 'Mod Skin Anime Collection',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/aea009bf921dd684d19ee76c0c1441215ef5c39d1bd6b1.jpg',
        desc: 'Skin mod chủ đề anime Nhật Bản. Naruto, One Piece, Dragon Ball và nhiều nhân vật hoạt hình nổi tiếng.',
        url: '#',
        skins: ['Ngộ Không Đại Náo', 'Airi Samurai', 'Hayate Nhẫn Giả', 'Murad Huyền Thoại', 'Lauriel Thiên Thần', 'Yorn Hoàng Tộc', "Tel'Annas Thủy Thủ", 'Florentino Hoa Hồng', 'Zip Mèo Ú', 'Alice Búp Bê'],
    },
    {
        name: 'Mod Skin Dark Edition',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/7dba55e7f433ab78ac6bd2cdfeec13495983e122346461.jpg',
        desc: 'Phiên bản bóng tối với tông màu đen - đỏ chủ đạo. Các skin được thiết kế lại với phong cách huyền bí và ma mị.',
        url: '#',
        skins: ['Murad Băng Giá', 'Nakroth Tử Thần', 'Maloch Ác Quỷ', 'Omen Ác Mộng', 'Paine Bóng Ma', 'Veera Quỷ Dữ', 'Dirak Hắc Ám', 'Lorion Không Gian', 'Zephys Tử Thần', 'Butterfly Bóng Đêm', 'Enzo Săn Mồi', 'Raz Hỏa Hoạn'],
    },
    {
        name: 'Mod Skin Mùa Hè S853',
        img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/44086d0bc26a170b21038a7cbf9413365c4938b95b2f91.jpg',
        desc: 'Skin mùa hè mới nhất cho các tướng hot. Phong cách biển đảo, tươi mát, phù hợp cho mùa hè sôi động.',
        url: '#',
        skins: ['Violet Băng Đảng', 'Yorn Mũi Tên Bạc', "Tel'Annas Mùa Hè", 'Krixi Bươm Bướm', 'Liliana Mùa Hè', 'Taara Băng Đảng', 'Capheny Tương Lai', 'Veres Bóng Đêm', 'Zip Phi Hành', 'Baldum Chiến Binh', 'Alice Thỏ Trắng', 'Valhein Cao Bồi', 'Thane Hiệp Sĩ', 'Zuka Mùa Hè'],
    },
];

// ============ MOD SKIN IN1 DATA ============
const heroesIn1 = [
    { name: 'Violet', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/f91d8c95b3b0c11c6fe5b8ac20e48cbd5d25650254d571.jpg', url: '#', desc: 'Mod tổng hợp tất cả skin Violet: Sơn Thủy, Tinh Tú, Băng Đảng và nhiều skin giới hạn. Full hiệu ứng kỹ năng.' },
    { name: 'Lauriel', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/18d4327ac2e366a736a060be082bbbef5943917dab8d81.jpg', url: '#', desc: 'Full skin Lauriel: Thiên Thần, Hoa Hồng, Ánh Sáng. Skin mod chất lượng cao, hiệu ứng đẹp mắt.' },
    { name: 'Zuka', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/d5166c51f37b444810f2ae3df056920d5c4938c59a4821.jpg', url: '#', desc: 'All in one Zuka: Hỏa Long, Võ Sĩ, Mùa Hè. Cập nhật mới nhất.' },
    { name: 'Ngộ Không', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/aea009bf921dd684d19ee76c0c1441215ef5c39d1bd6b1.jpg', url: '#', desc: 'Mod skin Ngộ Không tổng hợp: Tề Thiên, Đại Náo, Hỏa Diệm. Skin chuẩn đẹp.' },
    { name: 'Murad', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/7dba55e7f433ab78ac6bd2cdfeec13495983e122346461.jpg', url: '#', desc: 'Full skin Murad: Thương Nhân, Huyền Thoại, Băng Giá. Mod hiệu ứng cực mượt.' },
    { name: 'Nakroth', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/c7b840bdacd7e5a8b83af72ccd9ca1815ec64fdc5ffeb1.jpg', url: '#', desc: 'All skin Nakroth: Tử Thần, Cơ Giới, Hoàng Kim. Mod không lỗi.' },
    { name: 'Butterfly', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/769a9fe6cb9b9725127a094bb6dd36545f0ed6543592e1.jpg', url: '#', desc: 'Tổng hợp skin Butterfly: Bóng Đêm, Hồ Điệp, Hoa Lệ. Full hiệu ứng.' },
    { name: 'Raz', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/6b79035779ab9195c76d91b3f2e7ca79591e6857831601.jpg', url: '#', desc: 'Mod skin Raz: Hỏa Hoạn, Võ Sư, Đường Phố. Skin chất lượng cao.' },
    { name: 'Zephys', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/zephys-1.jpg', url: '#', desc: 'Full skin Zephys: Tử Thần, Hoàng Kim. Mod mới nhất.' },
    { name: 'Airi', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/04999ff87145b9005694ffd78e1530a660017059a8fc11.jpg', url: '#', desc: 'All skin Airi: Hoa Anh Đào, Samurai, Tuyết. Cập nhật đầy đủ.' },
    { name: 'Yorn', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/44086d0bc26a170b21038a7cbf9413365c4938b95b2f91.jpg', url: '#', desc: 'Mod skin Yorn tổng hợp: Tinh Anh, Hoàng Tộc, Mũi Tên Bạc.' },
    { name: "Tel'Annas", role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/5064b1bbcb8dcac94f88292537d6c35459e96577aa90c1.jpg', url: '#', desc: 'Full skin Tel\'Annas: Băng Giá, Thủy Thủ, Mùa Hè. Skin chuẩn đẹp.' },
    { name: 'Valhein', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/4b36c6e5e2d1ce9dd9e2841d2902043c5ee04efeb2f2d1.jpg', url: '#', desc: 'All in one Valhein: Tử Thần, Đồng Hồ, Cao Bồi, Mục Sư. Đầy đủ nhất.' },
    { name: 'Thane', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/71e488144b7dc9f13d40321ce0556efc5847d39f2071a1.png', url: '#', desc: 'Mod skin Thane: Chiến Binh, Hiệp Sĩ. Hiệu ứng đẹp.' },
    { name: 'Grakk', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/040403525e2882c0e3a6794c31976c89585357ba19a351.png', url: '#', desc: 'Full skin Grakk: Ma Quái, Đầu Bếp, Halloween. Skin vui nhộn.' },
    { name: 'Mina', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/09d93eb47007482254115f99686694d25847d3e83fdf41.png', url: '#', desc: 'All skin Mina: Chiến Binh, Băng Giá. Mod mới.' },
    { name: 'Alice', role: 'Hỗ Trợ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/b9dd8e24c0fbad107475f6e31f5e36365847d373da15b1.png', url: '#', desc: 'Mod skin Alice: Cổ Tích, Búp Bê, Thỏ Trắng. Dễ thương.' },
    { name: 'Veera', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/82a7e1d31f6b20d3faa502e1a215b76c6595119091e7a2-e1718879982854.jpg', url: '#', desc: 'Full skin Veera: Quỷ Dữ, Hồ Ly, Lễ Hội. Skin siêu phẩm.' },
    { name: 'Krixi', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/7f04b1fd7f0520dd1ccbd1caad6faf1a5847d3f72e85b1.png', url: '#', desc: 'All skin Krixi: Tiên Nữ, Bươm Bướm. Nhẹ, đẹp.' },
    { name: 'Taara', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/f69423f533b12cbcd8ab15a7127e1e445e79e0b77e4ec1.jpg', url: '#', desc: 'Mod skin Taara: Băng Đảng, Chiến Thần. Cực chất.' },
    { name: 'Maloch', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/752c4c954aa4a8f05a1b0be72aa5dc895c0def4d435aa1.jpg', url: '#', desc: 'Full skin Maloch: Ác Quỷ, Lưỡi Hái, Hoàng Kim. Hiệu ứng khủng.' },
    { name: 'Liliana', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/28b06811cb721a8ecb28d6a1db401e745a9fd3a39ae401.jpg', url: '#', desc: 'All skin Liliana: Hồ Ly, Hoa Đào, Mùa Hè. Skin cực xinh.' },
    { name: 'Florentino', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/9527c1cbad1c0656d0a4adf1dcec38e35c25f62d77d671.jpg', url: '#', desc: 'Mod skin Florentino: Đấu Kiếm, Hoa Hồng. Chất lượng.' },
    { name: 'Veres', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/46c5f246040b9e750779aa41ffcbeaa15c3f06d63ce241.jpg', url: '#', desc: 'Full skin Veres: Thần Thánh, Bóng Đêm. Đẹp xuất sắc.' },
    { name: 'Capheny', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/5c3212f3d7a6f95ad04a309d4d1f340a5ca5c222bda911.jpg', url: '#', desc: 'All skin Capheny: Robot, Tương Lai. Mod mới cập nhật.' },
    { name: 'Hayate', role: 'Xạ Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/02c8e3d1db8ee8f32913b478884f33e05c8f254a7686f1.jpg', url: '#', desc: 'Mod skin Hayate: Nhẫn Giả, Samurai. Chuẩn đẹp, không lỗi.' },
    { name: 'Dirak', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/ab0b68ebd2e8df3116d91231ec0e55fc5e16e1f05c8701-1.jpg', url: '#', desc: 'Full skin Dirak: Hoàng Đế, Hắc Ám. Skin siêu phẩm.' },
    { name: 'Omen', role: 'Đấu Sĩ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/00a78d4f7222a428cd06b45252f88a565a73df2c56ad81.jpg', url: '#', desc: 'All skin Omen: Bóng Tối, Ác Mộng. Mod full hiệu ứng.' },
    { name: 'Zip', role: 'Hỗ Trợ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/e0f8f382d1be41adc8947bf1b849479b5d3823c7418f71.jpg', url: '#', desc: 'Mod skin Zip: Mèo Ú, Phi Hành. Cực kỳ đáng yêu.' },
    { name: 'Baldum', role: 'Đỡ Đòn', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/e751e70db18557783c2d23c9e5383e095b6bb947482b11.jpg', url: '#', desc: 'Full skin Baldum: Núi Lửa, Chiến Binh. Skin mạnh mẽ.' },
    { name: 'Paine', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/47861c6d53d72d0dbea2d1dba0b0e0365e8ade6f180931.jpg', url: '#', desc: 'All skin Paine: Bóng Ma, Tử Thần. Skin huyền bí.' },
    { name: 'Enzo', role: 'Sát Thủ', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/81d7c827262287ce87639f3bfa048f5a5d149a6d571091.jpg', url: '#', desc: 'Mod skin Enzo: Săn Mồi, Tối Thượng. Chất lượng cao.' },
    { name: 'Lorion', role: 'Pháp Sư', img: 'https://lienquan.garena.vn/wp-content/uploads/2024/05/dab2c45af3206cd0ac30b450357aa8ce5fc5264d71f451.jpg', url: '#', desc: 'Full skin Lorion: Không Gian, Thời Gian. Mod đẹp nhất.' },
];

// ============ CAM XA & FPS DATA ============
const camxaMods = [
    {
        name: 'Cam Xa 1.5 Lần',
        desc: 'Camera zoom out gấp 1.5 lần so với mặc định. Giúp xem rõ toàn bộ giao tranh, teamfight. Phù hợp cho tướng như Valhein, Violet, Tel\'Annas.',
        url: '#',
        features: ['Thu nhỏ giao diện nhưng vẫn rõ nét', 'Không bị lỗi hình ảnh', 'Tương thích mọi phiên bản', 'Nhẹ, không lag']
    },
    {
        name: 'Cam Xa 2 Lần',
        desc: 'Camera zoom out 2x, quan sát cả bản đồ tốt hơn. Thích hợp cho người chơi tank và hỗ trợ, cần nhìn rõ vị trí đồng đội.',
        url: '#',
        features: ['Quan sát từ xa, bắt gank dễ dàng', 'Chơi hỗ trợ / tank hiệu quả', 'Phù hợp máy cấu hình thấp', 'Dễ cài đặt']
    },
    {
        name: 'Cam Xa 3 Lần (Zoom Max)',
        desc: 'Camera zoom xa tối đa 3 lần. Tầm nhìn siêu rộng, phát hiện đối phương từ rất sớm. Lưu ý: giao diện skill có thể thu nhỏ.',
        url: '#',
        features: ['Tầm nhìn cực rộng', 'Phát hiện sớm các tình huống nguy hiểm', 'Cần thời gian làm quen', 'Có thể chỉnh lại độ nhạy camera']
    },
    {
        name: 'FPS 60 Không Giới Hạn',
        desc: 'Mở khóa mượt mà 60FPS trên mọi thiết bị, kể cả máy cấu hình thấp. Không còn giật lag trong giao tranh.',
        url: '#',
        features: ['Mở khóa FPS 60 mượt mà', 'Giảm thiểu tụt FPS khi giao tranh', 'Game nhẹ hơn, nóng máy ít hơn', 'Hỗ trợ máy cấu hình yếu']
    },
    {
        name: 'FPS 90 (60FPS+)',
        desc: 'Đẩy FPS lên 90 cho thiết bị mạnh, giúp thao tác nhanh nhạy hơn. Enemy movement prediction cũng được cải thiện.',
        url: '#',
        features: ['FPS 90 siêu mượt', 'Giảm độ trễ phản hồi', 'Chơi game cảm giác như 120Hz', 'Dành cho máy cấu hình cao']
    },
    {
        name: 'Cam Xa + FPS 60 (All in One)',
        desc: 'Kết hợp cam xa 2x và FPS 60 không giới hạn. Trải nghiệm toàn diện vừa quan sát rộng vừa chơi mượt mà. Được nhiều người dùng nhất.',
        url: '#',
        features: ['Cam xa 2 lần + FPS 60', 'All in One - chỉ cần cài 1 file', 'Tương thích mọi phiên bản game', 'Cộng đồng khuyên dùng']
    },
    {
        name: 'Cam Xa + FPS 90 (Cao Cấp)',
        desc: 'Gói cao cấp cam xa 2.5x + FPS 90. Trải nghiệm đỉnh cao cho máy mạnh. Cảnh báo: nên dùng máy có RAM 6GB trở lên.',
        url: '#',
        features: ['Cam xa 2.5x', 'FPS 90 siêu mượt', 'Full tính năng premium', 'Yêu cầu cấu hình cao']
    },
    {
        name: 'Anti Ban Cam Xa & FPS',
        desc: 'Phiên bản an toàn, tránh bị Garena phát hiện. Dành cho người lo ngại về vấn đề ban tài khoản. Giảm hiệu quả zoom nhưng vẫn tốt hơn mặc định.',
        url: '#',
        features: ['An toàn, giảm nguy cơ ban', 'Cam xa nhẹ 1.3x', 'FPS 60 ổn định', 'Được test kỹ trước khi phát hành']
    },
    {
        name: 'Ultra Pack: Cam Xa + FPS + No Fog',
        desc: 'Gói cực mạnh kết hợp cam xa 2x, FPS 90 và bỏ sương mù. Cảnh báo: Có thể bị Garena phát hiện! Chỉ dùng acc phụ.',
        url: '#',
        features: ['Cam xa 2x', 'FPS 90', 'No Fog (bỏ sương mù)', 'Chỉ dùng acc phụ - rủi ro cao']
    },
];

// ============ CAM XA & FPS RENDER ============
function renderCamxa(filtered) {
    const grid = document.getElementById('grid-camxa');
    grid.innerHTML = filtered.map((mod, idx) => `
        <div class="camxa-card">
            <div class="camxa-header">
                <div class="camxa-icon">&#9881;</div>
                <h3>${mod.name}</h3>
            </div>
            <div class="camxa-desc">${mod.desc}</div>
            <div class="camxa-features">
                ${mod.features.map(f => `<span class="camxa-tag">${f}</span>`).join('')}
            </div>
            <div class="camxa-actions">
                <a href="${mod.url}" class="camxa-download" target="_blank">&#8595; Tải Xuống</a>
            </div>
        </div>
    `).join('');
    document.getElementById('count-camxa').textContent = filtered.length > 0 ? `${filtered.length} mod được tìm thấy` : '';
}

function filterCamxa() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    let f = camxaMods;
    if (q) f = f.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.features.some(f => f.toLowerCase().includes(q)));
    renderCamxa(f);
}

// ============ COMMON HELPERS ============
const qualityLabels = { common: 'Thường', rare: 'Hiếm', epic: 'Siêu Phẩm', legendary: 'Huyền Thoại' };
const roleClassMap = { 'Xạ Thủ': 'XạThủ', 'Pháp Sư': 'PhápSư', 'Đấu Sĩ': 'ĐấuSĩ', 'Sát Thủ': 'SátThủ', 'Đỡ Đòn': 'ĐỡĐòn', 'Hỗ Trợ': 'HỗTrợ' };
const roleColors = { 'Xạ Thủ': { from: '#dc3545', to: '#a71d2a' }, 'Pháp Sư': { from: '#6f42c1', to: '#4a248a' }, 'Đấu Sĩ': { from: '#fd7e14', to: '#c25d00' }, 'Sát Thủ': { from: '#28a745', to: '#1a7a32' }, 'Đỡ Đòn': { from: '#007bff', to: '#0056b3' }, 'Hỗ Trợ': { from: '#e83e8c', to: '#b11a6b' } };

function heroImg(name, role) {
    const hero = heroes.find(h => h.name === name) || heroesIn1.find(h => h.name === name);
    if (hero && hero.img) return hero.img;
    const initial = name.split("'")[0].charAt(0).toUpperCase();
    const c = roleColors[role] || { from: '#555', to: '#333' };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${c.from}"/><stop offset="100%" style="stop-color:${c.to}"/></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(#bg)"/><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/><text x="50" y="50" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-size="40" font-weight="700" fill="#fff">${initial}</text><path d="M0 50 Q25 30 50 50 T100 50" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2"/></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// ============ TAB 1: MOD LẺ ============
let modleRole = 'all';

function renderHeroes(filtered) {
    const grid = document.getElementById('grid-modle');
    const source = currentTab === 'modle' ? heroes : heroesIn1;
    grid.innerHTML = filtered.map((hero, idx) => `
        <div class="hero-card" onclick="openModleModal(${source.indexOf(hero)})">
            <div class="hero-avatar" style="background:none;border:none">
                <img src="${heroImg(hero.name, hero.role)}" alt="${hero.name}" class="avatar-img" loading="lazy">
            </div>
            <h3>${hero.name}</h3>
            <span class="hero-role ${roleClassMap[hero.role]}">${hero.role}</span>
            <div class="skin-count">${hero.skins.length} skin</div>
        </div>
    `).join('');
    document.getElementById('count-modle').textContent = filtered.length > 0 ? `${filtered.length} tướng được tìm thấy` : '';
}

function filterHeroes() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    let f = heroes;
    if (modleRole !== 'all') f = f.filter(h => h.role === modleRole);
    if (q) f = f.filter(h => h.name.toLowerCase().includes(q) || h.skins.some(s => s.name.toLowerCase().includes(q)));
    renderHeroes(f);
}

function filterByRole(role) {
    modleRole = role;
    const btns = document.querySelectorAll('#tab-modle .filter-btn');
    btns.forEach(b => b.classList.remove('active'));
    if (role === 'all') btns[0].classList.add('active');
    else [...btns].find(b => b.textContent === role)?.classList.add('active');
    filterHeroes();
}

function openModleModal(idx) {
    const hero = heroes[idx];
    const overlay = document.getElementById('modalOverlay');
    document.getElementById('modalContent').innerHTML = `
        <div class="modal-header">
            <img src="${heroImg(hero.name, hero.role)}" alt="${hero.name}" class="modal-avatar-img">
            <h2>${hero.name}</h2>
            <span class="hero-role ${roleClassMap[hero.role]}">${hero.role}</span>
        </div>
        <div class="skin-list">
            ${hero.skins.map(s => `
                <div class="skin-item">
                    <div class="skin-info">
                        <span class="skin-name">${s.name}</span>
                        <span class="skin-quality ${s.quality}">${qualityLabels[s.quality]}</span>
                    </div>
                    <a href="${s.url}" class="download-btn" target="_blank">&#8595; Tải</a>
                </div>
            `).join('')}
        </div>
    `;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ============ TAB 2: MOD PACK ============
let packSearch = '';

function renderPacks(filtered) {
    const grid = document.getElementById('grid-modpack');
    grid.innerHTML = filtered.map(p => `
        <div class="pack-card">
            <img src="${p.img}" alt="${p.name}" class="pack-img" loading="lazy" onerror="this.src='${heroImg(p.name, '')}'">
            <div class="pack-body">
                <h3>${p.name}</h3>
                <div class="pack-desc">${p.desc}</div>
                <div class="pack-skins">
                    <h4>Danh sách skin trong pack</h4>
                    ${p.skins.map(s => `<span class="pack-skin-tag">${s}</span>`).join('')}
                </div>
                <a href="${p.url}" class="pack-download" target="_blank">&#8595; Tải Xuống</a>
            </div>
        </div>
    `).join('');
    document.getElementById('count-modpack').textContent = filtered.length > 0 ? `${filtered.length} pack được tìm thấy` : '';
}

function filterPacks() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    let f = modPacks;
    if (q) f = f.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.skins.some(s => s.toLowerCase().includes(q)));
    renderPacks(f);
}

// ============ TAB 3: MOD SKIN IN1 ============
let in1Role = 'all';

function renderIn1(filtered) {
    const grid = document.getElementById('grid-in1');
    grid.innerHTML = filtered.map((hero, idx) => `
        <div class="hero-card" onclick="openIn1Modal(${heroesIn1.indexOf(hero)})">
            <div class="hero-avatar" style="background:none;border:none">
                <img src="${heroImg(hero.name, hero.role)}" alt="${hero.name}" class="avatar-img" loading="lazy">
            </div>
            <h3>${hero.name}</h3>
            <span class="hero-role ${roleClassMap[hero.role]}">${hero.role}</span>
            <div class="skin-count">1 link tải</div>
        </div>
    `).join('');
    document.getElementById('count-in1').textContent = filtered.length > 0 ? `${filtered.length} tướng được tìm thấy` : '';
}

function filterIn1() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    let f = heroesIn1;
    if (in1Role !== 'all') f = f.filter(h => h.role === in1Role);
    if (q) f = f.filter(h => h.name.toLowerCase().includes(q) || h.desc.toLowerCase().includes(q));
    renderIn1(f);
}

function filterIn1Role(role) {
    in1Role = role;
    const btns = document.querySelectorAll('#tab-in1 .filter-btn');
    btns.forEach(b => b.classList.remove('active'));
    if (role === 'all') btns[0].classList.add('active');
    else [...btns].find(b => b.textContent === role)?.classList.add('active');
    filterIn1();
}

function openIn1Modal(idx) {
    const hero = heroesIn1[idx];
    const overlay = document.getElementById('modalOverlay');
    document.getElementById('modalContent').innerHTML = `
        <div class="modal-header">
            <img src="${heroImg(hero.name, hero.role)}" alt="${hero.name}" class="modal-avatar-img">
            <h2>${hero.name}</h2>
            <span class="hero-role ${roleClassMap[hero.role]}">${hero.role}</span>
        </div>
        <div class="modal-desc">${hero.desc}</div>
        <a href="${hero.url}" class="modal-download-btn" target="_blank">&#8595; Tải Mod Skin ${hero.name}</a>
    `;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ============ SEARCH GLOBAL ============
document.getElementById('searchInput').addEventListener('input', () => {
    if (currentTab === 'modle') filterHeroes();
    else if (currentTab === 'modpack') filterPacks();
    else if (currentTab === 'in1') filterIn1();
    else filterCamxa();
});

// ============ GUIDE MODAL ============
function openGuide() {
    document.getElementById('guideContent').innerHTML = `
        <div class="modal-header">
            <h2 style="font-size:22px">&#9654; Hướng dẫn cài mod skin</h2>
        </div>
        <div class="guide-video-wrap">
            <iframe src="https://www.youtube.com/embed/B8z_nrCqJL0" allowfullscreen></iframe>
        </div>
        <div class="guide-links">
            <div class="guide-link-item">
                <span class="label">Resources</span>
                <span class="link-val" id="linkResources">https://tinyurl.com/Resources-KianaMod</span>
                <button class="copy-btn" onclick="copyLink('linkResources')">Sao chép</button>
            </div>
            <div class="guide-link-item">
                <span class="label">MT Manager</span>
                <span class="link-val" id="linkMT">https://mt-manager.net/download/</span>
                <button class="copy-btn" onclick="copyLink('linkMT')">Sao chép</button>
            </div>
        </div>
        <div class="guide-note">
            <strong>&#9432; Lưu ý:</strong> Xem video hướng dẫn ở trên để biết cách cài mod chi tiết.
            Sau khi tải file mod về, dùng <strong>MT Manager</strong> để giải nén và thay thế file trong thư mục game.
        </div>
    `;
    document.getElementById('guideOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGuide() {
    document.getElementById('guideOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function copyLink(id) {
    const text = document.getElementById(id).textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector(`#${id}`).nextElementSibling;
        const orig = btn.textContent;
        btn.textContent = '&#10003; Đã copy';
        btn.style.borderColor = '#28a745';
        btn.style.color = '#28a745';
        setTimeout(() => {
            btn.textContent = orig;
            btn.style.borderColor = '';
            btn.style.color = '';
        }, 2000);
    });
}

// ============ MODAL ============
document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});
document.getElementById('guideOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeGuide();
});

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeGuide(); }
});

// ============ INIT ============
renderHeroes(heroes);
