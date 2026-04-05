let currentPage = 1;
const itemsPerPage = 8;
let selectedTags = [];
let searchQuery = '';

function initHomePage() {
    renderFeaturedArtworks();
    renderFeaturedBooks();
    setupHomeSearch();
}

function renderFeaturedArtworks(searchQuery = '') {
    const container = document.getElementById('featuredArtworks');
    if (!container) return;
    
    let artworks = Storage.getArtworks();
    
    // 如果有搜索查询，过滤作品
    if (searchQuery) {
        artworks = artworks.filter(artwork => 
            artwork.title.toLowerCase().includes(searchQuery) ||
            artwork.description.toLowerCase().includes(searchQuery)
        );
    } else {
        // 否则只显示前4个作品
        artworks = artworks.slice(0, 4);
    }
    
    container.innerHTML = '';
    
    if (artworks.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <span class="text-6xl mb-4 block">🎨</span>
                <p class="text-gray-500 text-lg">没有找到匹配的作品</p>
            </div>
        `;
        return;
    }
    
    artworks.forEach((artwork, index) => {
        const card = createArtworkCard(artwork, index);
        container.appendChild(card);
    });
}

function renderFeaturedBooks(searchQuery = '') {
    const container = document.getElementById('featuredBooks');
    if (!container) return;
    
    let books = Storage.getBooks();
    
    // 如果有搜索查询，过滤绘本
    if (searchQuery) {
        books = books.filter(book => 
            book.title.toLowerCase().includes(searchQuery) ||
            book.description.toLowerCase().includes(searchQuery)
        );
    } else {
        // 否则只显示前4个绘本
        books = books.slice(0, 4);
    }
    
    container.innerHTML = '';
    
    if (books.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <span class="text-6xl mb-4 block">📚</span>
                <p class="text-gray-500 text-lg">没有找到匹配的绘本</p>
            </div>
        `;
        return;
    }
    
    books.forEach((book, index) => {
        const card = createBookCard(book, index);
        container.appendChild(card);
    });
}

function setupHomeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const query = e.target.value.toLowerCase().trim();
            renderFeaturedArtworks(query);
            renderFeaturedBooks(query);
        }, 300);
    });
}

function filterArtworks(artworks) {
    return artworks.filter(artwork => {
        const matchesSearch = !artworkSearchQuery || 
            artwork.title.toLowerCase().includes(artworkSearchQuery) ||
            artwork.description.toLowerCase().includes(artworkSearchQuery);
        
        const matchesTags = artworkSelectedTags.length === 0 ||
            artwork.tags.some(tag => artworkSelectedTags.includes(tag));
        
        return matchesSearch && matchesTags;
    });
}

function renderArtworks() {
    const container = document.getElementById('artworksGrid');
    const noResults = document.getElementById('artworkNoResults');
    const pagination = document.getElementById('artworkPagination');
    if (!container) return;
    
    const allArtworks = Storage.getArtworks();
    const artworks = filterArtworks(allArtworks);
    
    container.innerHTML = '';
    
    if (artworks.length === 0) {
        if (noResults) noResults.classList.remove('hidden');
        if (pagination) pagination.innerHTML = '';
        return;
    }
    
    if (noResults) noResults.classList.add('hidden');
    
    const totalPages = Math.ceil(artworks.length / artworkItemsPerPage);
    const startIndex = (artworkCurrentPage - 1) * artworkItemsPerPage;
    const endIndex = artworkCurrentPage * artworkItemsPerPage;
    const artworksToShow = artworks.slice(startIndex, endIndex);
    
    artworksToShow.forEach((artwork, index) => {
        const card = createArtworkCard(artwork, startIndex + index);
        container.appendChild(card);
    });
    
    // 渲染分页
    if (pagination) {
        renderPagination(pagination, artworkCurrentPage, totalPages, (page) => {
            artworkCurrentPage = page;
            renderArtworks();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function renderPagination(container, currentPage, totalPages, onPageChange) {
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let html = '<div class="flex items-center justify-center gap-2">';
    
    // 上一页按钮
    html += `<button class="px-4 py-2 rounded-full ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-candy-pink/20 text-grape-purple hover:bg-candy-pink/40'} transition-colors" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
        ← 上一页
    </button>`;
    
    // 页码按钮
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    if (startPage > 1) {
        html += `<button class="w-10 h-10 rounded-full bg-candy-pink/20 text-grape-purple hover:bg-candy-pink/40 transition-colors" data-page="1">1</button>`;
        if (startPage > 2) {
            html += '<span class="text-gray-400">...</span>';
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        if (i === currentPage) {
            html += `<button class="w-10 h-10 rounded-full bg-candy-pink text-white">${i}</button>`;
        } else {
            html += `<button class="w-10 h-10 rounded-full bg-candy-pink/20 text-grape-purple hover:bg-candy-pink/40 transition-colors" data-page="${i}">${i}</button>`;
        }
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            html += '<span class="text-gray-400">...</span>';
        }
        html += `<button class="w-10 h-10 rounded-full bg-candy-pink/20 text-grape-purple hover:bg-candy-pink/40 transition-colors" data-page="${totalPages}">${totalPages}</button>`;
    }
    
    // 下一页按钮
    html += `<button class="px-4 py-2 rounded-full ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-candy-pink/20 text-grape-purple hover:bg-candy-pink/40'} transition-colors" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
        下一页 →
    </button>`;
    
    html += '</div>';
    
    // 显示页码信息
    html += `<p class="text-center text-gray-500 mt-4">第 ${currentPage} 页，共 ${totalPages} 页</p>`;
    
    container.innerHTML = html;
    
    // 绑定点击事件
    container.querySelectorAll('button[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (page >= 1 && page <= totalPages && page !== currentPage) {
                onPageChange(page);
            }
        });
    });
}

