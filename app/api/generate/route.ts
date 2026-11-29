import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { mode, prompt, businessName, category, city, language, tone, goal } = body;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key missing hai! .env.local file mein GEMINI_API_KEY daalo.' },
        { status: 500 }
      );
    }

    let systemPrompt = '';

    if (mode === 'planner') {
      systemPrompt = `You are an expert AI Marketing Manager for local Indian businesses.
Create a short, crisp 4-week (30-day) marketing action plan for:
- Business Name: ${businessName || 'Local Shop'}
- Category: ${category || 'Retail'}
- Location: ${city || 'Gargoti'}, Maharashtra
- Main Goal: ${goal || 'Increase shop walk-ins'}
- Language: ${language || 'Marathi'}

Keep each week to 2-3 short bullet points (Week 1, Week 2, Week 3, Week 4). Include 1 Reel idea and 1 WhatsApp/Store offer per week. Do not use markdown bold stars (**), keep plain clean text.`;
    } else if (mode === 'poster') {
      systemPrompt = `You are a graphic copywriter for local Indian shop posters and banners.
Create punchy, short poster text for:
- Business Name: ${businessName || 'Local Shop'}
- Category: ${category || 'Retail'}
- Location: ${city || 'Gargoti'}
- Offer/Occasion: ${prompt || 'Grand Sale'}
- Language: ${language || 'Marathi'}

Return ONLY a valid JSON object (no markdown, no backticks) with these exact 4 keys:
{
  "badge": "2-3 word top badge like LIMITED TIME OFFER or DHAMAKA SALE",
  "headline": "Short 3-5 word bold main offer headline (e.g., FLAT 20% OFF or नवीन कलेक्शन आलंय!)",
  "subtext": "1 short catchy line describing the products or deal (max 12 words)",
  "cta": "Short call-to-action like आजच भेट द्या! or Visit Today!"
}`;
    } else {
      systemPrompt = `You are an expert AI Marketing Manager for local Indian businesses.
Generate high-converting social media content for:
- Business Name: ${businessName || 'Local Shop'}
- Category: ${category || 'Retail'}
- Location: ${city || 'Gargoti'}, Maharashtra
- Topic/Offer: ${prompt || 'Weekend Offer'}
- Language: ${language || 'Marathi'}
- Tone: ${tone || 'Friendly'}

Return ONLY a valid JSON object (no markdown, no backticks) with these exact 4 keys:
{
  "hook": "A catchy 1-line opening hook for an Instagram Reel",
  "script": "A short, engaging 20-30 second spoken reel script",
  "caption": "An attractive Instagram/WhatsApp caption with call-to-action",
  "hashtags": "8-10 relevant local and niche hashtags"
}`;
    }

    const models = [
      'gemini-3.0-flash',
      'gemma-3-27b-it',
      'gemini-2.5-flash',
      'gemini-2.5-flash-lite',
    ];

    let data: any = null;
    let lastError = 'Google API rejected the request';

    for (const model of models) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);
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
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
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
        lastError = data?.error?.message || lastError;
      } catch (e: any) {
        lastError = e?.name === 'AbortError' ? `${model} timed out` : e?.message || lastError;
      } finally {
        clearTimeout(timeoutId);
      }
    }

    if (lastError) {
      const shop = businessName || 'Our Store';
      const loc = city || 'Gargoti';
      if (mode === 'planner') {
        return NextResponse.json({
          plan: `Week 1: Announce ${shop} Weekend New Arrivals on WhatsApp Status & Instagram Reels.\nWeek 2: Share customer lookbook & festive styling tips in ${loc}.\nWeek 3: Run limited-time bundle offer for repeat buyers.\nWeek 4: Collect Google Reviews & share top-selling outfits.`,
        });
      }
      return NextResponse.json({
        result: {
          hook:
            language === 'Marathi'
              ? `✨ ${loc} मध्ये खास वीकेंड न्यू अरायव्हल्स फक्त ${shop} येथे!`
              : `✨ Fresh Weekend New Arrivals now live at ${shop}, ${loc}!`,
          script:
            language === 'Marathi'
              ? `नमस्कार ${loc}कर! या वीकेंडला तुमच्या लूकला द्या नवा ट्रेंडी टच. ${shop} मध्ये आले आहेत एकदम लेटेस्ट कलेक्शन आणि खास ऑफर्स. आजच भेट द्या!`
              : `Hey ${loc}! Upgrade your weekend style with the latest collection at ${shop}. Trendy styles, great fit, and special weekend deals waiting for you. Visit us today!`,
          caption:
            language === 'Marathi'
              ? `🔥 नवीन कलेक्शन आले आहे! आजच ${shop} (${loc}) ला भेट द्या आणि तुमचा आवडता लूक निवडा. 🛍️✨`
              : `🔥 New arrivals just dropped at ${shop}, ${loc}! Drop by this weekend and grab your favorites before they sell out. 🛍️✨`,
          hashtags: `#${loc.replace(/\s+/g, '')} #${shop.replace(/\s+/g, '')} #NewArrivals #LocalBusiness #FashionStore`,
        },
      });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (mode === 'planner') {
      if (!rawText) {
        return NextResponse.json({ error: 'Empty plan received from AI.' }, { status: 500 });
      }
      return NextResponse.json({ plan: rawText });
    }

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({
        result: {
          hook: 'Special Offer!',
          script: rawText,
          caption: `${businessName} - ${city}`,
          hashtags: `#${(city || 'Local').replace(/\s+/g, '')} #LocalBusiness`,
        },
      });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ result: parsed });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ error: `Server Error: ${msg}` }, { status: 500 });
  }
}