'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useToast } from './ui/use-toast';

interface Rental {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  start_date: string;
  end_date: string;
  status: string;
  total_price: number;
  created_at: string;
  equipment: {
    name: string;
    type: string;
    size: string;
  };
}

export default function AdminRentalsTable({ rentals }: { rentals: Rental[] }) {
  const { toast } = useToast();
  const [localRentals, setLocalRentals] = useState(rentals);
  const [updating, setUpdating] = useState<string | null>(null);

  const updateStatus = async (rentalId: string, newStatus: string) => {
    setUpdating(rentalId);
    
    try {
      const response = await fetch('/api/rentals/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rentalId, status: newStatus }),
      });

      if (response.ok) {
        setLocalRentals(prev =>
          prev.map(rental =>
            rental.id === rentalId ? { ...rental, status: newStatus } : rental
          )
        );
        toast({
          title: 'Status Updated',
          description: `Rental status changed to ${newStatus}`,
        });
      } else {
        throw new Error('Failed to update status');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update status',
        variant: 'destructive',
      });
    } finally {
      setUpdating(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      pending: 'secondary',
      confirmed: 'default',
      completed: 'outline',
      cancelled: 'destructive',
    };

    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
      confirmed: 'bg-green-100 text-green-800 hover:bg-green-100',
      completed: 'bg-gray-100 text-gray-800 hover:bg-gray-100',
      cancelled: 'bg-red-100 text-red-800 hover:bg-red-100',
    };

    return (
      <Badge className={colors[status] || ''}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (localRentals.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No bookings yet
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Equipment</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {localRentals.map((rental) => (
            <TableRow key={rental.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{rental.customer_name}</div>
                  <div className="text-sm text-gray-500">{rental.email}</div>
                  <div className="text-sm text-gray-500">{rental.phone}</div>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{rental.equipment.name}</div>
                  <div className="text-sm text-gray-500">
                    {rental.equipment.type} • {rental.equipment.size}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>{formatDate(rental.start_date)}</div>
                  <div className="text-gray-500">to</div>
                  <div>{formatDate(rental.end_date)}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="font-semibold">${rental.total_price?.toFixed(2)}</div>
              </TableCell>
              <TableCell>{getStatusBadge(rental.status)}</TableCell>
              <TableCell>
                <Select
                  value={rental.status}
                  onValueChange={(value) => updateStatus(rental.id, value)}
                  disabled={updating === rental.id}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
