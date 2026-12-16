<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cofog — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cofog-v1`
- **Display Name**: COFOG Service Actor Catalogue
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cofogServiceCatalogueToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cofogServiceCatalogueToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 103 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ServiceActor` (PK: `entityId`) — A single public-service actor entry in the COFOG catalogue, either a legacy etzhayyim service or its TS-native migration target.
- `CofogClassification` (PK: `entityId`) — A UN COFOG functional classification node used to categorise service actors by government function.
- `GovernancePolicy` (PK: `entityId`) — A policy document (EDN or ADR) that governs the admission, execution, and egress posture of service actors within a component.
- `ComponentManifest` (PK: `entityId`) — A kotodama.jsonld manifest that declares a component's identity, dependencies, and governance bindings within the COFOG catalogue tree.
- `AuthorityRegistry` (PK: `entityId`) — A registry entry mapping a governance authority to its verification scope and trust level within a component.
- `ResilienceCheckpoint` (PK: `entityId`) — A checkpoint record tracking the passive-resilience coverage state of a service actor or component against ADR-defined recovery points.
