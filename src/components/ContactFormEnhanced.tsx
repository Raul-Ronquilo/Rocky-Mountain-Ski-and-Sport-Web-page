'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from './ui/use-toast';
import { CheckCircle2 } from 'lucide-react';

export default function ContactFormEnhanced() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleBlur = (field: string, value: string) => {
    const newErrors = { ...errors };
    
    if (field === 'email' && value && !validateEmail(value)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (field === 'email' && !value) {
      newErrors.email = 'Email is required';
    } else if (field === 'name' && !value) {
      newErrors.name = 'Name is required';
    } else if (field === 'message' && !value) {
      newErrors.message = 'Message is required';
    } else {
      delete newErrors[field];
    }
    
    setErrors(newErrors);
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      handleBlur(field, value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
        toast({
          title: 'Message Sent!',
          description: 'We\'ll get back to you within 24 hours.',
        });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
        <p className="text-gray-600">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="text-sm text-gray-500 mb-6">
        We'll get back to you within 24 hours! For urgent requests, call us directly.
      </p>

      {/* Name Field */}
      <div className="relative">
        <Input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onBlur={(e) => handleBlur('name', e.target.value)}
          onFocus={() => {
            if (errors.name) {
              const newErrors = { ...errors };
              delete newErrors.name;
              setErrors(newErrors);
            }
          }}
          className={`peer pt-6 pb-2 h-14 ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'} ${formData.name ? 'pt-6' : ''}`}
          placeholder=" "
        />
        <label
          htmlFor="name"
          className={`absolute left-3 text-gray-500 transition-all duration-200 pointer-events-none ${
            formData.name || errors.name
              ? 'top-2 text-xs text-ice-blue'
              : 'top-4 text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-ice-blue'
          }`}
        >
          Name *
        </label>
        {errors.name && (
          <p className="text-sm text-red-500 mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="relative">
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={(e) => handleBlur('email', e.target.value)}
          onFocus={() => {
            if (errors.email) {
              const newErrors = { ...errors };
              delete newErrors.email;
              setErrors(newErrors);
            }
          }}
          className={`peer pt-6 pb-2 h-14 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'} ${formData.email ? 'pt-6' : ''}`}
          placeholder=" "
        />
        <label
          htmlFor="email"
          className={`absolute left-3 text-gray-500 transition-all duration-200 pointer-events-none ${
            formData.email || errors.email
              ? 'top-2 text-xs text-ice-blue'
              : 'top-4 text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-ice-blue'
          }`}
        >
          Email *
        </label>
        {errors.email && (
          <p className="text-sm text-red-500 mt-1">{errors.email}</p>
        )}
      </div>

      {/* Message Field */}
      <div className="relative">
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={(e) => handleBlur('message', e.target.value)}
          onFocus={() => {
            if (errors.message) {
              const newErrors = { ...errors };
              delete newErrors.message;
              setErrors(newErrors);
            }
          }}
          className={`peer pt-8 pb-2 min-h-[140px] ${errors.message ? 'border-red-500 focus-visible:ring-red-500' : 'border-gray-300'} ${formData.message ? 'pt-8' : ''}`}
          placeholder=" "
          rows={6}
        />
        <label
          htmlFor="message"
          className={`absolute left-3 text-gray-500 transition-all duration-200 pointer-events-none ${
            formData.message || errors.message
              ? 'top-3 text-xs text-ice-blue'
              : 'top-5 text-sm peer-focus:top-3 peer-focus:text-xs peer-focus:text-ice-blue'
          }`}
        >
          Message *
        </label>
        {errors.message && (
          <p className="text-sm text-red-500 mt-1">{errors.message}</p>
        )}
      </div>

      <Button 
        type="submit" 
        className="w-full bg-gradient-to-r from-ice-blue to-navy hover:from-ice-blue/90 hover:to-navy/90 text-white text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300"
        disabled={loading}
      >
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}

