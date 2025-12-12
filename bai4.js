 function toggleKetNoi() {
            let loai = document.getElementById("loaiKH").value;
            let group = document.getElementById("groupKetNoi");

            if (loai === "DN") {
                group.classList.remove("hidden");
            } else {
                group.classList.add("hidden");
                document.getElementById("soKetNoi").value = "";
            }
        }

        function tinhTienCap() {
            let maKH = document.getElementById("maKH").value;
            let loaiKH = document.getElementById("loaiKH").value;
            let soKetNoi = Number(document.getElementById("soKetNoi").value);
            let soKenh = Number(document.getElementById("soKenh").value);

            if (!maKH || !loaiKH || soKenh < 0) {
                alert("Vui lòng nhập đầy đủ thông tin.");
                return;
            }

            let phiXuLy = 0;
            let phiDichVu = 0;
            let phiKenh = 0;

            if (loaiKH === "ND") {
                // Nhà dân
                phiXuLy = 4.5;
                phiDichVu = 20.5;
                phiKenh = soKenh * 7.5;

            } else {
                // Doanh nghiệp
                phiXuLy = 15;

                if (soKetNoi <= 10) {
                    phiDichVu = 75;
                } else {
                    phiDichVu = 75 + (soKetNoi - 10) * 5;
                }

                phiKenh = soKenh * 50;
            }

            let tongTien = phiXuLy + phiDichVu + phiKenh;

            document.getElementById("ketQua").innerHTML = `
                Mã khách hàng: <b>${maKH}</b><br>
                Tổng tiền cáp phải trả: 
                <b class="text-red-600 text-xl">${tongTien.toFixed(2)} $</b>
            `;
        }