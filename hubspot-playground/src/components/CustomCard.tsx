import React from 'react';
import { Box, Heading, Text, Flex, Button, Badge, Stack, Alert, ProgressBar } from './hubspot-ui';

interface CustomCardProps {
  title: string;
  description: string;
  status: 'info' | 'success' | 'warning' | 'danger';
  statusLabel: string;
  stats: Array<{ label: string; value: string }>;
  alertMessage?: string;
  progressValue?: number;
  progressLabel?: string;
  isProcessing?: boolean;
  isError?: boolean;
  onTrigger: () => void;
  onTriggerError?: () => void;
  webhookData?: any;
}

export const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  status,
  statusLabel,
  stats,
  alertMessage,
  progressValue = 0,
  progressLabel = 'Last Sync Status',
  isProcessing = false,
  isError = false,
  onTrigger,
  onTriggerError,
  webhookData,
}) => {
  return (
    <Box padding="medium" border>
      <Stack gap="medium">
        <Flex direction="row" gap="medium" align="start">
          <Box style={{ flex: 1 }}>
            <Heading variant="h2" style={{ marginBottom: '4px' }}>{title}</Heading>
            <Text variant="micro" style={{ color: 'var(--hs-grey-500)' }}>{description}</Text>
          </Box>
          <Badge variant={status}>{statusLabel}</Badge>
        </Flex>

        {alertMessage && (
          <Alert variant={status} title={isError ? "Sync Error" : "Attention"}>
            {alertMessage}
          </Alert>
        )}

        {webhookData ? (
          <Box padding="medium" style={{ backgroundColor: 'var(--hs-grey-100)', borderRadius: '8px', border: '1px solid var(--hs-grey-200)' }}>
            <Text variant="caption" style={{ fontWeight: 600, marginBottom: '12px', display: 'block' }}>RECEIVED WEBHOOK DATA</Text>
            <Stack gap="small">
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Lead Name:</Text>
                <Text variant="micro">{webhookData.object.properties.lead_name}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Lead Email:</Text>
                <Text variant="micro">{webhookData.object.properties.lead_email}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Representative:</Text>
                <Text variant="micro">{webhookData.object.properties.representative}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Budget:</Text>
                <Text variant="micro">{webhookData.object.properties.budget}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Destinations:</Text>
                <Text variant="micro">{Array.isArray(webhookData.object.properties.destinations) ? webhookData.object.properties.destinations.join(', ') : webhookData.object.properties.destinations || 'None'}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Guest Count Range:</Text>
                <Text variant="micro">{webhookData.object.properties.guest_count_range}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Adults Only?:</Text>
                <Text variant="micro">{webhookData.object.properties.adults_only ? 'Yes' : 'No'}</Text>
              </Flex>
              <Flex direction="row" justify="between">
                <Text variant="micro" style={{ fontWeight: 600 }}>Flights needed?:</Text>
                <Text variant="micro">{webhookData.object.properties.flights_needed ? 'Yes' : 'No'}</Text>
              </Flex>
            </Stack>
          </Box>
        ) : (
          <Box padding="medium" style={{ backgroundColor: 'var(--hs-grey-100)', borderRadius: '8px', border: '1px solid var(--hs-grey-200)' }}>
            <Flex direction="row" gap="large" justify="between">
              {stats.map((stat, index) => (
                <Box key={index} style={{ flex: 1 }}>
                  <Text variant="micro" style={{ color: 'var(--hs-grey-600)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>
                    {stat.label}
                  </Text>
                  <Text style={{ fontSize: '20px', fontWeight: 700, color: 'var(--hs-charcoal)' }}>{stat.value}</Text>
                </Box>
              ))}
            </Flex>
          </Box>
        )}

        <Box>
        <ProgressBar 
            label={progressLabel} 
            value={progressValue} 
            variant={isError ? 'danger' : progressValue === 100 ? 'success' : 'info'} 
            showPercentage 
            style={{ marginBottom: '16px' }} 
          />
          <Text variant="caption" style={{ fontWeight: 600, marginBottom: '8px', display: 'block' }}>Recent Activity</Text>
          <Stack gap="small">
            <Flex direction="row" gap="small" align="center">
              <Box style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isError ? 'var(--hs-danger)' : progressValue === 100 ? 'var(--hs-success)' : 'var(--hs-info)' }} />
              <Text variant="micro">
                {isError ? 'System ready for webhook trigger' : progressValue === 100 ? 'Sync completed successfully' : isProcessing ? 'Synchronizing with external service...' : 'System ready for webhook trigger'}
              </Text>
            </Flex>
          </Stack>
        </Box>

        <Flex direction="row" gap="small" style={{ marginTop: '8px', paddingTop: '16px', borderTop: '1px solid var(--hs-grey-200)', justifyContent: 'space-between' }}>
          <Button
            variant={isError ? "danger" : "primary"}
            onClick={onTrigger}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : isError ? 'Retry Sync' : 'Trigger Workflow Webhook Event'}
          </Button>
          {onTriggerError && (
            <Button
              variant="secondary"
              onClick={onTriggerError}
              disabled={isProcessing}
            >
              Force Error State
            </Button>
          )}
        </Flex>
      </Stack>
    </Box>
  );
};
