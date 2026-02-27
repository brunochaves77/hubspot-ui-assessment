export interface HubSpotWebhookEvent {
  callbackId: string;
  origin: {
    portalId: number;
    actionDefinitionId: string;
    actionDefinitionVersion: number;
  };
  object: {
    objectId: number;
    objectType: string;
    properties: Record<string, any>;
  };
  fields: Record<string, any>;
}

export const mockHubSpotWebhook: HubSpotWebhookEvent = {
  callbackId: 'cb-123456789',
  origin: {
    portalId: 9876543,
    actionDefinitionId: 'custom-automation-action',
    actionDefinitionVersion: 1,
  },
  object: {
    objectId: 101,
    objectType: 'CONTACT',
    properties: {
      firstname: 'Brian',
      lastname: 'Halligan',
      email: 'brian@hubspot.com',
      company: 'HubSpot',
    },
  },
  fields: {
    sync_priority: 'high',
  },
};

export const N8N_WEBHOOK_URL = 'https://YOUR_WEBHOOK_URL/webhook/extract-transcript'; // Add your n8n Production or Test Webhook URL here

// Path to the PDF transcript file served from the public folder
const TRANSCRIPT_PDF_PATH = '/transcript.pdf';

export const simulateWorkflowAction = (onProgress: (percent: number) => void, shouldFail: boolean = false): Promise<HubSpotWebhookEvent> => {
  return new Promise((resolve, reject) => {
    let progress = 0;
    onProgress(0);

    const interval = setInterval(async () => {
      progress += 20;

      if (shouldFail && progress === 60) {
        clearInterval(interval);
        onProgress(60);
        setTimeout(() => reject(new Error('Webhook delivery failed: Timeout connecting to external service.')), 500);
        return;
      }

      onProgress(progress);

      if (progress >= 80) {
        clearInterval(interval);

        try {
          if (N8N_WEBHOOK_URL) {
            // Fetch the raw PDF file from the public folder
            const pdfResponse = await fetch(TRANSCRIPT_PDF_PATH);
            if (!pdfResponse.ok) {
              throw new Error('Failed to load transcript PDF');
            }
            const pdfBuffer = await pdfResponse.arrayBuffer();
            const pdfBlob = new Blob([pdfBuffer], { type: 'application/pdf' });

            // Send the raw PDF as multipart/form-data with field name "file"
            const formData = new FormData();
            formData.append('file', pdfBlob, 'Initial Lead Intake Call Transcript and Notes.pdf');

            const response = await fetch(N8N_WEBHOOK_URL, {
              method: 'POST',
              body: formData,
            });

            if (!response.ok) {
              throw new Error('Webhook failed');
            }

            const data = await response.json();
            const extractedData = data.output ?? data;

            // Only now set progress to 100%
            onProgress(100);

            resolve({
              callbackId: 'cb-123456789',
              origin: mockHubSpotWebhook.origin,
              object: {
                objectId: 101,
                objectType: 'CONTACT',
                properties: {
                  ...mockHubSpotWebhook.object.properties,
                  ...extractedData
                },
              },
              fields: mockHubSpotWebhook.fields,
            });
          } else {
            // Fallback simulated success if no webhook URL is defined
            onProgress(100);
            setTimeout(() => resolve(mockHubSpotWebhook), 500);
          }
        } catch (err) {
          reject(new Error('Webhook delivery failed: Timeout connecting to external service.'));
        }
      }
    }, 1000);
  });
};
