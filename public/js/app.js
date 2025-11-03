// API Base URL
const API_URL = 'http://localhost:3000/api/books';

// State
let books = [];
let editingBookId = null;

// DOM Elements
const booksGrid = document.getElementById('booksGrid');
const searchInput = document.getElementById('searchInput');
const addBookBtn = document.getElementById('addBookBtn');
const bookModal = document.getElementById('bookModal');
const viewModal = document.getElementById('viewModal');
const deleteModal = document.getElementById('deleteModal');
const bookForm = document.getElementById('bookForm');
const closeModalBtns = document.querySelectorAll('.close-btn');
const cancelBtn = document.getElementById('cancelBtn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    addBookBtn.addEventListener('click', () => openModal());
    bookForm.addEventListener('submit', handleSubmit);
    cancelBtn.addEventListener('click', closeModal);
    searchInput.addEventListener('input', handleSearch);
    
    // Close modals
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal();
            closeViewModal();
            closeDeleteModal();
        });
    });

    // Close modal on outside click
    [bookModal, viewModal, deleteModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);
}

// Load Books from API
async function loadBooks() {
    try {
        showLoading();
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.success) {
            books = data.data;
            displayBooks(books);
            updateStats();
        }
    } catch (error) {
        console.error('Error loading books:', error);
        showToast('Failed to load books. Please check if server is running.', 'error');
        hideLoading();
    }
}

// Display Books
function displayBooks(booksToDisplay) {
    hideLoading();
    
    if (booksToDisplay.length === 0) {
        booksGrid.innerHTML = '';
        document.getElementById('noBooks').style.display = 'block';
        return;
    }

    document.getElementById('noBooks').style.display = 'none';
    
    booksGrid.innerHTML = booksToDisplay.map(book => `
        <div class="book-card" data-id="${book._id}">
            <div class="book-header">
                <h3 class="book-title">${escapeHtml(book.title)}</h3>
                <p class="book-author">
                    <i class="fas fa-user"></i>
                    ${escapeHtml(book.author)}
                </p>
            </div>
            
            <div class="book-info">
                <div class="info-item">
                    <span class="info-label">
                        <i class="fas fa-tag"></i> Genre
                    </span>
                    <span class="genre-badge">${escapeHtml(book.genre)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">
                        <i class="fas fa-barcode"></i> ISBN
                    </span>
                    <span class="info-value">${escapeHtml(book.isbn)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">
                        <i class="fas fa-calendar"></i> Published
                    </span>
                    <span class="info-value">${book.publishedYear}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">
                        <i class="fas fa-copy"></i> Available
                    </span>
                    <span class="availability ${getAvailabilityClass(book.availableCopies, book.copies)}">
                        ${book.availableCopies}/${book.copies}
                    </span>
                </div>
            </div>

            <div class="book-actions">
                <button class="icon-btn btn-view" onclick="viewBook('${book._id}')">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="icon-btn btn-edit" onclick="editBook('${book._id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="icon-btn btn-delete" onclick="confirmDelete('${book._id}', '${escapeHtml(book.title)}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Get Availability Class
function getAvailabilityClass(available, total) {
    const percentage = (available / total) * 100;
    if (percentage === 0) return 'unavailable';
    if (percentage < 50) return 'limited';
    return 'available';
}

// Update Statistics
function updateStats() {
    const totalBooks = books.length;
    const availableBooks = books.reduce((sum, book) => sum + book.availableCopies, 0);
    
    document.getElementById('totalBooks').textContent = totalBooks;
    document.getElementById('availableBooks').textContent = availableBooks;
}

// Search Books
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (query === '') {
        displayBooks(books);
        return;
    }

    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query) ||
        book.isbn.toLowerCase().includes(query)
    );

    displayBooks(filteredBooks);
}

// Open Modal for Adding/Editing
function openModal(book = null) {
    editingBookId = book ? book._id : null;
    const modalTitle = document.getElementById('modalTitle');
    
    if (book) {
        modalTitle.textContent = 'Edit Book';
        document.getElementById('bookId').value = book._id;
        document.getElementById('title').value = book.title;
        document.getElementById('author').value = book.author;
        document.getElementById('isbn').value = book.isbn;
        document.getElementById('genre').value = book.genre;
        document.getElementById('publishedYear').value = book.publishedYear;
        document.getElementById('copies').value = book.copies;
        document.getElementById('description').value = book.description || '';
    } else {
        modalTitle.textContent = 'Add New Book';
        bookForm.reset();
        document.getElementById('bookId').value = '';
    }
    
    bookModal.classList.add('active');
}

// Close Modal
function closeModal() {
    bookModal.classList.remove('active');
    bookForm.reset();
    editingBookId = null;
}

// Handle Form Submit
async function handleSubmit(e) {
    e.preventDefault();
    
    const formData = {
        title: document.getElementById('title').value.trim(),
        author: document.getElementById('author').value.trim(),
        isbn: document.getElementById('isbn').value.trim(),
        genre: document.getElementById('genre').value,
        publishedYear: parseInt(document.getElementById('publishedYear').value),
        copies: parseInt(document.getElementById('copies').value),
        description: document.getElementById('description').value.trim()
    };

    try {
        let response;
        if (editingBookId) {
            // Update existing book
            response = await fetch(`${API_URL}/${editingBookId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        } else {
            // Create new book
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        }

        const data = await response.json();

        if (data.success) {
            showToast(data.message, 'success');
            closeModal();
            loadBooks();
        } else {
            showToast(data.message || 'An error occurred', 'error');
        }
    } catch (error) {
        console.error('Error saving book:', error);
        showToast('Failed to save book. Please try again.', 'error');
    }
}

