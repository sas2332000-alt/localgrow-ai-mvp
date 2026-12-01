import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { businessName, category, topic, location, language, tone, mode, goal } = body;
    const isPlanner = mode === "planner";
    const planGoal = goal || "Grow local business & customer visits";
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

    const prompt = isPlanner
      ? `Create a detailed 30-day marketing action plan in ${lang} for business "${shop}" (category: ${category || 'Retail'}, location: ${loc}, goal: ${planGoal}, tone: ${style}).
organize it clearly into Week 1, Week 2, Week 3, and Week 4 with practical daily/weekly marketing ideas, local promotions, WhatsApp/Instagram content ideas, and customer retention steps. Return plain text or markdown clearly.`
      : `Write engaging social media content in ${lang} for business "${shop}" (category: ${category || "Retail"}, topic: ${item}, tone: ${style}).
Return ONLY valid JSON with exact non-empty keys:      
- "hook": catchy opening line
- "reelScript": a complete 15-30 second short Instagram/YouTube Reel script with scene/voiceover lines in ${lang}
- "caption": engaging post caption in ${lang}
- "hashtags": a single string of 5 relevant hashtags separated by spaces`;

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
        if (isPlanner) {
          return NextResponse.json({
            plan: rawText,
            result: {plan: rawText, text: rawText },
          });
        }
        const cleaned = rawText
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        let parsed: any = {};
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

        const hookText =
          parsed.hook || parsed.reel_hook || `${item} - ${shop} (${loc})`;
        const captionText =
          parsed.caption || parsed.post_caption || `${item} available at ${shop}, ${loc}.`;
        const rawScript =
          parsed.reelScript ||
          parsed.reel_script ||
          parsed.script ||
          parsed.videoScript ||
          '';
        const finalReelScript =
          String(rawScript).trim() ||
          `[0-3s] ${hookText}\n[3-12s] ${shop}, ${loc} madhil latest ${item} chi style aani quality dakhva.\n[12-15s] ${captionText}`;

        const finalHashtags = Array.isArray(parsed.hashtags)
          ? parsed.hashtags.join(' ')
          : parsed.hashtags ||
            `#${shop.replace(/\s+/g, '')} #${loc.replace(/\s+/g, '')} #${item.replace(/\s+/g, '')} #ReelIndia #ShopLocal`;

        return NextResponse.json({
          result: {
            hook: hookText,
            reelScript: finalReelScript,
            caption: captionText,
            hashtags: finalHashtags,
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
