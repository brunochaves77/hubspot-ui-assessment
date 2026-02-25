import { Playground } from './components/Playground';
import { ContactFormWithFeedback } from './components/challenges/ContactFormWithFeedback';
import { CrmSidebar } from './components/challenges/CrmSidebar';
import { Box, Stack, Flex, Heading, Text } from './components/hubspot-ui';
import './styles/hubspot-theme.css';
import './App.css';

function App() {
  return (
    <div className="layout-root">
      {/* Top Navigation Bar */}
      <header className="hs-topbar">
        <div className="hs-topbar-content">
          <Flex gap="medium" align="center">
            <Box style={{ width: '32px', height: '32px', backgroundColor: 'var(--hs-primary)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
              HS
            </Box>
            <Heading variant="h4" style={{ margin: 0, color: 'var(--hs-charcoal)' }}>HubSpot AI Developer Challenge</Heading>
          </Flex>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="layout-main">
        <Stack gap="large" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <Flex gap="large" align="start" style={{ flexWrap: 'wrap' }}>
            {/* Main Column */}
            <Box style={{ flex: '1 1 400px', minWidth: 0 }}>
              <Stack gap="large">
                <Box>
                  <Playground />
                </Box>

                <Box style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                  <ContactFormWithFeedback />
                </Box>
              </Stack>
            </Box>

            {/* Sidebar Column */}
            <Box style={{ flex: '0 0 350px' }}>
              <Box style={{ position: 'sticky', top: '24px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <CrmSidebar />
              </Box>
            </Box>
          </Flex>
        </Stack>
      </main>
    </div>
  );
}

export default App;