function createArtworkCard(artwork, index) {
    const card = document.createElement('div');
    card.className = 'artwork-card bg-white rounded-2xl overflow-hidden card-shadow fade-in';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const tagsHtml = artwork.tags.map(tagId => {
        const color = getTagColor(tagId);
        const name = getTagName(tagId);
        return `<span class="px-2 py-1 ${color} text-white text-xs rounded-full">${name}</span>`;
    }).join('');
    
    card.innerHTML = `
        <div class="relative overflow-hidden aspect-[4/3]">
            <img src="${artwork.image}" alt="${artwork.title}" 
                class="card-image w-full h-full object-cover"
                onerror="this.src='https://picsum.photos/seed/error/400/300'">
            <div class="absolute top-3 right-3">
                <span class="bg-white/90 px-3 py-1 rounded-full text-sm text-grape-purple shadow">
                    ${artwork.date}
                </span>
            </div>
        </div>
        <div class="p-4">
            <h3 class="text-lg font-bold text-grape-purple mb-2">${artwork.title}</h3>
            <p class="text-gray-600 text-sm mb-3 line-clamp-2">${artwork.description}</p>
            <div class="flex flex-wrap gap-1">
                ${tagsHtml}
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => {
        window.location.href = `detail.html?id=${artwork.id}`;
    });
    
    return card;
}

function setupInfiniteScroll() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            currentPage++;
            renderArtworks(true);
        });
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id === 'loadMoreBtn') {
                const artworks = filterArtworks(Storage.getArtworks());
                if (currentPage * itemsPerPage < artworks.length) {
                    currentPage++;
                    renderArtworks(true);
                }
            }
        });
    }, { threshold: 0.1 });
    
    const sentinel = document.getElementById('loadMoreBtn');
    if (sentinel) {
        observer.observe(sentinel);
    }
}

function initDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const artworkId = urlParams.get('id');
    
    if (!artworkId) {
        window.location.href = 'index.html';
        return;
    }
    
    const artwork = Storage.getArtworkById(artworkId);
    
    if (!artwork) {
        window.location.href = 'index.html';
        return;
    }
    
    renderArtworkDetail(artwork);
    renderRelatedArtworks(artwork);
}

function renderArtworkDetail(artwork) {
    const container = document.getElementById('artworkDetail');
    if (!container) return;
    
    const tagsHtml = artwork.tags.map(tagId => {
        const color = getTagColor(tagId);
        const name = getTagName(tagId);
        return `<span class="px-4 py-2 ${color} text-white rounded-full">${name}</span>`;
    }).join('');
    
    container.innerHTML = `
        <div class="relative">
            <img src="${artwork.image}" alt="${artwork.title}" 
                class="w-full max-h-[70vh] object-contain bg-gray-100"
                onerror="this.src='https://picsum.photos/seed/error/800/600'">
        </div>
        <div class="p-6 md:p-8">
            <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
                <h1 class="text-2xl md:text-3xl font-bold text-grape-purple">${artwork.title}</h1>
                <span class="bg-sunny-yellow/30 px-4 py-2 rounded-full text-grape-purple font-medium">
                    📅 ${artwork.date}
                </span>
            </div>
            <div class="flex flex-wrap gap-2 mb-6">
                ${tagsHtml}
            </div>
            <div class="prose prose-lg max-w-none">
                <p class="text-gray-600 leading-relaxed">${artwork.description}</p>
            </div>
        </div>
    `;
    
    document.title = `${artwork.title} - 童画世界`;
}

function renderRelatedArtworks(currentArtwork) {
    const container = document.getElementById('relatedArtworks');
    if (!container) return;
    
    const allArtworks = Storage.getArtworks();
    const related = allArtworks
        .filter(a => a.id !== currentArtwork.id && a.tags.some(t => currentArtwork.tags.includes(t)))
        .slice(0, 4);
    
    if (related.length === 0) {
        const random = allArtworks.filter(a => a.id !== currentArtwork.id).slice(0, 4);
        random.forEach(artwork => {
            container.appendChild(createRelatedCard(artwork));
        });
    } else {
        related.forEach(artwork => {
            container.appendChild(createRelatedCard(artwork));
        });
    }
}

function createRelatedCard(artwork) {
    const card = document.createElement('a');
    card.href = `detail.html?id=${artwork.id}`;
    card.className = 'block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow';
    
    card.innerHTML = `
        <div class="aspect-square overflow-hidden">
            <img src="${artwork.image}" alt="${artwork.title}" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                onerror="this.src='https://picsum.photos/seed/error/300/300'">
        </div>
        <div class="p-3">
            <h4 class="font-bold text-grape-purple text-sm truncate">${artwork.title}</h4>
        </div>
    `;
    
    return card;
}

let bookSearchQuery = '';
let bookSelectedTags = [];
let bookCurrentPage = 1;
const bookItemsPerPage = 12;

let artworkSearchQuery = '';
let artworkSelectedTags = [];
let artworkCurrentPage = 1;
const artworkItemsPerPage = 12;

function initArtworksPage() {
    renderArtworkTagFilters();
    renderArtworks();
    setupArtworkPageSearch();
}

function renderArtworkTagFilters() {
    const container = document.getElementById('artworkTagFilters');
    if (!container) return;
    
    const tags = getTags();
    container.innerHTML = '';
    
    tags.forEach(tag => {
        const tagEl = document.createElement('button');
        tagEl.className = `tag-pill px-4 py-2 ${tag.color} text-white rounded-full text-sm font-medium transition-all hover:scale-105`;
        tagEl.textContent = tag.name;
        tagEl.dataset.tagId = tag.id;
        
        if (artworkSelectedTags.includes(tag.id)) {
            tagEl.classList.add('active', 'ring-2', 'ring-offset-2', 'ring-gray-400');
        }
        
        tagEl.addEventListener('click', function() {
            toggleArtworkTagFilter(this.dataset.tagId);
        });
        container.appendChild(tagEl);
    });
}

function toggleArtworkTagFilter(tagId) {
    const index = artworkSelectedTags.indexOf(tagId);
    if (index > -1) {
        artworkSelectedTags.splice(index, 1);
    } else {
        artworkSelectedTags.push(tagId);
    }
    
    updateArtworkTagFilterUI();
    artworkCurrentPage = 1; // 重置分页
    renderArtworks();
}

function updateArtworkTagFilterUI() {
    const tagButtons = document.querySelectorAll('#artworkTagFilters .tag-pill');
    tagButtons.forEach(btn => {
        const tagId = btn.dataset.tagId;
        if (artworkSelectedTags.includes(tagId)) {
            btn.classList.add('active', 'ring-2', 'ring-offset-2', 'ring-gray-400');
        } else {
            btn.classList.remove('active', 'ring-2', 'ring-offset-2', 'ring-gray-400');
        }
    });
}

function setupArtworkPageSearch() {
    const searchInput = document.getElementById('artworkSearchInput');
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            artworkSearchQuery = e.target.value.toLowerCase().trim();
            artworkCurrentPage = 1; // 重置分页
            renderArtworks();
        }, 300);
    });
}

function initPictureBooksPage() {
    renderBookTagFilters();
    renderBooks();
    setupBookPageSearch();
}

function renderBookTagFilters() {
    const container = document.getElementById('bookTagFilters');
    if (!container) return;
    
    const tags = getTags();
    container.innerHTML = '';
    
    tags.forEach(tag => {
        const tagEl = document.createElement('button');
        tagEl.className = `tag-pill px-4 py-2 ${tag.color} text-white rounded-full text-sm font-medium transition-all hover:scale-105`;
        tagEl.textContent = tag.name;
        tagEl.dataset.tagId = tag.id;
        
        tagEl.addEventListener('click', () => toggleBookTagFilter(tag.id));
        container.appendChild(tagEl);
    });
}

function toggleBookTagFilter(tagId) {
    const index = bookSelectedTags.indexOf(tagId);
    if (index > -1) {
        bookSelectedTags.splice(index, 1);
    } else {
        bookSelectedTags.push(tagId);
    }
    
    updateBookTagFilterUI();
    bookCurrentPage = 1; // 重置分页
    renderBooks();
}

function updateBookTagFilterUI() {
    const tagButtons = document.querySelectorAll('#bookTagFilters .tag-pill');
    tagButtons.forEach(btn => {
        const tagId = btn.dataset.tagId;
        if (bookSelectedTags.includes(tagId)) {
            btn.classList.add('active', 'ring-2', 'ring-offset-2', 'ring-gray-400');
        } else {
            btn.classList.remove('active', 'ring-2', 'ring-offset-2', 'ring-gray-400');
        }
    });
}

function setupBookPageSearch() {
    const searchInput = document.getElementById('bookSearchInput');
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            bookSearchQuery = e.target.value.toLowerCase().trim();
            bookCurrentPage = 1; // 重置分页
            renderBooks();
        }, 300);
    });
}

function filterBooks(books) {
    return books.filter(book => {
        const matchesSearch = !bookSearchQuery || 
            book.title.toLowerCase().includes(bookSearchQuery) ||
            book.description.toLowerCase().includes(bookSearchQuery);
        
        const matchesTags = bookSelectedTags.length === 0 ||
            (book.tags && bookSelectedTags.some(tag => book.tags.includes(tag)));
        
        return matchesSearch && matchesTags;
    });
}

function renderBooks() {
    const container = document.getElementById('booksGrid');
    const noResults = document.getElementById('bookNoResults') || document.getElementById('noResults');
    const pagination = document.getElementById('bookPagination');
    if (!container) return;
    
    const allBooks = Storage.getBooks();
    const books = filterBooks(allBooks);
    
    container.innerHTML = '';
    
    if (books.length === 0) {
        if (noResults) noResults.classList.remove('hidden');
        if (pagination) pagination.innerHTML = '';
        return;
    }
    
    if (noResults) noResults.classList.add('hidden');
    
    const totalPages = Math.ceil(books.length / bookItemsPerPage);
    const startIndex = (bookCurrentPage - 1) * bookItemsPerPage;
    const endIndex = bookCurrentPage * bookItemsPerPage;
    const booksToShow = books.slice(startIndex, endIndex);
    
    booksToShow.forEach((book, index) => {
        const card = createBookCard(book, startIndex + index);
        container.appendChild(card);
    });
    
    // 渲染分页
    if (pagination) {
        renderPagination(pagination, bookCurrentPage, totalPages, (page) => {
            bookCurrentPage = page;
            renderBooks();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function createBookCard(book, index) {
    const card = document.createElement('a');
    card.href = `book-reader.html?id=${book.id}`;
    card.className = 'block fade-in';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const tagsHtml = book.tags ? book.tags.map(tagId => {
        const color = getTagColor(tagId);
        const name = getTagName(tagId);
        return `<span class="px-2 py-1 ${color} text-white text-xs rounded-full">${name}</span>`;
    }).join('') : '';
    
    card.innerHTML = `
        <div class="book-cover bg-white rounded-2xl overflow-hidden shadow-xl">
            <div class="aspect-[3/4] overflow-hidden">
                <img src="${book.cover}" alt="${book.title}" 
                    class="w-full h-full object-cover"
                    onerror="this.src='https://picsum.photos/seed/bookerror/300/400'">
            </div>
            <div class="p-4">
                <h3 class="font-bold text-grape-purple text-lg mb-2">${book.title}</h3>
                <p class="text-gray-500 text-sm line-clamp-2 mb-2">${book.description}</p>
                <div class="flex flex-wrap gap-1 mb-3">
                    ${tagsHtml}
                </div>
                <div class="flex items-center gap-2 text-sky-blue">
                    <span>📖</span>
                    <span class="text-sm">${book.pages.length} 页</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function initBookReaderPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');
    
    if (!bookId) {
        window.location.href = 'picture-books.html';
        return;
    }
    
    const book = Storage.getBookById(bookId);
    
    if (!book) {
        window.location.href = 'picture-books.html';
        return;
    }
    
    renderBookReader(book);
}

