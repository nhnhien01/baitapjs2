 function tinhKetQua() {
            let diemChuan = +document.getElementById("diemChuan").value;
            let m1 = +document.getElementById("mon1").value;
            let m2 = +document.getElementById("mon2").value;
            let m3 = +document.getElementById("mon3").value;

            let khuVuc = document.getElementById("khuVuc").value;
            let doiTuong = +document.getElementById("doiTuong").value;

            let ketQuaBox = document.getElementById("ketQua");

            // Ưu tiên KV
            let uuTienKV = khuVuc === "A" ? 2 : khuVuc === "B" ? 1 : khuVuc === "C" ? 0.5 : 0;

            // Ưu tiên DT
            let uuTienDT = doiTuong === 1 ? 2.5 : doiTuong === 2 ? 1.5 : doiTuong === 3 ? 1 : 0;

            // Kiểm tra môn 0 điểm
            if (m1 === 0 || m2 === 0 || m3 === 0) {
                ketQuaBox.classList.remove("hidden");
                ketQuaBox.classList.remove("bg-green-100", "text-green-700");
                ketQuaBox.classList.add("bg-red-100", "text-red-700");

                ketQuaBox.innerHTML = "Trượt-Có môn 0 điểm";
                return;
            }

            let tong = m1 + m2 + m3 + uuTienKV + uuTienDT;

            ketQuaBox.classList.remove("hidden");

            if (tong >= diemChuan) {
                ketQuaBox.classList.remove("bg-red-100", "text-red-700");
                ketQuaBox.classList.add("bg-green-100", "text-green-700");
                ketQuaBox.innerHTML = "Chúc mừng bạn đã đậu-Tổng điểm thi của bạn là: " + tong;
            } else {
                ketQuaBox.classList.remove("bg-green-100", "text-green-700");
                ketQuaBox.classList.add("bg-red-100", "text-red-700");
                ketQuaBox.innerHTML = "Bạn đã thi trượt- Tổng điểm thi của bạn là: " + tong;
            }
        }