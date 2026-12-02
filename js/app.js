// ================= 1. DỮ LIỆU PHIM MẪU =================
const moviesData = [
    {
        id: 1,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Hành động", "Tội phạm", "Chính kịch"],
        director: "Christopher Nolan",
        actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        rating: "9.0/10",
        poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=500&q=80",
        description: "Khi mối đe dọa mang tên Joker gieo rắc hỗn loạn lên người dân Gotham, Batman phải đối mặt với một trong những thử thách tâm lý và thể chất lớn nhất để bảo vệ công lý."
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
        director: "Christopher Nolan",
        actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
        rating: "8.8/10",
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80",
        description: "Một tên trộm chuyên đánh cắp bí mật thông qua công nghệ chia sẻ giấc mơ được giao nhiệm vụ ngược lại: cấy một ý tưởng vào tiềm thức của một CEO."
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Chính kịch"],
        director: "Christopher Nolan",
        actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        rating: "8.7/10",
        poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=80",
        description: "Một nhóm các nhà thám hiểm du hành qua lỗ sâu trong không gian nhằm tìm kiếm hành tinh mới có thể duy trì sự sống cho nhân loại khi Trái Đất đang dần suy tàn."
    },
    {
        id: 4,
        title: "Parasite (Ký Sinh Trùng)",
        year: 2019,
        genres: ["Chính kịch", "Giật gân", "Hài hước"],
        director: "Bong Joon-ho",
        actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        rating: "8.5/10",
        poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80",
        description: "Lòng tham và sự phân biệt giai cấp đe dọa mối quan hệ cộng sinh mới hình thành giữa gia đình họ Park giàu có và gia tộc họ Kim nghèo khó."
    },
    {
        id: 5,
        title: "Spirited Away (Vùng Đất Linh Hồn)",
        year: 2001,
        genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"],
        director: "Hayao Miyazaki",
        actors: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
        rating: "8.6/10",
        poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=500&q=80",
        description: "Trong lúc chuyển đến vùng ngoại ô mới, một cô bé 10 tuổi lạc vào thế giới của các vị thần, phù thủy và linh hồn, nơi cha mẹ cô bị biến thành lợn."
    },
    {
        id: 6,
        title: "Titanic",
        year: 1997,
        genres: ["Lãng mạn", "Chính kịch"],
        director: "James Cameron",
        actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane",
        rating: "7.9/10",
        poster: "https://images.unsplash.com/photo-1500077423678-25eead48513a?auto=format&fit=crop&w=500&q=80",
        description: "Một cô gái quý tộc 17 tuổi đem lòng yêu một chàng họa sĩ nghèo tốt bụng trên chuyến hành trình định mệnh của con tàu xa hoa R.M.S. Titanic."
    },
    {
        id: 7,
        title: "The Avengers",
        year: 2012,
        genres: ["Hành động", "Khoa học viễn tưởng"],
        director: "Joss Whedon",
        actors: "Robert Downey Jr., Chris Evans, Scarlett Johansson",
        rating: "8.0/10",
        poster: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&w=500&q=80",
        description: "Các siêu anh hùng mạnh nhất Trái Đất phải tập hợp lại và học cách chiến đấu như một đội để ngăn chặn Loki và đội quân ngoài hành tinh xâm lược."
    },
    {
        id: 8,
        title: "Toy Story 3",
        year: 2010,
        genres: ["Hoạt hình", "Hài hước", "Gia đình"],
        director: "Lee Unkrich",
        actors: "Tom Hanks, Tim Allen, Joan Cusack",
        rating: "8.3/10",
        poster: "https://images.unsplash.com/photo-1558679908-541bcf1249ff?auto=format&fit=crop&w=500&q=80",
        description: "Woody, Buzz Lightyear và những món đồ chơi khác vô tình bị gửi đến một nhà trẻ trước khi Andy lên đại học, buộc họ phải lên kế hoạch trốn thoát."
    }
];

// ================= 2. TRUY XUẤT DOM ELEMENTS =================
const movieGrid = document.getElementById('movie-grid');
const genreFiltersContainer = document.getElementById('genre-filters');
const searchInput = document.getElementById('search-input');
const resetFiltersBtn = document.getElementById('reset-filters');
const movieCountLabel = document.getElementById('movie-count');

const movieModal = document.getElementById('movie-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');

