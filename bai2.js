 function tinhTienDien() {
            let ten = document.getElementById("tenKH").value;
            let kw = +document.getElementById("soKW").value;
            let ketQuaBox = document.getElementById("ketQua");

            if (!ten || kw <= 0) {
                ketQuaBox.classList.remove("hidden");
                ketQuaBox.classList.add("bg-pink-100", "text-red-700");
                ketQuaBox.innerHTML = "Vui lòng nhập tên và số kW hợp lệ!";
                return;
            }

            let tongTien = 0;
            let so = kw;

            // Tính theo bậc
            if (so > 350) {
                tongTien += (so - 350) * 1300;
                so = 350;
            }
            if (so > 200) {
                tongTien += (so - 200) * 1100;
                so = 200;
            }
            if (so > 100) {
                tongTien += (so - 100) * 850;
                so = 100;
            }
            if (so > 50) {
                tongTien += (so - 50) * 650;
                so = 50;
            }
            if (so > 0) {
                tongTien += so * 500;
            }

            // Hiển thị
            ketQuaBox.classList.remove("hidden");
            ketQuaBox.classList.remove("bg-pink-100", "text-red-700");
            ketQuaBox.classList.add("bg-green-100", "text-green-700");

            ketQuaBox.innerHTML = `
                Khách hàng: <strong>${ten}</strong><br>
                Tiền điện phải trả: <strong>${tongTien.toLocaleString()}đ</strong>
            `;
        }