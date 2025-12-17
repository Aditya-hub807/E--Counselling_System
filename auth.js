// Authentication and Session Management Utilities

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current logged-in user
function getCurrentUser() {
  const userEmail = localStorage.getItem('currentUserEmail');
  if (!userEmail) return null;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  return users.find(user => user.email === userEmail);
}

// Protect page - redirect to login if not authenticated
function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
  }
}

// Logout function
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUserEmail');
  window.location.href = 'signup.html';
}

// Redirect if already logged in (for signup/login pages)
function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = 'dashboard.html';
  }
}

// Save booking to localStorage
function saveBooking(booking) {
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
}

// Get user's bookings
function getUserBookings() {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  return bookings.filter(booking => booking.userEmail === currentUser.email);
}

// Get upcoming sessions
function getUpcomingSessions() {
  return getUserBookings().filter(booking => booking.status === 'upcoming');
}

// Get past sessions
function getPastSessions() {
  return getUserBookings().filter(booking => booking.status === 'completed');
}

// Mark session as completed
function markSessionCompleted(sessionId) {
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  const sessionIndex = bookings.findIndex(booking => booking.id === sessionId);

  if (sessionIndex !== -1) {
    bookings[sessionIndex].status = 'completed';
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
