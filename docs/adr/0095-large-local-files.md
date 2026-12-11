# ADR-0095 Let users open large local files

An accepted 2,097,152-byte geometry file grew by 14 bytes on its first canonical save. The resulting download exceeded the previous limit even though it described exactly the same figure.

For a local `.geo` file larger than 2 MiB, Geomira shows a size warning before reading the file. **Open anyway** validates the entire file and follows the usual document replacement and recovery rules. Cancelling preserves the current document and draft. A file exactly at the threshold follows the ordinary Open flow.

Full `.geo` downloads preserve the document independently of this warning threshold. This revises the local file size decision in [ADR-0069](0069-portable-document-files.md). The independent limits for share URLs and pen samples still apply.