let currentBook = null;
let currentBookPage = 0;

function renderBookReader(book) {
    currentBook = book;
    currentBookPage = 0;
    
    const titleEl = document.getElementById('bookTitle');
    if (titleEl) {
        titleEl.textContent = book.title;
    }
    
    document.title = `${book.title} - 童画世界`;
    
    renderCurrentPage();
    setupBookNavigation();
    
    const descEl = document.getElementById('bookDescription');
    if (descEl) {
        descEl.innerHTML = `
            <h3 class="font-bold text-grape-purple text-lg mb-2">📖 绘本简介</h3>
            <p class="text-gray-600">${book.description}</p>
        `;
    }
}

function renderCurrentPage() {
    if (!currentBook) return;
    
    const page = currentBook.pages[currentBookPage];
    
    const imageContainer = document.getElementById('pageImage');
    if (imageContainer) {
        imageContainer.innerHTML = `
            <img src="${page.image}" alt="Page ${currentBookPage + 1}" 
                class="w-full h-full object-contain page-flip"
                onerror="this.src='https://picsum.photos/seed/pageerror/800/600'">
        `;
    }
    
    const contentEl = document.getElementById('pageContent');
    if (contentEl) {
        contentEl.innerHTML = `
            <p class="text-lg md:text-xl text-gray-700 leading-relaxed">${page.text}</p>
        `;
    }
    
    const pageNumber = document.getElementById('pageNumber');
    if (pageNumber) {
        pageNumber.textContent = `第 ${currentBookPage + 1} 页 / 共 ${currentBook.pages.length} 页`;
    }
    
    const indicator = document.getElementById('pageIndicator');
    if (indicator) {
        indicator.innerHTML = currentBook.pages.map((_, i) => 
            `<span class="w-2 h-2 rounded-full ${i === currentBookPage ? 'bg-candy-pink' : 'bg-gray-300'}"></span>`
        ).join('');
    }
    
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.disabled = currentBookPage === 0;
    }
    if (nextBtn) {
        nextBtn.disabled = currentBookPage === currentBook.pages.length - 1;
    }
}

function setupBookNavigation() {
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentBookPage > 0) {
                currentBookPage--;
                renderCurrentPage();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentBookPage < currentBook.pages.length - 1) {
                currentBookPage++;
                renderCurrentPage();
            }
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && currentBookPage > 0) {
            currentBookPage--;
            renderCurrentPage();
        } else if (e.key === 'ArrowRight' && currentBookPage < currentBook.pages.length - 1) {
            currentBookPage++;
            renderCurrentPage();
        }
    });
}

function initAboutPage() {
    renderAuthorProfile();
}

function renderAuthorProfile() {
    const profile = getAuthorProfile();
    
    const nameEl = document.getElementById('authorName');
    if (nameEl) {
        nameEl.textContent = profile.name;
    }
    
    const titleEl = document.getElementById('authorTitle');
    if (titleEl) {
        titleEl.textContent = profile.title;
    }
    
    const bioEl = document.getElementById('authorBio');
    if (bioEl) {
        bioEl.innerHTML = profile.bio;
    }
    
    const avatarEl = document.getElementById('avatarContainer');
    if (avatarEl && profile.avatar) {
        avatarEl.innerHTML = `<img src="${profile.avatar}" alt="${profile.name}" class="w-full h-full object-cover">`;
    }
    
    const achievementsEl = document.getElementById('achievements');
    if (achievementsEl && profile.achievements) {
        achievementsEl.innerHTML = profile.achievements.map(a => `
            <div class="bg-gradient-to-r from-sunny-yellow/20 to-candy-pink/20 rounded-2xl p-4 flex items-center gap-4">
                <span class="text-4xl">${a.icon}</span>
                <div>
                    <p class="font-bold text-grape-purple">${a.title}</p>
                    <p class="text-sm text-gray-500">${a.subtitle}</p>
                </div>
            </div>
        `).join('');
    }
    
    const contactEl = document.getElementById('contactInfo');
    if (contactEl && profile.contact) {
        contactEl.innerHTML = `
            <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <span class="text-2xl">📧</span>
                <div>
                    <p class="text-sm text-gray-500">邮箱</p>
                    <p class="font-medium text-grape-purple">${profile.contact.email}</p>
                </div>
            </div>
        `;
    }
    
    const socialEl = document.getElementById('socialLinks');
    if (socialEl && profile.social) {
        socialEl.innerHTML = profile.social.map(s => `
            <a href="${s.url}" class="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
                <span>${s.icon}</span>
                <span>${s.name}</span>
            </a>
        `).join('');
    }
}

function initAdminPage() {
    setupArtworkForm();
    setupBookForm();
    renderSavedContent();
    setupImageUpload();
    setupClearData();
}

