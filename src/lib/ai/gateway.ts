
export interface AIProvider {
  name: string;
  priority: number;
  isAvailable: boolean;
  generateText(prompt: string): Promise<string>;
}

export class MultiProviderAIGateway {
  private providers: AIProvider[] = [];

  registerProvider(provider: AIProvider) {
    this.providers.push(provider);
    this.providers.sort((a, b) => a.priority - b.priority);
  }

  async generateTextWithFailover(prompt: string): Promise<{ text: string; providerName: string }> {
    const availableProviders = this.providers.filter(p => p.isAvailable);
    if (availableProviders.length === 0) {
      throw new Error('ALL_AI_PROVIDERS_UNAVAILABLE');
    }

    for (const provider of availableProviders) {
      try {
        const text = await provider.generateText(prompt);
        return { text, providerName: provider.name };
      } catch (err) {
        console.warn(`AI Provider ${provider.name} failed, failing over...`);
      }
    }

    throw new Error('ALL_AI_PROVIDERS_FAILED');
  }

  getProvidersCount(): number {
    return this.providers.length;
  }
}
