import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessName, category, topic, location, language, tone } = body;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: '[LIVE-V3] Server par GEMINI_API_KEY missing hai.' },
        { status: 500 }
      );
    }

    const shop = businessName || 'Our Shop';
    const loc = location || 'India';
    const lang = language || 'English';
    const item = topic || 'New Collection';
    const style = tone || 'Friendly';

    const systemPrompt = `You are a hyper-local social media copywriter for Indian small businesses.
Generate completely original, fresh, engaging social media content in ${lang} for:
- Business Name: ${shop}
- Category: ${category || 'Retail'}
- Product / Offer / Topic to promote: ${item}
- City / Town: ${loc}
- Tone: ${style}

CRITICAL RULES:
1. Write specifically about "${item}"—do NOT use generic filler.
2. Return ONLY valid JSON with exact keys: "hook", "reelScript", "caption", "hashtags".
3. "hashtags" must be a single string of 5 relevant hashtags separated by spaces.
4. Do not wrap in markdown code fences.`;

    let candidateModels = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-2.0-flash-lite',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
    ];

    try {
      const listRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
      );
      if (listRes.ok) {
        const listData = await listRes.json();
        const available = (listData.models || [])
          .filter(
            (m: any) =>
              Array.isArray(m.supportedGenerationMethods) &&
              m.supportedGenerationMethods.includes('generateContent') &&
              typeof m.name === 'string' &&
              m.name.toLowerCase().includes('gemini')
          )
          .map((m: any) => m.name.replace('models/', ''));

        if (available.length > 0) {
          const sorted = [
            ...available.filter((n: string) => n.includes('flash')),
            ...available.filter((n: string) => !n.includes('flash')),
          ];
          candidateModels = Array.from(new Set([...sorted, ...candidateModels]));
        }
      }
    } catch {}

    let data: any = null;
    let lastError = 'Google API rejected the request';

    for (const model of candidateModels.slice(0, 6)) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: systemPrompt }] }],
            }),
            signal: controller.signal,
          }
        );

        data = await response.json();
        if (response.ok) {
          lastError = '';
          break;
        }
        lastError = `${model}: ${data?.error?.message || response.status}`;
      } catch (e: any) {
        lastError =
          e?.name === 'AbortError'
            ? `${model} timed out`
            : e?.message || lastError;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    if (lastError) {
      return NextResponse.json(
        { error: `[LIVE-V3] AI Error (${lastError})` },
        { status: 500 }
      );
    }

    const rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
    const cleanedText = rawText
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed: any;
    try {
      parsed = JSON.parse(cleanedText);
    } catch {
      parsed = {
        hook: `${item} at ${shop}, ${loc}!`,
        reelScript: cleanedText,
        caption: cleanedText,
        hashtags: `#${shop.replace(/\s+/g, '')} #${loc.replace(/\s+/g, '')} #LocalBusiness`,
      };
    }

    return NextResponse.json({
      result: {
        hook: parsed.hook || '',
        reelScript: parsed.reelScript || '',
        caption: parsed.caption || '',
        hashtags: Array.isArray(parsed.hashtags)
          ? parsed.hashtags.join(' ')
          : parsed.hashtags || '',
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: `[LIVE-V3] ${err?.message || 'Unexpected server error'}` },
      { status: 500 }
    );
  }
}
