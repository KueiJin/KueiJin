import React from 'react';

interface AuthFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
}

const AuthField: React.FC<AuthFieldProps> = ({
  id, label, type = 'text', value, onChange, error, autoComplete, placeholder,
}) => {
  return (
    <div id={`auth-field-${id}`} className="mb-6">
      <label
        htmlFor={id}
        className="block text-lg uppercase tracking-[0.22em] font-extralight text-bone/70 mb-3"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={`w-full bg-transparent border-b text-lg font-extralight text-bone py-3 px-1 focus:outline-none transition-colors ${
          error ? 'border-ember' : 'border-bone/30 focus:border-copper'
        }`}
      />
      {error && (
        <p className="mt-2 text-lg font-extralight text-ember">{error}</p>
      )}
    </div>
  );
};

export default AuthField;
