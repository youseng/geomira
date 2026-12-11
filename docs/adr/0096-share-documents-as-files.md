# ADR-0096 Share documents as files

The construction and every pen sample in a self-contained link contribute to its length. Even a short annotated lesson can become awkward to send or display.

**Export → Share .geo file** downloads the current figure and its ink. If the document has a write-up, the user may select **Include write-up** before downloading. **File → Save / Download .geo** saves the full document, including the write-up. A recipient opens the shared file with **File → Open .geo file**.

The sharing dialog no longer generates URLs. Hosted and offline copies continue to read existing `#s=` links with their checksum and size checks. File sharing needs no external service.
