/* src/components/forms/SendMoneyForm.tsx */
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DollarSign, MessageCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';

const sendMoneySchema = z.object({
  amount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'Amount must be a positive number'
  }),
  note: z.string().optional(),
});

type SendMoneyFormData = z.infer<typeof sendMoneySchema>;

interface SendMoneyFormProps {
  recipient: string;
  onSubmit: (data: SendMoneyFormData) => void;
  loading?: boolean;
}

export const SendMoneyForm: React.FC<SendMoneyFormProps> = ({
  recipient,
  onSubmit,
  loading = false
}) => {
  const [amount, setAmount] = useState('');
  
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<SendMoneyFormData>({
    resolver: zodResolver(sendMoneySchema)
  });

  const quickAmounts = [10, 25, 50, 100];

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
    setValue('amount', value.toString());
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <p className="text-gray-600 dark:text-gray-400">Sending to</p>
        <p className="text-lg font-semibold text-gray-900 dark:text-white">{recipient}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Input
            {...register('amount')}
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setValue('amount', e.target.value);
            }}
            type="text"
            label="Amount"
            placeholder="0.00"
            leftIcon={<DollarSign size={20} />}
            error={errors.amount?.message}
            className="text-center text-2xl font-bold"
          />
          
          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {quickAmounts.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => handleQuickAmount(value)}
                className="py-3 px-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                ${value}
              </button>
            ))}
          </div>
        </div>

        <Input
          {...register('note')}
          type="text"
          label="Note (Optional)"
          placeholder="What's this for?"
          leftIcon={<MessageCircle size={20} />}
        />

        <Button type="submit" fullWidth loading={loading} disabled={!amount}>
          Send ${amount || '0.00'}
        </Button>
      </form>
    </div>
  );
};