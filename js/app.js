/* =====================================================
   PAWHOME - MAIN APPLICATION
   Penyimpanan data menggunakan localStorage
===================================================== */

(() => {

    /* =================================================
       1. KONSTANTA DAN DATA DEFAULT
    ================================================= */

    const KEY_PETS = "pawhome_pets";
    const KEY_APPS = "pawhome_applications";
    const KEY_USER = "pawhome_user";

    const defaultPets = [
        {
            id: 1,
            nama: "Mochi",
            jenis: "Kucing",
            ras: "Domestik / Kampung",
            usia: "Dewasa",
            umur: "1,5 tahun",
            kelamin: "Betina",
            karakter: "Manja dan tenang",
            foto: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Mochi adalah kucing yang lembut dan suka berada di dekat manusia. Ia cocok untuk keluarga yang menginginkan teman santai di rumah."
        },
        {
            id: 2,
            nama: "Bruno",
            jenis: "Anjing",
            ras: "Golden Mix",
            usia: "Muda",
            umur: "8 bulan",
            kelamin: "Jantan",
            karakter: "Aktif dan cerdas",
            foto: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Bruno penuh semangat, senang bermain, dan cepat belajar. Ia membutuhkan keluarga yang punya waktu untuk aktivitas dan latihan."
        },
        {
            id: 3,
            nama: "Luna",
            jenis: "Kucing",
            ras: "Domestic Short Hair",
            usia: "Anak",
            umur: "4 bulan",
            kelamin: "Betina",
            karakter: "Penasaran dan ceria",
            foto: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Luna adalah anak kucing yang ingin tahu dan suka bermain. Ia akan tumbuh baik bersama keluarga yang sabar."
        },
        {
            id: 4,
            nama: "Oreo",
            jenis: "Anjing",
            ras: "Campuran",
            usia: "Dewasa",
            umur: "2 tahun",
            kelamin: "Jantan",
            karakter: "Ramah dan setia",
            foto: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Oreo ramah terhadap orang dan senang berjalan santai. Ia mencari rumah yang aman dan penuh perhatian."
        },
        {
            id: 5,
            nama: "Milo",
            jenis: "Kelinci",
            ras: "Lokal",
            usia: "Muda",
            umur: "7 bulan",
            kelamin: "Jantan",
            karakter: "Lembut dan tenang",
            foto: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Milo adalah kelinci yang tenang. Ia membutuhkan area aman, bersih, dan pakan yang sesuai."
        },
        {
            id: 6,
            nama: "Coco",
            jenis: "Kucing",
            ras: "Persia Mix",
            usia: "Muda",
            umur: "9 bulan",
            kelamin: "Betina",
            karakter: "Akrab dan kalem",
            foto: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80",
            deskripsi: "Coco suka dielus dan menikmati suasana rumah yang tenang. Ia siap mengenal keluarga barunya."
        }
    ];

    const jenisHewan = [
        "Kucing",
        "Anjing",
        "Kelinci",
        "Burung",
        "Hamster",
        "Marmut",
        "Ikan",
        "Kura-kura",
        "Landak Mini",
        "Ferret",
        "Lainnya"
    ];

    const fallbackImg =
        "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80";


    /* =================================================
       2. FUNGSI DASAR
    ================================================= */

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    // Semua data demo disimpan di browser, jadi kegagalan storage perlu ditangani.
    const read = (key, fallback) => {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
            console.warn(`Data ${key} tidak bisa dibaca:`, error);
            return fallback;
        }
    };

    const save = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Data ${key} gagal disimpan:`, error);
            return false;
        }
    };

    const pets = () => {
        return read(KEY_PETS, null) ||
            (save(KEY_PETS, defaultPets), defaultPets);
    };

    const apps = () => read(KEY_APPS, []);

    const user = () => read(KEY_USER, null);

    const esc = (value = "") => {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    };


    /* =================================================
       3. KOMPONEN KARTU HEWAN
    ================================================= */

    const petCard = pet => `
        <div class="col-sm-6 col-lg-4">

            <article class="pet-card">

                <img
                    src="${esc(pet.foto || fallbackImg)}"
                    alt="${esc(pet.nama)}"
                    onerror="this.src='${fallbackImg}'"
                >

                <div class="pet-card-body">

                    <div class="d-flex justify-content-between align-items-center mb-2">

                        <span class="tag">
                            ${esc(pet.jenis)}
                        </span>

                        <span class="pet-meta">
                            ${esc(pet.usia)}
                        </span>

                    </div>

                    <h3>${esc(pet.nama)}</h3>

                    <p class="pet-meta mb-3">
                        ${esc(pet.ras || "")} · ${esc(pet.umur || "")}
                    </p>

                    <a
                        class="btn btn-outline-custom btn-sm"
                        href="detail.html?id=${encodeURIComponent(pet.id)}"
                    >
                        Lihat detail
                    </a>

                </div>

            </article>

        </div>
    `;


    /* =================================================
       4. NAVBAR DAN FOOTER
    ================================================= */

    function renderShell() {

        const current = user();

        const nav = `
            <nav class="navbar navbar-expand-lg sticky-top">

                <div class="container">

                    <a
                        class="navbar-brand d-flex align-items-center"
                        href="index.html"
                    >
                        <span class="brand-mark">🐾</span>
                        PawHome
                    </a>

                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                        aria-label="Buka navigasi"
                    >
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="mainNav">

                        <ul class="navbar-nav ms-auto align-items-lg-center">

                            <li class="nav-item">
                                <a class="nav-link" href="index.html">
                                    Beranda
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="hewan.html">
                                    Cari Sahabat
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="informasi.html">
                                    Info Adopsi
                                </a>
                            </li>

                            <li class="nav-item">
                                <a class="nav-link" href="tentang.html">
                                    Tentang Kami
                                </a>
                            </li>

                            ${
                                current?.role === "admin"
                                    ? `
                                        <li class="nav-item">
                                            <a class="nav-link" href="admin.html">
                                                Dashboard
                                            </a>
                                        </li>
                                    `
                                    : ""
                            }

                            <li class="nav-item ms-lg-2">

                                ${
                                    current
                                        ? `
                                            <button
                                                class="btn btn-outline-custom btn-sm"
                                                id="logout-btn"
                                            >
                                                Keluar (${esc(current.nama)})
                                            </button>
                                        `
                                        : `
                                            <a
                                                class="btn btn-primary-custom btn-sm"
                                                href="login.html"
                                            >
                                                Masuk
                                            </a>
                                        `
                                }

                            </li>

                            ${
                                current?.role === "tamu"
                                    ? `
                                        <li class="nav-item ms-lg-2">
                                            <a
                                                class="btn btn-outline-custom btn-sm"
                                                href="form-adopsi.html"
                                            >
                                                Form Adopsi
                                            </a>
                                        </li>
                                    `
                                    : ""
                            }

                        </ul>

                    </div>

                </div>

            </nav>
        `;

        $("#site-nav").innerHTML = nav;

        $("#site-footer").innerHTML = `
            <footer class="site-footer">

                <div class="container">

                    <div class="row g-4">

                        <div class="col-md-5">

                            <div class="footer-brand">
                                🐾 PawHome
                            </div>

                            <p class="mt-2">
                                Menghubungkan hati baik dengan sahabat berbulu
                                yang membutuhkan rumah.
                            </p>

                        </div>

                        <div class="col-6 col-md-3">

                            <strong>Jelajahi</strong>

                            <p class="mt-2 mb-1">
                                <a href="hewan.html">Daftar Hewan</a>
                            </p>

                            <p class="mb-1">
                                <a href="informasi.html">Informasi Adopsi</a>
                            </p>

                            <p>
                                <a href="tentang.html">Tentang Kami</a>
                            </p>

                        </div>

                        <div class="col-6 col-md-4">

                            <strong>Hubungi kami</strong>

                            <p class="mt-2 mb-1">
                                Email: halo@pawhome.test
                            </p>

                            <p>
                                Indonesia · Demo tugas akhir
                            </p>

                        </div>

                    </div>

                    <div class="footer-bottom">
                        © ${new Date().getFullYear()} PawHome.
                        Dibuat untuk proyek pembelajaran.
                    </div>

                </div>

            </footer>
        `;

        $("#logout-btn")?.addEventListener("click", () => {
            localStorage.removeItem(KEY_USER);
            location.href = "index.html";
        });

    }


    /* =================================================
       5. HALAMAN BERANDA
    ================================================= */

    function initHome() {

        const el = $("#home-pets");

        if (!el) return;

        el.innerHTML = pets()
            .slice(0, 3)
            .map(petCard)
            .join("");

    }


    /* =================================================
       6. HALAMAN LOGIN
    ================================================= */

    function initLogin() {

        $("#login-form")?.addEventListener("submit", event => {

            event.preventDefault();

            const email = $("#login-email").value
                .trim()
                .toLowerCase();

            const pass = $("#login-password").value;

            let account = null;

            if (
                email === "admin@pawhome.test" &&
                pass === "admin123"
            ) {
                account = {
                    nama: "Admin",
                    email,
                    role: "admin"
                };
            }

            if (
                email === "tamu@pawhome.test" &&
                pass === "tamu123"
            ) {
                account = {
                    nama: "Tamu",
                    email,
                    role: "tamu"
                };
            }

            if (!account) {

                $("#login-alert").innerHTML = `
                    <div class="alert alert-danger">
                        Email atau password tidak sesuai.
                        Silakan coba akun demo.
                    </div>
                `;

                return;
            }

            save(KEY_USER, account);

            location.href =
                account.role === "admin"
                    ? "admin.html"
                    : "hewan.html";

        });

    }


    /* =================================================
       7. HALAMAN KATALOG HEWAN
    ================================================= */

    function initPets() {

        const list = $("#pet-list");

        if (!list) return;

        const params = new URLSearchParams(location.search);

        if (params.get("jenis") && $("#filter-type")) {
            $("#filter-type").value = params.get("jenis");
        }

        const render = () => {

            const q = ($("#search-pet")?.value || "").toLowerCase();
            const type = $("#filter-type")?.value || "";
            const age = $("#filter-age")?.value || "";

            const found = pets().filter(pet => {

                return (
                    (
                        (pet.nama || "").toLowerCase().includes(q) ||
                        (pet.ras || "").toLowerCase().includes(q)
                    ) &&
                    (!type || pet.jenis === type) &&
                    (!age || pet.usia === age)
                );

            });

            list.innerHTML = found.map(petCard).join("");

            $("#empty-pets")?.classList.toggle(
                "d-none",
                found.length > 0
            );

        };

        ["search-pet", "filter-type", "filter-age"].forEach(id => {

            $("#" + id)?.addEventListener("input", render);

        });

        $("#reset-filter")?.addEventListener("click", () => {

            $("#search-pet").value = "";
            $("#filter-type").value = "";
            $("#filter-age").value = "";

            render();

        });

        render();

    }


    /* =================================================
       8. HALAMAN DETAIL HEWAN
    ================================================= */

    function initDetail() {

        const el = $("#pet-detail");

        if (!el) return;

        const params = new URLSearchParams(location.search);
        const id = Number(params.get("id"));

        const pet = pets().find(item => item.id === id);

        if (!pet) {

            el.innerHTML = `
                <p>Data hewan belum tersedia.</p>

                <a href="hewan.html" class="btn-back-pets">
                    ← Kembali ke daftar hewan
                </a>
            `;

            return;
        }

        el.innerHTML = `

            <a
                href="hewan.html"
                class="btn-back-pets"
            >
                <span class="back-arrow">←</span>
                <span>Kembali ke daftar hewan</span>
            </a>

            <div class="row g-4 align-items-center mt-2">

                <div class="col-lg-6">

                    <img
                        class="detail-image"
                        src="${esc(pet.foto || fallbackImg)}"
                        alt="${esc(pet.nama)}"
                        onerror="this.src='${fallbackImg}'"
                    >

                </div>

                <div class="col-lg-6">

                    <div class="detail-info-panel">

                        <span class="tag">
                            ${esc(pet.jenis)}
                        </span>

                        <h1 class="display-5 mt-3">
                            ${esc(pet.nama)}
                        </h1>

                        <p class="lead-copy">
                            ${esc(
                                pet.deskripsi ||
                                "Menunggu keluarga yang penuh kasih."
                            )}
                        </p>

                        <div class="row g-3 my-3">

                            <div class="col-6">
                                <small class="muted">Ras</small>
                                <div>
                                    <strong>${esc(pet.ras || "Belum diisi")}</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <small class="muted">Usia</small>
                                <div>
                                    <strong>${esc(pet.umur || pet.usia || "Belum diketahui")}</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <small class="muted">Jenis kelamin</small>
                                <div>
                                    <strong>${esc(pet.kelamin || "Belum diketahui")}</strong>
                                </div>
                            </div>

                            <div class="col-6">
                                <small class="muted">Karakter</small>
                                <div>
                                    <strong>${esc(pet.karakter || "Belum diisi")}</strong>
                                </div>
                            </div>

                        </div>

                        <a
                            class="btn btn-primary-custom"
                            href="form-adopsi.html?hewan=${encodeURIComponent(pet.id)}"
                        >
                            Ajukan adopsi
                        </a>

                    </div>

                </div>

            </div>

        `;

    }


    /* =================================================
       9. HALAMAN FORM ADOPSI
    ================================================= */

    function initAdopt() {

        const form = $("#adopt-form");

        if (!form) return;

        const select = $("#adopt-pet");
        const params = new URLSearchParams(location.search);
        const currentUser = user();

        select.innerHTML = `
            <option value="">Pilih hewan</option>
            ${
                pets().map(pet => `
                    <option value="${pet.id}">
                        ${esc(pet.nama)} — ${esc(pet.jenis)}
                    </option>
                `).join("")
            }
        `;

        if (params.get("hewan")) {
            select.value = params.get("hewan");
        }

        if (currentUser?.role === "tamu") {
            form.elements.nama.value = currentUser.nama;
        }

        form.addEventListener("submit", event => {

            event.preventDefault();

            const data = Object.fromEntries(
                new FormData(form).entries()
            );

            const chosen = pets().find(
                pet => pet.id === Number(data.hewan)
            );

            if (!chosen) return;

            const list = apps();

            list.unshift({

                id: Date.now(),
                nama: data.nama,
                wa: data.wa,
                alamat: data.alamat,
                hewan: chosen.nama,
                hewanId: chosen.id,
                hunian: data.hunian,
                alasan: data.alasan,
                tanggal: new Date().toLocaleDateString("id-ID"),
                status: "Menunggu"

            });

            if (!save(KEY_APPS, list)) {
                $("#adopt-alert").innerHTML = `
                    <div class="alert alert-danger">
                        Pengajuan belum tersimpan. Ruang penyimpanan browser mungkin penuh.
                    </div>
                `;
                return;
            }

            $("#adopt-alert").innerHTML = `
                <div class="toast-message">
                    Pengajuan berhasil dikirim.
                    Terima kasih telah membuka hati
                    untuk sahabat baru!
                </div>
            `;

            form.reset();

            select.innerHTML = `
                <option value="">Pilih hewan</option>
                ${
                    pets().map(pet => `
                        <option value="${pet.id}">
                            ${esc(pet.nama)} — ${esc(pet.jenis)}
                        </option>
                    `).join("")
                }
            `;

        });

    }


    /* =================================================
       10. PEMERIKSAAN AKSES ADMIN
    ================================================= */

    function requireAdmin() {

        if (user()?.role !== "admin") {

            location.href = "login.html";

            return false;
        }

        return true;

    }


    /* =================================================
       11. DASHBOARD ADMIN
       TAMBAH, EDIT, HAPUS HEWAN
    ================================================= */

    function initAdmin() {

        if (!requireAdmin()) return;

        const form = $("#add-pet-form");
        const fileInput = $("#pet-photo-file");
        const photoUrlInput = $("#pet-photo-url");
        const previewWrap = $("#pet-photo-preview-wrap");
        const previewImage = $("#pet-photo-preview");
        const cancelEditButton = $("#cancel-edit-button");

        if (
            !form ||
            !fileInput ||
            !photoUrlInput ||
            !previewWrap ||
            !previewImage ||
            !cancelEditButton
        ) {
            return;
        }

        let editingPetId = null;


        /* ---------------------------------------------
           RENDER DASHBOARD
        --------------------------------------------- */

        const render = () => {

            const p = pets();
            const a = apps();

            // STATISTIK
            $("#admin-stats").innerHTML = `

                <div class="col-6 col-lg-3">
                    <div class="stat-card">
                        <span>Total hewan</span>
                        <strong>${p.length}</strong>
                    </div>
                </div>

                <div class="col-6 col-lg-3">
                    <div class="stat-card">
                        <span>Total pengajuan</span>
                        <strong>${a.length}</strong>
                    </div>
                </div>

                <div class="col-6 col-lg-3">
                    <div class="stat-card">
                        <span>Menunggu</span>
                        <strong>
                            ${a.filter(item => item.status === "Menunggu").length}
                        </strong>
                    </div>
                </div>

                <div class="col-6 col-lg-3">
                    <div class="stat-card">
                        <span>Diterima</span>
                        <strong>
                            ${a.filter(item => item.status === "Diterima").length}
                        </strong>
                    </div>
                </div>

            `;


            // DAFTAR HEWAN
            $("#admin-pets").innerHTML = p.map(pet => `

                <tr>

                    <td>
                        <strong>${esc(pet.nama)}</strong>
                    </td>

                    <td>${esc(pet.jenis)}</td>

                    <td>${esc(pet.usia)}</td>

                    <td>${esc(pet.kelamin || "Tidak Diketahui")}</td>

                    <td>
                        <div class="d-flex gap-2 flex-wrap">

                            <button
                                type="button"
                                class="btn btn-sm btn-outline-custom"
                                data-edit-pet="${pet.id}"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                class="danger-link"
                                data-delete-pet="${pet.id}"
                            >
                                Hapus
                            </button>

                        </div>
                    </td>

                </tr>

            `).join("");


            // DAFTAR PENGAJUAN
            const q = ($("#admin-search")?.value || "").toLowerCase();

            const filtered = a.filter(item => {

                return (
                    (item.nama || "").toLowerCase().includes(q) ||
                    (item.hewan || "").toLowerCase().includes(q)
                );

            });

            $("#admin-applications").innerHTML = filtered.map(item => `

                <tr>

                    <td>
                        <strong>${esc(item.nama)}</strong>

                        <div class="small muted">
                            ${esc(item.alamat || "")}
                        </div>
                    </td>

                    <td>${esc(item.wa || "")}</td>

                    <td>${esc(item.hewan || "")}</td>

                    <td>${esc(item.tanggal || "")}</td>

                    <td>
                        <span class="status status-${esc(
                            (item.status || "Menunggu").toLowerCase()
                        )}">
                            ${esc(item.status || "Menunggu")}
                        </span>
                    </td>

                    <td>
                        <select
                            class="form-select form-select-sm custom-input"
                            data-status="${item.id}"
                        >

                            <option
                                value="Menunggu"
                                ${item.status === "Menunggu" ? "selected" : ""}
                            >
                                Menunggu
                            </option>

                            <option
                                value="Diterima"
                                ${item.status === "Diterima" ? "selected" : ""}
                            >
                                Diterima
                            </option>

                            <option
                                value="Ditolak"
                                ${item.status === "Ditolak" ? "selected" : ""}
                            >
                                Ditolak
                            </option>

                        </select>
                    </td>

                </tr>

            `).join("");

            $("#no-applications").classList.toggle(
                "d-none",
                filtered.length > 0
            );

        };


        /* ---------------------------------------------
           RESET FORM KE MODE TAMBAH
        --------------------------------------------- */

        const resetPetForm = () => {

            editingPetId = null;

            form.reset();

            $("#pet-form-title").textContent = "Tambah Hewan";

            $("#pet-submit-button").textContent = "Simpan Hewan";

            cancelEditButton.classList.add("d-none");

            $("#photo-help").textContent =
                "Pilih foto dari komputer atau laptop. Format JPG, JPEG, PNG, atau WEBP. Maksimal 2 MB.";

            previewWrap.classList.add("d-none");

            previewImage.src = "";

            fileInput.value = "";

            photoUrlInput.value = "";

        };


        /* ---------------------------------------------
           MULAI EDIT HEWAN
        --------------------------------------------- */

        const startEditPet = id => {

            const pet = pets().find(
                item => item.id === Number(id)
            );

            if (!pet) {

                alert("Data hewan tidak ditemukan.");

                return;
            }

            editingPetId = pet.id;

            // Isi form dengan data hewan yang dipilih.
            form.elements.nama.value = pet.nama || "";

            form.elements.jenis.value = jenisHewan.includes(pet.jenis)
                ? pet.jenis
                : "Lainnya";

            form.elements.usia.value = pet.usia || "Anak";
            form.elements.umur.value = pet.umur || pet.usia || "";

            form.elements.kelamin.value =
                pet.kelamin || "Tidak Diketahui";

            form.elements.ras.value = pet.ras || "";

            form.elements.karakter.value = pet.karakter || "";

            // Kosongkan pilihan foto baru.
            fileInput.value = "";

            photoUrlInput.value = "";

            // Tampilkan foto lama.
            if (pet.foto) {

                previewImage.src = pet.foto;

                previewWrap.classList.remove("d-none");

            } else {

                previewWrap.classList.add("d-none");

            }

            $("#pet-form-title").textContent =
                "Edit Data Hewan: " + pet.nama;

            $("#pet-submit-button").textContent =
                "Simpan Perubahan";

            cancelEditButton.classList.remove("d-none");

            $("#photo-help").textContent =
                "Foto lama tetap digunakan jika tidak memilih foto baru.";

            form.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        };


        /* ---------------------------------------------
           PRATINJAU FOTO
        --------------------------------------------- */

        fileInput.addEventListener("change", () => {

            const file = fileInput.files[0];

            if (!file) return;

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!allowedTypes.includes(file.type)) {

                alert("Format foto harus JPG, JPEG, PNG, atau WEBP.");

                fileInput.value = "";

                return;
            }

            const batasUkuran = 2 * 1024 * 1024;

            if (file.size > batasUkuran) {

                alert("Ukuran foto maksimal 2 MB.");

                fileInput.value = "";

                return;
            }

            const reader = new FileReader();

            reader.onload = () => {

                previewImage.src = reader.result;

                previewWrap.classList.remove("d-none");

                photoUrlInput.value = "";

            };

            reader.onerror = () => {

                alert("Foto gagal dibaca. Silakan pilih foto kembali.");

                fileInput.value = "";

            };

            reader.readAsDataURL(file);

        });


        /* ---------------------------------------------
           HAPUS PILIHAN FOTO BARU
        --------------------------------------------- */

        $("#clear-pet-photo").addEventListener("click", () => {

            fileInput.value = "";

            previewImage.src = "";

            previewWrap.classList.add("d-none");

        });


        /* ---------------------------------------------
           URL FOTO
        --------------------------------------------- */

        photoUrlInput.addEventListener("input", () => {

            if (photoUrlInput.value.trim()) {

                fileInput.value = "";

                previewImage.src = photoUrlInput.value.trim();

                previewWrap.classList.remove("d-none");

            } else {

                previewImage.src = "";

                previewWrap.classList.add("d-none");

            }

        });

        previewImage.addEventListener("error", () => {

            if (previewImage.src && !previewWrap.classList.contains("d-none")) {

                previewWrap.classList.add("d-none");

            }

        });


        /* ---------------------------------------------
           SIMPAN TAMBAH / EDIT HEWAN
        --------------------------------------------- */

        form.addEventListener("submit", event => {

            event.preventDefault();

            const data = Object.fromEntries(
                new FormData(form).entries()
            );

            const file = fileInput.files[0];

            const fotoUrl = (data.fotoUrl || "").trim();

            // Foto wajib saat tambah hewan baru.
            if (!editingPetId && !file && !fotoUrl) {

                alert("Silakan pilih foto hewan atau masukkan URL foto.");

                return;
            }

            // Validasi tipe gambar.
            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (file && !allowedTypes.includes(file.type)) {

                alert("Format foto harus JPG, JPEG, PNG, atau WEBP.");

                return;
            }

            // Validasi ukuran gambar.
            const batasUkuran = 2 * 1024 * 1024;

            if (file && file.size > batasUkuran) {

                alert("Ukuran foto maksimal 2 MB.");

                return;
            }

            // PROSES PENYIMPANAN
            const simpanDataHewan = fotoBaru => {

                try {

                    const list = pets();

                    if (editingPetId) {

                        // MODE EDIT
                        const index = list.findIndex(
                            pet => pet.id === editingPetId
                        );

                        if (index === -1) {

                            alert("Data hewan tidak ditemukan.");

                            resetPetForm();

                            return;
                        }

                        const petLama = list[index];

                        list[index] = {

                            ...petLama,

                            nama: data.nama.trim(),

                            jenis: data.jenis,

                            usia: data.usia,

                            umur: data.umur.trim() || data.usia,

                            kelamin: data.kelamin || "Tidak Diketahui",

                            ras: data.ras.trim(),

                            karakter: data.karakter.trim(),

                            foto:
                                fotoBaru ||
                                petLama.foto ||
                                fallbackImg,

                            deskripsi:
                                `${data.nama.trim()} sedang mencari keluarga yang penuh kasih.`

                        };

                        save(KEY_PETS, list);

                        alert("Data hewan berhasil diperbarui!");

                    } else {

                        // MODE TAMBAH
                        const hewanBaru = {

                            id: Date.now(),

                            nama: data.nama.trim(),

                            jenis: data.jenis,

                            ras: data.ras.trim(),

                            usia: data.usia,

                            umur: data.umur.trim() || data.usia,

                            kelamin: data.kelamin || "Tidak Diketahui",

                            karakter: data.karakter.trim(),

                            foto: fotoBaru || fallbackImg,

                            deskripsi:
                                `${data.nama.trim()} sedang mencari keluarga yang penuh kasih.`

                        };

                        list.push(hewanBaru);

                        save(KEY_PETS, list);

                        alert("Data hewan berhasil ditambahkan!");

                    }

                    resetPetForm();

                    render();

                } catch (error) {

                    console.error(
                        "Gagal menyimpan data hewan:",
                        error
                    );

                    alert(
                        "Data gagal disimpan. Penyimpanan browser mungkin penuh. Coba gunakan foto yang lebih kecil."
                    );

                }

            };


            // Jika memilih file foto baru.
            if (file) {

                const reader = new FileReader();

                reader.onload = () => {

                    simpanDataHewan(reader.result);

                };

                reader.onerror = () => {

                    alert(
                        "Foto gagal dibaca. Silakan pilih foto kembali."
                    );

                };

                reader.readAsDataURL(file);

                return;
            }

            // Jika menggunakan URL foto.
            if (fotoUrl) {

                simpanDataHewan(fotoUrl);

                return;
            }

            // Jika edit tanpa mengganti foto.
            if (editingPetId) {

                simpanDataHewan(null);

            }

        });


        /* ---------------------------------------------
           BATAL EDIT
        --------------------------------------------- */

        cancelEditButton.addEventListener("click", () => {

            resetPetForm();

        });


        /* ---------------------------------------------
           PENCARIAN PENGAJUAN
        --------------------------------------------- */

        $("#admin-search").addEventListener("input", render);


        /* ---------------------------------------------
           TOMBOL EDIT DAN HAPUS HEWAN
        --------------------------------------------- */

        document.addEventListener("click", event => {

            const editButton = event.target.closest("[data-edit-pet]");

            const deleteButton = event.target.closest("[data-delete-pet]");


            // EDIT HEWAN
            if (editButton) {

                startEditPet(editButton.dataset.editPet);

                return;
            }


            // HAPUS HEWAN
            if (deleteButton) {

                const id = Number(deleteButton.dataset.deletePet);

                if (!confirm("Hapus hewan ini dari katalog?")) {
                    return;
                }

                if (editingPetId === id) {

                    resetPetForm();

                }

                save(
                    KEY_PETS,
                    pets().filter(pet => pet.id !== id)
                );

                render();

            }

        });


        /* ---------------------------------------------
           UBAH STATUS PENGAJUAN
        --------------------------------------------- */

        document.addEventListener("change", event => {

            const id = event.target.dataset.status;

            if (!id) return;

            const updated = apps().map(item => {

                return item.id === Number(id)
                    ? {
                        ...item,
                        status: event.target.value
                    }
                    : item;

            });

            save(KEY_APPS, updated);

            render();

        });


        // TAMPILKAN DATA DASHBOARD
        render();

    }


    /* =================================================
       12. MENJALANKAN APLIKASI
    ================================================= */

    document.addEventListener("DOMContentLoaded", () => {

        pets();

        renderShell();

        const page = document.body.dataset.page;

        if (page === "home") {
            initHome();
        }

        if (page === "login") {
            initLogin();
        }

        if (page === "pets") {
            initPets();
        }

        if (page === "detail") {
            initDetail();
        }

        if (page === "adopt") {
            initAdopt();
        }

        if (page === "admin") {
            initAdmin();
        }

        if (
            page === "admin" &&
            user()?.role === "tamu"
        ) {
            location.href = "hewan.html";
        }

    });

})();
