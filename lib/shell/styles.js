/**
 * The prototype's stylesheet, mechanically scoped to `.dsh-skill-mcp-hub` and
 * prefixed with `ch-` / `--ch-`. Keeping it as one injected string means the
 * page looks identical in the browser host and the Desktop Electron shell, and
 * the host theme cannot leak into it.
 */
/** Style element marker so a second mount does not duplicate the sheet. */
const STYLE_ID = 'dsh-skill-mcp-hub-styles';
export const STYLES = String.raw `
.dsh-skill-mcp-hub{
  --ch-bg:#f7f6f3; --ch-panel:#fff; --ch-side:#f1f0eb; --ch-ink:#1c1b19; --ch-muted:#6d6961; --ch-faint:#9b968d;
  --ch-line:#e5e2da; --ch-line2:#d6d2c8; --ch-accent:#0e6b60; --ch-accent-dark:#0a5149; --ch-accent-soft:#e3f2ee;
  --ch-blue:#345f9c; --ch-blue-soft:#eaf0f9; --ch-amber:#a87016; --ch-amber-soft:#fbf1dd;
  --ch-red:#ae443b; --ch-red-soft:#faeae7; --ch-green:#2c7850; --ch-green-soft:#e6f3ea;
  --ch-r:12px; --ch-r-sm:8px; --ch-shadow:0 1px 2px rgba(30,28,24,.04),0 8px 26px rgba(30,28,24,.06);
  --ch-shadow-lg:0 18px 60px rgba(30,28,24,.16);
  --ch-drawer-w:468px;
  --ch-sans:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",sans-serif;
  --ch-mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace;
  background:var(--ch-bg); color:var(--ch-ink); font-family:var(--ch-sans); font-size:14px; line-height:1.55;
  -webkit-font-smoothing:antialiased; color-scheme:light; text-align:left; letter-spacing:normal;
  height:100%; min-height:0;
}
.dsh-skill-mcp-hub.ch-layer{display:contents}
.dsh-skill-mcp-hub *,.dsh-skill-mcp-hub *::before,.dsh-skill-mcp-hub *::after{box-sizing:border-box}
.dsh-skill-mcp-hub button,.dsh-skill-mcp-hub input,.dsh-skill-mcp-hub select,.dsh-skill-mcp-hub textarea{font:inherit;color:inherit}
.dsh-skill-mcp-hub button{cursor:pointer}
.dsh-skill-mcp-hub button:focus-visible,.dsh-skill-mcp-hub a:focus-visible,.dsh-skill-mcp-hub input:focus-visible,
.dsh-skill-mcp-hub select:focus-visible,.dsh-skill-mcp-hub textarea:focus-visible,.dsh-skill-mcp-hub [tabindex]:focus-visible{
  outline:2px solid var(--ch-accent);outline-offset:2px
}
.dsh-skill-mcp-hub .ch-i{width:16px;height:16px;flex:none;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dsh-skill-mcp-hub .ch-mono{font-family:var(--ch-mono)}
.dsh-skill-mcp-hub .ch-muted{color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-faint{color:var(--ch-faint)}

/*
 * The page fills its host panel and scrolls the card column itself: the app
 * shell clips (overflow:hidden) the centre column, so a page that only grows
 * would hide every card below the fold. A host that leaves the height auto
 * still gets the old document-scroll behaviour, because the percentage and the
 * fr row both fall back to content height.
 */
.dsh-skill-mcp-hub .ch-app{display:grid;grid-template-columns:236px minmax(0,1fr);grid-template-rows:minmax(0,1fr);height:100%;min-height:0;background:var(--ch-bg)}
.dsh-skill-mcp-hub .ch-sidebar{min-height:0;background:var(--ch-side);border-right:1px solid var(--ch-line);display:flex;flex-direction:column;padding:20px 14px 14px;overflow:auto}
.dsh-skill-mcp-hub .ch-brand{display:flex;align-items:center;gap:10px;padding:0 8px 18px}
.dsh-skill-mcp-hub .ch-mark{width:32px;height:32px;border-radius:9px;background:var(--ch-accent);display:grid;place-items:center;color:#fff;flex:none}
.dsh-skill-mcp-hub .ch-mark .ch-i{width:18px;height:18px}
.dsh-skill-mcp-hub .ch-brand b{display:block;font-size:14px;letter-spacing:.01em}
.dsh-skill-mcp-hub .ch-brand small{display:block;color:var(--ch-faint);font-size:11px}
.dsh-skill-mcp-hub .ch-nav-label{font-size:11px;letter-spacing:.09em;color:var(--ch-faint);text-transform:uppercase;margin:16px 10px 7px;font-weight:600}
.dsh-skill-mcp-hub .ch-nav-item{width:100%;display:flex;align-items:center;gap:9px;border:0;background:transparent;text-align:left;padding:8px 10px;border-radius:9px;color:var(--ch-muted);font-size:13.5px}
.dsh-skill-mcp-hub .ch-nav-item:hover{background:#e9e7e0;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-nav-item.active{background:#fff;color:var(--ch-ink);box-shadow:0 1px 2px rgba(0,0,0,.05);font-weight:600}
.dsh-skill-mcp-hub .ch-count{margin-left:auto;font-size:11px;color:var(--ch-faint);background:#e4e2db;border-radius:20px;padding:0 7px;line-height:19px}
.dsh-skill-mcp-hub .ch-nav-item.active .ch-count{background:var(--ch-accent-soft);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-caret,.dsh-skill-mcp-hub .ch-caret-slot{flex:none;width:16px;height:16px}
.dsh-skill-mcp-hub .ch-caret{transition:transform .2s}
.dsh-skill-mcp-hub .ch-nav-item.open .ch-caret{transform:rotate(90deg)}
.dsh-skill-mcp-hub .ch-subnav{margin:2px 0 4px 18px;padding-left:10px;border-left:1px solid var(--ch-line2);display:grid;gap:1px}
.dsh-skill-mcp-hub .ch-subnav button{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:6px 8px;border-radius:7px;color:var(--ch-muted);font-size:12.5px;text-align:left}
.dsh-skill-mcp-hub .ch-subnav button:hover{background:#e9e7e0;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-subnav button.active{color:var(--ch-accent);background:var(--ch-accent-soft);font-weight:600}
.dsh-skill-mcp-hub .ch-subnav-empty{margin:4px 8px 2px;font-size:12px;line-height:1.45;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-dot{width:7px;height:7px;border-radius:50%;background:var(--ch-agent,var(--ch-faint));flex:none}
.dsh-skill-mcp-hub .ch-side-foot{margin-top:auto;padding-top:16px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-plugin-chip{display:flex;align-items:center;gap:8px;padding:8px 9px;border-radius:9px;background:#e9e7e0;font-size:11.5px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-plugin-chip b{color:var(--ch-ink);font-weight:600}
.dsh-skill-mcp-hub .ch-path-chip{position:relative;margin-top:8px;min-width:0;cursor:default}
.dsh-skill-mcp-hub .ch-path-chip-text{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-path-tip{
  display:none;position:absolute;z-index:6;left:0;right:0;bottom:calc(100% + 6px);
  padding:7px 9px;border-radius:8px;background:var(--ch-ink);color:#f6f4ef;
  font-family:var(--ch-mono);font-size:11px;line-height:1.45;word-break:break-all;
  box-shadow:var(--ch-shadow);pointer-events:none
}
.dsh-skill-mcp-hub .ch-path-chip:hover .ch-path-tip{display:block}
.dsh-skill-mcp-hub .ch-path-chip:hover{z-index:2}
.dsh-skill-mcp-hub .ch-live{display:inline-flex;align-items:center;gap:5px;margin-top:8px;font-size:11px;color:var(--ch-green)}
.dsh-skill-mcp-hub .ch-live i{width:6px;height:6px;border-radius:50%;background:var(--ch-green)}
.dsh-skill-mcp-hub .ch-live.off{color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-live.off i{background:var(--ch-amber)}

.dsh-skill-mcp-hub .ch-main{min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:0 34px 70px;max-width:1500px;width:100%}
.dsh-skill-mcp-hub .ch-topbar{height:62px;display:flex;align-items:center;gap:14px;border-bottom:1px solid var(--ch-line);margin-bottom:26px}
.dsh-skill-mcp-hub .ch-crumb{font-size:12.5px;color:var(--ch-faint);display:flex;align-items:center;gap:7px;min-width:0}
.dsh-skill-mcp-hub .ch-crumb b{color:var(--ch-muted);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-skill-mcp-hub .ch-top-actions{margin-left:auto;display:flex;align-items:center;gap:8px}
.dsh-skill-mcp-hub .ch-searchbox{display:flex;align-items:center;gap:8px;background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:9px;padding:0 10px;height:34px;width:220px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-searchbox input{border:0;background:transparent;outline:0;width:100%;font-size:13px;min-width:0}
.dsh-skill-mcp-hub .ch-searchbox kbd{font-family:var(--ch-sans);font-size:10.5px;border:1px solid var(--ch-line2);border-radius:4px;padding:0 5px;color:var(--ch-faint);background:#faf9f6}
.dsh-skill-mcp-hub .ch-icon-btn{width:32px;height:32px;display:grid;place-items:center;border:1px solid var(--ch-line);background:var(--ch-panel);border-radius:8px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-icon-btn:hover{color:var(--ch-ink);border-color:var(--ch-line2);background:#faf9f6}
.dsh-skill-mcp-hub .ch-icon-btn.ch-ghost{border-color:transparent;background:transparent}
.dsh-skill-mcp-hub .ch-icon-btn.ch-ghost:hover{background:#e9e7e0}

.dsh-skill-mcp-hub .ch-page-head{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px}
.dsh-skill-mcp-hub .ch-eyebrow{color:var(--ch-accent);font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;margin:0 0 5px}
.dsh-skill-mcp-hub h1{font-size:27px;line-height:1.2;letter-spacing:-.02em;margin:0 0 5px;font-weight:650}
.dsh-skill-mcp-hub .ch-lede{margin:0;color:var(--ch-muted);font-size:13.5px;max-width:720px}
.dsh-skill-mcp-hub .ch-head-actions{margin-left:auto;display:flex;gap:8px;align-items:center}
.dsh-skill-mcp-hub .ch-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:9px;border:1px solid var(--ch-line2);background:var(--ch-panel);padding:8px 13px;font-size:13px;font-weight:550;color:var(--ch-ink);min-height:36px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-btn:hover{border-color:#bcb7ab;background:#fcfbf8}
.dsh-skill-mcp-hub .ch-btn.ch-primary{background:var(--ch-accent);border-color:var(--ch-accent);color:#fff;box-shadow:0 2px 6px rgba(14,107,96,.18)}
.dsh-skill-mcp-hub .ch-btn.ch-primary:hover{background:var(--ch-accent-dark)}
.dsh-skill-mcp-hub .ch-btn.ch-danger{color:var(--ch-red);border-color:#e8c8c3}
.dsh-skill-mcp-hub .ch-btn.ch-sm{padding:5px 9px;min-height:28px;font-size:12px;border-radius:7px}
.dsh-skill-mcp-hub .ch-btn.ch-ghost{border-color:transparent;background:transparent;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-btn.ch-ghost:hover{background:#eceae4;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-btn:disabled,.dsh-skill-mcp-hub .ch-btn[aria-disabled="true"]{opacity:.5;cursor:not-allowed}
.dsh-skill-mcp-hub .ch-btn:disabled:hover,.dsh-skill-mcp-hub .ch-btn[aria-disabled="true"]:hover{background:var(--ch-panel);border-color:var(--ch-line2)}

.dsh-skill-mcp-hub .ch-notice{display:flex;align-items:center;gap:12px;background:var(--ch-accent-soft);border:1px solid #cfe6df;border-radius:var(--ch-r);padding:11px 14px;margin-bottom:18px;font-size:13px;color:#20594f}
.dsh-skill-mcp-hub .ch-notice .ch-i{color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-notice b{font-weight:650}
.dsh-skill-mcp-hub .ch-notice .ch-btn{margin-left:auto}

.dsh-skill-mcp-hub .ch-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:22px}
.dsh-skill-mcp-hub .ch-stat{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:var(--ch-r);padding:14px 16px;box-shadow:0 1px 1px rgba(0,0,0,.02)}
.dsh-skill-mcp-hub .ch-stat .ch-label{font-size:12px;color:var(--ch-muted);display:flex;align-items:center;gap:6px}
.dsh-skill-mcp-hub .ch-stat .ch-num{font-size:25px;font-weight:650;letter-spacing:-.03em;line-height:1.25;margin-top:5px}
.dsh-skill-mcp-hub .ch-stat .ch-sub{font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-stat .ch-sub.ch-warn{color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-stat .ch-sub.ch-good{color:var(--ch-green)}

.dsh-skill-mcp-hub .ch-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.dsh-skill-mcp-hub .ch-seg{display:inline-flex;background:#eae8e2;border-radius:9px;padding:3px;gap:2px}
.dsh-skill-mcp-hub .ch-seg button{border:0;background:transparent;border-radius:7px;padding:6px 13px;font-size:12.5px;color:var(--ch-muted);display:inline-flex;align-items:center;gap:6px}
.dsh-skill-mcp-hub .ch-seg button.active{background:#fff;color:var(--ch-ink);font-weight:600;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.dsh-skill-mcp-hub .ch-select{height:32px;border:1px solid var(--ch-line);background:var(--ch-panel);border-radius:8px;padding:0 28px 0 10px;font-size:12.5px;color:var(--ch-muted);appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236d6961' stroke-width='2'><path d='m6 9 6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right 9px center}
.dsh-skill-mcp-hub .ch-result-count{margin-left:auto;font-size:12.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-viewtoggle{display:inline-flex;border:1px solid var(--ch-line);border-radius:8px;overflow:hidden;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-viewtoggle button{border:0;background:transparent;width:31px;height:30px;display:grid;place-items:center;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-viewtoggle button.active{background:#eceae4;color:var(--ch-ink)}

.dsh-skill-mcp-hub .ch-bands{display:grid;gap:22px}
.dsh-skill-mcp-hub .ch-band{display:grid;gap:10px;min-width:0}
.dsh-skill-mcp-hub .ch-band-label{display:flex;align-items:baseline;gap:10px;padding:0 2px;min-width:0}
.dsh-skill-mcp-hub .ch-band-label h2{margin:0;font-size:13px;font-weight:650;letter-spacing:.01em;white-space:nowrap}
.dsh-skill-mcp-hub .ch-band-label p{margin:0;color:var(--ch-faint);font-size:12px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-band-label .ch-count{margin-left:auto}
.dsh-skill-mcp-hub .ch-band-toggle{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:1px dashed var(--ch-line2);background:transparent;border-radius:var(--ch-r);padding:11px 14px;color:var(--ch-muted)}
.dsh-skill-mcp-hub button.ch-band-toggle:hover{border-color:#c4bfb4;background:#fff;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-band-copy{min-width:0}
.dsh-skill-mcp-hub .ch-band-toggle strong{display:block;color:var(--ch-ink);font-weight:650;font-size:13.5px}
.dsh-skill-mcp-hub .ch-band-toggle small{display:block;color:var(--ch-faint);font-weight:400;font-size:12px;margin-top:1px}
.dsh-skill-mcp-hub .ch-band-side{margin-left:auto;display:inline-flex;align-items:center;gap:8px;flex:none}
.dsh-skill-mcp-hub .ch-band-side .ch-count{margin-left:0}
.dsh-skill-mcp-hub .ch-band-caret{flex:none;color:var(--ch-faint);transition:transform .18s}
.dsh-skill-mcp-hub .ch-band-toggle[aria-expanded="true"] .ch-band-caret,.dsh-skill-mcp-hub .ch-band-toggle.ch-open .ch-band-caret{transform:rotate(90deg)}
.dsh-skill-mcp-hub .ch-band-toggle.ch-open{border-style:solid;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-band-empty{background:var(--ch-panel);border:1px dashed var(--ch-line2);border-radius:var(--ch-r);padding:22px 16px;text-align:center;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-more{width:100%;display:flex;align-items:center;justify-content:center;gap:6px;border:1px dashed var(--ch-line2);background:transparent;border-radius:var(--ch-r);padding:8px 12px;color:var(--ch-muted);font-size:12.5px}
.dsh-skill-mcp-hub .ch-more:hover{border-color:#c4bfb4;background:#fff;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-more-caret{transition:transform .18s}
.dsh-skill-mcp-hub .ch-more[aria-expanded="true"] .ch-more-caret{transform:rotate(180deg)}
.dsh-skill-mcp-hub .ch-band-empty h3{margin:0 0 4px;font-size:14px;color:var(--ch-ink);font-weight:650}
.dsh-skill-mcp-hub .ch-band-empty p{margin:0 0 12px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-cards{display:grid;gap:10px}
.dsh-skill-mcp-hub .ch-cards.ch-dense{gap:6px}
.dsh-skill-mcp-hub .ch-cards.ch-grid{grid-template-columns:repeat(auto-fill,minmax(330px,1fr))}
.dsh-skill-mcp-hub .ch-card{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:var(--ch-r);padding:14px 15px;display:flex;gap:13px;align-items:flex-start;box-shadow:0 1px 1px rgba(0,0,0,.02);transition:border-color .15s,box-shadow .15s,transform .15s;cursor:pointer}
.dsh-skill-mcp-hub .ch-card:hover{border-color:#cfcbc1;box-shadow:var(--ch-shadow);transform:translateY(-1px)}
.dsh-skill-mcp-hub .ch-card.ch-compact{align-items:center;padding:8px 12px;gap:10px;box-shadow:none}
.dsh-skill-mcp-hub .ch-card.ch-compact:hover{transform:none;box-shadow:0 1px 1px rgba(0,0,0,.03)}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-avatar{width:28px;height:28px;border-radius:8px;font-size:12px}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-card-desc{margin:1px 0 0;-webkit-line-clamp:1}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-card-right{flex-direction:row;align-items:center}
.dsh-skill-mcp-hub .ch-cards.ch-grid .ch-card{flex-direction:column;min-height:196px}
.dsh-skill-mcp-hub .ch-avatar{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;flex:none;font-weight:700;font-size:15px;color:#fff;background:var(--ch-av,var(--ch-accent));letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-avatar.ch-skill{border-radius:11px;font-size:16px}
.dsh-skill-mcp-hub .ch-card-body{min-width:0;flex:1}
.dsh-skill-mcp-hub .ch-card-title{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.dsh-skill-mcp-hub .ch-card-title h3{margin:0;font-size:14.5px;font-weight:650;letter-spacing:-.01em}
.dsh-skill-mcp-hub .ch-card-desc{margin:4px 0 7px;color:var(--ch-muted);font-size:12.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dsh-skill-mcp-hub .ch-catalog-note{display:flex;align-items:flex-start;gap:8px;margin:6px 0 0;font-size:12px;line-height:1.45;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-catalog-note .ch-badge{flex:none;margin-top:1px}
.dsh-skill-mcp-hub .ch-card.ch-compact .ch-catalog-note{margin-top:3px}
.dsh-skill-mcp-hub .ch-kv .ch-catalog-note{margin:0}
.dsh-skill-mcp-hub .ch-meta{display:flex;align-items:center;gap:12px;flex-wrap:wrap;color:var(--ch-faint);font-size:11.5px}
.dsh-skill-mcp-hub .ch-meta span{display:inline-flex;align-items:center;gap:4px}
.dsh-skill-mcp-hub .ch-badge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;line-height:18px;padding:0 7px;border-radius:20px;background:#f0eee9;color:var(--ch-muted);font-weight:550;white-space:nowrap}
.dsh-skill-mcp-hub .ch-badge.ch-ok{background:var(--ch-green-soft);color:var(--ch-green)}
.dsh-skill-mcp-hub .ch-badge.ch-warn{background:var(--ch-amber-soft);color:var(--ch-amber)}
.dsh-skill-mcp-hub .ch-badge.ch-bad{background:var(--ch-red-soft);color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-badge.ch-off{background:#eeece7;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-badge.ch-info{background:var(--ch-blue-soft);color:var(--ch-blue)}
.dsh-skill-mcp-hub .ch-badge.ch-brand{background:var(--ch-accent-soft);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-badge b{width:5px;height:5px;border-radius:50%;background:currentColor;display:inline-block}
.dsh-skill-mcp-hub .ch-card-right{display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex:none}
.dsh-skill-mcp-hub .ch-cards.ch-grid .ch-card-right{width:100%;flex-direction:row;align-items:center;justify-content:space-between}
.dsh-skill-mcp-hub .ch-scopeline{display:flex;align-items:center;justify-content:flex-end;gap:4px}
.dsh-skill-mcp-hub .ch-chip{min-width:22px;height:22px;border-radius:6px;border:1px solid var(--ch-line);background:#faf9f6;font-size:9.5px;font-weight:700;color:var(--ch-faint);display:grid;place-items:center;padding:0 5px;letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-chip.on{background:var(--ch-accent-soft);border-color:#cfe6df;color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-chip.add{color:var(--ch-accent);background:#fff}
.dsh-skill-mcp-hub .ch-chip.add:hover{border-color:var(--ch-accent);background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-chip.ext{background:#fff}
.dsh-skill-mcp-hub .ch-chip.more{color:var(--ch-muted);background:#f3f1eb;cursor:default}
.dsh-skill-mcp-hub .ch-chip:disabled{cursor:not-allowed;opacity:.55}
.dsh-skill-mcp-hub .ch-chip:disabled:hover{border-color:var(--ch-line);color:var(--ch-faint);background:#faf9f6}
.dsh-skill-mcp-hub .ch-chip.on:disabled,.dsh-skill-mcp-hub .ch-chip.ext:disabled{opacity:1;cursor:default}
.dsh-skill-mcp-hub .ch-chip.on:disabled{color:var(--ch-accent);border-color:#cfe6df;background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-chip.ext:disabled:hover{background:#fff}
.dsh-skill-mcp-hub .ch-card-actions{display:flex;align-items:center;gap:5px}
.dsh-skill-mcp-hub .ch-switch{width:32px;height:18px;border-radius:20px;border:0;background:#d8d5cd;position:relative;padding:0;transition:background .18s}
.dsh-skill-mcp-hub .ch-switch::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2);transition:transform .18s}
.dsh-skill-mcp-hub .ch-switch.on{background:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-switch.on::after{transform:translateX(14px)}
.dsh-skill-mcp-hub .ch-switch:disabled{opacity:.45;cursor:not-allowed}
.dsh-skill-mcp-hub .ch-mini{width:26px;height:26px;display:grid;place-items:center;border:0;background:transparent;border-radius:7px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-mini:hover{background:#eeece6;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-mini.ch-danger:hover{background:var(--ch-red-soft);color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-mini:disabled{opacity:.4;cursor:not-allowed;background:transparent;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-empty{background:var(--ch-panel);border:1px dashed var(--ch-line2);border-radius:var(--ch-r);padding:48px 20px;text-align:center;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-empty .ch-em-ico{width:44px;height:44px;border-radius:12px;background:#eeece6;display:grid;place-items:center;margin:0 auto 12px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-empty h3{margin:0 0 5px;font-size:15px;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-empty p{margin:0 0 14px;font-size:13px}
.dsh-skill-mcp-hub .ch-origin{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;color:var(--ch-muted);background:#f1efe9;border-radius:20px;padding:1px 7px 1px 6px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-origin .ch-dot{width:6px;height:6px}

.dsh-skill-mcp-hub .ch-scrim{position:fixed;inset:0;background:rgba(24,22,19,.28);opacity:0;pointer-events:none;transition:opacity .2s;z-index:30;backdrop-filter:blur(1px)}
.dsh-skill-mcp-hub .ch-scrim.show{opacity:1;pointer-events:auto}
/*
 * Wide panes leave an empty band between the 1500px column and a 468px drawer.
 * The page raises --ch-drawer-w so the panel grows left and that band stays a
 * short gutter. Skill text lives here, so the extra width belongs to the panel.
 */
.dsh-skill-mcp-hub .ch-drawer{position:fixed;top:0;right:0;height:100vh;width:var(--ch-drawer-w, 468px);max-width:100vw;background:var(--ch-panel);box-shadow:var(--ch-shadow-lg);z-index:40;transform:translateX(102%);transition:transform .24s cubic-bezier(.22,.7,.3,1);display:flex;flex-direction:column;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-drawer.show{transform:none}
.dsh-skill-mcp-hub .ch-drawer-head{padding:18px 18px 0;border-bottom:1px solid var(--ch-line);background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-drawer-head .ch-row{display:flex;align-items:center;gap:12px}
.dsh-skill-mcp-hub .ch-drawer-id{min-width:0;flex:1}
.dsh-skill-mcp-hub .ch-titleline{display:flex;align-items:center;gap:8px;min-width:0}
.dsh-skill-mcp-hub .ch-titleline h2{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-titleline .ch-badge{flex:none}
.dsh-skill-mcp-hub .ch-drawer-head h2{font-size:16px;font-weight:650;letter-spacing:-.02em}
.dsh-skill-mcp-hub .ch-drawer-head .ch-sub{font-size:12px;color:var(--ch-faint);margin-top:2px}
.dsh-skill-mcp-hub .ch-drawer-head .ch-close{margin-left:auto;flex:none}
.dsh-skill-mcp-hub .ch-tabs{display:flex;gap:16px;margin-top:14px}
.dsh-skill-mcp-hub .ch-tabs button{border:0;background:transparent;padding:8px 0 10px;color:var(--ch-muted);font-size:13px;border-bottom:2px solid transparent;margin-bottom:-1px}
.dsh-skill-mcp-hub .ch-tabs button.active{color:var(--ch-accent);border-color:var(--ch-accent);font-weight:600}
.dsh-skill-mcp-hub .ch-drawer-body{padding:16px 18px 28px;overflow:auto;flex:1;background:var(--ch-bg)}
.dsh-skill-mcp-hub .ch-section{margin-bottom:16px}
.dsh-skill-mcp-hub .ch-section h4{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ch-faint);margin:0 0 9px;font-weight:650}
.dsh-skill-mcp-hub .ch-kv{display:grid;grid-template-columns:72px minmax(0,1fr);gap:8px 12px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-kv dt{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-kv dd{margin:0;overflow-wrap:anywhere}
.dsh-skill-mcp-hub .ch-prose{font-size:13.5px;line-height:1.6;color:var(--ch-ink);margin:0}
.dsh-skill-mcp-hub .ch-code{background:#24231f;color:#e9e5dc;border-radius:10px;padding:12px 13px;font-family:var(--ch-mono);font-size:11.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;position:relative;margin:0;max-height:420px;overflow:auto}
.dsh-skill-mcp-hub .ch-code .ch-secret{color:#e5b96a}
.dsh-skill-mcp-hub .ch-code-bar{display:flex;justify-content:flex-end;gap:6px;margin-top:7px}
.dsh-skill-mcp-hub .ch-tool-row{display:flex;align-items:flex-start;gap:9px;padding:8px 0;border-bottom:1px solid #efede7;font-size:12.5px}
.dsh-skill-mcp-hub .ch-tool-row:last-child{border-bottom:0}
.dsh-skill-mcp-hub .ch-tool-row code{font-family:var(--ch-mono);font-size:11.5px;color:var(--ch-accent);background:var(--ch-accent-soft);padding:1px 5px;border-radius:5px;white-space:nowrap}
.dsh-skill-mcp-hub .ch-tool-row span{color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-trash-actions{display:flex;gap:6px;margin-left:auto;flex:none}
.dsh-skill-mcp-hub .ch-matrix{display:grid;gap:7px}
.dsh-skill-mcp-hub .ch-matrix-row{display:flex;align-items:center;gap:10px;border:1px solid var(--ch-line);border-radius:9px;padding:8px 10px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-matrix-row .ch-dot{width:9px;height:9px}
.dsh-skill-mcp-hub .ch-matrix-row .ch-state{margin-left:auto;font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-matrix-row .ch-state.on{color:var(--ch-accent);font-weight:600}
.dsh-skill-mcp-hub .ch-matrix-note{margin:9px 0 0;font-size:11.5px;color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-matrix-row .ch-textbtn{flex:none;font-size:12.5px}
.dsh-skill-mcp-hub .ch-quiet-danger{color:var(--ch-red)}
.dsh-skill-mcp-hub .ch-scope-lead{margin:0 0 12px;font-size:12.5px;line-height:1.55;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-drawer-foot{padding:12px 16px;border-top:1px solid var(--ch-line);display:flex;align-items:center;flex-wrap:wrap;gap:8px;justify-content:flex-end;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-drawer-foot .ch-btn{padding:7px 11px}
.dsh-skill-mcp-hub .ch-drawer-foot .ch-btn.ch-ghost{margin-right:auto;padding-left:8px;padding-right:8px}
.dsh-skill-mcp-hub .ch-docbar{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.dsh-skill-mcp-hub .ch-docbar .ch-seg{margin-right:auto}
.dsh-skill-mcp-hub .ch-read{background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:12px;padding:14px 16px 12px}
.dsh-skill-mcp-hub .ch-skill-lead{margin:0;font-size:14.5px;line-height:1.65;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-pillrow{display:flex;flex-wrap:wrap;gap:6px}
.dsh-skill-mcp-hub .ch-read .ch-pillrow{margin-top:12px}
.dsh-skill-mcp-hub .ch-read .ch-pillrow:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-hintline{margin:10px 0 0;font-size:12.5px;line-height:1.5;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-facts{margin-top:14px;padding-top:12px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-fm{display:grid;gap:6px;margin:12px 0 0}
.dsh-skill-mcp-hub .ch-read .ch-fm:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-fm-row{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:10px;font-size:12.5px}
.dsh-skill-mcp-hub .ch-fm-row span{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-fm-row b{font-weight:550;overflow-wrap:anywhere}
.dsh-skill-mcp-hub .ch-skill-doc{color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-doc.ch-split{margin-top:12px;padding-top:12px;border-top:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-skill-h{font-weight:650;letter-spacing:-.02em;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-h1{font-size:18px;margin:0 0 8px}
.dsh-skill-mcp-hub .ch-skill-h2{font-size:15.5px;margin:14px 0 6px}
.dsh-skill-mcp-hub .ch-skill-h3{font-size:13.5px;margin:12px 0 6px}
.dsh-skill-mcp-hub .ch-skill-doc .ch-skill-h:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-skill-doc p{margin:0 0 10px;font-size:13.5px;line-height:1.65;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-doc ul,.dsh-skill-mcp-hub .ch-skill-doc ol{margin:0 0 10px;padding-left:1.2em}
.dsh-skill-mcp-hub .ch-skill-doc li{margin:3px 0;font-size:13.5px;line-height:1.55}
.dsh-skill-mcp-hub .ch-skill-doc li::marker{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-skill-doc code{font-family:var(--ch-mono);font-size:12px;background:#efece4;padding:1px 5px;border-radius:4px}
.dsh-skill-mcp-hub .ch-skill-doc a{color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-skill-code{margin:0 0 12px;background:#fff;border:1px solid var(--ch-line);border-radius:8px;padding:10px 12px;font-family:var(--ch-mono);font-size:12px;line-height:1.55;white-space:pre-wrap;overflow-wrap:break-word;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-skill-quote{margin:0 0 12px;padding:0 0 0 12px;border-left:2px solid var(--ch-line2);color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-skill-hr{border:0;border-top:1px solid var(--ch-line);margin:14px 0}
.dsh-skill-mcp-hub .ch-skill-src{margin:0;background:var(--ch-panel);border:1px solid var(--ch-line);border-radius:12px;padding:14px 16px;font-family:var(--ch-mono);font-size:12px;line-height:1.65;white-space:pre-wrap;overflow-wrap:break-word;word-break:normal;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-path{display:flex;align-items:center;gap:10px;margin-top:12px;padding:8px 8px 8px 12px;border:1px solid var(--ch-line);border-radius:10px;background:var(--ch-panel)}
.dsh-skill-mcp-hub .ch-path .ch-i{color:var(--ch-faint)}
.dsh-skill-mcp-hub .ch-path-text{min-width:0;flex:1;display:grid}
.dsh-skill-mcp-hub .ch-path-text b{font-size:12.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-path-text span{font-size:11px;color:var(--ch-faint);font-family:var(--ch-mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-trunc{margin:10px 0 0;font-size:12px;color:var(--ch-faint)}

.dsh-skill-mcp-hub .ch-modal-wrap{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:22px;pointer-events:none}
.dsh-skill-mcp-hub .ch-modal{width:min(720px,100%);max-height:min(86vh,820px);background:var(--ch-panel);border-radius:16px;box-shadow:var(--ch-shadow-lg);display:flex;flex-direction:column;opacity:0;transform:translateY(10px) scale(.99);transition:opacity .18s,transform .18s;pointer-events:auto;overflow:hidden;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-modal-wrap.show .ch-modal{opacity:1;transform:none}
.dsh-skill-mcp-hub .ch-modal.ch-small{width:min(460px,100%)}
.dsh-skill-mcp-hub .ch-modal-head{padding:18px 20px 0;border-bottom:1px solid var(--ch-line)}
.dsh-skill-mcp-hub .ch-modal-head h2{margin:0;font-size:17px;letter-spacing:-.01em}
.dsh-skill-mcp-hub .ch-modal-head p{margin:4px 0 0;color:var(--ch-muted);font-size:12.5px}
.dsh-skill-mcp-hub .ch-modal-head .ch-tabs{margin-top:12px}
.dsh-skill-mcp-hub .ch-modal-body{padding:18px 20px;overflow:auto;flex:1}
.dsh-skill-mcp-hub .ch-modal-foot{padding:12px 20px;border-top:1px solid var(--ch-line);display:flex;align-items:center;gap:9px;background:#fcfbf8}
.dsh-skill-mcp-hub .ch-modal-foot .ch-hint{font-size:11.5px;color:var(--ch-faint);margin-right:auto}
.dsh-skill-mcp-hub label.ch-field{display:block;font-size:12px;color:var(--ch-muted);margin-bottom:12px}
.dsh-skill-mcp-hub label.ch-field span{display:block;margin-bottom:5px;font-weight:550;color:var(--ch-ink)}
.dsh-skill-mcp-hub .ch-input,.dsh-skill-mcp-hub .ch-textarea,.dsh-skill-mcp-hub .ch-select2{width:100%;border:1px solid var(--ch-line2);background:#fff;border-radius:9px;padding:9px 11px;font-size:13px;outline:0}
.dsh-skill-mcp-hub .ch-textarea{min-height:170px;resize:vertical;font-family:var(--ch-mono);font-size:12px;line-height:1.6}
.dsh-skill-mcp-hub .ch-input:focus,.dsh-skill-mcp-hub .ch-textarea:focus,.dsh-skill-mcp-hub .ch-select2:focus{border-color:var(--ch-accent);box-shadow:0 0 0 3px var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-input:disabled,.dsh-skill-mcp-hub .ch-select2:disabled{background:#f4f2ed;color:var(--ch-faint);cursor:not-allowed}
.dsh-skill-mcp-hub .ch-drop{display:flex;align-items:center;gap:12px;border:1px dashed var(--ch-line2);border-radius:10px;background:#fcfbf8;padding:14px 13px;cursor:pointer;transition:border-color .15s,background .15s}
.dsh-skill-mcp-hub .ch-drop:hover,.dsh-skill-mcp-hub .ch-drop.over{border-color:var(--ch-accent);background:var(--ch-accent-soft)}
.dsh-skill-mcp-hub .ch-drop .ch-i{color:var(--ch-accent);flex:none}
.dsh-skill-mcp-hub .ch-drop .ch-grow{flex:1;min-width:0}
.dsh-skill-mcp-hub .ch-drop b{display:block;font-size:12.5px;font-weight:600;color:var(--ch-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-drop small{display:block;font-size:11.5px;color:var(--ch-faint);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-linkline{display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--ch-faint);margin:-5px 0 12px}
.dsh-skill-mcp-hub .ch-textbtn{border:0;background:transparent;color:var(--ch-accent);padding:0;font-size:11.5px;font-weight:600}
.dsh-skill-mcp-hub .ch-preview{border:1px solid var(--ch-line);border-radius:10px;overflow:hidden;margin-top:12px;max-height:280px;overflow-y:auto}
.dsh-skill-mcp-hub .ch-preview .ch-ph{background:#faf9f6;padding:8px 11px;font-size:11.5px;color:var(--ch-muted);border-bottom:1px solid var(--ch-line);display:flex;justify-content:space-between}
.dsh-skill-mcp-hub .ch-pick{display:flex;align-items:center;gap:10px;padding:9px 11px;border-bottom:1px solid #efede7;font-size:12.5px}
.dsh-skill-mcp-hub .ch-pick:last-child{border-bottom:0}
.dsh-skill-mcp-hub .ch-pick input{accent-color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-pick .ch-pname{font-weight:600}
.dsh-skill-mcp-hub .ch-pick .ch-pmeta{margin-left:auto;color:var(--ch-faint);font-size:11px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsh-skill-mcp-hub .ch-format-note{background:#faf9f6;border:1px solid var(--ch-line);border-radius:9px;padding:10px 12px;font-size:11.5px;color:var(--ch-muted);margin-bottom:12px}
.dsh-skill-mcp-hub .ch-format-note code{font-family:var(--ch-mono);color:var(--ch-accent)}
.dsh-skill-mcp-hub .ch-cand{display:flex;align-items:center;gap:10px;border:1px solid var(--ch-line);border-radius:9px;padding:10px 11px;margin-bottom:7px}
.dsh-skill-mcp-hub .ch-cand .ch-grow{flex:1;min-width:0}
.dsh-skill-mcp-hub .ch-cand b{font-size:12.5px;display:block}
.dsh-skill-mcp-hub .ch-cand small{color:var(--ch-faint);font-size:11px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-skill-mcp-hub .ch-impact{background:var(--ch-amber-soft);border:1px solid #ecd9b2;border-radius:10px;padding:11px 13px;font-size:12.5px;color:#765015;margin-bottom:12px;display:flex;gap:9px;align-items:flex-start}
.dsh-skill-mcp-hub .ch-impact b{color:#5d3f0c}
.dsh-skill-mcp-hub .ch-impact .ch-i{color:#a87016;margin-top:2px}
.dsh-skill-mcp-hub .ch-doc h3{font-size:13px;margin:16px 0 6px}
.dsh-skill-mcp-hub .ch-doc h3:first-child{margin-top:0}
.dsh-skill-mcp-hub .ch-doc p,.dsh-skill-mcp-hub .ch-doc li{font-size:12.5px;color:var(--ch-muted)}
.dsh-skill-mcp-hub .ch-doc ul{padding-left:18px;margin:6px 0}
.dsh-skill-mcp-hub .ch-doc code{font-family:var(--ch-mono);font-size:11.5px;color:var(--ch-accent);background:var(--ch-accent-soft);padding:1px 5px;border-radius:4px}

.dsh-skill-mcp-hub .ch-toasts{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:70;display:grid;gap:8px;width:min(480px,calc(100vw - 32px))}
.dsh-skill-mcp-hub .ch-toast{background:#25241f;color:#f5f2eb;border-radius:10px;padding:11px 13px;display:flex;align-items:center;gap:10px;font-size:12.5px;box-shadow:0 12px 36px rgba(0,0,0,.24);animation:ch-rise .22s ease-out}
.dsh-skill-mcp-hub .ch-toast .ch-i{color:#8fd7c6}
.dsh-skill-mcp-hub .ch-toast.ch-error .ch-i{color:#f0aaa1}
.dsh-skill-mcp-hub .ch-toast button{margin-left:auto;border:0;background:transparent;color:#8fd7c6;font-weight:650;font-size:12px}
@keyframes ch-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

.dsh-skill-mcp-hub .ch-loading{display:grid;place-items:center;padding:70px 20px;color:var(--ch-muted);gap:12px}
.dsh-skill-mcp-hub .ch-spinner{width:26px;height:26px;border-radius:50%;border:2px solid var(--ch-line2);border-top-color:var(--ch-accent);animation:ch-spin .8s linear infinite}
@keyframes ch-spin{to{transform:rotate(360deg)}}
.dsh-skill-mcp-hub .ch-errorbar{display:flex;align-items:center;gap:10px;background:var(--ch-red-soft);border:1px solid #e8c8c3;border-radius:10px;padding:10px 13px;margin-bottom:15px;font-size:12.5px;color:#8a342c}
.dsh-skill-mcp-hub .ch-errorbar .ch-btn{margin-left:auto}

.dsh-skill-mcp-hub[data-ch-size="medium"] .ch-stats{grid-template-columns:repeat(2,1fr)}
.dsh-skill-mcp-hub[data-ch-size="medium"] .ch-main{padding:0 22px 60px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-app{display:flex;flex-direction:column}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar{position:relative;height:auto;flex:none;width:100%;border-right:0;border-bottom:1px solid var(--ch-line);padding:12px 14px;overflow:visible}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-main{flex:1;min-height:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-brand{padding-bottom:10px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar .ch-nav-label,
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-side-foot{display:none}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-sidebar .ch-nav{display:flex;gap:6px;overflow:auto;padding-bottom:2px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-nav-item{width:auto;white-space:nowrap}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-subnav{display:flex;margin:0;padding:0;border:0;overflow:auto}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-subnav button{width:auto;white-space:nowrap}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-main{padding:0 16px 50px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-topbar{height:54px;margin-bottom:20px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-searchbox{width:150px}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-searchbox kbd{display:none}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-page-head{align-items:flex-start}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-head-actions{margin-left:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-drawer{width:100%}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-cards.ch-grid{grid-template-columns:1fr}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-modal-wrap{padding:0}
.dsh-skill-mcp-hub[data-ch-size="narrow"] .ch-modal{width:100%;max-height:94vh;border-radius:14px 14px 0 0;align-self:end}
.dsh-skill-mcp-hub[data-ch-size="small"] h1{font-size:22px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stats{grid-template-columns:1fr 1fr;gap:8px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stat{padding:11px 12px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-stat .ch-num{font-size:21px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-searchbox{width:118px}
.dsh-skill-mcp-hub[data-ch-size="small"] .ch-crumb span{display:none}
`;
let installed = false;
/**
 * Inject the scoped sheet once per document.
 * @param doc - document that will host the page.
 */
export function ensureStyles(doc = document) {
    if (installed || doc.getElementById(STYLE_ID) !== null) {
        installed = true;
        return;
    }
    const style = doc.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STYLES;
    doc.head.appendChild(style);
    installed = true;
}
//# sourceMappingURL=styles.js.map