let selectedImageUrl = '';

function setupImageUpload() {
    const dropZone = document.getElementById('imageDropZone');
    const imageInput = document.getElementById('imageInput');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const removeImageBtn = document.getElementById('removeImage');
    
    if (dropZone && imageInput) {
        dropZone.addEventListener('click', () => imageInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleImageFile(file);
            }
        });
        
        imageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleImageFile(file);
            }
        });
    }
    
    if (removeImageBtn) {
        removeImageBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedImageUrl = '';
            if (uploadPlaceholder) uploadPlaceholder.classList.remove('hidden');
            if (imagePreview) imagePreview.classList.add('hidden');
            if (imageInput) imageInput.value = '';
        });
    }
    
    document.querySelectorAll('.sample-image').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            selectedImageUrl = btn.dataset.url;
            if (previewImg) previewImg.src = selectedImageUrl;
            if (uploadPlaceholder) uploadPlaceholder.classList.add('hidden');
            if (imagePreview) imagePreview.classList.remove('hidden');
        });
    });
    
    document.querySelectorAll('.book-cover-sample').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const coverInput = document.getElementById('bookCover');
            if (coverInput) {
                coverInput.value = btn.dataset.url;
            }
        });
    });
}

function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        selectedImageUrl = e.target.result;
        const previewImg = document.getElementById('previewImg');
        const uploadPlaceholder = document.getElementById('uploadPlaceholder');
        const imagePreview = document.getElementById('imagePreview');
        
        if (previewImg) previewImg.src = selectedImageUrl;
        if (uploadPlaceholder) uploadPlaceholder.classList.add('hidden');
        if (imagePreview) imagePreview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function setupArtworkForm() {
    const form = document.getElementById('artworkForm');
    const tagContainer = document.getElementById('tagCheckboxes');
    
    if (tagContainer) {
        const tags = getTags();
        tagContainer.innerHTML = tags.map(tag => `
            <label class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
                <input type="checkbox" name="tags" value="${tag.id}" class="accent-candy-pink">
                <span class="${tag.color} w-3 h-3 rounded-full"></span>
                <span>${tag.name}</span>
            </label>
        `).join('');
    }
    
    const addTagBtn = document.getElementById('addTagBtn');
    const newTagInput = document.getElementById('newTag');
    
    if (addTagBtn && newTagInput && tagContainer) {
        addTagBtn.addEventListener('click', () => {
            const tagName = newTagInput.value.trim();
            if (tagName) {
                const tagId = tagName.toLowerCase().replace(/\s+/g, '-');
                const colors = ['bg-candy-pink', 'bg-sunny-yellow', 'bg-sky-blue', 'bg-grape-purple', 'bg-ocean-blue', 'bg-coral-orange'];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                
                const label = document.createElement('label');
                label.className = 'flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors';
                label.innerHTML = `
                    <input type="checkbox" name="tags" value="${tagId}" checked class="accent-candy-pink">
                    <span class="${randomColor} w-3 h-3 rounded-full"></span>
                    <span>${tagName}</span>
                `;
                tagContainer.appendChild(label);
                newTagInput.value = '';
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('artworkTitle').value.trim();
            const description = document.getElementById('artworkDescription').value.trim();
            const checkedTags = Array.from(form.querySelectorAll('input[name="tags"]:checked')).map(cb => cb.value);
            
            if (!title) {
                showToast('请输入作品标题');
                return;
            }
            
            if (!selectedImageUrl) {
                showToast('请上传或选择一张图片');
                return;
            }
            
            const artwork = {
                title,
                description: description || '这是一幅美丽的画作。',
                image: selectedImageUrl,
                tags: checkedTags
            };
            
            Storage.saveArtwork(artwork);
            showToast('作品保存成功！✨');
            form.reset();
            selectedImageUrl = '';
            document.getElementById('uploadPlaceholder')?.classList.remove('hidden');
            document.getElementById('imagePreview')?.classList.add('hidden');
            renderSavedContent();
        });
    }
}

let bookPages = [];
let draggedPageItem = null;
let bookCoverUrl = '';

function setupBookForm() {
    const form = document.getElementById('bookForm');
    
    setupBookCoverUpload();
    setupBookPagesUpload();
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('bookTitle').value.trim();
            const description = document.getElementById('bookDescription').value.trim();
            
            if (!title) {
                showToast('请输入绘本标题');
                return;
            }
            
            if (!bookCoverUrl) {
                showToast('请上传绘本封面');
                return;
            }
            
            if (bookPages.length === 0) {
                showToast('请至少添加一页内容');
                return;
            }
            
            const pages = bookPages.map((page, index) => ({
                image: page.image,
                text: page.text || `第 ${index + 1} 页的内容`
            }));
            
            const book = {
                title,
                cover: bookCoverUrl,
                description: description || '这是一个有趣的故事。',
                pages
            };
            
            Storage.saveBook(book);
            showToast('绘本保存成功！📚');
            form.reset();
            bookCoverUrl = '';
            bookPages = [];
            updateBookCoverPreview();
            updateBookPagesPreview();
            renderSavedContent();
        });
    }
}

function setupBookCoverUpload() {
    const dropZone = document.getElementById('bookCoverDropZone');
    const fileInput = document.getElementById('bookCoverInput');
    const preview = document.getElementById('bookCoverPreview');
    const placeholder = document.getElementById('bookCoverPlaceholder');
    const previewImg = document.getElementById('bookCoverImg');
    const removeBtn = document.getElementById('removeBookCover');
    
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleBookCoverFile(file);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleBookCoverFile(file);
            }
            fileInput.value = '';
        });
    }
    
    document.querySelectorAll('.book-cover-sample').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            bookCoverUrl = btn.dataset.url;
            updateBookCoverPreview();
        });
    });
    
    if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            bookCoverUrl = '';
            updateBookCoverPreview();
        });
    }
}

function handleBookCoverFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        bookCoverUrl = e.target.result;
        updateBookCoverPreview();
    };
    reader.readAsDataURL(file);
}

function updateBookCoverPreview() {
    const preview = document.getElementById('bookCoverPreview');
    const placeholder = document.getElementById('bookCoverPlaceholder');
    const previewImg = document.getElementById('bookCoverImg');
    
    if (!preview || !placeholder || !previewImg) return;
    
    if (bookCoverUrl) {
        previewImg.src = bookCoverUrl;
        preview.classList.remove('hidden');
        placeholder.classList.add('hidden');
    } else {
        preview.classList.add('hidden');
        placeholder.classList.remove('hidden');
    }
}

function setupBookPagesUpload() {
    const dropZone = document.getElementById('bookPagesDropZone');
    const fileInput = document.getElementById('bookPagesInput');
    
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
            if (files.length > 0) {
                handleBookPageFiles(files);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            if (files.length > 0) {
                handleBookPageFiles(files);
            }
            fileInput.value = '';
        });
    }
    
    document.querySelectorAll('.book-page-sample').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            bookPages.push({ image: btn.dataset.url, text: '' });
            updateBookPagesPreview();
        });
    });
    
    const clearBtn = document.getElementById('clearBookPages');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            bookPages = [];
            updateBookPagesPreview();
        });
    }
}

function handleBookPageFiles(files) {
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            bookPages.push({ image: e.target.result, text: '' });
            updateBookPagesPreview();
        };
        reader.readAsDataURL(file);
    });
}

