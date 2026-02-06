'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { getApiUrl } from '@/lib/api-config';
import { useClickTracking } from '@/hooks/use-tracking';

interface ContactFormProps {
  onSubmit?: (data: FormData) => void;
  showProjectSelect?: boolean;
  className?: string;
}

interface FormData {
  name: string;
  phone: string;
  projectInterested: string;
}

export function ContactForm({
  onSubmit,
  showProjectSelect = true,
  className = '',
}: ContactFormProps) {
  const { trackFormSubmit } = useClickTracking();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    projectInterested: '3 BHK',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isExistingPhone, setIsExistingPhone] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastAutoSavedPhone, setLastAutoSavedPhone] = useState('');

  const handlePhoneBlur = async () => {
    // Only auto-save if it's a valid 10-digit number and different from last saved
    if (/^[0-9]{10}$/.test(formData.phone) && formData.phone !== lastAutoSavedPhone) {
      console.log('Attempting to auto-save phone in ContactForm:', formData.phone);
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
          console.log('Phone number auto-saved on blur from ContactForm');
        }
      } catch (err) {
        console.error('Auto-save error in ContactForm:', err);
      } finally {
        setIsAutoSaving(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(getApiUrl('leads'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'Contact Form'
        }),
      });

      const data = await response.json();

      // Check if phone number already exists
      if (data.isExisting) {
        setIsExistingPhone(true);
        setIsSubmitted(true);

        // Track form submission
        trackFormSubmit(
          'contact_form',
          {
            name: formData.name,
            phone: formData.phone,
          },
          {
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

      // New submission
      setIsExistingPhone(false);

      // Track form submission
      trackFormSubmit(
        'contact_form',
        {
          name: formData.name,
          phone: formData.phone,
        },
        {
          projectInterested: formData.projectInterested,
          isExisting: false,
          submittedCount: data.submittedCount,
        }
      );

      if (onSubmit) {
        onSubmit(formData);
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Submission error:', err);
      setSubmitError(err.message || 'Failed to submit enquiry. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className={`bg-white rounded-2xl shadow-card p-8 text-center ${className}`}>
        {isExistingPhone ? (
          <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10"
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
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
        )}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          {isExistingPhone ? 'Already Submitted' : 'Thank You for Your Interest!'}
        </h3>
        <p className="text-gray-600 mb-4">
          {isExistingPhone
            ? 'You already submitted the form with these details. We will reach you soon!'
            : 'Our sales team will contact you within 24 hours with detailed information about the project.'}
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setSubmitError(null);
            setFormData({
              name: '',
              phone: '',
              projectInterested: '3 BHK',
            });
          }}
          className="text-primary font-medium hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl shadow-card p-5 md:p-6 ${className}`}
    >
      <h3 className="text-lg font-bold text-gray-900 mb-1">
        Get in Touch
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Fill in your details and we'll get back to you shortly.
      </p>

      <div className="space-y-3">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-[13px] font-medium text-gray-700 mb-1"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${errors.name ? 'border-red-500' : 'border-gray-200'
              }`}
            placeholder="Enter your full name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-[13px] font-medium text-gray-700 mb-1"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handlePhoneBlur}
            className={`w-full px-3 py-2 border rounded-lg text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-200'
              }`}
            placeholder="Enter 10 digit mobile number"
            maxLength={10}
          />
          {isAutoSaving && (
            <p className="text-[10px] text-primary mt-1 animate-pulse">Saving contact info...</p>
          )}
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Project Selection */}
        {showProjectSelect && (
          <div>
            <label
              htmlFor="projectInterested"
              className="block text-[13px] font-medium text-gray-700 mb-1"
            >
              Interested In <span className="text-red-500">*</span>
            </label>
            <select
              id="projectInterested"
              name="projectInterested"
              value={formData.projectInterested}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
            >
              <option value="3 BHK">3 BHK + 3T - 1800–1850 sq.Ft</option>
              <option value="3 BHK Premium">3 BHK + Servant: 2100–2200 sq.Ft</option>
              <option value="3 BHK + Study">4 BHK + Servant: 2600–2700 sq.Ft</option>
              <option value="4 BHK">Duplex Penthouses: 3500–5000 sq.ft (with Private Terrace)</option>
            </select>
          </div>
        )}

        {/* Submit Error Message */}
        {submitError && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-xs">
            {submitError}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Submit Enquiry
            </>
          )}
        </button>

        <p className="text-[11px] text-gray-400 text-center leading-relaxed">
          By submitting this form, you agree to our terms and conditions.
        </p>
      </div>
    </form>
  );
}

export default ContactForm;
