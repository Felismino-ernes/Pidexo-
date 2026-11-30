import React, { createContext, useContext, useState } from 'react';

interface WorkspaceStatusContextValue {
  isProcessingDocument: boolean;
  setProcessingDocument: (active: boolean) => void;
}

const WorkspaceStatusContext = createContext<WorkspaceStatusContextValue>({
  isProcessingDocument: false,
  setProcessingDocument: () => undefined,
});

export const WorkspaceStatusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isProcessingDocument, setProcessingDocument] = useState(false);

  return (
    <WorkspaceStatusContext.Provider
      value={{ isProcessingDocument, setProcessingDocument }}
    >
      {children}
    </WorkspaceStatusContext.Provider>
  );
};

export function useWorkspaceStatus() {
  return useContext(WorkspaceStatusContext);
}