function updateBookPagesPreview() {
    const previewContainer = document.getElementById('bookPagesPreview');
    const listContainer = document.getElementById('bookPagesList');
    
    if (!previewContainer || !listContainer) return;
    
    if (bookPages.length === 0) {
        previewContainer.classList.add('hidden');
        return;
    }
    
    previewContainer.classList.remove('hidden');
    listContainer.innerHTML = '';
    
    bookPages.forEach((page, index) => {
        const item = document.createElement('div');
        item.className = 'bg-gray-50 rounded-2xl p-4 cursor-move border-2 border-transparent hover:border-sky-blue transition-colors';
        item.draggable = true;
        item.dataset.index = index;
        
        item.innerHTML = `
            <div class="flex gap-4">
                <div class="relative flex-shrink-0">
                    <div class="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-100">
                        <img src="${page.image}" alt="Page ${index + 1}" class="w-full h-full object-cover">
                    </div>
                    <div class="absolute -top-2 -left-2 w-6 h-6 bg-sky-blue text-white rounded-full flex items-center justify-center text-xs font-bold shadow">
                        ${index + 1}
                    </div>
                    <button type="button" class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shadow hover:bg-red-600 transition-colors" onclick="removeBookPage(${index})">
                        ✕
                    </button>
                </div>
                <div class="flex-1">
                    <label class="block text-sm font-medium text-gray-600 mb-1">页面文字</label>
                    <textarea 
                        class="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-blue outline-none transition-all resize-none text-sm" 
                        rows="3" 
                        placeholder="输入这一页的文字内容..."
                        onchange="updateBookPageText(${index}, this.value)"
                    >${page.text || ''}</textarea>
                </div>
            </div>
        `;
        
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
        
        listContainer.appendChild(item);
    });
}

function updateBookPageText(index, text) {
    if (bookPages[index]) {
        bookPages[index].text = text;
    }
}

function handleDragStart(e) {
    draggedPageItem = this;
    this.style.opacity = '0.5';
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd() {
    this.style.opacity = '1';
    draggedPageItem = null;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    
    if (draggedPageItem !== this) {
        const fromIndex = parseInt(draggedPageItem.dataset.index);
        const toIndex = parseInt(this.dataset.index);
        
        const [movedItem] = bookPages.splice(fromIndex, 1);
        bookPages.splice(toIndex, 0, movedItem);
        
        updateBookPagesPreview();
    }
}

function removeBookPage(index) {
    bookPages.splice(index, 1);
    updateBookPagesPreview();
}

function renderSavedContent() {
    const artworksContainer = document.getElementById('savedArtworks');
    const booksContainer = document.getElementById('savedBooks');
    
    if (artworksContainer) {
        const artworks = Storage.getArtworks();
        if (artworks.length === 0) {
            artworksContainer.innerHTML = '<p class="text-gray-500 text-center py-4">暂无作品</p>';
        } else {
            artworksContainer.innerHTML = artworks.map(a => `
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                        <img src="${a.image}" alt="${a.title}" class="w-12 h-12 object-cover rounded-lg">
                        <div>
                            <p class="font-medium text-grape-purple">${a.title}</p>
                            <p class="text-xs text-gray-500">${a.date}</p>
                        </div>
                    </div>
                    <button onclick="deleteArtwork(${a.id})" class="text-red-500 hover:text-red-700 px-2">🗑️</button>
                </div>
            `).join('');
        }
    }
    
    if (booksContainer) {
        const books = Storage.getBooks();
        if (books.length === 0) {
            booksContainer.innerHTML = '<p class="text-gray-500 text-center py-4">暂无绘本</p>';
        } else {
            booksContainer.innerHTML = books.map(b => `
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div class="flex items-center gap-3">
                        <img src="${b.cover}" alt="${b.title}" class="w-12 h-16 object-cover rounded-lg">
                        <div>
                            <p class="font-medium text-grape-purple">${b.title}</p>
                            <p class="text-xs text-gray-500">${b.pages.length} 页</p>
                        </div>
                    </div>
                    <button onclick="deleteBook(${b.id})" class="text-red-500 hover:text-red-700 px-2">🗑️</button>
                </div>
            `).join('');
        }
    }
}

function deleteArtwork(id) {
    if (confirm('确定要删除这个作品吗？')) {
        Storage.deleteArtwork(id);
        renderSavedContent();
        showToast('作品已删除');
    }
}

function deleteBook(id) {
    if (confirm('确定要删除这个绘本吗？')) {
        Storage.deleteBook(id);
        renderSavedContent();
        showToast('绘本已删除');
    }
}

function setupClearData() {
    const clearBtn = document.getElementById('clearAllData');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('确定要清除所有数据吗？此操作不可恢复！')) {
                Storage.clearAll();
                renderSavedContent();
                showToast('所有数据已清除');
            }
        });
    }
}

function initAdminDashboard() {
    renderDashboardStats();
    setupClearData();
}

function renderDashboardStats() {
    const artworkCountEl = document.getElementById('artworkCount');
    const bookCountEl = document.getElementById('bookCount');
    
    if (artworkCountEl) {
        artworkCountEl.textContent = Storage.getArtworks().length;
    }
    
    if (bookCountEl) {
        bookCountEl.textContent = Storage.getBooks().length;
    }
}

let editArtworkImageUrl = '';
let addArtworkImageUrl = '';

function initArtworksAdmin() {
    renderArtworksList();
    setupArtworkSearch();
    setupEditArtworkModal();
    setupAddArtworkModal();
}

