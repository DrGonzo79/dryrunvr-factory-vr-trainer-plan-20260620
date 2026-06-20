# Architecture — DryrunVR

## System overview
DryrunVR is a web authoring app plus a headset runtime. The web app turns SOPs into reviewed drill manifests. The headset app renders those manifests using scenario templates and a prebuilt asset library.

## Components
- Web frontend: React/Next.js authoring console for upload, review, template selection, analytics.
- API backend: Node/TypeScript or Python/FastAPI service for auth, org/facility data, drill versioning, analytics ingestion.
- Document pipeline: OCR/PDF extraction, text chunking, structured LLM extraction, validation, source citation mapping.
- Drill manifest service: JSON schema for steps, hazards, interactions, assets, pass/fail events, quiz prompts.
- VR runtime: Unity Quest app that pulls approved manifests and renders template scenes.
- Analytics warehouse: event stream from headset sessions to Postgres/ClickHouse/BigQuery depending on scale.
- Admin/audit layer: model run logs, reviewer edits, exportable training records.

## Key design principle
The VR runtime should be dumb and reliable. The intelligence lives in the authoring/review pipeline. A published manifest is immutable, versioned, and source-linked.

## Drill manifest sketch
```json
{
  "drillId": "loto-press-001",
  "scenarioFamily": "lockout-tagout",
  "sourceSopVersion": "sop-2026-06-20-v3",
  "steps": [
    {
      "id": "step-04",
      "instruction": "Verify zero energy state before maintenance begins.",
      "sourceCitation": "SOP p.2 section 4.3",
      "requiredAsset": "voltage_tester",
      "expectedInteraction": "test_panel_voltage",
      "failureCondition": "worker touches panel before verification",
      "quiz": "What must be verified before maintenance begins?"
    }
  ]
}
```

## Security and privacy
- Redact worker PII by default; use worker pseudonyms for analytics.
- Encrypt uploaded SOPs at rest.
- Facility data is sensitive; do not train global models on customer SOPs without explicit consent.
- Role-based access: org admin, facility manager, trainer, worker.

## Observability
- Parser confidence distribution by section.
- Manager edit rate by field.
- Publish failures and headset sync errors.
- Drill completion and failure hotspots.
- Model drift reports after prompt/model upgrades.

## Technical risks
- SOP parsing hallucinations: mitigated by citations, confidence thresholds, and required human approval.
- VR asset mismatch: mitigated by constrained scenario templates and customer-specific asset notes.
- Headset friction: mitigated by kiosk mode, MDM guidance, offline drill caching.
- Analytics integrity: immutable drill versions and event schemas.
