import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FormEditEvent } from './FormEditEvent'; 

export const FormEditEventWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <FormEditEvent 
      eventId={Number(id)} 
      onCancel={() => navigate('/dashboard/event')} 
      onSuccess={() => navigate('/dashboard/event')} 
    />
  );
};