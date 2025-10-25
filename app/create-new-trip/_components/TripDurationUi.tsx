import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';

function TripDurationUi({ onSelectedOption }: any) {
  const [days, setDays] = useState(3);

  const decreaseDays = () => setDays((prev) => Math.max(1, prev - 1));
  const increaseDays = () => setDays((prev) => Math.min(30, prev + 1));

  return (
    <div className="flex flex-col items-center justify-center bg-white border rounded-2xl p-5 mt-3 shadow-sm">
      <h2 className="text-lg font-semibold mb-3 text-center">
        How many days do you want to travel?
      </h2>
      <div className="flex items-center space-x-5 mb-4">
        <Button
          variant="outline"
          size="icon"
          onClick={decreaseDays}
          className="rounded-full w-10 h-10 border-gray-300"
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="text-xl font-bold text-gray-800">{days} Days</span>
        <Button
          variant="outline"
          size="icon"
          onClick={increaseDays}
          className="rounded-full w-10 h-10 border-gray-300"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <Button
        className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl px-8"
        onClick={() => onSelectedOption(`${days} Days`)}
      >
        Confirm
      </Button>
    </div>
  );
}

export default TripDurationUi;
