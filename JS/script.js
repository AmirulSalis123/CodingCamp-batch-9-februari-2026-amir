document.addEventListener('DOMContentLoaded', function() {
    
    console.log('%cSCRIPT LOADED SUKSES!', 'background:green; color:white; font-size:16px; padding:5px;');
    
    // ===== CEK ELEMENT RESULT =====
    console.log('Mencari element result:');
    console.log('resultName:', document.getElementById('resultName'));
    console.log('resultBirthdate:', document.getElementById('resultBirthdate'));
    console.log('resultGender:', document.getElementById('resultGender'));
    console.log('resultMessage:', document.getElementById('resultMessage'));
    console.log('resultAge:', document.getElementById('resultAge'));
    
    // ===== 1. WELCOME SPEECH =====
    let visitorName = localStorage.getItem('visitorName');
    if (!visitorName) {
        visitorName = prompt('Halo! Siapa nama Anda?', 'Harfi');
        if (!visitorName || visitorName.trim() === '') {
            visitorName = 'Tamu';
        }
        localStorage.setItem('visitorName', visitorName);
    }
    
    const welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg) {
        welcomeMsg.textContent = `Hi, ${visitorName}!`;
    }
    
    // ===== 2. CURRENT DATE =====
    function getCurrentDate() {
        const now = new Date();
        const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        
        const day = days[now.getDay()];
        const date = now.getDate().toString().padStart(2, '0');
        const month = months[now.getMonth()];
        const year = now.getFullYear();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        
        return `${day}, ${date} ${month} ${year} ${hours}:${minutes}:${seconds} WIB`;
    }
    
    const dateEl = document.getElementById('currentDateDisplay');
    if (dateEl) {
        dateEl.textContent = `${getCurrentDate()}`;
        setInterval(() => {
            dateEl.textContent = `${getCurrentDate()}`;
        }, 1000);
    }
    
    // ===== 3. HITUNG USIA =====
    function hitungUsia(tanggalLahir) {
        if (!tanggalLahir) return 0;
        const today = new Date();
        const birth = new Date(tanggalLahir);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        const dayDiff = today.getDate() - birth.getDate();
        
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
            age--;
        }
        return age;
    }
    
    // ===== 4. FORMAT TANGGAL =====
    function formatTanggal(tanggal) {
        if (!tanggal) return '-';
        const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                       'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        const t = new Date(tanggal);
        return `${t.getDate().toString().padStart(2,'0')} ${bulan[t.getMonth()]} ${t.getFullYear()}`;
    }
    
    // ===== 5. FORM SUBMIT - VERSION PALING STABIL =====
    const form = document.getElementById('messageForm');
    
    if (!form) {
        console.error('KRITIS: Form dengan ID "messageForm" TIDAK DITEMUKAN!');
        alert('ERROR: Form tidak ditemukan! Hubungi developer.');
    } else {
        console.log('Form ditemukan, memasang event listener...');
        
        form.addEventListener('submit', function(event) {
            // CEK PERTAMA: CEGAH REFRESH
            event.preventDefault();
            event.stopPropagation();
            
            console.log('SUBMIT DIPANGGIL!');
            
            // ===== AMBIL SEMUA VALUE =====
            const nameInput = document.getElementById('name');
            const birthInput = document.getElementById('birthdate');
            const messageInput = document.getElementById('message');
            const genderInputs = document.getElementsByName('gender');
            
            // VALIDASI INPUT
            if (!nameInput || !birthInput || !messageInput) {
                alert('ERROR: Komponen form tidak lengkap!');
                return;
            }
            
            const name = nameInput.value.trim();
            const birthdate = birthInput.value;
            const message = messageInput.value.trim();
            
            // CEK RADIO BUTTON
            let gender = '';
            for (let i = 0; i < genderInputs.length; i++) {
                if (genderInputs[i].checked) {
                    gender = genderInputs[i].value;
                    break;
                }
            }
            
            // VALIDASI ISI
            if (name === '') {
                alert('Nama tidak boleh kosong!');
                nameInput.focus();
                return;
            }
            
            if (birthdate === '') {
                alert('Tanggal lahir harus diisi!');
                birthInput.focus();
                return;
            }
            
            if (gender === '') {
                alert('Pilih jenis kelamin!');
                return;
            }
            
            if (message === '') {
                alert('Pesan tidak boleh kosong!');
                messageInput.focus();
                return;
            }
            
            console.log('Data yang akan dikirim:', { name, birthdate, gender, message });
            
            // ===== UPDATE RESULT - CARI LAGI ELEMENTNYA =====
            const resultName = document.getElementById('resultName');
            const resultBirthdate = document.getElementById('resultBirthdate');
            const resultGender = document.getElementById('resultGender');
            const resultMessage = document.getElementById('resultMessage');
            const resultAge = document.getElementById('resultAge');
            
            // DEBUG: CEK KETERSEDIAAN ELEMENT
            console.log('Cek element result sebelum update:');
            console.log('- resultName:', resultName);
            console.log('- resultBirthdate:', resultBirthdate);
            console.log('- resultGender:', resultGender);
            console.log('- resultMessage:', resultMessage);
            console.log('- resultAge:', resultAge);
            
            // PAKSA TAMPILKAN DATA DENGAN BEBERAPA METODE
            const debugEl = document.getElementById('debugInfo');
            
            // METODE 1: Jika element dengan ID ditemukan
            if (resultName) {
                resultName.textContent = name;
                resultName.style.fontWeight = 'bold';
            } else {
                console.error('resultName TIDAK DITEMUKAN!');
            }
            
            if (resultBirthdate) {
                resultBirthdate.textContent = formatTanggal(birthdate);
            } else {
                console.error('resultBirthdate TIDAK DITEMUKAN!');
            }
            
            if (resultGender) {
                resultGender.textContent = gender;
            } else {
                console.error('resultGender TIDAK DITEMUKAN!');
            }
            
            if (resultMessage) {
                resultMessage.textContent = message;
            } else {
                console.error('resultMessage TIDAK DITEMUKAN!');
            }
            
            if (resultAge) {
                const usia = hitungUsia(birthdate);
                resultAge.textContent = usia >= 0 ? usia + ' tahun' : 'Tanggal tidak valid';
            } else {
                console.error('resultAge TIDAK DITEMUKAN!');
            }
            
            // METODE 2: Alternatif - Update inner HTML langsung
            const resultCard = document.getElementById('formResult');
            if (resultCard && (!resultName || !resultBirthdate)) {
                console.log('Menggunakan metode alternatif update HTML');
                resultCard.innerHTML = `
                    <div class="result-item">
                        <strong>Nama:</strong> <span style="font-weight:bold;">${name}</span>
                    </div>
                    <div class="result-item">
                        <strong>Tanggal Lahir:</strong> <span>${formatTanggal(birthdate)}</span>
                    </div>
                    <div class="result-item">
                        <strong>Jenis Kelamin:</strong> <span>${gender}</span>
                    </div>
                    <div class="result-item">
                        <strong>Pesan:</strong> <span>${message}</span>
                    </div>
                    <div class="result-item">
                        <strong>Usia:</strong> <span>${hitungUsia(birthdate)} tahun</span>
                    </div>
                `;
            }
            
            // METODE 3: Tampilkan di debug
            if (debugEl) {
                debugEl.style.display = 'block';
                debugEl.innerHTML = `DATA TERKIRIM!<br>
                    Nama: ${name}<br>
                    TTL: ${formatTanggal(birthdate)}<br>
                    Gender: ${gender}<br>
                    Pesan: ${message}<br>
                    Usia: ${hitungUsia(birthdate)} tahun`;
            }
            
            // SCROLL KE RESULT
            const resultContainer = document.querySelector('.result-container');
            if (resultContainer) {
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            alert('Data berhasil disubmit! Lihat bagian Submitted Info.');
            console.log('SUBMIT SUKSES!');
            
            // CEK APAKAH DATA SUDAH BERUBAH
            setTimeout(() => {
                console.log('Verifikasi setelah submit:');
                console.log('- resultName text:', document.getElementById('resultName')?.textContent);
                console.log('- resultBirthdate text:', document.getElementById('resultBirthdate')?.textContent);
            }, 100);
        });
    }
    
    // ===== 6. NAVIGASI =====
    const homeBtn = document.getElementById('nav-home');
    const profileBtn = document.getElementById('nav-profile');
    const homeSection = document.getElementById('home');
    const profileSection = document.getElementById('profile');
    
    if (homeBtn && profileBtn && homeSection && profileSection) {
        homeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            homeSection.style.display = 'block';
            profileSection.style.display = 'none';
            homeBtn.classList.add('active');
            profileBtn.classList.remove('active');
        });
        
        profileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            homeSection.style.display = 'none';
            profileSection.style.display = 'block';
            profileBtn.classList.add('active');
            homeBtn.classList.remove('active');
        });
    }
    
    // ===== 7. SMOOTH SCROLL =====
    const msgLink = document.querySelector('a[href="#message-section"]');
    if (msgLink) {
        msgLink.addEventListener('click', function(e) {
            e.preventDefault();
            const messageSection = document.getElementById('message-section');
            if (messageSection) {
                messageSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    console.log('Script inisialisasi selesai!');
});