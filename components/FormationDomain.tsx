import React from 'react';

export interface Domain {
  name: string;
  description: string;
  color: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning';
}

interface FormationDomainProps {
  domain: Domain;
}

const FormationDomain: React.FC<FormationDomainProps> = ({ domain }) => {
  return (
    <div className={`border-l-4 border-${domain.color} pl-4`}>
      <h3 className="font-bold">{domain.name}</h3>
      <p className="text-sm text-base-content/70">
        {domain.description}
      </p>
    </div>
  );
};

export default FormationDomain;
