Please read the "Technical Assessment Details" PDF for the 2 Challenges that must be complete using n8n and the hubspot playground. 

#### How to execute 

## Challenge 1: n8n Workflow
1. Import the generated `n8n-workflow.json` into your local or cloud n8n instance.
2. In the "OpenAI" node, configure your OpenAI API credentials.
3. Activate the workflow and copy the **Production Webhook URL**.


## Challenge 2: React App Integration
1. Open the file `hubspot-playground/src/utils/mockApi.ts`.
2. Locate the constant `N8N_WEBHOOK_URL` and paste your webhook URL, like so:
   ```typescript
   export const N8N_WEBHOOK_URL = 'https://YOUR_WEBHOOK_URL/webhook/extract-transcript';
   ```
3. Open a terminal in the `hubspot-playground` folder and install dependencies:
   ```bash
   npm install
   ```
4. Start the application:
   ```bash
   npm run dev
   ```

### Testing the Application
- **Success State**: Click "Trigger Workflow Webhook Event". It will read a mock transcript locally, send it to your n8n webhook, parse the LLM's structured reply, and display the synced information exactly as required.
- **Error State**: Click "Force Error State". The app will deliberately fail at 60% with a "Timeout connecting to external service" alert, triggering the Danger layout and rendering a "Retry Sync" action button as designated by the mockup.
