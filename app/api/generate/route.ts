import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessName, category, topic, location, language, tone } = body;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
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

    const prompt = `Write engaging social media content in ${lang} for business "${shop}" (category: ${category || 'Retail'}, location: ${loc}, tone: ${style}) promoting "${item}".
Return ONLY valid JSON with exact keys: "hook", "reelScript", "caption", "hashtags".
"hashtags" must be a single string of 5 relevant hashtags separated by spaces.`;

    let modelsToTry: string[] = [];

    try {
      const listResp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
      );
      if (listResp.ok) {
        const listJson = await listResp.json();
        modelsToTry = (listJson.models || [])
          .filter(
            (m: any) =>
              Array.isArray(m.supportedGenerationMethods) &&
              m.supportedGenerationMethods.includes('generateContent') &&
              typeof m.name === 'string' &&
              m.name.toLowerCase().includes('gemini')
          )
          .map((m: any) => m.name.replace('models/', ''));
      }
    } catch {}

    if (modelsToTry.length === 0) {
      modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash'];
    }

    // Prefer flash models first
    modelsToTry.sort((a, b) => {
      const aFlash = a.includes('flash') ? 0 : 1;
      const bFlash = b.includes('flash') ? 0 : 1;
      return aFlash - bFlash;
    });

    const errors: string[] = [];

    for (const model of modelsToTry.slice(0, 6)) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        const rawText =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
        const cleaned = rawText
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        let parsed: any;
        try {
          parsed = JSON.parse(cleaned);
        } catch {
          parsed = {
            hook: `${item} at ${shop}, ${loc}!`,
            reelScript: cleaned,
            caption: cleaned,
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
      }

      errors.push(`${model} (${res.status}): ${data?.error?.message || 'Failed'}`);
    }

    return NextResponse.json(
      { error: `AI Error: ${errors.join(' | ')}` },
      { status: 500 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Unexpected server error' },
      { status: 500 }
    );
  }
}
