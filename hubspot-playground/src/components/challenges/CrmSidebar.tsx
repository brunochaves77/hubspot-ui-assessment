import React from 'react';
import { Box, Heading, Text, Flex, Badge, Stack } from '../hubspot-ui';

interface CrmSidebarProps {
    leadName?: string;
    leadEmail?: string;
    eventType?: string;
    guests?: string;
    budget?: string;
    locationOptions?: string[];
    preferredDate?: string;
}

export const CrmSidebar: React.FC<CrmSidebarProps> = ({
    leadName = 'Cindy Gardner',
    leadEmail = 'CindySGardner@dayrep.com',
    eventType = 'Destination Wedding',
    guests = '30-50 guests',
    budget = 'Middle of the road',
    locationOptions = ['Riviera Maya', 'Jamaica'],
    preferredDate = 'Early June',
}) => {
    return (
        <Box padding="medium" border style={{ width: '350px' }}>
            <Stack gap="large">
                <Box>
                    <Heading variant="h2" style={{ marginBottom: '4px' }}>CRM Card Sidebar</Heading>
                    <Text variant="micro" style={{ color: 'var(--hs-grey-500)' }}>Challenge 3 Implementation</Text>
                </Box>

                <Box style={{ paddingBottom: '16px', borderBottom: '1px solid var(--hs-grey-200)' }}>
                    <Heading variant="h4" style={{ marginBottom: '4px' }}>Lead Information</Heading>
                    <Text>{leadName}</Text>
                    <Text variant="caption" style={{ color: 'var(--hs-grey-500)' }}>{leadEmail}</Text>
                </Box>

                <Box style={{ paddingBottom: '16px', borderBottom: '1px solid var(--hs-grey-200)' }}>
                    <Heading variant="h4" style={{ marginBottom: '8px' }}>Event Details</Heading>
                    <Stack gap="small">
                        <Flex justify="between">
                            <Text variant="caption">Type:</Text>
                            <Badge variant="info">{eventType}</Badge>
                        </Flex>
                        <Flex justify="between">
                            <Text variant="caption">Date:</Text>
                            <Text variant="caption" style={{ fontWeight: 600 }}>{preferredDate}</Text>
                        </Flex>
                        <Flex justify="between">
                            <Text variant="caption">Duration:</Text>
                            <Text variant="caption" style={{ fontWeight: 600 }}>4 - 5 nights</Text>
                        </Flex>
                        <Flex justify="between">
                            <Text variant="caption">Guests:</Text>
                            <Text variant="caption" style={{ fontWeight: 600 }}>{guests}</Text>
                        </Flex>
                        <Flex justify="between">
                            <Text variant="caption">Budget:</Text>
                            <Text variant="caption" style={{ fontWeight: 600 }}>{budget}</Text>
                        </Flex>
                    </Stack>
                </Box>

                <Box style={{ paddingBottom: '16px', borderBottom: '1px solid var(--hs-grey-200)' }}>
                    <Heading variant="h4" style={{ marginBottom: '8px' }}>Key Preferences</Heading>
                    <Stack gap="small">
                        <Text variant="caption" style={{ color: 'var(--hs-grey-700)' }}>• "Low key" and relaxing atmosphere.</Text>
                    </Stack>
                </Box>

                <Box>
                    <Heading variant="h4" style={{ marginBottom: '8px' }}>Target Locations</Heading>
                    <Flex gap="small" style={{ flexWrap: 'wrap' }}>
                        {locationOptions.map((loc) => (
                            <Badge key={loc} variant="success">{loc}</Badge>
                        ))}
                    </Flex>
                </Box>
            </Stack>
        </Box>
    );
};
