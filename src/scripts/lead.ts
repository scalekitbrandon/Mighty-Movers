// Sends a lead form as JSON to every endpoint in the form's data-endpoints
// (GHL inbound webhook + the client's Base44 CRM function), then redirects to
// the form's thank-you page. Forms opt in with data-lead and carry their
// settings as data attributes (see QuoteForm). Both endpoints accept
// cross-origin POSTs, so no server function is needed.
//
// Each lead also carries:
//   lead_id        a unique id, also sent to GA4 with the generate_lead event,
//                  so a CRM record can be matched to its GA4 conversion
//   attribution    where the visitor came from (see Attribution.astro):
//                  lead_source, utm_*, click ids, referrer, landing pages
//   ga_client_id / ga_session_id  the visitor's GA4 ids, so the CRM can report
//                  a booked job back to GA4 (Measurement Protocol) later

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

type Touch = Record<string, string | undefined>;

function readTouches(): { first: Touch; last: Touch } {
  try {
    const saved = JSON.parse(localStorage.getItem('mm_attr') || 'null');
    if (saved?.first && saved?.last) return saved;
  } catch { /* storage blocked */ }
  return { first: {}, last: {} };
}

function host(url = '') {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

/** Plain-English channel for the CRM, e.g. "Google Ads", "Organic Search", "Direct". */
function channel(t: Touch): string {
  const src = (t.utm_source || '').toLowerCase();
  const med = (t.utm_medium || '').toLowerCase();
  const camp = (t.utm_campaign || '').toLowerCase();
  const paid = /(cpc|ppc|paid|ads?|display|cpm)/.test(med);
  if (t.gclid || t.gbraid || t.wbraid || (src === 'google' && paid)) return 'Google Ads';
  if (t.msclkid || (src === 'bing' && paid)) return 'Microsoft Ads';
  if (/(gbp|gmb|business[_ -]?profile|maps)/.test(med + ' ' + camp)) return 'Google Business Profile';
  if (t.fbclid || /(facebook|instagram|meta|fb|ig)/.test(src)) return paid ? 'Facebook/Instagram Ads' : 'Facebook/Instagram';
  if (t.ttclid || src === 'tiktok') return paid ? 'TikTok Ads' : 'TikTok';
  if (src) return `${t.utm_source}${t.utm_medium ? ` / ${t.utm_medium}` : ''}`;
  const ref = host(t.referrer);
  if (!ref) return 'Direct';
  if (/(^|\.)(google|bing|yahoo|duckduckgo|ecosia|brave)\./.test(ref)) return 'Organic Search';
  if (/(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)/.test(ref)) return 'AI Search';
  if (/(facebook|instagram|tiktok|linkedin|youtube|pinterest|twitter|x)\.com$|^t\.co$|lnkd\.in/.test(ref)) return 'Social';
  if (/yelp\.com|nextdoor\.com|angi\.com|thumbtack\.com|bark\.com/.test(ref)) return `Directory (${ref})`;
  return `Referral (${ref})`;
}

function cookie(name: RegExp) {
  const m = document.cookie.split('; ').find((c) => name.test(c.split('=')[0]));
  return m ? decodeURIComponent(m.slice(m.indexOf('=') + 1)) : '';
}

function gaIds() {
  // _ga = GA1.1.<random>.<timestamp>  → client id "<random>.<timestamp>"
  const ga = cookie(/^_ga$/).split('.');
  const client = ga.length >= 4 ? `${ga[2]}.${ga[3]}` : '';
  // _ga_<STREAM> = GS1.1.<session>.… (older) or GS2.1.s<session>$o…$… (newer)
  const s = cookie(/^_ga_[A-Z0-9]+$/);
  const session = (s.match(/^GS2\.\d\.s(\d+)/) || s.match(/^GS1\.\d\.(\d+)/) || [])[1] || '';
  return { ga_client_id: client, ga_session_id: session };
}

function attribution() {
  const { first, last } = readTouches();
  const pick = (t: Touch, k: string) => t[k] || '';
  return {
    lead_source: channel(last),
    first_touch_source: channel(first),
    utm_source: pick(last, 'utm_source'),
    utm_medium: pick(last, 'utm_medium'),
    utm_campaign: pick(last, 'utm_campaign'),
    utm_term: pick(last, 'utm_term'),
    utm_content: pick(last, 'utm_content'),
    gclid: pick(last, 'gclid') || pick(last, 'gbraid') || pick(last, 'wbraid'),
    fbclid: pick(last, 'fbclid'),
    msclkid: pick(last, 'msclkid'),
    referrer: pick(last, 'referrer'),
    landing_page: pick(last, 'landing_page'),
    first_landing_page: pick(first, 'landing_page'),
    first_visit_at: pick(first, 'at'),
    ...gaIds(),
  };
}

function newId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function payload(form: HTMLFormElement, leadId: string) {
  const data: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value === 'string' && key !== 'website') data[key] = value.trim();
  });
  const [first = '', ...rest] = (data.name ?? '').split(/\s+/);
  return {
    ...data,
    first_name: first,
    last_name: rest.join(' '),
    form_name: form.dataset.formName ?? 'Website form',
    page_url: location.href,
    submitted_at: new Date().toISOString(),
    lead_id: leadId,
    ...attribution(),
  };
}

/** GA4 conversion with the same lead_id the CRM stores. No personal data is sent. Waits ≤ 600 ms. */
function trackLead(leadId: string, body: Record<string, string>) {
  return new Promise<void>((done) => {
    if (typeof window.gtag !== 'function') return done();
    const t = setTimeout(done, 600);
    window.gtag('event', 'generate_lead', {
      lead_id: leadId,
      form_name: body.form_name,
      lead_source: body.lead_source,
      move_type: body.move_type || '',
      event_callback: () => { clearTimeout(t); done(); },
    });
  });
}

export function wireLeadForms() {
  // Both form components call this; the flag keeps a form from sending twice.
  document.querySelectorAll<HTMLFormElement>('form[data-lead]:not([data-wired])').forEach((form) => {
    form.dataset.wired = '';
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const error = form.querySelector<HTMLElement>('.lead-error');
    const { success = '/thank-you/' } = form.dataset;
    const endpoints = (form.dataset.endpoints || '').split(/\s+/).filter(Boolean);

    // The submit event only fires after the browser's required-field checks pass.
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (button?.disabled) return;
      // Honeypot: people never see the "website" field, bots fill it in.
      if ((form.elements.namedItem('website') as HTMLInputElement | null)?.value) {
        location.assign(success);
        return;
      }
      if (button) button.disabled = true;
      if (error) error.hidden = true;
      const leadId = newId();
      const body = payload(form, leadId);
      const json = JSON.stringify(body);
      // Send to every endpoint at once; the lead counts as received if any of them accepts it,
      // so a CRM that is down or misconfigured never blocks the customer.
      const results = await Promise.allSettled(
        endpoints.map((url) =>
          fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: json, keepalive: true })
            .then((res) => { if (!res.ok) throw new Error(`${url} returned ${res.status}`); }),
        ),
      );
      if (results.some((r) => r.status === 'fulfilled')) {
        await trackLead(leadId, body);
        location.assign(success);
      } else {
        if (error) error.hidden = false;
        if (button) button.disabled = false;
      }
    });
  });
}
