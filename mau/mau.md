**ĐẶC TẢ PHẦN MỀM QUẢN LÝ THƯ VIỆN**

**1. Giới thiệu**

**1.1 Mục đích**

Tài liệu này mô tả đầy đủ các yêu cầu của **Phần mềm Quản lý Thư viện**,
nhằm làm cơ sở cho việc **phân tích, thiết kế, lập trình, cài đặt, kiểm
thử và bảo trì hệ thống**.

**1.2 Phạm vi hệ thống**

Phần mềm hỗ trợ quản lý sách, độc giả, nghiệp vụ mượn -- trả sách và các
báo cáo thống kê cho thư viện trong các cơ sở giáo dục.

**1.3 Đối tượng sử dụng tài liệu**

- Nhóm phát triển phần mềm

- Người quản lý thư viện

**1.4 Định nghĩa, từ viết tắt**

- **SRS**: Software Requirements Specification

- **FR**: Functional Requirement

- **NFR**: Non-functional Requirement

**2. Mô tả tổng quan**

**2.1 Góc nhìn sản phẩm**

Hệ thống là một ứng dụng quản lý thư viện hoạt động độc lập hoặc tích
hợp với hệ thống quản lý đào tạo.

**2.2 Các nhóm người dùng**

  -------------------------------------
  **Người    **Mô tả**
  dùng**     
  ---------- --------------------------
  Độc giả    Tra cứu và mượn sách

  Thủ thư    Quản lý sách, nghiệp vụ
             mượn -- trả

  Quản trị   Quản lý người dùng và phân
  viên       quyền
  -------------------------------------

**2.3 Giả định và ràng buộc**

- Người dùng có kiến thức cơ bản về máy tính

- Hệ thống hoạt động trên trình duyệt web

**3. Yêu cầu chức năng (Functional Requirements)**

**FR-01: Quản lý sách**

Hệ thống phải cho phép thủ thư **thêm, sửa, xóa và cập nhật** thông tin
sách (mã sách, tên sách, tác giả, thể loại, nhà xuất bản, số lượng).

**FR-02: Tra cứu sách**

Hệ thống phải cho phép độc giả **tìm kiếm sách** theo tên, tác giả hoặc
thể loại.

**FR-03: Quản lý độc giả**

Hệ thống phải cho phép thủ thư **quản lý thông tin độc giả** bao gồm mã
độc giả, họ tên, ngày sinh, số điện thoại và thông tin liên hệ.

**FR-04: Mượn sách**

Hệ thống phải cho phép thủ thư ghi nhận việc mượn sách khi sách còn khả
dụng và độc giả không vượt quá số lượng mượn tối đa.

**FR-05: Trả sách**

Hệ thống phải cho phép thủ thư ghi nhận việc trả sách và cập nhật lại số
lượng sách.

**FR-06: Quản lý vi phạm**

Hệ thống phải tự động tính số ngày trả trễ và mức phạt theo quy định thư
viện.

**FR-07: Quản lý người dùng**

Hệ thống phải cho phép quản trị viên tạo, sửa, xóa tài khoản người dùng.

**FR-08: Phân quyền hệ thống**

Hệ thống phải phân quyền truy cập theo vai trò: độc giả, thủ thư và quản
trị viên.

**4. Yêu cầu phi chức năng (Non-functional Requirements)**

**NFR-01: Hiệu năng**

Thời gian phản hồi cho các thao tác tra cứu không vượt quá 3 giây.

**NFR-02: Bảo mật**

Người dùng phải đăng nhập để sử dụng hệ thống; dữ liệu được bảo vệ khỏi
truy cập trái phép.

**NFR-03: Tính dễ sử dụng**

Giao diện phải thân thiện, dễ sử dụng đối với người dùng phổ thông.

**NFR-04: Độ tin cậy**

Hệ thống phải đảm bảo dữ liệu không bị mất khi xảy ra lỗi hệ thống.

**NFR-05: Khả năng bảo trì**

Hệ thống phải dễ dàng mở rộng và nâng cấp chức năng trong tương lai.

**5. Quy tắc nghiệp vụ (Business Rules)**

- BR-01: Mỗi độc giả được mượn tối đa 2 quyển sách/lần mượn

- BR-02: Thời gian mượn tối đa là 15 ngày

- BR-03: Trả sách trễ sẽ bị phạt theo số ngày quá hạn

**Danh Sách Thành Viên**

  --------------------------------------------------------------------------
  **STT**   **MSSV**      **Họ tên**               **Nhiệm vụ**
  --------- ------------- ------------------------ -------------------------

  --------------------------------------------------------------------------
