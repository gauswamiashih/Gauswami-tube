import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl bg-[#131317] kino-hairline p-10 text-center flex flex-col items-center justify-center max-w-md mx-auto my-8">
      <div className="w-11 h-11 rounded-full bg-[#1A1A20] kino-hairline flex items-center justify-center text-[#8A8A94] mb-4">
        {icon}
      </div>
      <h3 className="text-base font-medium text-[#F4F4F6] mb-1.5">{title}</h3>
      <p className="text-sm text-[#8A8A94] leading-relaxed mb-5">{description}</p>
      {action}
    </div>
  );
}