function renderArtworksList(searchQuery = '') {
    const container = document.getElementById('artworksList');
    if (!container) return;
    
    let artworks = Storage.getArtworks();
    
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        artworks = artworks.filter(a => 
            a.title.toLowerCase().includes(query) || 
            a.description.toLowerCase().includes(query)
        );
    }
    
    if (artworks.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-12">暂无作品</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="grid gap-6">
            ${artworks.map(a => `
                <div class="bg-gray-50 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start">
                    <img src="${a.image}" alt="${a.title}" class="w-32 h-32 object-cover rounded-xl shadow flex-shrink-0">
                    <div class="flex-1">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${a.title}</h3>
                        <p class="text-gray-600 text-sm mb-3">${a.description || '暂无描述'}</p>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${a.tags.map(tag => {
                                const color = getTagColor(tag);
                                return `<span class="px-3 py-1 ${color.replace('bg-', 'bg-')}/20 ${color.replace('bg-', 'text-')} rounded-full text-sm">${getTagName(tag)}</span>`;
                            }).join('')}
                        </div>
                        <p class="text-gray-400 text-xs">${a.date}</p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="openEditArtworkModal(${a.id})" class="px-4 py-2 bg-sky-blue text-white rounded-full hover:bg-sky-blue/80 transition-colors">
                            ✏️ 编辑
                        </button>
                        <button onclick="deleteArtworkAdmin(${a.id})" class="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">
                            🗑️ 删除
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function setupArtworkSearch() {
    const searchInput = document.getElementById('artworkSearch');
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            renderArtworksList(e.target.value);
        }, 300);
    });
}

function setupEditArtworkModal() {
    const modal = document.getElementById('editModal');
    const form = document.getElementById('editArtworkForm');
    const cancelBtn = document.getElementById('cancelEdit');
    const dropZone = document.getElementById('editImageDropZone');
    const fileInput = document.getElementById('editImageInput');
    const removeBtn = document.getElementById('editRemoveImage');
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeEditArtworkModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeEditArtworkModal();
            }
        });
    }
    
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleEditArtworkImage(file);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleEditArtworkImage(file);
            }
        });
    }
    
    if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            editArtworkImageUrl = '';
            document.getElementById('editImagePreview')?.classList.add('hidden');
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = parseInt(document.getElementById('editArtworkId').value);
            const title = document.getElementById('editArtworkTitle').value.trim();
            const description = document.getElementById('editArtworkDescription').value.trim();
            const checkedTags = Array.from(form.querySelectorAll('input[name="editTags"]:checked')).map(cb => cb.value);
            
            if (!title) {
                showToast('请输入作品标题');
                return;
            }
            
            const updates = {
                title,
                description: description || '这是一幅美丽的画作。',
                tags: checkedTags
            };
            
            if (editArtworkImageUrl) {
                updates.image = editArtworkImageUrl;
            }
            
            Storage.updateArtwork(id, updates);
            showToast('作品更新成功！✨');
            closeEditArtworkModal();
            renderArtworksList();
        });
    }
}

function handleEditArtworkImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        editArtworkImageUrl = e.target.result;
        const previewImg = document.getElementById('editPreviewImg');
        const preview = document.getElementById('editImagePreview');
        
        if (previewImg) previewImg.src = editArtworkImageUrl;
        if (preview) preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function openEditArtworkModal(id) {
    const artwork = Storage.getArtworkById(id);
    if (!artwork) return;
    
    const modal = document.getElementById('editModal');
    if (!modal) return;
    
    document.getElementById('editArtworkId').value = artwork.id;
    document.getElementById('editArtworkTitle').value = artwork.title;
    document.getElementById('editArtworkDescription').value = artwork.description;
    
    editArtworkImageUrl = '';
    const previewImg = document.getElementById('editPreviewImg');
    const preview = document.getElementById('editImagePreview');
    if (previewImg) previewImg.src = artwork.image;
    if (preview) preview.classList.remove('hidden');
    
    const tagContainer = document.getElementById('editTagCheckboxes');
    if (tagContainer) {
        const tags = getTags();
        tagContainer.innerHTML = tags.map(tag => `
            <label class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
                <input type="checkbox" name="editTags" value="${tag.id}" ${artwork.tags.includes(tag.id) ? 'checked' : ''} class="accent-candy-pink">
                <span class="${getTagColor(tag.id)} w-3 h-3 rounded-full"></span>
                <span>${tag.name}</span>
            </label>
        `).join('');
    }
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeEditArtworkModal() {
    const modal = document.getElementById('editModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    editArtworkImageUrl = '';
}

function setupAddArtworkModal() {
    const addBtn = document.getElementById('addNewArtworkBtn');
    const modal = document.getElementById('addArtworkModal');
    const form = document.getElementById('addArtworkForm');
    const cancelBtn = document.getElementById('cancelAddArtwork');
    const dropZone = document.getElementById('addImageDropZone');
    const fileInput = document.getElementById('addImageInput');
    const removeBtn = document.getElementById('addRemoveImage');
    
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openAddArtworkModal();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeAddArtworkModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeAddArtworkModal();
            }
        });
    }
    
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('border-candy-pink', 'bg-candy-pink/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleAddArtworkImage(file);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleAddArtworkImage(file);
            }
        });
    }
    
    if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addArtworkImageUrl = '';
            document.getElementById('addImagePreview')?.classList.add('hidden');
            document.getElementById('addImagePlaceholder')?.classList.remove('hidden');
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('addArtworkTitle').value.trim();
            const description = document.getElementById('addArtworkDescription').value.trim();
            const checkedTags = Array.from(form.querySelectorAll('input[name="addTags"]:checked')).map(cb => cb.value);
            
            if (!title) {
                showToast('请输入作品标题');
                return;
            }
            
            if (!addArtworkImageUrl) {
                showToast('请上传作品图片');
                return;
            }
            
            const artwork = {
                title,
                description: description || '这是一幅美丽的画作。',
                image: addArtworkImageUrl,
                tags: checkedTags
            };
            
            Storage.saveArtwork(artwork);
            showToast('作品添加成功！✨');
            closeAddArtworkModal();
            renderArtworksList();
        });
    }
}

function handleAddArtworkImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        addArtworkImageUrl = e.target.result;
        const previewImg = document.getElementById('addPreviewImg');
        const preview = document.getElementById('addImagePreview');
        const placeholder = document.getElementById('addImagePlaceholder');
        
        if (previewImg) previewImg.src = addArtworkImageUrl;
        if (preview) preview.classList.remove('hidden');
        if (placeholder) placeholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function openAddArtworkModal() {
    const modal = document.getElementById('addArtworkModal');
    if (!modal) return;
    
    addArtworkImageUrl = '';
    document.getElementById('addArtworkTitle').value = '';
    document.getElementById('addArtworkDescription').value = '';
    document.getElementById('addImagePreview')?.classList.add('hidden');
    document.getElementById('addImagePlaceholder')?.classList.remove('hidden');
    
    const tagContainer = document.getElementById('addTagCheckboxes');
    if (tagContainer) {
        const tags = getTags();
        tagContainer.innerHTML = tags.map(tag => `
            <label class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
                <input type="checkbox" name="addTags" value="${tag.id}" class="accent-candy-pink">
                <span class="${getTagColor(tag.id)} w-3 h-3 rounded-full"></span>
                <span>${tag.name}</span>
            </label>
        `).join('');
    }
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAddArtworkModal() {
    const modal = document.getElementById('addArtworkModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    addArtworkImageUrl = '';
}

function deleteArtworkAdmin(id) {
    if (confirm('确定要删除这个作品吗？')) {
        Storage.deleteArtwork(id);
        renderArtworksList();
        showToast('作品已删除');
    }
}

let editBookCoverUrl = '';
let editBookPages = [];
let editDraggedPageItem = null;
let addBookCoverUrl = '';
let addBookPages = [];
let addDraggedPageItem = null;

function initBooksAdmin() {
    renderBooksList();
    setupBookSearch();
    setupEditBookModal();
    setupAddBookModal();
}

function renderBooksList(searchQuery = '') {
    const container = document.getElementById('booksList');
    if (!container) return;
    
    let books = Storage.getBooks();
    
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        books = books.filter(b => 
            b.title.toLowerCase().includes(query) || 
            b.description.toLowerCase().includes(query)
        );
    }
    
    if (books.length === 0) {
        container.innerHTML = '<p class="text-gray-500 text-center py-12">暂无绘本</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="grid gap-6">
            ${books.map(b => `
                <div class="bg-gray-50 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start">
                    <img src="${b.cover}" alt="${b.title}" class="w-24 h-32 object-cover rounded-xl shadow flex-shrink-0">
                    <div class="flex-1">
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${b.title}</h3>
                        <p class="text-gray-600 text-sm mb-3">${b.description || '暂无简介'}</p>
                        <div class="flex flex-wrap gap-2 mb-3">
                            ${b.tags ? b.tags.map(tag => {
                                const color = getTagColor(tag);
                                return `<span class="px-3 py-1 ${color.replace('bg-', 'bg-')}/20 ${color.replace('bg-', 'text-')} rounded-full text-sm">${getTagName(tag)}</span>`;
                            }).join('') : ''}
                        </div>
                        <p class="text-sky-blue font-medium">📖 ${b.pages.length} 页</p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="openEditBookModal(${b.id})" class="px-4 py-2 bg-sky-blue text-white rounded-full hover:bg-sky-blue/80 transition-colors">
                            ✏️ 编辑
                        </button>
                        <button onclick="deleteBookAdmin(${b.id})" class="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors">
                            🗑️ 删除
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function setupBookSearch() {
    const searchInput = document.getElementById('bookSearch');
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            renderBooksList(e.target.value);
        }, 300);
    });
}

