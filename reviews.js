/**
 * Reusable & Configurable Google Review Reputation Management System
 * Author: Antigravity Creative Agency
 */

class ReviewReputationSystem {
  constructor(containerId, config) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Review System Mount Error: Element with ID "${containerId}" not found.`);
      return;
    }

    this.config = {
      businessName: "Our Business",
      googleReviewUrl: "#",
      ownerWhatsapp: "",
      ownerEmail: "",
      brandColor: "#2F4335",
      logo: "",
      backupApiUrl: "", // Optional sheets/CRM endpoint
      ...config
    };

    this.rating = 0;
    this.hoverRating = 0;
    this.toastTimeout = null;

    this.render();
    this.initEventListeners();
  }

  // ----------------------------------------------------
  // HTML RENDER ENGINE
  // ----------------------------------------------------
  render() {
    this.container.innerHTML = `
      <div class="review-system-wrapper" style="--brand-color: ${this.config.brandColor}">
        <!-- Main Card Component -->
        <div class="review-card" id="rs-card-main">
          <div class="review-card-header">
            ${this.config.logo ? `<img src="${this.config.logo}" alt="${this.config.businessName}" class="review-logo">` : ''}
            <h3>How was your experience with us?</h3>
            <p>Your feedback helps us improve our service and support local businesses.</p>
          </div>
          
          <!-- Star Rating Component -->
          <div class="star-rating-container" 
               role="slider" 
               aria-label="Star Rating Selector" 
               aria-valuemin="1" 
               aria-valuemax="5" 
               aria-valuenow="0"
               tabindex="0">
            <span class="star-node" data-value="1" role="button" aria-label="1 Star" tabindex="-1">&#9733;</span>
            <span class="star-node" data-value="2" role="button" aria-label="2 Stars" tabindex="-1">&#9733;</span>
            <span class="star-node" data-value="3" role="button" aria-label="3 Stars" tabindex="-1">&#9733;</span>
            <span class="star-node" data-value="4" role="button" aria-label="4 Stars" tabindex="-1">&#9733;</span>
            <span class="star-node" data-value="5" role="button" aria-label="5 Stars" tabindex="-1">&#9733;</span>
          </div>

          <div class="rating-label" id="rs-rating-helper">Select a Star Rating</div>
          
          <button id="rs-btn-submit" class="btn btn-primary w-full disabled" disabled>Submit Review</button>
        </div>

        <!-- Success Screen Component (Positive Feedback Flow) -->
        <div class="review-card success-card" id="rs-card-success" style="display: none;">
          <div class="success-icon-badge">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3>Thank You for the Love!</h3>
          <p>We'd really appreciate it if you could share your experience on Google.</p>
          <div class="spinner-container">
            <div class="loading-spinner"></div>
            <span>Redirecting to Google Reviews...</span>
          </div>
          <a href="${this.config.googleReviewUrl}" target="_blank" id="rs-btn-google-manual" class="btn btn-secondary w-full">Leave a Google Review</a>
        </div>

        <!-- Reusable Modal Component (Negative Feedback Flow) -->
        <div class="feedback-modal-overlay" id="rs-modal-overlay" style="display: none;">
          <div class="feedback-modal-content">
            <div class="modal-header">
              <h3>We Want to Make it Right</h3>
              <p>Please share the details of your experience privately so we can resolve this for you immediately.</p>
              <button class="modal-close-trigger" id="rs-modal-close" aria-label="Close Modal">&times;</button>
            </div>
            
            <form id="rs-feedback-form" novalidate>
              <div class="form-row">
                <div class="form-group">
                  <label for="rs-form-name">Full Name *</label>
                  <input type="text" id="rs-form-name" placeholder="E.g. Mehul Roy" required>
                  <span class="validation-error" id="err-rs-name"></span>
                </div>
                <div class="form-group">
                  <label for="rs-form-phone">Phone Number *</label>
                  <input type="tel" id="rs-form-phone" placeholder="E.g. +91 9876543210" required>
                  <span class="validation-error" id="err-rs-phone"></span>
                </div>
              </div>
              <div class="form-group">
                <label for="rs-form-email">Email Address (Optional)</label>
                <input type="email" id="rs-form-email" placeholder="E.g. mehul@gmail.com">
                <span class="validation-error" id="err-rs-email"></span>
              </div>
              <div class="form-group">
                <label for="rs-form-issue">Tell us what happened *</label>
                <textarea id="rs-form-issue" rows="3" placeholder="Please describe the issue (minimum 20 characters)..." required></textarea>
                <span class="validation-error" id="err-rs-issue"></span>
              </div>
              <div class="form-group">
                <label for="rs-form-suggestion">How can we improve? (Optional)</label>
                <textarea id="rs-form-suggestion" rows="2" placeholder="Tell us how we can make it better..."></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary w-full" id="rs-btn-send-feedback">Send Private Feedback</button>
            </form>
          </div>
        </div>
      </div>
      
