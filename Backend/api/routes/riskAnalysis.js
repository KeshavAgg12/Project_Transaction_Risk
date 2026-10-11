import { Router } from 'express'

import { pool } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const [modelRes, histogramRes, rulesRes] = await Promise.all([
      pool.query(
        `SELECT version, model_type, trained_at, metrics, feature_importances
         FROM model_versions
         WHERE is_active = TRUE
         LIMIT 1`,
      ),
      pool.query(
        `SELECT LEAST(risk_score / 10, 9) AS bucket, COUNT(*) AS count
         FROM transactions
         GROUP BY 1
         ORDER BY 1`,
      ),
      pool.query(
        `SELECT reason_code, COUNT(*) AS count
         FROM transactions, jsonb_array_elements_text(reasons) AS reason_code
         GROUP BY reason_code
         ORDER BY count DESC`,
      ),
    ])

    const active = modelRes.rows[0] ?? null

    const countsByBucket = Object.fromEntries(histogramRes.rows.map((r) => [r.bucket, Number(r.count)]))
    const score_histogram = Array.from({ length: 10 }, (_, i) => ({
      bucket: `${i * 10}-${i === 9 ? 100 : i * 10 + 9}`,
      count: countsByBucket[i] ?? 0,
    }))

    const feature_importances = Object.entries(active?.feature_importances ?? {})
      .map(([feature, importance]) => ({ feature, importance }))
      .sort((a, b) => b.importance - a.importance)

    res.json({
      model: active && {
        version: active.version,
        model_type: active.model_type,
        trained_at: active.trained_at,
        metrics: active.metrics,
        note: 'Metrics are on a held-out test set of synthetic data. Scores demonstrate the pipeline, not real-world fraud probabilities.',
      },
      feature_importances,
      score_histogram,
      triggered_rules: rulesRes.rows.map((r) => ({ rule: r.reason_code, count: Number(r.count) })),
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not load risk analysis' })
  }
})

export default router