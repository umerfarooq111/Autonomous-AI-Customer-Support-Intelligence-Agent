import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApifyClient } from 'apify-client';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  constructor(private configService: ConfigService) {}

  detectPlatform(url: string): string {
    const urlLower = url.toLowerCase();
    if (urlLower.includes('facebook.com')) {
      return 'facebook';
    } else if (urlLower.includes('instagram.com')) {
      return 'instagram';
    } else if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) {
      return 'twitter/X';
    } else if (urlLower.includes('tiktok.com')) {
      return 'tiktok';
    }
    return 'unknown';
  }

  async extractComments(url: string): Promise<any[] | string> {
    const token = this.configService.get<string>('APIFY_API_TOKEN');
    if (!token) {
      this.logger.warn('APIFY_API_TOKEN not found in environment. Falling back to simulated/mock comments.');
      return 'Error';
    }

    try {
      // Initialize the official ApifyClient with maxRetries equivalent to 1
      const client = new ApifyClient({
        token,
        maxRetries: 1,
      });

      // Execute the facebook comment scraper actor
      const run = await client.actor('apify/facebook-comments-scraper').call({
        startUrls: [{ url }],
      });

      // Get the output data items from the default dataset
      const { items } = await client.dataset(run.defaultDatasetId).listItems();
      
      if (!items || items.length === 0) {
        this.logger.warn('Apify scraper returned no comments.');
        return 'error';
      }

      return items;
    } catch (error) {
      this.logger.warn(`Apify client error: ${error.message || error}`);
      return 'error';
    }
  }
}
