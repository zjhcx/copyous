---
name: copyous-gnome-dev
description: Build, lint, check localization, and adapt Copyous GNOME Shell extension across GNOME 48-51+.
---
# Copyous Development & GNOME Compatibility

## Quick Verification Commands
- **Install dependencies**: `pnpm install --ignore-scripts` (always pass `--ignore-scripts` in headless environments because `"install"` in `package.json` runs `gnome-extensions install`).
- **Type-check**: `pnpm exec tsc -p ./tsconfig.src.json && pnpm exec tsc -p ./tsconfig.tests.json`
- **Lint & format**: `make lint` (auto-fix with `make lint-fix`)
- **Localization check**: `make check-pot && make check-po` (regenerate line numbers/catalogs after `.ts` edits with `make pot -B && make po -B`)
- **Debug & release builds**: `make build` and `make clean && RELEASE=1 make build` (packs `dist/copyous@boerdereinar.dev.zip` using `gnome-extensions`)
- **Test database**: `make database` (populates `dist/database/test.db` and `test.json` via `sqlite3`)

## GNOME 51+ Compatibility Conventions
- Centralize runtime Shell version checks and shims in `src/lib/misc/compatibility.ts` (`VERSION`, `ButtonMask`, `shouldReduceMotion()`, `openPopupMenu()`, `closePopupMenu()`).
- Use `openPopupMenu` / `closePopupMenu` rather than passing `BoxPointer.PopupAnimation` directly to `PopupMenu.open()` / `PopupMenu.close()`, since GNOME 51 switched `PopupMenu` to an options object `{ animate, fadeOnly }`.
- Use `Clutter.ShaderEffect` (`vfunc_get_static_snippet`) on GNOME 51+ with fallback to legacy `Shell.GLSLEffect` on GNOME 48-50 (`src/lib/ui/effects/holeEffect.ts`).
- Keep `submodules/gnome-shell` compatible with Ubuntu 24.04 (`libglib2.0-dev` 2.80) so `.github/actions/setup` can compile `subprojects/extensions-tool` in GitHub Actions CI.
