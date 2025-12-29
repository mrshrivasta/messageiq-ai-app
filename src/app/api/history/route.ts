import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { analysis, sessionId } = body;

    const { data, error } = await supabase
      .from('analysis_history')
      .insert({
        original_text: analysis.original_text,
        tone: analysis.tone,
        tone_confidence: analysis.tone_confidence,
        sentiment_score: analysis.sentiment_score,
        sentiment_label: analysis.sentiment_label,
        emotional_risk: analysis.emotional_risk,
        clarity_verdict: analysis.clarity_feedback?.verdict,
        clarity_explanation: analysis.clarity_feedback?.explanation,
        risk_warning: analysis.risk_warning,
        risky_words: analysis.risky_words,
        keywords: analysis.keywords,
        summary: analysis.summary,
        language_detected: analysis.language?.detected,
        language_code: analysis.language?.code,
        language_confidence: analysis.language?.confidence,
        entities: analysis.entities,
        rewritten_professional: analysis.rewritten_versions?.professional,
        rewritten_friendly: analysis.rewritten_versions?.friendly,
        rewritten_neutral: analysis.rewritten_versions?.neutral,
        rewritten_assertive: analysis.rewritten_versions?.assertive,
        rewritten_empathetic: analysis.rewritten_versions?.empathetic,
        session_id: sessionId
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error saving history:', error);
    return NextResponse.json(
      { error: 'Failed to save analysis history' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get('sessionId');
    const limit = parseInt(searchParams.get('limit') || '20');

    let query = supabase
      .from('analysis_history')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (sessionId) {
      query = query.eq('session_id', sessionId);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analysis history' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('analysis_history')
      .delete()
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting history:', error);
    return NextResponse.json(
      { error: 'Failed to delete analysis' },
      { status: 500 }
    );
  }
}
