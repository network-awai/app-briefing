<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-briefing — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-briefing-v1`
- **Display Name**: App Briefing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiAppBriefingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiAppBriefingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BriefingRoom` (PK: `entityId`) — A governed briefing room artifact that orchestrates WASM host modules and Kotoba S-forms to produce structured briefings.
- `WasmHostModule` (PK: `entityId`) — A WebAssembly host module (e.g., host_cadence, host_lexicon, host_model) with provenance-verified build artifacts.
- `KotobaSform` (PK: `entityId`) — A Kotoba S-form specification entry registered in the Kotoba registry, defining structured output schemas for briefing generation.
- `KotobaRegistryEntry` (PK: `entityId`) — A registry entry tracking the lifecycle and governance state of Kotoba S-form registrations.
- `AppviewComponent` (PK: `entityId`) — A deployable appview component (Svelte/WASM) that renders briefing room interfaces in the browser.
- `MigrationTask` (PK: `entityId`) — A tracked migration task for transitioning artifacts between ontology versions or system states.
