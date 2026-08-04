// ==UserScript==
// @name         Jira Tool Pro (Apple visionOS Liquid Glass)
// @namespace    http://tampermonkey.net/
// @version      7.30
// @description  Version 7.30: True Apple visionOS Glassmorphism. High transparency, 40px blur, water-drop highlights, fluid hover animations, and color-mix() integration for see-through dynamic alerts.
// @match        *://kolbiss.jira.com/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */

function d(a, b) {
    a = a - 0x1c9;
    const e = c();
    let f = e[a];
    return f;
}
function c() {
    const bp = [
        'parse',
        '\x20|\x20QC2:\x20',
        '#0C66E4',
        'dblclick',
        'm\x20remaining)',
        'error',
        'minute',
        'fields',
        'color',
        '143TLNQYR',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'default',
        'position',
        'now',
        '/rest/api/3/myself',
        'src',
        'assignee',
        'abs',
        'console',
        '1052188hCWvCP',
        'textContent',
        'btn-cancel-cfg',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        'dark',
        '_blank',
        'no-cache',
        'xo\x20editing',
        'N/A',
        'display',
        'theme-iridescent',
        'join',
        'attachShadow',
        'toggle',
        'max',
        'summary',
        'getContext',
        'description',
        'contextmenu',
        'exclamation',
        'startsWith',
        'width',
        'style',
        'closed',
        'Hi\x20',
        'open',
        'prototype',
        'info',
        'toLowerCase',
        'Display\x20Settings',
        'userAgent',
        '2-digit',
        'Europe/Oslo',
        'settings-popup',
        'bottom\x20left',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        'left',
        'emoji',
        'backgroundColor',
        'href',
        '\x0aThank\x20you!',
        'Closed',
        'test',
        'string',
        'Z:\x5c01.Ursin\x20Photo',
        'transformOrigin',
        '<span\x20class=\x22gap-val\x22></span>',
        'customfield_15682',
        'head',
        'title',
        'replace',
        'application/json',
        'bind',
        'mr-marker-target',
        'getHours',
        '08:30-16:00',
        'Task:\x20',
        'setProperty',
        'formatToParts',
        'getSeconds',
        'exception',
        'Click\x20to\x20toggle',
        'active-val',
        'mr-timer',
        'mervyn-shadow-host',
        'scale',
        'includes',
        'jiraToolProSettings',
        '24h\x20->\x2012h\x20before\x20Deadline',
        'urcxo',
        'oslo-clock',
        'theme-liquid',
        'opt-theme',
        'height',
        'writeText',
        'pending',
        'opt-expand',
        '{}.constructor(\x22return\x20this\x22)(\x20)',
        'customfield_10602',
        'stringify',
        'mr-folder-iframe',
        'var(--box-color)',
        'minimized',
        'addEventListener',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        '.panel',
        'toString',
        '--box-bg',
        'newValue',
        'contains',
        'stopPropagation',
        'text/html',
        'mr-marker-red-warn',
        'constructor',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '#DE350B',
        'quality\x20control\x202',
        'created',
        'var(--text-primary)',
        'PUT',
        'reset',
        'scale(',
        'toLocaleTimeString',
        'match',
        'data-theme',
        'Settings\x20synced\x20to\x20Cloud!',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'div',
        '55px\x20sans-serif',
        'rel',
        '4599235VJnRfK',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        '\x0aOP:\x20',
        'querySelector',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.',
        'mr-marker-deadline',
        'min',
        '#ffffff',
        'heart',
        'warn',
        'insertAdjacentHTML',
        'IN-',
        'month',
        'mr-gap',
        'image/png',
        'UTC',
        'mr-settings-popup',
        'same-origin',
        'DateTimeFormat',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'checked',
        '20px',
        'getAttribute',
        'rgba(34,\x20160,\x20107,\x200.5)',
        'Copied\x20Full\x20Slack!',
        'resolved',
        'mr-shift-text',
        'shadowRoot',
        'data-color-mode',
        'classList',
        'about:blank',
        'action-zone',
        'info-zone',
        '/favicon.ico',
        'var(--box-bg)',
        'btn-save-cfg',
        'Copied\x20path!',
        'push',
        'link',
        'zoomed',
        'box',
        '.gap-val',
        'pct',
        'dark-mode',
        'table',
        'log',
        '#FF991F',
        'write',
        '895940nFaHxj',
        'mr-settings-content',
        'type',
        'none',
        'in\x20progress',
        'getItem',
        'stat-right',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'clipboard',
        'Settings\x20saved\x20(Local\x20Only).',
        '</div><div\x20class=\x22time-sub\x22>[',
        'click',
        'url',
        '-30px',
        '--box-color',
        'body',
        '17:00-01:30',
        'theme',
        '4096640rmfUdW',
        'bottom',
        'innerText',
        'remain',
        'var(--bg-box)',
        'no-store',
        'en-US',
        '01:30-09:30',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'innerHTML',
        'getElementById',
        '__proto__',
        'mr-marker-red',
        '09:30-17:00',
        'Opening\x20folder...',
        'year',
        'pathname',
        'status',
        'Timeline\x20(Always\x20Expanded)',
        'Loading...',
        'getMinutes',
        '<br>•\x20Deadline:\x20',
        '77XLwXCI',
        'toUpperCase',
        '16:00-00:30',
        ']\x20⏱\x20',
        'beforeend',
        '#172B4D',
        'customfield_10701',
        '#22A06B',
        '2AtUOYN',
        '.progress-container',
        'trim',
        '#1D7AFC',
        'button',
        'then',
        'font',
        'add',
        'round',
        'liquid',
        '12h\x20->\x200h\x20before\x20Deadline',
        'mr-marker-yellow',
        'canvas',
        'Unassigned',
        'm\x20remaining</b>)',
        'documentElement',
        '6hTXCcZ',
        'noopener\x20noreferrer',
        'apply',
        'Minimize\x20/\x20Expand',
        'remove',
        'progress-container',
        '/browse/',
        'Copied\x20Simple\x20Slack!',
        'link[rel*=\x27icon\x27]',
        'bottom\x20right',
        'cssText',
        'scheduled\x20for\x20processing',
        'box\x20box-gap',
        'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form',
        'value',
        'track-2',
        'className',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'opacity',
        'right',
        'toLocaleString',
        'appendChild',
        '9872937byfpsV',
        'icon',
        '\x20Deadline\x20in\x20',
        'length',
        '#FFC400',
        'openfolder://',
        'iframe',
        'customfield_10800',
        '1034396DxFoby',
        'auto',
        'hour',
        'customfield_11300',
        'matchMedia',
        'block',
        'alwaysExpand',
        'forEach',
        'stat-left',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        'floor',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'mr-progress-marker',
        'en-GB',
        'API\x20fetch\x20failed:\x20',
        'opt-pos',
        'host',
        'label',
        'done',
        'square',
        'mr-shift-fill',
        'opt-scale',
        '342498SesENO',
        'preventDefault',
        '(prefers-color-scheme:\x20dark)',
        'track-1',
        'mr-fill-2',
        'name',
        'key',
        'panel',
        'day',
        'createElement',
        'getTime',
        'btn-tool',
        'Jira\x20Tool\x20Pro\x20-\x20Using\x20Default\x20or\x20Local\x20config.',
        'storage',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20(Radiant\x20Pastel)\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20(Xuyên\x20thấu,\x20Giọt\x20nước,\x20Animation)\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20/*\x20Xuyên\x20thấu\x20tuyệt\x20đối\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x2018px;\x20/*\x20Bo\x20tròn\x20giọt\x20nước\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Phản\x20quang\x20mặt\x20kính\x20(Specular\x20Highlight)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Các\x20khu\x20vực\x20trong\x20suốt\x20hoàn\x20toàn\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative;\x20z-index:\x202;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Box\x20màu\x20động\x20pha\x20kính\x20bằng\x20color-mix()\x20+\x20Hover\x20Animation\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#172B4D\x20!important;\x20/*\x20Độ\x20tương\x20phản\x20cao\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#ffffff\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transform:\x20translateY(-1px)\x20scale(1.02);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transform:\x20translateY(-2px)\x20scale(1.05);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20EXPANDED\x20(ZOOMED)\x20UI\x20FIXES\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Thay\x20thế\x20màu\x20tĩnh\x20bằng\x20biến\x20--box-bg\x20để\x20tương\x20thích\x20với\x20mọi\x20Theme\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20190px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box;\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-height:\x2060vh;\x20overflow-y:\x20auto;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20var(--border-color);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'displayName',
        'setItem'
    ];
    c = function () {
        return bp;
    };
    return c();
}
(function (a, b) {
    const aD = d, e = a();
    while (!![]) {
        try {
            const f = -parseInt(aD(0x2ac)) / 0x1 * (-parseInt(aD(0x244)) / 0x2) + -parseInt(aD(0x254)) / 0x3 * (-parseInt(aD(0x272)) / 0x4) + -parseInt(aD(0x1e4)) / 0x5 + parseInt(aD(0x288)) / 0x6 * (parseInt(aD(0x23c)) / 0x7) + -parseInt(aD(0x226)) / 0x8 + parseInt(aD(0x26a)) / 0x9 + parseInt(aD(0x214)) / 0xa * (-parseInt(aD(0x2a2)) / 0xb);
            if (f === b)
                break;
            else
                e['push'](e['shift']());
        } catch (g) {
            e['push'](e['shift']());
        }
    }
}(c, 0xaa52b), (function () {
    const aH = d, e = (function () {
            let a6 = !![];
            return function (a7, a8) {
                const a9 = a6 ? function () {
                    const aE = d;
                    if (a8) {
                        const aa = a8[aE(0x256)](a7, arguments);
                        return a8 = null, aa;
                    }
                } : function () {
                };
                return a6 = ![], a9;
            };
        }()), f = e(this, function () {
            const aG = d, a6 = function () {
                    const aF = d;
                    let aa;
                    try {
                        aa = Function('return\x20(function()\x20' + aF(0x2f9) + ');')();
                    } catch (ab) {
                        aa = window;
                    }
                    return aa;
                }, a7 = a6(), a8 = a7[aG(0x2ab)] = a7[aG(0x2ab)] || {}, a9 = [
                    aG(0x211),
                    aG(0x1ed),
                    aG(0x2c7),
                    aG(0x29e),
                    aG(0x2e8),
                    aG(0x210),
                    'trace'
                ];
            for (let aa = 0x0; aa < a9[aG(0x26d)]; aa++) {
                const ab = e[aG(0x1d3)][aG(0x2c6)][aG(0x2e0)](e), ac = a9[aa], ad = a8[ac] || ab;
                ab[aG(0x231)] = e[aG(0x2e0)](e), ab[aG(0x1cc)] = ad[aG(0x1cc)][aG(0x2e0)](ad), a8[ac] = ab;
            }
        });
    f();
    'use strict';
    let g = 0x0, h = 0x0, i = null, j = ![], k = null, l = {
            'position': aH(0x267),
            'scale': 0x1,
            'alwaysExpand': ![],
            'theme': aH(0x2a4)
        };
    window[aH(0x1c9)](aH(0x295), a6 => {
        const aI = aH;
        if (a6[aI(0x28e)] === 'jiraToolProSettings' && a6[aI(0x1ce)])
            try {
                l = JSON['parse'](a6[aI(0x1ce)]);
                const a7 = document[aI(0x230)]('mervyn-shadow-host');
                if (a7)
                    C(a7);
            } catch (a8) {
            }
    });
    let m = null, n = null, o = null, p = null, q = null, r = null, s = null, t = null, u = ![], v = aH(0x251), w = aH(0x251), x = '', y = location['href'], z = 0x0, A = ![], B = {
            'emoji': null,
            'url': null
        };
    function C(a6) {
        const aJ = aH;
        if (!a6)
            return;
        l[aJ(0x2a5)] === aJ(0x2d0) ? (a6[aJ(0x2c2)][aJ(0x267)] = aJ(0x273), a6[aJ(0x2c2)][aJ(0x2d0)] = aJ(0x1f9), a6[aJ(0x2c2)][aJ(0x2d9)] = aJ(0x2ce)) : (a6[aJ(0x2c2)][aJ(0x2d0)] = aJ(0x273), a6[aJ(0x2c2)]['right'] = aJ(0x1f9), a6['style'][aJ(0x2d9)] = aJ(0x25d));
        a6['style']['transform'] = aJ(0x1db) + l[aJ(0x2ed)] + ')', a6[aJ(0x201)]['remove'](aJ(0x2f3), 'theme-iridescent');
        if (l[aJ(0x225)] === aJ(0x24d))
            a6['classList']['add'](aJ(0x2f3));
        else
            l[aJ(0x225)] === 'iridescent' && a6[aJ(0x201)][aJ(0x24b)](aJ(0x2b6));
        if (M) {
            const a7 = M[aJ(0x230)](aJ(0x1f4));
            a7 && (l[aJ(0x2a5)] === aJ(0x2d0) ? (a7['style'][aJ(0x267)] = aJ(0x273), a7[aJ(0x2c2)]['left'] = '0') : (a7[aJ(0x2c2)][aJ(0x2d0)] = aJ(0x273), a7['style'][aJ(0x267)] = '0'));
        }
        if (M) {
            const a8 = M['querySelector'](aJ(0x1cb));
            if (a8) {
                l[aJ(0x278)] ? (a8[aJ(0x201)][aJ(0x24b)](aJ(0x20b)), N && (clearTimeout(N), N = null)) : a8['classList'][aJ(0x258)](aJ(0x20b));
                const a9 = M[aJ(0x1e7)](aJ(0x245));
                a9 && (a9[aJ(0x2dd)] = l[aJ(0x278)] ? 'Timeline\x20(Always\x20Expanded)' : aJ(0x27b));
            }
        }
    }
    async function D(a6) {
        const aK = aH;
        try {
            const a7 = localStorage[aK(0x219)](aK(0x2ef));
            if (a7) {
                l = {
                    ...l,
                    ...JSON[aK(0x299)](a7)
                };
                const a8 = document[aK(0x230)]('mervyn-shadow-host');
                if (a8)
                    C(a8);
            }
        } catch (a9) {
        }
        try {
            const aa = await fetch('/rest/api/3/user/properties/jiratool_settings?accountId=' + a6, { 'headers': { 'Accept': aK(0x2df) } });
            if (aa['ok']) {
                const ab = await aa['json']();
                if (ab && ab[aK(0x262)]) {
                    l = {
                        ...l,
                        ...ab['value']
                    }, localStorage[aK(0x298)](aK(0x2ef), JSON[aK(0x2fb)](l));
                    const ac = document[aK(0x230)](aK(0x2ec));
                    if (ac)
                        C(ac);
                }
            }
        } catch (ad) {
            console['log'](aK(0x294));
        }
    }
    async function E(a6) {
        const aL = aH;
        l = a6, localStorage['setItem'](aL(0x2ef), JSON[aL(0x2fb)](a6));
        const a7 = document['getElementById']('mervyn-shadow-host');
        if (a7)
            C(a7);
        if (k)
            try {
                await fetch(aL(0x1ca) + k, {
                    'method': aL(0x1d9),
                    'headers': {
                        'Accept': 'application/json',
                        'Content-Type': aL(0x2df)
                    },
                    'body': JSON[aL(0x2fb)](a6)
                }), V(aL(0x1df));
            } catch (a8) {
                V(aL(0x21d));
            }
    }
    function F() {
        const aM = aH, a6 = new Date(), a7 = new Date(a6['toLocaleString']('en-US', { 'timeZone': aM(0x2cc) })), a8 = new Date(a6[aM(0x268)](aM(0x22c), { 'timeZone': aM(0x1f3) }));
        return Math[aM(0x24c)]((a7[aM(0x292)]() - a8['getTime']()) / 0x36ee80);
    }
    function G() {
        const aN = aH, a6 = new Date(), a7 = F() === 0x2, a8 = new Date(a6[aN(0x268)]('en-US', { 'timeZone': aN(0x2cc) })), a9 = a8[aN(0x2e2)]() + a8[aN(0x23a)]() / 0x3c + a8[aN(0x2e7)]() / 0xe10;
        let aa = '', ab = 0x0, ac = 0x0, ad = 0x0;
        if (a7) {
            if (a9 >= 1.5 && a9 < 9.5)
                aa = aN(0x22d), ab = 1.5, ac = 9.5, ad = 0x8;
            else
                a9 >= 9.5 && a9 < 0x11 ? (aa = aN(0x233), ab = 9.5, ac = 0x11, ad = 7.5) : (aa = aN(0x224), ab = 0x11, ac = 25.5, ad = 8.5);
        } else {
            if (a9 >= 0.5 && a9 < 8.5)
                aa = '00:30-08:30', ab = 0.5, ac = 8.5, ad = 0x8;
            else
                a9 >= 8.5 && a9 < 0x10 ? (aa = aN(0x2e3), ab = 8.5, ac = 0x10, ad = 7.5) : (aa = aN(0x23e), ab = 0x10, ac = 24.5, ad = 8.5);
        }
        let ae = a9;
        ab >= 0x10 && a9 < 0x10 && (ae = a9 + 0x18);
        let af = ac - ae, ag = (ae - ab) / ad * 0x64, ah = Math[aN(0x27c)](af), ai = Math[aN(0x27c)]((af - ah) * 0x3c);
        return {
            'label': aa,
            'remain': ah + 'h\x20' + ai + 'm',
            'pct': Math[aN(0x1ea)](0x64, Math[aN(0x2ba)](0x0, ag))
        };
    }
    function H(a6) {
        const aO = aH, a7 = new Intl[(aO(0x1f6))](aO(0x27f), {
                'timeZone': aO(0x2cc),
                'hour12': ![],
                'year': 'numeric',
                'month': aO(0x2cb),
                'day': aO(0x2cb),
                'hour': aO(0x2cb),
                'minute': '2-digit'
            }), a8 = a7[aO(0x2e6)](a6);
        let a9 = {};
        return a8[aO(0x279)](aa => a9[aa[aO(0x216)]] = aa[aO(0x262)]), a9;
    }
    function I(a6) {
        const aP = aH;
        if (!a6 || a6 === aP(0x251))
            return 'Unassigned';
        const a7 = String(a6)[aP(0x1dd)](/\(([^)]+)\)/);
        return a7 ? a7[0x1][aP(0x246)]() : String(a6)['split']('\x20')[0x0][aP(0x246)]();
    }
    function J(a6, a7) {
        const aQ = aH;
        let a8 = (a7 || '')[aQ(0x2c8)](), a9 = 'circle';
        if (a8['includes'](aQ(0x1d6)))
            a9 = aQ(0x1ec);
        else {
            if (a8[aQ(0x2ee)](aQ(0x25f)))
                a9 = aQ(0x285);
            else {
                if (a8[aQ(0x2ee)]('pending'))
                    a9 = aQ(0x2bf);
            }
        }
        if (a9 === aQ(0x285)) {
            if (a6 > 0x78)
                return {
                    'bg': aQ(0x243),
                    'color': aQ(0x1eb),
                    'icon': '🟩'
                };
            if (a6 > 0x3c)
                return {
                    'bg': aQ(0x26e),
                    'color': aQ(0x241),
                    'icon': '🟨'
                };
            if (a6 > 0x1e)
                return {
                    'bg': aQ(0x212),
                    'color': aQ(0x241),
                    'icon': '🟧'
                };
            return {
                'bg': aQ(0x1d5),
                'color': aQ(0x1eb),
                'icon': '🟥'
            };
        } else {
            if (a9 === aQ(0x1ec)) {
                if (a6 > 0x78)
                    return {
                        'bg': '#22A06B',
                        'color': '#ffffff',
                        'icon': '💚'
                    };
                if (a6 > 0x3c)
                    return {
                        'bg': aQ(0x26e),
                        'color': aQ(0x241),
                        'icon': '💛'
                    };
                if (a6 > 0x1e)
                    return {
                        'bg': aQ(0x212),
                        'color': aQ(0x241),
                        'icon': '🧡'
                    };
                return {
                    'bg': aQ(0x1d5),
                    'color': aQ(0x1eb),
                    'icon': '❤️'
                };
            } else {
                if (a9 === 'exclamation') {
                    let aa = aQ(0x1d5), ab = aQ(0x1eb);
                    if (a6 > 0x78)
                        aa = aQ(0x243);
                    else {
                        if (a6 > 0x3c)
                            aa = aQ(0x26e), ab = '#172B4D';
                        else
                            a6 > 0x1e && (aa = aQ(0x212), ab = aQ(0x241));
                    }
                    return {
                        'bg': aa,
                        'color': ab,
                        'icon': '❕'
                    };
                } else {
                    if (a6 > 0x78)
                        return {
                            'bg': aQ(0x243),
                            'color': aQ(0x1eb),
                            'icon': '🟢'
                        };
                    if (a6 > 0x3c)
                        return {
                            'bg': aQ(0x26e),
                            'color': aQ(0x241),
                            'icon': '🟡'
                        };
                    if (a6 > 0x1e)
                        return {
                            'bg': aQ(0x212),
                            'color': aQ(0x241),
                            'icon': '🟠'
                        };
                    return {
                        'bg': aQ(0x1d5),
                        'color': aQ(0x1eb),
                        'icon': '🔴'
                    };
                }
            }
        }
    }
    async function K(a6) {
        const aR = aH;
        if (A)
            return;
        A = !![];
        try {
            const a7 = await fetch('/rest/api/2/issue/' + a6 + '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status&_=' + Date[aR(0x2a6)](), {
                'headers': {
                    'Accept': aR(0x2df),
                    'Cache-Control': aR(0x2b2),
                    'Pragma': aR(0x2b2)
                },
                'cache': aR(0x22b),
                'credentials': 'same-origin'
            });
            if (!a7['ok'])
                throw new Error(aR(0x280) + a7[aR(0x237)]);
            const a8 = await a7['json'](), a9 = location[aR(0x236)][aR(0x1dd)](/\/browse\/([^?#]+)/);
            if (!a9 || a9[0x1] !== a6)
                return;
            if (a8 && a8[aR(0x2a0)]) {
                const aa = a8[aR(0x2a0)];
                let ab = null;
                if (aa['description'] && typeof aa[aR(0x2bd)] === aR(0x2d7)) {
                    const ae = aa['description']['match'](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    ae && (ab = new Date(Date[aR(0x1f3)](parseInt(ae[0x1]), parseInt(ae[0x2]) - 0x1, parseInt(ae[0x3]), 0xc, 0x0, 0x0)));
                }
                !ab && aa[aR(0x2db)] && (ab = new Date(aa[aR(0x2db)]));
                !ab && aa[aR(0x1d7)] && (ab = new Date(aa[aR(0x1d7)]));
                m = ab;
                if (aa[aR(0x242)])
                    n = new Date(aa[aR(0x242)]);
                else
                    n = null;
                if (aa[aR(0x275)])
                    o = new Date(aa[aR(0x275)]);
                else
                    o = null;
                p = aa['customfield_10602'] ? typeof aa[aR(0x2fa)] === aR(0x2d7) ? aa['customfield_10602'] : aa['customfield_10602']['value'] : null, q = aa[aR(0x2bb)] ? aa[aR(0x2bb)]['replace'](/\s*-\s*XO editing\s*$/i, '')[aR(0x2de)](/\s*-\s*Professional standard\s*$/i, '')[aR(0x2de)](/[<>:"\/\\|?*]/g, '')[aR(0x246)]() : null;
                const ac = (aa[aR(0x2bb)] || '')['toLowerCase']();
                r = ac[aR(0x2ee)]('xo-editing') || ac['includes'](aR(0x2f1)) || ac[aR(0x2ee)](aR(0x2b3));
                let ad = aa[aR(0x271)] ? aa['customfield_10800'][aR(0x297)] || aa['customfield_10800'][aR(0x262)] || aa[aR(0x271)] : aR(0x251);
                v = I(ad), aa[aR(0x2a9)] && aa['assignee']['displayName'] ? (x = aa['assignee'][aR(0x297)], w = I(x)) : (x = '', w = aR(0x251)), aa['status'] && aa[aR(0x237)][aR(0x28d)] ? s = aa[aR(0x237)][aR(0x28d)][aR(0x246)]()[aR(0x2c8)]() : s = null;
            }
        } catch (af) {
            console[aR(0x1ed)](aR(0x1e0), af);
        } finally {
            A = ![];
        }
    }
    function L() {
        const aS = aH;
        return s === aS(0x2c3) || s === aS(0x284) || s === aS(0x1fd);
    }
    let M = null, N = null;
    function O() {
        const aT = aH;
        if (!document[aT(0x253)])
            return;
        const a6 = document[aT(0x230)](aT(0x2ec));
        if (a6) {
            if (a6[aT(0x1ff)]) {
                M = a6[aT(0x1ff)];
                return;
            } else
                a6['remove']();
        }
        const a7 = document['createElement'](aT(0x1e1));
        a7['id'] = aT(0x2ec), a7['style'][aT(0x25e)] = 'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;', C(a7), document['documentElement'][aT(0x269)](a7), M = a7[aT(0x2b8)]({ 'mode': aT(0x2c5) });
        const a8 = document['createElement'](aT(0x2c2));
        a8[aT(0x2ad)] = aT(0x296), M[aT(0x269)](a8);
        const a9 = document[aT(0x291)]('div');
        a9['className'] = aT(0x28f);
        if (l['alwaysExpand'])
            a9['classList']['add']('zoomed');
        const aa = document['createElement'](aT(0x1e1));
        aa['id'] = 'mr-oslo-clock', aa[aT(0x264)] = aT(0x2f2);
        const ab = document[aT(0x291)](aT(0x248));
        ab[aT(0x264)] = 'btn-settings', ab['innerText'] = '⚙️', ab[aT(0x2dd)] = aT(0x2c9), ab[aT(0x1c9)]('click', ap => {
            const aU = aT;
            ap[aU(0x1d0)]();
            const aq = M[aU(0x230)]('mr-settings-popup');
            aq && (aq[aU(0x2c2)][aU(0x2b5)] = aq['style'][aU(0x2b5)] === 'block' ? aU(0x217) : 'block', M[aU(0x230)](aU(0x281))['value'] = l['position'], M[aU(0x230)]('opt-scale')[aU(0x262)] = l[aU(0x2ed)][aU(0x1cc)](), M[aU(0x230)](aU(0x2f4))['value'] = l[aU(0x225)] || aU(0x2a4), M[aU(0x230)](aU(0x2f8))[aU(0x1f8)] = !!l[aU(0x278)]);
        }), aa[aT(0x269)](ab);
        const ac = document[aT(0x291)](aT(0x248));
        ac[aT(0x264)] = 'btn-minimize', ac['innerText'] = '—', ac[aT(0x2dd)] = aT(0x257), ac[aT(0x1c9)](aT(0x21f), ap => {
            const aV = aT;
            ap[aV(0x1d0)](), a9[aV(0x201)][aV(0x2b9)](aV(0x2fe)), ac[aV(0x228)] = a9['classList']['contains'](aV(0x2fe)) ? '🗖' : '—';
        }), aa[aT(0x269)](ac), aa[aT(0x1ee)](aT(0x240), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'), a9[aT(0x269)](aa);
        const ad = document[aT(0x291)](aT(0x1e1));
        ad[aT(0x264)] = aT(0x204);
        const ae = document[aT(0x291)](aT(0x1e1));
        ae[aT(0x264)] = aT(0x27a), ae[aT(0x22f)] = aT(0x1e5);
        const af = document[aT(0x291)](aT(0x1e1));
        af['id'] = aT(0x2eb), af[aT(0x264)] = aT(0x20c), af['innerText'] = aT(0x239), ae[aT(0x269)](af), ad[aT(0x269)](ae);
        const ag = document['createElement'](aT(0x1e1));
        ag[aT(0x264)] = aT(0x21a), ag[aT(0x22f)] = aT(0x265);
        const ah = document[aT(0x291)]('div');
        ah['id'] = aT(0x1f1), ah[aT(0x264)] = aT(0x260), ah[aT(0x2dd)] = aT(0x2e9), ah[aT(0x228)] = '--', ah['addEventListener'](aT(0x21f), ap => {
            const aW = aT;
            ap[aW(0x1d0)](), ah['classList'][aW(0x2b9)](aW(0x2ea));
        }), ag[aT(0x269)](ah), ad[aT(0x269)](ag), a9[aT(0x269)](ad);
        const ai = document[aT(0x291)](aT(0x1e1));
        ai['className'] = aT(0x259), ai[aT(0x2dd)] = l[aT(0x278)] ? aT(0x238) : aT(0x27b), ai[aT(0x22f)] = aT(0x1d4);
        const aj = (ap = ![]) => {
            const aX = aT;
            if (l[aX(0x278)])
                return;
            if (ap || a9[aX(0x201)][aX(0x1cf)](aX(0x20b)))
                a9[aX(0x201)][aX(0x258)](aX(0x20b)), N && (clearTimeout(N), N = null);
            else {
                a9[aX(0x201)][aX(0x24b)]('zoomed');
                if (N)
                    clearTimeout(N);
                N = setTimeout(() => {
                    aj(!![]);
                }, 0x1b58);
            }
        };
        ai['addEventListener'](aT(0x21f), ap => {
            const aY = aT;
            ap[aY(0x1d0)](), aj();
        }), a9[aT(0x269)](ai);
        const ak = document['createElement'](aT(0x1e1));
        ak[aT(0x264)] = aT(0x203);
        const al = P('U', aT(0x2cf), () => R('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', ![]), () => S(aT(0x2a3), ![]), () => R(aT(0x2a3), !![])), am = P('Z', 'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag', () => R('Z:\x5c01.Ursin\x20Photo', ![]), () => S(aT(0x2d8), ![]), () => R(aT(0x2d8), !![])), an = P('S', aT(0x261), T, U);
        ak[aT(0x269)](al), ak[aT(0x269)](am), ak[aT(0x269)](an), a9['appendChild'](ak);
        const ao = document[aT(0x291)](aT(0x1e1));
        ao[aT(0x264)] = aT(0x2cd), ao['id'] = aT(0x1f4), ao[aT(0x22f)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20', M[aT(0x269)](ao), M['appendChild'](a9), l[aT(0x2a5)] === 'left' ? (ao[aT(0x2c2)][aT(0x267)] = aT(0x273), ao[aT(0x2c2)][aT(0x2d0)] = '0') : (ao[aT(0x2c2)][aT(0x2d0)] = aT(0x273), ao[aT(0x2c2)][aT(0x267)] = '0'), M[aT(0x230)](aT(0x207))['addEventListener'](aT(0x21f), ap => {
            const aZ = aT;
            ap[aZ(0x1d0)]();
            const aq = M[aZ(0x230)](aZ(0x281))[aZ(0x262)], ar = parseFloat(M['getElementById'](aZ(0x287))[aZ(0x262)]), as = M[aZ(0x230)](aZ(0x2f8))[aZ(0x1f8)], at = M[aZ(0x230)](aZ(0x2f4))[aZ(0x262)];
            M[aZ(0x230)]('mr-settings-popup')['style'][aZ(0x2b5)] = aZ(0x217), E({
                'position': aq,
                'scale': ar,
                'alwaysExpand': as,
                'theme': at
            });
        }), M[aT(0x230)](aT(0x2ae))[aT(0x1c9)](aT(0x21f), ap => {
            const b0 = aT;
            ap[b0(0x1d0)](), M[b0(0x230)](b0(0x1f4))[b0(0x2c2)][b0(0x2b5)] = b0(0x217);
        }), M[aT(0x230)](aT(0x215))[aT(0x1c9)]('click', ap => ap[aT(0x1d0)]());
    }
    function P(a6, a7, a8, a9, aa = null) {
        const b1 = aH, ab = document['createElement'](b1(0x248));
        ab[b1(0x264)] = b1(0x293), ab['innerHTML'] = a6, ab['title'] = a7;
        let ac = null;
        return ab[b1(0x1c9)](b1(0x21f), ad => {
            const b2 = b1;
            ad[b2(0x1d0)](), ad[b2(0x289)]();
            if (ac)
                clearTimeout(ac);
            ac = setTimeout(() => {
                a8();
            }, 0xfa);
        }), ab[b1(0x1c9)](b1(0x29c), ad => {
            const b3 = b1;
            ad[b3(0x1d0)](), ad[b3(0x289)]();
            if (ac)
                clearTimeout(ac);
            a9();
        }), aa && ab[b1(0x1c9)](b1(0x2be), ad => {
            const b4 = b1;
            ad[b4(0x1d0)](), ad['preventDefault'](), aa();
        }), ab;
    }
    function Q(a6, a7 = ![]) {
        const b5 = aH;
        if (!m)
            return null;
        let a8 = [a6];
        const a9 = H(m);
        a8['push'](a9[b5(0x235)]), a8[b5(0x209)](a9['month']), a8[b5(0x209)](a9[b5(0x290)]);
        if (p)
            a8[b5(0x209)](p);
        if (q && !a7)
            a8[b5(0x209)](q);
        return a8[b5(0x2b7)]('\x5c');
    }
    function R(a6, a7 = ![]) {
        const b6 = aH, a8 = Q(a6, a7);
        if (!a8)
            return;
        const a9 = /OPR\//i['test'](navigator[b6(0x2ca)]) || /Opera/i['test'](navigator[b6(0x2ca)]);
        if (a9) {
            const aa = document['createElement']('a');
            aa['href'] = 'openfolder://' + encodeURIComponent(a8), aa['target'] = b6(0x2b1), aa['rel'] = b6(0x255), document[b6(0x223)][b6(0x269)](aa), aa[b6(0x21f)](), setTimeout(() => aa['remove'](), 0x1f4);
        } else {
            let ab = document[b6(0x230)](b6(0x2fc));
            !ab && (ab = document['createElement'](b6(0x270)), ab['id'] = b6(0x2fc), ab[b6(0x2c2)][b6(0x2b5)] = b6(0x217), document[b6(0x223)]['appendChild'](ab)), ab[b6(0x2a8)] = b6(0x202), setTimeout(() => {
                const b7 = b6;
                ab[b7(0x2a8)] = b7(0x26f) + encodeURIComponent(a8);
            }, 0x32);
        }
        V(b6(0x234));
    }
    function S(a6, a7 = ![]) {
        const b8 = aH, a8 = Q(a6, a7);
        a8 && navigator[b8(0x21c)][b8(0x2f6)](a8)[b8(0x249)](() => V(b8(0x208)));
    }
    function T() {
        const b9 = aH;
        let a6 = 'N/A', a7 = '🟢';
        if (n) {
            const a8 = H(n);
            let a9 = Math['floor']((n[b9(0x292)]() - Date[b9(0x2a6)]()) / 0xea60), aa = a9 < 0x0 ? 0x0 : a9, ab = Math[b9(0x27c)](aa / 0x3c), ac = aa % 0x3c, ad = '(' + (ab > 0x0 ? ab + 'h\x20' : '') + ac + 'm\x20remaining)';
            if (aa > 0x3c)
                a7 = '🟢';
            else {
                if (aa > 0x1e)
                    a7 = '🟡';
                else
                    a7 = '🔴';
            }
            a6 = a8[b9(0x274)] + ':' + a8['minute'] + '\x20' + ad;
        }
        navigator['clipboard'][b9(0x2f6)](location['href'] + '\x0aDL:\x20' + a6 + '\x20' + a7)[b9(0x249)](() => V(b9(0x25b)));
    }
    function U() {
        const ba = aH, a6 = p ? p : 'N/A';
        let a7 = ba(0x2b4), a8 = 'N/A', a9 = '🟢';
        if (n) {
            const ac = H(n);
            let ad = Math[ba(0x27c)]((n[ba(0x292)]() - Date['now']()) / 0xea60), ae = ad < 0x0 ? 0x0 : ad, af = Math[ba(0x27c)](ae / 0x3c), ag = ae % 0x3c, ah = '(' + (af > 0x0 ? af + 'h\x20' : '') + ag + ba(0x29d), ai = '(<b>' + (af > 0x0 ? af + 'h\x20' : '') + ag + ba(0x252);
            if (ae > 0x3c)
                a9 = '🟢';
            else {
                if (ae > 0x1e)
                    a9 = '🟡';
                else
                    a9 = '🔴';
            }
            a7 = ac[ba(0x274)] + ':' + ac[ba(0x29f)] + '\x20' + ah + ',\x20' + ac[ba(0x290)] + '/' + ac[ba(0x1f0)] + '/' + ac[ba(0x235)], a8 = ac[ba(0x274)] + ':' + ac[ba(0x29f)] + '\x20' + ai + ',\x20' + ac['day'] + '/' + ac[ba(0x1f0)] + '/' + ac[ba(0x235)];
        }
        const aa = ba(0x2c4) + w + ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20' + location['href'] + ',\x20' + a6 + '\x0a•\x20Deadline:\x20' + a7 + '\x20' + a9 + ba(0x2d4), ab = ba(0x2c4) + w + ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22' + location[ba(0x2d3)] + '\x22>' + location[ba(0x2d3)] + '</a>,\x20' + a6 + ba(0x23b) + a8 + '\x20' + a9 + '<br>Thank\x20you!';
        try {
            const aj = new ClipboardItem({
                'text/plain': new Blob([aa], { 'type': 'text/plain' }),
                'text/html': new Blob([ab], { 'type': ba(0x1d1) })
            });
            navigator[ba(0x21c)][ba(0x213)]([aj])['then'](() => V(ba(0x1fc)));
        } catch (ak) {
            navigator[ba(0x21c)]['writeText'](aa), V('Copied\x20Full\x20Slack!');
        }
    }
    function V(a6) {
        const bb = aH;
        if (!M)
            return;
        let a7 = document[bb(0x291)]('div');
        a7['innerText'] = a6, a7['style'][bb(0x25e)] = 'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;', M[bb(0x269)](a7), setTimeout(() => {
            const bc = bb;
            a7[bc(0x2c2)][bc(0x227)] = '10px', a7[bc(0x2c2)][bc(0x266)] = '1';
        }, 0xa), setTimeout(() => {
            const bd = bb;
            a7['style']['opacity'] = '0', a7[bd(0x2c2)][bd(0x227)] = bd(0x221), setTimeout(() => a7[bd(0x258)](), 0x12c);
        }, 0x7d0);
    }
    function W(a6) {
        const be = aH;
        if (B['emoji'] === a6) {
            let ab = document['querySelector'](be(0x25c));
            if (ab && ab[be(0x2d3)] === B[be(0x220)])
                return;
        }
        const a7 = document[be(0x291)](be(0x250));
        a7[be(0x2f5)] = 0x40, a7[be(0x2c1)] = 0x40;
        const a8 = a7[be(0x2bc)]('2d');
        a8[be(0x24a)] = be(0x1e2), a8['fillText'](a6, 0x0, 0x37);
        const a9 = a7['toDataURL']();
        let aa = document[be(0x1e7)](be(0x25c));
        !aa && (aa = document[be(0x291)](be(0x20a)), aa[be(0x1e3)] = 'shortcut\x20icon', document[be(0x2dc)]['appendChild'](aa)), aa[be(0x216)] = be(0x1f2), aa['href'] = a9, B['emoji'] = a6, B[be(0x220)] = a9;
    }
    function X() {
        const bf = aH;
        if (B[bf(0x2d1)] === bf(0x1da))
            return;
        let a6 = document['querySelector'](bf(0x25c));
        if (a6)
            a6['href'] = '/favicon.ico';
        B[bf(0x2d1)] = bf(0x1da), B[bf(0x220)] = bf(0x205);
    }
    function Y(a6, a7) {
        const bg = aH, a8 = p ? '[' + p + ']\x20' : '', a9 = q ? q : bg(0x2b4);
        GM_notification({
            'title': a7 + bg(0x26c) + a6 + 'm!',
            'text': bg(0x2e4) + a8 + a9 + bg(0x1e6) + v + bg(0x29a) + w,
            'timeout': 0x2710
        });
    }
    function Z(a6) {
        const bh = aH;
        if (a6 === 0x0)
            return '0m';
        let a7 = a6 < 0x0 ? '-' : '', a8 = Math[bh(0x2aa)](a6), a9 = Math['floor'](a8 / 0x3c), aa = a8 % 0x3c;
        return a7 + (a9 > 0x0 ? a9 + 'h\x20' : '') + (aa + 'm');
    }
    function a0(a6) {
        const bi = aH;
        if (!M)
            return;
        const a7 = M['querySelector'](bi(0x245)), a8 = M['getElementById'](bi(0x28b)), a9 = M['getElementById'](bi(0x263)), aa = M[bi(0x230)]('mr-fill-1'), ab = M[bi(0x230)](bi(0x28c)), ac = M[bi(0x230)]('det-target'), ad = M[bi(0x230)]('det-deadline'), ae = M[bi(0x230)]('lbl-target'), af = M[bi(0x230)]('lbl-deadline');
        if (!aa || !a7)
            return;
        if (!n || !o || !a6) {
            aa[bi(0x2c2)]['width'] = '0%', ab[bi(0x2c2)][bi(0x2c1)] = '0%', a7[bi(0x2c2)][bi(0x2b5)] = bi(0x277);
            return;
        }
        const ag = n['getTime'](), ah = o[bi(0x292)](), ai = a6;
        if (ae) {
            const au = H(o);
            ae[bi(0x228)] = au['hour'] + ':' + au[bi(0x29f)];
        }
        if (af) {
            const av = H(n);
            af[bi(0x228)] = av['hour'] + ':' + av[bi(0x29f)];
        }
        const aj = Math['floor']((ag - ai) / 0xea60), ak = Math['floor']((ah - ai) / 0xea60);
        if (aj < 0x0) {
            a7[bi(0x2c2)][bi(0x2b5)] = bi(0x217);
            return;
        } else
            a7[bi(0x2c2)][bi(0x2b5)] = 'block';
        ac && ad && (ac[bi(0x228)] = ak >= 0x0 ? Z(ak) : 'Overdue\x20' + Z(Math[bi(0x2aa)](ak)), ad[bi(0x228)] = Z(aj));
        let al = r === !![];
        if (!al && m && n) {
            const aw = (n[bi(0x292)]() - m[bi(0x292)]()) / 0x36ee80;
            aw >= 23.9 && (al = !![]);
        }
        const am = 0xc * 0x36ee80;
        let an, ao, ap, aq;
        if (al) {
            a9[bi(0x2c2)][bi(0x2b5)] = bi(0x277), a8['title'] = bi(0x2f0), a9[bi(0x2dd)] = bi(0x24e), an = ag - 0x18 * 0x36ee80, ao = ag - 0xc * 0x36ee80, ap = ag - 0xc * 0x36ee80, aq = ag;
            let ax = (ai - an) / am * 0x64;
            aa[bi(0x2c2)][bi(0x2c1)] = Math['max'](0x0, Math[bi(0x1ea)](0x64, ax)) + '%';
            let ay = (ai - ap) / am * 0x64;
            ab[bi(0x2c2)]['width'] = Math['max'](0x0, Math[bi(0x1ea)](0x64, ay)) + '%';
        } else {
            a9[bi(0x2c2)][bi(0x2b5)] = bi(0x217), a8[bi(0x2dd)] = bi(0x24e), an = ag - 0xc * 0x36ee80, ao = ag, ap = null, aq = null;
            let az = (ai - an) / am * 0x64;
            aa[bi(0x2c2)][bi(0x2c1)] = Math[bi(0x2ba)](0x0, Math[bi(0x1ea)](0x64, az)) + '%', ab['style'][bi(0x2c1)] = '0%';
        }
        function ar(aA, aB) {
            const bj = bi, aC = M[bj(0x230)](aA);
            if (!aC)
                return;
            if (aB >= an && aB <= ao)
                a8[bj(0x269)](aC), aC[bj(0x2c2)][bj(0x2b5)] = bj(0x277), aC['style'][bj(0x2d0)] = (aB - an) / am * 0x64 + '%';
            else
                al && aB > ap && aB <= aq ? (a9['appendChild'](aC), aC['style'][bj(0x2b5)] = bj(0x277), aC[bj(0x2c2)][bj(0x2d0)] = (aB - ap) / am * 0x64 + '%') : aC['style'][bj(0x2b5)] = bj(0x217);
        }
        ar(bi(0x2e1), ah), ar(bi(0x1e9), ag), ar(bi(0x24f), ah - 0x36ee80), ar(bi(0x1d2), ag - 0x1b7740);
        const as = Math['floor']((ah - ai) / 0xea60);
        let at = bi(0x212);
        if (aj <= 0x1e)
            at = '#DE350B';
        else {
            if (as > 0x3c)
                at = bi(0x243);
            else {
                if (as >= 0x0)
                    at = bi(0x26e);
            }
        }
        aa[bi(0x2c2)]['setProperty'](bi(0x1cd), at), ab[bi(0x2c2)][bi(0x2e5)](bi(0x1cd), at), aa[bi(0x2c2)]['backgroundColor'] = bi(0x206), ab[bi(0x2c2)][bi(0x2d2)] = bi(0x206);
    }
    function a1() {
        const bk = aH;
        if (!M)
            return;
        const a6 = M[bk(0x230)](bk(0x1f1));
        if (!a6)
            return;
        let a7 = a6[bk(0x1e7)](bk(0x20d));
        !a7 && (a6['innerHTML'] = bk(0x2da), a7 = a6[bk(0x1e7)](bk(0x20d)));
        if (!n || !o) {
            a7['innerText'] = '--', a6[bk(0x2c2)][bk(0x2e5)](bk(0x1cd), 'var(--bg-box)'), a6[bk(0x2c2)][bk(0x2e5)](bk(0x222), 'var(--text-primary)'), a6[bk(0x2c2)][bk(0x2d2)] = bk(0x206), a6['style'][bk(0x2a1)] = bk(0x2fd);
            return;
        }
        const a8 = Math['floor']((n - o) / 0xea60);
        let a9 = bk(0x1d5), aa = bk(0x1eb);
        if (a8 > 0x78)
            a9 = bk(0x243), aa = '#ffffff';
        else {
            if (a8 > 0x3c)
                a9 = bk(0x26e), aa = bk(0x241);
            else
                a8 > 0x1e && (a9 = bk(0x212), aa = bk(0x241));
        }
        let ab = Math['floor'](a8 / 0x3c);
        a7['innerText'] = a8 >= 0x3c ? ab + 'h+' : a8 + 'm', a6['style']['setProperty'](bk(0x1cd), a9), a6[bk(0x2c2)][bk(0x2e5)]('--box-color', aa), a6[bk(0x2c2)][bk(0x2d2)] = bk(0x206), a6[bk(0x2c2)][bk(0x2a1)] = bk(0x2fd);
    }
    function a2(a6) {
        const bl = aH;
        if (!M)
            return;
        const a7 = M['getElementById'](bl(0x2eb)), a8 = L();
        if (a6 === null) {
            a7 && (a7['innerHTML'] = 'No\x20Data', a7['style'][bl(0x2e5)](bl(0x1cd), 'var(--bg-box)'), a7[bl(0x2c2)][bl(0x2e5)](bl(0x222), bl(0x1d8)), a7[bl(0x2c2)][bl(0x2d2)] = bl(0x206), a7['style'][bl(0x2a1)] = bl(0x2fd));
            X(), g = 0x0, h = 0x0;
            return;
        }
        const a9 = a6 < 0x0 ? 0x0 : a6, aa = J(a9, s);
        if (a7) {
            if (a8) {
                a7[bl(0x228)] = bl(0x2d5);
                const af = M[bl(0x282)][bl(0x201)]['contains'](bl(0x20f));
                a7[bl(0x2c2)][bl(0x2e5)](bl(0x1cd), af ? bl(0x247) : bl(0x29b)), a7['style']['setProperty'](bl(0x222), '#FFFFFF');
            } else
                a7['innerText'] = a9 <= 0x0 ? bl(0x2d5) : Z(a9), a7[bl(0x2c2)][bl(0x2e5)](bl(0x1cd), aa['bg']), a7['style']['setProperty'](bl(0x222), aa[bl(0x2a1)]);
            a7[bl(0x2c2)][bl(0x2d2)] = bl(0x206), a7[bl(0x2c2)][bl(0x2a1)] = 'var(--box-color)';
        }
        let ab = document[bl(0x2dd)][bl(0x2de)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[bl(0x2de)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')['trim'](), ac = a8 ? bl(0x2d5) : Z(a9), ad = '[' + ac + ']\x20' + ab;
        if (document[bl(0x2dd)] !== ad)
            document[bl(0x2dd)] = ad;
        if (a8) {
            W('🔷'), g = 0x0, h = 0x0;
            return;
        }
        let ae = 0x0;
        if (a9 <= 0x14 && a9 > 0x0)
            ae = 0x3;
        else {
            if (a9 <= 0x3c && a9 > 0x14)
                ae = 0x1;
        }
        if (ae > 0x0) {
            if (j)
                X();
            else
                W(aa[bl(0x26b)]);
            g = ae;
            try {
                t && x[bl(0x2ee)](t) && h !== ae && (Y(a9, aa[bl(0x26b)]), h = ae);
            } catch (ag) {
            }
        } else
            W(aa[bl(0x26b)]), g = 0x0, h = 0x0;
    }
    function a3() {
        const bm = aH, a6 = document[bm(0x230)](bm(0x2ec));
        if (!a6)
            return;
        const a7 = document[bm(0x253)], a8 = a7[bm(0x1fa)](bm(0x200)) || a7['getAttribute'](bm(0x1de));
        let a9 = ![];
        if (a8 === bm(0x2b0))
            a9 = !![];
        else {
            if (a8 === 'light')
                a9 = ![];
            else
                a9 = window[bm(0x276)] && window[bm(0x276)](bm(0x28a))['matches'];
        }
        if (a9)
            a6['classList'][bm(0x24b)](bm(0x20f));
        else
            a6[bm(0x201)][bm(0x258)](bm(0x20f));
    }
    function a4() {
        const bn = aH;
        if (!u)
            return;
        try {
            j = !j;
            if (location['href'] !== y) {
                y = location[bn(0x2d3)], m = null, n = null, o = null, p = null, q = null, r = null, v = bn(0x251), w = bn(0x251), x = '', s = null, z = 0x0, g = 0x0, h = 0x0, X();
                let a9 = document[bn(0x2dd)][bn(0x2de)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[bn(0x2de)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[bn(0x246)]();
                document[bn(0x2dd)] = a9;
                if (M) {
                    const aa = M[bn(0x230)](bn(0x2eb));
                    aa && (aa['innerText'] = 'Loading...', aa[bn(0x2c2)][bn(0x2d2)] = bn(0x22a), aa['style'][bn(0x2a1)] = 'var(--text-primary)');
                    const ab = M[bn(0x230)]('mr-fill-1'), ac = M[bn(0x230)](bn(0x28c)), ad = M['getElementById'](bn(0x27e)), ae = M[bn(0x230)](bn(0x24f)), af = M['getElementById'](bn(0x232)), ag = M['querySelector'](bn(0x245));
                    if (ab)
                        ab['style'][bn(0x2c1)] = '0%';
                    if (ac)
                        ac[bn(0x2c2)]['width'] = '0%';
                    if (ad)
                        ad[bn(0x2c2)][bn(0x2b5)] = bn(0x217);
                    if (ae)
                        ae[bn(0x2c2)]['display'] = bn(0x217);
                    if (af)
                        af[bn(0x2c2)][bn(0x2b5)] = 'none';
                    if (ag)
                        ag[bn(0x2c2)][bn(0x2b5)] = 'block';
                    const ah = M['getElementById'](bn(0x286));
                    if (ah)
                        ah[bn(0x2c2)]['width'] = '0%';
                    const ai = M[bn(0x230)]('mr-shift-text');
                    if (ai)
                        ai[bn(0x22f)] = bn(0x22e);
                    const aj = M[bn(0x1e7)](bn(0x1cb));
                    if (aj) {
                        if (!l[bn(0x278)])
                            aj[bn(0x201)]['remove']('zoomed');
                    }
                    N && (clearTimeout(N), N = null);
                }
            }
            const a6 = Date[bn(0x2a6)](), a7 = new Date(new Date(a6)[bn(0x268)](bn(0x22c), { 'timeZone': 'Europe/Oslo' })), a8 = location[bn(0x236)][bn(0x1dd)](/\/browse\/([^?#]+)/);
            if (a8) {
                const ak = a8[0x1], al = ak[bn(0x23d)]()[bn(0x2c0)](bn(0x1ef));
                let am = ![];
                if (z === 0x0)
                    am = !![];
                else {
                    if (al && s) {
                        const an = s['toLowerCase'](), ao = an['includes'](bn(0x218)) || an[bn(0x2ee)](bn(0x25f)) || an[bn(0x2ee)](bn(0x1d6)), ap = an[bn(0x2ee)](bn(0x2f7));
                        if (ao && a6 - z > 0xbb8)
                            am = !![];
                        else
                            ap && a6 - z > 0x7530 && (am = !![]);
                    }
                }
                am && !A && (K(ak), z = a6);
                O(), a3();
                if (M) {
                    const aq = M[bn(0x230)](bn(0x1fe)), ar = M[bn(0x230)](bn(0x286));
                    if (aq && ar) {
                        const as = a7[bn(0x1dc)](bn(0x22c), {
                                'hour12': ![],
                                'hour': bn(0x2cb),
                                'minute': bn(0x2cb)
                            }), at = G();
                        aq[bn(0x22f)] = '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20' + as + bn(0x21e) + at[bn(0x283)] + bn(0x23f) + at[bn(0x229)] + '</div>', ar[bn(0x2c2)][bn(0x2c1)] = at[bn(0x20e)] + '%';
                        if (at[bn(0x20e)] > 0x5a)
                            ar[bn(0x2c2)][bn(0x2d2)] = bn(0x1f7);
                        else
                            ar[bn(0x2c2)]['backgroundColor'] = bn(0x1fb);
                    }
                }
                if (n) {
                    const au = Math[bn(0x27c)]((n[bn(0x292)]() - a6) / 0xea60);
                    a2(au), a1(), a0(a6);
                } else
                    a2(null);
            } else {
                const av = document[bn(0x230)](bn(0x2ec));
                if (av)
                    av['remove']();
                M = null, X();
            }
        } catch (aw) {
            console['error'](bn(0x21b), aw);
        }
        i = setTimeout(a4, 0x3e8);
    }
    async function a5() {
        const bo = aH;
        if (!location[bo(0x236)]['includes'](bo(0x25a))) {
            setTimeout(a5, 0x3e8);
            return;
        }
        try {
            const a6 = await fetch(bo(0x2a7), {
                'headers': { 'Accept': bo(0x2df) },
                'credentials': bo(0x1f5)
            });
            if (a6['ok']) {
                const a7 = await a6['json']();
                a7 && a7[bo(0x297)] && (t = a7[bo(0x297)], k = a7['accountId'], /^e[-\s]/i[bo(0x2d6)](t) ? (console[bo(0x211)](bo(0x2af) + t), await D(k), u = !![], a4()) : console[bo(0x1ed)](bo(0x1e8)));
            }
        } catch (a8) {
            console['error'](bo(0x27d), a8), setTimeout(a5, 0x1388);
        }
    }
    a5();
}()));
