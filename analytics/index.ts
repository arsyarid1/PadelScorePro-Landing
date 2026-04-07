
import { AnalyticsProvider, createProvider, DashboardData, MockProvider } from './provider';

class AnalyticsService {
  private provider: AnalyticsProvider | null = null;
  private isInitialized: boolean = false;

  async init() {
    if (this.isInitialized) return;
    try {
      this.provider = await createProvider();
      this.isInitialized = true;
    } catch (error) {
      console.error('[Analytics] Initialization failed:', error);
      // Fallback to mock on any error to prevent app crashes
      this.provider = new MockProvider();
      this.isInitialized = true;
    }
  }

  track(eventName: string, payload?: Record<string, any>) {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(`[Analytics] Event: ${eventName}`, payload);
    }
    if (this.provider) {
      this.provider.track(eventName, payload);
    }
  }

  async getDashboardData(): Promise<DashboardData> {
    if (!this.isInitialized) {
      await this.init();
    }
    
    if (!this.provider) {
      // Emergency fallback if provider is still null for some reason
      this.provider = new MockProvider();
    }
    
    return this.provider.getDashboardData();
  }
}

export const analytics = new AnalyticsService();
