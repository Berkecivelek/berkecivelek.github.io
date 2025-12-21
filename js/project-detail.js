// Project data definitions
const projects = {
    'market-runner': {
        title: 'Market Runner',
        category: 'Eğitici Mobil Oyun',
        heroImage: 'images/marketrunner.png',
        tagline: 'Çocukların İngilizce Öğrenme Yolculuğu',
        description: 'Çocukların İngilizce dil becerilerini geliştiren ve nesne tanıma yeteneklerini artıran, eğitici ve eğlenceli React Native tabanlı mobil oyun uygulaması.',
        client: 'Kişisel Proje',
        role: 'Full Stack Developer',
        duration: 'Haziran - Ağustos 2024',
        platform: 'iOS / Android (React Native)',
        goalTitle: 'Eğlence ile Eğitimi Birleştirmek',
        goalSubtitle: 'Çocuklar İçin İnteraktif Öğrenme',
        goalText1: 'Market Runner, çocukların İngilizce kelime dağarcığını genişletmek ve nesneleri tanıma becerilerini geliştirmek için tasarlanmış eğitici bir mobil oyundur. Oyun, market ortamında geçen eğlenceli bir macera sunarak çocukların öğrenme sürecini keyifli hale getirir.',
        goalText2: 'Kullanıcılar market raflarından nesneleri toplayarak İngilizce isimlerini öğrenir, görsel-işitsel hafıza teknikleri ile kelimeleri pekiştirir ve ilerledikçe daha zorlu seviyelere ulaşırlar.',
        features: [
            { icon: 'school', title: 'Eğitici İçerik', desc: '100+ İngilizce kelime ve nesne tanıma' },
            { icon: 'psychology', title: 'Görsel Hafıza', desc: 'Nesne-kelime eşleştirme oyunları' }
        ],
        technologies: [
            { icon: '⚛️', name: 'React Native', desc: 'Cross-platform mobil geliştirme' },
            { icon: '🔥', name: 'Firebase', desc: 'Realtime database ve authentication' },
            { icon: '🎨', name: 'JavaScript', desc: 'Modern ES6+ syntax' }
        ],
        sections: [
            {
                image: 'images/marketrunner.png',
                title: 'İnteraktif Öğrenme Deneyimi',
                description: 'Oyun içi market ortamında çocuklar nesneleri toplayarak İngilizce isimlerini öğrenir. Her nesne için görsel, ses ve yazılı içerik sunularak çoklu duyusal öğrenme desteklenir.',
                features: ['Seviye bazlı ilerleme sistemi', 'Başarı rozetleri ve ödüller', 'Ebeveyn ilerleme takibi']
            },
            {
                image: 'images/marketrunner.png',
                title: 'Eğlenceli Oyun Mekanikleri',
                description: 'Market Runner, çocukların dikkatini çeken renkli grafikler ve eğlenceli ses efektleri ile öğrenmeyi oyunlaştırır. Her seviyede yeni kelimeler ve nesneler keşfedilir.',
                tags: ['Kelime Eşleştirme', 'Nesne Toplama', 'Seviye Sistemi']
            }
        ],
        results: [
            { value: '4.5+', label: 'App Store Puanı' },
            { value: '500+', label: 'Aktif Kullanıcı' },
            { value: '%70', label: 'Öğrenme Başarısı' }
        ],
        nextProject: 'B Date'
    },
    'b-date': {
        title: 'B Date',
        category: 'Tanışma Uygulaması',
        heroImage: 'images/bdate.png',
        tagline: 'Modern Tanışma Deneyimi',
        description: 'Swipe match mekanizması ile kullanıcıların birbirleriyle eşleşmesini sağlayan, modern ve kullanıcı dostu React Native tabanlı tanışma uygulaması.',
        client: 'Kişisel Proje',
        role: 'Full Stack Developer',
        duration: 'Eylül - Kasım 2024',
        platform: 'iOS / Android (React Native)',
        goalTitle: 'Güvenli ve Eğlenceli Tanışma',
        goalSubtitle: 'Modern Eşleşme Platformu',
        goalText1: 'B Date, kullanıcıların güvenli ve eğlenceli bir şekilde yeni insanlarla tanışmasını sağlayan modern bir tanışma uygulamasıdır. Swipe match mekanizması ile kullanıcılar hızlı ve kolay bir şekilde ilgi duydukları kişilerle eşleşebilirler.',
        goalText2: 'Uygulama, kullanıcı güvenliğini ön planda tutarak doğrulama sistemleri ve filtreleme özellikleri sunar. Modern ve sezgisel arayüz tasarımı ile kullanıcı deneyimini maksimize eder.',
        features: [
            { icon: 'favorite', title: 'Swipe Match', desc: 'Hızlı ve kolay eşleşme sistemi' },
            { icon: 'security', title: 'Güvenlik', desc: 'Kullanıcı doğrulama ve filtreleme' }
        ],
        technologies: [
            { icon: '⚛️', name: 'React Native', desc: 'Cross-platform mobil geliştirme' },
            { icon: '🔥', name: 'Firebase', desc: 'Realtime database ve authentication' },
            { icon: '💬', name: 'Chat System', desc: 'Anlık mesajlaşma özelliği' }
        ],
        sections: [
            {
                image: 'images/bdate.png',
                title: 'Sezgisel Eşleşme Sistemi',
                description: 'Kullanıcılar profil kartlarını sağa veya sola kaydırarak ilgi duydukları kişileri belirler. Karşılıklı beğeni durumunda eşleşme gerçekleşir ve mesajlaşma başlar.',
                features: ['Swipe mekanizması', 'Karşılıklı eşleşme', 'Anlık bildirimler']
            },
            {
                image: 'images/bdate.png',
                title: 'Güvenli Profil Yönetimi',
                description: 'Kullanıcılar detaylı profil bilgileri ekleyebilir, fotoğraflarını yükleyebilir ve ilgi alanlarını belirtebilir. Güvenlik için e-posta doğrulama ve raporlama sistemi mevcuttur.',
                tags: ['Profil Düzenleme', 'Fotoğraf Yükleme', 'Güvenlik Ayarları']
            }
        ],
        results: [
            { value: '4.2+', label: 'App Store Puanı' },
            { value: '1K+', label: 'Aktif Kullanıcı' },
            { value: '%60', label: 'Eşleşme Oranı' }
        ],
        nextProject: 'CheckDay'
    },
    'checkday': {
        title: 'CheckDay',
        category: 'Görev Yönetim Uygulaması',
        heroImage: 'images/checkday.png',
        tagline: 'Günlük Görevlerinizi Yönetin',
        description: 'Kullanıcıların günlük görevlerini ve aktivitelerini verimli bir şekilde yönetmelerini sağlayan, React Native ile geliştirilmiş modern mobil uygulama.',
        client: 'Kişisel Proje',
        role: 'Full Stack Developer',
        duration: 'Mart - Mayıs 2024',
        platform: 'iOS / Android (React Native)',
        goalTitle: 'Verimliliği Artırmak',
        goalSubtitle: 'Görev Yönetimi Rehberi',
        goalText1: 'CheckDay, kullanıcıların günlük hayatlarını daha organize etmelerine yardımcı olan kapsamlı bir görev yönetim uygulamasıdır. Kullanıcılar görevlerini oluşturabilir, kategorize edebilir, hatırlatıcılar ekleyebilir ve ilerlemelerini takip edebilirler.',
        goalText2: 'Uygulama, minimal ve sezgisel bir arayüz sunarak kullanıcıların hızlı bir şekilde görevlerini yönetmelerini sağlar. Kategoriler, öncelik seviyeleri ve tamamlanma istatistikleri ile kullanıcı deneyimini zenginleştirir.',
        features: [
            { icon: 'task_alt', title: 'Görev Yönetimi', desc: 'Kategorize edilmiş görev listeleri' },
            { icon: 'notifications', title: 'Hatırlatıcılar', desc: 'Zamanlı bildirimler ve alarmlar' }
        ],
        technologies: [
            { icon: '⚛️', name: 'React Native', desc: 'Cross-platform mobil geliştirme' },
            { icon: '🔄', name: 'Redux', desc: 'State management' },
            { icon: '💾', name: 'AsyncStorage', desc: 'Yerel veri saklama' }
        ],
        sections: [
            {
                image: 'images/checkday.png',
                title: 'Organize Görev Listeleri',
                description: 'Kullanıcılar görevlerini kategorilere ayırabilir, öncelik seviyeleri belirleyebilir ve tamamlanma durumlarını takip edebilirler. Günlük, haftalık ve aylık görünümler ile planlama yapılabilir.',
                features: ['Kategori yönetimi', 'Öncelik seviyeleri', 'Tamamlanma istatistikleri']
            },
            {
                image: 'images/checkday.png',
                title: 'Akıllı Hatırlatıcı Sistemi',
                description: 'CheckDay, kullanıcıların görevlerini unutmaması için gelişmiş bir hatırlatıcı sistemi sunar. Zamanlı bildirimler, tekrarlayan görevler ve özel alarmlar ile kullanıcı deneyimi optimize edilir.',
                tags: ['Zamanlı Bildirimler', 'Tekrarlayan Görevler', 'Özel Alarmlar']
            }
        ],
        results: [
            { value: '4.6+', label: 'App Store Puanı' },
            { value: '800+', label: 'Aktif Kullanıcı' },
            { value: '%75', label: 'Görev Tamamlama' }
        ],
        nextProject: 'El Hareketi Kontrollü Araba Yarışı'
    },
    'hand-gesture-racing': {
        title: 'El Hareketi Kontrollü Araba Yarışı',
        category: 'Üniversite Final Projesi',
        heroImage: 'images/yariss.png',
        tagline: 'Görüntü İşleme ile Oyun Kontrolü',
        description: 'Görüntü işleme teknolojisi kullanarak kamera aracılığıyla el hareketlerini algılayan ve gerçek zamanlı olarak araba kontrolü sağlayan interaktif oyun uygulaması.',
        client: 'Bülent Ecevit Üniversitesi',
        role: 'Proje Geliştirici',
        duration: 'Ocak - Temmuz 2025',
        platform: 'Python / OpenCV / MediaPipe',
        goalTitle: 'Bilgisayar Görüşü ile Oyun Deneyimi',
        goalSubtitle: 'İnteraktif Kontrol Sistemi',
        goalText1: 'Bu proje, görüntü işleme ve bilgisayar görüşü teknolojilerini kullanarak kullanıcıların el hareketleri ile araba yarışı oyununu kontrol etmelerini sağlar. Kamera aracılığıyla gerçek zamanlı el hareketi algılama yapılarak oyun kontrolü sağlanır.',
        goalText2: 'Proje, MediaPipe ve OpenCV kütüphaneleri kullanılarak geliştirilmiştir. Kullanıcılar ellerini kameraya göstererek arabanın yönünü, hızını ve diğer kontrollerini yönetebilirler. Bu teknoloji, geleneksel klavye ve fare kontrollerine alternatif bir deneyim sunar.',
        features: [
            { icon: 'videocam', title: 'Gerçek Zamanlı Algılama', desc: 'Kamera ile anlık el hareketi tanıma' },
            { icon: 'sports_esports', title: 'Oyun Kontrolü', desc: 'El hareketleri ile araba kontrolü' }
        ],
        technologies: [
            { icon: '🐍', name: 'Python', desc: 'Programlama dili' },
            { icon: '👁️', name: 'OpenCV', desc: 'Görüntü işleme kütüphanesi' },
            { icon: '🤖', name: 'MediaPipe', desc: 'El algılama ve takip' }
        ],
        sections: [
            {
                image: 'images/yariss.png',
                title: 'Gerçek Zamanlı El Algılama',
                description: 'Sistem, kameradan gelen görüntüleri işleyerek kullanıcının el pozisyonunu ve hareketlerini algılar. MediaPipe kütüphanesi ile 21 nokta el landmark tespiti yapılarak hassas kontrol sağlanır.',
                features: ['21 nokta el landmark', 'Gerçek zamanlı işleme', 'Hassas hareket algılama']
            },
            {
                image: 'images/yariss.png',
                title: 'Oyun Entegrasyonu',
                description: 'Algılanan el hareketleri oyun motoruna aktarılarak arabanın kontrolü sağlanır. Kullanıcılar ellerini sağa-sola hareket ettirerek yön kontrolü, yukarı-aşağı hareket ettirerek hız kontrolü yapabilirler.',
                tags: ['Yön Kontrolü', 'Hız Kontrolü', 'Gerçek Zamanlı Oyun']
            }
        ],
        results: [
            { value: '95%', label: 'Algılama Doğruluğu' },
            { value: '30 FPS', label: 'İşleme Hızı' },
            { value: 'A+', label: 'Proje Notu' }
        ],
        nextProject: 'Kişisel Web Sitesi'
    },
    'personal-website': {
        title: 'Kişisel Web Sitesi',
        category: 'Web Geliştirme',
        heroImage: 'images/cosmos.jpg',
        tagline: 'Modern Portföy Web Sitesi',
        description: 'Modern, responsive ve kullanıcı dostu tasarıma sahip, profesyonel kişisel portföy web sitesi. Minimalist yaklaşım ve smooth animasyonlarla zenginleştirilmiş kullanıcı deneyimi.',
        client: 'Kişisel Proje',
        role: 'Frontend Developer',
        duration: 'Aralık 2024 - Devam Ediyor',
        platform: 'Web (HTML / CSS / JavaScript)',
        goalTitle: 'Dijital Kimlik Oluşturmak',
        goalSubtitle: 'Profesyonel Portföy Sunumu',
        goalText1: 'Bu kişisel web sitesi, modern web teknolojileri kullanılarak geliştirilmiş kapsamlı bir portföy platformudur. Apple.com benzeri minimalist tasarım yaklaşımı ile kullanıcı deneyimini ön planda tutar.',
        goalText2: 'Site, scroll-snap teknolojisi ile akıcı geçişler, glassmorphism efektleri ile modern görünüm ve responsive tasarım ile tüm cihazlarda mükemmel görünüm sunar. Projeler, hakkımda, vizyon ve iletişim bölümleri ile kapsamlı bir dijital kimlik oluşturur.',
        features: [
            { icon: 'devices', title: 'Responsive Tasarım', desc: 'Tüm cihazlarda mükemmel görünüm' },
            { icon: 'animation', title: 'Smooth Animasyonlar', desc: 'Akıcı geçişler ve efektler' }
        ],
        technologies: [
            { icon: '🌐', name: 'HTML5', desc: 'Semantik yapı' },
            { icon: '🎨', name: 'CSS3', desc: 'Modern styling ve animasyonlar' },
            { icon: '⚡', name: 'JavaScript', desc: 'İnteraktif özellikler' }
        ],
        sections: [
            {
                image: 'images/cosmos.jpg',
                title: 'Modern ve Minimalist Tasarım',
                description: 'Web sitesi, Apple.com benzeri minimalist tasarım prensipleri ile geliştirilmiştir. Temiz arayüz, geniş boşluklar ve odaklanmış içerik sunumu ile kullanıcı deneyimi optimize edilmiştir.',
                features: ['Minimalist tasarım', 'Glassmorphism efektleri', 'Smooth scroll animasyonları']
            },
            {
                image: 'images/cosmos.jpg',
                title: 'Responsive ve Performanslı',
                description: 'Site, tüm cihaz boyutlarında mükemmel görünüm sunar. Mobil, tablet ve masaüstü için optimize edilmiş responsive tasarım ile her ekranda tutarlı deneyim sağlanır.',
                tags: ['Responsive Design', 'Performance Optimization', 'Cross-browser Compatibility']
            }
        ],
        results: [
            { value: '100%', label: 'Responsive' },
            { value: '95+', label: 'Performance Score' },
            { value: 'A+', label: 'Accessibility' }
        ],
        nextProject: 'Market Runner'
    }
};

