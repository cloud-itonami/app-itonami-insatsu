<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-insatsu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-insatsu-v1`
- **Display Name**: Insatsu Print & Postal Orchestration
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `insatsuPrintOrchestrationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `insatsuPrintOrchestrationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PrintJob` (PK: `entityId`) — A submitted cloud print request containing document metadata and a destination address for physical mail delivery.
- `RegionalPrintShop` (PK: `entityId`) — A geographically assigned print facility capable of producing and dispatching physical mail near the recipient.
- `PostalCarrier` (PK: `entityId`) — A registered postal carrier entity responsible for physical mail handoff from a print shop to the recipient.
- `DispatchRecord` (PK: `entityId`) — A record linking a print job to a carrier dispatch event, tracking the physical handoff from shop to mail stream.
- `VerificationContract` (PK: `entityId`) — A governance artifact binding a print job to a verification contract that enforces admission and execution rules.
- `NetworkNode` (PK: `entityId`) — A node in the insatsu orchestration network representing a registered participant (shop, carrier, or gateway) with routing metadata.
