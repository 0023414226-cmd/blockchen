# 🗳️ 2 VOTERS CỨNG CHO HỆ THỐNG BẦU CỬ

## 📝 Danh sách 2 Voters cứng

Để test voting dễ dàng, hệ thống được cấu hình với **2 voters cứng**. Mỗi lần test, bạn có thể:
1. Reset tất cả votes bằng nút **"🔄 Reset"** trên frontend
2. Mint tokens cho 2 voters
3. Switch account trong MetaMask để test từng voter

---

## 🔧 SETUP BAN ĐẦU (Chỉ làm 1 lần)

### **Bước 1: Tạo 2 Account trong MetaMask**

1. Mở MetaMask → Click avatar → **"Create account"**
2. Đặt tên: **"Voter 1"**
3. Lặp lại: Tạo **"Voter 2"**

Copy địa chỉ của 2 accounts này vào file này ↓

---

### **Bước 2: Cập nhật Wallet Addresses**

Thay thế các địa chỉ dưới đây bằng wallet của bạn:

```javascript
// VOTERS_CONFIG.md (UPDATE THESE)
VOTER_1_ADDRESS = "0x1111111111111111111111111111111111111111"  // ← THAY ĐỔI
VOTER_2_ADDRESS = "0x2222222222222222222222222222222222222222"  // ← THAY ĐỔI

TOKEN_ADDRESS = "0x6513e57F89B5929b481E71a7299cFc1edead64BD"
VOTING_ADDRESS = "0x63b188c468f5D007EbB5CA53a4325bF0931FE1BD"
```

---

### **Bước 3: Mint Tokens cho 2 Voters (Remix)**

1. Vào Remix → **VotingToken** (deployed)
2. Tìm `mint()` function
3. Mint cho **Voter 1**:
   - **to**: `VOTER_1_ADDRESS`
   - **amount**: `2000000000000000000` (2 tokens)
   - Click **transact** ✅

4. Lặp lại cho **Voter 2** (mint 2 tokens)

---

## 🎮 HƯỚNG DẪN TEST (Mỗi lần chạy)

### **Cách 1: Dùng Nút RESET trên Frontend (Nhanh nhất)**

1. Frontend loaded → Click **"🔄 Reset"** button ✅
   - Xoá tất cả votes
   - Sẵn sàng để test từ đầu

2. Switch MetaMask sang **"Voter 1"** account
3. Reload trang → Thấy 2.00 tokens
4. Click **"Bình chọn"** (Vote) → ✅ Vote thành công!
5. Thấy `hasVoted = true`

---

### **Cách 2: Reset Thủ Công (Nếu nút không hoạt động)**

1. Vào Remix → **VotingContract** (deployed)
2. Click `resetAllVotes()` → **transact** ✅
3. Reload frontend

---

## 📊 Danh sách Candidates (Cứng)

VotingContract mới sẽ **tự tạo sẵn 2 ứng viên** ngay khi deploy:
- ID 0: "NGƯỜI ĐƯỢC BẦU CỬ 1"
- ID 1: "NGƯỜI ĐƯỢC BẦU CỬ 2"

---

## ✨ Các Hàm Admin (Chỉ Owner)

```solidity
resetAllVotes()           // Reset tất cả votes (nút trên frontend)
resetVoter(address user)  // Reset vote của 1 user cụ thể
```

**Chỉ wallet deploy smart contract mới có quyền dùng!**

---

## 🚀 Quy Trình Test Hoàn Chỉnh

```
1. Click "🔄 Reset" button trên frontend
   ↓
2. Switch MetaMask → Voter 1
   ↓
3. Reload page → Thấy 2.00 tokens
   ↓
4. Click "Bình chọn" cho ứng viên → Vote thành công ✅
   ↓
5. Switch MetaMask → Voter 2
   ↓
6. Reload page → Vote cho ứng viên khác → Vote thành công ✅
   ↓
7. Xem kết quả bầu cử trên "Total Votes" card
```

---

## 🐛 Troubleshooting

**Lỗi: "Only owner can call this"**
- Bạn không phải owner contract
- Chỉ wallet deploy mới có thể reset
- Dùng wallet deploy để test reset

**Lỗi: "You already voted"**
- Cần switch sang account khác
- Hoặc click Reset button trước
- Hoặc dùng resetVoter(address) trên Remix

**Lỗi: "You have no voting tokens"**
- Mint tokens cho account này trước
- Đảm bảo balance ≥ 0.01 tokens

---

## 📝 ADMIN WALLETS (Update nếu cần)

**Owner (Deploy):** `0x28CDf139189255c320bd36Af9142F1855dFDdA23`
- Chỉ owner mới reset được

**Voter 1:** `0x1111111111111111111111111111111111111111`
- Balance: 2.00 tokens ✅

**Voter 2:** `0x2222222222222222222222222222222222222222`
- Balance: 2.00 tokens ✅

---

## ✅ Checklist Setup

- [ ] Tạo 2 accounts trong MetaMask
- [ ] Copy wallet addresses vào file này
- [ ] Mint 2 tokens cho Voter 1 (Remix)
- [ ] Mint 2 tokens cho Voter 2 (Remix)
- [ ] Frontend load thành công
- [ ] Nút "🔄 Reset" hiển thị trên frontend
- [ ] Test vote từ Voter 1 → Thành công ✅
- [ ] Test vote từ Voter 2 → Thành công ✅
- [ ] Click Reset → Reset lại để test từ đầu

---

**Bây giờ ready để test! 🚀**