// Get project ID from URL
function getProjectId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || 'market-runner';
}

// Load project content
function loadProjectContent() {
    const projectId = getProjectId();
    const project = projects[projectId];
    
    if (!project) {
        document.getElementById('project-content').innerHTML = '<div class="p-20 text-center"><h1 class="text-4xl font-bold text-white mb-4">Proje Bulunamadı</h1><a href="projects.html" class="text-primary hover:underline">Projelere Dön</a></div>';
        return;
    }

    // Update page title
    document.getElementById('page-title').textContent = `${project.title} - Berkecenkcivelek.com`;

    // Generate HTML content
    const content = generateProjectHTML(project);
    document.getElementById('project-content').innerHTML = content;
}

// Generate project HTML
function generateProjectHTML(project) {
    return `
        <section class="w-full relative min-h-[85vh] flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 z-0">
                <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-background-dark/80 to-background-dark z-10"></div>
                <div class="w-full h-full bg-cover bg-center scale-105" style="background-image: url('${project.heroImage}'); filter: saturate(0.8) brightness(0.7);"></div>
            </div>
            <div class="relative z-20 w-full max-w-[1280px] px-4 md:px-10 flex flex-col items-center text-center gap-8 mt-10">
                <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-blue-300 text-sm font-medium animate-fade-in-up">
                    <span class="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"></span>
                    ${project.category}
                </div>
                <h1 class="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-tight drop-shadow-2xl max-w-5xl mx-auto">
                    ${project.tagline.split(' ').slice(0, -2).join(' ')}<br/>
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-primary to-blue-600">${project.tagline.split(' ').slice(-2).join(' ')}</span>
                </h1>
                <p class="text-lg md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed mx-auto">
                    ${project.description}
                </p>
                <div class="flex flex-col sm:flex-row gap-4 mt-8">
                    <a class="flex items-center justify-center h-14 px-8 rounded-full bg-white text-black font-bold text-base hover:bg-gray-100 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]" href="#detaylar">
                        Projeyi İncele
                    </a>
                    <a class="flex items-center justify-center h-14 px-8 rounded-full bg-white/10 text-white font-medium text-base hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all" href="projects.html">
                        Tüm Projeler
                        <span class="material-symbols-outlined ml-2 text-sm">arrow_outward</span>
                    </a>
                </div>
            </div>
            <div class="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/50">
                <span class="material-symbols-outlined text-4xl">keyboard_arrow_down</span>
            </div>
        </section>

        <section class="w-full border-y border-white/5 bg-background-dark relative z-20" id="detaylar">
            <div class="max-w-[1280px] mx-auto px-4 md:px-10 py-10">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-white/10">
                    <div class="flex flex-col gap-1 px-4">
                        <span class="text-gray-500 text-xs uppercase tracking-wider font-semibold">Müşteri</span>
                        <span class="text-white text-lg font-medium">${project.client}</span>
                    </div>
                    <div class="flex flex-col gap-1 px-4">
                        <span class="text-gray-500 text-xs uppercase tracking-wider font-semibold">Rol</span>
                        <span class="text-white text-lg font-medium">${project.role}</span>
                    </div>
                    <div class="flex flex-col gap-1 px-4">
                        <span class="text-gray-500 text-xs uppercase tracking-wider font-semibold">Süreç</span>
                        <span class="text-white text-lg font-medium">${project.duration}</span>
                    </div>
                    <div class="flex flex-col gap-1 px-4">
                        <span class="text-gray-500 text-xs uppercase tracking-wider font-semibold">Platform</span>
                        <span class="text-white text-lg font-medium">${project.platform}</span>
                    </div>
                </div>
            </div>
        </section>

        <section class="w-full py-20 md:py-32 bg-background-dark">
            <div class="max-w-[1280px] mx-auto px-4 md:px-10">
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div class="flex flex-col gap-8">
                        <div class="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
                            <span class="w-8 h-[1px] bg-primary"></span>
                            Hedefler & Vizyon
                        </div>
                        <h2 class="text-4xl md:text-5xl font-bold text-white leading-[1.1]">
                            ${project.goalTitle}<br/> <span class="text-gray-500">${project.goalSubtitle}</span>
                        </h2>
                        <div class="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                            <p>${project.goalText1}</p>
                            <p>${project.goalText2}</p>
                        </div>
                        <div class="flex flex-col gap-4 mt-4">
                            ${project.features.map(feature => `
                                <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                    <div class="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                        <span class="material-symbols-outlined">${feature.icon}</span>
                                    </div>
                                    <div>
                                        <h4 class="text-white font-bold">${feature.title}</h4>
                                        <p class="text-sm text-gray-500">${feature.desc}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="relative group">
                        <div class="absolute inset-0 bg-primary rounded-2xl blur-[60px] opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
                        <div class="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <img alt="${project.title} Interface" class="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105" src="${project.heroImage}"/>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div class="absolute bottom-6 left-6 right-6">
                                <p class="text-white font-medium text-sm backdrop-blur-md bg-black/30 inline-block px-3 py-1 rounded-lg border border-white/10">Ana Ekran Tasarımı</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="w-full py-20 bg-[#0f1116] border-y border-white/5">
            <div class="max-w-[1280px] mx-auto px-4 md:px-10">
                <div class="text-center mb-16">
                    <h2 class="text-3xl font-bold text-white mb-4">Kullanılan Teknolojiler</h2>
                    <p class="text-gray-400">Modern ve ölçeklenebilir bir altyapı ile inşa edildi.</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                    ${project.technologies.map(tech => `
                        <div class="bg-card-dark p-6 rounded-2xl border border-white/5 flex flex-col items-center gap-4 hover:border-primary/50 transition-all group">
                            <div class="w-16 h-16 rounded-full bg-[#1e2330] flex items-center justify-center group-hover:bg-blue-500/10 transition-colors text-3xl">
                                ${tech.icon}
                            </div>
                            <h3 class="text-white font-semibold text-lg">${tech.name}</h3>
                            <p class="text-gray-500 text-sm text-center">${tech.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        ${project.sections.map((section, index) => `
            <section class="w-full py-20 md:py-32 bg-background-dark">
                <div class="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col gap-24">
                    <div class="flex flex-col ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-20">
                        <div class="w-full md:w-1/2">
                            <div class="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                                <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                                <img alt="${section.title}" class="w-full h-auto" src="${section.image}"/>
                            </div>
                        </div>
                        <div class="w-full md:w-1/2 flex flex-col gap-6">
                            <h3 class="text-3xl font-bold text-white">${section.title}</h3>
                            <p class="text-gray-400 leading-relaxed text-lg">${section.description}</p>
                            ${section.features ? `
                                <ul class="space-y-3 mt-2">
                                    ${section.features.map(feature => `
                                        <li class="flex items-center gap-3 text-gray-300">
                                            <span class="material-symbols-outlined text-primary text-sm">check_circle</span>
                                            ${feature}
                                        </li>
                                    `).join('')}
                                </ul>
                            ` : ''}
                            ${section.tags ? `
                                <div class="flex gap-4 mt-2 flex-wrap">
                                    ${section.tags.map(tag => `
                                        <div class="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm text-gray-300">${tag}</div>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
            </section>
        `).join('')}

        <section class="w-full py-20 bg-primary relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-full opacity-10" style="background-image: radial-gradient(#ffffff 1px, transparent 1px); background-size: 30px 30px;"></div>
            <div class="max-w-[1280px] mx-auto px-4 md:px-10 relative z-10">
                <div class="flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
                    <div class="max-w-md">
                        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Elde Edilen Sonuçlar</h2>
                        <p class="text-blue-100 text-lg">Projenin başarısını kanıtlayan performans verileri.</p>
                    </div>
                    <div class="flex flex-wrap justify-center gap-8 md:gap-16">
                        ${project.results.map(result => `
                            <div class="flex flex-col items-center md:items-start">
                                <span class="text-5xl md:text-6xl font-black text-white tracking-tight">${result.value}</span>
                                <span class="text-blue-200 font-medium mt-1">${result.label}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>

        <section class="w-full py-24 bg-background-dark border-t border-white/5">
            <div class="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col items-center text-center gap-8">
                <p class="text-gray-500 text-sm uppercase tracking-widest font-semibold">Sıradaki Proje</p>
                <h2 class="text-3xl md:text-5xl font-bold text-white hover:text-primary transition-colors cursor-pointer">
                    ${project.nextProject}
                </h2>
                <a class="flex items-center gap-2 text-primary hover:text-white transition-colors font-medium text-lg" href="projects.html">
                    Tüm Projelere Git <span class="material-symbols-outlined">arrow_forward</span>
                </a>
            </div>
        </section>

        <section class="w-full flex justify-center px-4 md:px-10 py-16 bg-background-light dark:bg-background-dark">
            <div class="w-full max-w-[960px] relative overflow-hidden rounded-3xl bg-black border border-white/10 p-8 md:p-16 text-center shadow-2xl">
                <div class="absolute -top-40 -right-40 w-96 h-96 bg-primary opacity-30 rounded-full blur-[100px]"></div>
                <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600 opacity-20 rounded-full blur-[100px]"></div>
                <div class="relative z-10 flex flex-col items-center gap-8">
                    <h2 class="text-white text-3xl md:text-5xl font-bold leading-tight tracking-tight">Benzer Bir Vizyonunuz Mu Var?</h2>
                    <p class="text-gray-400 text-lg max-w-xl">
                        Markanızı dijital dünyada öne çıkaracak stratejik tasarım ve geliştirme çözümleri için hemen iletişime geçin.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <a href="contact.html" class="flex items-center justify-center rounded-full h-14 px-10 bg-white text-black text-base font-bold shadow-lg hover:bg-gray-100 transition-transform hover:scale-105">
                            Proje Başlat
                        </a>
                        <a href="contact.html" class="flex items-center justify-center rounded-full h-14 px-10 bg-white/5 border border-white/20 text-white text-base font-bold hover:bg-white/10 transition-colors backdrop-blur-sm">
                            Bana Ulaşın
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadProjectContent);

