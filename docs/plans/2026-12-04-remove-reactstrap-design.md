# Reactstrap Removal Design

## Goal

Remove Reactstrap without changing the existing page layouts or speaker modal
behavior, then upgrade React, ReactDOM, and their type definitions to React 19.
Do not add another general-purpose UI library or Tailwind solely for this work.

## Approach

- Replace Reactstrap `Container`, `Row`, and `Col` in the album and
  certification sections and the mentorship, speakers, and sponsors pages
  with semantic elements and CSS Modules. Preserve the current responsive
  widths, spacing, alignment, and breakpoints.
- Replace the Reactstrap speaker modal with a controlled native `<dialog>`.
  Keep the existing `speaker`, `modalOpen`, and `modalToggle` data flow,
  speaker information and social links. Preserve centered/scrollable layout,
  backdrop dismissal, close button, Escape handling, focus behavior, and
  accessible labeling.
- Leave the speaker rail untouched. It already uses CSS overflow, `scrollBy`,
  its own navigation buttons, and responsive styles; it does not depend on
  Reactstrap.
- Remove Reactstrap and lockfile entries that become unnecessary, then update
  React, ReactDOM, and React type packages to compatible React 19 releases.

## Validation

Run a clean dependency install, production static export, lint, TypeScript,
and package security checks. The repository has no test script. Manually check
the modal with keyboard navigation/Escape and review the responsive grids at
narrow and wide viewport sizes.
