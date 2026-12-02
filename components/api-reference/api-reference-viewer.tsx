"use client";

import { ApiReferenceReact } from "@scalar/api-reference-react";
import "@scalar/api-reference-react/style.css";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

interface ApiReferenceViewerProps {
  specUrl?: string;
  specContent?: string;
}

export function ApiReferenceViewer({
  specUrl,
  specContent,
}: ApiReferenceViewerProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const theme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <div className="scalar-wrapper">
      {/* Scalar only applies forceDarkModeState on first load, so remount
          the viewer when the site theme changes. It restores the section
          from the URL hash on load. */}
      <ApiReferenceReact
        key={theme}
        configuration={{
          url: specUrl,
          content: specContent,
          layout: "modern",
          theme: "none",
          forceDarkModeState: theme,
          hideDarkModeToggle: true,
          showSidebar: true,
          hideTestRequestButton: false,
          defaultOpenAllTags: true,
          // Scalar shows its developer toolbar and "Ask AI Agent" on localhost by default
          showDeveloperTools: "never",
          agent: { disabled: true },
          _integration: "nextjs",
          withDefaultFonts: false,
          customCss: `
            .darklight-reference a[href*="scalar.com"] {
              display: none;
            }
            .scalar-api-reference {
              --scalar-font: 'Inter', ui-sans-serif, system-ui, sans-serif;
              --scalar-font-code: 'JetBrains Mono', ui-monospace, monospace;
              --scalar-radius: 8px;
              --scalar-radius-lg: 12px;
            }
            .light-mode .scalar-api-reference {
              --scalar-background-1: var(--background, #ffffff);
              --scalar-background-2: var(--surface, #f9fafb);
              --scalar-background-3: var(--surface-elevated, #ffffff);
              --scalar-border-color: var(--border, #e5e7eb);
              --scalar-color-1: var(--foreground, #111827);
              --scalar-color-2: var(--muted, #6b7280);
              --scalar-color-3: #9ca3af;
              --scalar-color-accent: var(--color-primary-600, #2563eb);
            }
            .dark-mode .scalar-api-reference {
              --scalar-background-1: var(--background, #0b0f1a);
              --scalar-background-2: var(--surface, #111827);
              --scalar-background-3: var(--surface-elevated, #1e293b);
              --scalar-border-color: var(--border, #1e293b);
              --scalar-color-1: var(--foreground, #f1f5f9);
              --scalar-color-2: var(--muted, #94a3b8);
              --scalar-color-3: #64748b;
              --scalar-color-accent: var(--color-primary-500, #3b82f6);
            }
          `,
        }}
      />
    </div>
  );
}
