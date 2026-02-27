import React, { useState } from 'react';
import { CustomCard } from './CustomCard';
import { simulateWorkflowAction } from '../utils/mockApi';
import type { HubSpotWebhookEvent } from '../utils/mockApi';
import './Playground.css';

export const Playground: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [webhookData, setWebhookData] = useState<HubSpotWebhookEvent | null>(null);
  const [isError, setIsError] = useState(false);

  const startSimulation = async (shouldFail: boolean = false) => {
    setIsProcessing(true);
    setIsError(false);
    setWebhookData(null);
    setProgress(0);

    try {
      const data = await simulateWorkflowAction((p) => {
        setProgress(p);
      }, shouldFail);
      setWebhookData(data);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsProcessing(false);
    }
  };

  const status = isError ? 'danger' : progress === 100 ? 'success' : isProcessing ? 'info' : 'warning';
  const titleName = webhookData?.object?.properties?.lead_name || webhookData?.object?.properties?.firstname;

  const cardProps = {
    title: webhookData ? `${titleName}'s Overview` : 'Customer Overview',
    description: webhookData ? `Action synced for HubSpot` : 'Key metrics and status for this account.',
    status: status as any,
    statusLabel: isError ? 'FAILED' : progress === 100 ? 'SYNCED' : isProcessing ? 'PROCESSING...' : 'PENDING SYNC',
    alertMessage: isError ? 'Webhook delivery failed: Timeout connecting to external service.' : progress === 100 ? 'Workflow action completed successfully!' : isProcessing ? 'Synchronizing with HubSpot CRM...' : undefined,
    stats: [
      { label: 'Monthly Revenue', value: webhookData ? '$4,500' : '$0' },
      { label: 'Tickets Open', value: webhookData ? '0' : '-' },
    ],
    progressValue: progress,
    progressLabel: isError ? 'Sync Interrupted' : isProcessing ? 'Workflow Action Progress' : 'Last Sync Status',
    isProcessing,
    isError,
    onTrigger: () => startSimulation(false),
    onTriggerError: () => startSimulation(true),
    webhookData
  };

  return (
    <div className="playground-container">
      <main className="playground-stage">
        <div className="stage-content">
          <div className="card-wrapper">
             <CustomCard {...cardProps} />
          </div>
        </div>
      </main>
    </div>
  );
};



