import { useState } from 'react';
import { Box, Heading, Flex, Input, Button, Alert } from '../hubspot-ui';

export const ContactFormWithFeedback = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [submittedData, setSubmittedData] = useState<{ firstName: string; lastName: string } | null>(null);
    const [errors, setErrors] = useState<{ firstName?: string; lastName?: string }>({});

    const handleSubmit = () => {
        const newErrors: { firstName?: string; lastName?: string } = {};
        if (!firstName.trim()) newErrors.firstName = 'First Name is required';
        if (!lastName.trim()) newErrors.lastName = 'Last Name is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setSubmittedData({ firstName, lastName });
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setSubmittedData(null);
        }, 5000);
    };

    return (
        <Box padding="medium" border>
            <Heading variant="h2" style={{ marginBottom: '16px' }}>Basic Contact Form</Heading>

            <Flex direction="column" gap="medium">
                {submitted && submittedData && (
                    <Alert variant="success" title="Success">
                        Form submitted successfully for {submittedData.firstName} {submittedData.lastName}!
                    </Alert>
                )}
                <Flex direction="row" gap="medium" align="start">
                    <Input
                        label="First Name"
                        value={firstName}
                        error={!!errors.firstName}
                        validationMessage={errors.firstName}
                        onChange={(val) => {
                            setFirstName(val);
                            if (errors.firstName) setErrors(prev => ({ ...prev, firstName: undefined }));
                        }}
                    />
                    <Input
                        label="Last Name"
                        value={lastName}
                        error={!!errors.lastName}
                        validationMessage={errors.lastName}
                        onChange={(val) => {
                            setLastName(val);
                            if (errors.lastName) setErrors(prev => ({ ...prev, lastName: undefined }));
                        }}
                    />
                    <Box style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <label className="hs-input-label">&nbsp;</label>
                        <Button variant="primary" onClick={handleSubmit}>Submit</Button>
                    </Box>
                </Flex>
            </Flex>
        </Box>
    );
};
