import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      businessName,
      category,
      topic,
      location,
      language,
      tone,
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Server par GEMINI_API_KEY missing hai.' },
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
1. Write specifically about "${item}"—do NOT use generic weekend arrival filler if the user asked about a specific product or offer.
2. Return ONLY valid JSON with exact keys: "hook", "reelScript", "caption", "hashtags".
3. "hashtags" must be a single string of 5 relevant hashtags separated by spaces.
4. Do not wrap in markdown code fences.`;

    const models = [
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
      'gemini-2.5-pro',
      'gemma-3-27b-it',
    ];

    let data: any = null;
    let lastError = 'Google API rejected the request';

    for (const model of models) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);
      try {
        const bodyPayload: any = {
          contents: [{ parts: [{ text: systemPrompt }] }],
        };
        if (model.includes('2.5')) {
          bodyPayload.generationConfig = {
            thinkingConfig: { thinkingBudget: 0 },
          };
        }

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(bodyPayload),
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
        { error: `AI Error (${lastError})` },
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
      { error: err?.message || 'Unexpected server error' },
      { status: 500 }
    );
  }
}
