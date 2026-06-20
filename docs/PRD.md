# PRD — DryrunVR

## One-line product
Self-serve platform that turns written safety SOPs into reviewed, headset-ready VR drills for high-risk crews.

## ICP
EHS managers and plant operations leaders at 50–500 employee factories, warehouses, utilities contractors, and specialty contractors with repeatable high-risk procedures.

## Jobs to be done
- When a procedure changes, I need to retrain the crew quickly without waiting for a vendor.
- When an audit or insurer review is coming, I need evidence that workers practiced the real steps.
- When workers skip or misunderstand a step, I need to see which decision point failed.
- When I onboard temporary or new workers, I need them to rehearse hazards before entering the floor.

## MVP scope
### Must-have
1. SOP upload: PDF/DOCX/plain text upload with procedure metadata.
2. AI extraction: parse steps, hazards, PPE, prerequisites, pass/fail decisions, and quiz questions.
3. Human review gate: safety manager approves/corrects every generated step before headset publishing.
4. Template-driven scene builder: choose among LOTO, confined-space, and forklift/pedestrian templates.
5. Asset palette: machinery, panels, locks/tags, PPE, cones, forklifts, pallets, confined-space entry points.
6. Quest headset player: load a drill manifest, guide user through steps, capture interactions and quiz answers.
7. Analytics: completion rate, failed steps, quiz score, time-to-complete, retry count, 30-day recall check.

### Not in MVP
- Fully arbitrary facility 3D reconstruction.
- Real-time multiplayer.
- Automated compliance legal certification.
- Custom photorealistic digital twins.

## User workflow
1. Safety manager selects scenario family.
2. Uploads SOP and optional floor photos/reference notes.
3. Parser extracts drill structure.
4. Review screen highlights risky assumptions and missing steps.
5. Manager maps steps to template interactions.
6. Drill publishes to assigned headsets.
7. Workers complete drill.
8. Manager reviews telemetry and exports audit evidence.

## Data model
- Organization: company, facilities, subscription, headset inventory.
- Facility: locations, scenario templates, approved assets, managers.
- SOPDocument: file reference, version, source type, parsed text, redaction status.
- Drill: title, scenario family, version, status, approved_by, published_at.
- DrillStep: order, instruction, hazard, expected interaction, failure condition, evidence requirement.
- Asset: category, model_uri, safety metadata, allowed scenario families.
- Session: worker pseudonym/id, headset_id, drill_version, timestamps, results.
- Event: step_id, interaction_type, success/failure, duration, retry_count.
- QuizResult: question, answer, score, confidence.
- RecallCheck: 7/30-day reassessment result.

## AI/model strategy
- Use document parsing + structured extraction model to convert SOPs into JSON drill manifests.
- Use retrieval over OSHA/company policy snippets for warnings, not autonomous legal judgment.
- Use deterministic validation rules: every generated step requires source citation back to SOP text; unsupported steps are flagged.
- Keep humans in loop before publish; no generated procedure reaches workers without approval.
- Maintain audit logs of model prompt/version/output/reviewer edits.

## Success metrics
- Upload-to-headset median time under 15 minutes.
- 90%+ generated steps traceable to SOP source text.
- <10% manager rewrite rate after second pilot iteration.
- +20% 30-day recall vs slideshow baseline.
- 70%+ worker completion without supervisor assistance.
- 3 pilots convert to paid within 60 days.