      <!-- Built-in Toast Notification Container -->
      <div id="rs-toast-container" class="rs-toast-container"></div>
    `;
  }

  // ----------------------------------------------------
  // INTERACTIVE BINDINGS & ACCESSIBILITY
  // ----------------------------------------------------
  initEventListeners() {
    const starContainer = this.container.querySelector('.star-rating-container');
    const stars = this.container.querySelectorAll('.star-node');
    const submitBtn = this.container.querySelector('#rs-btn-submit');
    const helperText = this.container.querySelector('#rs-rating-helper');
    const closeBtn = this.container.querySelector('#rs-modal-close');
    const modalOverlay = this.container.querySelector('#rs-modal-overlay');
    const feedbackForm = this.container.querySelector('#rs-feedback-form');

    const ratingDescriptions = {
      1: "Needs urgent improvement ⭐",
      2: "Disappointing visit ⭐⭐",
      3: "Average / Neutral experience ⭐⭐⭐",
      4: "Very good! ⭐⭐⭐⭐",
      5: "Outstanding! Highly recommend ⭐⭐⭐⭐⭐"
    };

    // --- Star Interaction: Mouse & Tap ---
    stars.forEach(star => {
      // Hover enters
      star.addEventListener('mouseenter', () => {
        const val = parseInt(star.getAttribute('data-value'));
        this.highlightStars(val, 'hovered');
        helperText.textContent = ratingDescriptions[val];
      });

      // Hover exits
      star.addEventListener('mouseleave', () => {
        this.removeHighlight('hovered');
        if (this.rating > 0) {
          this.highlightStars(this.rating, 'active');
          helperText.textContent = ratingDescriptions[this.rating];
        } else {
          helperText.textContent = "Select a Star Rating";
        }
      });

      // Tap / Click Selection
      star.addEventListener('click', () => {
        this.rating = parseInt(star.getAttribute('data-value'));
        this.highlightStars(this.rating, 'active');
        helperText.textContent = ratingDescriptions[this.rating];
        starContainer.setAttribute('aria-valuenow', this.rating);

        submitBtn.removeAttribute('disabled');
        submitBtn.classList.remove('disabled');
      });
    });

    // --- Star Interaction: Keyboard Support (A11y) ---
    starContainer.addEventListener('keydown', (e) => {
      let nextRating = this.rating;

      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        nextRating = Math.min(5, this.rating + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextRating = Math.max(1, this.rating - 1);
      } else if (e.key >= '1' && e.key <= '5') {
        nextRating = parseInt(e.key);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (this.rating > 0) submitBtn.click();
        return;
      } else {
        return;
      }

      this.rating = nextRating;
      this.highlightStars(this.rating, 'active');
      helperText.textContent = ratingDescriptions[this.rating];
      starContainer.setAttribute('aria-valuenow', this.rating);

      submitBtn.removeAttribute('disabled');
      submitBtn.classList.remove('disabled');
    });

    // --- Main Submit Click ---
    submitBtn.addEventListener('click', () => {
      if (this.rating === 0) return;

      if (this.rating >= 4) {
        // CASE 1: Positive rating flow
        this.container.querySelector('#rs-card-main').style.display = 'none';
        this.container.querySelector('#rs-card-success').style.display = 'block';
        this.showToast("Review submitted! Redirecting to Google...", "success");

        setTimeout(() => {
          window.open(this.config.googleReviewUrl, '_blank');
        }, 1500);

      } else {
        // CASE 2: Negative rating flow (modal popup)
        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Lock background scroll
        this.container.querySelector('#rs-form-name').focus();
      }
    });

    // --- Modal Closing ---
    closeBtn.addEventListener('click', () => {
      modalOverlay.style.display = 'none';
      document.body.style.overflow = ''; // Unlock scroll
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeBtn.click();
      }
    });

    // --- Form Realtime Validation on input ---
    feedbackForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('input', () => {
        this.clearValidationError(field.id);
      });
    });

    // --- Private Feedback Submit Form ---
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (this.validateForm()) {
        const name = this.container.querySelector('#rs-form-name').value.trim();
        const phone = this.container.querySelector('#rs-form-phone').value.trim();
        const email = this.container.querySelector('#rs-form-email').value.trim() || "Not Provided";
        const issue = this.container.querySelector('#rs-form-issue').value.trim();
        const suggestion = this.container.querySelector('#rs-form-suggestion').value.trim() || "None";

        // Generate the exact requested feedback template message
        const whatsappMessage = `🚨 New Customer Feedback\n\n` +
                                `⭐ Rating:\n${this.rating}\n\n` +
                                `👤 Name:\n${name}\n\n` +
                                `📞 Phone:\n${phone}\n\n` +
                                `📧 Email:\n${email}\n\n` +
                                `📝 Problem:\n\n${issue}\n\n` +
                                `💡 Suggested Improvement:\n\n${suggestion}\n\n` +
                                `Please contact this customer as soon as possible.`;

        // Direct WhatsApp redirection
        const encoded = encodeURIComponent(whatsappMessage);
        const waURL = `https://wa.me/${this.config.ownerWhatsapp}?text=${encoded}`;
        
        this.showToast("Opening WhatsApp to transmit feedback...", "info");

