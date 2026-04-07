
import { AnalyticsProvider, DashboardData } from './provider';

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, any> }) => void;
  }
}

export class PlausibleProvider implements AnalyticsProvider {
  private domain: string;
  private apiKey?: string;

  constructor(domain: string, src: string = 'https://plausible.io/js/script.js', apiKey?: string) {
    this.domain = domain;
    this.apiKey = apiKey;
    this.injectScript(domain, src);
  }

  private injectScript(domain: string, src: string): void {
    if (typeof window === 'undefined') return;
    const scriptId = 'plausible-analytics-script';
    if (document.getElementById(scriptId)) return;
    const script = document.createElement('script');
    script.id = scriptId;
    script.defer = true;
    script.setAttribute('data-domain', domain);
    script.src = src;
    document.head.appendChild(script);
  }

  track(eventName: string, payload?: Record<string, any>): void {
    if (typeof window !== 'undefined' && window.plausible) {
      window.plausible(eventName, { props: payload });
    }
  }

  async getDashboardData(): Promise<DashboardData> {
    if (!this.apiKey) throw new Error('Plausible API Key missing');

    const headers = { Authorization: `Bearer ${this.apiKey}` };
    const baseUrl = `https://plausible.io/api/v1/stats`;

    // Fetch aggregate stats
    const aggRes = await fetch(`${baseUrl}/aggregate?site_id=${this.domain}&period=30d&metrics=visitors,events`, { headers });
    const aggData = await aggRes.json();

    // Fetch timeseries for the chart
    const seriesRes = await fetch(`${baseUrl}/timeseries?site_id=${this.domain}&period=30d`, { headers });
    const seriesData = await seriesRes.json();

    // Fetch specific events for app opens and installs
    const breakRes = await fetch(`${baseUrl}/breakdown?site_id=${this.domain}&period=30d&property=event:name`, { headers });
    const breakData = await breakRes.json();

    const appOpens = breakData.results?.find((r: any) => r.name === 'open_app')?.visitors || 0;
    const pwaInstalls = breakData.results?.find((r: any) => r.name === 'install_pwa')?.visitors || 0;
    const totalVisitors = aggData.results?.visitors?.value || 0;

    return {
      totalVisitors,
      appOpens,
      pwaInstalls,
      conversionRate: totalVisitors > 0 ? (appOpens / totalVisitors) * 100 : 0,
      visitorHistory: seriesData.results.map((r: any) => ({
        date: r.date,
        value: r.visitors
      }))
    };
  }
}
