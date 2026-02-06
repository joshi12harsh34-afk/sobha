'use client';

import { Phone, MessageCircle, X, Calendar, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PROJECT_INFO } from '@/data/projectData';
import { getApiUrl } from '@/lib/api-config';
import { useEnquiryForm, FormType } from './EnquiryFormContext';
import { useClickTracking } from '@/hooks/use-tracking';

export function FloatingButtons() {
  const { isOpen, formType, openForm, closeForm } = useEnquiryForm();
  const { trackClick, trackCall, trackFormSubmit } = useClickTracking();

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${PROJECT_INFO.contact.whatsapp.replace(/\D/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick('whatsapp_button_click', { buttonType: 'floating_whatsapp' })}
        className="fixed bottom-24 right-4 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110 animate-float"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Sticky Call Button */}
      <a
        href={`tel:${PROJECT_INFO.contact.phone}`}
        onClick={() => trackCall(PROJECT_INFO.contact.phone, { buttonType: 'floating_call' })}
        className="fixed bottom-4 right-4 z-50 bg-primary text-white px-6 py-4 rounded-full shadow-lg hover:bg-primary-dark transition-all hover:scale-105 flex items-center gap-2"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5" />
        <span className="font-medium hidden sm:inline">Call Now</span>
      </a>

      {/* Enquiry Now Button (Right Side) - Hidden on mobile, visible on desktop */}
      <button
        onClick={() => {
          trackClick('enquire_now_button_click', { buttonType: 'floating_enquiry' });
          openForm('enquiry');
        }}
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-primary text-white px-4 py-6 rounded-l-lg shadow-lg hover:bg-primary-dark transition-all hover:-translate-x-1 writing-mode-vertical items-center justify-center"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="font-medium tracking-wider">ENQUIRE NOW</span>
      </button>

      {/* Enquiry Form Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
            {/* Modal Header */}
            <div className="bg-primary text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">
                  {formType === 'enquiry' ? 'Enquire Now' : 'Schedule Site Visit'}
                </h3>
                {formType === 'schedule' && (
                  <p className="text-sm text-white/80">
                    Book your preferred date and time
                  </p>
                )}
              </div>
              <button
                onClick={closeForm}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <EnquiryForm onClose={closeForm} formType={formType} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function EnquiryForm({ onClose, formType }: { onClose: () => void; formType: FormType }) {
  const { trackFormSubmit } = useClickTracking();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectInterested: '3 BHK',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isExistingPhone, setIsExistingPhone] = useState(false);

  // Reset form when formType changes
  useEffect(() => {
    setFormData({
      name: '',
      phone: '',
      projectInterested: '3 BHK',
    });
    setIsSubmitted(false);
    setError(null);
    setIsExistingPhone(false);
  }, [formType]);

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  // Generate time slots (9 AM to 6 PM, every hour)
  const timeSlots = Array.from({ length: 10 }, (_, i) => {
    const hour = 9 + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastAutoSavedPhone, setLastAutoSavedPhone] = useState('');

  const handlePhoneBlur = async () => {
    // Only auto-save if it's a valid 10-digit number and different from last saved
    if (/^[0-9]{10}$/.test(formData.phone) && formData.phone !== lastAutoSavedPhone) {
      console.log('Attempting to auto-save phone:', formData.phone);
      setIsAutoSaving(true);
      try {
        const response = await fetch(getApiUrl('leads/quick-save'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: formData.phone,
            name: formData.name || undefined
          }),
        });

        if (response.ok) {
          setLastAutoSavedPhone(formData.phone);
          console.log('Phone number auto-saved on blur');
        } else {
          console.warn('Auto-save response not ok:', response.status);
        }
      } catch (err) {
        console.error('Auto-save error:', err);
      } finally {
        setIsAutoSaving(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        projectInterested: formData.projectInterested,
        source: formType === 'enquiry' ? 'Floating Enquiry' : 'Schedule Visit'
      };

      const response = await fetch(getApiUrl('leads'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      // Check if phone number already exists
      if (data.isExisting) {
        setIsExistingPhone(true);
        setIsSubmitted(true);

        trackFormSubmit(
          formType === 'enquiry' ? 'enquiry_form' : 'schedule_visit_form',
          {
            name: formData.name,
            phone: formData.phone,
          },
          {
            formType,
            projectInterested: formData.projectInterested,
            isExisting: true,
            submittedCount: data.submittedCount,
          }
        );
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      // Track new submission
      trackFormSubmit(
        formType === 'enquiry' ? 'enquiry_form' : 'schedule_visit_form',
        {
          name: formData.name,
          phone: formData.phone,
        },
        {
          formType,
          projectInterested: formData.projectInterested,
          isExisting: false,
          submittedCount: data.submittedCount,
        }
      );

      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err: any) {
      console.error('Enquiry submission error:', err);
      setError(err.message || 'Failed to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        {isExistingPhone ? (
          <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
        ) : (
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        )}
        <h4 className="text-xl font-semibold text-gray-900 mb-2">
          {isExistingPhone
            ? 'Already Submitted'
            : formType === 'enquiry'
              ? 'Enquiry Submitted!'
              : 'Thank you! Visit Scheduled!'}
        </h4>
        <p className="text-gray-600">
          {isExistingPhone
            ? 'You already submitted the form with these details. We will reach you soon!'
            : 'We\'ve received your request. Our team will confirm your visit shortly.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Full Name *
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
          placeholder="Enter your name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number *
        </label>
        <input
          type="tel"
          required
          pattern="[0-9]{10}"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          onBlur={handlePhoneBlur}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
          placeholder="Enter 10 digit mobile number"
        />
        {isAutoSaving && (
          <p className="text-[10px] text-primary mt-1 animate-pulse">Saving contact info...</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Interested In *
        </label>
        <select
          required
          value={formData.projectInterested}
          onChange={(e) =>
            setFormData({ ...formData, projectInterested: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
        >
          <option value="3 BHK">3 BHK + 3T - 1800–1850 sq.Ft</option>
          <option value="3 BHK Premium">3 BHK + Servant: 2100–2200 sq.Ft</option>
          <option value="3 BHK + Study">4 BHK + Servant: 2600–2700 sq.Ft</option>
          <option value="4 BHK">Duplex Penthouses: 3500–5000 sq.ft (with Private Terrace)</option>
        </select>
      </div>

      {error && (
        <p className="text-red-500 text-xs text-center font-medium mb-4">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Submitting...
          </>
        ) : (
          formType === 'enquiry' ? 'Submit Enquiry' : 'Schedule Visit'
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        By submitting, you agree to our terms and conditions.
      </p>
    </form>
  );
}

export default FloatingButtons;
