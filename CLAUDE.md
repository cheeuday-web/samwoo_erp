# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

iPlusERP is a web-based ERP system for Samwoo Electronics (삼우전자정밀). It is an Eclipse dynamic web project deployed on Apache Tomcat 9 with a Sencha ExtJS 7 Classic frontend and plain Java Servlet backend connecting to Microsoft SQL Server.

## Build & Deployment

**Java backend (Eclipse):**
- Build via Eclipse: Project → Build Project. Compiled classes output to `WebContent/WEB-INF/classes/`.
- Deploy to Tomcat 9 at `C:\Program Files\Apache Software Foundation\Tomcat 9.0\`.
- Java version: JRE 1.8 (jre1.8.0_441).

**Sencha ExtJS frontend (Sencha Cmd):**
From `WebContent/` directory:
```
sencha app build production   # Production build → WebContent/build/production/iPlusERP/
sencha app build development  # Dev build
sencha app watch              # Watch mode (dev server with hot reload)
```
Development mode loads class files individually (no build needed); just refresh the browser.

**No test framework is configured** — there are no automated tests in this project.

## Architecture

### Two-Layer Structure

```
src/com/          ← Java Servlet backend
WebContent/app/   ← Sencha ExtJS frontend
```

### Backend: Java Servlets

All servlets extend either `HttpServlet` or `GenericServlet` and override `service()`. There is no Spring, no DI framework — plain Java EE.

**Package/module structure under `src/com/`:**
| Package | Domain |
|---------|--------|
| `MA/` | Manufacturing (생산관리) |
| `SA/` | Sales (영업관리) |
| `PR/` | Purchase (구매관리) |
| `HR/` | Human Resources (인사/급여) |
| `QC/` | Quality Control (품질관리) |
| `GW/` / `GroupWare/` | Groupware (그룹웨어) |
| `CO/` | Common / System settings |
| `AC/` | Accounting (회계) |
| `CS/` | Customer Service |
| `EIS/` | EIS / Dashboard |
| `util/` | Shared utilities (DBConnect, SessionFilter, SimpleCORSFilter) |
| `etc/` | Shared helpers (ResponseCode, file upload/download, AES, mail) |

**Servlet naming convention:** `jvW{MODULE}{GROUP}_{SCREEN}_{TYPE}.java`
- `LIST` — data retrieval (SELECT, returns JSON array)
- `IUD` — Insert/Update/Delete (mutating operations)
- `COMBO` — dropdown data (small lookup queries)

**URL pattern:** `@WebServlet("/com/{MODULE}/{GROUP}/{ServletClassName}")`
Example: `/com/MA/WMA100/jvWMA105_01_LIST`

**Every servlet follows this pattern:**
1. Get `ServletContext` to read DB credentials from `web.xml` context params
2. Open JDBC connection via `DriverManager.getConnection()`
3. Extract and sanitize parameters with `.trim().replace("'", "''")`
4. Execute a stored procedure: `EXEC SP_{MODULE}{SCREEN}_{TYPE} @PARAM='value',...`
5. Serialize the `ResultSet` to a `JSONArray` using `org.json.simple`
6. Return the response via `out.print(...)`

**Response format differs by servlet type:**
- `LIST` servlets: return a raw `JSONArray` (e.g., `out.print(itemList)`) — the ExtJS store proxy reads `rootProperty: 'data'`
- `IUD` servlets: return a `JSONObject` with `{"success": "true|false", "message": "...", "data": [...]}`

**Two DB connection styles exist:**
- Older (most files): Direct `DriverManager.getConnection()` using context params `driver`/`url`/`username`/`password`
- Newer: `new DBConnect().getConnection()` using JNDI `java:comp/env/jdbc/iPlusERP`

**Debug logging:** Servlets call `System.out.println(sql)` before executing queries — visible in Tomcat console/logs.

**ResponseCode enum** (`src/com/etc/ResponseCode.java`) provides standard error message strings for all error types.

**SQL injection note:** Parameters are concatenated into stored procedure call strings (not using `PreparedStatement` for parameters). The pattern uses `.replace("'", "''")` for basic escaping. This is existing behavior throughout the codebase — do not change this pattern when adding new servlets; follow the existing convention.

### Frontend: Sencha ExtJS 7 Classic

The app name/namespace is `iPlusERP`. Entry points: `WebContent/app.js`, `WebContent/index.html`.

**`app/` directory structure:**
```
app/
  Application.js       ← App class, sets sysId/compCd in localStorage
  app.js               ← Launches app, handles login session, loads user config
  view/                ← Views organized by module then by screen group
    SA/WSA300/         ← e.g., WSA304.js (view), WSA304Controller.js (ViewController)
    MA/WMA100/
    common/            ← Shared: commonToolbar.js, commonToolbar2.js, window components
    main/              ← Main shell: Main.js, ContentPanel.js (tab panel), EastPanel.js
    navigation/        ← Tree-based menu
  controller/
    Root.js            ← Global controller: handles tree navigation → tab panel
    {MODULE}/          ← Module-level controllers (some screens put controller here)
  store/
    Config.js          ← User session/config store (loaded on login)
    {MODULE}/{GROUP}/  ← ViewModel files (named {SCREEN}_ST.js) defining stores per screen
  ux/
    gVar.js            ← All global variables (gUserId, gFactoryCode, etc.) + AES keys
    replaceLocale.js   ← i18n: replaceLocale(koreanText) → translated text
    function.js        ← Login flow and shared utility functions
    override.js        ← ExtJS overrides
    SessionChecker.js  ← Session validation