const themeCheckbox = document.getElementById('theme-checkbox');
const themeLabel = document.getElementById('theme-label');

// ================= 3. TRẠNG THÁI BỘ LỌC =================
let currentSearchTerm = '';
let selectedGenres = [];

// ================= 4. HIỂN THỊ DANH SÁCH PHIM =================
function renderMovies(movies) {
    movieGrid.innerHTML = '';
    movieCountLabel.textContent = `Hiển thị ${movies.length} bộ phim`;

    if (movies.length === 0) {
        movieGrid.innerHTML = `<div class="no-results">😢 Không tìm thấy bộ phim nào phù hợp với điều kiện lọc của bạn.</div>`;
        return;
    }

    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>📅 ${movie.year}</span>
                    <span class="movie-genre-tag">${movie.genres[0]}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => openMovieModal(movie));
        movieGrid.appendChild(card);
    });
}

// ================= 5. TỰ ĐỘNG TẠO CHECKBOX THỂ LOẠI =================
function generateGenreCheckboxes() {
    const uniqueGenres = new Set();
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => uniqueGenres.add(genre));
    });

    const sortedGenres = Array.from(uniqueGenres).sort((a, b) => a.localeCompare(b, 'vi'));

    genreFiltersContainer.innerHTML = '';
    sortedGenres.forEach(genre => {
        const label = document.createElement('label');
        label.className = 'genre-item';
        label.innerHTML = `
            <input type="checkbox" value="${genre}" class="genre-checkbox">
            <span>${genre}</span>
        `;

        const checkbox = label.querySelector('input');
        checkbox.addEventListener('change', () => {
            updateSelectedGenres();
            applyFilters();
        });

        genreFiltersContainer.appendChild(label);
    });
}

function updateSelectedGenres() {
    const checkboxes = document.querySelectorAll('.genre-checkbox:checked');
    selectedGenres = Array.from(checkboxes).map(cb => cb.value);
}

// ================= 6. LỌC TÍCH HỢP =================
function applyFilters() {
    const keyword = currentSearchTerm.trim().toLowerCase();

    const filteredMovies = moviesData.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(keyword);
        const matchesGenre = selectedGenres.length === 0 ||
                             selectedGenres.every(g => movie.genres.includes(g));
        return matchesSearch && matchesGenre;
    });

    renderMovies(filteredMovies);
}

// ================= 7. DEBOUNCE CHO Ô TÌM KIẾM =================
function debounce(func, delay = 400) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

const handleSearchInput = debounce((event) => {
    currentSearchTerm = event.target.value;
    applyFilters();
}, 400);

searchInput.addEventListener('input', handleSearchInput);

resetFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    currentSearchTerm = '';
    selectedGenres = [];
    document.querySelectorAll('.genre-checkbox').forEach(cb => cb.checked = false);
    applyFilters();
});

// ================= 8. MODAL CHI TIẾT PHIM =================
function openMovieModal(movie) {
    modalBody.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="modal-poster">
        <div class="modal-details">
            <h2>${movie.title} (${movie.year})</h2>
            <div class="modal-badges">
                <span class="badge">⭐ ${movie.rating}</span>
                ${movie.genres.map(g => `<span class="badge">${g}</span>`).join('')}
            </div>
            <p><strong>🎬 Đạo diễn:</strong> ${movie.director}</p>
            <p><strong>🎭 Diễn viên:</strong> ${movie.actors}</p>
            <p class="modal-desc"><strong>📖 Nội dung:</strong><br>${movie.description}</p>
        </div>
    `;
    movieModal.classList.remove('hidden');
}

function closeMovieModal() {
    movieModal.classList.add('hidden');
}

modalClose.addEventListener('click', closeMovieModal);
modalOverlay.addEventListener('click', closeMovieModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !movieModal.classList.contains('hidden')) {
        closeMovieModal();
    }
});

// ================= 9. LIGHT / DARK MODE + LOCALSTORAGE =================
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeCheckbox.checked = true;
        themeLabel.textContent = '🌙 Chế độ Tối';
    }
}

themeCheckbox.addEventListener('change', () => {
    if (themeCheckbox.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        themeLabel.textContent = '🌙 Chế độ Tối';
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        themeLabel.textContent = '☀️ Chế độ Sáng';
    }
});

// ================= 10. KHỞI CHẠY =================
initTheme();
generateGenreCheckboxes();
renderMovies(moviesData);