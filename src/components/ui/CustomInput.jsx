import { useState } from 'react';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export default function CustomInput({ label, error, icon, type = 'text', className = '', ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>}
        <input
          type={isPassword ? (show ? 'text' : 'password') : type}
          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white ${icon ? 'pl-10' : ''} ${error ? 'border-red-400' : 'border-gray-200'} ${className}`}
          {...props}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {show ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
