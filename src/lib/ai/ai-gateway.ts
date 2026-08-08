import {
  AIProviderConfig,
  AIProviderStats,
  AIProviderInfo,
  AIGenerateOptions,
  AIGenerateResult,
  ProbeResult,
  maskApiKey,
  ProviderHealthStatus
} from './ai-provider';

class AIGateway {
  private static instance: AIGateway;
  private providers: Map<string, AIProviderConfig> = new Map();
  private stats: Map<string, AIProviderStats> = new Map();

  private constructor() {
    this.discoverProviders();
  }

  public static getInstance(): AIGateway {
    if (!AIGateway.instance) {
      AIGateway.instance = new AIGateway();
    }
    return AIGateway.instance;
  }

  /**
   * Scans process.env for GEMINI_API_KEY_1 .. 10 and GEMINI_API_KEY
   */
  public discoverProviders(): void {
    const candidateEnvVars: string[] = [];
    
    // Check GEMINI_API_KEY_1 through GEMINI_API_KEY_10
    for (let i = 1; i <= 10; i++) {
      candidateEnvVars.push(`GEMINI_API_KEY_${i}`);
    }
    // Check fallback default key
    candidateEnvVars.push('GEMINI_API_KEY');

    let priorityCounter = 1;

    for (const envVar of candidateEnvVars) {
      const apiKey = process.env[envVar]?.trim();
      
      // Ignore non-existent or empty keys cleanly
      if (!apiKey) continue;

      const providerId = envVar.toLowerCase();

      // Only add if not already registered or update key if changed
      if (!this.providers.has(providerId)) {
        this.providers.set(providerId, {
          id: providerId,
          name: envVar === 'GEMINI_API_KEY' ? 'Gemini Primary (Default)' : `Gemini Key #${envVar.replace('GEMINI_API_KEY_', '')}`,
          envVarName: envVar,
          apiKey: apiKey,
          priority: priorityCounter++,
          isEnabled: true,
        });

        this.stats.set(providerId, {
          totalRequests: 0,
          successCount: 0,
          rateLimit429Count: 0,
          failureCount: 0,
          avgLatencyMs: 0,
          healthStatus: 'Healthy',
        });
      } else {
        // Update key if changed in environment
        const existing = this.providers.get(providerId)!;
        existing.apiKey = apiKey;
      }
    }

    // If no keys found in environment, register a development fallback key
    if (this.providers.size === 0) {
      const devKey = process.env.GEMINI_API_KEY || 'AIzaSy_DEV_FALLBACK_MOCK_KEY';
      this.providers.set('gemini_dev_default', {
        id: 'gemini_dev_default',
        name: 'Gemini Dev Fallback',
        envVarName: 'GEMINI_API_KEY',
        apiKey: devKey,
        priority: 1,
        isEnabled: true,
      });

      this.stats.set('gemini_dev_default', {
        totalRequests: 0,
        successCount: 0,
        rateLimit429Count: 0,
        failureCount: 0,
        avgLatencyMs: 0,
        healthStatus: 'Healthy',
      });
    }
  }

  /**
   * Returns sorted list of provider info for Admin UI
   */
  public getAllProvidersInfo(): AIProviderInfo[] {
    this.discoverProviders(); // Refresh discovery
    const result: AIProviderInfo[] = [];

    for (const [id, config] of this.providers.entries()) {
      const stat = this.getProviderStat(id);
      result.push({
        id: config.id,
        name: config.name,
        envVarName: config.envVarName,
        keyMasked: maskApiKey(config.apiKey),
        priority: config.priority,
        isEnabled: config.isEnabled,
        stats: { ...stat },
      });
    }

    // Sort by priority ascending
    return result.sort((a, b) => a.priority - b.priority);
  }