function setupEditBookModal() {
    const modal = document.getElementById('editBookModal');
    const form = document.getElementById('editBookForm');
    const cancelBtn = document.getElementById('cancelEditBook');
    const coverDropZone = document.getElementById('editBookCoverDropZone');
    const coverFileInput = document.getElementById('editBookCoverInput');
    const coverRemoveBtn = document.getElementById('editRemoveBookCover');
    const addPageDropZone = document.getElementById('editAddPageDropZone');
    const addPageInput = document.getElementById('editAddPageInput');
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeEditBookModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeEditBookModal();
            }
        });
    }
    
    if (coverDropZone && coverFileInput) {
        coverDropZone.addEventListener('click', () => coverFileInput.click());
        
        coverDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            coverDropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        coverDropZone.addEventListener('dragleave', () => {
            coverDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        coverDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            coverDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleEditBookCover(file);
            }
        });
        
        coverFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleEditBookCover(file);
            }
        });
    }
    
    if (coverRemoveBtn) {
        coverRemoveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            editBookCoverUrl = '';
            document.getElementById('editBookCoverPreview')?.classList.add('hidden');
        });
    }
    
    if (addPageDropZone && addPageInput) {
        addPageDropZone.addEventListener('click', () => addPageInput.click());
        
        addPageDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            addPageDropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        addPageDropZone.addEventListener('dragleave', () => {
            addPageDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        addPageDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            addPageDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
            if (files.length > 0) {
                handleEditAddPages(files);
            }
        });
        
        addPageInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            if (files.length > 0) {
                handleEditAddPages(files);
            }
            addPageInput.value = '';
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = parseInt(document.getElementById('editBookId').value);
            const title = document.getElementById('editBookTitle').value.trim();
            const description = document.getElementById('editBookDescription').value.trim();
            const checkedTags = Array.from(form.querySelectorAll('input[name="editBookTags"]:checked')).map(cb => cb.value);
            
            if (!title) {
                showToast('请输入绘本标题');
                return;
            }
            
            const updates = {
                title,
                description: description || '这是一个有趣的故事。',
                pages: editBookPages,
                tags: checkedTags
            };
            
            if (editBookCoverUrl) {
                updates.cover = editBookCoverUrl;
            }
            
            Storage.updateBook(id, updates);
            showToast('绘本更新成功！📚');
            closeEditBookModal();
            renderBooksList();
        });
    }
}

function handleEditAddPages(files) {
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            editBookPages.push({ image: e.target.result, text: '' });
            updateEditBookPagesPreview();
        };
        reader.readAsDataURL(file);
    });
}

function handleEditBookCover(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        editBookCoverUrl = e.target.result;
        const previewImg = document.getElementById('editBookCoverImg');
        const preview = document.getElementById('editBookCoverPreview');
        
        if (previewImg) previewImg.src = editBookCoverUrl;
        if (preview) preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function openEditBookModal(id) {
    const book = Storage.getBookById(id);
    if (!book) return;
    
    const modal = document.getElementById('editBookModal');
    if (!modal) return;
    
    document.getElementById('editBookId').value = book.id;
    document.getElementById('editBookTitle').value = book.title;
    document.getElementById('editBookDescription').value = book.description;
    
    editBookCoverUrl = '';
    editBookPages = JSON.parse(JSON.stringify(book.pages));
    
    const coverPreviewImg = document.getElementById('editBookCoverImg');
    const coverPreview = document.getElementById('editBookCoverPreview');
    if (coverPreviewImg) coverPreviewImg.src = book.cover;
    if (coverPreview) coverPreview.classList.remove('hidden');
    
    const tagContainer = document.getElementById('editBookTagCheckboxes');
    if (tagContainer) {
        const tags = getTags();
        tagContainer.innerHTML = tags.map(tag => `
            <label class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
                <input type="checkbox" name="editBookTags" value="${tag.id}" ${book.tags && book.tags.includes(tag.id) ? 'checked' : ''} class="accent-sky-blue">
                <span class="${getTagColor(tag.id)} w-3 h-3 rounded-full"></span>
                <span>${tag.name}</span>
            </label>
        `).join('');
    }
    
    updateEditBookPagesPreview();
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeEditBookModal() {
    const modal = document.getElementById('editBookModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    editBookCoverUrl = '';
    editBookPages = [];
}

function updateEditBookPagesPreview() {
    const listContainer = document.getElementById('editBookPagesList');
    if (!listContainer) return;
    
    if (editBookPages.length === 0) {
        listContainer.innerHTML = '<p class="text-gray-500 text-center py-4">暂无页面</p>';
        return;
    }
    
    listContainer.innerHTML = '';
    
    editBookPages.forEach((page, index) => {
        const item = document.createElement('div');
        item.className = 'bg-gray-50 rounded-2xl p-4 cursor-move border-2 border-transparent hover:border-sky-blue transition-colors';
        item.draggable = true;
        item.dataset.index = index;
        
        item.innerHTML = `
            <div class="flex gap-4">
                <div class="relative flex-shrink-0">
                    <div class="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-100">
                        <img src="${page.image}" alt="Page ${index + 1}" class="w-full h-full object-cover">
                    </div>
                    <div class="absolute -top-2 -left-2 w-6 h-6 bg-sky-blue text-white rounded-full flex items-center justify-center text-xs font-bold shadow">
                        ${index + 1}
                    </div>
                    <button type="button" class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shadow hover:bg-red-600 transition-colors" onclick="removeEditBookPage(${index})">
                        ✕
                    </button>
                </div>
                <div class="flex-1">
                    <label class="block text-sm font-medium text-gray-600 mb-1">页面文字</label>
                    <textarea 
                        class="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-blue outline-none transition-all resize-none text-sm" 
                        rows="3" 
                        placeholder="输入这一页的文字内容..."
                        onchange="updateEditBookPageText(${index}, this.value)"
                    >${page.text || ''}</textarea>
                </div>
            </div>
        `;
        
        item.addEventListener('dragstart', editHandleDragStart);
        item.addEventListener('dragend', editHandleDragEnd);
        item.addEventListener('dragover', editHandleDragOver);
        item.addEventListener('drop', editHandleDrop);
        
        listContainer.appendChild(item);
    });
}

function updateEditBookPageText(index, text) {
    if (editBookPages[index]) {
        editBookPages[index].text = text;
    }
}

function removeEditBookPage(index) {
    editBookPages.splice(index, 1);
    updateEditBookPagesPreview();
}

function editHandleDragStart(e) {
    editDraggedPageItem = this;
    this.style.opacity = '0.5';
    e.dataTransfer.effectAllowed = 'move';
}

function editHandleDragEnd() {
    this.style.opacity = '1';
    editDraggedPageItem = null;
}

function editHandleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function editHandleDrop(e) {
    e.preventDefault();
    
    if (editDraggedPageItem !== this) {
        const fromIndex = parseInt(editDraggedPageItem.dataset.index);
        const toIndex = parseInt(this.dataset.index);
        
        const [movedItem] = editBookPages.splice(fromIndex, 1);
        editBookPages.splice(toIndex, 0, movedItem);
        
        updateEditBookPagesPreview();
    }
}

function deleteBookAdmin(id) {
    if (confirm('确定要删除这个绘本吗？')) {
        Storage.deleteBook(id);
        renderBooksList();
        showToast('绘本已删除');
    }
}

function setupAddBookModal() {
    const addBtn = document.getElementById('addNewBookBtn');
    const modal = document.getElementById('addBookModal');
    const form = document.getElementById('addBookForm');
    const cancelBtn = document.getElementById('cancelAddBook');
    const coverDropZone = document.getElementById('addBookCoverDropZone');
    const coverFileInput = document.getElementById('addBookCoverInput');
    const coverRemoveBtn = document.getElementById('addRemoveBookCover');
    const pagesDropZone = document.getElementById('addBookPagesDropZone');
    const pagesFileInput = document.getElementById('addBookPagesInput');
    
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openAddBookModal();
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            closeAddBookModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeAddBookModal();
            }
        });
    }
    
    if (coverDropZone && coverFileInput) {
        coverDropZone.addEventListener('click', () => coverFileInput.click());
        
        coverDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            coverDropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        coverDropZone.addEventListener('dragleave', () => {
            coverDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        coverDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            coverDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                handleAddBookCover(file);
            }
        });
        
        coverFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleAddBookCover(file);
            }
        });
    }
    
    if (coverRemoveBtn) {
        coverRemoveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addBookCoverUrl = '';
            document.getElementById('addBookCoverPreview')?.classList.add('hidden');
            document.getElementById('addBookCoverPlaceholder')?.classList.remove('hidden');
        });
    }
    
    if (pagesDropZone && pagesFileInput) {
        pagesDropZone.addEventListener('click', () => pagesFileInput.click());
        
        pagesDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            pagesDropZone.classList.add('border-sky-blue', 'bg-sky-blue/10');
        });
        
        pagesDropZone.addEventListener('dragleave', () => {
            pagesDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
        });
        
        pagesDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            pagesDropZone.classList.remove('border-sky-blue', 'bg-sky-blue/10');
            
            const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
            if (files.length > 0) {
                handleAddBookPages(files);
            }
        });
        
        pagesFileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            if (files.length > 0) {
                handleAddBookPages(files);
            }
            pagesFileInput.value = '';
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const title = document.getElementById('addBookTitle').value.trim();
            const description = document.getElementById('addBookDescription').value.trim();
            const checkedTags = Array.from(form.querySelectorAll('input[name="addBookTags"]:checked')).map(cb => cb.value);
            
            if (!title) {
                showToast('请输入绘本标题');
                return;
            }
            
            if (!addBookCoverUrl) {
                showToast('请上传绘本封面');
                return;
            }
            
            if (addBookPages.length === 0) {
                showToast('请至少添加一页内容');
                return;
            }
            
            const book = {
                title,
                cover: addBookCoverUrl,
                description: description || '这是一个有趣的故事。',
                pages: addBookPages,
                tags: checkedTags
            };
            
            Storage.saveBook(book);
            showToast('绘本添加成功！📚');
            closeAddBookModal();
            renderBooksList();
        });
    }
}