```

**Controller location — two valid patterns:**
- Co-located in view folder: `app/view/{MODULE}/{GROUP}/{SCREEN}Controller.js` → `Ext.define('iPlusERP.view.{MODULE}.{GROUP}.{SCREEN}Controller', ...)`
- Separate controller folder: `app/controller/{MODULE}/{GROUP}/{SCREEN}Controller.js` → `Ext.define('iPlusERP.controller.{MODULE}.{GROUP}.{SCREEN}Controller', ...)`

Both patterns are valid. Co-located is more common for new screens.

**ViewModel = Store file:** Files in `app/store/{MODULE}/{GROUP}/{SCREEN}_ST.js` extend `Ext.app.ViewModel` (not `Ext.data.Store`). They define multiple named stores inside `stores: {}`. The view binds with `viewModel: { type: '{SCREEN}' }` and controllers access stores via `me.getViewModel().getStore('storeName')`.

```js
// _ST.js pattern
Ext.define('iPlusERP.store.PR.WPR600.WPR602_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR602',
  stores: {
    storeMain: { autoLoad: false, proxy: { ... } },
    cboStore_plant: { autoLoad: true, proxy: { ... } },
  }
});
```

**Screen structure (per screen):** Each screen group folder contains `{SCREEN}.js` (view extending `Ext.panel.Panel`) and `{SCREEN}Controller.js` (ViewController). The `_ST.js` ViewModel lives in `app/store/`.

**Toolbar pattern:** Screens use `xtype: 'commonToolbar2'` docked at top. Buttons (`onNew`, `onView`, `onReg`, `onDelete`, `onPrint`, `onExcel`) are hidden by default — the controller's `init` or `onBoxReady` calls `show()` on the ones that screen needs. The toolbar fires named listeners (`'onNew'`, `'onReg'`, etc.) so the controller must implement methods with those exact names.

**Controller init pattern:**
```js
init: function() {
  this.control({
    'WSA304 #grid_Material': { select: 'onSelect' },
    'WSA304 button': { click: this.onBtn_Click },
  });
},
onBoxReady: function() { this.onView(); }
```

**Global variables** (set in `gVar.js`, populated by `app.js` after login):
- `gUserId`, `gFactoryCode`, `gPlantCode`, `gDeptCode`, `gLevelCode`
- `gSysId`, `gCompCd`, `gUsrCls` (내/외부 구분), `gMolCls`
- `gVdSn`, `gVdCd` — vendor/supplier code for external user screens
- `gSuperUser`, `gAbsolutSuperUser` — permission level flags
- `gServerDate` — use `getServerDateSync()` for current date, not JS `new Date()`
- `gTree` — the navigation TreeStore instance

**Global utility functions** (defined in `ux/function.js`):
- `getServerDateSync()` — returns server-synced `Date` object; always use this instead of `new Date()`
- `onCreateTap(xtype, title)` — opens a new tab in the main ContentPanel
- `showToast(title, message)` — shows a brief success toast notification
- `onCellEditFocus2(rowIndex, dataIndex, grid)` — focuses a specific editable cell in a grid
- `onCellEditFocusAlert(rowIndex, dataIndex, grid)` — focuses a cell and shows a validation alert

**Tab navigation pattern:**
```js
// Open a screen as a new tab
var xtype = onCreateTap('WSA311_VW', '수주 등록');
// Then call the new tab's controller method
Ext.getCmp('ContentPanel').getActiveTab().getController().onView2(key);
```

**Window pattern:** Create with `Ext.create('iPlusERP.view.{MODULE}.{GROUP}.{SCREEN}_WIN01_VW')`, pass data via controller properties before `win.show()`:
```js
var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
win.getController().rSelectRecord = me.rRecord;
win.getController().rRegFlag = false;
win.show();
```

**Common combo endpoint:** `/com/common/jvStoreFunction_GetTCO101` with `extraParams: { CODE_ID1: 'NNN' }` retrieves shared code table combos.

**i18n:** All UI text must be wrapped in `replaceLocale('한글텍스트')`. Unregistered Korean text is auto-saved to the locale DB (endpoint: `/com/CO/WCO400/jvWCO403_01_IUD`). Do not use raw Korean strings in `text:` or `title:` properties without wrapping. Exception: `Ext.Msg.alert` calls are often left unwrapped in legacy code — follow the wrapping pattern in new code.

**API calls:** Use `Ext.manifest.api_url` as the base URL prefix for all `store.proxy.url` and `Ext.Ajax.request` calls. The value varies by build environment (see `app.json`).

**Response handling:** All IUD backend responses follow `{success: "true"/"false", message: "...", data: [...]}`. Check `success == "true"` (string, not boolean). LIST responses are raw arrays consumed by the store proxy.

**Avoid `async: false`** in `Ext.Ajax.request` calls — it blocks the UI thread and is deprecated in modern browsers.

**Always declare variables with `var`** — omitting `var` creates implicit globals that pollute the window scope across screens.

## Key Configuration Files

- `WebContent/WEB-INF/web.xml` — DB connection (`192.168.0.252\mssqlserver_web`, DB: `iPlusERP_New`), file paths, CORS filter config, session timeout (180 min)
- `WebContent/app.json` — ExtJS build config; `development`/`production`/`testing` sections define environment-specific `api_url` values
- `WebContent/WEB-INF/classes/log4j2.xml` — Log4j2 logging config
- `.classpath` — Java source root (`src/`), JRE 1.8, output to `WebContent/WEB-INF/classes/`

## Adding a New Screen

1. **Backend:** Create `src/com/{MODULE}/{GROUP}/jvW{SCREEN}_01_LIST.java` and `jvW{SCREEN}_01_IUD.java` following the existing servlet pattern. Stored proc name matches: `SP_{SCREEN}_01_LIST` / `SP_{SCREEN}_01_IUD`.
2. **ViewModel/Store:** Create `WebContent/app/store/{MODULE}/{GROUP}/{SCREEN}_ST.js` extending `Ext.app.ViewModel` with `alias: 'viewmodel.{SCREEN}'`. Define all stores for the screen in `stores: {}`.
3. **Frontend view:** Create `WebContent/app/view/{MODULE}/{GROUP}/{SCREEN}.js` (panel with `viewModel: { type: '{SCREEN}' }`, `commonToolbar2`, layout, search fields, grid) and `{SCREEN}Controller.js`.
4. **Register menu:** The navigation tree is DB-driven — add the menu entry in the DB (table for module/program codes), not in code.
