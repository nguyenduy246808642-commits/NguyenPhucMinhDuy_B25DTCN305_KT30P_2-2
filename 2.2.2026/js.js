// =============================
// A. CHỨC NĂNG BẢO MẬT (LOGIN)
// =============================

let loginCount = 0;
let isLoggedIn = false;

while (loginCount < 3) {
    let user = prompt("Nhập tài khoản:");
    let pass = prompt("Nhập mật khẩu:");

    if (user !== "admin") {
        console.log("Sai tài khoản!");
        loginCount++;
    } 
    else if (pass !== "12345") {
        console.log("Sai mật khẩu!");
        loginCount++;
    } 
    else {
        console.log("Đăng nhập thành công!");
        isLoggedIn = true;
        break;
    }
}

if (!isLoggedIn) {
    console.log("Tài khoản đã bị khóa");
} 
else {

    // =============================
    // B. MENU CHỨC NĂNG
    // =============================

    let choice;

    do {
        choice = +prompt(
`===== MENU HỆ THỐNG =====
1. Phân loại mã số sách
2. Thiết kế sơ đồ kho sách
3. Dự toán phí bảo trì
4. Tìm mã số sách may mắn
5. Thoát
Nhập lựa chọn (1-5):`
        );

        switch (choice) {

            // =============================
            // C.1 PHÂN LOẠI MÃ SỐ SÁCH
            // =============================
            case 1:
                let totalCodes = 0;
                let evenCount = 0;
                let oddCount = 0;

                while (true) {
                    let code = +prompt("Nhập mã sách (0 để dừng):");

                    if (code === 0) break;

                    totalCodes++;

                    if (code % 2 === 0) evenCount++;
                    else oddCount++;
                }

                console.log("===== KẾT QUẢ PHÂN LOẠI =====");
                console.log("Tổng mã sách đã nhập:", totalCodes);
                console.log("Số mã chẵn (Khoa học):", evenCount);
                console.log("Số mã lẻ (Nghệ thuật):", oddCount);
                break;

            // =============================
            // C.2 THIẾT KẾ SƠ ĐỒ KHO SÁCH
            // =============================
            case 2:
                let rows = +prompt("Nhập số hàng:");
                let cols = +prompt("Nhập số cột:");

                console.log("===== SƠ ĐỒ KHO =====");

                for (let h = 1; h <= rows; h++) {
                    for (let c = 1; c <= cols; c++) {
                        if (h === c) {
                            console.log(`[${h}-${c}] (Kệ ưu tiên)`);
                        } else {
                            console.log(`[${h}-${c}]`);
                        }
                    }
                }
                break;

            // =============================
            // C.3 DỰ TOÁN PHÍ BẢO TRÌ
            // =============================
            case 3:
                let bookCount = +prompt("Nhập số lượng sách hiện có:");
                let fee = +prompt("Nhập phí bảo trì mỗi cuốn (đồng):");
                let years = +prompt("Nhập số năm dự toán:");

                console.log("===== DỰ TOÁN PHÍ BẢO TRÌ =====");

                for (let i = 1; i <= years; i++) {
                    fee *= 1.1; // tăng 10%
                    let cost = fee * bookCount;
                    console.log(`Năm ${i}: ${cost.toFixed(0)} đồng`);
                }
                break;

            // =============================
            // C.4 TÌM MÃ SỐ SÁCH MAY MẮN
            // =============================
            case 4:
                let N = +prompt("Nhập N (tìm mã may mắn trong khoảng 1 → N):");
                let luckyCount = 0;

                console.log("===== MÃ SÁCH MAY MẮN =====");

                for (let i = 1; i <= N; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        console.log(i);
                        luckyCount++;
                    }
                }

                console.log("Tổng mã may mắn:", luckyCount);
                break;

            // =============================
            // THOÁT
            // =============================
            case 5:
                console.log("Hệ thống đang đăng xuất...");
                break;

            default:
                console.log("Lựa chọn không hợp lệ! Nhập lại.");
        }

    } while (choice !== 5);

}
