# Shared module integration boundary

This folder is the mobile composition boundary for packages shared with NexactCAD Desktop and
Web. The contracts intentionally contain no React Native dependency.

Planned adapters:

- `geometry-engine`: NGE only; geometry must never move into UI code.
- `dnx-format`: native `.DNX` parsing and serialization.
- `identity`, `licensing`, `cloud`: authentication and platform services.
- `artificial-intelligence`, `format-translation`, `updates`, `telemetry`, `user-settings`.

M01 defines contracts and a registry only. Concrete implementations belong to M02 or later.