function handleAddBookCover(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        addBookCoverUrl = e.target.result;
        const previewImg = document.getElementById('addBookCoverImg');
        const preview = document.getElementById('addBookCoverPreview');
        const placeholder = document.getElementById('addBookCoverPlaceholder');
        
        if (previewImg) previewImg.src = addBookCoverUrl;
        if (preview) preview.classList.remove('hidden');
        if (placeholder) placeholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
}

function handleAddBookPages(files) {
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            addBookPages.push({ image: e.target.result, text: '' });
            updateAddBookPagesPreview();
        };
        reader.readAsDataURL(file);
    });
}

function updateAddBookPagesPreview() {
    const previewContainer = document.getElementById('addBookPagesPreview');
    const listContainer = document.getElementById('addBookPagesList');
    
    if (!previewContainer || !listContainer) return;
    
    if (addBookPages.length === 0) {
        previewContainer.classList.add('hidden');
        return;
    }
    
    previewContainer.classList.remove('hidden');
    listContainer.innerHTML = '';
    
    addBookPages.forEach((page, index) => {
        const item = document.createElement('div');
        item.className = 'bg-gray-50 rounded-2xl p-4 cursor-move border-2 border-transparent hover:border-sky-blue transition-colors';
        item.draggable = true;
        item.dataset.index = index;
        
        item.innerHTML = `
            <div class="flex gap-4">
                <div class="relative flex-shrink-0">
                    <div class="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-100">
                        <img src="${page.image}" alt="Page ${index + 1}" class="w-full h-full object-cover">
                    </div>
                    <div class="absolute -top-2 -left-2 w-6 h-6 bg-sky-blue text-white rounded-full flex items-center justify-center text-xs font-bold shadow">
                        ${index + 1}
                    </div>
                    <button type="button" class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shadow hover:bg-red-600 transition-colors" onclick="removeAddBookPage(${index})">
                        ✕
                    </button>
                </div>
                <div class="flex-1">
                    <label class="block text-sm font-medium text-gray-600 mb-1">页面文字</label>
                    <textarea 
                        class="w-full px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-blue outline-none transition-all resize-none text-sm" 
                        rows="3" 
                        placeholder="输入这一页的文字内容..."
                        onchange="updateAddBookPageText(${index}, this.value)"
                    >${page.text || ''}</textarea>
                </div>
            </div>
        `;
        
        item.addEventListener('dragstart', addHandleDragStart);
        item.addEventListener('dragend', addHandleDragEnd);
        item.addEventListener('dragover', addHandleDragOver);
        item.addEventListener('drop', addHandleDrop);
        
        listContainer.appendChild(item);
    });
}

function updateAddBookPageText(index, text) {
    if (addBookPages[index]) {
        addBookPages[index].text = text;
    }
}

function removeAddBookPage(index) {
    addBookPages.splice(index, 1);
    updateAddBookPagesPreview();
}

function addHandleDragStart(e) {
    addDraggedPageItem = this;
    this.style.opacity = '0.5';
    e.dataTransfer.effectAllowed = 'move';
}

function addHandleDragEnd() {
    this.style.opacity = '1';
    addDraggedPageItem = null;
}

function addHandleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function addHandleDrop(e) {
    e.preventDefault();
    
    if (addDraggedPageItem !== this) {
        const fromIndex = parseInt(addDraggedPageItem.dataset.index);
        const toIndex = parseInt(this.dataset.index);
        
        const [movedItem] = addBookPages.splice(fromIndex, 1);
        addBookPages.splice(toIndex, 0, movedItem);
        
        updateAddBookPagesPreview();
    }
}

function openAddBookModal() {
    const modal = document.getElementById('addBookModal');
    if (!modal) return;
    
    addBookCoverUrl = '';
    addBookPages = [];
    
    document.getElementById('addBookTitle').value = '';
    document.getElementById('addBookDescription').value = '';
    document.getElementById('addBookCoverPreview')?.classList.add('hidden');
    document.getElementById('addBookCoverPlaceholder')?.classList.remove('hidden');
    document.getElementById('addBookPagesPreview')?.classList.add('hidden');
    
    const tagContainer = document.getElementById('addBookTagCheckboxes');
    if (tagContainer) {
        const tags = getTags();
        tagContainer.innerHTML = tags.map(tag => `
            <label class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
                <input type="checkbox" name="addBookTags" value="${tag.id}" class="accent-sky-blue">
                <span class="${getTagColor(tag.id)} w-3 h-3 rounded-full"></span>
                <span>${tag.name}</span>
            </label>
        `).join('');
    }
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeAddBookModal() {
    const modal = document.getElementById('addBookModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    addBookCoverUrl = '';
    addBookPages = [];
}
