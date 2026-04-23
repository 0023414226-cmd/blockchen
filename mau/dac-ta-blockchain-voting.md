**ĐẶC TẢ PHẦN MỀM HỆ THỐNG BẦU CỬ TRÊN BLOCKCHAIN (BLOCKCHAIN VOTING SYSTEM)**

**1. Giới thiệu**

**1.1 Mục đích**

Tài liệu này mô tả các yêu cầu của **Hệ thống bầu cử trên blockchain (Blockchain Voting System)**,
nhằm làm cơ sở cho việc **phân tích, thiết kế, phát triển, cấu hình triển khai, kiểm thử và bảo trì**.

Phạm vi mô tả dựa trên mã nguồn và tài liệu hiện có trong dự án, bao gồm:

- Smart contract: VotingToken và VotingContract

- Frontend: ứng dụng web (Next.js) tương tác blockchain qua ví (MetaMask)

**1.2 Phạm vi hệ thống**

Hệ thống cho phép người dùng:

- Kết nối ví (MetaMask thông qua wagmi connectors)

- Xem danh sách ứng viên và số phiếu theo thời gian thực (poll định kỳ)

- Bỏ phiếu on-chain với **trọng số phiếu = số dư token** tại thời điểm bỏ phiếu

- Hiển thị tổng phiếu và ứng viên dẫn đầu

- (Admin/Owner) reset toàn bộ phiếu bầu on-chain qua hàm smart contract và nút “Reset” trên frontend

**1.3 Đối tượng sử dụng tài liệu**

- Nhóm phát triển (frontend + smart contract)

- Người vận hành/ban tổ chức cuộc bầu cử (owner triển khai contract và phân phối token)

- Người tham gia bỏ phiếu (voter)

**1.4 Định nghĩa, từ viết tắt**

- **SRS**: Software Requirements Specification (Đặc tả yêu cầu phần mềm)

- **FR**: Functional Requirement (Yêu cầu chức năng)

- **NFR**: Non-functional Requirement (Yêu cầu phi chức năng)

- **Token**: VotingToken (token dùng làm quyền bầu cử)

- **Owner**: địa chỉ triển khai VotingContract/VotingToken (có quyền quản trị theo contract)

- **Voter**: người bỏ phiếu bằng ví Ethereum

- **On-chain**: dữ liệu/logic chạy trên blockchain thông qua smart contract

- **DApp**: ứng dụng phi tập trung (decentralized application)

**2. Mô tả tổng quan**

**2.1 Góc nhìn sản phẩm**

Hệ thống gồm 2 lớp chính:

1) **Smart Contracts (Solidity)**

- **VotingToken**: token theo giao diện IERC20 tối thiểu; hỗ trợ `mint`, `batchMint`, `burn`, `transfer`, `approve`, `transferFrom`.

- **VotingContract**: quản lý ứng viên và phiếu bầu; lưu vết trạng thái đã vote; hỗ trợ reset (owner) và thu hồi phiếu (người đã vote).

2) **Frontend Web App**

- Hiển thị ứng viên, số phiếu, phần trăm, tổng phiếu, trạng thái voter.

- Gửi giao dịch vote/reset tới smart contract thông qua signer từ MetaMask.

- Poll dữ liệu định kỳ 5 giây.

- Có bộ đếm thời gian 180 giây để “kết thúc bầu cử” ở phía UI (không phải ràng buộc on-chain).

**2.2 Các nhóm người dùng**

  --------------------------------------------
  **Người dùng**   **Mô tả**
  ---------------  ---------------------------
  Voter            Kết nối ví, xem ứng viên,
                   bỏ phiếu theo token nắm giữ

  Owner/Admin      Deploy contract, mint token,
                   thêm ứng viên (nếu cần),
                   reset phiếu bầu
  --------------------------------------------

**2.3 Giả định và ràng buộc**

- Người dùng có ví Ethereum trong trình duyệt (ví dụ MetaMask).

- Địa chỉ token/voting contract và chainId được cấu hình thông qua biến môi trường.

- Frontend “kết thúc bầu cử” theo bộ đếm 180 giây chỉ là **ràng buộc ở UI**; smart contract hiện không chặn vote theo thời gian.

- Quyền owner trong contract là quyền quan trọng:

  - VotingToken: chỉ owner được `mint`/`batchMint`.

  - VotingContract: chỉ owner được `addCandidate`, `resetVoter`, `resetAllVotes`.

- VotingContract tự khởi tạo sẵn 2 ứng viên “cứng” ngay khi deploy:

  - ID 0: “NGƯỜI ĐƯỢC BẦU CỬ 1”

  - ID 1: “NGƯỜI ĐƯỢC BẦU CỬ 2”

**3. Yêu cầu chức năng (Functional Requirements)**

**FR-01: Kết nối ví người dùng**

Hệ thống phải cho phép người dùng:

- Kết nối ví thông qua danh sách connectors và hiển thị địa chỉ đã kết nối (dạng rút gọn).

- Ngắt kết nối ví.

**FR-02: Tải và hiển thị danh sách ứng viên**

Hệ thống phải:

- Đọc danh sách ứng viên từ smart contract (`getCandidates()`).

- Hiển thị tối thiểu: `id`, `name`, `voteCount`.

- Tính tổng số phiếu và phần trăm mỗi ứng viên dựa trên tổng phiếu hiện tại.

**FR-03: Theo dõi trạng thái đã bỏ phiếu của voter**

Hệ thống phải:

- Kiểm tra `hasVoted(address)` đối với ví đang kết nối.

- Hiển thị trạng thái “Ready” hoặc “Voted” tương ứng.