        // Optional Backend CRM integration
        if (this.config.backupApiUrl) {
          this.sendBackupApiPayload({
            businessName: this.config.businessName,
            rating: this.rating,
            name,
            phone,
            email,
            issue,
            suggestion
          });
        }

        setTimeout(() => {
          window.open(waURL, '_blank');
          
          // Reset states
          feedbackForm.reset();
          modalOverlay.style.display = 'none';
          document.body.style.overflow = '';
          
          this.rating = 0;
          this.removeHighlight('active');
          submitBtn.setAttribute('disabled', 'true');
          submitBtn.classList.add('disabled');
          helperText.textContent = "Select a Star Rating";
          
          this.showToast("Feedback submitted successfully.", "success");
        }, 1200);
      }
    });
  }

  // ----------------------------------------------------
  // STYLING AND HIGHLIGHT HELPER LOGIC
  // ----------------------------------------------------
  highlightStars(val, className) {
    const stars = this.container.querySelectorAll('.star-node');
    stars.forEach(st => {
      const sVal = parseInt(st.getAttribute('data-value'));
      if (sVal <= val) {
        st.classList.add(className);
      } else {
        st.classList.remove(className);
      }
    });
  }

  removeHighlight(className) {
    const stars = this.container.querySelectorAll('.star-node');
    stars.forEach(st => st.classList.remove(className));
  }

  // ----------------------------------------------------
  // INPUT VALIDATION LOGIC
  // ----------------------------------------------------
  validateForm() {
    let isValid = true;
    
    const name = this.container.querySelector('#rs-form-name');
    const phone = this.container.querySelector('#rs-form-phone');
    const email = this.container.querySelector('#rs-form-email');
    const issue = this.container.querySelector('#rs-form-issue');

    // 1. Name Check
    if (!name.value.trim()) {
      this.showValidationError('rs-form-name', "Full Name is required");
      isValid = false;
    }

    // 2. Phone Check (Minimum 10 digits/characters, valid number check)
    const phoneRegex = /^\+?[0-9\s\-]{10,15}$/;
    if (!phone.value.trim()) {
      this.showValidationError('rs-form-phone', "Phone Number is required");
      isValid = false;
    } else if (!phoneRegex.test(phone.value.trim())) {
      this.showValidationError('rs-form-phone', "Enter a valid phone number (10-15 digits)");
      isValid = false;
    }

    // 3. Email Check (Optional, but if filled must be formatted)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() && !emailRegex.test(email.value.trim())) {
      this.showValidationError('rs-form-email', "Enter a valid email address");
      isValid = false;
    }

    // 4. Issue Check (Required, minimum 20 characters)
    if (!issue.value.trim()) {
      this.showValidationError('rs-form-issue', "Issue description is required");
      isValid = false;
    } else if (issue.value.trim().length < 20) {
      this.showValidationError('rs-form-issue', "Explain details (minimum 20 characters)");
      isValid = false;
    }

    return isValid;
  }

  showValidationError(fieldId, errorMsg) {
    const field = this.container.querySelector(`#${fieldId}`);
    const errContainer = this.container.querySelector(`#err-${fieldId.replace('rs-form-', '')}`);
    
    if (field) field.classList.add('input-error');
    if (errContainer) {
      errContainer.textContent = errorMsg;
      errContainer.style.display = 'block';
    }
  }

  clearValidationError(fieldId) {
    const field = this.container.querySelector(`#${fieldId}`);
    const errContainer = this.container.querySelector(`#err-${fieldId.replace('rs-form-', '')}`);
    
    if (field) field.classList.remove('input-error');
    if (errContainer) {
      errContainer.textContent = '';
      errContainer.style.display = 'none';
    }
  }

  // ----------------------------------------------------
  // CRM / SHEETS / DATABASE BACKUP WEBHOOK (OPTIONAL)
  // ----------------------------------------------------
  async sendBackupApiPayload(data) {
    try {
      const response = await fetch(this.config.backupApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) {
        console.warn('Backup database submission returned non-200 status');
      }
    } catch (err) {
      // Non-blocking catch to ensure system remains functional
      console.warn('Backup CRM submission failed privately:', err);
    }
  }

  // ----------------------------------------------------
  // TOAST POPUPS
  // ----------------------------------------------------
  showToast(message, type = 'info') {
    const container = this.container.querySelector('#rs-toast-container');
    if (!container) return;

    // Clear previous timeouts
    if (this.toastTimeout) clearTimeout(this.toastTimeout);

    // Remove existing toasts
    container.innerHTML = '';

    const toast = document.createElement('div');
    toast.className = `rs-toast rs-toast-${type}`;
    
    let icon = '✓';
    if (type === 'error') icon = '⚠';
    if (type === 'info') icon = '💬';

    toast.innerHTML = `
      <span class="rs-toast-icon">${icon}</span>
      <span class="rs-toast-text">${message}</span>
    `;

    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 50);

    // Remove toast after 4s
    this.toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
}

window.ReviewReputationSystem = ReviewReputationSystem;
