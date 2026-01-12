/* src/components/forms/AddCardForm.tsx */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreditCard, Calendar, Lock } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

const addCardSchema = z.object({
  cardNumber: z.string().min(16, 'Card number must be 16 digits').max(19, 'Invalid card number'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid expiry date (MM/YY)'),
  cvv: z.string().min(3, 'CVV must be 3-4 digits').max(4, 'CVV must be 3-4 digits'),
  cardholderName: z.string().min(2, 'Cardholder name is required'),
});

type AddCardFormData = z.infer<typeof addCardSchema>;

interface AddCardFormProps {
  onSubmit: (data: AddCardFormData) => void;
  loading?: boolean;
}

export const AddCardForm: React.FC<AddCardFormProps> = ({ onSubmit, loading = false }) => {
  const [cardNumber, setCardNumber] = useState('');
  
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<AddCardFormData>({
    resolver: zodResolver(addCardSchema)
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        {...register('cardholderName')}
        type="text"
        label="Cardholder Name"
        placeholder="John Doe"
        error={errors.cardholderName?.message}
      />

      <Input
        {...register('cardNumber')}
        value={cardNumber}
        onChange={(e) => {
          const formatted = formatCardNumber(e.target.value);
          setCardNumber(formatted);
          setValue('cardNumber', formatted.replace(/\s/g, ''));
        }}
        type="text"
        label="Card Number"
        placeholder="1234 5678 9012 3456"
        leftIcon={<CreditCard size={20} />}
        maxLength={19}
        error={errors.cardNumber?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          {...register('expiryDate')}
          type="text"
          label="Expiry Date"
          placeholder="MM/YY"
          leftIcon={<Calendar size={20} />}
          maxLength={5}
          onChange={(e) => {
            const formatted = formatExpiryDate(e.target.value);
            setValue('expiryDate', formatted);
          }}
          error={errors.expiryDate?.message}
        />

        <Input
          {...register('cvv')}
          type="text"
          label="CVV"
          placeholder="123"
          leftIcon={<Lock size={20} />}
          maxLength={4}
          error={errors.cvv?.message}
        />
      </div>

      <Button type="submit" fullWidth loading={loading}>
        Add Card
      </Button>
    </form>
  );
};