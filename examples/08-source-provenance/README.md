# Check source independence

From the [repository root](../../) run

```sh
uv run demo --example provenance
```

**Alpine and Valley share Bulletin**

Inspect the [source query](sources.cypher) and the three reports in [the vault](vault/Report/). Two reports agree but share a source. Change one of their citations to Interview and see which pair now needs review. Shared provenance is a reason to investigate independence.
