'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from './ui/use-toast';
import { Calendar } from 'lucide-react';

interface BookingFormProps {
  equipment: {
    id: string;
    name: string;
    price_per_day: number;
  };
}

export default function BookingForm({ equipment }: BookingFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
  });

  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const totalPrice = calculateDays() * equipment.price_per_day;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/rentals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: formData.customerName,
          email: formData.email,
          phone: formData.phone,
          equipment_id: equipment.id,
          start_date: formData.startDate,
          end_date: formData.endDate,
          total_price: totalPrice,
        }),
      });

      if (response.ok) {
        toast({
          title: 'Booking Submitted!',
          description: 'We\'ll contact you shortly to confirm your rental.',
        });
        setFormData({
          customerName: '',
          email: '',
          phone: '',
          startDate: '',
          endDate: '',
        });
      } else {
        throw new Error('Failed to submit booking');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to submit booking. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="customerName">Full Name *</Label>
        <Input
          id="customerName"
          type="text"
          required
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          placeholder="John Doe"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="john@example.com"
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="(719) 357-8820"
          className="mt-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="startDate">Start Date *</Label>
          <Input
            id="startDate"
            type="date"
            required
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            min={new Date().toISOString().split('T')[0]}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="endDate">End Date *</Label>
          <Input
            id="endDate"
            type="date"
            required
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            min={formData.startDate || new Date().toISOString().split('T')[0]}
            className="mt-1"
          />
        </div>
      </div>

      {formData.startDate && formData.endDate && (
        <div className="bg-ice-blue/20 p-4 rounded-lg border border-ice-blue">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700">Rental Duration:</span>
            <span className="font-semibold">{calculateDays()} day(s)</span>
          </div>
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total Price:</span>
            <span className="text-navy">${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full bg-warm-orange hover:bg-orange-600 text-lg py-6"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit Booking Request'}
      </Button>

      <p className="text-sm text-gray-500 text-center">
        * Payment will be processed after confirmation
      </p>
    </form>
  );
}
