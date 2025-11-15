import React from 'react';
interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}
export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon
}) => {
  return <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>;
};