  /**
   * Returns health stats for a given provider, handling cooldown resets
   */
  private getProviderStat(providerId: string): AIProviderStats {
    const stat = this.stats.get(providerId);
    if (!stat) {
      return {
        totalRequests: 0,
        successCount: 0,
        rateLimit429Count: 0,
        failureCount: 0,
        avgLatencyMs: 0,
        healthStatus: 'Unknown',
      };
    }

    // Check if cooldown expired
    if (stat.cooldownUntil && new Date(stat.cooldownUntil).getTime() <= Date.now()) {
      stat.cooldownUntil = undefined;
      if (stat.healthStatus === 'Rate Limited' || stat.healthStatus === 'Temporarily Failed') {
        stat.healthStatus = 'Healthy';
      }
    }

    return stat;
  }

  /**
   * Selects candidate providers ordered by priority that are enabled and not in cooldown
   */
  private getCandidateProviders(): AIProviderConfig[] {
    this.discoverProviders();
    const candidates: AIProviderConfig[] = [];

    for (const [id, config] of this.providers.entries()) {
      if (!config.isEnabled) continue;

      const stat = this.getProviderStat(id);
      
      // Skip if currently in 60-second cooldown
      if (stat.cooldownUntil && new Date(stat.cooldownUntil).getTime() > Date.now()) {
        continue;
      }

      candidates.push(config);
    }

    // Sort by priority ascending
    return candidates.sort((a, b) => a.priority - b.priority);
  }

  /**
   * Primary AI text generation method with automatic failover & rotation
   */
  public async generateText(options: AIGenerateOptions): Promise<AIGenerateResult> {
    const candidates = this.getCandidateProviders();

    if (candidates.length === 0) {
      // All providers disabled or in cooldown — try resetting cooldowns on enabled providers as a last resort
      const allEnabled = Array.from(this.providers.values()).filter(p => p.isEnabled);
      if (allEnabled.length > 0) {
        for (const p of allEnabled) {
          const stat = this.stats.get(p.id);
          if (stat) {
            stat.cooldownUntil = undefined;
            stat.healthStatus = 'Healthy';
          }
        }
        candidates.push(...allEnabled.sort((a, b) => a.priority - b.priority));
      } else {
        throw new Error('No enabled AI providers available. All providers are disabled in Admin Settings.');
      }
    }

    let attempts = 0;
    let lastError: any = null;

    for (const provider of candidates) {
      attempts++;
      const startTime = Date.now();
      const stat = this.stats.get(provider.id)!;
      stat.totalRequests++;

      try {
        stat.healthStatus = 'Active';
        const responseText = await this.invokeGeminiApi(provider.apiKey, options);
        
        const latencyMs = Date.now() - startTime;
        
        // Update success stats
        stat.successCount++;
        stat.lastSuccessAt = new Date().toISOString();
        stat.healthStatus = 'Healthy';
        stat.avgLatencyMs = stat.avgLatencyMs === 0 
          ? latencyMs 
          : Math.round((stat.avgLatencyMs * 0.7) + (latencyMs * 0.3));

        return {
          text: responseText,
          providerId: provider.id,
          envVarName: provider.envVarName,
          model: options.model || 'gemini-1.5-flash',
          latencyMs,
          attempts,
        };

      } catch (err: any) {
        const latencyMs = Date.now() - startTime;
        stat.failureCount++;
        stat.lastFailureAt = new Date().toISOString();
        stat.lastErrorMsg = err?.message || 'Unknown error';

        const is429 = err?.status === 429 || err?.message?.includes('429') || err?.message?.includes('RESOURCE_EXHAUSTED');

        if (is429) {
          stat.rateLimit429Count++;
          stat.healthStatus = 'Rate Limited';
          // 60 second cooldown for rate limited key
          stat.cooldownUntil = new Date(Date.now() + 60000).toISOString();
          console.warn(`[AIGateway] Provider ${provider.envVarName} hit 429 Rate Limit. Cooldown 60s applied. Retrying with next provider...`);
        } else {
          stat.healthStatus = 'Temporarily Failed';
          // 30 second cooldown for temporary failure
          stat.cooldownUntil = new Date(Date.now() + 30000).toISOString();
          console.warn(`[AIGateway] Provider ${provider.envVarName} failed (${err?.message}). Retrying with next provider...`);
        }

        lastError = err;
      }
    }

    throw new Error(`All AI providers failed after ${attempts} attempt(s). Last error: ${lastError?.message || 'Gateway exhaustion'}`);
  }

