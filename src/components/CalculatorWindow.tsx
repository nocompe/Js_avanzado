import { useState } from 'react';

interface ButtonProps {
  value: string;
  onClick: (value: string) => void;
  className?: string;
}

export function CalculatorWindow() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    
    if (previousValue !== null && operation && !newNumber) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(current);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (previousValue !== null && operation) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setNewNumber(false);
    }
  };

  const Button = ({ value, onClick, className = '' }: ButtonProps) => (
    <button
      onClick={onClick}
      className={`p-4 text-lg font-semibold rounded-lg transition-colors ${className}`}
    >
      {value}
    </button>
  );

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="bg-gray-900 text-white text-right text-3xl p-6 rounded-lg mb-4 font-mono">
        {display}
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        <Button
          value="C"
          onClick={handleClear}
          className="bg-red-500 hover:bg-red-600 text-white col-span-2"
        />
        <Button
          value="÷"
          onClick={() => handleOperation('÷')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        />
        <Button
          value="×"
          onClick={() => handleOperation('×')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        />
        
        <Button
          value="7"
          onClick={() => handleNumber('7')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="8"
          onClick={() => handleNumber('8')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="9"
          onClick={() => handleNumber('9')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="-"
          onClick={() => handleOperation('-')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        />
        
        <Button
          value="4"
          onClick={() => handleNumber('4')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="5"
          onClick={() => handleNumber('5')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="6"
          onClick={() => handleNumber('6')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="+"
          onClick={() => handleOperation('+')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
        />
        
        <Button
          value="1"
          onClick={() => handleNumber('1')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="2"
          onClick={() => handleNumber('2')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="3"
          onClick={() => handleNumber('3')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
        <Button
          value="="
          onClick={handleEquals}
          className="bg-green-500 hover:bg-green-600 text-white row-span-2"
        />
        
        <Button
          value="0"
          onClick={() => handleNumber('0')}
          className="bg-gray-700 hover:bg-gray-600 text-white col-span-2"
        />
        <Button
          value="."
          onClick={handleDecimal}
          className="bg-gray-700 hover:bg-gray-600 text-white"
        />
      </div>
    </div>
  );
}
