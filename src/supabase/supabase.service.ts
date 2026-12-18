import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  readonly client: SupabaseClient;
  private readonly url: string;
  private readonly key: string;

  constructor() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_KEY;
    if (!url || !key) throw new Error('Supabase Key or url is missing');
    this.url = url;
    this.key = key;
    this.client = createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }

  async updateCurrentUser(accessToken: string, attributes: Record<string, unknown>) {
    const response = await fetch(`${this.url}/auth/v1/user`, {
      method: 'PUT',
      headers: {
        apikey: this.key,
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(attributes),
    });
    const result = await response.json();
    if (!response.ok) {
      const message = typeof result?.message === 'string'
        ? result.message
        : 'Supabase could not update the user';
      if (response.status === 401) throw new UnauthorizedException(message);
      throw new BadRequestException(message);
    }
    return result;
  }
}