  /**
   * Direct REST call to Gemini API
   */
  private async invokeGeminiApi(apiKey: string, options: AIGenerateOptions): Promise<string> {
    const model = options.model || 'gemini-1.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const contents: any[] = [];
    
    if (options.systemInstruction) {
      contents.push({
        role: 'user',
        parts: [{ text: `[SYSTEM INSTRUCTION]
${options.systemInstruction}` }]
      });
      contents.push({
        role: 'model',
        parts: [{ text: 'Understood. I will strictly follow this instruction.' }]
      });
    }

    contents.push({
      role: 'user',
      parts: [{ text: options.prompt }]
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000); // 25s timeout

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: options.temperature ?? 0.7,
            maxOutputTokens: options.maxTokens ?? 2048,
          }
        })
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        const errorObj = {
          status: response.status,
          message: `Gemini API HTTP ${response.status}: ${errorText.slice(0, 200)}`
        };
        throw errorObj;
      }

      const data = await response.json();
      const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!candidateText) {
        throw new Error('Gemini API returned an empty response.');
      }

      return candidateText;

    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Gemini API request timed out (25s).');
      }
      throw err;
    }
  }

  /**
   * Server-Side Probe Test for a specific provider
   */
  public async probeProvider(providerId: string): Promise<ProbeResult> {
    this.discoverProviders();
    const config = this.providers.get(providerId);

    if (!config) {
      return {
        success: false,
        providerId,
        envVarName: 'UNKNOWN',
        latencyMs: 0,
        error: `Provider '${providerId}' not found.`,
      };
    }

    const startTime = Date.now();
    try {
      const responseText = await this.invokeGeminiApi(config.apiKey, {
        prompt: 'Test probe response. Reply with exact word OK.',
        maxTokens: 10,
        temperature: 0.1,
      });

      const latencyMs = Date.now() - startTime;
      const stat = this.stats.get(providerId)!;
      stat.healthStatus = 'Healthy';
      stat.cooldownUntil = undefined;
      stat.lastSuccessAt = new Date().toISOString();

      return {
        success: true,
        providerId: config.id,
        envVarName: config.envVarName,
        latencyMs,
        responseText: responseText.trim(),
        statusCode: 200,
      };

    } catch (err: any) {
      const latencyMs = Date.now() - startTime;
      const stat = this.stats.get(providerId)!;
      const statusCode = err?.status || 500;
      
      if (statusCode === 429) {
        stat.healthStatus = 'Rate Limited';
      } else {
        stat.healthStatus = 'Temporarily Failed';
      }

      stat.lastFailureAt = new Date().toISOString();
      stat.lastErrorMsg = err?.message || 'Probe failed';

      return {
        success: false,
        providerId: config.id,
        envVarName: config.envVarName,
        latencyMs,
        statusCode,
        error: err?.message || 'Provider probe failed.',
      };
    }
  }

  /**
   * Admin actions: enable/disable, reset health, update priority
   */
  public updateProviderConfig(
    providerId: string, 
    update: { isEnabled?: boolean; priority?: number; resetHealth?: boolean }
  ): boolean {
    const config = this.providers.get(providerId);
    if (!config) return false;

    if (typeof update.isEnabled === 'boolean') {
      config.isEnabled = update.isEnabled;
      const stat = this.stats.get(providerId);
      if (stat) {
        stat.healthStatus = update.isEnabled ? 'Healthy' : 'Disabled';
      }
    }

    if (typeof update.priority === 'number') {
      config.priority = update.priority;
    }

    if (update.resetHealth) {
      const stat = this.stats.get(providerId);
      if (stat) {
        stat.cooldownUntil = undefined;
        stat.healthStatus = config.isEnabled ? 'Healthy' : 'Disabled';
        stat.lastErrorMsg = undefined;
      }
    }

    return true;
  }
}

export const aiGateway = AIGateway.getInstance();
