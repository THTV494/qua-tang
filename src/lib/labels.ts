import type { Gender, Occasion, Relationship } from './types'

export const RELATIONSHIPS: { value: Relationship; label: string }[] = [
  { value: 'spouse', label: 'Vợ / Chồng' },
  { value: 'parent', label: 'Bố / Mẹ' },
  { value: 'child', label: 'Con cái' },
  { value: 'sibling', label: 'Anh chị em' },
  { value: 'family', label: 'Họ hàng' },
  { value: 'friend', label: 'Bạn bè' },
  { value: 'coworker', label: 'Đồng nghiệp' },
]

export const GENDERS: { value: Gender; label: string }[] = [
  { value: 'female', label: 'Nữ' },
  { value: 'male', label: 'Nam' },
  { value: 'other', label: 'Khác / Không rõ' },
]

export const OCCASIONS: { value: Occasion; label: string; emoji: string }[] = [
  { value: 'christmas', label: 'Christmas', emoji: '🎄' },
  { value: 'thanksgiving', label: 'Thanksgiving', emoji: '🦃' },
  { value: 'new_year', label: 'New Year / Tết', emoji: '🎆' },
  { value: 'birthday', label: 'Sinh nhật', emoji: '🎂' },
  { value: 'july_4', label: 'July 4th', emoji: '🇺🇸' },
  { value: 'other', label: 'Dịp khác', emoji: '🎁' },
]

/** Interest tags. Keys are used by the catalog; labels are shown in the UI. */
export const INTERESTS: { value: string; label: string }[] = [
  { value: 'cooking', label: 'Nấu ăn' },
  { value: 'baking', label: 'Làm bánh' },
  { value: 'coffee_tea', label: 'Cà phê / Trà' },
  { value: 'wine', label: 'Rượu vang' },
  { value: 'tech', label: 'Công nghệ' },
  { value: 'gaming', label: 'Chơi game' },
  { value: 'reading', label: 'Đọc sách' },
  { value: 'beauty', label: 'Làm đẹp' },
  { value: 'skincare', label: 'Chăm sóc da' },
  { value: 'fashion', label: 'Thời trang' },
  { value: 'jewelry', label: 'Trang sức' },
  { value: 'fitness', label: 'Tập gym / Yoga' },
  { value: 'sports', label: 'Thể thao' },
  { value: 'golf', label: 'Golf' },
  { value: 'outdoors', label: 'Dã ngoại / Camping' },
  { value: 'travel', label: 'Du lịch' },
  { value: 'music', label: 'Âm nhạc' },
  { value: 'movies', label: 'Phim ảnh' },
  { value: 'art', label: 'Vẽ / Thủ công' },
  { value: 'photography', label: 'Chụp ảnh' },
  { value: 'home', label: 'Trang trí nhà' },
  { value: 'gardening', label: 'Làm vườn' },
  { value: 'pets', label: 'Thú cưng' },
  { value: 'wellness', label: 'Thư giãn / Sức khỏe' },
  { value: 'cars', label: 'Xe hơi' },
  { value: 'diy', label: 'Sửa chữa / DIY' },
  { value: 'toys', label: 'Đồ chơi' },
  { value: 'stem', label: 'Khoa học / STEM' },
  { value: 'lego', label: 'LEGO' },
  { value: 'anime', label: 'Anime / Manga' },
  { value: 'food', label: 'Ăn vặt / Ẩm thực' },
  { value: 'office', label: 'Văn phòng' },
]

export const relationshipLabel = (v: string) =>
  RELATIONSHIPS.find((r) => r.value === v)?.label ?? v
export const genderLabel = (v: string) => GENDERS.find((g) => g.value === v)?.label ?? v
export const occasionLabel = (v: string) => {
  const o = OCCASIONS.find((x) => x.value === v)
  return o ? `${o.emoji} ${o.label}` : v
}
export const interestLabel = (v: string) => INTERESTS.find((i) => i.value === v)?.label ?? v

export const BUDGET_PRESETS = [
  { label: 'Dưới $25', min: 0, max: 25 },
  { label: '$25–50', min: 25, max: 50 },
  { label: '$50–100', min: 50, max: 100 },
  { label: '$100–200', min: 100, max: 200 },
  { label: '$200–500', min: 200, max: 500 },
]
