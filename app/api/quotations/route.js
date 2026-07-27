import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseEnv } from '@/lib/supabase/env';

export const runtime = 'nodejs';

function clean(value, max = 500) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (body.website) return NextResponse.json({ ok: true });

    const name = clean(body.name, 120);
    const business = clean(body.business, 160);
    const email = clean(body.email, 200).toLowerCase();
    const phone = clean(body.phone, 50);
    const service = clean(body.service, 160);
    const budget = clean(body.budget, 100);
    const details = clean(body.details, 3000);
    const locale = ['lo', 'th', 'en'].includes(body.locale) ? body.locale : 'lo';

    if (!name || !business || !email || !phone || !service || !details || !email.includes('@')) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    const { url, anonKey, configured } = getSupabaseEnv();
    if (!configured) {
      return NextResponse.json({ error: 'Customer system is not configured yet.' }, { status: 503 });
    }

    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const customerId = crypto.randomUUID();
    const quotationId = crypto.randomUUID();
    const messageId = crypto.randomUUID();

    const customer = {
      id: customerId, name, business_name: business, email, phone,
      preferred_locale: locale, source: 'website', status: 'lead'
    };
    const quotation = {
      id: quotationId, customer_id: customerId, service, budget_range: budget,
      requirements: details, status: 'new'
    };
    const message = {
      id: messageId, customer_id: customerId, quotation_id: quotationId,
      name, email, phone, subject: `Quotation request: ${service}`,
      message: details, status: 'unread'
    };

    const customerResult = await supabase.from('customers').insert(customer);
    if (customerResult.error) throw customerResult.error;
    const quotationResult = await supabase.from('quotations').insert(quotation);
    if (quotationResult.error) throw quotationResult.error;
    const messageResult = await supabase.from('contact_messages').insert(message);
    if (messageResult.error) throw messageResult.error;

    return NextResponse.json({ ok: true, reference: quotationId.slice(0, 8).toUpperCase() }, { status: 201 });
  } catch (error) {
    console.error('Quotation API error:', error);
    return NextResponse.json({ error: 'Unable to save your request. Please try again.' }, { status: 500 });
  }
}
