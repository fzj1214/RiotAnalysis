import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

const getClient = () => {
  const region = process.env.AWS_REGION || 'us-east-1';
  return new BedrockRuntimeClient({ region });
};

export async function invokeClaudeMessages(modelId: string, prompt: string) {
  const client = getClient();
  const body = {
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 512,
    temperature: 0.7,
    messages: [
      {
        role: 'user',
        content: [{ type: 'text', text: prompt }],
      },
    ],
  };

  const command = new InvokeModelCommand({
    modelId,
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(body),
  });

  const response = await client.send(command);
  const text = new TextDecoder('utf-8').decode(response.body as Uint8Array);
  const json = JSON.parse(text);
  // Anthropic messages response: { content: [{ type: 'text', text: '...' }], ... }
  const output = json?.content?.[0]?.text ?? text;
  return { raw: json, output };
}