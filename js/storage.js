const Storage = {
    ARTWORKS_KEY: 'kidsGalleryArtworks',
    BOOKS_KEY: 'kidsGalleryBooks',
    
    saveArtwork(artwork) {
        const artworks = this.getArtworks();
        artwork.id = Date.now();
        artwork.date = new Date().toISOString().split('T')[0];
        artworks.unshift(artwork);
        localStorage.setItem(this.ARTWORKS_KEY, JSON.stringify(artworks));
        return artwork;
    },
    
    getArtworks() {
        const stored = localStorage.getItem(this.ARTWORKS_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
        return defaultArtworks;
    },
    
    deleteArtwork(id) {
        const artworks = this.getArtworks();
        const filtered = artworks.filter(a => a.id !== id);
        localStorage.setItem(this.ARTWORKS_KEY, JSON.stringify(filtered));
    },
    
    updateArtwork(id, updates) {
        const artworks = this.getArtworks();
        const index = artworks.findIndex(a => a.id === id);
        if (index !== -1) {
            artworks[index] = { ...artworks[index], ...updates };
            localStorage.setItem(this.ARTWORKS_KEY, JSON.stringify(artworks));
            return artworks[index];
        }
        return null;
    },
    
    saveBook(book) {
        const books = this.getBooks();
        book.id = Date.now();
        books.unshift(book);
        localStorage.setItem(this.BOOKS_KEY, JSON.stringify(books));
        return book;
    },
    
    getBooks() {
        const stored = localStorage.getItem(this.BOOKS_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
        return defaultBooks;
    },
    
    deleteBook(id) {
        const books = this.getBooks();
        const filtered = books.filter(b => b.id !== id);
        localStorage.setItem(this.BOOKS_KEY, JSON.stringify(filtered));
    },
    
    updateBook(id, updates) {
        const books = this.getBooks();
        const index = books.findIndex(b => b.id === id);
        if (index !== -1) {
            books[index] = { ...books[index], ...updates };
            localStorage.setItem(this.BOOKS_KEY, JSON.stringify(books));
            return books[index];
        }
        return null;
    },
    
    clearAll() {
        localStorage.removeItem(this.ARTWORKS_KEY);
        localStorage.removeItem(this.BOOKS_KEY);
    },
    
    getArtworkById(id) {
        const artworks = this.getArtworks();
        return artworks.find(a => a.id === parseInt(id));
    },
    
    getBookById(id) {
        const books = this.getBooks();
        return books.find(b => b.id === parseInt(id));
    }
};

function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('toast-show');
        
        setTimeout(() => {
            toast.classList.remove('toast-show');
        }, duration);
    }
}

function getTagColor(tagId) {
    const tagColors = {
        'landscape': 'bg-sky-blue',
        'animal': 'bg-coral-orange',
        'portrait': 'bg-candy-pink',
        'fantasy': 'bg-grape-purple',
        'nature': 'bg-sky-blue',
        'abstract': 'bg-ocean-blue',
        'still-life': 'bg-sunny-yellow',
        'story': 'bg-candy-pink'
    };
    return tagColors[tagId] || 'bg-gray-400';
}

function getTagName(tagId) {
    const tag = defaultTags.find(t => t.id === tagId);
    return tag ? tag.name : tagId;
}

function createTagElement(tagId, isClickable = false, isActive = false) {
    const color = getTagColor(tagId);
    const name = getTagName(tagId);
    
    const tag = document.createElement('span');
    tag.className = `tag-pill px-3 py-1 ${color} text-white text-sm rounded-full ${isActive ? 'active ring-2 ring-offset-2 ring-gray-400' : ''}`;
    tag.textContent = name;
    tag.dataset.tagId = tagId;
    
    if (isClickable) {
        tag.style.cursor = 'pointer';
    }
    
    return tag;
}
