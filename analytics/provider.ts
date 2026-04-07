
export interface DashboardData {
  totalVisitors: number;
  appOpens: number;
  pwaInstalls: number;
  conversionRate: number;
  visitorHistory: { date: string; value: number }[];
}

export interface AnalyticsProvider {
  /**
   * Tracks an event with an optional payload.
   */
  track(eventName: string, payload?: Record<string, any>): void;

  /**
   * Fetches summary data for the dashboard.
   */
  getDashboardData(): Promise<DashboardData>;
}

/**
 * Mock provider for local development or when no keys are provided.
 */
export class MockProvider implements AnalyticsProvider {
  track(eventName: string, payload?: Record<string, any>): void {
    console.debug(`[MockAnalytics] Event: ${eventName}`, payload);
  }

  async getDashboardData(): Promise<DashboardData> {
    // Generate some interesting looking dummy data
    const history = Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      value: Math.floor(Math.random() * 50) + 10
    }));

    return {
      totalVisitors: 1240,
      appOpens: 450,
      pwaInstalls: 89,
      conversionRate: 36.2,
      visitorHistory: history
    };
  }
}

/**
 * Dynamically imports and initializes the selected provider.
 */
export async function createProvider(): Promise<AnalyticsProvider | null> {
  const providerType = process.env.ANALYTICS_PROVIDER;

  if (providerType === 'plausible') {
    const { PlausibleProvider } = await import('./plausible');
    const domain = process.env.PLAUSIBLE_DOMAIN;
    const apiKey = process.env.PLAUSIBLE_API_KEY; 
    if (!domain) {
      console.warn('[Analytics] Plausible domain not configured. Falling back to Mock.');
      return new MockProvider();
    }
    return new PlausibleProvider(domain, process.env.PLAUSIBLE_SRC, apiKey);
  }

  if (providerType === 'umami') {
    const { UmamiProvider } = await import('./umami');
    const websiteId = process.env.UMAMI_WEBSITE_ID;
    const src = process.env.UMAMI_SRC;
    const apiKey = process.env.UMAMI_API_KEY;
    if (!websiteId || !src) {
      console.warn('[Analytics] Umami configuration missing. Falling back to Mock.');
      return new MockProvider();
    }
    return new UmamiProvider(websiteId, src, apiKey);
  }

  // Default to mock if nothing is specified to allow the UI to load
  return new MockProvider();
}