// View Book Details
async function viewBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (data.success) {
            const book = data.data;
            const bookDetails = document.getElementById('bookDetails');
            
            bookDetails.innerHTML = `
                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-heading"></i> Title
                    </div>
                    <div class="detail-value large">${escapeHtml(book.title)}</div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-user-edit"></i> Author
                    </div>
                    <div class="detail-value">${escapeHtml(book.author)}</div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-barcode"></i> ISBN
                    </div>
                    <div class="detail-value">${escapeHtml(book.isbn)}</div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-tag"></i> Genre
                    </div>
                    <div class="detail-value">
                        <span class="genre-badge">${escapeHtml(book.genre)}</span>
                    </div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-calendar"></i> Published Year
                    </div>
                    <div class="detail-value">${book.publishedYear}</div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-copy"></i> Total Copies
                    </div>
                    <div class="detail-value">${book.copies}</div>
                </div>

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-check-circle"></i> Available Copies
                    </div>
                    <div class="detail-value">
                        <span class="availability ${getAvailabilityClass(book.availableCopies, book.copies)}">
                            ${book.availableCopies}
                        </span>
                    </div>
                </div>

                ${book.description ? `
                    <div class="detail-group">
                        <div class="detail-label">
                            <i class="fas fa-align-left"></i> Description
                        </div>
                        <div class="detail-value">${escapeHtml(book.description)}</div>
                    </div>
                ` : ''}

                <div class="detail-group">
                    <div class="detail-label">
                        <i class="fas fa-clock"></i> Added On
                    </div>
                    <div class="detail-value">${new Date(book.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })}</div>
                </div>
            `;

            viewModal.classList.add('active');
        }
    } catch (error) {
        console.error('Error loading book details:', error);
        showToast('Failed to load book details', 'error');
    }
}

// Close View Modal
function closeViewModal() {
    viewModal.classList.remove('active');
}

// Edit Book
function editBook(id) {
    const book = books.find(b => b._id === id);
    if (book) {
        openModal(book);
    }
}

// Confirm Delete
function confirmDelete(id, title) {
    document.getElementById('deleteBookTitle').textContent = title;
    document.getElementById('confirmDeleteBtn').onclick = () => deleteBook(id);
    deleteModal.classList.add('active');
}

// Close Delete Modal
function closeDeleteModal() {
    deleteModal.classList.remove('active');
}

// Delete Book
async function deleteBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showToast(data.message, 'success');
            closeDeleteModal();
            loadBooks();
        } else {
            showToast(data.message || 'Failed to delete book', 'error');
        }
    } catch (error) {
        console.error('Error deleting book:', error);
        showToast('Failed to delete book. Please try again.', 'error');
    }
}

// Show Toast Notification
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    
    const icon = toast.querySelector('i');
    if (type === 'success') {
        icon.className = 'fas fa-check-circle';
    } else if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Show Loading
function showLoading() {
    booksGrid.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Loading books...</p>
        </div>
    `;
}

// Hide Loading
function hideLoading() {
    const loading = booksGrid.querySelector('.loading');
    if (loading) {
        loading.remove();
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.toString().replace(/[&<>"']/g, m => map[m]);
}
