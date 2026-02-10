import { ReactNode } from 'react';
import SparkleBackdrop from '../branding/SparkleBackdrop';

interface DashboardShellProps {
  children: ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      <SparkleBackdrop />
      {children}
    </div>
  );
}
