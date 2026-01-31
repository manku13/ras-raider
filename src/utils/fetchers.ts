/**
 * Data fetching utilities for Rasrider Café
 * 
 * TODO: Replace these mock implementations with real API endpoints
 * when backend is available.
 * 
 * Example API endpoint structure:
 * - GET /api/menu - Fetch menu items
 * - GET /api/gallery - Fetch gallery images
 * - POST /api/contact - Submit contact form
 * - POST /api/newsletter - Newsletter signup
 * - POST /api/order - Place an order (future)
 */

import menuData from '@/data/menu.json';
import galleryData from '@/data/gallery.json';

// Simulated network delay for realistic loading states
const simulateDelay = (ms: number = 500) => 
  new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch menu data
 * TODO: Replace with: fetch('/api/menu').then(res => res.json())
 */
export async function fetchMenu() {
  await simulateDelay(300);
  return menuData;
}

/**
 * Fetch menu items by category
 * TODO: Replace with: fetch(`/api/menu?category=${category}`).then(res => res.json())
 */
export async function fetchMenuByCategory(category: string) {
  await simulateDelay(200);
  if (category === 'all') {
    return menuData.items;
  }
  return menuData.items.filter(item => item.category === category);
}

/**
 * Fetch gallery images
 * TODO: Replace with: fetch('/api/gallery').then(res => res.json())
 */
export async function fetchGallery() {
  await simulateDelay(400);
  return galleryData;
}

/**
 * Submit contact form
 * TODO: Replace with actual API endpoint
 * 
 * @example
 * fetch('/api/contact', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify(formData)
 * })
 */
export async function submitContactForm(formData: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  await simulateDelay(1000);
  
  // Mock validation
  if (!formData.name || !formData.email || !formData.message) {
    throw new Error('Please fill in all required fields');
  }
  
  // Mock success response
  console.log('Contact form submitted:', formData);
  return { success: true, message: 'Thank you! We\'ll get back to you soon.' };
}

/**
 * Newsletter signup
 * TODO: Replace with actual newsletter service (Mailchimp, SendGrid, etc.)
 * 
 * @example
 * fetch('/api/newsletter', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ email })
 * })
 */
export async function subscribeNewsletter(email: string) {
  await simulateDelay(800);
  
  // Mock email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address');
  }
  
  console.log('Newsletter subscription:', email);
  return { success: true, message: 'You\'re on the list! 🎉' };
}

/**
 * Add item to cart (UI-only for now)
 * TODO: Implement with state management or API
 */
export function addToCart(itemId: string, quantity: number = 1) {
  console.log(`Added to cart: Item ${itemId}, Quantity: ${quantity}`);
  // TODO: Integrate with cart state management (Zustand, Redux, or Context)
  return { success: true, itemId, quantity };
}

/**
 * Fetch today's special
 * TODO: Replace with: fetch('/api/special').then(res => res.json())
 */
export async function fetchTodaysSpecial() {
  await simulateDelay(200);
  return menuData.todaysSpecial;
}

/**
 * Book a table / event inquiry
 * TODO: Implement booking system
 */
export async function submitBookingRequest(bookingData: {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string;
}) {
  await simulateDelay(1000);
  console.log('Booking request:', bookingData);
  return { 
    success: true, 
    message: 'Booking request received! We\'ll confirm shortly.',
    bookingId: `RSR-${Date.now()}`
  };
}
