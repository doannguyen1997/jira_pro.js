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

function c() {
    const bo = [
        '10px',
        'transform',
        'pct',
        'resolved',
        'same-origin',
        'Minimize\x20/\x20Expand',
        'DateTimeFormat',
        '2850428sFfBaH',
        'Copied\x20Simple\x20Slack!',
        'mr-settings-content',
        '</div><div\x20class=\x22time-sub\x22>[',
        'value',
        'emoji',
        'panel',
        'includes',
        'theme-iridescent',
        'det-deadline',
        '.gap-val',
        'mr-fill-1',
        '#22A06B',
        'beforeend',
        'block',
        '</div>',
        '17:00-01:30',
        'cssText',
        'reset',
        'mr-marker-target',
        'bottom\x20right',
        'backgroundColor',
        'no-store',
        'Copied\x20path!',
        'hour',
        'return\x20(function()\x20',
        'opacity',
        'parse',
        'rel',
        'join',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '11288GCvJCA',
        'theme-liquid',
        'Timeline\x20(Always\x20Expanded)',
        'preventDefault',
        'exclamation',
        'btn-save-cfg',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        'opt-theme',
        'style',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '\x20|\x20QC2:\x20',
        '#FFFFFF',
        '2-digit',
        'UTC',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'remove',
        'setProperty',
        '6353760uidPOd',
        'default',
        'innerHTML',
        'urcxo',
        'replace',
        'url',
        'var(--box-color)',
        'opt-pos',
        '\x20Deadline\x20in\x20',
        'description',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        'iridescent',
        'name',
        'documentElement',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'accountId',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'classList',
        'Loading...',
        'click',
        'customfield_10602',
        'IN-',
        'jiraToolProSettings',
        'bottom\x20left',
        'year',
        'link[rel*=\x27icon\x27]',
        'title',
        '12h\x20->\x200h\x20before\x20Deadline',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        'm\x20remaining</b>)',
        'getItem',
        'toUpperCase',
        'N/A',
        'mr-gap',
        'scale(',
        'shadowRoot',
        '.panel',
        '{}.constructor(\x22return\x20this\x22)(\x20)',
        'canvas',
        '(<b>',
        'appendChild',
        '\x0aDL:\x20',
        'min',
        '/rest/api/2/issue/',
        'PUT',
        'position',
        'left',
        'stopPropagation',
        'no-cache',
        'M-\x20Trinh\x20Kim\x20Ngoc\x20(Mon)',
        'xo\x20editing',
        'No\x20Data',
        'matches',
        '#172B4D',
        'image/png',
        'label',
        'about:blank',
        'theme',
        'customfield_15682',
        'trace',
        'auto',
        'mr-marker-yellow',
        'mr-settings-popup',
        'icon',
        '141123UTFjTE',
        'Hi\x20',
        'assignee',
        '(prefers-color-scheme:\x20dark)',
        'xo-editing',
        'Unassigned',
        'writeText',
        'match',
        'clipboard',
        'det-target',
        'pathname',
        'matchMedia',
        'querySelector',
        'status',
        '08:30-16:00',
        '\x0a•\x20Deadline:\x20',
        'className',
        'm\x20remaining)',
        'stat-right',
        'contains',
        'max',
        'created',
        'then',
        'var(--bg-box)',
        'mervyn-shadow-host',
        'en-GB',
        'done',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        'getHours',
        'bottom',
        'button',
        'display',
        'add',
        'getElementById',
        'getAttribute',
        '20px',
        'formatToParts',
        'lbl-target',
        'head',
        'Europe/Oslo',
        'write',
        'toLocaleString',
        '40YfOnCQ',
        'toString',
        'newValue',
        'application/json',
        'attachShadow',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        'right',
        'day',
        '09:30-17:00',
        'scale',
        'shortcut\x20icon',
        'toLocaleTimeString',
        'action-zone',
        'createElement',
        'console',
        'closed',
        'trim',
        'bind',
        'none',
        'floor',
        'Settings\x20saved\x20(Local\x20Only).',
        '#0C66E4',
        'mr-marker-deadline',
        'open',
        'var(--text-primary)',
        'openfolder://',
        'userAgent',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'square',
        '4689osOaTQ',
        'toDataURL',
        'toLowerCase',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'Settings\x20synced\x20to\x20Cloud!',
        'startsWith',
        'json',
        '#DE350B',
        'alwaysExpand',
        'Overdue\x20',
        '.progress-container',
        'href',
        'host',
        '--box-color',
        'contextmenu',
        'dark',
        'Z:\x5c01.Ursin\x20Photo',
        'quality\x20control\x202',
        'now',
        '16:00-00:30',
        'minimized',
        'info-zone',
        'track-2',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'Copied\x20Full\x20Slack!',
        'mr-shift-fill',
        'mr-timer',
        '#FF991F',
        'string',
        'prototype',
        'div',
        'mr-shift-text',
        'lbl-deadline',
        'setItem',
        'stat-left',
        ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20',
        'active-val',
        'dark-mode',
        'month',
        '--box-bg',
        'rgba(34,\x20160,\x20107,\x200.5)',
        'fields',
        'info',
        'displayName',
        'checked',
        'heart',
        '00:30-08:30',
        'body',
        'addEventListener',
        'getTime',
        'mr-marker-red',
        'en-US',
        'color',
        'Display\x20Settings',
        '<span\x20class=\x22gap-val\x22></span>',
        'table',
        'log',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'summary',
        '/rest/api/3/myself',
        'var(--box-bg)',
        'constructor',
        '24h\x20->\x2012h\x20before\x20Deadline',
        'mr-fill-2',
        'Opening\x20folder...',
        'length',
        'mr-folder-iframe',
        '#1D7AFC',
        'oslo-clock',
        'customfield_11300',
        'width',
        'btn-tool',
        'btn-minimize',
        'apply',
        'toggle',
        'pending',
        'minute',
        'round',
        '#FFC400',
        'push',
        'zoomed',
        'API\x20fetch\x20failed:\x20',
        'warn',
        'type',
        'abs',
        '#ffffff',
        '<br>Thank\x20you!',
        'innerText',
        '1655160hmmAoM',
        '882300UYkUEh',
        'remain',
        'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;',
        'test',
        'Click\x20to\x20toggle',
        'Closed',
        'scheduled\x20for\x20processing',
        'error',
        'Jira\x20Tool\x20Pro\x20-\x20Using\x20Default\x20or\x20Local\x20config.',
        '/favicon.ico',
        '1199316bgHHsr',
        'btn-cancel-cfg',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'stringify',
        '</a>,\x20',
        '<br>•\x20Deadline:\x20',
        ']\x20⏱\x20',
        'noopener\x20noreferrer',
        'light',
        'src',
        'box',
        'getMinutes',
        'dblclick',
        'data-theme',
        'customfield_10701',
        'settings-popup',
        'transformOrigin',
        'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form',
        '55px\x20sans-serif',
        'customfield_10800',
        'key'
    ];
    c = function () {
        return bo;
    };
    return c();
}
function d(a, b) {
    a = a - 0x17f;
    const e = c();
    let f = e[a];
    return f;
}
(function (a, b) {
    const aD = d, e = a();
    while (!![]) {
        try {
            const f = parseInt(aD(0x1ee)) / 0x1 + -parseInt(aD(0x2a4)) / 0x2 * (parseInt(aD(0x27a)) / 0x3) + parseInt(aD(0x1e4)) / 0x4 + parseInt(aD(0x23a)) / 0x5 + parseInt(aD(0x1e3)) / 0x6 + -parseInt(aD(0x20a)) / 0x7 + parseInt(aD(0x229)) / 0x8 * (-parseInt(aD(0x189)) / 0x9);
            if (f === b)
                break;
            else
                e['push'](e['shift']());
        } catch (g) {
            e['push'](e['shift']());
        }
    }
}(c, 0xd7a94), (function () {
    const aH = d, e = (function () {
            let a6 = !![];
            return function (a7, a8) {
                const a9 = a6 ? function () {
                    const aE = d;
                    if (a8) {
                        const aa = a8[aE(0x1d4)](a7, arguments);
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
                        aa = Function(aF(0x223) + aF(0x25f) + ');')();
                    } catch (ab) {
                        aa = window;
                    }
                    return aa;
                }, a7 = a6(), a8 = a7[aG(0x2b2)] = a7[aG(0x2b2)] || {}, a9 = [
                    'log',
                    aG(0x1dd),
                    aG(0x1b4),
                    aG(0x1eb),
                    'exception',
                    aG(0x1c1),
                    aG(0x275)
                ];
            for (let aa = 0x0; aa < a9[aG(0x1cc)]; aa++) {
                const ab = e[aG(0x1c8)][aG(0x1a7)]['bind'](e), ac = a9[aa], ad = a8[ac] || ab;
                ab['__proto__'] = e['bind'](e), ab[aG(0x2a5)] = ad[aG(0x2a5)][aG(0x2b5)](ad), a8[ac] = ab;
            }
        });
    f();
    'use strict';
    let g = 0x0, h = 0x0, i = null, j = ![], k = null, l = {
            'position': aH(0x2aa),
            'scale': 0x1,
            'alwaysExpand': ![],
            'theme': aH(0x23b)
        };
    window[aH(0x1ba)]('storage', a6 => {
        const aI = aH;
        if (a6[aI(0x202)] === aI(0x250) && a6[aI(0x2a6)])
            try {
                l = JSON[aI(0x225)](a6[aI(0x2a6)]);
                const a7 = document[aI(0x29b)](aI(0x292));
                if (a7)
                    C(a7);
            } catch (a8) {
            }
    });
    let m = null, n = null, o = null, p = null, q = null, r = null, s = null, t = null, u = ![], v = aH(0x27f), w = aH(0x27f), x = '', y = location[aH(0x195)], z = 0x0, A = ![], B = {
            'emoji': null,
            'url': null
        };
    function C(a6) {
        const aJ = aH;
        if (!a6)
            return;
        l[aJ(0x267)] === aJ(0x268) ? (a6[aJ(0x231)][aJ(0x2aa)] = aJ(0x276), a6[aJ(0x231)][aJ(0x268)] = '20px', a6[aJ(0x231)][aJ(0x1fe)] = aJ(0x251)) : (a6['style']['left'] = aJ(0x276), a6[aJ(0x231)][aJ(0x2aa)] = aJ(0x29d), a6[aJ(0x231)][aJ(0x1fe)] = aJ(0x21e));
        a6[aJ(0x231)][aJ(0x204)] = aJ(0x25c) + l[aJ(0x2ad)] + ')', a6[aJ(0x24b)][aJ(0x238)](aJ(0x22a), aJ(0x212));
        if (l['theme'] === 'liquid')
            a6[aJ(0x24b)][aJ(0x29a)]('theme-liquid');
        else
            l[aJ(0x273)] === aJ(0x245) && a6['classList'][aJ(0x29a)]('theme-iridescent');
        if (M) {
            const a7 = M['getElementById'](aJ(0x278));
            a7 && (l[aJ(0x267)] === aJ(0x268) ? (a7[aJ(0x231)][aJ(0x2aa)] = aJ(0x276), a7[aJ(0x231)][aJ(0x268)] = '0') : (a7[aJ(0x231)][aJ(0x268)] = aJ(0x276), a7[aJ(0x231)][aJ(0x2aa)] = '0'));
        }
        if (M) {
            const a8 = M[aJ(0x286)](aJ(0x25e));
            if (a8) {
                l[aJ(0x192)] ? (a8[aJ(0x24b)]['add'](aJ(0x1db)), N && (clearTimeout(N), N = null)) : a8[aJ(0x24b)]['remove'](aJ(0x1db));
                const a9 = M[aJ(0x286)](aJ(0x194));
                a9 && (a9[aJ(0x254)] = l['alwaysExpand'] ? 'Timeline\x20(Always\x20Expanded)' : aJ(0x1c3));
            }
        }
    }
    async function D(a6) {
        const aK = aH;
        try {
            const a7 = localStorage[aK(0x258)](aK(0x250));
            if (a7) {
                l = {
                    ...l,
                    ...JSON[aK(0x225)](a7)
                };
                const a8 = document[aK(0x29b)](aK(0x292));
                if (a8)
                    C(a8);
            }
        } catch (a9) {
        }
        try {
            const aa = await fetch(aK(0x18c) + a6, { 'headers': { 'Accept': aK(0x2a7) } });
            if (aa['ok']) {
                const ab = await aa[aK(0x190)]();
                if (ab && ab['value']) {
                    l = {
                        ...l,
                        ...ab[aK(0x20e)]
                    }, localStorage['setItem'](aK(0x250), JSON[aK(0x1f1)](l));
                    const ac = document['getElementById']('mervyn-shadow-host');
                    if (ac)
                        C(ac);
                }
            }
        } catch (ad) {
            console[aK(0x1c2)](aK(0x1ec));
        }
    }
    async function E(a6) {
        const aL = aH;
        l = a6, localStorage[aL(0x1ab)](aL(0x250), JSON[aL(0x1f1)](a6));
        const a7 = document[aL(0x29b)](aL(0x292));
        if (a7)
            C(a7);
        if (k)
            try {
                await fetch('/rest/api/3/user/properties/jiratool_settings?accountId=' + k, {
                    'method': aL(0x266),
                    'headers': {
                        'Accept': aL(0x2a7),
                        'Content-Type': aL(0x2a7)
                    },
                    'body': JSON['stringify'](a6)
                }), V(aL(0x18e));
            } catch (a8) {
                V(aL(0x17f));
            }
    }
    function F() {
        const aM = aH, a6 = new Date(), a7 = new Date(a6[aM(0x2a3)](aM(0x1bd), { 'timeZone': aM(0x2a1) })), a8 = new Date(a6[aM(0x2a3)](aM(0x1bd), { 'timeZone': aM(0x236) }));
        return Math[aM(0x1d8)]((a7[aM(0x1bb)]() - a8[aM(0x1bb)]()) / 0x36ee80);
    }
    function G() {
        const aN = aH, a6 = new Date(), a7 = F() === 0x2, a8 = new Date(a6['toLocaleString'](aN(0x1bd), { 'timeZone': aN(0x2a1) })), a9 = a8[aN(0x296)]() + a8[aN(0x1f9)]() / 0x3c + a8['getSeconds']() / 0xe10;
        let aa = '', ab = 0x0, ac = 0x0, ad = 0x0;
        if (a7) {
            if (a9 >= 1.5 && a9 < 9.5)
                aa = '01:30-09:30', ab = 1.5, ac = 9.5, ad = 0x8;
            else
                a9 >= 9.5 && a9 < 0x11 ? (aa = aN(0x2ac), ab = 9.5, ac = 0x11, ad = 7.5) : (aa = aN(0x21a), ab = 0x11, ac = 25.5, ad = 8.5);
        } else {
            if (a9 >= 0.5 && a9 < 8.5)
                aa = aN(0x1b8), ab = 0.5, ac = 8.5, ad = 0x8;
            else
                a9 >= 8.5 && a9 < 0x10 ? (aa = aN(0x288), ab = 8.5, ac = 0x10, ad = 7.5) : (aa = aN(0x19d), ab = 0x10, ac = 24.5, ad = 8.5);
        }
        let ae = a9;
        ab >= 0x10 && a9 < 0x10 && (ae = a9 + 0x18);
        let af = ac - ae, ag = (ae - ab) / ad * 0x64, ah = Math[aN(0x2b7)](af), ai = Math['floor']((af - ah) * 0x3c);
        return {
            'label': aa,
            'remain': ah + 'h\x20' + ai + 'm',
            'pct': Math['min'](0x64, Math[aN(0x28e)](0x0, ag))
        };
    }
    function H(a6) {
        const aO = aH, a7 = new Intl[(aO(0x209))](aO(0x293), {
                'timeZone': 'Europe/Oslo',
                'hour12': ![],
                'year': 'numeric',
                'month': aO(0x235),
                'day': '2-digit',
                'hour': aO(0x235),
                'minute': '2-digit'
            }), a8 = a7[aO(0x29e)](a6);
        let a9 = {};
        return a8['forEach'](aa => a9[aa[aO(0x1de)]] = aa[aO(0x20e)]), a9;
    }
    function I(a6) {
        const aP = aH;
        if (!a6 || a6 === aP(0x27f))
            return aP(0x27f);
        const a7 = String(a6)[aP(0x281)](/\(([^)]+)\)/);
        return a7 ? a7[0x1][aP(0x2b4)]() : String(a6)['split']('\x20')[0x0][aP(0x2b4)]();
    }
    function J(a6, a7) {
        const aQ = aH;
        let a8 = (a7 || '')['toLowerCase'](), a9 = 'circle';
        if (a8['includes'](aQ(0x19b)))
            a9 = 'heart';
        else {
            if (a8[aQ(0x211)](aQ(0x1ea)))
                a9 = aQ(0x188);
            else {
                if (a8['includes']('pending'))
                    a9 = aQ(0x22d);
            }
        }
        if (a9 === aQ(0x188)) {
            if (a6 > 0x78)
                return {
                    'bg': '#22A06B',
                    'color': aQ(0x1e0),
                    'icon': '🟩'
                };
            if (a6 > 0x3c)
                return {
                    'bg': aQ(0x1d9),
                    'color': aQ(0x26f),
                    'icon': '🟨'
                };
            if (a6 > 0x1e)
                return {
                    'bg': '#FF991F',
                    'color': aQ(0x26f),
                    'icon': '🟧'
                };
            return {
                'bg': aQ(0x191),
                'color': '#ffffff',
                'icon': '🟥'
            };
        } else {
            if (a9 === aQ(0x1b7)) {
                if (a6 > 0x78)
                    return {
                        'bg': aQ(0x216),
                        'color': aQ(0x1e0),
                        'icon': '💚'
                    };
                if (a6 > 0x3c)
                    return {
                        'bg': aQ(0x1d9),
                        'color': '#172B4D',
                        'icon': '💛'
                    };
                if (a6 > 0x1e)
                    return {
                        'bg': aQ(0x1a5),
                        'color': '#172B4D',
                        'icon': '🧡'
                    };
                return {
                    'bg': aQ(0x191),
                    'color': aQ(0x1e0),
                    'icon': '❤️'
                };
            } else {
                if (a9 === aQ(0x22d)) {
                    let aa = aQ(0x191), ab = aQ(0x1e0);
                    if (a6 > 0x78)
                        aa = '#22A06B';
                    else {
                        if (a6 > 0x3c)
                            aa = '#FFC400', ab = aQ(0x26f);
                        else
                            a6 > 0x1e && (aa = aQ(0x1a5), ab = aQ(0x26f));
                    }
                    return {
                        'bg': aa,
                        'color': ab,
                        'icon': '❕'
                    };
                } else {
                    if (a6 > 0x78)
                        return {
                            'bg': aQ(0x216),
                            'color': aQ(0x1e0),
                            'icon': '🟢'
                        };
                    if (a6 > 0x3c)
                        return {
                            'bg': aQ(0x1d9),
                            'color': '#172B4D',
                            'icon': '🟡'
                        };
                    if (a6 > 0x1e)
                        return {
                            'bg': aQ(0x1a5),
                            'color': '#172B4D',
                            'icon': '🟠'
                        };
                    return {
                        'bg': aQ(0x191),
                        'color': aQ(0x1e0),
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
            const a7 = await fetch(aR(0x265) + a6 + '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status&_=' + Date[aR(0x19c)](), {
                'headers': {
                    'Accept': 'application/json',
                    'Cache-Control': 'no-cache',
                    'Pragma': aR(0x26a)
                },
                'cache': aR(0x220),
                'credentials': aR(0x207)
            });
            if (!a7['ok'])
                throw new Error(aR(0x1dc) + a7[aR(0x287)]);
            const a8 = await a7[aR(0x190)](), a9 = location[aR(0x284)][aR(0x281)](/\/browse\/([^?#]+)/);
            if (!a9 || a9[0x1] !== a6)
                return;
            if (a8 && a8[aR(0x1b3)]) {
                const aa = a8[aR(0x1b3)];
                let ab = null;
                if (aa['description'] && typeof aa[aR(0x243)] === aR(0x1a6)) {
                    const ae = aa[aR(0x243)][aR(0x281)](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    ae && (ab = new Date(Date[aR(0x236)](parseInt(ae[0x1]), parseInt(ae[0x2]) - 0x1, parseInt(ae[0x3]), 0xc, 0x0, 0x0)));
                }
                !ab && aa[aR(0x274)] && (ab = new Date(aa[aR(0x274)]));
                !ab && aa[aR(0x28f)] && (ab = new Date(aa['created']));
                m = ab;
                if (aa[aR(0x1fc)])
                    n = new Date(aa[aR(0x1fc)]);
                else
                    n = null;
                if (aa[aR(0x1d0)])
                    o = new Date(aa[aR(0x1d0)]);
                else
                    o = null;
                p = aa[aR(0x24e)] ? typeof aa['customfield_10602'] === aR(0x1a6) ? aa['customfield_10602'] : aa[aR(0x24e)]['value'] : null, q = aa[aR(0x1c5)] ? aa[aR(0x1c5)][aR(0x23e)](/\s*-\s*XO editing\s*$/i, '')[aR(0x23e)](/\s*-\s*Professional standard\s*$/i, '')[aR(0x23e)](/[<>:"\/\\|?*]/g, '')[aR(0x2b4)]() : null;
                const ac = (aa[aR(0x1c5)] || '')['toLowerCase']();
                r = ac['includes'](aR(0x27e)) || ac['includes'](aR(0x23d)) || ac[aR(0x211)](aR(0x26c));
                let ad = aa[aR(0x201)] ? aa[aR(0x201)][aR(0x1b5)] || aa['customfield_10800'][aR(0x20e)] || aa[aR(0x201)] : aR(0x27f);
                v = I(ad), aa[aR(0x27c)] && aa[aR(0x27c)][aR(0x1b5)] ? (x = aa['assignee'][aR(0x1b5)], w = I(x)) : (x = '', w = aR(0x27f)), aa[aR(0x287)] && aa[aR(0x287)][aR(0x246)] ? s = aa[aR(0x287)][aR(0x246)][aR(0x2b4)]()[aR(0x18b)]() : s = null;
            }
        } catch (af) {
            console[aR(0x1dd)](aR(0x187), af);
        } finally {
            A = ![];
        }
    }
    function L() {
        const aS = aH;
        return s === aS(0x2b3) || s === aS(0x294) || s === aS(0x206);
    }
    let M = null, N = null;
    function O() {
        const aT = aH;
        if (!document[aT(0x247)])
            return;
        const a6 = document[aT(0x29b)](aT(0x292));
        if (a6) {
            if (a6[aT(0x25d)]) {
                M = a6['shadowRoot'];
                return;
            } else
                a6['remove']();
        }
        const a7 = document['createElement'](aT(0x1a8));
        a7['id'] = aT(0x292), a7['style'][aT(0x21b)] = aT(0x1e6), C(a7), document['documentElement'][aT(0x262)](a7), M = a7[aT(0x2a8)]({ 'mode': aT(0x182) });
        const a8 = document[aT(0x2b1)](aT(0x231));
        a8['textContent'] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20(Radiant\x20Pastel)\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20(Xuyên\x20thấu,\x20Giọt\x20nước,\x20Animation)\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20/*\x20Xuyên\x20thấu\x20tuyệt\x20đối\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x2018px;\x20/*\x20Bo\x20tròn\x20giọt\x20nước\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Phản\x20quang\x20mặt\x20kính\x20(Specular\x20Highlight)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Các\x20khu\x20vực\x20trong\x20suốt\x20hoàn\x20toàn\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20transparent\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20position:\x20relative;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Box\x20màu\x20động\x20pha\x20kính\x20bằng\x20color-mix()\x20+\x20Hover\x20Animation\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#172B4D\x20!important;\x20/*\x20Độ\x20tương\x20phản\x20cao\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20color:\x20#ffffff\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transform:\x20translateY(-1px)\x20scale(1.02);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20transform:\x20translateY(-2px)\x20scale(1.05);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20EXPANDED\x20(ZOOMED)\x20UI\x20FIXES\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Thay\x20thế\x20màu\x20tĩnh\x20bằng\x20biến\x20--box-bg\x20để\x20tương\x20thích\x20với\x20mọi\x20Theme\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20190px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-sizing:\x20border-box;\x20width:\x20100%;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20max-height:\x2060vh;\x20overflow-y:\x20auto;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20border:\x201px\x20solid\x20var(--border-color);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20', M['appendChild'](a8);
        const a9 = document[aT(0x2b1)](aT(0x1a8));
        a9[aT(0x28a)] = aT(0x210);
        if (l[aT(0x192)])
            a9[aT(0x24b)][aT(0x29a)](aT(0x1db));
        const aa = document[aT(0x2b1)](aT(0x1a8));
        aa['id'] = 'mr-oslo-clock', aa[aT(0x28a)] = aT(0x1cf);
        const ab = document['createElement'](aT(0x298));
        ab['className'] = 'btn-settings', ab[aT(0x1e2)] = '⚙️', ab[aT(0x254)] = aT(0x1bf), ab[aT(0x1ba)](aT(0x24d), ap => {
            const aU = aT;
            ap[aU(0x269)]();
            const aq = M[aU(0x29b)](aU(0x278));
            aq && (aq[aU(0x231)][aU(0x299)] = aq['style'][aU(0x299)] === aU(0x218) ? aU(0x2b6) : aU(0x218), M[aU(0x29b)]('opt-pos')[aU(0x20e)] = l['position'], M['getElementById']('opt-scale')[aU(0x20e)] = l[aU(0x2ad)][aU(0x2a5)](), M['getElementById'](aU(0x230))[aU(0x20e)] = l[aU(0x273)] || aU(0x23b), M['getElementById']('opt-expand')['checked'] = !!l['alwaysExpand']);
        }), aa[aT(0x262)](ab);
        const ac = document['createElement'](aT(0x298));
        ac[aT(0x28a)] = aT(0x1d3), ac[aT(0x1e2)] = '—', ac['title'] = aT(0x208), ac['addEventListener'](aT(0x24d), ap => {
            const aV = aT;
            ap[aV(0x269)](), a9[aV(0x24b)][aV(0x1d5)](aV(0x19e)), ac['innerText'] = a9[aV(0x24b)]['contains']('minimized') ? '🗖' : '—';
        }), aa[aT(0x262)](ac), aa['insertAdjacentHTML'](aT(0x217), aT(0x228)), a9[aT(0x262)](aa);
        const ad = document[aT(0x2b1)](aT(0x1a8));
        ad[aT(0x28a)] = aT(0x19f);
        const ae = document[aT(0x2b1)]('div');
        ae[aT(0x28a)] = aT(0x1ac), ae['innerHTML'] = aT(0x295);
        const af = document['createElement'](aT(0x1a8));
        af['id'] = aT(0x1a4), af[aT(0x28a)] = aT(0x1f8), af[aT(0x1e2)] = 'Loading...', ae[aT(0x262)](af), ad[aT(0x262)](ae);
        const ag = document['createElement'](aT(0x1a8));
        ag[aT(0x28a)] = aT(0x28c), ag[aT(0x23c)] = aT(0x22f);
        const ah = document['createElement'](aT(0x1a8));
        ah['id'] = aT(0x25b), ah[aT(0x28a)] = 'box\x20box-gap', ah['title'] = aT(0x1e8), ah[aT(0x1e2)] = '--', ah['addEventListener'](aT(0x24d), ap => {
            const aW = aT;
            ap[aW(0x269)](), ah[aW(0x24b)][aW(0x1d5)](aW(0x1ae));
        }), ag[aT(0x262)](ah), ad[aT(0x262)](ag), a9[aT(0x262)](ad);
        const ai = document[aT(0x2b1)](aT(0x1a8));
        ai[aT(0x28a)] = 'progress-container', ai[aT(0x254)] = l[aT(0x192)] ? aT(0x22b) : aT(0x1c3), ai[aT(0x23c)] = aT(0x1a1);
        const aj = (ap = ![]) => {
            const aX = aT;
            if (l[aX(0x192)])
                return;
            if (ap || a9[aX(0x24b)][aX(0x28d)](aX(0x1db)))
                a9[aX(0x24b)]['remove'](aX(0x1db)), N && (clearTimeout(N), N = null);
            else {
                a9[aX(0x24b)][aX(0x29a)]('zoomed');
                if (N)
                    clearTimeout(N);
                N = setTimeout(() => {
                    aj(!![]);
                }, 0x1b58);
            }
        };
        ai[aT(0x1ba)]('click', ap => {
            const aY = aT;
            ap[aY(0x269)](), aj();
        }), a9[aT(0x262)](ai);
        const ak = document['createElement']('div');
        ak[aT(0x28a)] = aT(0x2b0);
        const al = P('U', aT(0x2a9), () => R(aT(0x248), ![]), () => S(aT(0x248), ![]), () => R(aT(0x248), !![])), am = P('Z', aT(0x2a9), () => R('Z:\x5c01.Ursin\x20Photo', ![]), () => S(aT(0x19a), ![]), () => R(aT(0x19a), !![])), an = P('S', aT(0x1ff), T, U);
        ak[aT(0x262)](al), ak[aT(0x262)](am), ak[aT(0x262)](an), a9[aT(0x262)](ak);
        const ao = document['createElement'](aT(0x1a8));
        ao[aT(0x28a)] = aT(0x1fd), ao['id'] = aT(0x278), ao[aT(0x23c)] = aT(0x232), M[aT(0x262)](ao), M['appendChild'](a9), l[aT(0x267)] === aT(0x268) ? (ao['style'][aT(0x2aa)] = 'auto', ao[aT(0x231)]['left'] = '0') : (ao[aT(0x231)][aT(0x268)] = aT(0x276), ao[aT(0x231)][aT(0x2aa)] = '0'), M[aT(0x29b)](aT(0x22e))[aT(0x1ba)](aT(0x24d), ap => {
            const aZ = aT;
            ap[aZ(0x269)]();
            const aq = M['getElementById'](aZ(0x241))[aZ(0x20e)], ar = parseFloat(M[aZ(0x29b)]('opt-scale')['value']), as = M['getElementById']('opt-expand')[aZ(0x1b6)], at = M[aZ(0x29b)]('opt-theme')[aZ(0x20e)];
            M[aZ(0x29b)](aZ(0x278))[aZ(0x231)][aZ(0x299)] = aZ(0x2b6), E({
                'position': aq,
                'scale': ar,
                'alwaysExpand': as,
                'theme': at
            });
        }), M[aT(0x29b)](aT(0x1ef))[aT(0x1ba)](aT(0x24d), ap => {
            const b0 = aT;
            ap['stopPropagation'](), M['getElementById'](b0(0x278))[b0(0x231)][b0(0x299)] = b0(0x2b6);
        }), M[aT(0x29b)](aT(0x20c))['addEventListener']('click', ap => ap[aT(0x269)]());
    }
    function P(a6, a7, a8, a9, aa = null) {
        const b1 = aH, ab = document['createElement'](b1(0x298));
        ab['className'] = b1(0x1d2), ab['innerHTML'] = a6, ab[b1(0x254)] = a7;
        let ac = null;
        return ab['addEventListener'](b1(0x24d), ad => {
            ad['stopPropagation'](), ad['preventDefault']();
            if (ac)
                clearTimeout(ac);
            ac = setTimeout(() => {
                a8();
            }, 0xfa);
        }), ab[b1(0x1ba)](b1(0x1fa), ad => {
            const b2 = b1;
            ad[b2(0x269)](), ad['preventDefault']();
            if (ac)
                clearTimeout(ac);
            a9();
        }), aa && ab['addEventListener'](b1(0x198), ad => {
            const b3 = b1;
            ad[b3(0x269)](), ad[b3(0x22c)](), aa();
        }), ab;
    }
    function Q(a6, a7 = ![]) {
        const b4 = aH;
        if (!m)
            return null;
        let a8 = [a6];
        const a9 = H(m);
        a8[b4(0x1da)](a9[b4(0x252)]), a8['push'](a9['month']), a8['push'](a9[b4(0x2ab)]);
        if (p)
            a8[b4(0x1da)](p);
        if (q && !a7)
            a8[b4(0x1da)](q);
        return a8[b4(0x227)]('\x5c');
    }
    function R(a6, a7 = ![]) {
        const b5 = aH, a8 = Q(a6, a7);
        if (!a8)
            return;
        const a9 = /OPR\//i['test'](navigator['userAgent']) || /Opera/i[b5(0x1e7)](navigator[b5(0x185)]);
        if (a9) {
            const aa = document[b5(0x2b1)]('a');
            aa[b5(0x195)] = b5(0x184) + encodeURIComponent(a8), aa['target'] = '_blank', aa[b5(0x226)] = b5(0x1f5), document[b5(0x1b9)][b5(0x262)](aa), aa[b5(0x24d)](), setTimeout(() => aa[b5(0x238)](), 0x1f4);
        } else {
            let ab = document[b5(0x29b)]('mr-folder-iframe');
            !ab && (ab = document[b5(0x2b1)]('iframe'), ab['id'] = b5(0x1cd), ab['style'][b5(0x299)] = b5(0x2b6), document[b5(0x1b9)][b5(0x262)](ab)), ab[b5(0x1f7)] = b5(0x272), setTimeout(() => {
                const b6 = b5;
                ab['src'] = b6(0x184) + encodeURIComponent(a8);
            }, 0x32);
        }
        V(b5(0x1cb));
    }
    function S(a6, a7 = ![]) {
        const b7 = aH, a8 = Q(a6, a7);
        a8 && navigator[b7(0x282)][b7(0x280)](a8)[b7(0x290)](() => V(b7(0x221)));
    }
    function T() {
        const b8 = aH;
        let a6 = b8(0x25a), a7 = '🟢';
        if (n) {
            const a8 = H(n);
            let a9 = Math[b8(0x2b7)]((n['getTime']() - Date[b8(0x19c)]()) / 0xea60), aa = a9 < 0x0 ? 0x0 : a9, ab = Math[b8(0x2b7)](aa / 0x3c), ac = aa % 0x3c, ad = '(' + (ab > 0x0 ? ab + 'h\x20' : '') + ac + b8(0x28b);
            if (aa > 0x3c)
                a7 = '🟢';
            else {
                if (aa > 0x1e)
                    a7 = '🟡';
                else
                    a7 = '🔴';
            }
            a6 = a8[b8(0x222)] + ':' + a8[b8(0x1d7)] + '\x20' + ad;
        }
        navigator[b8(0x282)][b8(0x280)](location[b8(0x195)] + b8(0x263) + a6 + '\x20' + a7)[b8(0x290)](() => V(b8(0x20b)));
    }
    function U() {
        const b9 = aH, a6 = p ? p : b9(0x25a);
        let a7 = b9(0x25a), a8 = b9(0x25a), a9 = '🟢';
        if (n) {
            const ac = H(n);
            let ad = Math[b9(0x2b7)]((n[b9(0x1bb)]() - Date[b9(0x19c)]()) / 0xea60), ae = ad < 0x0 ? 0x0 : ad, af = Math[b9(0x2b7)](ae / 0x3c), ag = ae % 0x3c, ah = '(' + (af > 0x0 ? af + 'h\x20' : '') + ag + b9(0x28b), ai = b9(0x261) + (af > 0x0 ? af + 'h\x20' : '') + ag + b9(0x257);
            if (ae > 0x3c)
                a9 = '🟢';
            else {
                if (ae > 0x1e)
                    a9 = '🟡';
                else
                    a9 = '🔴';
            }
            a7 = ac[b9(0x222)] + ':' + ac[b9(0x1d7)] + '\x20' + ah + ',\x20' + ac[b9(0x2ab)] + '/' + ac[b9(0x1b0)] + '/' + ac['year'], a8 = ac[b9(0x222)] + ':' + ac['minute'] + '\x20' + ai + ',\x20' + ac[b9(0x2ab)] + '/' + ac[b9(0x1b0)] + '/' + ac[b9(0x252)];
        }
        const aa = 'Hi\x20' + w + b9(0x1ad) + location['href'] + ',\x20' + a6 + b9(0x289) + a7 + '\x20' + a9 + '\x0aThank\x20you!', ab = b9(0x27b) + w + b9(0x1c4) + location[b9(0x195)] + '\x22>' + location[b9(0x195)] + b9(0x1f2) + a6 + b9(0x1f3) + a8 + '\x20' + a9 + b9(0x1e1);
        try {
            const aj = new ClipboardItem({
                'text/plain': new Blob([aa], { 'type': 'text/plain' }),
                'text/html': new Blob([ab], { 'type': 'text/html' })
            });
            navigator[b9(0x282)][b9(0x2a2)]([aj])[b9(0x290)](() => V('Copied\x20Full\x20Slack!'));
        } catch (ak) {
            navigator[b9(0x282)]['writeText'](aa), V(b9(0x1a2));
        }
    }
    function V(a6) {
        const ba = aH;
        if (!M)
            return;
        let a7 = document[ba(0x2b1)](ba(0x1a8));
        a7['innerText'] = a6, a7[ba(0x231)]['cssText'] = ba(0x244), M['appendChild'](a7), setTimeout(() => {
            const bb = ba;
            a7[bb(0x231)]['bottom'] = bb(0x203), a7[bb(0x231)]['opacity'] = '1';
        }, 0xa), setTimeout(() => {
            const bc = ba;
            a7[bc(0x231)][bc(0x224)] = '0', a7['style'][bc(0x297)] = '-30px', setTimeout(() => a7[bc(0x238)](), 0x12c);
        }, 0x7d0);
    }
    function W(a6) {
        const bd = aH;
        if (B[bd(0x20f)] === a6) {
            let ab = document[bd(0x286)]('link[rel*=\x27icon\x27]');
            if (ab && ab['href'] === B[bd(0x23f)])
                return;
        }
        const a7 = document[bd(0x2b1)](bd(0x260));
        a7['height'] = 0x40, a7[bd(0x1d1)] = 0x40;
        const a8 = a7['getContext']('2d');
        a8['font'] = bd(0x200), a8['fillText'](a6, 0x0, 0x37);
        const a9 = a7[bd(0x18a)]();
        let aa = document[bd(0x286)](bd(0x253));
        !aa && (aa = document[bd(0x2b1)]('link'), aa[bd(0x226)] = bd(0x2ae), document[bd(0x2a0)][bd(0x262)](aa)), aa['type'] = bd(0x270), aa[bd(0x195)] = a9, B[bd(0x20f)] = a6, B[bd(0x23f)] = a9;
    }
    function X() {
        const be = aH;
        if (B[be(0x20f)] === be(0x21c))
            return;
        let a6 = document[be(0x286)](be(0x253));
        if (a6)
            a6['href'] = be(0x1ed);
        B[be(0x20f)] = be(0x21c), B[be(0x23f)] = be(0x1ed);
    }
    function Y(a6, a7) {
        const bf = aH, a8 = p ? '[' + p + ']\x20' : '', a9 = q ? q : bf(0x25a);
        GM_notification({
            'title': a7 + bf(0x242) + a6 + 'm!',
            'text': 'Task:\x20' + a8 + a9 + '\x0aOP:\x20' + v + bf(0x233) + w,
            'timeout': 0x2710
        });
    }
    function Z(a6) {
        const bg = aH;
        if (a6 === 0x0)
            return '0m';
        let a7 = a6 < 0x0 ? '-' : '', a8 = Math[bg(0x1df)](a6), a9 = Math['floor'](a8 / 0x3c), aa = a8 % 0x3c;
        return a7 + (a9 > 0x0 ? a9 + 'h\x20' : '') + (aa + 'm');
    }
    function a0(a6) {
        const bh = aH;
        if (!M)
            return;
        const a7 = M[bh(0x286)](bh(0x194)), a8 = M[bh(0x29b)]('track-1'), a9 = M[bh(0x29b)](bh(0x1a0)), aa = M[bh(0x29b)](bh(0x215)), ab = M[bh(0x29b)](bh(0x1ca)), ac = M['getElementById'](bh(0x283)), ad = M[bh(0x29b)](bh(0x213)), ae = M[bh(0x29b)](bh(0x29f)), af = M['getElementById'](bh(0x1aa));
        if (!aa || !a7)
            return;
        if (!n || !o || !a6) {
            aa[bh(0x231)][bh(0x1d1)] = '0%', ab['style'][bh(0x1d1)] = '0%', a7[bh(0x231)][bh(0x299)] = bh(0x218);
            return;
        }
        const ag = n['getTime'](), ah = o[bh(0x1bb)](), ai = a6;
        if (ae) {
            const au = H(o);
            ae['innerText'] = au[bh(0x222)] + ':' + au[bh(0x1d7)];
        }
        if (af) {
            const av = H(n);
            af[bh(0x1e2)] = av[bh(0x222)] + ':' + av[bh(0x1d7)];
        }
        const aj = Math[bh(0x2b7)]((ag - ai) / 0xea60), ak = Math[bh(0x2b7)]((ah - ai) / 0xea60);
        if (aj < 0x0) {
            a7['style'][bh(0x299)] = 'none';
            return;
        } else
            a7[bh(0x231)][bh(0x299)] = bh(0x218);
        ac && ad && (ac[bh(0x1e2)] = ak >= 0x0 ? Z(ak) : bh(0x193) + Z(Math[bh(0x1df)](ak)), ad['innerText'] = Z(aj));
        let al = r === !![];
        if (!al && m && n) {
            const aw = (n[bh(0x1bb)]() - m[bh(0x1bb)]()) / 0x36ee80;
            aw >= 23.9 && (al = !![]);
        }
        const am = 0xc * 0x36ee80;
        let an, ao, ap, aq;
        if (al) {
            a9[bh(0x231)][bh(0x299)] = bh(0x218), a8[bh(0x254)] = bh(0x1c9), a9[bh(0x254)] = bh(0x255), an = ag - 0x18 * 0x36ee80, ao = ag - 0xc * 0x36ee80, ap = ag - 0xc * 0x36ee80, aq = ag;
            let ax = (ai - an) / am * 0x64;
            aa[bh(0x231)][bh(0x1d1)] = Math[bh(0x28e)](0x0, Math[bh(0x264)](0x64, ax)) + '%';
            let ay = (ai - ap) / am * 0x64;
            ab[bh(0x231)][bh(0x1d1)] = Math['max'](0x0, Math[bh(0x264)](0x64, ay)) + '%';
        } else {
            a9['style'][bh(0x299)] = 'none', a8[bh(0x254)] = bh(0x255), an = ag - 0xc * 0x36ee80, ao = ag, ap = null, aq = null;
            let az = (ai - an) / am * 0x64;
            aa[bh(0x231)][bh(0x1d1)] = Math[bh(0x28e)](0x0, Math[bh(0x264)](0x64, az)) + '%', ab[bh(0x231)][bh(0x1d1)] = '0%';
        }
        function ar(aA, aB) {
            const bi = bh, aC = M[bi(0x29b)](aA);
            if (!aC)
                return;
            if (aB >= an && aB <= ao)
                a8[bi(0x262)](aC), aC[bi(0x231)]['display'] = bi(0x218), aC[bi(0x231)][bi(0x268)] = (aB - an) / am * 0x64 + '%';
            else
                al && aB > ap && aB <= aq ? (a9[bi(0x262)](aC), aC[bi(0x231)][bi(0x299)] = bi(0x218), aC[bi(0x231)][bi(0x268)] = (aB - ap) / am * 0x64 + '%') : aC[bi(0x231)]['display'] = 'none';
        }
        ar(bh(0x21d), ah), ar(bh(0x181), ag), ar('mr-marker-yellow', ah - 0x36ee80), ar('mr-marker-red-warn', ag - 0x1b7740);
        const as = Math[bh(0x2b7)]((ah - ai) / 0xea60);
        let at = bh(0x1a5);
        if (aj <= 0x1e)
            at = '#DE350B';
        else {
            if (as > 0x3c)
                at = bh(0x216);
            else {
                if (as >= 0x0)
                    at = bh(0x1d9);
            }
        }
        aa[bh(0x231)][bh(0x239)](bh(0x1b1), at), ab[bh(0x231)][bh(0x239)]('--box-bg', at), aa[bh(0x231)]['backgroundColor'] = 'var(--box-bg)', ab['style'][bh(0x21f)] = 'var(--box-bg)';
    }
    function a1() {
        const bj = aH;
        if (!M)
            return;
        const a6 = M[bj(0x29b)]('mr-gap');
        if (!a6)
            return;
        let a7 = a6[bj(0x286)]('.gap-val');
        !a7 && (a6['innerHTML'] = bj(0x1c0), a7 = a6['querySelector'](bj(0x214)));
        if (!n || !o) {
            a7[bj(0x1e2)] = '--', a6[bj(0x231)][bj(0x239)](bj(0x1b1), bj(0x291)), a6[bj(0x231)][bj(0x239)](bj(0x197), 'var(--text-primary)'), a6[bj(0x231)][bj(0x21f)] = bj(0x1c7), a6[bj(0x231)][bj(0x1be)] = 'var(--box-color)';
            return;
        }
        const a8 = Math[bj(0x2b7)]((n - o) / 0xea60);
        let a9 = bj(0x191), aa = '#ffffff';
        if (a8 > 0x78)
            a9 = bj(0x216), aa = '#ffffff';
        else {
            if (a8 > 0x3c)
                a9 = bj(0x1d9), aa = bj(0x26f);
            else
                a8 > 0x1e && (a9 = bj(0x1a5), aa = bj(0x26f));
        }
        let ab = Math['floor'](a8 / 0x3c);
        a7[bj(0x1e2)] = a8 >= 0x3c ? ab + 'h+' : a8 + 'm', a6[bj(0x231)][bj(0x239)](bj(0x1b1), a9), a6[bj(0x231)][bj(0x239)](bj(0x197), aa), a6[bj(0x231)]['backgroundColor'] = 'var(--box-bg)', a6[bj(0x231)][bj(0x1be)] = bj(0x240);
    }
    function a2(a6) {
        const bk = aH;
        if (!M)
            return;
        const a7 = M[bk(0x29b)](bk(0x1a4)), a8 = L();
        if (a6 === null) {
            a7 && (a7[bk(0x23c)] = bk(0x26d), a7[bk(0x231)][bk(0x239)]('--box-bg', bk(0x291)), a7[bk(0x231)][bk(0x239)](bk(0x197), 'var(--text-primary)'), a7[bk(0x231)]['backgroundColor'] = 'var(--box-bg)', a7[bk(0x231)][bk(0x1be)] = bk(0x240));
            X(), g = 0x0, h = 0x0;
            return;
        }
        const a9 = a6 < 0x0 ? 0x0 : a6, aa = J(a9, s);
        if (a7) {
            if (a8) {
                a7[bk(0x1e2)] = 'Closed';
                const af = M[bk(0x196)]['classList']['contains'](bk(0x1af));
                a7[bk(0x231)][bk(0x239)](bk(0x1b1), af ? bk(0x1ce) : bk(0x180)), a7['style']['setProperty']('--box-color', bk(0x234));
            } else
                a7['innerText'] = a9 <= 0x0 ? bk(0x1e9) : Z(a9), a7[bk(0x231)][bk(0x239)](bk(0x1b1), aa['bg']), a7['style']['setProperty'](bk(0x197), aa[bk(0x1be)]);
            a7[bk(0x231)][bk(0x21f)] = bk(0x1c7), a7[bk(0x231)][bk(0x1be)] = 'var(--box-color)';
        }
        let ab = document['title'][bk(0x23e)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[bk(0x23e)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[bk(0x2b4)](), ac = a8 ? bk(0x1e9) : Z(a9), ad = '[' + ac + ']\x20' + ab;
        if (document[bk(0x254)] !== ad)
            document[bk(0x254)] = ad;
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
                W(aa[bk(0x279)]);
            g = ae;
            try {
                t && x['includes'](t) && h !== ae && (Y(a9, aa[bk(0x279)]), h = ae);
            } catch (ag) {
            }
        } else
            W(aa['icon']), g = 0x0, h = 0x0;
    }
    function a3() {
        const bl = aH, a6 = document[bl(0x29b)](bl(0x292));
        if (!a6)
            return;
        const a7 = document['documentElement'], a8 = a7['getAttribute']('data-color-mode') || a7[bl(0x29c)](bl(0x1fb));
        let a9 = ![];
        if (a8 === bl(0x199))
            a9 = !![];
        else {
            if (a8 === bl(0x1f6))
                a9 = ![];
            else
                a9 = window[bl(0x285)] && window[bl(0x285)](bl(0x27d))[bl(0x26e)];
        }
        if (a9)
            a6[bl(0x24b)][bl(0x29a)](bl(0x1af));
        else
            a6['classList'][bl(0x238)](bl(0x1af));
    }
    function a4() {
        const bm = aH;
        if (!u)
            return;
        try {
            j = !j;
            if (location[bm(0x195)] !== y) {
                y = location[bm(0x195)], m = null, n = null, o = null, p = null, q = null, r = null, v = bm(0x27f), w = bm(0x27f), x = '', s = null, z = 0x0, g = 0x0, h = 0x0, X();
                let a9 = document[bm(0x254)][bm(0x23e)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[bm(0x23e)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[bm(0x2b4)]();
                document['title'] = a9;
                if (M) {
                    const aa = M['getElementById'](bm(0x1a4));
                    aa && (aa[bm(0x1e2)] = bm(0x24c), aa['style'][bm(0x21f)] = bm(0x291), aa[bm(0x231)]['color'] = bm(0x183));
                    const ab = M[bm(0x29b)](bm(0x215)), ac = M[bm(0x29b)](bm(0x1ca)), ad = M[bm(0x29b)]('mr-progress-marker'), ae = M['getElementById'](bm(0x277)), af = M[bm(0x29b)](bm(0x1bc)), ag = M[bm(0x286)](bm(0x194));
                    if (ab)
                        ab[bm(0x231)][bm(0x1d1)] = '0%';
                    if (ac)
                        ac['style'][bm(0x1d1)] = '0%';
                    if (ad)
                        ad[bm(0x231)][bm(0x299)] = bm(0x2b6);
                    if (ae)
                        ae[bm(0x231)]['display'] = bm(0x2b6);
                    if (af)
                        af[bm(0x231)][bm(0x299)] = bm(0x2b6);
                    if (ag)
                        ag[bm(0x231)][bm(0x299)] = bm(0x218);
                    const ah = M[bm(0x29b)]('mr-shift-fill');
                    if (ah)
                        ah[bm(0x231)][bm(0x1d1)] = '0%';
                    const ai = M['getElementById'](bm(0x1a9));
                    if (ai)
                        ai[bm(0x23c)] = bm(0x1f0);
                    const aj = M['querySelector'](bm(0x25e));
                    if (aj) {
                        if (!l['alwaysExpand'])
                            aj['classList'][bm(0x238)](bm(0x1db));
                    }
                    N && (clearTimeout(N), N = null);
                }
            }
            const a6 = Date['now'](), a7 = new Date(new Date(a6)['toLocaleString'](bm(0x1bd), { 'timeZone': bm(0x2a1) })), a8 = location[bm(0x284)][bm(0x281)](/\/browse\/([^?#]+)/);
            if (a8) {
                const ak = a8[0x1], al = ak[bm(0x259)]()[bm(0x18f)](bm(0x24f));
                let am = ![];
                if (z === 0x0)
                    am = !![];
                else {
                    if (al && s) {
                        const an = s[bm(0x18b)](), ao = an[bm(0x211)]('in\x20progress') || an[bm(0x211)]('scheduled\x20for\x20processing') || an[bm(0x211)](bm(0x19b)), ap = an[bm(0x211)](bm(0x1d6));
                        if (ao && a6 - z > 0xbb8)
                            am = !![];
                        else
                            ap && a6 - z > 0x7530 && (am = !![]);
                    }
                }
                am && !A && (K(ak), z = a6);
                O(), a3();
                if (M) {
                    const aq = M['getElementById'](bm(0x1a9)), ar = M['getElementById'](bm(0x1a3));
                    if (aq && ar) {
                        const as = a7[bm(0x2af)]('en-US', {
                                'hour12': ![],
                                'hour': bm(0x235),
                                'minute': bm(0x235)
                            }), at = G();
                        aq['innerHTML'] = bm(0x237) + as + bm(0x20d) + at[bm(0x271)] + bm(0x1f4) + at[bm(0x1e5)] + bm(0x219), ar[bm(0x231)][bm(0x1d1)] = at['pct'] + '%';
                        if (at[bm(0x205)] > 0x5a)
                            ar['style']['backgroundColor'] = bm(0x18d);
                        else
                            ar[bm(0x231)][bm(0x21f)] = bm(0x1b2);
                    }
                }
                if (n) {
                    const au = Math[bm(0x2b7)]((n['getTime']() - a6) / 0xea60);
                    a2(au), a1(), a0(a6);
                } else
                    a2(null);
            } else {
                const av = document[bm(0x29b)](bm(0x292));
                if (av)
                    av['remove']();
                M = null, X();
            }
        } catch (aw) {
            console['error'](bm(0x24a), aw);
        }
        i = setTimeout(a4, 0x3e8);
    }
    async function a5() {
        const bn = aH;
        if (!location[bn(0x284)][bn(0x211)]('/browse/')) {
            setTimeout(a5, 0x3e8);
            return;
        }
        try {
            const a6 = await fetch(bn(0x1c6), {
                'headers': { 'Accept': bn(0x2a7) },
                'credentials': 'same-origin'
            });
            if (a6['ok']) {
                const a7 = await a6[bn(0x190)]();
                a7 && a7['displayName'] && (t = a7[bn(0x1b5)], k = a7[bn(0x249)], /^e[-\s]/i['test'](t) || t === bn(0x26b) ? (console[bn(0x1c2)](bn(0x256) + t), await D(k), u = !![], a4()) : console[bn(0x1dd)]('🔴\x20JR\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.'));
            }
        } catch (a8) {
            console[bn(0x1eb)](bn(0x186), a8), setTimeout(a5, 0x1388);
        }
    }
    a5();
}()));
