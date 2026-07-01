import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PickAndDropContextType {
  isModalVisible: boolean;
  showModal: () => void;
  hideModal: () => void;
}

const PickAndDropContext = createContext<PickAndDropContextType | undefined>(undefined);

export function PickAndDropProvider({ children }: { children: ReactNode }) {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => setIsModalVisible(true);
  const hideModal = () => setIsModalVisible(false);

  return (
    <PickAndDropContext.Provider value={{ isModalVisible, showModal, hideModal }}>
      {children}
    </PickAndDropContext.Provider>
  );
}

export function usePickAndDropModal() {
  const context = useContext(PickAndDropContext);
  if (context === undefined) {
    throw new Error('usePickAndDropModal must be used within a PickAndDropProvider');
  }
  return context;
}