**FR-04: Hiển thị quyền bầu cử (token balance)**

Hệ thống phải:

- Đọc `balanceOf(address)` từ token contract.

- Hiển thị số token (đang được format theo 18 decimals ở frontend).

**FR-05: Bỏ phiếu cho một ứng viên**

Hệ thống phải:

- Cho phép voter gọi `vote(candidateId)` khi:

  - ví đã kết nối,

  - voter chưa từng vote (theo `hasVoted`),

  - voter có token balance > 0,

  - UI đang trong trạng thái “votingActive”.

- Sau khi vote thành công, UI cập nhật dữ liệu ứng viên và trạng thái voter.

**FR-06: Ngăn bỏ phiếu nhiều lần**

Hệ thống phải ngăn vote lần 2 từ cùng một địa chỉ, thông qua:

- Ràng buộc trong smart contract (mapping `hasVoted`).

- UI khóa nút vote khi `hasVoted = true`.

**FR-07: Reset toàn bộ phiếu bầu (Owner/Admin)**

Hệ thống phải:

- Cho phép owner gọi `resetAllVotes()` để đưa tất cả `voteCount` về 0 và cho phép các voter đã từng vote được vote lại.

- Frontend cung cấp nút “Reset”; khi người dùng xác nhận, frontend gọi `resetAllVotes()`.

**FR-08: Reset phiếu của một voter (Owner/Admin)**

Smart contract phải cung cấp chức năng `resetVoter(address)` để:

- Nếu voter đó đã vote, trừ lại số phiếu đã cộng vào ứng viên tương ứng,

- Reset trạng thái voter về chưa vote.

(Ghi chú: frontend hiện có hàm gọi `resetVoter`, nhưng UI chính của trang bầu cử không cung cấp nút/luồng cho chức năng này.)

**FR-09: Thu hồi phiếu (Voter)**

Smart contract phải cung cấp `revokeVote()` để voter đã vote có thể:

- Trừ lại phiếu đã cộng vào ứng viên đã chọn,

- Reset trạng thái `hasVoted` về false.

(Ghi chú: frontend hiện không có UI để gọi `revokeVote()`.)

**FR-10: Cập nhật dữ liệu theo thời gian thực**

Frontend phải:

- Tự động refetch dữ liệu ứng viên/trạng thái voter/token balance theo chu kỳ 5 giây.

- Refetch ngay khi địa chỉ ví thay đổi.

**FR-11: Bộ đếm thời gian bầu cử (UI)**

Frontend phải:

- Hiển thị bộ đếm 180 giây (mm:ss) ngay trên giao diện.

- Khi về 0, đặt trạng thái `votingActive = false` và khóa nút vote (hiển thị “Voting Ended”).

- Khi bầu cử kết thúc (UI) và có dữ liệu ứng viên, hiển thị khối “Election Results” cho ứng viên có `voteCount` cao nhất.

**4. Yêu cầu phi chức năng (Non-functional Requirements)**

**NFR-01: Hiệu năng hiển thị**

- Frontend cập nhật số phiếu theo chu kỳ 5 giây; các thao tác đọc dữ liệu phải hoạt động ổn định trong điều kiện mạng RPC bình thường.

- Khi dữ liệu đang tải, UI phải có trạng thái loading.

**NFR-02: Tính đúng đắn dữ liệu**

- Số phiếu hiển thị phải phản ánh dữ liệu đọc từ smart contract `getCandidates()`.

- Trạng thái đã vote phải phản ánh `hasVoted(address)` từ smart contract.

- Quyền bầu cử phải phản ánh `balanceOf(address)` từ token contract.

**NFR-03: Bảo mật và phân quyền**

- Không lưu private key trong frontend.

- Giao dịch ghi (vote/reset) phải được ký bởi ví người dùng (MetaMask signer).

- Các hành động chỉ-owner (reset, addCandidate, mint token) phải bị smart contract từ chối nếu người gọi không phải owner.

**NFR-04: Tính khả dụng**

- Khi người dùng chưa kết nối ví, hệ thống phải hướng người dùng kết nối.

- Nút vote phải bị vô hiệu hóa rõ ràng trong các trường hợp không hợp lệ (chưa connect, hết thời gian UI, đã vote, không có token).

**NFR-05: Khả năng bảo trì**

- Tách lớp: UI (components), logic (hook), và blockchain utilities (lib) để dễ thay đổi.

- Cấu hình contract address/chainId thông qua biến môi trường theo mẫu trong `.env.example`.

**5. Quy tắc nghiệp vụ (Business Rules)**

- BR-01 (Quyền bầu cử): Trọng số phiếu của voter bằng số dư token của voter tại thời điểm gọi `vote()`.

- BR-02 (Một ví, một lần vote): Mỗi địa chỉ chỉ được vote một lần cho đến khi bị reset hoặc tự revoke vote.

- BR-03 (Ứng viên mặc định): VotingContract có 2 ứng viên mặc định ngay sau khi deploy (ID 0 và 1).

- BR-04 (Quyền quản trị): Chỉ owner mới có thể thêm ứng viên và reset phiếu bầu.

- BR-05 (Kết thúc bầu cử theo UI): Frontend khóa vote sau 180 giây kể từ khi UI bắt đầu đếm; đây là ràng buộc giao diện, không phải ràng buộc on-chain.

**Danh Sách Thành Viên**

  --------------------------------------------------------------------------
  **STT**   **MSSV**      **Họ tên**               **Nhiệm vụ**
  --------- ------------- ------------------------ -------------------------

  --------------------------------------------------------------------------
