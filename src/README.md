# Source Implementation Notes

Future production app should split into:

- `apps/web`: authoring console and analytics dashboard
- `apps/vr`: Unity Quest runtime
- `services/parser`: document extraction and manifest generation
- `services/api`: auth, org/facility/drill/session APIs
- `packages/manifest-schema`: shared JSON schema and validators

Build order:
1. Manifest schema + sample LOTO drill.
2. Web review UI against static parser output.
3. Quest runtime that loads local manifests.
4. API + storage + analytics ingestion.
5. LLM parser with citations and review diffing.
