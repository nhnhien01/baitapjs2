 function tinhThue() {
            let hoTen = document.getElementById("hoTen").value;
            let thuNhapNam = Number(document.getElementById("thuNhapNam").value);
            let soNguoiPT = Number(document.getElementById("soNguoiPT").value);

            if (!hoTen || thuNhapNam <= 0) {
                alert("Vui lòng nhập đầy đủ thông tin.");
                return;
            }

           
            let thuNhapChiuThue = thuNhapNam - 4 - soNguoiPT * 1.6;

            if (thuNhapChiuThue <= 0) {
                document.getElementById("ketQua").innerHTML =
                    "Không phải đóng thuế.";
                return;
            }

            let thueSuat = 0;

            if (thuNhapChiuThue <= 60) thueSuat = 5;
            else if (thuNhapChiuThue <= 120) thueSuat = 10;
            else if (thuNhapChiuThue <= 210) thueSuat = 15;
            else if (thuNhapChiuThue <= 384) thueSuat = 20;
            else if (thuNhapChiuThue <= 624) thueSuat = 25;
            else if (thuNhapChiuThue <= 960) thueSuat = 30;
            else thueSuat = 35;

            let thuePhaiTra = (thuNhapChiuThue * thueSuat) / 100;

            document.getElementById("ketQua").innerHTML = `
                Họ tên: <b>${hoTen}</b><br>
                Thu nhập chịu thuế: <b>${thuNhapChiuThue.toFixed(2)} triệu</b><br>
                Thuế suất: <b>${thueSuat}%</b><br>
                Thuế phải trả: <b class="text-red-600">${thuePhaiTra.toFixed(2)} triệu</b>
            `;
        }