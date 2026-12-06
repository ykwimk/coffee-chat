interface Props {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

export default function FormField({ label, required, children }: Props) {
  return (
    <label className="mt-4 block">
      <span className="text-sm text-gray-600">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}
