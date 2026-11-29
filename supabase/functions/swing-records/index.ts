import { withSupabase } from 'npm:@supabase/server@1'

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export default {
  fetch: withSupabase({ auth: 'user' }, async (req, ctx) => {
    if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

    const userId = ctx.userClaims?.sub
    if (typeof userId !== 'string' || ctx.userClaims?.is_anonymous !== true) {
      return json({ error: 'Anonymous sign-in required' }, 401)
    }

    let body: Record<string, unknown>
    try {
      body = await req.json()
    } catch {
      return json({ error: 'Invalid JSON' }, 400)
    }

    if (body.action === 'list') {
      const { data, error } = await ctx.supabaseAdmin
        .from('swing_records')
        .select('distance_m, posture_score, swing_timing, score, created_at')
        .order('score', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(5)

      if (error) return json({ error: 'Could not load shared records' }, 500)
      return json({ records: data ?? [] })
    }

    if (body.action !== 'record') return json({ error: 'Unknown action' }, 400)

    const integerInRange = (value: unknown, min: number, max: number) =>
      Number.isInteger(value) && Number(value) >= min && Number(value) <= max

    if (
      !integerInRange(body.distance_m, 0, 200) ||
      !integerInRange(body.posture_score, 0, 100) ||
      !integerInRange(body.score, 0, 100) ||
      !integerInRange(body.swing_speed_kmh, 0, 200) ||
      !integerInRange(body.launch_angle, 0, 60) ||
      !['빠름', '양호'].includes(String(body.swing_timing))
    ) {
      return json({ error: 'Invalid swing record' }, 400)
    }

    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)
    const { count, error: countError } = await ctx.supabaseAdmin
      .from('swing_records')
      .select('id', { count: 'exact', head: true })
      .eq('player_id', userId)
      .gte('created_at', today.toISOString())

    if (countError) return json({ error: 'Could not save shared record' }, 500)
    if ((count ?? 0) >= 50) return json({ error: 'Daily sharing limit reached' }, 429)

    const { error } = await ctx.supabaseAdmin.from('swing_records').insert({
      player_id: userId,
      distance_m: body.distance_m,
      posture_score: body.posture_score,
      swing_timing: body.swing_timing,
      score: body.score,
      swing_speed_kmh: body.swing_speed_kmh,
      launch_angle: body.launch_angle,
    })

    if (error) return json({ error: 'Could not save shared record' }, 500)
    return json({ ok: true }, 201)
  }),
}

