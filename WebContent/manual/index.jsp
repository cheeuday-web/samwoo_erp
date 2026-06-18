<%@ page contentType="text/html; charset=utf-8" pageEncoding="utf-8"%>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ERP 메뉴얼</title>
    <link
      rel="shortcut icon"
      type="image/x-icon"
      href="../resources/images/icon/erp.ico"
    />
    <link
      rel="stylesheet"
      href="/resources/froala-editor/css/froala_editor.pkgd.min.css"
    />
    <link
      rel="stylesheet"
      href="/resources/froala-editor/css/froala_style.min.css"
    />
    <style>
      :root {
        color-scheme: light;
        --bg: #f4f7fb;
        --panel: #ffffff;
        --panel-strong: #eef3fb;
        --border: #d6e0f0;
        --text: #182235;
        --muted: #5b677a;
        --accent: #0e4e9c;
        --accent-strong: #0b3f7e;
        --accent-soft: rgba(14, 78, 156, 0.14);
        --shadow: 0 18px 40px rgba(15, 40, 74, 0.12);
        --shadow-soft: 0 10px 24px rgba(15, 40, 74, 0.08);
      }

      :root.dark-mode {
        color-scheme: dark;
        --bg: #0f1119;
        --panel: #1a1f2e;
        --panel-strong: #252d3d;
        --border: #323d52;
        --text: #e8ecf1;
        --muted: #a0aab8;
        --accent: #4a9eff;
        --accent-strong: #6bb0ff;
        --accent-soft: rgba(74, 158, 255, 0.15);
        --shadow: 0 18px 40px rgba(0, 0, 0, 0.4);
        --shadow-soft: 0 10px 24px rgba(0, 0, 0, 0.3);
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family:
          'Pretendard GOV Variable',
          'Pretendard GOV',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'Malgun Gothic',
          -apple-system,
          BlinkMacSystemFont,
          system-ui,
          'Segoe UI',
          'Helvetica Neue',
          Arial,
          sans-serif;
        color: var(--text);
        background:
          radial-gradient(circle at 12% 8%, #e9f0ff 0, transparent 52%),
          radial-gradient(circle at 88% 0%, #e8f5ff 0, transparent 45%),
          linear-gradient(140deg, #eff4fb 0%, #f8faff 55%, #f4f7fb 100%);
        min-height: 100vh;
        transition:
          background 300ms ease,
          color 300ms ease;
      }

      :root.dark-mode body {
        background:
          radial-gradient(circle at 12% 8%, #1a2a4a 0, transparent 52%),
          radial-gradient(circle at 88% 0%, #1d2b47 0, transparent 45%),
          linear-gradient(140deg, #0f1119 0%, #141820 55%, #0a0d15 100%);
      }

      .layout {
        display: flex;
        min-height: 100vh;
        gap: 16px;
        padding: 16px;
        animation: float-in 520ms ease both;
      }

      .sidebar {
        width: 260px;
        background: linear-gradient(160deg, #ffffff 0%, #f3f7fd 100%);
        border: 1px solid var(--border);
        border-radius: 18px;
        display: flex;
        flex-direction: column;
        box-shadow: var(--shadow-soft);
        overflow: hidden;
        height: calc(100vh - 32px);
        position: sticky;
        top: 16px;
        align-self: flex-start;
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .sidebar {
        background: linear-gradient(
          160deg,
          var(--panel) 0%,
          var(--panel-strong) 100%
        );
      }

      .sidebar-header {
        padding: 18px 16px 14px;
        font-size: 15px;
        font-weight: 700;
        letter-spacing: 0.3px;
        background: var(--panel-strong);
        border-bottom: 1px solid var(--border);
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      .module-list {
        list-style: none;
        margin: 0;
        padding: 10px;
        overflow-y: auto;
        flex: 1;
        display: grid;
        gap: 6px;
      }

      .module-list li {
        padding: 12px 14px;
        cursor: pointer;
        border-radius: 12px;
        border: 1px solid transparent;
        background: #ffffff;
        box-shadow: 0 1px 0 rgba(30, 27, 22, 0.04);
        transition:
          transform 150ms ease,
          border-color 150ms ease,
          box-shadow 150ms ease,
          background 150ms ease;
      }

      :root.dark-mode .module-list li {
        background: var(--panel-strong);
        box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
      }

      .module-list li.active {
        background: var(--accent-soft);
        border-color: rgba(194, 70, 42, 0.35);
        font-weight: 700;
        color: var(--accent-strong);
        transform: translateX(3px);
      }

      .module-list li:hover {
        background: #fff8ef;
        box-shadow: 0 8px 18px rgba(194, 70, 42, 0.12);
        transform: translateX(2px);
      }

      .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-height: 0;
      }

      .topbar {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 12px 16px;
        background: linear-gradient(140deg, #ffffff 0%, #faf5ef 100%);
        border: 1px solid var(--border);
        border-radius: 16px;
        box-shadow: var(--shadow-soft);
        position: sticky;
        top: 16px;
        z-index: 10;
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .topbar {
        background: linear-gradient(
          140deg,
          var(--panel-strong) 0%,
          var(--panel) 100%
        );
      }

      .topbar-group {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .topbar-group.left {
        flex-shrink: 0;
      }

      .topbar-group.center {
        flex: 1;
        min-width: 200px;
      }

      .topbar-group.right {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .topbar-version-group {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 8px;
        border-left: 1px solid var(--border);
        border-right: 1px solid var(--border);
      }

      .topbar-version-group select,
      .topbar-version-group button {
        flex-shrink: 0;
      }

      .toggle-mode {
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        color: #fff;
        border: none;
        padding: 10px 16px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(194, 70, 42, 0.15);
        transition:
          transform 150ms ease,
          box-shadow 150ms ease,
          filter 150ms ease;
        font-size: 14px;
      }

      .toggle-mode:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 14px 24px rgba(194, 70, 42, 0.25);
      }

      .toggle-mode.edit-mode {
        background: linear-gradient(135deg, #10b981, #059669);
      }

      .toggle-mode.edit-mode:hover {
        box-shadow: 0 14px 24px rgba(16, 185, 129, 0.25);
      }

      .theme-toggle {
        padding: 10px 14px;
        background: #f3f7fd;
        border: 1px solid var(--border);
        border-radius: 10px;
        cursor: pointer;
        font-size: 16px;
        transition: all 150ms ease;
      }

      .theme-toggle:hover {
        background: #e8f0ff;
      }

      :root.dark-mode .theme-toggle {
        background: var(--panel-strong);
        border-color: var(--border);
      }

      .toggle-toc {
        padding: 10px 14px;
        background: #f3f7fd;
        border: 1px solid var(--border);
        border-radius: 10px;
        cursor: pointer;
        font-size: 16px;
        transition: all 150ms ease;
      }

      .toggle-toc:hover {
        background: #e8f0ff;
      }

      :root.dark-mode .toggle-toc {
        background: var(--panel-strong);
        border-color: var(--border);
      }

      .topbar button {
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        color: #fff;
        border: none;
        padding: 10px 16px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: 600;
        letter-spacing: 0.2px;
        box-shadow: 0 4px 12px rgba(194, 70, 42, 0.15);
        transition:
          transform 150ms ease,
          box-shadow 150ms ease,
          filter 150ms ease;
        font-size: 14px;
        white-space: nowrap;
      }

      .topbar button:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 14px 24px rgba(194, 70, 42, 0.25);
        filter: brightness(1.02);
      }

      .topbar button:disabled {
        background: #c9b8a7;
        cursor: not-allowed;
        box-shadow: none;
      }

      :root.dark-mode .topbar button:disabled {
        background: #4a5568;
        color: #9ca3af;
      }

      /* 검색 기능 */
      .search-container {
        position: relative;
        flex: 1;
        min-width: 200px;
      }

      .search-input {
        width: 100%;
        padding: 10px 12px 10px 32px;
        border: 1px solid var(--border);
        border-radius: 10px;
        font-size: 14px;
        background: #fffdf9;
        transition:
          border-color 150ms ease,
          box-shadow 150ms ease,
          background 300ms ease,
          color 300ms ease;
      }

      .search-input::placeholder {
        color: var(--muted);
      }

      .search-input:focus {
        outline: none;
        border-color: rgba(194, 70, 42, 0.55);
        box-shadow: 0 0 0 3px rgba(194, 70, 42, 0.16);
      }

      :root.dark-mode .search-input {
        background: var(--panel-strong);
        color: var(--text);
        border-color: var(--border);
      }

      :root.dark-mode .search-input:focus {
        border-color: rgba(74, 158, 255, 0.6);
        box-shadow: 0 0 0 3px rgba(74, 158, 255, 0.15);
      }

      .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--muted);
        font-size: 14px;
        pointer-events: none;
      }

      .search-results {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--panel);
        border: 1px solid var(--border);
        border-top: none;
        border-radius: 0 0 10px 10px;
        max-height: 300px;
        overflow-y: auto;
        display: none;
        z-index: 20;
        box-shadow: var(--shadow-soft);
        margin-top: -1px;
      }

      .search-results.active {
        display: block;
      }

      .search-result-item {
        padding: 10px 12px;
        border-bottom: 1px solid var(--border);
        cursor: pointer;
        transition: background 150ms ease;
        font-size: 13px;
      }

      .search-result-item:last-child {
        border-bottom: none;
      }

      .search-result-item:hover {
        background: var(--panel-strong);
      }

      .search-result-title {
        font-weight: 600;
        color: var(--accent);
        margin-bottom: 4px;
      }

      .search-result-snippet {
        font-size: 12px;
        color: var(--muted);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .search-result-empty {
        padding: 12px;
        text-align: center;
        color: var(--muted);
        font-size: 12px;
      }

      /* 템플릿 선택 다이얼로그 */
      .template-dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 300ms ease;
      }

      .template-dialog {
        background: var(--panel);
        border-radius: 16px;
        padding: 32px;
        max-width: 600px;
        width: 90%;
        box-shadow: var(--shadow);
        border: 1px solid var(--border);
        animation: slideInUp 300ms ease;
      }

      .template-dialog-title {
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 12px;
        color: var(--text);
      }

      .template-dialog-subtitle {
        font-size: 14px;
        color: var(--muted);
        margin-bottom: 24px;
      }

      .template-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 12px;
        margin-bottom: 24px;
      }

      .template-option {
        padding: 16px;
        border: 2px solid var(--border);
        border-radius: 12px;
        cursor: pointer;
        text-align: center;
        transition: all 200ms ease;
        background: var(--panel-strong);
      }

      .template-option:hover {
        border-color: var(--accent);
        background: var(--accent-soft);
        transform: translateY(-2px);
      }

      .template-option-icon {
        font-size: 32px;
        margin-bottom: 8px;
      }

      .template-option-name {
        font-size: 13px;
        font-weight: 600;
        color: var(--text);
        margin-bottom: 4px;
      }

      .template-option-desc {
        font-size: 11px;
        color: var(--muted);
      }

      .template-dialog-actions {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
      }

      .template-dialog-btn {
        padding: 10px 16px;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 150ms ease;
        font-size: 14px;
      }

      .template-dialog-btn.skip {
        background: #f3f4f6;
        color: var(--text);
      }

      .template-dialog-btn.skip:hover {
        background: #e5e7eb;
      }

      .template-dialog-btn.select {
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        color: #fff;
      }

      .template-dialog-btn.select:hover {
        transform: translateY(-1px);
        box-shadow: 0 8px 20px rgba(194, 70, 42, 0.25);
      }

      :root.dark-mode .template-dialog-btn.skip {
        background: var(--panel-strong);
        color: var(--text);
      }

      :root.dark-mode .template-dialog-btn.skip:hover {
        background: #3a4556;
      }

      .topbar button.toggle-mode {
        background: linear-gradient(135deg, #6c5ce7, #a29bfe);
      }

      .topbar button.toggle-mode:hover:not(:disabled) {
        box-shadow: 0 4px 12px rgba(108, 92, 231, 0.25);
      }

      .topbar button.toggle-mode.edit-mode {
        background: linear-gradient(135deg, var(--accent), #e06a4f);
      }

      /* 다크 모드 토글 버튼 스타일 */
      .theme-toggle {
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--panel-strong);
        color: var(--text);
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition:
          background 150ms ease,
          border-color 150ms ease,
          transform 150ms ease;
      }

      .theme-toggle:hover {
        background: var(--panel);
        transform: scale(1.05);
      }

      .theme-toggle:active {
        transform: scale(0.95);
      }

      .topbar input:disabled {
        background: #f5f5f5;
        color: var(--muted);
        cursor: not-allowed;
      }

      :root.dark-mode .topbar input:disabled {
        background: #3a4556;
        color: var(--muted);
      }

      .editor-disabled {
        pointer-events: none;
      }

      .editor-disabled .fr-toolbar {
        display: none;
      }

      .editor-disabled .fr-element {
        cursor: default;
      }

      .status {
        font-size: 12px;
        color: var(--muted);
        padding: 6px 12px;
        background: transparent;
        border: 1px solid var(--border);
        border-radius: 8px;
        white-space: nowrap;
        transition:
          background 300ms ease,
          color 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .status {
        background: var(--panel-strong);
      }

      .editor-wrap {
        flex: 1;
        padding: 16px;
        overflow: visible;
      }

      #editor {
        background: #fff;
        border-radius: 18px;
        border: 1px solid var(--border);
        box-shadow: var(--shadow);
        overflow: hidden;
      }

      :root.dark-mode #editor {
        background: var(--panel) !important;
      }

      :root.dark-mode #editor .fr-toolbar {
        background: var(--panel-strong) !important;
        border-bottom-color: var(--border) !important;
      }

      :root.dark-mode #editor .fr-element {
        background: var(--panel) !important;
        color: var(--text) !important;
      }

      :root.dark-mode .fr-view {
        background: var(--panel) !important;
        color: var(--text) !important;
      }

      :root.dark-mode .fr-box .fr-element {
        background: var(--panel) !important;
        color: var(--text) !important;
      }

      :root.dark-mode .fr-box .fr-wrapper {
        background: var(--panel) !important;
      }

      .editor-wrap .fr-view {
        padding: 22px 26px;
        min-height: 420px;
      }

      .fr-box .fr-wrapper {
        height: auto !important;
        min-height: 420px;
        overflow: visible !important;
      }

      .fr-box .fr-element {
        min-height: 420px;
      }

      .workspace {
        display: flex;
        flex: 1;
        min-height: 0;
        gap: 16px;
        align-items: flex-start;
      }

      /* 목차 패널 스타일 */
      .toc-panel {
        width: 260px;
        background: linear-gradient(160deg, #ffffff 0%, #f3f7fd 100%);
        border: 1px solid var(--border);
        border-radius: 18px;
        box-shadow: var(--shadow-soft);
        display: flex;
        flex-direction: column;
        height: calc(100vh - 32px - 52px - 48px);
        position: sticky;
        top: 16px;
        transition: all 300ms ease;
        overflow: hidden;
      }

      .toc-panel.collapsed {
        width: 0;
        border: none;
        box-shadow: none;
        overflow: hidden;
      }

      :root.dark-mode .toc-panel {
        background: linear-gradient(
          160deg,
          var(--panel) 0%,
          var(--panel-strong) 100%
        );
      }

      .toc-header {
        padding: 14px 14px 10px;
        border-bottom: 1px solid var(--border);
        font-size: 13px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-shrink: 0;
      }

      .toc-tabs {
        display: flex;
        gap: 4px;
        flex: 1;
      }

      .toc-tab {
        padding: 4px 8px;
        background: #f3f7fd;
        border: 1px solid transparent;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 150ms ease;
        color: var(--muted);
      }

      .toc-tab:hover {
        background: #e8f0ff;
      }

      .toc-tab.active {
        background: var(--accent-soft);
        border-color: rgba(14, 78, 156, 0.3);
        color: var(--accent-strong);
      }

      :root.dark-mode .toc-tab {
        background: var(--panel-strong);
        color: var(--muted);
      }

      :root.dark-mode .toc-tab:hover {
        background: #3a4556;
      }

      :root.dark-mode .toc-tab.active {
        background: rgba(74, 158, 255, 0.15);
        border-color: rgba(74, 158, 255, 0.3);
        color: var(--accent);
      }

      .toc-toggle-btn {
        padding: 4px 6px;
        background: transparent;
        border: none;
        font-size: 14px;
        cursor: pointer;
        color: var(--muted);
        transition: all 150ms ease;
      }

      .toc-toggle-btn:hover {
        color: var(--text);
      }

      .toc-content {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
        display: none;
      }

      .toc-content.active {
        display: block;
      }

      .toc-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .toc-item {
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 12px;
        cursor: pointer;
        border-left: 3px solid transparent;
        transition: all 150ms ease;
        color: var(--text);
        background: transparent;
      }

      .toc-item:hover {
        background: rgba(14, 78, 156, 0.08);
        padding-left: 12px;
      }

      .toc-item.h1 {
        font-weight: 700;
        padding-left: 10px;
      }

      .toc-item.h2 {
        font-weight: 600;
        padding-left: 18px;
        font-size: 11px;
      }

      .toc-item.h3 {
        padding-left: 26px;
        font-size: 11px;
      }

      .toc-item.active {
        background: var(--accent-soft);
        border-left-color: var(--accent);
        color: var(--accent-strong);
      }

      .empty-toc {
        padding: 12px;
        color: var(--muted);
        font-size: 12px;
        text-align: center;
      }

      .editor-area {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
        gap: 10px;
      }

      .editor-header {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 12px 16px 8px;
        border-bottom: 1px solid var(--border);
      }

      .badge-group {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        margin-bottom: 12px;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--panel-strong);
        font-size: 13px;
        font-weight: 600;
        color: var(--text);
        box-shadow: 0 2px 8px rgba(30, 27, 22, 0.04);
        transition:
          background 200ms ease,
          color 200ms ease,
          border-color 200ms ease,
          box-shadow 200ms ease;
        white-space: nowrap;
      }

      :root.dark-mode .badge {
        background: var(--panel-strong);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      }

      .badge.ghost {
        background: linear-gradient(
          135deg,
          var(--accent-soft) 0%,
          rgba(14, 78, 156, 0.08) 100%
        );
        color: var(--accent-strong);
        border-color: rgba(14, 78, 156, 0.25);
      }

      .badge.comment-chip {
        background: linear-gradient(
          135deg,
          var(--accent-soft) 0%,
          rgba(74, 158, 255, 0.08) 100%
        );
        border-color: rgba(14, 78, 156, 0.3);
        color: var(--accent-strong);
        position: relative;
        padding-left: 28px;
        font-weight: 600;
        transition:
          background 200ms ease,
          border-color 200ms ease,
          color 200ms ease,
          box-shadow 200ms ease;
      }

      :root.dark-mode .badge.comment-chip {
        background: linear-gradient(
          135deg,
          rgba(74, 158, 255, 0.12) 0%,
          rgba(74, 158, 255, 0.06) 100%
        );
        border-color: rgba(74, 158, 255, 0.3);
        color: #6bb0ff;
      }

      .badge.comment-chip::before {
        content: '';
        position: absolute;
        left: 8px;
        top: 50%;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
        transform: translateY(-50%);
        opacity: 0.7;
      }

      .comment-panel {
        width: 320px;
        background: linear-gradient(160deg, #ffffff 0%, #f2f6fd 100%);
        border: 1px solid var(--border);
        border-radius: 18px;
        display: flex;
        flex-direction: column;
        box-shadow: var(--shadow-soft);
        overflow: hidden;
        height: calc(90vh - 32px);
        position: sticky;
        top: 16px;
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .comment-panel {
        background: linear-gradient(
          160deg,
          var(--panel) 0%,
          var(--panel-strong) 100%
        );
      }

      .comment-header {
        padding: 14px 16px;
        border-bottom: 1px solid var(--border);
        font-weight: 700;
        background: var(--panel-strong);
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      .comment-list {
        padding: 12px 12px 12px 28px;
        overflow-y: auto;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 10px;
        position: relative;
        align-content: start;
      }

      .comment-list::before {
        content: '';
        position: absolute;
        left: 14px;
        top: 12px;
        bottom: 12px;
        width: 2px;
        background: linear-gradient(180deg, #e3d4c0 0%, #f7efe6 100%);
      }

      .comment-item {
        padding: 10px 12px;
        border: 1px solid var(--border);
        border-radius: 12px;
        background: #ffffff;
        box-shadow: 0 6px 14px rgba(30, 27, 22, 0.06);
        position: relative;
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .comment-item {
        background: var(--panel-strong);
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.2);
      }

      .comment-item::before {
        content: '';
        position: absolute;
        left: -22px;
        top: 16px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--accent);
        border: 2px solid #fff7ed;
        box-shadow: 0 0 0 4px rgba(194, 70, 42, 0.15);
      }

      .comment-meta {
        font-size: 11px;
        color: var(--muted);
        margin-bottom: 6px;
      }

      .comment-text {
        font-size: 13px;
        line-height: 1.5;
        color: #2d261e;
      }

      :root.dark-mode .comment-text {
        color: #f2f6fd !important;
      }

      .comment-date {
        position: relative;
        margin-left: -12px;
        padding: 8px 12px 8px 24px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.4px;
        color: var(--muted);
        background: #fff5ea;
        border: 1px solid var(--border);
        border-radius: 999px;
        width: fit-content;
        transition:
          background 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .comment-date {
        background: var(--panel-strong);
      }

      .comment-input {
        padding: 12px;
        border-top: 1px solid var(--border);
        display: flex;
        flex-direction: column;
        gap: 8px;
        background: #fffdf9;
        flex-shrink: 0;
        transition: background 300ms ease;
      }

      :root.dark-mode .comment-input {
        background: var(--panel-strong);
        border-top-color: var(--border);
      }

      .comment-input textarea {
        resize: vertical;
        min-height: 80px;
        border: 1px solid var(--border);
        border-radius: 10px;
        padding: 10px;
        font-size: 13px;
        background: #fffaf4;
        color: var(--text);
        transition:
          border-color 150ms ease,
          box-shadow 150ms ease,
          background 300ms ease,
          color 300ms ease;
        font-family: inherit;
      }

      :root.dark-mode .comment-input textarea {
        background: var(--panel-strong);
        color: var(--text);
        border-color: var(--border);
      }

      .comment-input textarea:focus {
        outline: none;
        border-color: rgba(194, 70, 42, 0.55);
        box-shadow: 0 0 0 3px rgba(194, 70, 42, 0.16);
      }

      :root.dark-mode .comment-input textarea:focus {
        border-color: rgba(74, 158, 255, 0.6);
        box-shadow: 0 0 0 3px rgba(74, 158, 255, 0.15);
      }

      .comment-input button {
        align-self: flex-end;
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        color: #fff;
        border: none;
        padding: 8px 14px;
        border-radius: 10px;
        cursor: pointer;
        font-weight: 600;
        box-shadow: 0 10px 18px rgba(194, 70, 42, 0.18);
        transition:
          transform 150ms ease,
          box-shadow 150ms ease,
          filter 150ms ease;
      }

      .comment-input button:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 14px 24px rgba(194, 70, 42, 0.22);
        filter: brightness(1.02);
      }

      .comment-input button:disabled {
        background: #c9b8a7;
        cursor: not-allowed;
        box-shadow: none;
      }

      :root.dark-mode .comment-input button:disabled {
        background: #4a5568;
        color: #9ca3af;
      }

      .topbar select {
        padding: 8px 10px;
        border: 1px solid var(--border);
        border-radius: 10px;
        font-size: 13px;
        background: #fffdf9;
        transition:
          background 300ms ease,
          color 300ms ease,
          border-color 300ms ease;
      }

      :root.dark-mode .topbar select {
        background: var(--panel-strong);
        color: var(--text);
        border-color: var(--border);
      }

      :root.dark-mode .topbar select option {
        background: var(--panel);
        color: var(--text);
      }

      .empty-state {
        padding: 12px 16px;
        color: var(--muted);
        font-size: 13px;
      }

      @keyframes float-in {
        from {
          opacity: 0;
          transform: translateY(12px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      /* 토스트 알림 */
      .toast-container {
        position: fixed;
        top: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 12px;
        pointer-events: none;
      }

      .toast {
        padding: 14px 20px;
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        border: 1px solid var(--border);
        border-radius: 12px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 280px;
        max-width: 420px;
        pointer-events: auto;
        animation: slideInUp 320ms ease both;
        font-size: 14px;
        transition:
          background 300ms ease,
          border-color 300ms ease,
          box-shadow 300ms ease;
      }

      :root.dark-mode .toast {
        background: linear-gradient(
          135deg,
          var(--panel-strong) 0%,
          var(--panel) 100%
        );
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
      }

      .toast.success {
        border-left: 4px solid #10b981;
      }

      .toast.error {
        border-left: 4px solid #ef4444;
      }

      .toast.info {
        border-left: 4px solid var(--accent);
      }

      .toast.warning {
        border-left: 4px solid #f59e0b;
      }

      .toast-icon {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 16px;
      }

      .toast.success .toast-icon {
        background: #d1fae5;
        color: #10b981;
      }

      .toast.error .toast-icon {
        background: #fee2e2;
        color: #ef4444;
      }

      .toast.info .toast-icon {
        background: var(--accent-soft);
        color: var(--accent);
      }

      .toast.warning .toast-icon {
        background: #fef3c7;
        color: #f59e0b;
      }

      /* 로딩 스피너 */
      .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(4px);
        z-index: 9998;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 200ms ease;
      }

      :root.dark-mode .loading-overlay {
        background: rgba(15, 17, 25, 0.85);
      }

      .spinner {
        width: 48px;
        height: 48px;
        border: 4px solid var(--border);
        border-top-color: var(--accent);
        border-radius: 50%;
        animation: spin 800ms linear infinite;
      }

      /* 확인 다이얼로그 */
      .dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.35);
        backdrop-filter: blur(2px);
        z-index: 9997;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 200ms ease;
      }

      :root.dark-mode .dialog-overlay {
        background: rgba(0, 0, 0, 0.6);
      }

      .dialog {
        background: #ffffff;
        border-radius: 18px;
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.15);
        padding: 28px;
        max-width: 480px;
        width: 90%;
        animation: slideInUp 280ms ease both;
        transition:
          background 300ms ease,
          color 300ms ease;
      }

      :root.dark-mode .dialog {
        background: var(--panel);
        box-shadow: 0 24px 56px rgba(0, 0, 0, 0.5);
      }

      .dialog-title {
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 12px;
        color: var(--text);
      }

      .dialog-message {
        font-size: 14px;
        color: var(--muted);
        margin-bottom: 24px;
        line-height: 1.6;
      }

      .dialog-actions {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
      }

      .dialog-button {
        padding: 10px 20px;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        font-weight: 600;
        font-size: 14px;
        transition:
          transform 150ms ease,
          box-shadow 150ms ease;
      }

      .dialog-button.primary {
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        color: #fff;
        box-shadow: 0 6px 18px rgba(194, 70, 42, 0.2);
      }

      .dialog-button.primary:hover {
        transform: translateY(-1px);
        box-shadow: 0 8px 22px rgba(194, 70, 42, 0.25);
      }

      .dialog-button.secondary {
        background: #f3f4f6;
        color: var(--text);
      }

      .dialog-button.secondary:hover {
        background: #e5e7eb;
      }

      :root.dark-mode .dialog-button.secondary {
        background: var(--panel-strong);
        color: var(--text);
      }

      :root.dark-mode .dialog-button.secondary:hover {
        background: #3a4556;
      }

      /* 스크롤 탑 버튼 */
      .scroll-top {
        position: fixed;
        bottom: 32px;
        right: 32px;
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, var(--accent), #e06a4f);
        border: none;
        border-radius: 50%;
        color: #fff;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(194, 70, 42, 0.3);
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        z-index: 100;
        transition:
          transform 150ms ease,
          box-shadow 150ms ease;
      }

      .scroll-top:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 28px rgba(194, 70, 42, 0.35);
      }

      .scroll-top.visible {
        display: flex;
        animation: slideInUp 300ms ease;
      }

      :root.dark-mode .scroll-top {
        background: linear-gradient(135deg, var(--accent), #5aafff);
        box-shadow: 0 8px 20px rgba(74, 158, 255, 0.3);
      }

      :root.dark-mode .scroll-top:hover {
        box-shadow: 0 12px 28px rgba(74, 158, 255, 0.4);
      }

      /* 변경 표시 */
      .unsaved-indicator {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ef4444;
        display: none;
        animation: pulse 2s ease-in-out infinite;
      }

      .unsaved-indicator.visible {
        display: inline-block;
      }

      @keyframes pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }

      /* 포커스 개선 */
      *:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }

      button:focus-visible,
      input:focus-visible,
      textarea:focus-visible,
      select:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 2px;
      }

      @media (max-width: 1180px) {
        .layout {
          flex-direction: column;
          height: auto;
        }

        .sidebar {
          width: 100%;
          max-height: 260px;
          height: auto;
          position: static;
        }

        .workspace {
          flex-direction: column;
        }

        .toc-panel {
          width: 100%;
          max-height: 200px;
          height: auto;
          position: static;
        }

        .comment-panel {
          width: 100%;
          min-height: 240px;
          height: auto;
          position: static;
        }

        .topbar {
          position: static;
          flex-wrap: wrap;
          gap: 12px;
        }

        .topbar-group.center {
          flex-basis: 100%;
          min-width: auto;
        }

        .topbar-group.right {
          flex-basis: auto;
          flex-wrap: wrap;
          gap: 8px;
        }

        .editor-header {
          padding: 4px 8px 0;
        }
      }
    </style>
  </head>
  <body>
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-header">모듈</div>
        <ul id="moduleList" class="module-list"></ul>
        <div id="moduleEmpty" class="empty-state" style="display: none">
          모듈이 없습니다.
        </div>
      </aside>
      <main class="content">
        <div class="topbar">
          <div class="topbar-group left">
            <button id="toggleModeBtn" class="toggle-mode">읽기</button>
            <button
              id="themeToggleBtn"
              class="theme-toggle"
              title="다크 모드"
              aria-label="테마 전환"
            >
              🌙
            </button>
            <button
              id="toggleTocBtn"
              class="toggle-toc"
              title="목차 패널"
              aria-label="목차 표시"
            >
              📑
            </button>
          </div>
          <div class="topbar-group center">
            <div class="search-container">
              <span class="search-icon">🔍</span>
              <input
                id="searchInput"
                type="text"
                class="search-input"
                placeholder="메뉴얼 검색..."
              />
              <div id="searchResults" class="search-results"></div>
            </div>
          </div>
          <div class="topbar-group right">
            <div class="topbar-version-group">
              <select id="versionSelect"></select>
              <button id="loadVersionBtn" type="button" disabled>
                불러오기
              </button>
              <button id="revertVersionBtn" type="button" disabled>복원</button>
            </div>
            <button id="saveBtn" disabled>
              <span class="unsaved-indicator" id="unsavedIndicator"></span>
              저장
            </button>
          </div>
        </div>
        <div class="workspace">
          <!-- 목차/북마크 패널 -->
          <aside id="tocPanel" class="toc-panel">
            <div class="toc-header">
              목차
              <button
                id="tocToggleBtn"
                class="toc-toggle-btn"
                title="목차 닫기"
              >
                ⨯
              </button>
            </div>
            <div id="tocContent" class="toc-content active">
              <ul id="tocList" class="toc-list">
                <div class="empty-toc">목차를 불러오는 중...</div>
              </ul>
            </div>
          </aside>

          <div class="editor-area">
            <div class="editor-header">
              <div class="badge-group">
                <span id="moduleBadge" class="badge">모듈: -</span>
                <span id="versionBadge" class="badge ghost">버전: 최신</span>
                <span id="updatedBadge" class="badge comment-chip">
                  최종 수정: -
                </span>
              </div>
              <input
                id="titleInput"
                type="text"
                placeholder="메뉴얼 제목"
                disabled
                style="
                  width: 100%;
                  padding: 10px 14px;
                  border: 1px solid var(--border);
                  border-radius: 8px;
                  font-size: 14px;
                  font-weight: 500;
                  background: var(--panel-strong);
                  color: var(--text);
                  transition: all 200ms ease;
                "
              />
            </div>
            <div class="editor-wrap">
              <div id="editor"></div>
            </div>
          </div>

          <aside class="comment-panel">
            <div class="comment-header">댓글</div>
            <div id="commentList" class="comment-list"></div>
            <div class="comment-input">
              <textarea
                id="commentInput"
                placeholder="댓글을 입력하세요..."
              ></textarea>
              <button id="commentSaveBtn" disabled>등록</button>
            </div>
          </aside>
        </div>
      </main>
    </div>

    <!-- 토스트 컨테이너 -->
    <div id="toastContainer" class="toast-container"></div>

    <!-- 스크롤 탑 버튼 -->
    <button id="scrollTopBtn" class="scroll-top" aria-label="맨 위로">↑</button>

    <script src="/resources/froala-editor/js/froala_editor.pkgd.min.js"></script>
    <script>
      const isLocalhost = window.location.hostname === 'localhost';
      const baseUrl = isLocalhost ? 'http://localhost:8080' : '';
      const froalaBaseUrl = isLocalhost
        ? 'http://localhost:7070/wf_ftp/froala/'
        : '../froala/';

      // URL 파라미터에서 userId 가져오기
      const urlParams = new URLSearchParams(window.location.search);
      const userIdFromParam = urlParams.get('userId');

      const state = {
        userId:
          window.sessionStorage.getItem('loginFlagUser') ||
          userIdFromParam ||
          '',
        lang: window.localStorage.getItem('lang') || 'ko',
        theme:
          window.localStorage.getItem('theme') ||
          (window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'),
        moduleCode: null,
        moduleName: null,
        lastUpdatedAt: '',
        editor: null,
        isEditMode: false,
        hasUnsavedChanges: false,
        autoSaveTimer: null,
        initialContent: '',
        currentTocHeadings: [],
        searchIndex: {},
        templates: {
          basic: '<h1>제목</h1><p>내용을 입력하세요.</p>',
          guide:
            '<h1>가이드</h1><h2>소개</h2><p></p><h2>단계별 설명</h2><p></p><h2>예제</h2><p></p><h2>FAQ</h2><p></p>',
          faq: '<h1>FAQ</h1><h2>자주 묻는 질문</h2><h3>Q. 질문을 입력하세요</h3><p>A. 답변을 입력하세요.</p>',
          api: '<h1>API 문서</h1><h2>개요</h2><p></p><h2>엔드포인트</h2><h3>GET /api/...</h3><p></p><h2>파라미터</h2><p></p><h2>응답</h2><p></p>',
        },
        currentTemplate: 'basic',
        isTocCollapsed: false,
      };

      // URL 파라미터 사용 후 제거
      if (userIdFromParam) {
        // sessionStorage에 저장
        window.sessionStorage.setItem('loginFlagUser', userIdFromParam);
        var url = new URL(window.location);
        url.searchParams.delete('userId');
        window.history.replaceState({}, '', url);
      }

      // ===== 테마 관리 함수 =====
      function initTheme() {
        const html = document.documentElement;
        if (state.theme === 'dark') {
          html.classList.add('dark-mode');
          updateThemeIcon();
        } else {
          html.classList.remove('dark-mode');
          updateThemeIcon();
        }
      }

      function toggleTheme() {
        const html = document.documentElement;
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        window.localStorage.setItem('theme', state.theme);

        if (state.theme === 'dark') {
          html.classList.add('dark-mode');
        } else {
          html.classList.remove('dark-mode');
        }
        updateThemeIcon();
      }

      function updateThemeIcon() {
        const btn = document.getElementById('themeToggleBtn');
        if (btn) {
          btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
          btn.title = state.theme === 'dark' ? '라이트 모드' : '다크 모드';
        }
      }

      // 시스템 테마 감지
      const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      darkModeQuery.addEventListener('change', (e) => {
        if (!window.localStorage.getItem('theme')) {
          state.theme = e.matches ? 'dark' : 'light';
          initTheme();
        }
      });

      // ===== UI/UX 유틸리티 함수 =====

      // 토스트 알림 표시
      function showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = 'toast ' + type;

        const iconMap = {
          success: '\u2713',
          error: '\u2715',
          info: 'i',
          warning: '\u26A0',
        };

        toast.innerHTML =
          '<div class="toast-icon">' +
          iconMap[type] +
          '</div><div>' +
          message +
          '</div>';

        container.appendChild(toast);

        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateX(100%)';
          setTimeout(() => {
            if (toast.parentNode) {
              toast.parentNode.removeChild(toast);
            }
          }, 300);
        }, 3000);
      }

      // 로딩 오버레이 표시
      let loadingOverlay = null;
      function showLoading() {
        if (loadingOverlay) return;
        loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'loading-overlay';
        loadingOverlay.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(loadingOverlay);
      }

      function hideLoading() {
        if (loadingOverlay && loadingOverlay.parentNode) {
          loadingOverlay.parentNode.removeChild(loadingOverlay);
          loadingOverlay = null;
        }
      }

      // 확인 다이얼로그 표시
      function showConfirmDialog(title, message, onConfirm) {
        const overlay = document.createElement('div');
        overlay.className = 'dialog-overlay';

        const dialog = document.createElement('div');
        dialog.className = 'dialog';
        dialog.innerHTML =
          '<div class="dialog-title">' +
          title +
          '</div>' +
          '<div class="dialog-message">' +
          message +
          '</div>' +
          '<div class="dialog-actions">' +
          '<button class="dialog-button secondary">\ucde8\uc18c</button>' +
          '<button class="dialog-button primary">\ud655\uc778</button>' +
          '</div>';

        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        const closeDialog = () => {
          if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        };

        dialog.querySelector('.secondary').addEventListener('click', () => {
          closeDialog();
        });

        dialog.querySelector('.primary').addEventListener('click', async () => {
          closeDialog();
          if (onConfirm) {
            await onConfirm();
          }
        });

        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) {
            closeDialog();
          }
        });
      }

      // 변경사항 표시 업데이트
      function setUnsavedChanges(hasChanges) {
        state.hasUnsavedChanges = hasChanges;
        const indicator = document.getElementById('unsavedIndicator');
        if (hasChanges) {
          indicator.classList.add('visible');
          // 변경사항이 있으면 저장 버튼 활성화
          if (state.isEditMode) {
            saveBtn.disabled = false;
          }
        } else {
          indicator.classList.remove('visible');
          // 변경사항이 없으면 저장 버튼 비활성화
          if (state.isEditMode) {
            saveBtn.disabled = !state.userId || !state.moduleCode;
          }
        }
      }

      // 페이지 나가기 전 경고
      window.addEventListener('beforeunload', (e) => {
        if (state.hasUnsavedChanges && state.isEditMode) {
          e.preventDefault();
          e.returnValue = '';
          return '';
        }
      });

      // 스크롤 탑 버튼
      const scrollTopBtn = document.getElementById('scrollTopBtn');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          scrollTopBtn.classList.add('visible');
        } else {
          scrollTopBtn.classList.remove('visible');
        }
      });

      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // 자동 저장
      function startAutoSave() {
        if (state.autoSaveTimer) {
          clearInterval(state.autoSaveTimer);
        }
        state.autoSaveTimer = setInterval(
          () => {
            if (
              state.hasUnsavedChanges &&
              state.isEditMode &&
              state.moduleCode
            ) {
              saveManual(true);
            }
          },
          5 * 60 * 1000,
        ); // 5분마다
      }

      function stopAutoSave() {
        if (state.autoSaveTimer) {
          clearInterval(state.autoSaveTimer);
          state.autoSaveTimer = null;
        }
      }

      // 키보드 단축키
      document.addEventListener('keydown', (e) => {
        // Ctrl+S: 저장
        if (e.ctrlKey && e.key === 's') {
          e.preventDefault();
          if (!saveBtn.disabled && state.isEditMode) {
            saveManual();
          }
        }
        // Ctrl+E: 편집 모드 전환
        else if (e.ctrlKey && e.key === 'e') {
          e.preventDefault();
          if (state.moduleCode) {
            toggleMode();
          }
        }
        // Esc: 읽기 모드로
        else if (e.key === 'Escape' && state.isEditMode) {
          if (state.hasUnsavedChanges) {
            showConfirmDialog(
              '\ubcc0\uacbd\uc0ac\ud56d \ud655\uc778',
              '\uc800\uc7a5\ud558\uc9c0 \uc54a\uc740 \ubcc0\uacbd\uc0ac\ud56d\uc774 \uc788\uc2b5\ub2c8\ub2e4. \uc77d\uae30 \ubaa8\ub4dc\ub85c \uc804\ud658\ud558\uc2dc\uaca0\uc2b5\ub2c8\uae4c?',
              () => {
                setUnsavedChanges(false);
                setEditMode(false);
              },
            );
          } else {
            setEditMode(false);
          }
        }
      });

      const moduleListEl = document.getElementById('moduleList');
      const moduleEmptyEl = document.getElementById('moduleEmpty');
      const titleInput = document.getElementById('titleInput');
      const saveBtn = document.getElementById('saveBtn');
      const versionSelect = document.getElementById('versionSelect');
      const loadVersionBtn = document.getElementById('loadVersionBtn');
      const revertVersionBtn = document.getElementById('revertVersionBtn');
      const commentListEl = document.getElementById('commentList');
      const commentInput = document.getElementById('commentInput');
      const commentSaveBtn = document.getElementById('commentSaveBtn');
      const moduleBadgeEl = document.getElementById('moduleBadge');
      const versionBadgeEl = document.getElementById('versionBadge');
      const updatedBadgeEl = document.getElementById('updatedBadge');
      const toggleModeBtn = document.getElementById('toggleModeBtn');

      // 새로운 요소들
      const tocPanel = document.getElementById('tocPanel');
      const tocToggleBtn = document.getElementById('tocToggleBtn');
      const toggleTocBtn = document.getElementById('toggleTocBtn');
      const tocContent = document.getElementById('tocContent');
      const tocList = document.getElementById('tocList');
      const searchInput = document.getElementById('searchInput');
      const searchResults = document.getElementById('searchResults');

      function setStatus(text) {
        // 상태 요소가 없으면 무시
      }

      function setEditMode(isEdit) {
        state.isEditMode = isEdit;

        if (isEdit) {
          // 에디터 모드 활성화
          toggleModeBtn.textContent = '편집';
          toggleModeBtn.classList.add('edit-mode');
          titleInput.disabled = false;
          saveBtn.disabled = !state.userId || !state.moduleCode;
          commentSaveBtn.disabled = !state.userId || !state.moduleCode;
          state.editor.undo.reset();
          document.getElementById('editor').classList.remove('editor-disabled');
          state.initialContent = state.editor.html.get();
          startAutoSave();

          // 새 매뉴얼이면 템플릿 선택 다이얼로그 표시
          const currentContent = state.editor.html.get();
          if (
            !currentContent ||
            currentContent === '<p></p>' ||
            currentContent === '<p><br></p>'
          ) {
            setTimeout(() => {
              showTemplateSelectionDialog();
            }, 300);
          }
        } else {
          // 읽기 모드 활성화
          toggleModeBtn.textContent = '읽기';
          toggleModeBtn.classList.remove('edit-mode');
          titleInput.disabled = true;
          saveBtn.disabled = true;
          commentSaveBtn.disabled = !state.userId || !state.moduleCode;
          document.getElementById('editor').classList.add('editor-disabled');
          setUnsavedChanges(false);
          stopAutoSave();
        }
      }

      function toggleMode() {
        if (state.hasUnsavedChanges && state.isEditMode) {
          showConfirmDialog(
            '변경사항 확인',
            '저장하지 않은 변경사항이 있습니다. 저장하지 않고 종료하시겠습니까?',
            () => {
              setUnsavedChanges(false);
              setEditMode(false);
            },
          );
        } else {
          setEditMode(!state.isEditMode);
        }
      }

      function getSelectedVersionLabel() {
        const selected = versionSelect.options[versionSelect.selectedIndex];
        if (selected && selected.value) {
          return selected.textContent;
        }
        return '최신';
      }

      function updateBadges() {
        moduleBadgeEl.textContent =
          state.moduleName && state.moduleName.trim()
            ? '모듈: ' + state.moduleName
            : '모듈: -';
        versionBadgeEl.textContent = '버전: ' + getSelectedVersionLabel();
        const relativeUpdated = state.lastUpdatedAt
          ? formatRelativeTime(state.lastUpdatedAt)
          : '-';
        updatedBadgeEl.textContent = '최종 수정: ' + relativeUpdated;
      }

      function setActiveModule(code, name) {
        state.moduleCode = code;
        state.moduleName = name;
        titleInput.value = name || '';
        updateBadges();
        Array.from(moduleListEl.children).forEach((li) => {
          li.classList.toggle('active', li.dataset.code === code);
        });
        loadManual();
        loadVersions();
        loadComments();
        setEditMode(false);
      }

      async function fetchJson(url, options) {
        const response = await fetch(url, {
          credentials: 'same-origin',
          ...options,
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        return response.json();
      }

      async function loadModules() {
        if (!state.userId) {
          moduleEmptyEl.style.display = 'block';
          moduleEmptyEl.textContent = '로그인 세션이 없습니다.';
          return;
        }

        setStatus('모듈 불러오는 중...');
        showLoading();
        const url =
          baseUrl +
          '/com/common/jvStoreFunction_Get_AuthModule?USR_ID=' +
          encodeURIComponent(state.userId) +
          '&LANG_CD=' +
          encodeURIComponent(state.lang);

        try {
          const data = await fetchJson(url);
          moduleListEl.innerHTML = '';

          if (!data || data.length === 0) {
            moduleEmptyEl.style.display = 'block';
            setStatus('모듈 없음');
            showToast('권한이 있는 모듈이 없습니다.', 'info');
            return;
          }

          moduleEmptyEl.style.display = 'none';

          data.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = item.PNAME || item.ITEM_ID || '모듈';
            li.dataset.code = item.MYCODE || item.ITEM_ID || '';
            li.addEventListener('click', () => {
              setActiveModule(li.dataset.code, li.textContent);
            });
            moduleListEl.appendChild(li);

            if (index === 0) {
              setActiveModule(li.dataset.code, li.textContent);
            }
          });

          setStatus('준비됨');
          showToast('모듈을 불러왔습니다.', 'success');
        } catch (err) {
          moduleEmptyEl.style.display = 'block';
          moduleEmptyEl.textContent = '모듈 불러오기에 실패했습니다.';
          setStatus('오류');
          showToast('모듈을 불러오지 못했습니다.', 'error');
        } finally {
          hideLoading();
        }
      }

      async function loadManual() {
        if (!state.moduleCode) {
          return;
        }

        setStatus('메뉴얼 불러오는 중...');
        showLoading();
        const url =
          baseUrl +
          '/com/manual/jvManual_Get?MODULE_CODE=' +
          encodeURIComponent(state.moduleCode) +
          '&USR_ID=' +
          encodeURIComponent(state.userId) +
          '&LANG_CD=' +
          encodeURIComponent(state.lang);

        try {
          const data = await fetchJson(url);
          if (data && data.length > 0) {
            const item = data[0];
            titleInput.value = item.TITLE || state.moduleName || '';
            state.editor.html.set(item.CONTENT_HTML || '');
            if (item.UPDATED_AT) {
              setStatus('최종 수정: ' + item.UPDATED_AT);
              state.lastUpdatedAt = item.UPDATED_AT;
            } else {
              setStatus('불러옴');
              state.lastUpdatedAt = '';
            }
            updateBadges();
          } else {
            // 새 매뉴얼
            titleInput.value = state.moduleName || '';
            state.editor.html.set('');
            setStatus('새 매뉴얼');
            state.lastUpdatedAt = '';
            updateBadges();
            showToast(
              '📝 이 모듈의 매뉴얼이 없습니다. 편집 버튼을 눌러 생성하세요!',
              'info',
            );
          }
          setUnsavedChanges(false);
          // 콘텐츠 로드 후 목차 생성
          setTimeout(() => {
            generateTableOfContents();
          }, 50);
        } catch (err) {
          setStatus('메뉴얼 불러오기 실패');
          showToast('메뉴얼을 불러오지 못했습니다.', 'error');
        } finally {
          hideLoading();
        }
      }

      function setVersionControls() {
        const hasVersion = !!versionSelect.value;
        loadVersionBtn.disabled = !hasVersion;
        revertVersionBtn.disabled = !hasVersion || !state.userId;
        updateBadges();
      }

      async function loadVersions() {
        if (!state.moduleCode) {
          versionSelect.innerHTML = '';
          setVersionControls();
          return;
        }

        const url =
          baseUrl +
          '/com/manual/jvManual_Version_List?MODULE_CODE=' +
          encodeURIComponent(state.moduleCode);

        try {
          const data = await fetchJson(url);
          versionSelect.innerHTML = '';

          if (!data || data.length === 0) {
            const option = document.createElement('option');
            option.value = '';
            option.textContent = '버전 없음';
            versionSelect.appendChild(option);
            setVersionControls();
            return;
          }

          // 최신 버전의 수정 시간 추출 및 업데이트
          if (data && data.length > 0) {
            state.lastUpdatedAt =
              data[0].CREATED_AT || data[0].UPDATED_AT || '';
            updateBadges();
          }

          const placeholder = document.createElement('option');
          placeholder.value = '';
          placeholder.textContent = '버전 선택';
          versionSelect.appendChild(placeholder);

          data.forEach((item) => {
            const option = document.createElement('option');
            option.value = item.VERSION_ID;
            option.textContent =
              (item.TITLE || state.moduleName || '메뉴얼') +
              ' (' +
              (item.CREATED_AT || '') +
              ')';
            versionSelect.appendChild(option);
          });

          setVersionControls();
        } catch (err) {
          console.error('버전 목록 불러오기 실패:', err);
          versionSelect.innerHTML = '';
          const option = document.createElement('option');
          option.value = '';
          option.textContent = '버전 불러오기 실패';
          versionSelect.appendChild(option);
          setVersionControls();
        }
      }

      async function loadVersion() {
        const versionId = versionSelect.value;
        if (!versionId) {
          return;
        }

        setStatus('버전 불러오는 중...');
        const url =
          baseUrl +
          '/com/manual/jvManual_Version_Get?VERSION_ID=' +
          encodeURIComponent(versionId);

        try {
          const data = await fetchJson(url);
          if (data && data.length > 0) {
            const item = data[0];
            titleInput.value = item.TITLE || state.moduleName || '';
            state.editor.html.set(item.CONTENT_HTML || '');
            setStatus('버전 불러옴');
            state.lastUpdatedAt = item.CREATED_AT || item.UPDATED_AT || '';
            updateBadges();
          } else {
            setStatus('버전을 찾을 수 없습니다');
          }
        } catch (err) {
          setStatus('버전 불러오기 실패');
        }
      }

      async function revertVersion() {
        const versionId = versionSelect.value;
        if (!versionId || !state.userId) {
          return;
        }

        showConfirmDialog(
          '버전 복원 확인',
          '이 버전으로 복원하면 현재 내용이 덮어쓰기 됩니다. 계속하시겠습니까?',
          async () => {
            setStatus('복원 중...');
            showLoading();
            const payload = new URLSearchParams({
              VERSION_ID: versionId,
              USR_ID: state.userId,
            });

            try {
              await fetchJson(baseUrl + '/com/manual/jvManual_Version_Revert', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: payload.toString(),
              });
              await loadManual();
              await loadVersions();
              setStatus('복원 완료');
              showToast('버전을 복원했습니다.', 'success');
            } catch (err) {
              setStatus('복원 실패');
              showToast('버전 복원에 실패했습니다.', 'error');
            } finally {
              hideLoading();
            }
          },
        );
      }

      function formatRelativeTime(dateString) {
        if (!dateString) return '';

        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffSecs = Math.floor(diffMs / 1000);
        const diffMins = Math.floor(diffSecs / 60);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffSecs < 60) {
          return '방금';
        } else if (diffMins < 60) {
          return diffMins + '분 전';
        } else if (diffHours < 24) {
          return diffHours + '시간 전';
        } else if (diffDays < 7) {
          return diffDays + '일 전';
        } else if (diffDays < 30) {
          const weeks = Math.floor(diffDays / 7);
          return weeks + '주 전';
        } else {
          // 월 이상이면 날짜 형식으로 표시
          const yyyy = date.getFullYear();
          const mm = String(date.getMonth() + 1).padStart(2, '0');
          const dd = String(date.getDate()).padStart(2, '0');
          return yyyy + '-' + mm + '-' + dd;
        }
      }

      function scrollCommentsToTop() {
        setTimeout(() => {
          commentListEl.scrollTop = 0;
        }, 100);
      }

      function renderComments(items) {
        commentListEl.innerHTML = '';

        if (!items || items.length === 0) {
          const empty = document.createElement('div');
          empty.className = 'empty-state';
          empty.textContent = '등록된 댓글이 없습니다.';
          commentListEl.appendChild(empty);
          scrollCommentsToTop();
          return;
        }

        const sorted = items
          .slice()
          .sort((a, b) => new Date(b.CREATED_AT) - new Date(a.CREATED_AT));
        let lastDateKey = '';

        sorted.forEach((item) => {
          const dateKey = formatDateKey(item.CREATED_AT);
          if (dateKey && dateKey !== lastDateKey) {
            const dateHeader = document.createElement('div');
            dateHeader.className = 'comment-date';
            dateHeader.textContent = dateKey;
            commentListEl.appendChild(dateHeader);
            lastDateKey = dateKey;
          }

          const card = document.createElement('div');
          card.className = 'comment-item';

          const meta = document.createElement('div');
          meta.className = 'comment-meta';
          const displayName = item.USER_NAME || item.CREATED_BY || '';
          const relativeTime = formatRelativeTime(item.CREATED_AT);
          meta.textContent = displayName + ' ' + relativeTime;

          const text = document.createElement('div');
          text.className = 'comment-text';
          text.textContent = item.COMMENT_TEXT || '';

          card.appendChild(meta);
          card.appendChild(text);
          commentListEl.appendChild(card);
        });

        scrollCommentsToTop();
      }

      function formatDateKey(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        if (Number.isNaN(date.getTime())) return '';
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        return yyyy + '-' + mm + '-' + dd;
      }

      async function loadComments() {
        if (!state.moduleCode) {
          commentListEl.innerHTML = '';
          return;
        }

        const url =
          baseUrl +
          '/com/manual/jvManual_Comment_List?MODULE_CODE=' +
          encodeURIComponent(state.moduleCode);

        try {
          const data = await fetchJson(url);
          renderComments(data);
        } catch (err) {
          renderComments([]);
        }
      }

      async function saveComment() {
        if (!state.userId || !state.moduleCode) {
          showToast('로그인 정보가 없습니다.', 'error');
          return;
        }

        const text = commentInput.value.trim();
        if (!text) {
          showToast('댓글을 입력하세요.', 'warning');
          return;
        }

        const payload = new URLSearchParams({
          MODULE_CODE: state.moduleCode,
          COMMENT_TEXT: text,
          USR_ID: state.userId,
        });

        try {
          const response = await fetchJson(
            baseUrl + '/com/manual/jvManual_Comment_Save',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: payload.toString(),
            },
          );

          commentInput.value = '';
          await loadComments();
          showToast('댓글을 등록했습니다.', 'success');
        } catch (err) {
          setStatus('댓글 등록 실패');
          showToast('댓글 등록에 실패했습니다.', 'error');
        }
      }

      // ===== 목차/북마크/검색 기능 =====

      // 헤더 오프셋을 고려한 스크롤 함수
      function scrollToElementWithOffset(element, offset = 100) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }

      // 에디터 콘텐츠에서 heading 추출 후 목차 생성
      function generateTableOfContents() {
        const editorContent = document.querySelector('.fr-element');
        if (!editorContent) return;

        state.currentTocHeadings = [];
        const headings = editorContent.querySelectorAll('h1, h2, h3');

        tocList.innerHTML = '';

        if (headings.length === 0) {
          tocList.innerHTML = '<div class="empty-toc">제목이 없습니다.</div>';
          return;
        }

        headings.forEach((heading, index) => {
          const id = 'heading-' + index;
          heading.id = id;

          const li = document.createElement('li');
          li.className = 'toc-item ' + heading.tagName.toLowerCase();
          li.textContent = heading.textContent;
          li.dataset.id = id;

          li.addEventListener('click', () => {
            scrollToElementWithOffset(heading, 100);
            document
              .querySelectorAll('.toc-item.active')
              .forEach((el) => el.classList.remove('active'));
            li.classList.add('active');
          });

          tocList.appendChild(li);

          state.currentTocHeadings.push({
            id: id,
            text: heading.textContent,
            level: parseInt(heading.tagName[1]),
          });
        });

        // 자동 인덱싱
        updateSearchIndex();
      }

      // 검색 인덱스 업데이트
      function updateSearchIndex() {
        const content = state.editor.html.get();
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;

        state.searchIndex = {};
        const paragraphs = tempDiv.querySelectorAll('p, h1, h2, h3, li');

        paragraphs.forEach((el, index) => {
          const text = el.textContent.trim();
          if (text) {
            const words = text.toLowerCase().split(/\s+/);
            words.forEach((word) => {
              if (!state.searchIndex[word]) {
                state.searchIndex[word] = [];
              }
              state.searchIndex[word].push({
                id: index,
                text: text.substring(0, 100),
                element: el.tagName,
              });
            });
          }
        });
      }

      // 전문 검색 기능
      function performSearch(query) {
        if (!query.trim()) {
          searchResults.classList.remove('active');
          return;
        }

        const results = [];
        const queryLower = query.toLowerCase();
        const editorContent = document.querySelector('.fr-element');

        if (!editorContent) return;

        const paragraphs = editorContent.querySelectorAll('p, h1, h2, h3, li');
        paragraphs.forEach((el, index) => {
          const text = el.textContent.toLowerCase();
          if (text.includes(queryLower)) {
            results.push({
              id: 'search-' + index,
              title: el.tagName,
              snippet: el.textContent.substring(0, 80),
              element: el,
            });
          }
        });

        renderSearchResults(results, query);
      }

      // 검색 결과 렌더링
      function renderSearchResults(results, query) {
        searchResults.innerHTML = '';

        if (results.length === 0) {
          searchResults.innerHTML =
            '<div class="search-result-empty">검색 결과가 없습니다.</div>';
          searchResults.classList.add('active');
          return;
        }

        results.slice(0, 8).forEach((result) => {
          const item = document.createElement('div');
          item.className = 'search-result-item';

          // 쿼리 강조 표시
          const snippet = result.snippet.replace(
            new RegExp(query, 'gi'),
            '<mark style="background: var(--accent-soft);">$&</mark>',
          );

          item.innerHTML =
            '<div class="search-result-title">' +
            result.title +
            '</div>' +
            '<div class="search-result-snippet">' +
            snippet +
            '</div>';

          item.addEventListener('click', () => {
            scrollToElementWithOffset(result.element, 100);
            searchResults.classList.remove('active');
            searchInput.value = '';
          });

          searchResults.appendChild(item);
        });

        searchResults.classList.add('active');
      }

      // 목차 패널 토글
      function toggleTocPanel() {
        state.isTocCollapsed = !state.isTocCollapsed;
        tocPanel.classList.toggle('collapsed', state.isTocCollapsed);
        localStorage.setItem('toc_collapsed', state.isTocCollapsed);
      }

      // 템플릿 적용
      function applyTemplate(templateName) {
        if (!state.isEditMode) {
          showToast('편집 모드에서만 템플릿을 적용할 수 있습니다.', 'info');
          return;
        }

        showConfirmDialog(
          '템플릿 적용',
          '현재 내용이 템플릿으로 대체됩니다. 계속하시겠습니까?',
          () => {
            const template =
              state.templates[templateName] || state.templates.basic;
            state.editor.html.set(template);
            setUnsavedChanges(true);
            generateTableOfContents();
            showToast('템플릿을 적용했습니다.', 'success');
          },
        );
      }

      // 매뉴얼 참조 추가 (링크 삽입)
      function insertManualLink(moduleName, heading = '') {
        if (!state.editor) return;

        const link =
          '#manual/' + state.moduleCode + (heading ? '#' + heading : '');
        const text = moduleName + (heading ? ' > ' + heading : '');

        state.editor.popups.hide('link.edit');
        state.editor.selection
          .getText()
          .then((selected) => {
            const finalText = selected || text;
            state.editor.link.insert(link, finalText);
            setUnsavedChanges(true);
          })
          .catch(() => {
            state.editor.link.insert(link, text);
            setUnsavedChanges(true);
          });
      }

      // 기본 포맷 선택 다이얼로그 표시
      function showTemplateSelectionDialog() {
        const overlay = document.createElement('div');
        overlay.className = 'template-dialog-overlay';

        const dialog = document.createElement('div');
        dialog.className = 'template-dialog';

        dialog.innerHTML = `
          <div class="template-dialog-title">어떤 포맷으로 시작하시겠습니까?</div>
          <div class="template-dialog-subtitle">템플릿을 선택하면 기본 구조가 자동으로 입력됩니다.</div>
          
          <div class="template-grid">
            <div class="template-option" data-template="basic">
              <div class="template-option-icon">📝</div>
              <div class="template-option-name">기본</div>
              <div class="template-option-desc">제목 + 본문</div>
            </div>
            
            <div class="template-option" data-template="guide">
              <div class="template-option-icon">📚</div>
              <div class="template-option-name">가이드</div>
              <div class="template-option-desc">소개~FAQ</div>
            </div>
            
            <div class="template-option" data-template="faq">
              <div class="template-option-icon">❓</div>
              <div class="template-option-name">FAQ</div>
              <div class="template-option-desc">Q&A 형식</div>
            </div>
            
            <div class="template-option" data-template="api">
              <div class="template-option-icon">⚙️</div>
              <div class="template-option-name">API</div>
              <div class="template-option-desc">API 문서</div>
            </div>
          </div>
          
          <div class="template-dialog-actions">
            <button class="template-dialog-btn skip">넘어가기</button>
            <button class="template-dialog-btn select" data-template="">템플릿 선택</button>
          </div>
        `;

        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        // 템플릿 옵션 클릭
        dialog.querySelectorAll('.template-option').forEach((option) => {
          option.addEventListener('click', () => {
            const template = option.dataset.template;
            dialog.querySelectorAll('.template-option').forEach((o) => {
              o.style.borderColor = '';
              o.style.background = '';
            });
            option.style.borderColor = 'var(--accent)';
            option.style.background = 'var(--accent-soft)';
            dialog.querySelector('.select').dataset.template = template;
          });
        });

        // 넘어가기 버튼
        dialog.querySelector('.skip').addEventListener('click', () => {
          if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        });

        // 선택 버튼
        dialog.querySelector('.select').addEventListener('click', () => {
          const selectedTemplate =
            dialog.querySelector('.select').dataset.template;
          if (selectedTemplate) {
            applyTemplate(selectedTemplate);
            if (overlay.parentNode) {
              overlay.parentNode.removeChild(overlay);
            }
          }
        });

        // 배경 클릭 시 닫기
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) {
            if (overlay.parentNode) {
              overlay.parentNode.removeChild(overlay);
            }
          }
        });
      }

      async function saveManual(isAutoSave = false) {
        if (!state.userId || !state.moduleCode) {
          return;
        }

        setStatus(isAutoSave ? '자동 저장 중...' : '저장 중...');
        if (!isAutoSave) {
          showLoading();
        }
        const payload = new URLSearchParams({
          MODULE_CODE: state.moduleCode,
          TITLE: titleInput.value || state.moduleName || '',
          CONTENT_HTML: state.editor.html.get(),
          USR_ID: state.userId,
          LANG_CD: state.lang,
        });

        try {
          await fetchJson(baseUrl + '/com/manual/jvManual_Save', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: payload.toString(),
          });

          // 저장 시간 업데이트
          state.lastUpdatedAt = new Date().toISOString();

          setStatus(isAutoSave ? '자동 저장 완료' : '저장 완료');
          setUnsavedChanges(false);
          state.initialContent = state.editor.html.get();

          // 버전 목록 새로고침 및 배지 업데이트
          await loadVersions();
          updateBadges();

          // 수동 저장 시에만 이력 댓글 자동 추가
          if (!isAutoSave) {
            try {
              const historyPayload = new URLSearchParams({
                MODULE_CODE: state.moduleCode,
                COMMENT_TEXT: '📝 메뉴얼을 수정했습니다.',
                USR_ID: state.userId,
              });

              const commentResponse = await fetchJson(
                baseUrl + '/com/manual/jvManual_Comment_Save',
                {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                  },
                  body: historyPayload.toString(),
                },
              );

              // 댓글 목록 새로고침
              await loadComments();

              showToast('메뉴얼을 저장했습니다.', 'success');
            } catch (commentErr) {
              // 댓글 저장 실패는 메인 저장은 성공했으므로 경고만 표시
              showToast(
                '메뉴얼을 저장했으나 이력 등록에 실패했습니다.',
                'warning',
              );
            }
          } else {
            showToast('자동 저장되었습니다.', 'info');
          }
        } catch (err) {
          setStatus('저장 실패');
          showToast('저장에 실패했습니다.', 'error');
        } finally {
          if (!isAutoSave) {
            hideLoading();
          }
        }
      }

      function initEditor() {
        state.editor = new FroalaEditor('#editor', {
          heightMin: 400,
          key: 're1H1qB3D2A6E6D6C4hBi1a2d2Za1IXBh1f1THTBPLIIWBORpF1F1E1E4F1C11B7C2B5C3==',
          attribution: false,
          charCounterCount: false,
          // placeholderText: '소개를 입력하세요.',

          fontFamily: {
            '맑은 고딕': '맑은 고딕',
            돋움: '돋움',
            굴림: '굴림',
            바탕: '바탕',
            궁서: '궁서',
            'Arial,Helvetica,sans-serif': 'Arial',
            'Georgia,serif': 'Georgia',
            'Impact,Charcoal,sans-serif': 'Impact',
            'Tahoma,Geneva,sans-serif': 'Tahoma',
            "'Times New Roman',Times,serif": 'Times New Roman',
            'Verdana,Geneva,sans-serif': 'Verdana',
          },

          fontFamilySelection: true,
          fontSizeSelection: true,

          language: window.localStorage.getItem('lang').substring(0, 2),

          linkAlwaysBlank: true,

          toolbarButtons: {
            // Key represents the more button from the toolbar.
            moreText: {
              // List of buttons used in the  group.
              buttons: [
                'bold',
                'italic',
                'underline',
                'fontFamily',
                'fontSize',
                'textColor',
                'strikeThrough',
                'backgroundColor',
                'inlineClass',
                'inlineStyle',
                'clearFormatting',
              ],

              // Alignment of the group in the toolbar.
              align: 'left',

              // By default, 3 buttons are shown in the main toolbar. The rest of them are available when using the more button.
              buttonsVisible: 3,
            },

            moreParagraph: {
              buttons: [
                'alignLeft',
                'alignCenter',
                'formatOLSimple',
                'alignRight',
                'alignJustify',
                'formatOL',
                'formatUL',
                'paragraphFormat',
                'paragraphStyle',
                'lineHeight',
                'outdent',
                'indent',
                'quote',
              ],
              align: 'left',
              buttonsVisible: 3,
            },

            moreRich: {
              buttons: [
                'insertImage',
                'insertTable',
                'insertLink',
                'emoticons',
                'fontAwesome',
                'specialCharacters',
                'embedly',
                'insertHR',
              ],
              align: 'left',
              buttonsVisible: 2,
            },

            moreMisc: {
              buttons: ['undo', 'redo', 'html', 'help'],
              align: 'right',
              buttonsVisible: 2,
            },
          },

          imageDefaultWidth: 0,
          imageDefaultAlign: 'left',
          imageAddNewLine: true,

          imageUploadURL: baseUrl + '/com/froala/examples/servlets/UploadImage',
          imageUploadParams: {
            returnUrl: froalaBaseUrl + 'froalaImage/',
            gubunCode: '01',
          },
          imageAllowedTypes: ['jpeg', 'jpg', 'png'],
          imageMaxSize: 2 * 1024 * 1024,

          fileUpload: false,
          fileUploadURL: baseUrl + '/com/froala/examples/servlets/UploadFile',
          fileUploadParams: {
            returnUrl: froalaBaseUrl + 'froalaFile/',
            gubunCode: '02',
          },
          fileUploadMethod: 'POST',
          fileMaxSize: 20 * 1024 * 1024,
          fileAllowedTypes: [],

          pasteDeniedTags: ['style'],
          pasteDeniedAttrs: ['style', 'class', 'id'],
          pasteAllowedStyleProps: [
            'text-align',
            'font-weight',
            'font-style',
            'text-decoration',
          ],

          events: {
            initialized: function () {
              setEditMode(false);
              loadModules();
            },
            contentChanged: function () {
              if (state.isEditMode && state.moduleCode) {
                const currentContent = state.editor.html.get();
                if (currentContent !== state.initialContent) {
                  setUnsavedChanges(true);
                }
              }
            },
          },
        });
      }

      saveBtn.addEventListener('click', () => saveManual(false));
      versionSelect.addEventListener('change', setVersionControls);
      loadVersionBtn.addEventListener('click', loadVersion);
      revertVersionBtn.addEventListener('click', revertVersion);
      toggleModeBtn.addEventListener('click', toggleMode);
      document
        .getElementById('themeToggleBtn')
        .addEventListener('click', toggleTheme);
      titleInput.addEventListener('input', () => {
        if (state.isEditMode && state.moduleCode) {
          setUnsavedChanges(true);
        }
      });
      commentInput.addEventListener('input', () => {
        commentSaveBtn.disabled =
          !state.userId || !state.moduleCode || !commentInput.value.trim();
      });
      commentSaveBtn.addEventListener('click', saveComment);

      // 목차 이벤트 리스너
      toggleTocBtn.addEventListener('click', toggleTocPanel);
      tocToggleBtn.addEventListener('click', toggleTocPanel);

      // 검색 기능
      searchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
      });

      // 검색 결과 클릭 시 닫기
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
          searchResults.classList.remove('active');
        }
      });

      // 에디터 콘텐츠 변경 시 목차 동적 생성
      const editorContainer = document.getElementById('editor');
      if (editorContainer) {
        const observer = new MutationObserver(() => {
          if (state.isEditMode) {
            generateTableOfContents();
          }
        });
        observer.observe(editorContainer, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }

      // 컨텐츠 로드 시 목차 초기화
      const originalLoadManual = loadManual;
      window.loadManual = async function () {
        await originalLoadManual();
        if (state.editor && state.editor.isReady) {
          setTimeout(() => {
            generateTableOfContents();
          }, 100);
        }
      };

      initTheme();

      // TOC 패널 초기 상태 복원
      const isTocCollapsed = localStorage.getItem('toc_collapsed') === 'true';
      if (isTocCollapsed) {
        state.isTocCollapsed = true;
        tocPanel.classList.add('collapsed');
      }

      initEditor();
    </script>
  </body>
</html>
